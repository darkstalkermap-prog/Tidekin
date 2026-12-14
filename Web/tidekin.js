(()=>{var sg=0,yd=1,rg=2;var So=1,og=2,Ua=3,Rs=0,wn=1,pt=2,wo=0,Oa=1,ac=2,vd=3,bd=4,ag=5;var To=100,lg=101,cg=102,ug=103,hg=104,fg=200,dg=201,pg=202,mg=203,Md=204,Sd=205,gg=206,xg=207,_g=208,yg=209,vg=210,bg=211,Mg=212,Sg=213,wg=214,Nu=0,Du=1,Fu=2,Sa=3,Uu=4,Ou=5,Bu=6,ku=7,lc=0,Tg=1,Eg=2,Cs=0,wd=1,Td=2,Ed=3,Ad=4,Rd=5,Cd=6,Ld=7,ud="attached",Ag="detached",Id=300,Eo=301,Ba=302,rh=303,oh=304,Ji=1e3,Di=1001,wa=1002,dn=1003,ah=1004;var Ao=1005;var an=1006,ka=1007;var ui=1008;var hi=1009,Pd=1010,Nd=1011,za=1012,lh=1013,ns=1014,Si=1015,is=1016,ch=1017,uh=1018,Ro=1020,Dd=35902,Fd=35899,Ud=1021,Od=1022,Oi=1023,$s=1026,cr=1027,hh=1028,fh=1029,Gr=1030,dh=1031;var ph=1033,cc=33776,uc=33777,hc=33778,fc=33779,mh=35840,gh=35841,xh=35842,_h=35843,yh=36196,vh=37492,bh=37496,Mh=37488,Sh=37489,dc=37490,wh=37491,Th=37808,Eh=37809,Ah=37810,Rh=37811,Ch=37812,Lh=37813,Ih=37814,Ph=37815,Nh=37816,Dh=37817,Fh=37818,Uh=37819,Oh=37820,Bh=37821,kh=36492,zh=36494,Hh=36495,Gh=36283,Vh=36284,pc=36285,Wh=36286,Rg=2200,Cg=2201,Lg=2202,ho=2300,fo=2301,Iu=2302,hd=2303,lo=2400,co=2401,Dl=2402,Xh=2500,Ig=2501,Bd=0,mc=1,Ha=2,Pg=3200;var Ga=0,Ng=1,ur="",hn="srgb",ni="srgb-linear",Fl="linear",Ot="srgb";var Pu=7680;var Dg=519,Fg=512,Ug=513,Og=514,kd=515,Bg=516,kg=517,zd=518,Hd=519,Gd=35044,Zn=35048;var Vd="300 es",Fi=2e3,Ta=2001;function j_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ey(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zg(){let n=Ea("canvas");return n.style.display="block",n}var _0={},Aa=null;function Ul(...n){let e="THREE."+n.shift();Aa?Aa("log",e,...n):console.log(e,...n)}function Hg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qe(...n){n=Hg(n);let e="THREE."+n.shift();if(Aa)Aa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=Hg(n);let e="THREE."+n.shift();if(Aa)Aa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function uo(...n){let e=n.join(" ");e in _0||(_0[e]=!0,Qe(...n))}function Gg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Vg={[Nu]:Nu,[Fu]:Bu,[Uu]:Uu,[Sa]:Ou,[Du]:Du,[Bu]:Fu,[ku]:ku,[Ou]:Sa},$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],y0=1234567,Pl=Math.PI/180,po=180/Math.PI;function Ls(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function Wd(n,e){return(n%e+e)%e}function ty(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ny(n,e,t){return n!==e?(t-n)/(e-n):0}function Nl(n,e,t){return(1-t)*n+t*e}function iy(n,e,t,i){return Nl(n,e,1-Math.exp(-t*i))}function sy(n,e=1){return e-Math.abs(Wd(n,e*2)-e)}function ry(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function oy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ay(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ly(n,e){return n+Math.random()*(e-n)}function cy(n){return n*(.5-Math.random())}function uy(n){n!==void 0&&(y0=n);let e=y0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hy(n){return n*Pl}function fy(n){return n*po}function dy(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function py(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function my(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*u,a*c);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qd(n,e){if(e.constructor===Float32Array)return n;let t=qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Yd(n,e){if(e.constructor===Float32Array)return n;let t=qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var hr={DEG2RAD:Pl,RAD2DEG:po,generateUUID:Ls,clamp:Mt,euclideanModulo:Wd,mapLinear:ty,inverseLerp:ny,lerp:Nl,damp:iy,pingpong:sy,smoothstep:ry,smootherstep:oy,randInt:ay,randFloat:ly,randFloatSpread:cy,seededRandom:uy,degToRad:hy,radToDeg:fy,isPowerOfTwo:dy,ceilPowerOfTwo:py,floorPowerOfTwo:Xd,setQuaternionFromProperEuler:my,normalize:Yd,denormalize:qd},ot=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(h!==x||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),v=Math.sin(_);g=Math.sin(g*_)/v,a=Math.sin(a*_)/v,l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+x*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+x*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(v0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(v0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zf.copy(this).projectOnVector(e),this.sub(zf)}reflect(e){return this.sub(zf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zf=new j,v0=new fn,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],_=s[1],v=s[4],b=s[7],M=s[2],w=s[5],y=s[8];return r[0]=o*x+a*_+l*M,r[3]=o*m+a*v+l*w,r[6]=o*g+a*b+l*y,r[1]=c*x+u*_+h*M,r[4]=c*m+u*v+h*w,r[7]=c*g+u*b+h*y,r[2]=f*x+d*_+p*M,r[5]=f*m+d*v+p*w,r[8]=f*g+d*b+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return uo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hf.makeScale(e,t)),this}rotate(e){return uo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hf.makeRotation(-e)),this}translate(e,t){return uo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hf=new at,b0=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),M0=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gy(){let n={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=Ma(s.r),s.g=Ma(s.g),s.b=Ma(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ur?Fl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ni]:{primaries:e,whitePoint:i,transfer:Fl,toXYZ:b0,fromXYZ:M0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:b0,fromXYZ:M0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var xt=gy();function Js(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ma(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var la,zu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{la===void 0&&(la=Ea("canvas")),la.width=e.width,la.height=e.height;let s=la.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=la}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ea("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Js(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Js(t[i]/255)*255):t[i]=Js(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xy=0,Ra=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=Ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gf(s[o].image)):r.push(Gf(s[o]))}else r=Gf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Gf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var _y=0,Vf=new j,Sn=class n extends $i{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Di,s=Di,r=an,o=ui,a=Oi,l=hi,c=n.DEFAULT_ANISOTROPY,u=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=Ls(),this.name="",this.source=new Ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vf).x}get height(){return this.source.getSize(Vf).y}get depth(){return this.source.getSize(Vf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Id;Sn.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(d+1)/2,M=(g+1)/2,w=(u+f)/4,y=(h+x)/4,S=(p+m)/4;return v>b&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=y/i):b>M?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=S/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=y/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hu=class extends $i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ra(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends Hu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ol=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gu=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,u,h,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,d,p,x,m)}set(e,t,i,s,r,o,a,l,c,u,h,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ca.setFromMatrixColumn(e,0).length(),r=1/ca.setFromMatrixColumn(e,1).length(),o=1/ca.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yy,e,vy)}lookAt(e,t,i){let s=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Cr.crossVectors(i,yi),Cr.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Cr.crossVectors(i,yi)),Cr.normalize(),ou.crossVectors(yi,Cr),s[0]=Cr.x,s[4]=ou.x,s[8]=yi.x,s[1]=Cr.y,s[5]=ou.y,s[9]=yi.y,s[2]=Cr.z,s[6]=ou.z,s[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],v=i[7],b=i[11],M=i[15],w=s[0],y=s[4],S=s[8],L=s[12],E=s[1],C=s[5],F=s[9],D=s[13],A=s[2],z=s[6],O=s[10],U=s[14],X=s[3],P=s[7],I=s[11],V=s[15];return r[0]=o*w+a*E+l*A+c*X,r[4]=o*y+a*C+l*z+c*P,r[8]=o*S+a*F+l*O+c*I,r[12]=o*L+a*D+l*U+c*V,r[1]=u*w+h*E+f*A+d*X,r[5]=u*y+h*C+f*z+d*P,r[9]=u*S+h*F+f*O+d*I,r[13]=u*L+h*D+f*U+d*V,r[2]=p*w+x*E+m*A+g*X,r[6]=p*y+x*C+m*z+g*P,r[10]=p*S+x*F+m*O+g*I,r[14]=p*L+x*D+m*U+g*V,r[3]=_*w+v*E+b*A+M*X,r[7]=_*y+v*C+b*z+M*P,r[11]=_*S+v*F+b*O+M*I,r[15]=_*L+v*D+b*U+M*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],_=l*d-c*f,v=a*d-c*h,b=a*f-l*h,M=o*d-c*u,w=o*f-l*u,y=o*h-a*u;return t*(x*_-m*v+g*b)-i*(p*_-m*M+g*w)+s*(p*v-x*M+g*y)-r*(p*b-x*w+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],_=t*a-i*o,v=t*l-s*o,b=t*c-r*o,M=i*l-s*a,w=i*c-r*a,y=s*c-r*l,S=u*x-h*p,L=u*m-f*p,E=u*g-d*p,C=h*m-f*x,F=h*g-d*x,D=f*g-d*m,A=_*D-v*F+b*C+M*E-w*L+y*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/A;return e[0]=(a*D-l*F+c*C)*z,e[1]=(s*F-i*D-r*C)*z,e[2]=(x*y-m*w+g*M)*z,e[3]=(f*w-h*y-d*M)*z,e[4]=(l*E-o*D-c*L)*z,e[5]=(t*D-s*E+r*L)*z,e[6]=(m*b-p*y-g*v)*z,e[7]=(u*y-f*b+d*v)*z,e[8]=(o*F-a*E+c*S)*z,e[9]=(i*E-t*F-r*S)*z,e[10]=(p*w-x*b+g*_)*z,e[11]=(h*b-u*w-d*_)*z,e[12]=(a*L-o*C-l*S)*z,e[13]=(t*C-i*L+s*S)*z,e[14]=(x*v-p*M-m*_)*z,e[15]=(u*M-h*v+f*_)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,x=o*u,m=o*h,g=a*h,_=l*c,v=l*u,b=l*h,M=i.x,w=i.y,y=i.z;return s[0]=(1-(x+g))*M,s[1]=(d+b)*M,s[2]=(p-v)*M,s[3]=0,s[4]=(d-b)*w,s[5]=(1-(f+g))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(p+v)*y,s[9]=(m-_)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=ca.set(s[0],s[1],s[2]).length(),a=ca.set(s[4],s[5],s[6]).length(),l=ca.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yi.copy(this);let c=1/o,u=1/a,h=1/l;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=u,Yi.elements[5]*=u,Yi.elements[6]*=u,Yi.elements[8]*=h,Yi.elements[9]*=h,Yi.elements[10]*=h,t.setFromRotationMatrix(Yi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Fi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Fi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ta)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Fi,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Fi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ta)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ca=new j,Yi=new nt,yy=new j(0,0,0),vy=new j(1,1,1),Cr=new j,ou=new j,yi=new j,S0=new nt,w0=new fn,Mi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return S0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(S0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return w0.setFromEuler(this),this.setFromQuaternion(w0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Bl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},by=0,T0=new j,ua=new fn,Xs=new nt,au=new j,Sl=new j,My=new j,Sy=new fn,E0=new j(1,0,0),A0=new j(0,1,0),R0=new j(0,0,1),C0={type:"added"},wy={type:"removed"},ha={type:"childadded",child:null},Wf={type:"childremoved",child:null},vt=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new j,t=new Mi,i=new fn,s=new j(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new at}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(E0,e)}rotateY(e){return this.rotateOnAxis(A0,e)}rotateZ(e){return this.rotateOnAxis(R0,e)}translateOnAxis(e,t){return T0.copy(e).applyQuaternion(this.quaternion),this.position.add(T0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(E0,e)}translateY(e){return this.translateOnAxis(A0,e)}translateZ(e){return this.translateOnAxis(R0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?au.copy(e):au.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xs.lookAt(Sl,au,this.up):Xs.lookAt(au,Sl,this.up),this.quaternion.setFromRotationMatrix(Xs),s&&(Xs.extractRotation(s.matrixWorld),ua.setFromRotationMatrix(Xs),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(C0),ha.child=e,this.dispatchEvent(ha),ha.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wy),Wf.child=e,this.dispatchEvent(Wf),Wf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(C0),ha.child=e,this.dispatchEvent(ha),ha.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,e,My),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,Sy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vt.DEFAULT_UP=new j(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nt=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ty={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ty)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Wg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Lr={h:0,s:0,l:0},lu={h:0,s:0,l:0};function Xf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=xt.workingColorSpace){if(e=Wd(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Xf(o,r,e+1/3),this.g=Xf(o,r,e),this.b=Xf(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function i(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let i=Wg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}copyLinearToSRGB(e){return this.r=Ma(e.r),this.g=Ma(e.g),this.b=Ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return xt.workingToColorSpace(qn.copy(this),e),Math.round(Mt(qn.r*255,0,255))*65536+Math.round(Mt(qn.g*255,0,255))*256+Math.round(Mt(qn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(qn.copy(this),t);let i=qn.r,s=qn.g,r=qn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=hn){xt.workingToColorSpace(qn.copy(this),e);let t=qn.r,i=qn.g,s=qn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Lr),this.setHSL(Lr.h+e,Lr.s+t,Lr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Lr),e.getHSL(lu);let i=Nl(Lr.h,lu.h,t),s=Nl(Lr.s,lu.s,t),r=Nl(Lr.l,lu.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Ne;Ne.NAMES=Wg;var kl=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},zl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ur=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zi=new j,qs=new j,qf=new j,Ys=new j,fa=new j,da=new j,L0=new j,Yf=new j,Zf=new j,Kf=new j,Qf=new Dt,Jf=new Dt,$f=new Dt,Fr=class n{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zi.subVectors(e,t),s.cross(Zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Zi.subVectors(s,t),qs.subVectors(i,t),qf.subVectors(e,t);let o=Zi.dot(Zi),a=Zi.dot(qs),l=Zi.dot(qf),c=qs.dot(qs),u=qs.dot(qf),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ys)===null?!1:Ys.x>=0&&Ys.y>=0&&Ys.x+Ys.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ys.x),l.addScaledVector(o,Ys.y),l.addScaledVector(a,Ys.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Qf.setScalar(0),Jf.setScalar(0),$f.setScalar(0),Qf.fromBufferAttribute(e,t),Jf.fromBufferAttribute(e,i),$f.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Qf,r.x),o.addScaledVector(Jf,r.y),o.addScaledVector($f,r.z),o}static isFrontFacing(e,t,i,s){return Zi.subVectors(i,t),qs.subVectors(e,t),Zi.cross(qs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),qs.subVectors(this.a,this.b),Zi.cross(qs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;fa.subVectors(s,i),da.subVectors(r,i),Yf.subVectors(e,i);let l=fa.dot(Yf),c=da.dot(Yf);if(l<=0&&c<=0)return t.copy(i);Zf.subVectors(e,s);let u=fa.dot(Zf),h=da.dot(Zf);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(fa,o);Kf.subVectors(e,r);let d=fa.dot(Kf),p=da.dot(Kf);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(da,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return L0.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(L0,a);let g=1/(m+x+f);return o=x*g,a=f*g,t.copy(i).addScaledVector(fa,o).addScaledVector(da,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ki):Ki.fromBufferAttribute(r,o),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cu.copy(i.boundingBox)),cu.applyMatrix4(e.matrixWorld),this.union(cu)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wl),uu.subVectors(this.max,wl),pa.subVectors(e.a,wl),ma.subVectors(e.b,wl),ga.subVectors(e.c,wl),Ir.subVectors(ma,pa),Pr.subVectors(ga,ma),so.subVectors(pa,ga);let t=[0,-Ir.z,Ir.y,0,-Pr.z,Pr.y,0,-so.z,so.y,Ir.z,0,-Ir.x,Pr.z,0,-Pr.x,so.z,0,-so.x,-Ir.y,Ir.x,0,-Pr.y,Pr.x,0,-so.y,so.x,0];return!jf(t,pa,ma,ga,uu)||(t=[1,0,0,0,1,0,0,0,1],!jf(t,pa,ma,ga,uu))?!1:(hu.crossVectors(Ir,Pr),t=[hu.x,hu.y,hu.z],jf(t,pa,ma,ga,uu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zs=[new j,new j,new j,new j,new j,new j,new j,new j],Ki=new j,cu=new ii,pa=new j,ma=new j,ga=new j,Ir=new j,Pr=new j,so=new j,wl=new j,uu=new j,hu=new j,ro=new j;function jf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ro.fromArray(n,r);let a=s.x*Math.abs(ro.x)+s.y*Math.abs(ro.y)+s.z*Math.abs(ro.z),l=e.dot(ro),c=t.dot(ro),u=i.dot(ro);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var xn=new j,fu=new ot,Ey=0,tn=class extends $i{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ey++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gd,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=e!==void 0?qh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fu.fromBufferAttribute(this,t),fu.applyMatrix3(e),this.setXY(t,fu.x,fu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yd(e,this.array)}};var Hl=class extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Gl=class extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xe=class extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ay=new ii,Tl=new j,ed=new j,li=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ay.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tl.subVectors(e,this.center);let t=Tl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Tl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tl.copy(e.center).add(ed)),this.expandByPoint(Tl.copy(e.center).sub(ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ry=0,Ni=new nt,td=new vt,xa=new j,vi=new ii,El=new ii,In=new j,ht=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(j_(e)?Gl:Hl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return td.lookAt(e),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];El.setFromBufferAttribute(a),this.morphTargetsRelative?(In.addVectors(vi.min,El.min),vi.expandByPoint(In),In.addVectors(vi.max,El.max),vi.expandByPoint(In)):(vi.expandByPoint(El.min),vi.expandByPoint(El.max))}vi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)In.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(In));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)In.fromBufferAttribute(a,c),l&&(xa.fromBufferAttribute(e,c),In.add(xa)),s=Math.max(s,i.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new j,l[L]=new j;let u=new j,h=new j,f=new j,d=new ot,p=new ot,x=new ot,m=new j,g=new j;function _(L,E,C){c[L]=c[E]=c[C]=1,u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,C),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,C),h.sub(u),f.sub(u),p.sub(d),x.sub(d);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(F),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(F),a[L].add(m),a[E].add(m),a[C].add(m),l[L].add(g),l[E].add(g),l[C].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,E=v.length;L<E;++L){let C=v[L],F=C.start,D=C.count;for(let A=F,z=F+D;A<z;A+=3)_(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let b=new j,M=new j,w=new j,y=new j;function S(L){w.fromBufferAttribute(s,L),y.copy(w);let E=a[L];b.copy(E),b.sub(w.multiplyScalar(w.dot(E))).normalize(),M.crossVectors(y,E);let F=M.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,F)}for(let L=0,E=i.count;L<E;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new j,r=new j,o=new j,a=new j,l=new j,c=new j,u=new j,h=new j;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new tn(f,u,h)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gd,this.updateRanges=[],this.version=0,this.uuid=Ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=I0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=I0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function I0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ls()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ti=new j,Ts=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?qh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ul("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ul("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yd(e,this.data.array)}},nd=new j,Cy=new j,Ly=new at,Qi=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=nd.subVectors(i,t).cross(Cy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(nd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ly.getNormalMatrix(e),s=this.coplanarPoint(nd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Iy=0,Yn=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=Oa,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Md,this.blendDst=Sd,this.blendEquation=To,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pu,this.stencilZFail=Pu,this.stencilZPass=Pu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Qi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ot().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ks=new j,id=new j,du=new j,pu=new j,mo=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ks)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ks.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ks.copy(this.origin).addScaledVector(this.direction,t),Ks.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){id.copy(e).add(t).multiplyScalar(.5),du.copy(t).sub(e).normalize(),pu.copy(this.origin).sub(id);let r=e.distanceTo(t)*.5,o=-this.direction.dot(du),a=pu.dot(this.direction),l=-pu.dot(du),c=pu.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(id).addScaledVector(du,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ks.subVectors(e.center,this.origin);let i=Ks.dot(this.direction),s=Ks.dot(Ks)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ks)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=i.x-o.x,_=i.y-o.y,v=i.z-o.z,b=Math.abs(l),M=Math.abs(c),w=Math.abs(u),y,S,L,E,C,F,D,A,z,O,U,X;if(b>=M&&b>=w?(L=l,F=h,z=p,X=g,l>=0?(y=c,S=u,E=f,C=d,D=x,A=m,O=_,U=v):(y=u,S=c,E=d,C=f,D=m,A=x,O=v,U=_)):M>=w?(L=c,F=f,z=x,X=_,c>=0?(y=u,S=l,E=d,C=h,D=m,A=p,O=v,U=g):(y=l,S=u,E=h,C=d,D=p,A=m,O=g,U=v)):(L=u,F=d,z=m,X=v,u>=0?(y=l,S=c,E=h,C=f,D=p,A=x,O=g,U=_):(y=c,S=l,E=f,C=h,D=x,A=p,O=_,U=g)),L===0)return null;let P=y/L,I=S/L,V=1/L,ae=E-P*F,ee=C-I*F,k=D-P*z,Q=A-I*z,Y=O-P*X,J=U-I*X,ne=Y*Q-J*k,Se=ae*J-ee*Y,Ee=k*ee-Q*ae;if(s){if(ne<0||Se<0||Ee<0)return null}else if((ne<0||Se<0||Ee<0)&&(ne>0||Se>0||Ee>0))return null;let re=ne+Se+Ee;if(re===0)return null;let xe=V*(ne*F+Se*z+Ee*X);return(re>0?xe<0:xe>0)?null:this.at(xe/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},P0=new nt,oo=new mo,mu=new li,N0=new j,gu=new j,xu=new j,_u=new j,sd=new j,yu=new j,D0=new j,vu=new j,lt=class extends vt{constructor(e=new ht,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){yu.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(sd.fromBufferAttribute(h,e),o?yu.addScaledVector(sd,u):yu.addScaledVector(sd.sub(t),u))}t.add(yu)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mu.copy(i.boundingSphere),mu.applyMatrix4(r),oo.copy(e.ray).recast(e.near),!(mu.containsPoint(oo.origin)===!1&&(oo.intersectSphere(mu,N0)===null||oo.origin.distanceToSquared(N0)>(e.far-e.near)**2))&&(P0.copy(r).invert(),oo.copy(e.ray).applyMatrix4(P0),!(i.boundingBox!==null&&oo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,oo)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,M=v;b<M;b+=3){let w=a.getX(b),y=a.getX(b+1),S=a.getX(b+2);s=bu(this,g,e,i,c,u,h,w,y,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);s=bu(this,o,e,i,c,u,h,_,v,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,M=v;b<M;b+=3){let w=b,y=b+1,S=b+2;s=bu(this,g,e,i,c,u,h,w,y,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,v=m+1,b=m+2;s=bu(this,o,e,i,c,u,h,_,v,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Py(n,e,t,i,s,r,o,a){let l;if(e.side===wn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Rs,a),l===null)return null;vu.copy(a),vu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(vu);return c<t.near||c>t.far?null:{distance:c,point:vu.clone(),object:n}}function bu(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,gu),n.getVertexPosition(l,xu),n.getVertexPosition(c,_u);let u=Py(n,e,t,i,gu,xu,_u,D0);if(u){let h=new j;Fr.getBarycoord(D0,gu,xu,_u,h),s&&(u.uv=Fr.getInterpolatedAttribute(s,a,l,c,h,new ot)),r&&(u.uv1=Fr.getInterpolatedAttribute(r,a,l,c,h,new ot)),o&&(u.normal=Fr.getInterpolatedAttribute(o,a,l,c,h,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new j,materialIndex:0};Fr.getNormal(gu,xu,_u,f.normal),u.face=f,u.barycoord=h}return u}var Al=new Dt,F0=new Dt,U0=new Dt,Ny=new Dt,O0=new nt,Mu=new j,rd=new li,B0=new nt,od=new mo,Vl=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ud,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mu),this.boundingBox.expandByPoint(Mu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mu),this.boundingSphere.expandByPoint(Mu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rd.copy(this.boundingSphere),rd.applyMatrix4(s),e.ray.intersectsSphere(rd)!==!1&&(B0.copy(s).invert(),od.copy(e.ray).applyMatrix4(B0),!(this.boundingBox!==null&&od.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,od)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Dt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ud?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ag?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;F0.fromBufferAttribute(s.attributes.skinIndex,e),U0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Al.copy(t),t.set(0,0,0,0)):(Al.set(t.x,t.y,t.z,1),t.set(0,0,0)),Al.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=U0.getComponent(r);if(o!==0){let a=F0.getComponent(r);O0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Ny.copy(Al).applyMatrix4(O0),o)}}return t.isVector4&&(t.w=Al.w),t.applyMatrix4(this.bindMatrixInverse)}},La=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},er=class extends Sn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=dn,u=dn,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},k0=new nt,Dy=new nt,Wl=class n{constructor(e=[],t=[]){this.uuid=Ls(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new nt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Dy;k0.multiplyMatrices(a,t[r]),k0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new er(t,e,e,Oi,Si);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(Qe("Skeleton: No bone found with UUID:",r),o=new La),this.bones.push(o),this.boneInverses.push(new nt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},ji=class extends tn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_a=new nt,z0=new nt,Su=[],H0=new ii,Fy=new nt,Rl=new lt,Cl=new li,ln=class extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_a),H0.copy(e.boundingBox).applyMatrix4(_a),this.boundingBox.union(H0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_a),Cl.copy(e.boundingSphere).applyMatrix4(_a),this.boundingSphere.union(Cl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Rl.geometry=this.geometry,Rl.material=this.material,Rl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cl.copy(this.boundingSphere),Cl.applyMatrix4(i),e.ray.intersectsSphere(Cl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_a),z0.multiplyMatrices(i,_a),Rl.matrixWorld=z0,Rl.raycast(e,Su);for(let o=0,a=Su.length;o<a;o++){let l=Su[o];l.instanceId=r,l.object=this,t.push(l)}Su.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new er(new Float32Array(s*this.count),s,this.count,hh,Si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ao=new li,Uy=new ot(.5,.5),wu=new j,Or=class{constructor(e=new Qi,t=new Qi,i=new Qi,s=new Qi,r=new Qi,o=new Qi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],v=r[13],b=r[14],M=r[15];if(s[0].setComponents(c-o,d-u,g-p,M-_).normalize(),s[1].setComponents(c+o,d+u,g+p,M+_).normalize(),s[2].setComponents(c+a,d+h,g+x,M+v).normalize(),s[3].setComponents(c-a,d-h,g-x,M-v).normalize(),i)s[4].setComponents(l,f,m,b).normalize(),s[5].setComponents(c-l,d-f,g-m,M-b).normalize();else if(s[4].setComponents(c-l,d-f,g-m,M-b).normalize(),t===Fi)s[5].setComponents(c+l,d+f,g+m,M+b).normalize();else if(t===Ta)s[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ao.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(e){ao.center.set(0,0,0);let t=Uy.distanceTo(e.center);return ao.radius=.7071067811865476+t,ao.applyMatrix4(e.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(wu.x=s.normal.x>0?e.max.x:e.min.x,wu.y=s.normal.y>0?e.max.y:e.min.y,wu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},G0=new nt,Vu=class n{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];G0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Or),i[s].setFromProjectionMatrix(G0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Or),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ia=class extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wu=new j,Xu=new j,V0=new nt,Ll=new mo,Tu=new li,ad=new j,W0=new j,go=class extends vt{constructor(e=new ht,t=new Ia){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Wu.fromBufferAttribute(t,s-1),Xu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Wu.distanceTo(Xu);e.setAttribute("lineDistance",new Xe(i,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tu.copy(i.boundingSphere),Tu.applyMatrix4(s),Tu.radius+=r,e.ray.intersectsSphere(Tu)===!1)return;V0.copy(s).invert(),Ll.copy(e.ray).applyMatrix4(V0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=u.getX(x),_=u.getX(x+1),v=Eu(this,e,Ll,l,g,_,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=Eu(this,e,Ll,l,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Eu(this,e,Ll,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Eu(this,e,Ll,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Eu(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Wu.fromBufferAttribute(a,s),Xu.fromBufferAttribute(a,r),t.distanceSqToSegment(Wu,Xu,ad,W0)>i)return;ad.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ad);if(!(c<e.near||c>e.far))return{distance:c,point:W0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var X0=new j,q0=new j,Xl=class extends go{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)X0.fromBufferAttribute(t,s),q0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+X0.distanceTo(q0);e.setAttribute("lineDistance",new Xe(i,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ql=class extends go{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Br=class extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Y0=new nt,fd=new mo,Au=new li,Ru=new j,xo=class extends vt{constructor(e=new ht,t=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Au.copy(i.boundingSphere),Au.applyMatrix4(s),Au.radius+=r,e.ray.intersectsSphere(Au)===!1)return;Y0.copy(s).invert(),fd.copy(e.ray).applyMatrix4(Y0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);Ru.fromBufferAttribute(h,m),Z0(Ru,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Ru.fromBufferAttribute(h,p),Z0(Ru,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Z0(n,e,t,i,s,r,o){let a=fd.distanceSqToPoint(n);if(a<t){let l=new j;fd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Yl=class extends Sn{constructor(e=[],t=Eo,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_o=class extends Sn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var tr=class extends Sn{constructor(e,t,i=ns,s,r,o,a=dn,l=dn,c,u=$s,h=1){if(u!==$s&&u!==cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zl=class extends tr{constructor(e,t=ns,i=Eo,s,r,o=dn,a=dn,l,c=$s){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Kl=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pa=class n extends ht{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2));function p(x,m,g,_,v,b,M,w,y,S,L){let E=b/y,C=M/S,F=b/2,D=M/2,A=w/2,z=y+1,O=S+1,U=0,X=0,P=new j;for(let I=0;I<O;I++){let V=I*C-D;for(let ae=0;ae<z;ae++){let ee=ae*E-F;P[x]=ee*_,P[m]=V*v,P[g]=A,c.push(P.x,P.y,P.z),P[x]=0,P[m]=0,P[g]=w>0?1:-1,u.push(P.x,P.y,P.z),h.push(ae/y),h.push(1-I/S),U+=1}}for(let I=0;I<S;I++)for(let V=0;V<y;V++){let ae=f+V+z*I,ee=f+V+z*(I+1),k=f+(V+1)+z*(I+1),Q=f+(V+1)+z*I;l.push(ae,ee,Q),l.push(ee,k,Q),X+=6}a.addGroup(d,X,L),d+=X,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var es=class n extends ht{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],m=i/2,g=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function _(){let b=new j,M=new j,w=0,y=(t-e)/i;for(let S=0;S<=r;S++){let L=[],E=S/r,C=E*(t-e)+e;for(let F=0;F<=s;F++){let D=F/s,A=D*l+a,z=Math.sin(A),O=Math.cos(A);M.x=C*z,M.y=-E*i+m,M.z=C*O,h.push(M.x,M.y,M.z),b.set(z,y,O).normalize(),f.push(b.x,b.y,b.z),d.push(D,1-E),L.push(p++)}x.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let E=x[L][S],C=x[L+1][S],F=x[L+1][S+1],D=x[L][S+1];(e>0||L!==0)&&(u.push(E,C,D),w+=3),(t>0||L!==r-1)&&(u.push(C,F,D),w+=3)}c.addGroup(g,w,0),g+=w}function v(b){let M=p,w=new ot,y=new j,S=0,L=b===!0?e:t,E=b===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),p++;let C=p;for(let F=0;F<=s;F++){let A=F/s*l+a,z=Math.cos(A),O=Math.sin(A);y.x=L*O,y.y=m*E,y.z=L*z,h.push(y.x,y.y,y.z),f.push(0,E,0),w.x=z*.5+.5,w.y=O*.5*E+.5,d.push(w.x,w.y),p++}for(let F=0;F<s;F++){let D=M+F,A=C+F;b===!0?u.push(A,A+1,D):u.push(A+1,A,D),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qu=class n extends ht{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new j,b=new j,M=new j;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],b),d(t[w+2],M),l(v,b,M,_)}function l(_,v,b,M){let w=M+1,y=[];for(let S=0;S<=w;S++){y[S]=[];let L=_.clone().lerp(b,S/w),E=v.clone().lerp(b,S/w),C=w-S;for(let F=0;F<=C;F++)F===0&&S===w?y[S][F]=L:y[S][F]=L.clone().lerp(E,F/C)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){let E=Math.floor(L/2);L%2===0?(f(y[S][E+1]),f(y[S+1][E]),f(y[S][E])):(f(y[S][E+1]),f(y[S+1][E+1]),f(y[S+1][E]))}}function c(_){let v=new j;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(_),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function u(){let _=new j;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let b=m(_)/2/Math.PI+.5,M=g(_)/Math.PI+.5;o.push(b,1-M)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let v=o[_+0],b=o[_+2],M=o[_+4],w=Math.max(v,b,M),y=Math.min(v,b,M);w>.9&&y<.1&&(v<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,v){let b=_*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function p(){let _=new j,v=new j,b=new j,M=new j,w=new ot,y=new ot,S=new ot;for(let L=0,E=0;L<r.length;L+=9,E+=6){_.set(r[L+0],r[L+1],r[L+2]),v.set(r[L+3],r[L+4],r[L+5]),b.set(r[L+6],r[L+7],r[L+8]),w.set(o[E+0],o[E+1]),y.set(o[E+2],o[E+3]),S.set(o[E+4],o[E+5]),M.copy(_).add(v).add(b).divideScalar(3);let C=m(M);x(w,E+0,_,C),x(y,E+2,v,C),x(S,E+4,b,C)}}function x(_,v,b,M){M<0&&_.x===1&&(o[v]=_.x-1),b.x===0&&b.z===0&&(o[v]=M/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var kr=class n extends qu{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ui=class n extends ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let _=g*f-o;for(let v=0;v<c;v++){let b=v*h-r;p.push(b,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let v=_+c*g,b=_+c*(g+1),M=_+1+c*(g+1),w=_+1+c*g;d.push(v,b,w),d.push(b,M,w)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ql=class n extends ht{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new j,p=new ot;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let _=g+m,v=_,b=_+i+1,M=_+i+2,w=_+1;a.push(v,b,w),a.push(b,M,w)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var zr=class n extends ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new j,f=new j,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let _=[],v=g/i,b=o+v*a,M=e*Math.cos(b),w=Math.sqrt(e*e-M*M),y=0;g===0&&o===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let L=S/t,E=s+L*r;h.x=-w*Math.cos(E),h.y=M,h.z=w*Math.sin(E),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(L+y,1-v),_.push(c++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let v=u[g][_+1],b=u[g][_],M=u[g+1][_],w=u[g+1][_+1];(g!==0||o>0)&&d.push(v,b,w),(g!==i-1||l<Math.PI)&&d.push(b,M,w)}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Co(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(K0(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(K0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Kn(n){let e={};for(let t=0;t<n.length;t++){let i=Co(n[t]);for(let s in i)e[s]=i[s]}return e}function K0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Oy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Xg={clone:Co,merge:Kn},By=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ky=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=By,this.fragmentShader=ky,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Co(e.uniforms),this.uniformsGroups=Oy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[i].value=new j().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new at().fromArray(s.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yu=class extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nr=class extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},si=class extends nr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return uo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){uo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Jl=class extends Yn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ne(16777215),this.specular=new Ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var nn=class extends Yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zu=class extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ku=class extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Il(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function zy(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Q0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function Hy(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Es=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qu=class extends Es{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lo,endingEnd:lo}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case co:r=e,a=2*t-i;break;case Dl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case co:o=e,l=2*i-t;break;case Dl:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,b=d*m-d*x;for(let M=0;M!==a;++M)r[M]=g*o[u+M]+_*o[c+M]+v*o[l+M]+b*o[h+M];return r}},$l=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Ju=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$u=class extends Es{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*f+p*2,_=h[g],v=h[g+1],b=e*f+p*2,M=u[b],w=u[b+1],y=Vy(i,t,_,M,s);r[p]=qg(y,x,v,w,m)}return r}};function qg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Gy(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Vy(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=qg(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Gy(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ci=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Il(e.settings)&&(i.settings={inTangents:Dr(e.settings.inTangents,Array),outTangents:Dr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $u(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ho:t=this.InterpolantFactoryMethodDiscrete;break;case fo:t=this.InterpolantFactoryMethodLinear;break;case Iu:t=this.InterpolantFactoryMethodSmooth;break;case hd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return Iu;case this.InterpolantFactoryMethodBezier:return hd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Il(this.settings)&&(J0(this.settings.inTangents,e),J0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Il(this.settings)&&($0(this.settings.inTangents,e),$0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){rt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ey(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Iu,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Il(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function J0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function $0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=fo;var ir=class extends ci{constructor(e,t,i){super(e,t,i)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=ho;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}};jl.prototype.ValueTypeName="color";var sr=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}};sr.prototype.ValueTypeName="number";var ju=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},rr=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ju(this.times,this.values,this.getValueSize(),e)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends ci{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=ho;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends ci{constructor(e,t,i,s){super(e,t,i,s)}};Hr.prototype.ValueTypeName="vector";var yo=class{constructor(e="",t=-1,i=[],s=Xh){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Ls(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Xy(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(ci.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=zy(l);l=Q0(l,1,u),c=Q0(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new sr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Wy(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return sr;case"vector":case"vector2":case"vector3":case"vector4":return Hr;case"color":return jl;case"quaternion":return rr;case"bool":case"boolean":return ir;case"string":return or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Xy(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Wy(n.type);if(n.times===void 0){let i=[],s=[];Hy(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Il(n.settings)&&(t.settings={inTangents:Dr(n.settings.inTangents,Float32Array),outTangents:Dr(n.settings.outTangents,Float32Array)}),t}var ws={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(j0(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!j0(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function j0(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var eh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yg=new eh,As=class{constructor(e){this.manager=e!==void 0?e:Yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs={},dd=class extends Error{constructor(e,t){super(e),this.response=t}},Na=class extends As{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ws.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Qs[e]!==void 0){Qs[e].push({onLoad:t,onProgress:i,onError:s});return}Qs[e]=[],Qs[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Qs[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){_();function _(){h.read().then(({done:v,value:b})=>{if(v)g.close();else{x+=b.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let w=0,y=u.length;w<y;w++){let S=u[w];S.onProgress&&S.onProgress(M)}g.enqueue(b),_()}},v=>{g.error(v)})}}});return new Response(m)}else throw new dd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ws.add(`file:${e}`,c);let u=Qs[e];delete Qs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Qs[e];if(u===void 0)throw this.manager.itemError(e),c;delete Qs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ya=new WeakMap,th=class extends As{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ws.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=ya.get(o);h===void 0&&(h=[],ya.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Ea("img");function l(){u(),t&&t(this);let h=ya.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}ya.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),ws.remove(`image:${e}`);let f=ya.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}ya.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ws.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ec=class extends As{constructor(e){super(e)}load(e,t,i,s){let r=new Sn,o=new th(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},vo=class extends vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bo=class extends vo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ld=new nt,eg=new j,tg=new j,Da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;eg.setFromMatrixPosition(e.matrixWorld),t.position.copy(eg),tg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ld,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ta||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cu=new j,Lu=new fn,Ss=new j,tc=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cu,Lu,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cu,Lu,Ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Cu,Lu,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cu,Lu,Ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Nr=new j,ng=new ot,ig=new ot,Mn=class extends tc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(Pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z)}getViewSize(e,t){return this.getViewBounds(e,ng,ig),t.subVectors(ig,ng)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pd=class extends Da{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=po*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},nc=class extends vo{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new pd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},md=class extends Da{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},ic=class extends vo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new md}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ar=class extends tc{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gd=class extends Da{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends vo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new gd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var lr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Mo=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var cd=new WeakMap,sc=class extends As{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ws.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{cd.has(o)===!0?(s&&s(cd.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ws.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),cd.set(l,c),ws.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ws.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var va=-90,ba=1,Fa=class extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(va,ba,e,t);s.layers=this.layers,this.add(s);let r=new Mn(va,ba,e,t);r.layers=this.layers,this.add(r);let o=new Mn(va,ba,e,t);o.layers=this.layers,this.add(o);let a=new Mn(va,ba,e,t);a.layers=this.layers,this.add(a);let l=new Mn(va,ba,e,t);l.layers=this.layers,this.add(l);let c=new Mn(va,ba,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},nh=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ih=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)i[r+a]=i[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(i,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,o=s;r!==o;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[i+o]}_slerp(e,t,i,s){fn.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let o=this._workIndex*r;fn.multiplyQuaternionsFlat(e,o,e,t,e,i),fn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,i,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[i+a]*s}}_lerpAdditive(e,t,i,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[i+o]*s}}},Kd="\\[\\]\\.:\\/",qy=new RegExp("["+Kd+"]","g"),Qd="[^"+Kd+"]",Yy="[^"+Kd.replace("\\.","")+"]",Zy=/((?:WC+[\/:])*)/.source.replace("WC",Qd),Ky=/(WCOD+)?/.source.replace("WCOD",Yy),Qy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qd),Jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qd),$y=new RegExp("^"+Zy+Ky+Qy+Jy+"$"),jy=["material","materials","bones","map"],xd=class{constructor(e,t,i){let s=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qy,"")}static parseTrackName(e){let t=$y.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=xd;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sh=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:lo,endingEnd:lo};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Cg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Ig:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Xh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,o=i===Lg;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(i===Rg){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=co,s.endingEnd=co):(e?s.endingStart=this.zeroSlopeAtStart?co:lo:s.endingStart=Dl,t?s.endingEnd=this.zeroSlopeAtEnd?co:lo:s.endingEnd=Dl)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=i,this}},ev=new Float32Array(1),rc=class extends $i{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,p=u[d];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;p=new ih(Gt.create(i,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new $l(new Float32Array(2),new Float32Array(2),1,ev),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,o=typeof e=="string"?yo.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(i===void 0&&(o!==null?i=o.blendMode:i=Xh),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===i)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new sh(this,o,t,i);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?yo.findByName(i,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let o in i){let a=i[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var oc=class extends js{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var _d=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Jd(n,e,t,i){let s=tv(i);switch(t){case Ud:return n*e;case hh:return n*e/s.components*s.byteLength;case fh:return n*e/s.components*s.byteLength;case Gr:return n*e*2/s.components*s.byteLength;case dh:return n*e*2/s.components*s.byteLength;case Od:return n*e*3/s.components*s.byteLength;case Oi:return n*e*4/s.components*s.byteLength;case ph:return n*e*4/s.components*s.byteLength;case cc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hc:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gh:case _h:return Math.max(n,16)*Math.max(e,8)/4;case mh:case xh:return Math.max(n,8)*Math.max(e,8)/2;case yh:case vh:case Mh:case Sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bh:case dc:case wh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Oh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kh:case zh:case Hh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gh:case Vh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pc:case Wh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tv(n){switch(n){case hi:case Pd:return{byteLength:1,components:1};case za:case Nd:case is:return{byteLength:2,components:1};case ch:case uh:return{byteLength:2,components:4};case ns:case lh:case Si:return{byteLength:4,components:1};case Dd:case Fd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function m1(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function iv(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rv=`#ifdef USE_ALPHAHASH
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
#endif`,ov=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,av=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uv=`#ifdef USE_AOMAP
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
#endif`,hv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fv=`#ifdef USE_BATCHING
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
#endif`,dv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xv=`#ifdef USE_IRIDESCENCE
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
#endif`,_v=`#ifdef USE_BUMPMAP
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
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Av=`#define PI 3.141592653589793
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
} // validated`,Rv=`vec3 transformedNormal = objectNormal;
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
#endif`,Cv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kv=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wv=`#ifdef USE_GRADIENTMAP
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
}`,Xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eb=`PhysicalMaterial material;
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
#endif`,tb=`uniform sampler2D dfgLUT;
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
}`,nb=`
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
#endif`,ib=`#if defined( RE_IndirectDiffuse )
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
#endif`,sb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ob=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ub=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,db=`#if defined( USE_POINTS_UV )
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
#endif`,pb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xb=`#if defined( USE_MORPHCOLORS )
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
#endif`,_b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yb=`#ifdef USE_MORPHTARGETS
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
#endif`,vb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Eb=`#ifdef USE_NORMALMAP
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
#endif`,Ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ib=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Db=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ub=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ob=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gb=`float getShadowMask() {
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
}`,Vb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wb=`#ifdef USE_SKINNING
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
#endif`,Xb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qb=`#ifdef USE_SKINNING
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
#endif`,Yb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jb=`#ifdef USE_TRANSMISSION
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
#endif`,$b=`#ifdef USE_TRANSMISSION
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
#endif`,jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sM=`uniform sampler2D t2D;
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oM=`uniform float backgroundBlurriness;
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
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cM=`#include <common>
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
}`,uM=`#if DEPTH_PACKING == 3200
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
}`,hM=`#define DISTANCE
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
}`,fM=`#define DISTANCE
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
}`,dM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mM=`uniform float scale;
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
}`,gM=`uniform vec3 diffuse;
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
}`,xM=`#include <common>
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
}`,_M=`uniform vec3 diffuse;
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
}`,yM=`#define LAMBERT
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
}`,vM=`#define LAMBERT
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
}`,bM=`#define MATCAP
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
}`,MM=`#define MATCAP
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
}`,SM=`#define NORMAL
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
}`,wM=`#define NORMAL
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
}`,TM=`#define PHONG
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
}`,EM=`#define PHONG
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
}`,AM=`#define STANDARD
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
}`,RM=`#define STANDARD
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
}`,CM=`#define TOON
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
}`,LM=`#define TOON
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
}`,IM=`uniform float size;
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
}`,PM=`uniform vec3 diffuse;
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
}`,NM=`#include <common>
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
}`,DM=`uniform vec3 color;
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
}`,FM=`uniform float rotation;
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
}`,UM=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:sv,alphahash_pars_fragment:rv,alphamap_fragment:ov,alphamap_pars_fragment:av,alphatest_fragment:lv,alphatest_pars_fragment:cv,aomap_fragment:uv,aomap_pars_fragment:hv,batching_pars_vertex:fv,batching_vertex:dv,begin_vertex:pv,beginnormal_vertex:mv,bsdfs:gv,iridescence_fragment:xv,bumpmap_pars_fragment:_v,clipping_planes_fragment:yv,clipping_planes_pars_fragment:vv,clipping_planes_pars_vertex:bv,clipping_planes_vertex:Mv,color_fragment:Sv,color_pars_fragment:wv,color_pars_vertex:Tv,color_vertex:Ev,common:Av,defaultnormal_vertex:Rv,displacementmap_pars_vertex:Cv,displacementmap_vertex:Lv,emissivemap_fragment:Iv,emissivemap_pars_fragment:Pv,colorspace_fragment:Nv,colorspace_pars_fragment:Dv,envmap_fragment:Fv,envmap_common_pars_fragment:Uv,envmap_pars_fragment:Ov,envmap_pars_vertex:Bv,envmap_physical_pars_fragment:Kv,envmap_vertex:kv,fog_vertex:zv,fog_pars_vertex:Hv,fog_fragment:Gv,fog_pars_fragment:Vv,gradientmap_pars_fragment:Wv,lightmap_pars_fragment:Xv,lights_lambert_fragment:qv,lights_lambert_pars_fragment:Yv,lights_pars_begin:Zv,lights_toon_fragment:Qv,lights_toon_pars_fragment:Jv,lights_phong_fragment:$v,lights_phong_pars_fragment:jv,lights_physical_fragment:eb,lights_physical_pars_fragment:tb,lights_fragment_begin:nb,lights_fragment_maps:ib,lights_fragment_end:sb,lightprobes_pars_fragment:rb,logdepthbuf_fragment:ob,logdepthbuf_pars_fragment:ab,logdepthbuf_pars_vertex:lb,logdepthbuf_vertex:cb,map_fragment:ub,map_pars_fragment:hb,map_particle_fragment:fb,map_particle_pars_fragment:db,metalnessmap_fragment:pb,metalnessmap_pars_fragment:mb,morphinstance_vertex:gb,morphcolor_vertex:xb,morphnormal_vertex:_b,morphtarget_pars_vertex:yb,morphtarget_vertex:vb,normal_fragment_begin:bb,normal_fragment_maps:Mb,normal_pars_fragment:Sb,normal_pars_vertex:wb,normal_vertex:Tb,normalmap_pars_fragment:Eb,clearcoat_normal_fragment_begin:Ab,clearcoat_normal_fragment_maps:Rb,clearcoat_pars_fragment:Cb,iridescence_pars_fragment:Lb,opaque_fragment:Ib,packing:Pb,premultiplied_alpha_fragment:Nb,project_vertex:Db,dithering_fragment:Fb,dithering_pars_fragment:Ub,roughnessmap_fragment:Ob,roughnessmap_pars_fragment:Bb,shadowmap_pars_fragment:kb,shadowmap_pars_vertex:zb,shadowmap_vertex:Hb,shadowmask_pars_fragment:Gb,skinbase_vertex:Vb,skinning_pars_vertex:Wb,skinning_vertex:Xb,skinnormal_vertex:qb,specularmap_fragment:Yb,specularmap_pars_fragment:Zb,tonemapping_fragment:Kb,tonemapping_pars_fragment:Qb,transmission_fragment:Jb,transmission_pars_fragment:$b,uv_pars_fragment:jb,uv_pars_vertex:eM,uv_vertex:tM,worldpos_vertex:nM,background_vert:iM,background_frag:sM,backgroundCube_vert:rM,backgroundCube_frag:oM,cube_vert:aM,cube_frag:lM,depth_vert:cM,depth_frag:uM,distance_vert:hM,distance_frag:fM,equirect_vert:dM,equirect_frag:pM,linedashed_vert:mM,linedashed_frag:gM,meshbasic_vert:xM,meshbasic_frag:_M,meshlambert_vert:yM,meshlambert_frag:vM,meshmatcap_vert:bM,meshmatcap_frag:MM,meshnormal_vert:SM,meshnormal_frag:wM,meshphong_vert:TM,meshphong_frag:EM,meshphysical_vert:AM,meshphysical_frag:RM,meshtoon_vert:CM,meshtoon_frag:LM,points_vert:IM,points_frag:PM,shadow_vert:NM,shadow_frag:DM,sprite_vert:FM,sprite_frag:UM},Ve={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Ps={basic:{uniforms:Kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Kn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Kn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Kn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Ne(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Kn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Kn([Ve.points,Ve.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Kn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Kn([Ve.common,Ve.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Kn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Kn([Ve.sprite,Ve.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Kn([Ve.common,Ve.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Kn([Ve.lights,Ve.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Ps.physical={uniforms:Kn([Ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Yh={r:0,b:0,g:0},OM=new nt,g1=new at;g1.set(-1,0,0,0,1,0,0,0,1);function BM(n,e,t,i,s,r){let o=new Ne(0),a=s===!0?0:1,l,c,u=null,h=0,f=null;function d(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let b=_.backgroundBlurriness>0;v=e.get(v,b)}return v}function p(_){let v=!1,b=d(_);b===null?m(o,a):b&&b.isColor&&(m(b,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,v){let b=d(v);b&&b.isCubeTexture?(c===void 0&&(c=new lt(new Pa(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Co(Ps.backgroundCube.uniforms),vertexShader:Ps.backgroundCube.vertexShader,fragmentShader:Ps.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(OM.makeRotationFromEuler(v.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(g1),c.material.toneMapped=xt.getTransfer(b.colorSpace)!==Ot,(u!==b||h!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new lt(new Ui(2,2),new kn({name:"BackgroundMaterial",uniforms:Co(Ps.background.uniforms),vertexShader:Ps.background.vertexShader,fragmentShader:Ps.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=xt.getTransfer(b.colorSpace)!==Ot,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,v){_.getRGB(Yh,Zd(n)),t.buffers.color.setClear(Yh.r,Yh.g,Yh.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:x,dispose:g}}function kM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(C,F,D,A,z){let O=!1,U=h(C,A,D,F);r!==U&&(r=U,c(r.object)),O=d(C,A,D,z),O&&p(C,A,D,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,b(C,F,D,A),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function h(C,F,D,A){let z=A.wireframe===!0,O=i[F.id];O===void 0&&(O={},i[F.id]=O);let U=C.isInstancedMesh===!0?C.id:0,X=O[U];X===void 0&&(X={},O[U]=X);let P=X[D.id];P===void 0&&(P={},X[D.id]=P);let I=P[z];return I===void 0&&(I=f(l()),P[z]=I),I}function f(C){let F=[],D=[],A=[];for(let z=0;z<t;z++)F[z]=0,D[z]=0,A[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:A,object:C,attributes:{},index:null}}function d(C,F,D,A){let z=r.attributes,O=F.attributes,U=0,X=D.getAttributes();for(let P in X)if(X[P].location>=0){let V=z[P],ae=O[P];if(ae===void 0&&(P==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),P==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor)),V===void 0||V.attribute!==ae||ae&&V.data!==ae.data)return!0;U++}return r.attributesNum!==U||r.index!==A}function p(C,F,D,A){let z={},O=F.attributes,U=0,X=D.getAttributes();for(let P in X)if(X[P].location>=0){let V=O[P];V===void 0&&(P==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),P==="instanceColor"&&C.instanceColor&&(V=C.instanceColor));let ae={};ae.attribute=V,V&&V.data&&(ae.data=V.data),z[P]=ae,U++}r.attributes=z,r.attributesNum=U,r.index=A}function x(){let C=r.newAttributes;for(let F=0,D=C.length;F<D;F++)C[F]=0}function m(C){g(C,0)}function g(C,F){let D=r.newAttributes,A=r.enabledAttributes,z=r.attributeDivisors;D[C]=1,A[C]===0&&(n.enableVertexAttribArray(C),A[C]=1),z[C]!==F&&(n.vertexAttribDivisor(C,F),z[C]=F)}function _(){let C=r.newAttributes,F=r.enabledAttributes;for(let D=0,A=F.length;D<A;D++)F[D]!==C[D]&&(n.disableVertexAttribArray(D),F[D]=0)}function v(C,F,D,A,z,O,U){U===!0?n.vertexAttribIPointer(C,F,D,z,O):n.vertexAttribPointer(C,F,D,A,z,O)}function b(C,F,D,A){x();let z=A.attributes,O=D.getAttributes(),U=F.defaultAttributeValues;for(let X in O){let P=O[X];if(P.location>=0){let I=z[X];if(I===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(I=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(I=C.instanceColor)),I!==void 0){let V=I.normalized,ae=I.itemSize,ee=e.get(I);if(ee===void 0)continue;let k=ee.buffer,Q=ee.type,Y=ee.bytesPerElement,J=Q===n.INT||Q===n.UNSIGNED_INT||I.gpuType===lh;if(I.isInterleavedBufferAttribute){let ne=I.data,Se=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,Ee=I.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let re=0;re<P.locationSize;re++)g(P.location+re,ne.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let re=0;re<P.locationSize;re++)m(P.location+re);n.bindBuffer(n.ARRAY_BUFFER,k);for(let re=0;re<P.locationSize;re++)v(P.location+re,ae/P.locationSize,Q,V,Se*Y,(Ee+ae/P.locationSize*re)*Y,J)}else{if(I.isInstancedBufferAttribute){for(let ne=0;ne<P.locationSize;ne++)g(P.location+ne,I.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let ne=0;ne<P.locationSize;ne++)m(P.location+ne);n.bindBuffer(n.ARRAY_BUFFER,k);for(let ne=0;ne<P.locationSize;ne++)v(P.location+ne,ae/P.locationSize,Q,V,ae*Y,ae/P.locationSize*ne*Y,J)}}else if(U!==void 0){let V=U[X];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(P.location,V);break;case 3:n.vertexAttrib3fv(P.location,V);break;case 4:n.vertexAttrib4fv(P.location,V);break;default:n.vertexAttrib1fv(P.location,V)}}}}_()}function M(){L();for(let C in i){let F=i[C];for(let D in F){let A=F[D];for(let z in A){let O=A[z];for(let U in O)u(O[U].object),delete O[U];delete A[z]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let F=i[C.id];for(let D in F){let A=F[D];for(let z in A){let O=A[z];for(let U in O)u(O[U].object),delete O[U];delete A[z]}}delete i[C.id]}function y(C){for(let F in i){let D=i[F];for(let A in D){let z=D[A];if(z[C.id]===void 0)continue;let O=z[C.id];for(let U in O)u(O[U].object),delete O[U];delete z[C.id]}}}function S(C){for(let F in i){let D=i[F],A=C.isInstancedMesh===!0?C.id:0,z=D[A];if(z!==void 0){for(let O in z){let U=z[O];for(let X in U)u(U[X].object),delete U[X];delete z[O]}delete D[A],Object.keys(D).length===0&&delete i[F]}}}function L(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function zM(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function HM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Oi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==hi&&y!==Si&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:b,maxSamples:M,samples:w}}function GM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Qi,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:i,v=_*4,b=g.clippingState||null;l.value=b,b=u(p,f,v,d);for(let M=0;M!==v;++M)b[M]=t[M];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,b=d;v!==x;++v,b+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var _c=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pa(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Co(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:wo});r.uniforms.tEquirect.value=t;let o=new lt(s,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=an),new Fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Zg=256,VM=3,WM=20,x1=256,_1=16,XM=3,qM=new j,YM=new Ne,Kh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fa(1,10,null),this._boxMesh=new lt(new Pa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=qM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(YM));let m=new Fa(i,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zg,Xd(e))}_fromTexture(e,t){e.mapping===Eo||e.mapping===Ba?this._setSize(e.image.length===0?Zg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Kg(e,!1,!1),i=Math.log2(e)-VM;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Eo||e.mapping===Ba?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ZM(),this._integrationMaterial=KM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_1);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-XM)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(x1*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=QM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Kg(n,e,t){return new _c(n,{minFilter:ui,generateMipmaps:e,type:is,colorSpace:ni,depthBuffer:t})}function yc(n,e,t){return new kn({name:n,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:wn,blending:wo,depthTest:!1,depthWrite:!1})}function ZM(){return yc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${x1}u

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
	`)}function KM(){return yc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_1}},`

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
	`)}function QM(){return yc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${WM}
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
	`)}function Qg(){return yc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jg(){return yc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function JM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===rh||d===oh)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new _c(p.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===rh||d===oh,x=d===Eo||d===Ba;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Kh(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Kh(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===rh?f.mapping=Eo:d===oh&&(f.mapping=Ba),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function $M(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&uo("WebGLRenderer: "+i+" extension not supported."),s}}}function jM(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?Gl:Hl,b=new v(Math.ceil(_/3)*6,1),M=b.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,L=0;S<_;S+=3){let E=y[S+0],C=y[S+1],F=y[S+2];M[L++]=E,M[L++]=C,M[L++]=C,M[L++]=F,M[L++]=F,M[L++]=E}}else{g=m.version;for(let y=0,S=0;y<_;y+=3){let L=y+0,E=y+1,C=y+2;M[S++]=L,M[S++]=E,M[S++]=E,M[S++]=C,M[S++]=C,M[S++]=L}}b.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,b)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function eS(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*o,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function tS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function nS(n,e,t){let i=new WeakMap,s=new Dt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let L=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let b=a.attributes.position.count*v,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*M*4*h),y=new Ol(w,b,M,h);y.type=Si,y.needsUpdate=!0;let S=v*4;for(let E=0;E<h;E++){let C=m[E],F=g[E],D=_[E],A=b*M*4*E;for(let z=0;z<C.count;z++){let O=z*S;d===!0&&(s.fromBufferAttribute(C,z),w[A+O+0]=s.x,w[A+O+1]=s.y,w[A+O+2]=s.z,w[A+O+3]=0),p===!0&&(s.fromBufferAttribute(F,z),w[A+O+4]=s.x,w[A+O+5]=s.y,w[A+O+6]=s.z,w[A+O+7]=0),x===!0&&(s.fromBufferAttribute(D,z),w[A+O+8]=s.x,w[A+O+9]=s.y,w[A+O+10]=s.z,w[A+O+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:y,size:new ot(b,M)},i.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function iS(n,e,t,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var sS={[wd]:"LINEAR_TONE_MAPPING",[Td]:"REINHARD_TONE_MAPPING",[Ed]:"CINEON_TONE_MAPPING",[Ad]:"ACES_FILMIC_TONE_MAPPING",[Cd]:"AGX_TONE_MAPPING",[Ld]:"NEUTRAL_TONE_MAPPING",[Rd]:"CUSTOM_TONE_MAPPING"};function rS(n,e,t,i,s,r){let o=new bi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ht;u.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let h=new Yu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new lt(u,h),d=new ar(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,v=[],b=!1;this.setSize=function(M,w){o.setSize(M,w),a!==null&&a.setSize(M,w),l!==null&&l.setSize(M,w);for(let y=0;y<v.length;y++){let S=v[y];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){v=M,b=v.length>0&&v[0].isRenderPass===!0;let w=o.width,y=o.height;v.length>0&&a===null&&(a=new bi(w,y,{type:is,depthBuffer:!1,stencilBuffer:!1}),l=new bi(w,y,{type:is,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(L=>L.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new tr(w,y),r===!0&&(c.format=cr,c.type=Ro)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let L=0;L<v.length;L++){let E=v[L];E.setSize&&E.setSize(w,y),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(M,w){if(m||M.toneMapping===Cs&&v.length===0)return!1;if(_=w,w!==null){let y=w.width,S=w.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return b===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Cs,!0},this.hasRenderPass=function(){return b},this.end=function(M,w){M.toneMapping=g,m=!0;let y=o,S=a;for(let L=0;L<v.length;L++){let E=v[L];E.enabled!==!1&&(E.render(M,S,y,w),E.needsSwap!==!1&&(y=S,S=S===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,h.defines={},xt.getTransfer(p)===Ot&&(h.defines.SRGB_TRANSFER="");let L=sS[x];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(_),M.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var y1=new Sn,v1=new tr(1,1),b1=new Zl(1),M1=new Ol,S1=new Gu,w1=new Yl,$g=[],jg=[],e1=new Float32Array(16),t1=new Float32Array(9),n1=new Float32Array(4);function Xa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=$g[s];if(r===void 0&&(r=new Float32Array(s),$g[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qh(n,e){let t=jg[e];t===void 0&&(t=new Int32Array(e),jg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function oS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function aS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function lS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function cS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function uS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,i))return;n1.set(i),n.uniformMatrix2fv(this.addr,!1,n1),En(t,i)}}function hS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,i))return;t1.set(i),n.uniformMatrix3fv(this.addr,!1,t1),En(t,i)}}function fS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,i))return;e1.set(i),n.uniformMatrix4fv(this.addr,!1,e1),En(t,i)}}function dS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function pS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function mS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function gS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function xS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _S(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function yS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function vS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function Jh(n){return n.version===0&&(n.compareFunction=Hd,n.needsUpdate=!0),n}function bS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Jh(v1):r=y1,t.setTexture2D(e||r,s)}function MS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||S1,s)}function SS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Jh(b1):r=w1,t.setTextureCube(e||r,s)}function wS(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||M1,s)}function TS(n){switch(n){case 5126:return oS;case 35664:return aS;case 35665:return lS;case 35666:return cS;case 35674:return uS;case 35675:return hS;case 35676:return fS;case 5124:case 35670:return dS;case 35667:case 35671:return pS;case 35668:case 35672:return mS;case 35669:case 35673:return gS;case 5125:return xS;case 36294:return _S;case 36295:return yS;case 36296:return vS;case 35678:case 36198:case 36298:case 36306:case 35682:return bS;case 35679:case 36299:case 36307:return MS;case 35680:case 36300:case 36308:case 36293:return SS;case 36289:case 36303:case 36311:case 36292:return wS}}function ES(n,e){n.uniform1fv(this.addr,e)}function AS(n,e){let t=Xa(e,this.size,2);n.uniform2fv(this.addr,t)}function RS(n,e){let t=Xa(e,this.size,3);n.uniform3fv(this.addr,t)}function CS(n,e){let t=Xa(e,this.size,4);n.uniform4fv(this.addr,t)}function LS(n,e){let t=Xa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function IS(n,e){let t=Xa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function PS(n,e){let t=Xa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function NS(n,e){n.uniform1iv(this.addr,e)}function DS(n,e){n.uniform2iv(this.addr,e)}function FS(n,e){n.uniform3iv(this.addr,e)}function US(n,e){n.uniform4iv(this.addr,e)}function OS(n,e){n.uniform1uiv(this.addr,e)}function BS(n,e){n.uniform2uiv(this.addr,e)}function kS(n,e){n.uniform3uiv(this.addr,e)}function zS(n,e){n.uniform4uiv(this.addr,e)}function HS(n,e,t){let i=this.cache,s=e.length,r=Qh(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Jh(v1):o=y1;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function GS(n,e,t){let i=this.cache,s=e.length,r=Qh(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||S1,r[o])}function VS(n,e,t){let i=this.cache,s=e.length,r=Qh(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Jh(b1):o=w1;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function WS(n,e,t){let i=this.cache,s=e.length,r=Qh(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),En(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||M1,r[o])}function XS(n){switch(n){case 5126:return ES;case 35664:return AS;case 35665:return RS;case 35666:return CS;case 35674:return LS;case 35675:return IS;case 35676:return PS;case 5124:case 35670:return NS;case 35667:case 35671:return DS;case 35668:case 35672:return FS;case 35669:case 35673:return US;case 5125:return OS;case 36294:return BS;case 36295:return kS;case 36296:return zS;case 35678:case 36198:case 36298:case 36306:case 35682:return HS;case 35679:case 36299:case 36307:return GS;case 35680:case 36300:case 36308:case 36293:return VS;case 36289:case 36303:case 36311:case 36292:return WS}}var ep=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=TS(t.type)}},tp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=XS(t.type)}},np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},$d=/(\w+)(\])?(\[|\.)?/g;function i1(n,e){n.seq.push(e),n.map[e.id]=e}function qS(n,e,t){let i=n.name,s=i.length;for($d.lastIndex=0;;){let r=$d.exec(i),o=$d.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){i1(t,c===void 0?new ep(a,n,e):new tp(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new np(a),i1(t,h)),t=h}}}var Va=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);qS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function s1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var YS=37297,ZS=0;function KS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var r1=new at;function QS(n){xt._getMatrix(r1,xt.workingColorSpace,n);let e=`mat3( ${r1.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Fl:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function o1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+KS(n.getShaderSource(e),a)}else return r}function JS(n,e){let t=QS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $S={[wd]:"Linear",[Td]:"Reinhard",[Ed]:"Cineon",[Ad]:"ACESFilmic",[Cd]:"AgX",[Ld]:"Neutral",[Rd]:"Custom"};function jS(n,e){let t=$S[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zh=new j;function e2(){xt.getLuminanceCoefficients(Zh);let n=Zh.x.toFixed(4),e=Zh.y.toFixed(4),t=Zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xc).join(`
`)}function n2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function i2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xc(n){return n!==""}function a1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function l1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(n){return n.replace(s2,r2)}function r2(n,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ip(t)}var o2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c1(n){return n.replace(o2,a2)}function a2(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function u1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var l2={[So]:"SHADOWMAP_TYPE_PCF",[Ua]:"SHADOWMAP_TYPE_VSM"};function c2(n){return l2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u2={[Ba]:"ENVMAP_MODE_REFRACTION"};function h2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":u2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f2={[lc]:"ENVMAP_BLENDING_MULTIPLY",[Tg]:"ENVMAP_BLENDING_MIX",[Eg]:"ENVMAP_BLENDING_ADD"};function d2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":f2[n.combine]||"ENVMAP_BLENDING_NONE"}function p2(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=c2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=h2(t),h=d2(t),f=t2(t),d=n2(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(xc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(xc).join(`
`),m.length>0&&(m+=`
`)):(x=[u1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xc).join(`
`),m=[u1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cs?"#define TONE_MAPPING":"",t.toneMapping!==Cs?mt.tonemapping_pars_fragment:"",t.toneMapping!==Cs?jS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,JS("linearToOutputTexel",t.outputColorSpace),e2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xc).join(`
`)),o=ip(o),o=a1(o,t),o=l1(o,t),a=ip(a),a=a1(a,t),a=l1(a,t),o=c1(o),a=c1(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,v=g+m+a,b=s1(s,s.VERTEX_SHADER,_),M=s1(s,s.FRAGMENT_SHADER,v);s.attachShader(p,b),s.attachShader(p,M),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(E){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(M)||"",A=C.trim(),z=F.trim(),O=D.trim(),U=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,M);else{let P=o1(s,b,"vertex"),I=o1(s,M,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+A+`
`+P+`
`+I)}else A!==""?Qe("WebGLProgram: Program Info Log:",A):(z===""||O==="")&&(X=!1);X&&(E.diagnostics={runnable:U,programLog:A,vertexShader:{log:z,prefix:x},fragmentShader:{log:O,prefix:m}})}s.deleteShader(b),s.deleteShader(M),y=new Va(s,p),S=i2(s,p)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,YS)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ZS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=M,this}var m2=0,sp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new rp(e),t.set(e,i)),i}},rp=class{constructor(e){this.id=m2++,this.code=e,this.usedTimes=0}};function g2(n){return n===Gr||n===dc||n===pc}function x2(n,e,t,i,s,r){let o=new Bl,a=new sp,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,L,E,C,F){let D=E.fog,A=C.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=e.get(y.envMap||z,O),X=f[y.type],P=i.precision;y.precision!==null&&(P=i.getMaxPrecision(y.precision),P!==y.precision&&Qe("WebGLProgram.getParameters:",y.precision,"not supported, using",P,"instead."));let I=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,V=I!==void 0?I.length:0,ae=0;A.morphAttributes.position!==void 0&&(ae=1),A.morphAttributes.normal!==void 0&&(ae=2),A.morphAttributes.color!==void 0&&(ae=3);let ee,k,Q,Y;if(X){let Ge=Ps[X];ee=Ge.vertexShader,k=Ge.fragmentShader}else{ee=y.vertexShader,k=y.fragmentShader;let Ge=a.getVertexShaderStage(y),kt=a.getFragmentShaderStage(y);a.update(y,Ge,kt),Q=Ge.id,Y=kt.id}let J=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),Se=C.isInstancedMesh===!0,Ee=C.isBatchedMesh===!0,re=!!y.map,xe=!!y.matcap,oe=!!U,pe=oe&&U.isPMREMTexture===!0,Z=!!y.aoMap,ce=!!y.lightMap,se=!!y.bumpMap&&y.wireframe===!1,H=!!y.normalMap,W=!!y.displacementMap,te=!!y.emissiveMap,le=!!y.metalnessMap,ve=!!y.roughnessMap,Me=y.anisotropy>0,B=y.clearcoat>0,De=y.diffuseRoughness>0,Ce=y.dispersion>0,Fe=y.retroreflectivity>0,ye=y.iridescence>0,He=y.sheen>0,ue=y.transmission>0,Oe=Me&&!!y.anisotropyMap,N=B&&!!y.clearcoatMap,T=B&&!!y.clearcoatNormalMap,$=B&&!!y.clearcoatRoughnessMap,Te=De&&!!y.diffuseRoughnessMap,we=ye&&!!y.iridescenceMap,Pe=ye&&!!y.iridescenceThicknessMap,Be=He&&!!y.sheenColorMap,de=He&&!!y.sheenRoughnessMap,_e=!!y.specularMap,Ae=!!y.specularColorMap,G=!!y.specularIntensityMap,be=ue&&!!y.transmissionMap,ge=ue&&!!y.thicknessMap,Re=!!y.gradientMap,Le=!!y.alphaMap,Ue=y.alphaTest>0,$e=!!y.alphaHash,dt=!!y.extensions,Ie=Cs;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ie=n.toneMapping);let tt=pe?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ft={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:ee,fragmentShader:k,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:P,batching:Ee,batchingColor:Ee&&C._colorsTexture!==null,instancing:Se,instancingColor:Se&&C.instanceColor!==null,instancingMorph:Se&&C.morphTexture!==null,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:re,matcap:xe,envMap:oe,envMapMode:oe&&U.mapping,envMapPMREM:pe,envMapMaxLod:pe?tt.length-1:null,envMapSize:pe?tt[0].width:null,aoMap:Z,lightMap:ce,bumpMap:se,normalMap:H,displacementMap:W,emissiveMap:te,normalMapObjectSpace:H&&y.normalMapType===Ng,normalMapTangentSpace:H&&y.normalMapType===Ga,packedNormalMap:H&&y.normalMapType===Ga&&g2(y.normalMap.format),metalnessMap:le,roughnessMap:ve,anisotropy:Me,anisotropyMap:Oe,clearcoat:B,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:De,diffuseRoughnessMap:Te,dispersion:Ce,retroreflection:Fe,iridescence:ye,iridescenceMap:we,iridescenceThicknessMap:Pe,sheen:He,sheenColorMap:Be,sheenRoughnessMap:de,specularMap:_e,specularColorMap:Ae,specularIntensityMap:G,transmission:ue,transmissionMap:be,thicknessMap:ge,gradientMap:Re,opaque:y.transparent===!1&&y.blending===Oa&&y.alphaToCoverage===!1,alphaMap:Le,alphaTest:Ue,alphaHash:$e,combine:y.combine,mapUv:re&&d(y.map.channel),aoMapUv:Z&&d(y.aoMap.channel),lightMapUv:ce&&d(y.lightMap.channel),bumpMapUv:se&&d(y.bumpMap.channel),normalMapUv:H&&d(y.normalMap.channel),displacementMapUv:W&&d(y.displacementMap.channel),emissiveMapUv:te&&d(y.emissiveMap.channel),metalnessMapUv:le&&d(y.metalnessMap.channel),roughnessMapUv:ve&&d(y.roughnessMap.channel),anisotropyMapUv:Oe&&d(y.anisotropyMap.channel),clearcoatMapUv:N&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:we&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:de&&d(y.sheenRoughnessMap.channel),specularMapUv:_e&&d(y.specularMap.channel),specularColorMapUv:Ae&&d(y.specularColorMap.channel),specularIntensityMapUv:G&&d(y.specularIntensityMap.channel),transmissionMapUv:be&&d(y.transmissionMap.channel),thicknessMapUv:ge&&d(y.thicknessMap.channel),alphaMapUv:Le&&d(y.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(H||Me),vertexNormals:!!A.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!A.attributes.uv&&(re||Le),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||A.attributes.normal===void 0&&H===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ne,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ie,decodeVideoTexture:re&&y.map.isVideoTexture===!0&&xt.getTransfer(y.map.colorSpace)===Ot,decodeVideoTextureEmissive:te&&y.emissiveMap.isVideoTexture===!0&&xt.getTransfer(y.emissiveMap.colorSpace)===Ot,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pt,flipSided:y.side===wn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:dt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&y.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)S.push(L),S.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let S=f[y.type],L;if(S){let E=Ps[S];L=Xg.clone(E.uniforms)}else L=y.uniforms;return L}function v(y,S){let L=u.get(S);return L!==void 0?++L.usedTimes:(L=new p2(n,S,y,s),c.push(L),u.set(S,L)),L}function b(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function M(y){a.remove(y)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:w}}function _2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function y2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function h1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function f1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function l(f,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let v=a(f,d,p,x,m,g);p.transmission>0?i.push(v):p.transparent===!0?s.push(v):t.push(v)}function c(f,d,p,x,m,g){let _=a(f,d,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||y2),i.length>1&&i.sort(d||h1),s.length>1&&s.sort(d||h1)}function h(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function v2(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new f1,n.set(i,[o])):s>=r.length?(o=new f1,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function b2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new Ne};break;case"SpotLight":t={position:new j,direction:new j,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function M2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var S2=0;function w2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function T2(n){let e=new b2,t=M2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new j);let s=new j,r=new nt,o=new nt;function a(c){let u=0,h=0,f=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,_=0,v=0,b=0,M=0,w=0,y=0,S=0,L=0,E=0;c.sort(w2);for(let F=0,D=c.length;F<D;F++){let A=c[F],z=A.color,O=A.intensity,U=A.distance,X=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Gr?X=A.shadow.map.texture:X=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=z.r*O,h+=z.g*O,f+=z.b*O;else if(A.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(A.sh.coefficients[P],O);E++}else if(A.isSunLight){let P=e.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let I=A.shadow,V=t.get(A);V.shadowIntensity=I.intensity,V.shadowBias=I.bias,V.shadowNormalBias=I.normalBias,V.shadowRadius=I.radius,V.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),i.sunShadow[p]=V,i.sunShadowMap[p]=X;let ae=I.getViewportCount();for(let ee=0;ee<ae;ee++)i.sunShadowMatrix[x+ee]=I.getMatrix(ee),i.sunShadowCascade[x+ee]=I._cascadeData[ee];x+=ae,p++}i.sun[d]=P,d++}else if(A.isDirectionalLight){let P=e.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let I=A.shadow,V=t.get(A);V.shadowIntensity=I.intensity,V.shadowBias=I.bias,V.shadowNormalBias=I.normalBias,V.shadowRadius=I.radius,V.shadowMapSize=I.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=A.shadow.matrix,M++}i.directional[m]=P,m++}else if(A.isSpotLight){let P=e.get(A);P.position.setFromMatrixPosition(A.matrixWorld),P.color.copy(z).multiplyScalar(O),P.distance=U,P.coneCos=Math.cos(A.angle),P.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),P.decay=A.decay,i.spot[_]=P;let I=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,I.updateMatrices(A),A.castShadow&&L++),i.spotLightMatrix[_]=I.matrix,A.castShadow){let V=t.get(A);V.shadowIntensity=I.intensity,V.shadowBias=I.bias,V.shadowNormalBias=I.normalBias,V.shadowRadius=I.radius,V.shadowMapSize=I.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=X,y++}_++}else if(A.isRectAreaLight){let P=e.get(A);P.color.copy(z).multiplyScalar(O),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),i.rectArea[v]=P,v++}else if(A.isPointLight){let P=e.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),P.distance=A.distance,P.decay=A.decay,A.castShadow){let I=A.shadow,V=t.get(A);V.shadowIntensity=I.intensity,V.shadowBias=I.bias,V.shadowNormalBias=I.normalBias,V.shadowRadius=I.radius,V.shadowMapSize=I.mapSize,V.shadowCameraNear=I.camera.near,V.shadowCameraFar=I.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=A.shadow.matrix,w++}i.point[g]=P,g++}else if(A.isHemisphereLight){let P=e.get(A);P.skyColor.copy(A.color).multiplyScalar(O),P.groundColor.copy(A.groundColor).multiplyScalar(O),i.hemi[b]=P,b++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let C=i.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==v||C.hemiLength!==b||C.numSunShadows!==p||C.numDirectionalShadows!==M||C.numPointShadows!==w||C.numSpotShadows!==y||C.numSpotMaps!==S||C.numLightProbes!==E)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=v,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=E,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=v,C.hemiLength=b,C.numSunShadows=p,C.numDirectionalShadows=M,C.numPointShadows=w,C.numSpotShadows=y,C.numSpotMaps=S,C.numLightProbes=E,i.version=S2++)}function l(c,u){let h=0,f=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){let b=c[_];if(b.isSunLight){let M=i.sun[h];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(b.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function d1(n){let e=new T2(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function E2(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new d1(n),e.set(s,[a])):r>=o.length?(a=new d1(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var A2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R2=`uniform sampler2D shadow_pass;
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
}`,C2=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],L2=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],p1=new nt,gc=new j,jd=new j;function I2(n,e,t){let i=new Or,s=new ot,r=new ot,o=new Dt,a=new Zu,l=new Ku,c={},u=t.maxTextureSize,h={[Rs]:wn,[wn]:Rs,[pt]:pt},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:A2,fragmentShader:R2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ht;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=So;let g=this.type;this.render=function(w,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===og&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=So);let L=n.getRenderTarget(),E=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),F=n.state;F.setBlending(wo),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=g!==this.type;D&&y.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(z=>z.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,z=w.length;A<z;A++){let O=w[A],U=O.shadow;if(U===void 0){Qe("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let X=U.getFrameExtents();s.multiply(X),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,U.mapSize.y=r.y));let P=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=P,U.map===null||D===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ua){if(O.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new bi(s.x,s.y,{format:Gr,type:is,minFilter:an,magFilter:an,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new tr(s.x,s.y,Si),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=$s,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=dn,U.map.depthTexture.magFilter=dn}else O.isPointLight?(U.map=new _c(s.x),U.map.depthTexture=new Zl(s.x,ns)):(U.map=new bi(s.x,s.y),U.map.depthTexture=new tr(s.x,s.y,ns)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=$s,this.type===So?(U.map.depthTexture.compareFunction=P?zd:kd,U.map.depthTexture.minFilter=an,U.map.depthTexture.magFilter=an):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=dn,U.map.depthTexture.magFilter=dn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let I=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,S);let V=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let ae=0;ae<I;ae++){let ee=U.getCamera(ae);if(O.isPointLight){let k=U.camera,Q=U.matrix,Y=O.distance||k.far;Y!==k.far&&(k.far=Y,k.updateProjectionMatrix()),gc.setFromMatrixPosition(O.matrixWorld),k.position.copy(gc),jd.copy(k.position),jd.add(C2[ae]),k.up.copy(L2[ae]),k.lookAt(jd),k.updateMatrixWorld(),Q.makeTranslation(-gc.x,-gc.y,-gc.z),p1.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),U._frustum.setFromProjectionMatrix(p1,k.coordinateSystem,k.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(U.map),n.clear());let k=U.getViewport(ae);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),F.viewport(o)}i=U.getFrustum(ae),b(y,S,ee,O,V,this.type)}U.isPointLightShadow!==!0&&this.type===Ua&&_(U,S),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(L,E,C)};function _(w,y){let S=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new bi(s.x,s.y,{format:Gr,type:is}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,S,d,x,null)}function v(w,y,S,L){let E=null,C=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)E=C;else if(E=S.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=E.uuid,D=y.uuid,A=c[F];A===void 0&&(A={},c[F]=A);let z=A[D];z===void 0&&(z=E.clone(),A[D]=z,y.addEventListener("dispose",M)),E=z}if(E.visible=y.visible,E.wireframe=y.wireframe,L===Ua?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:h[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=n.properties.get(E);F.light=S}return E}function b(w,y,S,L,E,C){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===Ua)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let A=e.update(w),z=w.material;if(Array.isArray(z)){let O=A.groups;for(let U=0,X=O.length;U<X;U++){let P=O[U],I=z[P.materialIndex];if(I&&I.visible){let V=v(w,I,L,C);w.onBeforeShadow(n,w,y,S,A,V,P),n.renderBufferDirect(S,null,A,V,w,P),w.onAfterShadow(n,w,y,S,A,V,P)}}}else if(z.visible){let O=v(w,z,L,C);w.onBeforeShadow(n,w,y,S,A,O,null),n.renderBufferDirect(S,null,A,O,w,null),w.onAfterShadow(n,w,y,S,A,O,null)}}let D=w.children;for(let A=0,z=D.length;A<z;A++)b(D[A],y,S,L,E,C)}function M(w){w.target.removeEventListener("dispose",M);for(let S in c){let L=c[S],E=w.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}function P2(n,e){function t(){let G=!1,be=new Dt,ge=null,Re=new Dt(0,0,0,0);return{setMask:function(Le){ge!==Le&&!G&&(n.colorMask(Le,Le,Le,Le),ge=Le)},setLocked:function(Le){G=Le},setClear:function(Le,Ue,$e,dt,Ie){Ie===!0&&(Le*=dt,Ue*=dt,$e*=dt),be.set(Le,Ue,$e,dt),Re.equals(be)===!1&&(n.clearColor(Le,Ue,$e,dt),Re.copy(be))},reset:function(){G=!1,ge=null,Re.set(-1,0,0,0)}}}function i(){let G=!1,be=!1,ge=null,Re=null,Le=null;return{setReversed:function(Ue){if(be!==Ue){let $e=e.get("EXT_clip_control");Ue?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),be=Ue;let dt=Le;Le=null,this.setClear(dt)}},getReversed:function(){return be},setTest:function(Ue){Ue?ne(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(Ue){ge!==Ue&&!G&&(n.depthMask(Ue),ge=Ue)},setFunc:function(Ue){if(be&&(Ue=Vg[Ue]),Re!==Ue){switch(Ue){case Nu:n.depthFunc(n.NEVER);break;case Du:n.depthFunc(n.ALWAYS);break;case Fu:n.depthFunc(n.LESS);break;case Sa:n.depthFunc(n.LEQUAL);break;case Uu:n.depthFunc(n.EQUAL);break;case Ou:n.depthFunc(n.GEQUAL);break;case Bu:n.depthFunc(n.GREATER);break;case ku:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=Ue}},setLocked:function(Ue){G=Ue},setClear:function(Ue){Le!==Ue&&(Le=Ue,be&&(Ue=1-Ue),n.clearDepth(Ue))},reset:function(){G=!1,ge=null,Re=null,Le=null,be=!1}}}function s(){let G=!1,be=null,ge=null,Re=null,Le=null,Ue=null,$e=null,dt=null,Ie=null;return{setTest:function(tt){G||(tt?ne(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(tt){be!==tt&&!G&&(n.stencilMask(tt),be=tt)},setFunc:function(tt,ft,Ge){(ge!==tt||Re!==ft||Le!==Ge)&&(n.stencilFunc(tt,ft,Ge),ge=tt,Re=ft,Le=Ge)},setOp:function(tt,ft,Ge){(Ue!==tt||$e!==ft||dt!==Ge)&&(n.stencilOp(tt,ft,Ge),Ue=tt,$e=ft,dt=Ge)},setLocked:function(tt){G=tt},setClear:function(tt){Ie!==tt&&(n.clearStencil(tt),Ie=tt)},reset:function(){G=!1,be=null,ge=null,Re=null,Le=null,Ue=null,$e=null,dt=null,Ie=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,v=null,b=null,M=null,w=null,y=null,S=new Ne(0,0,0),L=0,E=!1,C=null,F=null,D=null,A=null,z=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(P)[1]),U=X>=1):P.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),U=X>=2);let I=null,V={},ae=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),k=new Dt().fromArray(ae),Q=new Dt().fromArray(ee);function Y(G,be,ge,Re){let Le=new Uint8Array(4),Ue=n.createTexture();n.bindTexture(G,Ue),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<ge;$e++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(be+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Ue}let J={};J[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(Sa),se(!1),H(yd),ne(n.CULL_FACE),Z(wo);function ne(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function Se(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function Ee(G,be){return f[G]!==be?(n.bindFramebuffer(G,be),f[G]=be,G===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=be),G===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=be),!0):!1}function re(G,be){let ge=p,Re=!1;if(G){ge=d.get(be),ge===void 0&&(ge=[],d.set(be,ge));let Le=G.textures;if(ge.length!==Le.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let Ue=0,$e=Le.length;Ue<$e;Ue++)ge[Ue]=n.COLOR_ATTACHMENT0+Ue;ge.length=Le.length,Re=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Re=!0);Re&&n.drawBuffers(ge)}function xe(G){return x!==G?(n.useProgram(G),x=G,!0):!1}let oe={[To]:n.FUNC_ADD,[lg]:n.FUNC_SUBTRACT,[cg]:n.FUNC_REVERSE_SUBTRACT};oe[ug]=n.MIN,oe[hg]=n.MAX;let pe={[fg]:n.ZERO,[dg]:n.ONE,[pg]:n.SRC_COLOR,[Md]:n.SRC_ALPHA,[vg]:n.SRC_ALPHA_SATURATE,[_g]:n.DST_COLOR,[gg]:n.DST_ALPHA,[mg]:n.ONE_MINUS_SRC_COLOR,[Sd]:n.ONE_MINUS_SRC_ALPHA,[yg]:n.ONE_MINUS_DST_COLOR,[xg]:n.ONE_MINUS_DST_ALPHA,[bg]:n.CONSTANT_COLOR,[Mg]:n.ONE_MINUS_CONSTANT_COLOR,[Sg]:n.CONSTANT_ALPHA,[wg]:n.ONE_MINUS_CONSTANT_ALPHA};function Z(G,be,ge,Re,Le,Ue,$e,dt,Ie,tt){if(G===wo){m===!0&&(Se(n.BLEND),m=!1);return}if(m===!1&&(ne(n.BLEND),m=!0),G!==ag){if(G!==g||tt!==E){if((_!==To||M!==To)&&(n.blendEquation(n.FUNC_ADD),_=To,M=To),tt)switch(G){case Oa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ac:n.blendFunc(n.ONE,n.ONE);break;case vd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",G);break}else switch(G){case Oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ac:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vd:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bd:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",G);break}v=null,b=null,w=null,y=null,S.set(0,0,0),L=0,g=G,E=tt}return}Le=Le||be,Ue=Ue||ge,$e=$e||Re,(be!==_||Le!==M)&&(n.blendEquationSeparate(oe[be],oe[Le]),_=be,M=Le),(ge!==v||Re!==b||Ue!==w||$e!==y)&&(n.blendFuncSeparate(pe[ge],pe[Re],pe[Ue],pe[$e]),v=ge,b=Re,w=Ue,y=$e),(dt.equals(S)===!1||Ie!==L)&&(n.blendColor(dt.r,dt.g,dt.b,Ie),S.copy(dt),L=Ie),g=G,E=!1}function ce(G,be){G.side===pt?Se(n.CULL_FACE):ne(n.CULL_FACE);let ge=G.side===wn;be&&(ge=!ge),se(ge),G.blending===Oa&&G.transparent===!1?Z(wo):Z(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Re=G.stencilWrite;a.setTest(Re),Re&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),te(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(G){C!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),C=G)}function H(G){G!==sg?(ne(n.CULL_FACE),G!==F&&(G===yd?n.cullFace(n.BACK):G===rg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),F=G}function W(G){G!==D&&(U&&n.lineWidth(G),D=G)}function te(G,be,ge){G?(ne(n.POLYGON_OFFSET_FILL),(A!==be||z!==ge)&&(A=be,z=ge,o.getReversed()&&(be=-be,ge=-ge),n.polygonOffset(be,ge))):Se(n.POLYGON_OFFSET_FILL)}function le(G){G?ne(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function ve(G){G===void 0&&(G=n.TEXTURE0+O-1),I!==G&&(n.activeTexture(G),I=G)}function Me(G,be,ge){ge===void 0&&(I===null?ge=n.TEXTURE0+O-1:ge=I);let Re=V[ge];Re===void 0&&(Re={type:void 0,texture:void 0},V[ge]=Re),(Re.type!==G||Re.texture!==be)&&(I!==ge&&(n.activeTexture(ge),I=ge),n.bindTexture(G,be||J[G]),Re.type=G,Re.texture=be)}function B(){let G=V[I];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function De(){try{n.compressedTexImage2D(...arguments)}catch(G){rt("WebGLState:",G)}}function Ce(){try{n.compressedTexImage3D(...arguments)}catch(G){rt("WebGLState:",G)}}function Fe(){try{n.texSubImage2D(...arguments)}catch(G){rt("WebGLState:",G)}}function ye(){try{n.texSubImage3D(...arguments)}catch(G){rt("WebGLState:",G)}}function He(){try{n.compressedTexSubImage2D(...arguments)}catch(G){rt("WebGLState:",G)}}function ue(){try{n.compressedTexSubImage3D(...arguments)}catch(G){rt("WebGLState:",G)}}function Oe(){try{n.texStorage2D(...arguments)}catch(G){rt("WebGLState:",G)}}function N(){try{n.texStorage3D(...arguments)}catch(G){rt("WebGLState:",G)}}function T(){try{n.texImage2D(...arguments)}catch(G){rt("WebGLState:",G)}}function $(){try{n.texImage3D(...arguments)}catch(G){rt("WebGLState:",G)}}function Te(G){return h[G]!==void 0?h[G]:n.getParameter(G)}function we(G,be){h[G]!==be&&(n.pixelStorei(G,be),h[G]=be)}function Pe(G){k.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),k.copy(G))}function Be(G){Q.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),Q.copy(G))}function de(G,be){let ge=c.get(be);ge===void 0&&(ge=new WeakMap,c.set(be,ge));let Re=ge.get(G);Re===void 0&&(Re=n.getUniformBlockIndex(be,G.name),n.uniformBlockBinding(be,Re,Re),ge.set(G,Re))}function _e(G,be,ge){let Le=c.get(be).get(G);l[Le]!==ge&&(n.bindBufferBase(n.UNIFORM_BUFFER,Le,ge),l[Le]=ge)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},I=null,V={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,v=null,b=null,M=null,w=null,y=null,S=new Ne(0,0,0),L=0,E=!1,C=null,F=null,D=null,A=null,z=null,k.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:Se,bindFramebuffer:Ee,drawBuffers:re,useProgram:xe,setBlending:Z,setMaterial:ce,setFlipSided:se,setCullFace:H,setLineWidth:W,setPolygonOffset:te,setScissorTest:le,activeTexture:ve,bindTexture:Me,unbindTexture:B,compressedTexImage2D:De,compressedTexImage3D:Ce,texImage2D:T,texImage3D:$,pixelStorei:we,getParameter:Te,updateUBOMapping:de,uniformBlockBinding:_e,texStorage2D:Oe,texStorage3D:N,texSubImage2D:Fe,texSubImage3D:ye,compressedTexSubImage2D:He,compressedTexSubImage3D:ue,scissor:Pe,viewport:Be,reset:Ae}}function N2(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(N=>p.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,T){return m?new OffscreenCanvas(N,T):Ea("canvas")}function _(N,T,$){let Te=1,we=Oe(N);if((we.width>$||we.height>$)&&(Te=$/Math.max(we.width,we.height)),Te<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Pe=Math.floor(Te*we.width),Be=Math.floor(Te*we.height);f===void 0&&(f=g(Pe,Be));let de=T?g(Pe,Be):f;return de.width=Pe,de.height=Be,de.getContext("2d").drawImage(N,0,0,Pe,Be),Qe("WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+Pe+"x"+Be+")."),de}else return"data"in N&&Qe("WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),N;return N}function v(N){return N.generateMipmaps}function b(N){n.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(N,T,$,Te,we,Pe=!1){if(N!==null){if(n[N]!==void 0)return n[N];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Be;Te&&(Be=e.get("EXT_texture_norm16"),Be||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=T;if(T===n.RED&&($===n.FLOAT&&(de=n.R32F),$===n.HALF_FLOAT&&(de=n.R16F),$===n.UNSIGNED_BYTE&&(de=n.R8),$===n.UNSIGNED_SHORT&&Be&&(de=Be.R16_EXT),$===n.SHORT&&Be&&(de=Be.R16_SNORM_EXT)),T===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(de=n.R8UI),$===n.UNSIGNED_SHORT&&(de=n.R16UI),$===n.UNSIGNED_INT&&(de=n.R32UI),$===n.BYTE&&(de=n.R8I),$===n.SHORT&&(de=n.R16I),$===n.INT&&(de=n.R32I)),T===n.RG&&($===n.FLOAT&&(de=n.RG32F),$===n.HALF_FLOAT&&(de=n.RG16F),$===n.UNSIGNED_BYTE&&(de=n.RG8),$===n.UNSIGNED_SHORT&&Be&&(de=Be.RG16_EXT),$===n.SHORT&&Be&&(de=Be.RG16_SNORM_EXT)),T===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(de=n.RG8UI),$===n.UNSIGNED_SHORT&&(de=n.RG16UI),$===n.UNSIGNED_INT&&(de=n.RG32UI),$===n.BYTE&&(de=n.RG8I),$===n.SHORT&&(de=n.RG16I),$===n.INT&&(de=n.RG32I)),T===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(de=n.RGB8UI),$===n.UNSIGNED_SHORT&&(de=n.RGB16UI),$===n.UNSIGNED_INT&&(de=n.RGB32UI),$===n.BYTE&&(de=n.RGB8I),$===n.SHORT&&(de=n.RGB16I),$===n.INT&&(de=n.RGB32I)),T===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),$===n.UNSIGNED_INT&&(de=n.RGBA32UI),$===n.BYTE&&(de=n.RGBA8I),$===n.SHORT&&(de=n.RGBA16I),$===n.INT&&(de=n.RGBA32I)),T===n.RGB&&($===n.UNSIGNED_SHORT&&Be&&(de=Be.RGB16_EXT),$===n.SHORT&&Be&&(de=Be.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(de=n.R11F_G11F_B10F)),T===n.RGBA){let _e=Pe?Fl:xt.getTransfer(we);$===n.FLOAT&&(de=n.RGBA32F),$===n.HALF_FLOAT&&(de=n.RGBA16F),$===n.UNSIGNED_BYTE&&(de=_e===Ot?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Be&&(de=Be.RGBA16_EXT),$===n.SHORT&&Be&&(de=Be.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function y(N,T){let $;return N?T===null||T===ns||T===Ro?$=n.DEPTH24_STENCIL8:T===Si?$=n.DEPTH32F_STENCIL8:T===za&&($=n.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ns||T===Ro?$=n.DEPTH_COMPONENT24:T===Si?$=n.DEPTH_COMPONENT32F:T===za&&($=n.DEPTH_COMPONENT16),$}function S(N,T){return v(N)===!0||N.isFramebufferTexture&&N.minFilter!==dn&&N.minFilter!==an?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function L(N){let T=new WeakRef(N);i.get(N).__ref=T,p.add(T),x.register(N,T,T)}function E(N){let T=i.get(N).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function C(N){D(N.target)}function F(N){A(N.target)}function D(N){N.removeEventListener("dispose",C),E(N),O(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function A(N){N.removeEventListener("dispose",F),E(N),X(N)}function z(){for(let N of p){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?A(T):D(T))}p.clear(),h.clear()}function O(N){let T=i.get(N);if(T.__webglInit===void 0)return;let $=N.source,Te=d.get($);if(Te){let we=Te[T.__cacheKey];we.usedTimes--,we.usedTimes===0&&U(N),Object.keys(Te).length===0&&d.delete($)}i.remove(N)}function U(N){let T=i.get(N);n.deleteTexture(T.__webglTexture);let $=N.source,Te=d.get($);delete Te[T.__cacheKey],o.memory.textures--}function X(N){let T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let $=N.depthTexture;if($&&$.renderTarget===N&&D($),N.isWebGLCubeRenderTarget)for(let we=0;we<6;we++){if(Array.isArray(T.__webglFramebuffer[we]))for(let Pe=0;Pe<T.__webglFramebuffer[we].length;Pe++)n.deleteFramebuffer(T.__webglFramebuffer[we][Pe]);else n.deleteFramebuffer(T.__webglFramebuffer[we]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[we])}else{if(Array.isArray(T.__webglFramebuffer))for(let we=0;we<T.__webglFramebuffer.length;we++)n.deleteFramebuffer(T.__webglFramebuffer[we]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let we=0;we<T.__webglColorRenderbuffer.length;we++)T.__webglColorRenderbuffer[we]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[we]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Te=N.textures;for(let we=0,Pe=Te.length;we<Pe;we++){let Be=i.get(Te[we]);Be.__webglTexture&&(n.deleteTexture(Be.__webglTexture),o.memory.textures--),i.remove(Te[we])}i.remove(N)}let P=0;function I(){P=0}function V(){return P}function ae(N){P=N}function ee(){let N=P;return N>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,N}function k(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function Q(N,T){let $=i.get(N);if(N.isVideoTexture&&He(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){let Te=N.image;if(Te===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{ce($,N,T);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+T)}function Y(N,T){let $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){ce($,N,T);return}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+T)}function J(N,T){let $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){ce($,N,T);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+T)}function ne(N,T){let $=i.get(N);if(N.version>0&&$.__version!==N.version){se($,N,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+T)}let Se={[Ji]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[wa]:n.MIRRORED_REPEAT},Ee={[dn]:n.NEAREST,[ah]:n.NEAREST_MIPMAP_NEAREST,[Ao]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[ka]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},re={[Fg]:n.NEVER,[Hd]:n.ALWAYS,[Ug]:n.LESS,[kd]:n.LEQUAL,[Og]:n.EQUAL,[zd]:n.GEQUAL,[Bg]:n.GREATER,[kg]:n.NOTEQUAL};function xe(N,T){if(T.type===Si&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===an||T.magFilter===ka||T.magFilter===Ao||T.magFilter===ui||T.minFilter===an||T.minFilter===ka||T.minFilter===Ao||T.minFilter===ui)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Se[T.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Se[T.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Se[T.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Ee[T.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Ee[T.minFilter]),T.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===dn||T.minFilter!==Ao&&T.minFilter!==ui||T.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function oe(N,T){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",C),L(T));let Te=T.source,we=d.get(Te);we===void 0&&(we={},d.set(Te,we));let Pe=k(T);if(Pe!==N.__cacheKey){we[Pe]===void 0&&(we[Pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),we[Pe].usedTimes++;let Be=we[N.__cacheKey];Be!==void 0&&(we[N.__cacheKey].usedTimes--,Be.usedTimes===0&&U(T)),N.__cacheKey=Pe,N.__webglTexture=we[Pe].texture}return $}function pe(N,T,$){return Math.floor(Math.floor(N/$)/T)}function Z(N,T,$,Te){let Pe=N.updateRanges;if(Pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,$,Te,T.data);else{Pe.sort((G,be)=>G.start-be.start);let Be=0;for(let G=1;G<Pe.length;G++){let be=Pe[Be],ge=Pe[G],Re=be.start+be.count,Le=pe(ge.start,T.width,4),Ue=pe(be.start,T.width,4);ge.start<=Re+1&&Le===Ue&&pe(ge.start+ge.count-1,T.width,4)===Le?be.count=Math.max(be.count,ge.start+ge.count-be.start):(++Be,Pe[Be]=ge)}Pe.length=Be+1;let de=t.getParameter(n.UNPACK_ROW_LENGTH),_e=t.getParameter(n.UNPACK_SKIP_PIXELS),Ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let G=0,be=Pe.length;G<be;G++){let ge=Pe[G],Re=Math.floor(ge.start/4),Le=Math.ceil(ge.count/4),Ue=Re%T.width,$e=Math.floor(Re/T.width),dt=Le,Ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(n.TEXTURE_2D,0,Ue,$e,dt,Ie,$,Te,T.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,de),t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function ce(N,T,$){let Te=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Te=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Te=n.TEXTURE_3D);let we=oe(N,T),Pe=T.source;t.bindTexture(Te,N.__webglTexture,n.TEXTURE0+$);let Be=i.get(Pe);if(Pe.version!==Be.__version||we===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Ie=xt.getPrimaries(xt.workingColorSpace),tt=T.colorSpace===ur?null:xt.getPrimaries(T.colorSpace),ft=T.colorSpace===ur||Ie===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let _e=_(T.image,!1,s.maxTextureSize);_e=ue(T,_e);let Ae=r.convert(T.format,T.colorSpace),G=r.convert(T.type),be=w(T.internalFormat,Ae,G,T.normalized,T.colorSpace,T.isVideoTexture);xe(Te,T);let ge,Re=T.mipmaps,Le=T.isVideoTexture!==!0,Ue=Be.__version===void 0||we===!0,$e=Pe.dataReady,dt=S(T,_e);if(T.isDepthTexture)be=y(T.format===cr,T.type),Ue&&(Le?t.texStorage2D(n.TEXTURE_2D,1,be,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,be,_e.width,_e.height,0,Ae,G,null));else if(T.isDataTexture)if(Re.length>0){Le&&Ue&&t.texStorage2D(n.TEXTURE_2D,dt,be,Re[0].width,Re[0].height);for(let Ie=0,tt=Re.length;Ie<tt;Ie++)ge=Re[Ie],Le?$e&&t.texSubImage2D(n.TEXTURE_2D,Ie,0,0,ge.width,ge.height,Ae,G,ge.data):t.texImage2D(n.TEXTURE_2D,Ie,be,ge.width,ge.height,0,Ae,G,ge.data);T.generateMipmaps=!1}else Le?(Ue&&t.texStorage2D(n.TEXTURE_2D,dt,be,_e.width,_e.height),$e&&Z(T,_e,Ae,G)):t.texImage2D(n.TEXTURE_2D,0,be,_e.width,_e.height,0,Ae,G,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Le&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,be,Re[0].width,Re[0].height,_e.depth);for(let Ie=0,tt=Re.length;Ie<tt;Ie++)if(ge=Re[Ie],T.format!==Oi)if(Ae!==null)if(Le){if($e)if(T.layerUpdates.size>0){let ft=Jd(ge.width,ge.height,T.format,T.type);for(let Ge of T.layerUpdates){let kt=ge.data.subarray(Ge*ft/ge.data.BYTES_PER_ELEMENT,(Ge+1)*ft/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ie,0,0,Ge,ge.width,ge.height,1,Ae,kt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ie,0,0,0,ge.width,ge.height,_e.depth,Ae,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ie,be,ge.width,ge.height,_e.depth,0,ge.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?$e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ie,0,0,0,ge.width,ge.height,_e.depth,Ae,G,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ie,be,ge.width,ge.height,_e.depth,0,Ae,G,ge.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Le&&Ue&&t.texStorage2D(n.TEXTURE_2D,dt,be,Re[0].width,Re[0].height);for(let Ie=0,tt=Re.length;Ie<tt;Ie++)ge=Re[Ie],T.format!==Oi?Ae!==null?Le?$e&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ie,0,0,ge.width,ge.height,Ae,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,Ie,be,ge.width,ge.height,0,ge.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?$e&&t.texSubImage2D(n.TEXTURE_2D,Ie,0,0,ge.width,ge.height,Ae,G,ge.data):t.texImage2D(n.TEXTURE_2D,Ie,be,ge.width,ge.height,0,Ae,G,ge.data)}else if(T.isDataArrayTexture)if(Le){if(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,dt,be,_e.width,_e.height,_e.depth),$e)if(T.layerUpdates.size>0){let Ie=Jd(_e.width,_e.height,T.format,T.type);for(let tt of T.layerUpdates){let ft=_e.data.subarray(tt*Ie/_e.data.BYTES_PER_ELEMENT,(tt+1)*Ie/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,_e.width,_e.height,1,Ae,G,ft)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ae,G,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,be,_e.width,_e.height,_e.depth,0,Ae,G,_e.data);else if(T.isData3DTexture)Le?(Ue&&t.texStorage3D(n.TEXTURE_3D,dt,be,_e.width,_e.height,_e.depth),$e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ae,G,_e.data)):t.texImage3D(n.TEXTURE_3D,0,be,_e.width,_e.height,_e.depth,0,Ae,G,_e.data);else if(T.isFramebufferTexture){if(Ue)if(Le)t.texStorage2D(n.TEXTURE_2D,dt,be,_e.width,_e.height);else{let Ie=_e.width,tt=_e.height;for(let ft=0;ft<dt;ft++)t.texImage2D(n.TEXTURE_2D,ft,be,Ie,tt,0,Ae,G,null),Ie>>=1,tt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let Ie=n.canvas;if(Ie.hasAttribute("layoutsubtree")||Ie.setAttribute("layoutsubtree","true"),_e.parentNode!==Ie){Ie.appendChild(_e),h.add(T),Ie.onpaint=tt=>{let ft=tt.changedElements;for(let Ge of h)ft.includes(Ge.image)&&(Ge.needsUpdate=!0)},Ie.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,_e);else{let ft=n.RGBA,Ge=n.RGBA,kt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ft,Ge,kt,_e)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Le&&Ue){let Ie=Oe(Re[0]);t.texStorage2D(n.TEXTURE_2D,dt,be,Ie.width,Ie.height)}for(let Ie=0,tt=Re.length;Ie<tt;Ie++)ge=Re[Ie],Le?$e&&t.texSubImage2D(n.TEXTURE_2D,Ie,0,0,Ae,G,ge):t.texImage2D(n.TEXTURE_2D,Ie,be,Ae,G,ge);T.generateMipmaps=!1}else if(Le){if(Ue){let Ie=Oe(_e);t.texStorage2D(n.TEXTURE_2D,dt,be,Ie.width,Ie.height)}$e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,G,_e)}else t.texImage2D(n.TEXTURE_2D,0,be,Ae,G,_e);v(T)&&T.mipmapsAutoUpdate===!0&&b(Te),Be.__version=Pe.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function se(N,T,$){if(T.image.length!==6)return;let Te=oe(N,T),we=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+$);let Pe=i.get(we);if(we.version!==Pe.__version||Te===!0){t.activeTexture(n.TEXTURE0+$);let Be=xt.getPrimaries(xt.workingColorSpace),de=T.colorSpace===ur?null:xt.getPrimaries(T.colorSpace),_e=T.colorSpace===ur||Be===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ae=T.isCompressedTexture||T.image[0].isCompressedTexture,G=T.image[0]&&T.image[0].isDataTexture,be=[];for(let Ge=0;Ge<6;Ge++)!Ae&&!G?be[Ge]=_(T.image[Ge],!0,s.maxCubemapSize):be[Ge]=G?T.image[Ge].image:T.image[Ge],be[Ge]=ue(T,be[Ge]);let ge=be[0],Re=r.convert(T.format,T.colorSpace),Le=r.convert(T.type),Ue=w(T.internalFormat,Re,Le,T.normalized,T.colorSpace),$e=T.isVideoTexture!==!0,dt=Pe.__version===void 0||Te===!0,Ie=we.dataReady,tt=S(T,ge);xe(n.TEXTURE_CUBE_MAP,T);let ft;if(T.isDepthTexture){if(Ue=y(T.format===cr,T.type),dt)if($e)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ue,ge.width,ge.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,ge.width,ge.height,0,Re,Le,null)}else if(Ae){$e&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Ue,ge.width,ge.height);for(let Ge=0;Ge<6;Ge++){ft=be[Ge].mipmaps;for(let kt=0;kt<ft.length;kt++){let Cn=ft[kt];T.format!==Oi?Re!==null?$e?Ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,kt,0,0,Cn.width,Cn.height,Re,Cn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,kt,Ue,Cn.width,Cn.height,0,Cn.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,kt,0,0,Cn.width,Cn.height,Re,Le,Cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,kt,Ue,Cn.width,Cn.height,0,Re,Le,Cn.data)}}}else{if(ft=T.mipmaps,$e&&dt){ft.length>0&&tt++;let Ge=Oe(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Ue,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(G){$e?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,be[Ge].width,be[Ge].height,Re,Le,be[Ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,be[Ge].width,be[Ge].height,0,Re,Le,be[Ge].data);for(let kt=0;kt<ft.length;kt++){let Ar=ft[kt].image[Ge].image;$e?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,kt+1,0,0,Ar.width,Ar.height,Re,Le,Ar.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,kt+1,Ue,Ar.width,Ar.height,0,Re,Le,Ar.data)}}else{$e?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Re,Le,be[Ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Ue,Re,Le,be[Ge]);for(let kt=0;kt<ft.length;kt++){let Cn=ft[kt];$e?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,kt+1,0,0,Re,Le,Cn.image[Ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,kt+1,Ue,Re,Le,Cn.image[Ge])}}}v(T)&&T.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Pe.__version=we.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function H(N,T,$,Te,we,Pe){let Be=r.convert($.format,$.colorSpace),de=r.convert($.type),_e=w($.internalFormat,Be,de,$.normalized,$.colorSpace),Ae=i.get(T),G=i.get($);if(G.__renderTarget=T,!Ae.__hasExternalTextures){let be=Math.max(1,T.width>>Pe),ge=Math.max(1,T.height>>Pe);we===n.TEXTURE_3D||we===n.TEXTURE_2D_ARRAY?t.texImage3D(we,Pe,_e,be,ge,T.depth,0,Be,de,null):t.texImage2D(we,Pe,_e,be,ge,0,Be,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,we,G.__webglTexture,0,Fe(T)):(we===n.TEXTURE_2D||we>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Te,we,G.__webglTexture,Pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function W(N,T,$){if(n.bindRenderbuffer(n.RENDERBUFFER,N),T.depthBuffer){let Te=T.depthTexture,we=Te&&Te.isDepthTexture?Te.type:null,Pe=y(T.stencilBuffer,we),Be=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(T),Pe,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(T),Pe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Be,n.RENDERBUFFER,N)}else{let Te=T.textures;for(let we=0;we<Te.length;we++){let Pe=Te[we],Be=r.convert(Pe.format,Pe.colorSpace),de=r.convert(Pe.type),_e=w(Pe.internalFormat,Be,de,Pe.normalized,Pe.colorSpace);ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe(T),_e,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe(T),_e,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,_e,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(N,T,$){let Te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let we=i.get(T.depthTexture);we.__renderTarget=T;let Pe=Te?T.depthTexture.image[0]:T.depthTexture.image;(!we.__webglTexture||Pe.width!==T.width||Pe.height!==T.height)&&(Pe.width=T.width,Pe.height=T.height,T.depthTexture.needsUpdate=!0),Te?ne(T.depthTexture,0):Q(T.depthTexture,0);let Be=we.__webglTexture,de=Fe(T),_e=Te?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,Ae=T.depthTexture.format===cr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===$s)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,_e,Be,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,_e,Be,0);else if(T.depthTexture.format===cr)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,_e,Be,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,_e,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(N){let T=i.get(N),$=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let Te=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Te){let we=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Te.removeEventListener("dispose",we)};Te.addEventListener("dispose",we),T.__depthDisposeCallback=we}T.__boundDepthTexture=Te}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let Te=0;Te<6;Te++)te(T.__webglFramebuffer[Te],N,Te);else N.texture.mipmaps.length>0?te(T.__webglFramebuffer[0],N,0):te(T.__webglFramebuffer,N,0);else if($){T.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Te]),T.__webglDepthbuffer[Te]===void 0)T.__webglDepthbuffer[Te]=n.createRenderbuffer(),W(T.__webglDepthbuffer[Te],N,!1);else{let we=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=T.__webglDepthbuffer[Te];n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,Pe)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),W(T.__webglDepthbuffer,N,!1);else{let we=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,Pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(N,T,$){let Te=i.get(N);T!==void 0&&H(Te.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&le(N)}function Me(N){let T=N.texture,$=i.get(N),Te=i.get(T);N.addEventListener("dispose",F),L(N);let we=N.textures,Pe=N.isWebGLCubeRenderTarget===!0,Be=we.length>1;if(Be||(Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture()),Te.__version=T.version,o.memory.textures++),Pe){$.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps.length>0){$.__webglFramebuffer[de]=[];for(let _e=0;_e<T.mipmaps.length;_e++)$.__webglFramebuffer[de][_e]=n.createFramebuffer()}else $.__webglFramebuffer[de]=n.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)$.__webglFramebuffer[de]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Be)for(let de=0,_e=we.length;de<_e;de++){let Ae=i.get(we[de]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&ye(N)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let de=0;de<we.length;de++){let _e=we[de];$.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[de]);let Ae=r.convert(_e.format,_e.colorSpace),G=r.convert(_e.type),be=w(_e.internalFormat,Ae,G,_e.normalized,_e.colorSpace,N.isXRRenderTarget===!0),ge=Fe(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,be,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,$.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),W($.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(n.TEXTURE_CUBE_MAP,Te.__webglTexture),xe(n.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)H($.__webglFramebuffer[de][_e],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else H($.__webglFramebuffer[de],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);v(T)?b(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Be){for(let de=0,_e=we.length;de<_e;de++){let Ae=we[de],G=i.get(Ae),be=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(be=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,G.__webglTexture),xe(be,Ae),H($.__webglFramebuffer,N,Ae,n.COLOR_ATTACHMENT0+de,be,0),v(Ae)&&b(be)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(de=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,Te.__webglTexture),xe(de,T),T.mipmaps.length>0)for(let _e=0;_e<T.mipmaps.length;_e++)H($.__webglFramebuffer[_e],N,T,n.COLOR_ATTACHMENT0,de,_e);else H($.__webglFramebuffer,N,T,n.COLOR_ATTACHMENT0,de,0);v(T)?b(de):T.mipmaps.length>0&&n.texParameteri(de,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&le(N)}function B(N){let T=N.textures;for(let $=0,Te=T.length;$<Te;$++){let we=T[$];if(v(we)&&we.mipmapsAutoUpdate===!0){let Pe=M(N),Be=i.get(we).__webglTexture;t.bindTexture(Pe,Be),b(Pe),t.unbindTexture()}}}let De=[];function Ce(N){if(N.samples>0){if(ye(N)===!1){let T=N.textures,$=N.width,Te=N.height,we=n.COLOR_BUFFER_BIT,Pe=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=i.get(N),de=T.length>1;if(de)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(we|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(we|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Ae]);let G=i.get(T[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,$,Te,0,0,$,Te,we,n.NEAREST),l===!0&&(De.length=0,De.push(n.COLOR_ATTACHMENT0+Ae),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&De.push(Pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Be.__webglColorRenderbuffer[Ae]);let G=i.get(T[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,G,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Fe(N){return Math.min(s.maxSamples,N.samples)}function ye(N){let T=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function He(N){let T=o.render.frame;u.get(N)!==T&&(u.set(N,T),N.update())}function ue(N,T){let $=N.colorSpace,Te=N.format,we=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==ni&&$!==ur&&(xt.getTransfer($)===Ot?(Te!==Oi||we!==hi)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",$)),T}function Oe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=I,this.getTextureUnits=V,this.setTextureUnits=ae,this.setTexture2D=Q,this.setTexture2DArray=Y,this.setTexture3D=J,this.setTextureCube=ne,this.rebindTextures=ve,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=H,this.useMultisampledRTT=ye,this.dispose=z}function D2(n,e){function t(i,s=ur){let r,o=xt.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pd)return n.BYTE;if(i===Nd)return n.SHORT;if(i===za)return n.UNSIGNED_SHORT;if(i===lh)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===is)return n.HALF_FLOAT;if(i===Ud)return n.ALPHA;if(i===Od)return n.RGB;if(i===Oi)return n.RGBA;if(i===$s)return n.DEPTH_COMPONENT;if(i===cr)return n.DEPTH_STENCIL;if(i===hh)return n.RED;if(i===fh)return n.RED_INTEGER;if(i===Gr)return n.RG;if(i===dh)return n.RG_INTEGER;if(i===ph)return n.RGBA_INTEGER;if(i===cc||i===uc||i===hc||i===fc)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===cc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===cc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mh||i===gh||i===xh||i===_h)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yh||i===vh||i===bh||i===Mh||i===Sh||i===dc||i===wh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yh||i===vh)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mh)return r.COMPRESSED_R11_EAC;if(i===Sh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===dc)return r.COMPRESSED_RG11_EAC;if(i===wh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Th||i===Eh||i===Ah||i===Rh||i===Ch||i===Lh||i===Ih||i===Ph||i===Nh||i===Dh||i===Fh||i===Uh||i===Oh||i===Bh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Th)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ah)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ch)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ih)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ph)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kh||i===zh||i===Hh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kh)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gh||i===Vh||i===pc||i===Wh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ro?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var F2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U2=`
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

}`,op=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Kl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new kn({vertexShader:F2,fragmentShader:U2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ap=class extends $i{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new op,g={},_=t.getContextAttributes(),v=null,b=null,M=[],w=[],y=new ot,S=null,L=null,E=new Mn;E.viewport=new Dt;let C=new Mn;C.viewport=new Dt;let F=[E,C],D=new nh,A=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Q=M[k];return Q===void 0&&(Q=new Ca,M[k]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(k){let Q=M[k];return Q===void 0&&(Q=new Ca,M[k]=Q),Q.getGripSpace()},this.getHand=function(k){let Q=M[k];return Q===void 0&&(Q=new Ca,M[k]=Q),Q.getHandSpace()};function O(k){let Q=w.indexOf(k.inputSource);if(Q===-1)return;let Y=M[Q];Y!==void 0&&(Y.update(k.inputSource,k.frame,c||o),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let k=0;k<M.length;k++){let Q=w[k];Q!==null&&(w[k]=null,M[k].disconnect(Q))}A=null,z=null,m.reset();for(let k in g)delete g[k];if(e.setRenderTarget(v),d=null,f=null,h=null,s=null,b=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),L!==null){let k=L.camera;k.fov=L.fov,k.zoom=L.zoom,k.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,J=null,ne=null;_.depth&&(ne=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=_.stencil?cr:$s,J=_.stencil?Ro:ns);let Se={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new bi(f.textureWidth,f.textureHeight,{format:Oi,type:hi,depthTexture:new tr(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Y={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new bi(d.framebufferWidth,d.framebufferHeight,{format:Oi,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(k){for(let Q=0;Q<k.removed.length;Q++){let Y=k.removed[Q],J=w.indexOf(Y);J>=0&&(w[J]=null,M[J].disconnect(Y))}for(let Q=0;Q<k.added.length;Q++){let Y=k.added[Q],J=w.indexOf(Y);if(J===-1){for(let Se=0;Se<M.length;Se++)if(Se>=w.length){w.push(Y),J=Se;break}else if(w[Se]===null){w[Se]=Y,J=Se;break}if(J===-1)break}let ne=M[J];ne&&ne.connect(Y)}}function P(k,Q){Q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Q=k.near,Y=k.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),D.near=C.near=E.near=Q,D.far=C.far=E.far=Y,(A!==D.near||z!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),A=D.near,z=D.far),D.layers.mask=k.layers.mask|6,E.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let J=k.parent,ne=D.cameras;P(D,J);for(let Se=0;Se<ne.length;Se++)P(ne[Se],J);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),L===null&&k.isPerspectiveCamera&&(L={camera:k,fov:k.fov,zoom:k.zoom}),I(k,D,J)};function I(k,Q,Y){Y===null?k.matrix.copy(Q.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply(Q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=po*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(k){return g[k]};let V=null;function ae(k,Q){if(u=Q.getViewerPose(c||o),p=Q,u!==null){let Y=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let J=!1;Y.length!==D.cameras.length&&(D.cameras.length=0,J=!0);for(let re=0;re<Y.length;re++){let xe=Y[re],oe=null;if(d!==null)oe=d.getViewport(xe);else{let Z=h.getViewSubImage(f,xe);oe=Z.viewport,re===0&&(e.setRenderTargetTextures(b,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(b))}let pe=F[re];pe===void 0&&(pe=new Mn,pe.layers.enable(re),pe.viewport=new Dt,F[re]=pe),pe.matrix.fromArray(xe.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(xe.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(oe.x,oe.y,oe.width,oe.height),re===0&&(D.matrix.copy(pe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),J===!0&&D.cameras.push(pe)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let re=h.getDepthInformation(Y[0]);re&&re.isValid&&re.texture&&m.init(re,s.renderState)}if(ne&&ne.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let re=0;re<Y.length;re++){let xe=Y[re].camera;if(xe){let oe=g[xe];oe||(oe=new Kl,g[xe]=oe);let pe=h.getCameraImage(xe);oe.sourceTexture=pe}}}}for(let Y=0;Y<M.length;Y++){let J=w[Y],ne=M[Y];J!==null&&ne!==void 0&&ne.update(J,Q,c||o)}V&&V(k,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),p=null}let ee=new m1;ee.setAnimationLoop(ae),this.setAnimationLoop=function(k){V=k},this.dispose=function(){}}},O2=new nt,T1=new at;T1.set(-1,0,0,0,1,0,0,0,1);function B2(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Zd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,v,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),v=_.envMap,b=_.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(O2.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(T1),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function k2(n,e,t,i){let s={},r={};function o(_,v){let b=v.program;i.uniformBlockBinding(_,b,s[_.id])}function a(_,v){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",m));let M=v.program;i.updateUBOMapping(_,M);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let v=n.createBuffer(),b=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(_){let v=s[_.id],b=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,y=b.length;w<y;w++){let S=b[w];if(Array.isArray(S))for(let L=0,E=S.length;L<E;L++)u(S[L],w,L,M);else u(S,w,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,v,b,M){if(f(_,v,b,M)===!0){let w=_.__offset,y=_.value;if(Array.isArray(y)){let S=0;for(let L=0;L<y.length;L++){let E=y[L],C=x(E,!0);h(E,_.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function h(_,v,b){typeof _=="number"||typeof _=="boolean"?v[b]=_:_.isMatrix3?(v[b]=_.elements[0],v[b+1]=_.elements[1],v[b+2]=_.elements[2],v[b+3]=0,v[b+4]=_.elements[3],v[b+5]=_.elements[4],v[b+6]=_.elements[5],v[b+7]=0,v[b+8]=_.elements[6],v[b+9]=_.elements[7],v[b+10]=_.elements[8],v[b+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-b),b):_.toArray(v,b)}function f(_,v,b,M){let w=_.value,y=v+"_"+b;if(Array.isArray(w)){M[y]===void 0&&(M[y]=[]);let S=M[y],L=!1;for(let E=0;E<w.length;E++)d(w[E],S,E)===!0&&(L=!0);return L}return d(w,M,y)}function d(_,v,b){if(v[b]===void 0)return typeof _=="number"||typeof _=="boolean"?v[b]=_:ArrayBuffer.isView(_)?v[b]=_.slice():v[b]=_.clone(),!0;{let M=v[b];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return v[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function p(_){let v=_.uniforms,b=0,M=16;for(let y=0,S=v.length;y<S;y++){let L=Array.isArray(v[y])?v[y]:[v[y]];for(let E=0,C=L.length;E<C;E++){let F=L[E],D=Array.isArray(F.value)?F.value:[F.value],A=Array.isArray(v[y])||Array.isArray(F.value),z=b;for(let U=0,X=D.length;U<X;U++){let P=D[U],I=x(P,A),V=b%M,ae=V%I.boundary,ee=V+ae;b+=ae,ee!==0&&M-ee<I.storage&&(b+=M-ee),U===0&&(z=b),b+=I.storage}let O=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new O((b-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let w=b%M;return w>0&&(b+=M-w),_.__size=b,_.__cache={},this}function x(_,v){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let v=_.target;v.removeEventListener("dispose",m),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var z2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Is=null;function H2(){return Is===null&&(Is=new er(z2,16,16,Gr,is),Is.name="DFG_LUT",Is.minFilter=an,Is.magFilter=an,Is.wrapS=Di,Is.wrapT=Di,Is.generateMipmaps=!1,Is.needsUpdate=!0),Is}var Wa=class{constructor(e={}){let{canvas:t=zg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=d,m=new Set([ph,dh,fh]),g=new Set([hi,ns,za,Ro,ch,uh]),_=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},M=null,w=null,y=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,F=null,D=null,A=null,z=null;this._outputColorSpace=hn;let O=0,U=0,X=null,P=-1,I=null,V=new Dt,ae=new Dt,ee=null,k=new Ne(0),Q=0,Y=t.width,J=t.height,ne=1,Se=null,Ee=null,re=new Dt(0,0,Y,J),xe=new Dt(0,0,Y,J),oe=!1,pe=new Or,Z=new Vu,ce=!1,se=!1,H=new nt,W=new j,te=new Dt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Me(){return X===null?ne:1}let B=i;function De(R,K){return t.getContext(R,K)}let Ce,Fe,ye,He,ue,Oe,N,T,$,Te,we,Pe,Be,de,_e,Ae,G,be,ge,Re,Le,Ue,$e;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),B===null){let K="webgl2";if(B=De(K,R),B===null)throw De(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(R){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),rt("WebGLRenderer: "+R.message),R}function dt(){Ce=new $M(B),Ce.init(),Le=new D2(B,Ce),Fe=new HM(B,Ce,e,Le),ye=new P2(B,Ce),Fe.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),D=B.createFramebuffer(),A=B.createFramebuffer(),z=B.createFramebuffer(),He=new tS(B),ue=new _2,Oe=new N2(B,Ce,ye,ue,Fe,Le,He),N=new JM(E),T=new iv(B),Ue=new kM(B,T),$=new jM(B,T,He,Ue),Te=new iS(B,$,T,Ue,He),be=new nS(B,Fe,Oe),_e=new GM(ue),we=new x2(E,N,Ce,Fe,Ue,_e),Pe=new B2(E,ue),Be=new v2,de=new E2(Ce),G=new BM(E,N,ye,Te,p,l),Ae=new I2(E,Te,Fe),$e=new k2(B,He,Fe,ye),ge=new zM(B,Ce,He),Re=new eS(B,Ce,He),He.programs=we.programs,E.capabilities=Fe,E.extensions=Ce,E.properties=ue,E.renderLists=Be,E.shadowMap=Ae,E.state=ye,E.info=He}x!==hi&&(L=new rS(x,t.width,t.height,a,s,r));let Ie=new ap(E,B);this.xr=Ie,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=Ce.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ce.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(R){R!==void 0&&(ne=R,this.setSize(Y,J,!1))},this.getSize=function(R){return R.set(Y,J)},this.setSize=function(R,K,me=!0){if(Ie.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=R,J=K,t.width=Math.floor(R*ne),t.height=Math.floor(K*ne),me===!0&&(t.style.width=R+"px",t.style.height=K+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(Y*ne,J*ne).floor()},this.setDrawingBufferSize=function(R,K,me){Y=R,J=K,ne=me,t.width=Math.floor(R*me),t.height=Math.floor(K*me),this.setViewport(0,0,R,K)},this.setEffects=function(R){if(x===hi){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let K=0;K<R.length;K++)if(R[K].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(V)},this.getViewport=function(R){return R.copy(re)},this.setViewport=function(R,K,me,he){R.isVector4?re.set(R.x,R.y,R.z,R.w):re.set(R,K,me,he),ye.viewport(V.copy(re).multiplyScalar(Me()).round())},this.getScissor=function(R){return R.copy(xe)},this.setScissor=function(R,K,me,he){R.isVector4?xe.set(R.x,R.y,R.z,R.w):xe.set(R,K,me,he),ye.scissor(ae.copy(xe).multiplyScalar(Me()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(R){ye.setScissorTest(oe=R)},this.setOpaqueSort=function(R){Se=R},this.setTransparentSort=function(R){Ee=R},this.getClearColor=function(R){return R.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,me=!0){let he=0;if(R){let fe=!1;if(X!==null){let ze=X.texture.format;fe=m.has(ze)}if(fe){let ze=X.texture.type,qe=g.has(ze),ke=G.getClearColor(),We=G.getClearAlpha(),Ke=ke.r,ut=ke.g,wt=ke.b;qe?(_[0]=Ke,_[1]=ut,_[2]=wt,_[3]=We,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=Ke,v[1]=ut,v[2]=wt,v[3]=We,B.clearBufferiv(B.COLOR,0,v))}else he|=B.COLOR_BUFFER_BIT}K&&(he|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(he|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&B.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),G.dispose(),Be.dispose(),de.dispose(),Oe.dispose(),ue.dispose(),N.dispose(),Te.dispose(),$.dispose(),Ue.dispose(),$e.dispose(),we.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",l0),Ie.removeEventListener("sessionend",c0),to.stop()};function tt(R){R.preventDefault(),Ul("WebGLRenderer: Context Lost."),C=!0}function ft(){Ul("WebGLRenderer: Context Restored."),C=!1;let R=He.autoReset,K=Ae.enabled,me=Ae.autoUpdate,he=Ae.needsUpdate,fe=Ae.type;dt(),He.autoReset=R,Ae.enabled=K,Ae.autoUpdate=me,Ae.needsUpdate=he,Ae.type=fe}function Ge(R){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function kt(R){let K=R.target;K.removeEventListener("dispose",kt),Cn(K)}function Cn(R){Ar(R),ue.remove(R)}function Ar(R){let K=ue.get(R).programs;K!==void 0&&(K.forEach(function(me){we.releaseProgram(me)}),R.isShaderMaterial&&we.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,me,he,fe,ze){K===null&&(K=le);let qe=fe.isMesh&&fe.matrixWorld.determinantAffine()<0,ke=Q_(R,K,me,he,fe);ye.setMaterial(he,qe);let We=me.index,Ke=1;if(he.wireframe===!0){if(We=$.getWireframeAttribute(me),We===void 0)return;Ke=2}let ut=me.drawRange,wt=me.attributes.position,Ye=ut.start*Ke,Tt=(ut.start+ut.count)*Ke;ze!==null&&(Ye=Math.max(Ye,ze.start*Ke),Tt=Math.min(Tt,(ze.start+ze.count)*Ke)),We!==null?(Ye=Math.max(Ye,0),Tt=Math.min(Tt,We.count)):wt!=null&&(Ye=Math.max(Ye,0),Tt=Math.min(Tt,wt.count));let gn=Tt-Ye;if(gn<0||gn===1/0)return;Ue.setup(fe,he,ke,me,We);let Yt,Wt=ge;if(We!==null&&(Yt=T.get(We),Wt=Re,Wt.setIndex(Yt)),fe.isMesh)he.wireframe===!0?(ye.setLineWidth(he.wireframeLinewidth*Me()),Wt.setMode(B.LINES)):Wt.setMode(B.TRIANGLES);else if(fe.isLine){let Vn=he.linewidth;Vn===void 0&&(Vn=1),ye.setLineWidth(Vn*Me()),fe.isLineSegments?Wt.setMode(B.LINES):fe.isLineLoop?Wt.setMode(B.LINE_LOOP):Wt.setMode(B.LINE_STRIP)}else fe.isPoints?Wt.setMode(B.POINTS):fe.isSprite&&Wt.setMode(B.TRIANGLES);if(fe.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Wt.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{let Vn=fe._multiDrawStarts,Ze=fe._multiDrawCounts,ei=fe._multiDrawCount,Pt=We?T.get(We).bytesPerElement:1,no=ue.get(he).currentProgram.getUniforms();for(let Wn=0;Wn<ei;Wn++)no.setValue(B,"_gl_DrawID",Wn),Wt.render(Vn[Wn]/Pt,Ze[Wn])}else if(fe.isInstancedMesh)Wt.renderInstances(Ye,gn,fe.count);else if(me.isInstancedBufferGeometry){let Vn=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Ze=Math.min(me.instanceCount,Vn);Wt.renderInstances(Ye,gn,Ze)}else Wt.render(Ye,gn)};function a0(R,K,me,he){F!==null&&R.isNodeMaterial&&F.setObject(he,R),ce===!0&&_e.setState(R,me,!1),R.transparent===!0&&R.side===pt&&R.forceSinglePass===!1?(R.side=wn,R.needsUpdate=!0,Ml(R,K,he),R.side=Rs,R.needsUpdate=!0,Ml(R,K,he),R.side=pt):Ml(R,K,he)}this.compile=function(R,K,me=null){me===null&&(me=R),F!==null&&F.renderStart(R,K,me),w=de.get(me),w.init(K),S.push(w),me.traverseVisible(function(fe){fe.isLight&&fe.layers.test(K.layers)&&(w.pushLight(fe),fe.castShadow&&w.pushShadow(fe))}),R!==me&&R.traverseVisible(function(fe){fe.isLight&&fe.layers.test(K.layers)&&(w.pushLight(fe),fe.castShadow&&w.pushShadow(fe))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),se=this.localClippingEnabled,ce=_e.init(this.clippingPlanes,se),ce===!0&&_e.setGlobalState(this.clippingPlanes,K),F!==null&&Ae.render(w.state.shadowsArray,me,K);let he=new Set;return R.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;let ze=fe.material;if(ze)if(Array.isArray(ze))for(let qe=0;qe<ze.length;qe++){let ke=ze[qe];a0(ke,me,K,fe),he.add(ke)}else a0(ze,me,K,fe),he.add(ze)}),w=S.pop(),F!==null&&F.renderEnd(),he},this.compileAsync=function(R,K,me=null){let he=this.compile(R,K,me);return new Promise(fe=>{function ze(){if(he.forEach(function(qe){let We=ue.get(qe).currentProgram;(We===void 0||We.isReady())&&he.delete(qe)}),he.size===0){fe(R);return}setTimeout(ze,10)}Ce.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Bf=null;function Z_(R){Bf&&Bf(R)}function l0(){to.stop()}function c0(){to.start()}let to=new m1;to.setAnimationLoop(Z_),typeof self<"u"&&to.setContext(self),this.setAnimationLoop=function(R){Bf=R,Ie.setAnimationLoop(R),R===null?to.stop():to.start()},Ie.addEventListener("sessionstart",l0),Ie.addEventListener("sessionend",c0),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;F!==null&&F.renderStart(R,K);let me=Ie.enabled===!0&&Ie.isPresenting===!0,he=L!==null&&(X===null||me)&&L.begin(E,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(K),K=Ie.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,K,X),w=de.get(R,S.length),w.init(K),w.state.textureUnits=Oe.getTextureUnits(),S.push(w),H.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?Z.setFromArrayCamera(K):pe.setFromProjectionMatrix(H,Fi,K.reversedDepth),se=this.localClippingEnabled,ce=_e.init(this.clippingPlanes,se),M=Be.get(R,y.length),M.init(),y.push(M),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let qe=E.xr.getDepthSensingMesh();qe!==null&&kf(qe,K,-1/0,E.sortObjects)}kf(R,K,0,E.sortObjects),M.finish(),F!==null&&F.updateLights(w.state.lightsArray),E.sortObjects===!0&&M.sort(Se,Ee),ve=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,ve&&G.addToRenderList(M,R),this.info.autoReset===!0&&this.info.reset(),ce===!0&&_e.beginShadows();let fe=w.state.shadowsArray;if(Ae.render(fe,R,K),ce===!0&&_e.endShadows(),(he&&L.hasRenderPass())===!1){let qe=M.opaque,ke=M.transmissive;if(w.setupLights(),K.isArrayCamera){let We=K.cameras;if(ke.length>0)for(let Ke=0,ut=We.length;Ke<ut;Ke++){let wt=We[Ke];h0(qe,ke,R,wt)}ve&&G.render(R);for(let Ke=0,ut=We.length;Ke<ut;Ke++){let wt=We[Ke];u0(M,R,wt,wt.viewport)}}else ke.length>0&&h0(qe,ke,R,K),ve&&G.render(R),u0(M,R,K)}X!==null&&U===0&&(Oe.updateMultisampleRenderTarget(X),Oe.updateRenderTargetMipmap(X)),he&&L.end(E),R.isScene===!0&&R.onAfterRender(E,R,K),Ue.resetDefaultState(),P=-1,I=null,S.pop(),S.length>0?(w=S[S.length-1],Oe.setTextureUnits(w.state.textureUnits),ce===!0&&_e.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,F!==null&&F.renderEnd()};function kf(R,K,me,he){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)me=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let qe=K.isArrayCamera?Z:pe;if(!R.frustumCulled||R.intersectsFrustum(qe)){he&&te.setFromMatrixPosition(R.matrixWorld).applyMatrix4(H);let ke=Te.update(R),We=R.material;We.visible&&M.push(R,ke,We,me,te.z,null,K)}}else if(R.isMesh||R.isLine||R.isPoints){let qe=K.isArrayCamera?Z:pe;if(!R.frustumCulled||R.intersectsFrustum(qe)){let ke=Te.update(R),We=R.material;if(he&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),te.copy(R.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),te.copy(ke.boundingSphere.center)),te.applyMatrix4(R.matrixWorld).applyMatrix4(H)),Array.isArray(We)){let Ke=ke.groups;for(let ut=0,wt=Ke.length;ut<wt;ut++){let Ye=Ke[ut],Tt=We[Ye.materialIndex];Tt&&Tt.visible&&M.push(R,ke,Tt,me,te.z,Ye,K)}}else We.visible&&M.push(R,ke,We,me,te.z,null,K)}}}let ze=R.children;for(let qe=0,ke=ze.length;qe<ke;qe++)kf(ze[qe],K,me,he)}function u0(R,K,me,he){let{opaque:fe,transmissive:ze,transparent:qe}=R;w.setupLightsView(me),ce===!0&&_e.setGlobalState(E.clippingPlanes,me),he&&ye.viewport(V.copy(he)),fe.length>0&&su(fe,K,me),ze.length>0&&su(ze,K,me),qe.length>0&&su(qe,K,me),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function h0(R,K,me,he){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[he.id]===void 0){let Ye=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[he.id]=new bi(1,1,{generateMipmaps:!0,type:Ye?is:hi,minFilter:ui,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let ze=w.state.transmissionRenderTarget[he.id],qe=he.viewport||V;ze.setSize(qe.z*E.transmissionResolutionScale,qe.w*E.transmissionResolutionScale);let ke=E.getRenderTarget(),We=E.getActiveCubeFace(),Ke=E.getActiveMipmapLevel();E.setRenderTarget(ze),E.getClearColor(k),Q=E.getClearAlpha(),Q<1&&E.setClearColor(16777215,.5),E.clear(),ve&&G.render(me);let ut=E.toneMapping;E.toneMapping=Cs;let wt=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),w.setupLightsView(he),ce===!0&&_e.setGlobalState(E.clippingPlanes,he),su(R,me,he),Oe.updateMultisampleRenderTarget(ze),Oe.updateRenderTargetMipmap(ze),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Tt=0,gn=K.length;Tt<gn;Tt++){let Yt=K[Tt],{object:Wt,geometry:Vn,material:Ze,group:ei}=Yt;if(Ze.side===pt&&Wt.layers.test(he.layers)){let Pt=Ze.side;Ze.side=wn,Ze.needsUpdate=!0,f0(Wt,me,he,Vn,Ze,ei),Ze.side=Pt,Ze.needsUpdate=!0,Ye=!0}}Ye===!0&&(Oe.updateMultisampleRenderTarget(ze),Oe.updateRenderTargetMipmap(ze))}E.setRenderTarget(ke,We,Ke),E.setClearColor(k,Q),wt!==void 0&&(he.viewport=wt),E.toneMapping=ut}function su(R,K,me){let he=K.isScene===!0?K.overrideMaterial:null;for(let fe=0,ze=R.length;fe<ze;fe++){let qe=R[fe],{object:ke,geometry:We,group:Ke}=qe,ut=qe.material;ut.allowOverride===!0&&he!==null&&(ut=he),ke.layers.test(me.layers)&&f0(ke,K,me,We,ut,Ke)}}function f0(R,K,me,he,fe,ze){F!==null&&fe.isNodeMaterial&&F.setObject(R,fe),R.onBeforeRender(E,K,me,he,fe,ze),R.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),fe.onBeforeRender(E,K,me,he,R,ze),fe.transparent===!0&&fe.side===pt&&fe.forceSinglePass===!1?(fe.side=wn,fe.needsUpdate=!0,E.renderBufferDirect(me,K,he,fe,R,ze),fe.side=Rs,fe.needsUpdate=!0,E.renderBufferDirect(me,K,he,fe,R,ze),fe.side=pt):E.renderBufferDirect(me,K,he,fe,R,ze),R.onAfterRender(E,K,me,he,fe,ze)}function d0(R){let K=0;for(let me of R)me.texture!==null&&K++;return K}function Ml(R,K,me){K.isScene!==!0&&(K=le);let he=ue.get(R),fe=w.state.lights,ze=w.state.shadowsArray,qe=fe.state.version,ke=we.getParameters(R,fe.state,ze,K,me,w.state.lightProbeGridArray),We=we.getProgramCacheKey(ke),Ke=he.programs;he.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?K.environment:null,he.fog=K.fog;let ut=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;he.envMap=N.get(R.envMap||he.environment,ut),he.envMapRotation=he.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,Ke===void 0&&(R.addEventListener("dispose",kt),Ke=new Map,he.programs=Ke,he.programVariants=new Map);let wt=Ke.get(We);if(wt!==void 0){if(he.currentProgram===wt&&he.lightsStateVersion===qe)return m0(R,ke),wt}else ke.uniforms=we.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,me,ke),R.onBeforeCompile(ke,E),wt=we.acquireProgram(ke,We),Ke.set(We,wt),he.uniforms=ke.uniforms;let Ye=he.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=_e.uniform),m0(R,ke),he.needsLights=$_(R),he.lightsStateVersion=qe,he.needsLights&&(Ye.ambientLightColor.value=fe.state.ambient,Ye.lightProbe.value=fe.state.probe,Ye.sunLights.value=fe.state.sun,Ye.sunLightShadows.value=fe.state.sunShadow,Ye.directionalLights.value=fe.state.directional,Ye.directionalLightShadows.value=fe.state.directionalShadow,Ye.spotLights.value=fe.state.spot,Ye.spotLightShadows.value=fe.state.spotShadow,Ye.rectAreaLights.value=fe.state.rectArea,Ye.ltc_1.value=fe.state.rectAreaLTC1,Ye.ltc_2.value=fe.state.rectAreaLTC2,Ye.pointLights.value=fe.state.point,Ye.pointLightShadows.value=fe.state.pointShadow,Ye.hemisphereLights.value=fe.state.hemi,Ye.sunShadowMatrix.value=fe.state.sunShadowMatrix,Ye.sunShadowCascade.value=fe.state.sunShadowCascade,Ye.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,Ye.spotLightMatrix.value=fe.state.spotLightMatrix,Ye.spotLightMap.value=fe.state.spotLightMap,Ye.pointShadowMatrix.value=fe.state.pointShadowMatrix),he.numLightProbeGrids=d0(w.state.lightProbeGridArray),he.currentProgram=wt,he.uniformsList=null,wt}function K_(R,K,me,he,fe){let ze=ue.get(R),qe=ze.currentProgram.id+","+he+","+fe,ke=ze.programVariants.get(qe);return ke===void 0?(ke=Ml(R,K,me),ze.programVariants.set(qe,ke)):(ze.currentProgram=ke,ze.uniformsList=null,ze.outputColorSpace=he,ze.toneMapping=fe),ke}function p0(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=Va.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function m0(R,K){let me=ue.get(R);me.outputColorSpace=K.outputColorSpace,me.batching=K.batching,me.batchingColor=K.batchingColor,me.instancing=K.instancing,me.instancingColor=K.instancingColor,me.instancingMorph=K.instancingMorph,me.skinning=K.skinning,me.morphTargets=K.morphTargets,me.morphNormals=K.morphNormals,me.morphColors=K.morphColors,me.morphTargetsCount=K.morphTargetsCount,me.numClippingPlanes=K.numClippingPlanes,me.numIntersection=K.numClipIntersection,me.vertexAlphas=K.vertexAlphas,me.vertexTangents=K.vertexTangents,me.toneMapping=K.toneMapping}function Q_(R,K,me,he,fe){K.isScene!==!0&&(K=le),Oe.resetTextureUnits();let ze=K.fog,qe=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?K.environment:null,ke=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:xt.workingColorSpace,We=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,Ke=N.get(he.envMap||qe,We),ut=he.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,wt=!!me.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Ye=!!me.morphAttributes.position,Tt=!!me.morphAttributes.normal,gn=!!me.morphAttributes.color,Yt=Cs;he.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Yt=E.toneMapping);let Wt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Vn=Wt!==void 0?Wt.length:0,Ze=ue.get(he),ei=w.state.lights;if(ce===!0&&(se===!0||R!==I)){let en=R===I&&he.id===P;_e.setState(he,R,en)}let Pt=!1,no=!1;he.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==ei.state.version||fe.isBatchedMesh&&Ze.batching===!1||!fe.isBatchedMesh&&Ze.batching===!0||fe.isBatchedMesh&&Ze.batchingColor===!0&&fe._colorsTexture===null||fe.isBatchedMesh&&Ze.batchingColor===!1&&fe._colorsTexture!==null||fe.isInstancedMesh&&Ze.instancing===!1||!fe.isInstancedMesh&&Ze.instancing===!0||fe.isSkinnedMesh&&Ze.skinning===!1||!fe.isSkinnedMesh&&Ze.skinning===!0||fe.isInstancedMesh&&Ze.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&Ze.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&Ze.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&Ze.instancingMorph===!1&&fe.morphTexture!==null||Ze.envMap!==Ke||he.fog===!0&&Ze.fog!==ze||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==_e.numPlanes||Ze.numIntersection!==_e.numIntersection)||Ze.vertexAlphas!==ut||Ze.vertexTangents!==wt||Ze.morphTargets!==Ye||Ze.morphNormals!==Tt||Ze.morphColors!==gn||Ze.morphTargetsCount!==Vn||Ze.numLightProbeGrids!==d0(w.state.lightProbeGridArray)?Pt=!0:(Ze.outputColorSpace!==ke||Ze.toneMapping!==Yt)&&(no=!0):(Pt=!0,Ze.__version=he.version);let Wn=Ze.currentProgram;(Pt===!0||no===!0)&&(Wn=no===!0?K_(he,K,fe,ke,Yt):Ml(he,K,fe),F&&he.isNodeMaterial&&F.onUpdateProgram(he,Wn,Ze));let ru=!1,Rr=!1,io=!1,Lt=Wn.getUniforms(),Bn=Ze.uniforms;if(ye.useProgram(Wn.program)&&(ru=!0,Rr=!0,io=!0),he.id!==P&&(P=he.id,Rr=!0),ru||I!==R){ye.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(B,"projectionMatrix",R.projectionMatrix),Lt.setValue(B,"viewMatrix",R.matrixWorldInverse);let Ln=Lt.map.cameraPosition;Ln!==void 0&&Ln.setValue(B,W.setFromMatrixPosition(R.matrixWorld)),Fe.logarithmicDepthBuffer&&Lt.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Lt.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),I!==R&&(I=R,Rr=!0,io=!0)}if(Ze.needsLights&&(ei.state.sunShadowMap.length>0&&Lt.setValue(B,"sunShadowMap",ei.state.sunShadowMap,Oe),ei.state.directionalShadowMap.length>0&&Lt.setValue(B,"directionalShadowMap",ei.state.directionalShadowMap,Oe),ei.state.spotShadowMap.length>0&&Lt.setValue(B,"spotShadowMap",ei.state.spotShadowMap,Oe),ei.state.pointShadowMap.length>0&&Lt.setValue(B,"pointShadowMap",ei.state.pointShadowMap,Oe)),fe.isSkinnedMesh){Lt.setOptional(B,fe,"bindMatrix"),Lt.setOptional(B,fe,"bindMatrixInverse");let en=fe.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Lt.setValue(B,"boneTexture",en.boneTexture,Oe))}fe.isBatchedMesh&&(Lt.setOptional(B,fe,"batchingTexture"),Lt.setValue(B,"batchingTexture",fe._matricesTexture,Oe),Lt.setOptional(B,fe,"batchingIdTexture"),Lt.setValue(B,"batchingIdTexture",fe._indirectTexture,Oe),Lt.setOptional(B,fe,"batchingColorTexture"),fe._colorsTexture!==null&&Lt.setValue(B,"batchingColorTexture",fe._colorsTexture,Oe));let qi=me.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&be.update(fe,me,Wn),(Rr||Ze.receiveShadow!==fe.receiveShadow)&&(Ze.receiveShadow=fe.receiveShadow,Lt.setValue(B,"receiveShadow",fe.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&K.environment!==null&&(Bn.envMapIntensity.value=K.environmentIntensity),Bn.dfgLUT!==void 0&&(Bn.dfgLUT.value=H2()),Rr){if(Lt.setValue(B,"toneMappingExposure",E.toneMappingExposure),Ze.needsLights&&J_(Bn,io),ze&&he.fog===!0&&Pe.refreshFogUniforms(Bn,ze),Pe.refreshMaterialUniforms(Bn,he,ne,J,w.state.transmissionRenderTarget[R.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let en=b,Ln=0;for(let Ws of w.state.lightProbeGridArray)Ws.texture!==null&&(en.textures[Ln]=Ws.texture,en.min[Ln]=Ws.boundingBox.min,en.max[Ln]=Ws.boundingBox.max,en.resolution[Ln]=Ws.resolution,Ln++);for(let Ws in en)en[Ws].length=Ln;Bn.probesSH.value=en.textures,Bn.probesMin.value=en.min,Bn.probesMax.value=en.max,Bn.probesResolution.value=en.resolution}Va.upload(B,p0(Ze),Bn,Oe)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(Va.upload(B,p0(Ze),Bn,Oe),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Lt.setValue(B,"center",fe.center),Lt.setValue(B,"modelViewMatrix",fe.modelViewMatrix),Lt.setValue(B,"normalMatrix",fe.normalMatrix),Lt.setValue(B,"modelMatrix",fe.matrixWorld),he.uniformsGroups!==void 0){let en=he.uniformsGroups;for(let Ln=0,Ws=en.length;Ln<Ws;Ln++){let x0=en[Ln];$e.update(x0,Wn),$e.bind(x0,Wn)}}return Wn}function J_(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.sunLights.needsUpdate=K,R.sunLightShadows.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function $_(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,K,me){let he=ue.get(R);he.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),ue.get(R.texture).__webglTexture=K,ue.get(R.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:me,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){let me=ue.get(R);me.__webglFramebuffer=K,me.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,me=0){X=R,O=K,U=me;let he=null,fe=!1,ze=!1;if(R){let ke=ue.get(R);if(ke.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(B.FRAMEBUFFER,ke.__webglFramebuffer),V.copy(R.viewport),ae.copy(R.scissor),ee=R.scissorTest,ye.viewport(V),ye.scissor(ae),ye.setScissorTest(ee),P=-1;return}else if(ke.__webglFramebuffer===void 0)Oe.setupRenderTarget(R);else if(ke.__hasExternalTextures)Oe.rebindTextures(R,ue.get(R.texture).__webglTexture,ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ut=R.depthTexture;if(ke.__boundDepthTexture!==ut){if(ut!==null&&ue.has(ut)&&(R.width!==ut.image.width||R.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(R)}}let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ze=!0);let Ke=ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[K])?he=Ke[K][me]:he=Ke[K],fe=!0):R.samples>0&&Oe.useMultisampledRTT(R)===!1?he=ue.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?he=Ke[me]:he=Ke,V.copy(R.viewport),ae.copy(R.scissor),ee=R.scissorTest}else V.copy(re).multiplyScalar(ne).floor(),ae.copy(xe).multiplyScalar(ne).floor(),ee=oe;if(me!==0&&(he=D),ye.bindFramebuffer(B.FRAMEBUFFER,he)&&ye.drawBuffers(R,he),ye.viewport(V),ye.scissor(ae),ye.setScissorTest(ee),fe){let ke=ue.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+K,ke.__webglTexture,me)}else if(ze){let ke=K;for(let We=0;We<R.textures.length;We++){let Ke=ue.get(R.textures[We]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+We,Ke.__webglTexture,me,ke)}}else if(R!==null&&me!==0){let ke=ue.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ke.__webglTexture,me)}P=-1};function g0(R){let K=ue.get(R);return(K.__readFormat!==R.format||K.__readType!==R.type)&&(K.__readFormat=R.format,K.__readType=R.type,K.__formatReadable=Fe.textureFormatReadable(R.format),K.__typeReadable=Fe.textureTypeReadable(R.type)),K}this.readRenderTargetPixels=function(R,K,me,he,fe,ze,qe,ke=0){if(!(R&&R.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qe!==void 0&&(We=We[qe],Array.isArray(We)&&(We=We[0])),We){ye.bindFramebuffer(B.FRAMEBUFFER,We);try{let Ke=R.textures[ke],ut=Ke.format,wt=Ke.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ke);let Ye=g0(Ke);if(Ye.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-he&&me>=0&&me<=R.height-fe&&B.readPixels(K,me,he,fe,Le.convert(ut),Le.convert(wt),ze)}finally{let Ke=X!==null?ue.get(X).__webglFramebuffer:null;ye.bindFramebuffer(B.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(R,K,me,he,fe,ze,qe,ke=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qe!==void 0&&(We=We[qe],Array.isArray(We)&&(We=We[0])),We)if(K>=0&&K<=R.width-he&&me>=0&&me<=R.height-fe){ye.bindFramebuffer(B.FRAMEBUFFER,We);let Ke=R.textures[ke],ut=Ke.format,wt=Ke.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ke);let Ye=g0(Ke);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Tt),B.bufferData(B.PIXEL_PACK_BUFFER,ze.byteLength,B.STREAM_READ),B.readPixels(K,me,he,fe,Le.convert(ut),Le.convert(wt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let gn=X!==null?ue.get(X).__webglFramebuffer:null;ye.bindFramebuffer(B.FRAMEBUFFER,gn);let Yt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Gg(B,Yt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Tt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ze),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Tt),B.deleteSync(Yt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,me=0){let he=Math.pow(2,-me),fe=Math.floor(R.image.width*he),ze=Math.floor(R.image.height*he),qe=K!==null?K.x:0,ke=K!==null?K.y:0;Oe.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,me,0,0,qe,ke,fe,ze),ye.unbindTexture()},this.copyTextureToTexture=function(R,K,me=null,he=null,fe=0,ze=0){let qe,ke,We,Ke,ut,wt,Ye,Tt,gn,Yt=R.isCompressedTexture?R.mipmaps[ze]:R.image;if(me!==null)qe=me.max.x-me.min.x,ke=me.max.y-me.min.y,We=me.isBox3?me.max.z-me.min.z:1,Ke=me.min.x,ut=me.min.y,wt=me.isBox3?me.min.z:0;else{let Lt=Math.pow(2,-fe);qe=Math.floor(Yt.width*Lt),ke=Math.floor(Yt.height*Lt),R.isDataArrayTexture?We=Yt.depth:R.isData3DTexture?We=Math.floor(Yt.depth*Lt):We=1,Ke=0,ut=0,wt=0}he!==null?(Ye=he.x,Tt=he.y,gn=he.z):(Ye=0,Tt=0,gn=0);let Wt=Le.convert(K.format),Vn=Le.convert(K.type),Ze;K.isData3DTexture?(Oe.setTexture3D(K,0),Ze=B.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Oe.setTexture2DArray(K,0),Ze=B.TEXTURE_2D_ARRAY):(Oe.setTexture2D(K,0),Ze=B.TEXTURE_2D),ye.activeTexture(B.TEXTURE0),ye.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,K.flipY),ye.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),ye.pixelStorei(B.UNPACK_ALIGNMENT,K.unpackAlignment);let ei=ye.getParameter(B.UNPACK_ROW_LENGTH),Pt=ye.getParameter(B.UNPACK_IMAGE_HEIGHT),no=ye.getParameter(B.UNPACK_SKIP_PIXELS),Wn=ye.getParameter(B.UNPACK_SKIP_ROWS),ru=ye.getParameter(B.UNPACK_SKIP_IMAGES);ye.pixelStorei(B.UNPACK_ROW_LENGTH,Yt.width),ye.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Yt.height),ye.pixelStorei(B.UNPACK_SKIP_PIXELS,Ke),ye.pixelStorei(B.UNPACK_SKIP_ROWS,ut),ye.pixelStorei(B.UNPACK_SKIP_IMAGES,wt);let Rr=R.isDataArrayTexture||R.isData3DTexture,io=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){let Lt=ue.get(R),Bn=ue.get(K),qi=ue.get(Lt.__renderTarget),en=ue.get(Bn.__renderTarget);ye.bindFramebuffer(B.READ_FRAMEBUFFER,qi.__webglFramebuffer),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let Ln=0;Ln<We;Ln++)Rr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ue.get(R).__webglTexture,fe,wt+Ln),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ue.get(K).__webglTexture,ze,gn+Ln)),B.blitFramebuffer(Ke,ut,Ke+qe,ut+ke,Ye,Tt,Ye+qe,Tt+ke,B.DEPTH_BUFFER_BIT,B.NEAREST);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(fe!==0||R.isRenderTargetTexture||ue.has(R)){let Lt=ue.get(R),Bn=ue.get(K);ye.bindFramebuffer(B.READ_FRAMEBUFFER,A),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let qi=0;qi<We;qi++)Rr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.__webglTexture,fe,wt+qi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Lt.__webglTexture,fe),io?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bn.__webglTexture,ze,gn+qi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bn.__webglTexture,ze),fe!==0?B.blitFramebuffer(Ke,ut,Ke+qe,ut+ke,Ye,Tt,Ye+qe,Tt+ke,B.COLOR_BUFFER_BIT,B.NEAREST):io?B.copyTexSubImage3D(Ze,ze,Ye,Tt,gn+qi,Ke,ut,qe,ke):B.copyTexSubImage2D(Ze,ze,Ye,Tt,Ke,ut,qe,ke);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else io?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Ze,ze,Ye,Tt,gn,qe,ke,We,Wt,Vn,Yt.data):K.isCompressedArrayTexture?B.compressedTexSubImage3D(Ze,ze,Ye,Tt,gn,qe,ke,We,Wt,Yt.data):B.texSubImage3D(Ze,ze,Ye,Tt,gn,qe,ke,We,Wt,Vn,Yt):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ze,Ye,Tt,qe,ke,Wt,Vn,Yt.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ze,Ye,Tt,Yt.width,Yt.height,Wt,Yt.data):B.texSubImage2D(B.TEXTURE_2D,ze,Ye,Tt,qe,ke,Wt,Vn,Yt);ye.pixelStorei(B.UNPACK_ROW_LENGTH,ei),ye.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pt),ye.pixelStorei(B.UNPACK_SKIP_PIXELS,no),ye.pixelStorei(B.UNPACK_SKIP_ROWS,Wn),ye.pixelStorei(B.UNPACK_SKIP_IMAGES,ru),ze===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&B.generateMipmap(Ze),ye.unbindTexture()},this.initRenderTarget=function(R){ue.get(R).__webglFramebuffer===void 0&&Oe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Oe.setTextureCube(R,0):R.isData3DTexture?Oe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Oe.setTexture2DArray(R,0):Oe.setTexture2D(R,0),ye.unbindTexture()},this.resetState=function(){O=0,U=0,X=null,ye.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};function lp(n,e){if(e===Bd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ha||e===mc){let t=n.getIndex();if(t===null){let r=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Ha)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function $h(n){let e=new Map,t=new Map,i=n.clone();return E1(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function E1(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)E1(n.children[i],e.children[i],t)}var jh=class extends As{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new mp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new ef(t,_t.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ef(t,_t.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cp(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=lr.extractUrlBase(e);o=lr.resolveURL(c,this.path)}else o=lr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Na(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===I1){try{o[_t.KHR_BINARY_GLTF]=new Lp(e)}catch(h){s&&s(h);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Op(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case _t.KHR_MATERIALS_UNLIT:o[h]=new dp;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[h]=new Ip(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[h]=new Pp;break;case _t.KHR_MESH_QUANTIZATION:o[h]=new Np;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function G2(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function sn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fp=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ne(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],ni);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ts(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ic(u),c.distance=h;break;case"spot":c=new nc(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ds(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},dp=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(e,t,i){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ni),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,hn))}return Promise.all(s)}},pp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=sn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},mp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return sn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let i=sn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ot(r,r)}return Promise.all(s)}},gp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return sn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let i=sn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},xp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){return sn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let i=sn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},_p=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return sn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let i=sn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},yp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){return sn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let i=sn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],ni)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,hn)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},vp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return sn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let i=sn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},bp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){return sn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let i=sn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(r[0],r[1],r[2],ni),Promise.all(s)}},Mp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){return sn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let i=sn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Sp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){return sn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let i=sn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(r[0],r[1],r[2],ni),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,hn)),Promise.all(s)}},wp=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){return sn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let i=sn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Tp=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return sn(this.parser,e,this.name)!==null?si:null}extendMaterialParams(e,t){let i=sn(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Ep=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ap=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Rp=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},ef=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Cp=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Bi.TRIANGLES&&c.mode!==Bi.TRIANGLE_STRIP&&c.mode!==Bi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let x=new nt,m=new j,g=new fn,_=new j(1,1,1),v=new ln(p.geometry,p.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,M),l.SCALE&&_.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,x.compose(m,g,_));let b=null;for(let M in l)if(M==="_COLOR_0"){let w=l[M];v.instanceColor=new ji(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(b===null){let y=v.geometry;b=new ht,b.name=y.name;for(let S in y.attributes)b.setAttribute(S,y.attributes[S]);for(let S in y.morphAttributes)b.morphAttributes[S]=y.morphAttributes[S];y.index!==null&&b.setIndex(y.index),b.morphTargetsRelative=y.morphTargetsRelative;for(let S of y.groups)b.addGroup(S.start,S.count,S.materialIndex);y.boundingBox!==null&&(b.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(b.boundingSphere=y.boundingSphere.clone()),b.drawRange.start=y.drawRange.start,b.drawRange.count=y.drawRange.count,b.userData=Object.assign({},y.userData),v.geometry=b}let w=l[M];b.setAttribute(M,new ji(w.array,w.itemSize,w.normalized))}vt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},I1="glTF",vc=12,A1={JSON:1313821514,BIN:5130562},Lp=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,vc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==I1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-vc,r=new DataView(e,vc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===A1.JSON){let c=new Uint8Array(e,vc+o,a);this.content=i.decode(c)}else if(l===A1.BIN){let c=vc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ip=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Fp[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Fp[u]||u.toLowerCase();if(o[u]!==void 0){let f=i.accessors[e.attributes[u]],d=qa[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}h(d)},a,c,ni,f)})})}},Pp=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Np=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},tf=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,p=e*c,x=p-c,m=-2*d+3*f,g=d-f,_=1-m,v=g-f+h;for(let b=0;b!==a;b++){let M=o[x+b+a],w=o[x+b+l]*u,y=o[p+b+a],S=o[p+b]*u;r[b]=_*M+v*w+m*y+g*S}return r}},V2=new fn,Dp=class extends tf{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return V2.fromArray(r).normalize().toArray(r),r}},Bi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},R1={9728:dn,9729:an,9984:ah,9985:ka,9986:Ao,9987:ui},C1={33071:Di,33648:wa,10497:Ji},cp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},W2={CUBICSPLINE:void 0,LINEAR:fo,STEP:ho},up={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function X2(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new nr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rs})),n.DefaultMaterial}function Lo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ds(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function q2(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function Y2(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Z2(n){let e,t=n.extensions&&n.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hp(t.attributes):e=n.indices+":"+hp(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+hp(n.targets[i]);return e}function hp(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Up(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function K2(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Q2=new nt,Op=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new G2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?(this.textureLoader=new ec(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new sc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Na(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Lo(r,a,s),Ds(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(lr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=cp[s.type],a=qa[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new tn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=cp[s.type],c=qa[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(d&&d!==h){let g=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,v=t.cache.get(_);v||(x=new c(a,g*d,s.count*d/u),v=new js(x,d/u),t.cache.add(_,v)),m=new Ts(v,l,f%d/u,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),m=new tn(x,l,p);if(s.sparse!==void 0){let g=cp.SCALAR,_=qa[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,M=new _(o[1],v,s.sparse.count*g),w=new c(o[2],b,s.sparse.count*l);a!==null&&(m=new tn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,S=M.length;y<S;y++){let L=M[y];if(m.setX(L,w[y*l]),l>=2&&m.setY(L,w[y*l+1]),l>=3&&m.setZ(L,w[y*l+2]),l>=4&&m.setW(L,w[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=R1[f.magFilter]||an,u.minFilter=R1[f.minFilter]||ui,u.wrapS=C1[f.wrapS]||Ji,u.wrapT=C1[f.wrapT]||Ji,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==dn&&u.minFilter!==an,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){let g=new Sn(m);g.needsUpdate=!0,d(g)}),t.load(lr.resolveURL(f,r.path),x,void 0,p)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),Ds(f,o),f.userData.mimeType=o.mimeType||K2(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Br,Yn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Ia,Yn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return nr}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){let h=s[_t.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ne(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ni),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,hn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=pt);let u=r.alphaMode||up.OPAQUE;if(u===up.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===up.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ft&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ot(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ft&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ft){let h=r.emissiveFactor;a.emissive=new Ne().setRGB(h[0],h[1],h[2],ni)}return r.emissiveTexture!==void 0&&o!==Ft&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,hn)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ds(h,r),t.associations.set(h,{materials:e}),r.extensions&&Lo(s,h,r),h})}createUniqueName(e){let t=Gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return L1(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Z2(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=L1(new ht,c,t),c.mode===Bi.TRIANGLE_STRIP?f=f.then(d=>lp(d,mc)):c.mode===Bi.TRIANGLE_FAN&&(f=f.then(d=>lp(d,Ha))),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?X2(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],m=o[d],g,_=c[d];if(m.mode===Bi.TRIANGLES||m.mode===Bi.TRIANGLE_STRIP||m.mode===Bi.TRIANGLE_FAN||m.mode===void 0){let v=r.isSkinnedMesh===!0,b=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");v&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=v&&b?new Vl(x,_):new lt(x,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Bi.LINES)g=new Xl(x,_);else if(m.mode===Bi.LINE_STRIP)g=new go(x,_);else if(m.mode===Bi.LINE_LOOP)g=new ql(x,_);else if(m.mode===Bi.POINTS)g=new xo(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Y2(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ds(g,r),m.extensions&&Lo(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Lo(s,h[0],r),h[0];let f=new Nt;r.extensions&&Lo(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Mn(hr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new ar(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ds(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new nt;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Wl(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",_)),c.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let v=0,b=f.length;v<b;v++){let M=f[v],w=d[v],y=p[v],S=x[v],L=m[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let E=i._createAnimationTracks(M,w,y,S,L);if(E)for(let C=0;C<E.length;C++)g.push(E[C])}let _=new yo(r,void 0,g);return Ds(_,s),_})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Q2)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,p=h[0];u.pivot=new j().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new La:c.length>1?u=new Nt:c.length===1?u=c[0]:u=new vt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ds(u,r),r.extensions&&Lo(i,u,r),r.matrix!==void 0){let h=new nt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Nt;i.name&&(r.name=s.createUniqueName(i.name)),Ds(r,i),i.extensions&&Lo(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add($h(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Yn||f instanceof Sn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Vr[r.path]===Vr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Vr[r.path]){case Vr.weights:u=sr;break;case Vr.rotation:u=rr;break;case Vr.translation:case Vr.scale:u=Hr;break;default:i.itemSize===1?u=sr:u=Hr;break}let h=s.interpolation!==void 0?W2[s.interpolation]:fo,f=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){let x=new u(l[d]+"."+Vr[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Up(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof rr?Dp:tf;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function J2(n,e,t){let i=e.attributes,s=new ii;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new j(l[0],l[1],l[2]),new j(c[0],c[1],c[2])),a.normalized){let u=Up(qa[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new j,l=new j;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=Up(qa[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new li;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function L1(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=Fp[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return xt.workingColorSpace!==ni&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),Ds(n,e),J2(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?q2(n,e.targets,t):n})}var Pn=j,Wr=fn,of=nt,{clamp:P1,smoothstep:ki}=hr,N1=Math.PI*2,$2=["reed","hunter","shell"],D1=new Map,j2={reed:{ReedHide:4748901,ReedSaddle:2440772,ReedScale:8562315,ReedCopper:14185791,ReedHorn:7362636,ReedBelly:12893845},hunter:{HunterHide:11095870,HunterScute:4267812,HunterHorn:14786907,HunterBelly:15053697},shell:{ReedHide:9074760,ReedSaddle:6508612,ReedScale:11112792,ReedCopper:13996105,ReedHorn:4929576,ReedBelly:14536857}};function e3(n,e){let t=n.material,i=j2[e][t.name];if(i===void 0)return;t.color.setHex(i),t.roughness=.64;let s=n.geometry.attributes.position,r=new Float32Array(s.count*3),o=n.geometry.attributes.skinIndex,a=e==="reed"&&n.isSkinnedMesh&&t.name==="ReedCopper"?n.skeleton.bones.map(c=>/^(Gill|Web)/.test(c.name)):null,l=new Ne(4361865);for(let c=0;c<s.count;c++){let u=s.getX(c),h=s.getY(c),f=s.getZ(c),d=Math.sin(.34*u+.21*h+.42*Math.sin(f*.58)),p=Math.sin(2.4*h-u*1.13+.79*f),x=.86+.1*d+.075*p+.16*ki(h,9,49);a&&a[o.getX(c)]?(r[3*c]=x*l.r/t.color.r,r[3*c+1]=x*l.g/t.color.g,r[3*c+2]=x*l.b/t.color.b):(r[3*c]=x,r[3*c+1]=x,r[3*c+2]=x+.025)}n.geometry.setAttribute("color",new tn(r,3)),t.vertexColors=!0}var nf;async function F1(){if(!nf){let n=new jh;nf=Promise.all($2.map(async e=>{let t=await n.loadAsync("./assets/"+e+".glb");t.scene.traverse(i=>{i.isMesh&&e3(i,e)}),D1.set(e,t)})).catch(e=>{throw nf=null,e})}await nf}var Bp=[],t3=new Ft({vertexColors:!0,side:pt});function n3(n){if(Bp[n])return Bp[n];let e=new ht,t=[],i=[],s=[],r=32,o=12,a=new Ne;for(let l=0;l<=r;l++)for(let c=0;c<o;c++){let u=l/r,h=N1*c/o,f=Math.cos(h),d=Math.sin(h),p=Math.sin(Math.PI*u),x=Math.abs(f),m=u-.07*x,g=Math.hypot((u-.68)*9,x*1.38),_,v,b,M,w;if(n===0?(M=57,_=1.8-u+3.15*ki(u,.73,.89),_*=1-ki(u,.93,1),v=.89*_,b=16.8*u*u-6*p,w=u>.94?14221309:u>.83||.51<u&&u<.59?4194296:u>.76?16757829:Math.cos(u*59)>.4?606039:829108):(M=n===1?48:44,_=n===1?(5.5+3*u)*p:1.3*(1-u)+5.1*Math.pow(Math.sin(Math.PI*ki(u,.3,1)),.75),v=1.25*p,b=(n===1?2.2*p:5.3*u*u-2*p)+.34*_*f*f,w=g<.48||x>.97||u>.94?6619122:g<.96||u<.17||m>.32&&m<.39?1188940:g<1.12||m>.79?16772251:n===1?15964704:16729942),t.push(M*u,(_+.035)*f,b+(v+.035)*d),a.setHex(w).multiplyScalar(.89+.22*d+.19*x),i.push(a.r,a.g,a.b),l>0){let y=(l-1)*o+c,S=(l-1)*o+(c+1)%o;s.push(y,S,S+o,y,S+o,y+o)}}return e.setAttribute("position",new Xe(t,3)),e.setAttribute("color",new Xe(i,3)),e.setIndex(s),Bp[n]=e,e}var Ka=new Pn(0,1,0),kp=new Pn(1,0,0),Gp=new Pn(-1,0,0),Ya=new Pn(0,0,1),Za=new Pn,sf=new Pn,rf=new Pn,i3=new of;function Mc(n,e,t,i=!1){return Za.copy(e).normalize(),i?(sf.crossVectors(t,Za).normalize(),rf.crossVectors(Za,sf)):(rf.crossVectors(Za,t).normalize(),sf.crossVectors(rf,Za)),n.setFromRotationMatrix(i3.makeBasis(Za,sf,rf))}function s3(n,e){let t=["Head","Chest","Tip"].map((l,c)=>{let u=new ln(n3(c),t3,[2,8,9][c]);return u.instanceMatrix.setUsage(Zn),u.frustumCulled=!1,u.visible=!1,n[l].add(u),{batch:u,mount:e[l]}}),i=new Pn,s=new Pn,r=new Pn,o=new Wr,a=new of;return(l,c,u)=>{for(let h=0;h<3;h++){let{batch:f,mount:d}=t[h],p=ki(l,h,h+1);if(f.visible=p>.005,!!f.visible){for(let x=0;x<f.count;x++){let m=x%2?1:-1,g=Math.sin(c*4.2+.4*x),_=1;if(h===0)i.set(60.2,68.8,6.1*m),s.set(-.055-.07*g,1+.26*u,m*(.96+.08*g)),Mc(o,s,Gp,!0);else if(h===1){let v=Math.floor(x*.5),b=.12+.35*v+.052*g+.11*u;_=1-.045*v,i.set(20-1.8*v,52.2+2*v,10.7*m),s.set(.047,Math.sin(b),m*Math.cos(b)),Mc(o,s,Ka)}else{let v=x-4,b=v*(.265+.013*g+.016*u);i.set(-106+.6*Math.abs(v),36,v*.11),_=1-.05*Math.abs(v),s.set(-.39-.067*g,Math.cos(b),Math.sin(b)),Mc(o,s,Gp,!0)}i.sub(d.position).applyQuaternion(d.inverse),o.premultiply(d.inverse),r.set(_*(1+.13*u),1,1).multiplyScalar(p),f.setMatrixAt(x,a.compose(i,o,r))}f.instanceMatrix.needsUpdate=!0}}}}function r3(n){let e={},t={},i=[];return n.updateMatrixWorld(!0),n.traverse(s=>{if(s.isMesh&&(s.castShadow=!0,s.receiveShadow=!0,s.frustumCulled=!1),!s.isBone)return;let r=s.getWorldQuaternion(new Wr),o=s.getWorldPosition(new Pn);e[s.name]=s,t[s.name]={position:o,rotation:r,inverse:r.clone().invert()},i.push({part:s,p:s.position.clone(),q:s.quaternion.clone(),s:s.scale.clone()})}),{bones:e,bind:t,animated:i}}function o3(n,e,t){let i=new rc(n),s={};for(let a of e){let l=a.name.replace(/^(Reed12|Shell07|Hunter06)/i,"").toLowerCase();s[l]=i.clipAction(a)}let r,o;return(a,l)=>{for(let u of t)u.part.position.copy(u.p),u.part.quaternion.copy(u.q),u.part.scale.copy(u.s);let c=s[l]||l==="feed"&&s.bite||l==="bite"&&s.feed||s.idle;if(c){if(r!==c){let u=f=>f==="walk"||f==="run",h=r&&u(o)&&u(l)?r.time/r.getClip().duration:0;c.reset().setEffectiveWeight(1).play(),c.time=h*c.getClip().duration,r&&c.crossFadeFrom(r,l==="bite"?.075:.15,!1),r=c,o=l}c.timeScale=l==="run"?2.5:l==="walk"?1.88:1,i.update(a);for(let u of t)u.p.copy(u.part.position),u.q.copy(u.part.quaternion),u.s.copy(u.part.scale)}}}var zp=new Map,a3=new nr({vertexColors:!0,roughness:.72,side:pt});function l3(n){if(zp.has(n))return zp.get(n);let e=[],t=[],i=[],s=new Ne,r=n==="fluke",o=r?24:12,a=r?17:9,l=n==="hip"?3:2;for(let u of[-1,1])for(let h=0;h<l;h++){if(r&&h===1&&u<0)continue;let f=e.length/3;for(let d=0;d<=a;d++){let p=d/a,x=Math.sin(p*Math.PI);for(let m=0;m<o;m++){let g=N1*m/o,_=Math.cos(g),v=Math.sin(g),b,M,w,y;if(r){let S=Math.cos(16*_+2.2*p),L=(6.8*(1-p)+10.8*x**.73)*(1+.032*S),E=1.95*(1-p)+.77*x;h===0?(b=L*_-18*p*p,M=12*p*p+.86*x+v*E*(1+.2*S)+L*_*.29,w=.32+27*p+.88*_*x):(b=4+L*_*.91-14*p,M=22.5*p+.17*L*_,w=-v*E*(1+.17*S));let C=p+.11*_+.04*S;y=C>.92||_>.91?14334073:C>.75?2113091:C>.66?9093033:C>.27?3769990:2709844,s.setHex(y).multiplyScalar(.91+.12*v+.09*S)}else{let S=n==="hip",L=(S?20:14)-h*(S?1.4:3.6),E=(6.1*(1-p)+3.8*x)*(S?1:.91),C=v*(3.2*(1-p)+2.25*x);b=(S?7:3.7)-h*(S?9.3:8.4)-10*p*p+E*_,M=-h*(S?1.07:2.2)+6.5*x+3.6*p-6.3*p*p+C,w=3+L*p;let F=p-.12*_;y=F>.97?14400137:F>.8?12423772:F>.65||_<-.83?4340530:_>.84?10848352:7297858,s.setHex(y).multiplyScalar(.99+.16*v+.12*Math.cos(_*8))}if(e.push(b,M,u*w),t.push(s.r,s.g,s.b),d>0){let S=f+(d-1)*o+m,L=f+(d-1)*o+(m+1)%o;u>0?i.push(S,L,S+o,L,L+o,S+o):i.push(S,S+o,L,L,S+o,L+o)}}}}let c=new ht;return c.setAttribute("position",new Xe(e,3)),c.setAttribute("color",new Xe(t,3)),c.setIndex(i),c.computeVertexNormals(),zp.set(n,c),c}function Hp(n,e,t,i,s,r){let o=new lt(l3(t),a3);return o.name=t,o.position.set(i,s,r).sub(e.position).applyQuaternion(e.inverse),o.quaternion.copy(e.inverse),o.visible=!1,o.castShadow=o.receiveShadow=!0,n.add(o),o}function bc(n,e,t,i){return n<=1?e*n:n<=2?e+(t-e)*(n-1):t+(i-t)*(n-2)}function c3(n,e,t){let i=s3(e,t),s=Hp(e.Pelvis,t.Pelvis,"hip",-23,57,0),r=Hp(e.Tail1,t.Tail1,"tail",-44,50,0),o=Hp(e.Tip,t.Tip,"fluke",-96,33,0),a=["L","R"].map((M,w)=>{let y=w?-1:1,S=new Pn(-32,-2.3,y*47),L=S.clone().normalize().add(new Pn(-68,46.1,y*20).normalize()),E=Mc(new Wr,L,S).invert();return{sign:y,from:E,sail:e["Sail"+M],gill:e["Gill"+M],horn:e["Ram"+M],shield:e["Shield"+M],fan:e["Fan"+M]}}),l=["Fl","Fr","Hl","Hr"].map((M,w)=>{let y=["Upper","Lower","Hock","Foot"].map(E=>e[M+E]),S=y.map((E,C)=>C===3?new Pn(10,-1,0).normalize():t[y[C+1].name].position.clone().sub(t[E.name].position).normalize()),L=[];for(let E=y[0].parent;E?.isBone;E=E.parent)L.unshift(E);return{chain:y,axes:S,torso:L,sign:w%2===0?1:-1,front:w<2,web:e["Web"+M]}}),c=[e.PlateHip,e.PlateBack,e.PlateChest],u=[e.Tail1,e.Tail2,e.Tail3,e.Tip],h=new Pn,f=new Pn,d=new Wr,p=new Wr,x=new Wr,m=new Wr,g=new Wr,_=new Pn;function v(M,w,y){_.copy(w).applyQuaternion(t[M.name].inverse),M.quaternion.multiply(x.setFromAxisAngle(_,y))}function b(M,w,y,S,L,E){let{chain:C,axes:F,front:D,sign:A}=M;d.copy(t[C[0].parent.name].rotation);let z=L+(A>0?0:Math.PI)+(D?0:Math.PI+.4),O=Math.cos(z),U=Math.sin(z),X=1-ki(E,.26,.52),P=ki(E,.53,.8);function I(V,ae,ee,k,Q=0){h.set(ae,ee,k*A).normalize();let Y=C[V];p.setFromUnitVectors(F[V],h).multiply(t[Y.name].rotation),Q&&p.premultiply(g.setFromAxisAngle(h,Q*A)),x.copy(d).invert().multiply(p),Y.quaternion.slerp(x,w),d.copy(p)}S?D?(I(0,-.24+.32*X+.43*P,-.69,.47),I(1,.91,-.23-.26*P,.16),I(2,-.52+.54*P+.39*X,-.81,.08),I(3,.85,-.51+.36*P,.14)):(I(0,.71-.96*X,-.74,.58),I(1,-.96,-.17-.18*X,.11),I(2,.51-.94*X,-.85,.11),I(3,.42-.86*X,-.71,.18)):y?D?(I(0,-.64,-.64,.44),I(1,.96,-.17,-.2),I(2,-.68,-.73,.04),I(3,.62,-.79,.04)):(I(0,-.17,-.87,.47),I(1,-.98,-.1,-.15),I(2,-.89,-.46,-.04),I(3,-.55,-.83,.04)):D?(I(0,-.32+.34*O,-.63-.05*U,.69+.24*U),I(1,.75+.36*O,-.29-.19*U,.36-.22*O+.44*U),I(2,-.28+.67*O,-.7-.2*U+.14*O,.43+.35*U),I(3,.59+.4*O,-.52-.18*U,.5+.35*U,.17-.38*U)):(I(0,.16+.34*O,-.5+.08*U,.83+.11*U),I(1,-.88+.33*O,-.2-.11*U,.17+.255*U),I(2,-.53+.58*O,-.52-.08*U,.42+.19*U),I(3,-.86+.54*O,-.7-.08*U,.62+.32*U,.17-.38*U))}return(M,w,y,S)=>{let{legs:L,fins:E,wings:C,armor:F,star:D}=M,{swim:A,glide:z,sing:O}=w,U=w.jump*(1-ki(S,.78,1)),X=Math.max(A,z,U),P=z>A&&z>=U,I=U>=A&&U>=z&&U>.005,V=y*7.1,ae=Math.sin(y*3.7),ee=Math.sin(y*4.4),k=Math.sin(y*14.26+.85*ee),Q=1+bc(L,.183,.319,.43),Y=bc(F,.65,.89,1.08),J=bc(E,.711,.959,1.14);s.visible=r.visible=Y>.005,s.scale.set(.68+.32*Y,Y,Y),r.scale.set(.66+.34*Y,Y,Y),o.visible=J>.005,o.scale.set(.41+.59*J,J,J*(1+.075*A*Math.sin(V)));let ne=.048*ae+.12*A*Math.cos(V);o.quaternion.copy(t.Tip.inverse).multiply(x.setFromAxisAngle(Gp,ne));let Se=ki(S,.07,.36)*(1-ki(S,.56,.92));for(let Ee of a){let re=Ee.sign,xe=.018+J;Ee.gill.scale.setScalar(xe+A*(.98-.78*xe)),v(Ee.gill,kp,re*(.04*ae+.11*A+.08*O)),Ee.horn.scale.setScalar(.012+Y),Ee.shield.scale.setScalar(.014+Y),Ee.fan.scale.setScalar((1+.077*E)*(1-.17*z)),v(Ee.fan,Ka,re*(.29*O+.055*O*k-.18*z)),v(Ee.fan,Ya,.13*O+.035*ae);let oe=.016+bc(C,.607,.883,1.102),pe=Math.max(z,A*.88,U*Se*.83),Z=oe+A*.17*(1-oe);if(Z+=(1.78+.115*C-Z)*z,Ee.sail.scale.setScalar(Z*(1+.1*U*Se)),v(Ee.sail,kp,re*oe*(.045+.057*ae)*(1-pe)),pe>.001){let ce=.23+.084*Math.sin(y*3.2+.37*re)+.16*U;h.set(-.4-.31*A,ce,re),f.set(1,.1+.035*ae,0),Mc(x,h,f).multiply(Ee.from);let se=t[Ee.sail.name];m.copy(se.inverse).multiply(x).multiply(se.rotation),x.identity().slerp(m,pe),Ee.sail.quaternion.multiply(x)}}for(let Ee of c)Ee.scale.set(1+.035*F,1+.35*F,1+.24*F);for(let Ee of l){let[re,,,xe]=Ee.chain,oe=1+(Q-1)*.34;re.scale.setScalar(oe),p.identity();for(let pe of Ee.torso)p.multiply(pe.quaternion);_.copy(Ya).applyQuaternion(x.copy(p).invert()),re.position.addScaledVector(_,Ee.sign*(Ee.front?4:17)*(Q-1));for(let pe=0;pe<3;pe++){p.multiply(Ee.chain[pe].quaternion),_.copy(Ka).applyQuaternion(x.copy(p).invert());let Z=Ee.chain[pe+1].position;Z.addScaledVector(_,Z.dot(_)*(Q/oe-1))}xe.scale.set(1+.067*E+.22*A,1+.021*L+.12*A,1),Ee.web.scale.setScalar(.014+J+A*(1-.83*J)),X>.005&&b(Ee,X,P,I,V,S)}e.Tip.scale.set(1+.11*J+.16*A,1+.043*E+.048*D,1+.19*J);for(let Ee=0;Ee<u.length;Ee++){let re=V-.76*(Ee+1);v(u[Ee],Ka,(.12+.052*Ee)*A*Math.sin(re)+.05*z*Math.sin(y*3-.63*Ee)),v(u[Ee],Ya,(Ee===0?-.14:-.023)*X+.02*ae*X)}v(e.Tip,kp,.14*A*E*Math.cos(V-2.4)),v(e.Pelvis,Ka,.079*A*Math.sin(V)),v(e.Spine,Ka,-.104*A*Math.sin(V)),v(e.Neck,Ya,O*(.22+.045*ee)-.14*X),v(e.Head,Ya,O*(.13+.019*k)+.063*X),v(e.Jaw,Ya,O*(-.24-.113*k)-.025*A),i(D,y,O)}}function u3(n,e,t){let i=n==="hunter",s=n==="shell",r=i?12.9:s?10.1:14.35,o=i?4.6:s?4.8:5.35,a=i?3.4:3.15;return Object.values(e).filter(l=>/Foot$|_toes$/.test(l.name)).map(l=>{let c=[[-3.5,.14,0],[2,0,0],[r,.08,0],[r-2.55,.11,o],[r-2.55,.11,-o],[r*.54,.02,o*.92],[r*.54,.02,-o*.92]];return{bone:l,points:c.map(([u,h,f])=>new Pn(u,h-a,f).applyQuaternion(t[l.name].inverse))}})}function fr(n="reed"){let e=D1.get(n);if(!e)throw new Error("Call loadAnimals() before creating a "+n);let t=$h(e.scene),{bones:i,bind:s,animated:r}=r3(t),o=o3(t,e.animations,r),a=n==="reed"?c3(t,i,s):null,l=new Nt,c=new Nt;l.add(c),c.add(t);let u=2.5/{reed:197.83,hunter:222,shell:156}[n];c.rotation.y=-Math.PI/2,c.scale.setScalar(u);let h=u3(n,i,s),f=new of,d=new of,p={legs:0,fins:0,wings:0,armor:0,star:0},x={swim:0,glide:0,sing:0,jump:0},m=0,g="",_=0;function v(b,M="idle",w={},y){let S=P1(Number.isFinite(b)?b:0,0,.12);m+=S;let L=Number.isFinite(y)?y:m,E=!g;_=M===g?_+S:0,g=M;let C=E?1:-Math.expm1(-S*4.2),F=E?1:-Math.expm1(-S*15);for(let A in p){let z=P1(Number(w?.[A])||0,0,3);p[A]+=(z-p[A])*C}for(let A in x)x[A]+=(+(M===A)-x[A])*F;o(S,M),a&&a(p,x,L,M==="jump"?_:1),t.position.y=0,c.updateMatrixWorld(!0),d.copy(t.matrixWorld).invert();let D=1/0;for(let{bone:A,points:z}of h){f.multiplyMatrices(d,A.matrixWorld);let O=f.elements;for(let U of z)D=Math.min(D,O[1]*U.x+O[5]*U.y+O[9]*U.z+O[13])}if(Number.isFinite(D)){let A=Math.max(x.swim,x.glide,x.jump*(1-ki(_,.77,1))),z=Math.max(0,D+1.1)*ki(D,.1,4),O=.36-D+(M==="run"?z:0),U=a?43*bc(p.legs,.183,.319,.43):0;t.position.y=Math.max(O,hr.lerp(O,U,A))}}return{root:l,update:v}}var Xr=Math.PI,cn=Xr*2,{sin:Rt,cos:Xt,abs:Fs,hypot:af,floor:qr,min:Tc,max:Po,sqrt:h3,atan2:Xp}=Math,Qa=n=>Po(0,Tc(1,n)),wc=(n,e,t)=>n+(e-n)*t;function zn(n,e,t){let i=Qa((t-n)/(e-n));return i*i*(3-2*i)}var Sc=(n,e,t)=>Math.exp(-(n*n+e*e)/(t*t));function Us(n,e){let t=Math.imul(n,461845907)^Math.imul(e,2246822507);return t=Math.imul(t^t>>>16,2146121005),((t^t>>>15)>>>0)/4294967296}function Ec(n,e){let t=qr(n),i=qr(e),s=zn(0,1,n-t),r=zn(0,1,e-i);return wc(wc(Us(t,i),Us(t+1,i),s),wc(Us(t,i+1),Us(t+1,i+1),s),r)}function Io(n,e){let t=Fs(n+1.14*Rt(e*.21)+.33*Xt(e*.62)),i=Fs(e-1.12*Rt(n*.28)+.52*Xt(n*.48)),s=Fs(e+.66*(Fs(n)-24))+Po(0,23-Fs(n));return Tc(i,t,s,Fs(af(n,e)-13.7)*1.45)}function f3(n,e,t){if(t<=9)return-3*(1-zn(1,9,t));let i=Ec(.073*n,.073*e)-.46,s=Ec(.24*n,.24*e)-.5,r=1.48+.93*Rt(n*.114+.48*Xt(e*.19))*Rt(e*.168)+.82*Xt(.22*e+.108*n)+1.82*i+.44*s,o=zn(.25,5,Io(n,e)),a=9.8*Sc(Fs(n)-55,e+19,13.6)+5.2*Sc(n+13,e+57,16)+4.6*Sc(n-28,e-52,12),l=Sc(n-33,e-3,10),c=Sc(n+34,e-1,9),u=.49+.24*i+.12*s+zn(12,26,t)*(Po(.04,r)*(.57+.49*o)*(1-.81*l)+a+1.48*c),h=70.3+1.36*(1+Rt(Xp(e,n)*9+i*2));return u*zn(9,11,t)-(u+3.3)*zn(h,h+5,t)}var ss=152,dr=cn/ss,rs=[0,2,4,6,7,8,8.6,9,9.45,10,10.5];for(let n=11;n<=83;n++)rs.push(n);var Wp=rs.map(n=>Float32Array.from({length:ss},(e,t)=>f3(n*Xt(t*dr),n*Rt(t*dr),n))),U1=1/Rt(dr);function Kt(n,e){let t=(Xp(e,n)+cn)%cn,i=Tc(ss-1,qr(t/dr)),s=(i+1)%ss,r=Po(0,(n*Rt((i+1)*dr)-e*Xt((i+1)*dr))*U1),o=Po(0,(e*Xt(i*dr)-n*Rt(i*dr))*U1),a=r+o;if(a>=83)return-3.3;let l;if(a>=11)l=qr(a);else for(l=0;a>=rs[l+1];)++l;let c=Wp[l],u=Wp[l+1],h=(a-rs[l])/(rs[l+1]-rs[l]);if(l&&o<=rs[l]*(1-h)){let d=o/rs[l];return c[i]*(1-h-d)+c[s]*d+u[i]*h}let f=r/rs[l+1];return u[i]*f+u[s]*(h-f)+c[s]*(1-h)}var ct=(n,e,t)=>new j(n,e,t),Vp=ct(0,1,0);var rn=(n,e,t=0)=>ct(n*Xt(e),t,n*Rt(e)),fi=(n,e,t=0)=>ct(n,Kt(n,e)+t,e),Et=(n,e)=>n.clone().add(e),Ac=n=>new Ne(n),Qn=(n,e,t)=>Ac(n).lerp(Ac(e),Qa(t)),di=class{p=[];c=[];face(e,t,i,s,r=s,o=s){this.p.push(e.x,e.y,e.z,t.x,t.y,t.z,i.x,i.y,i.z);for(let a of[s,r,o]){let l=a.isColor?a:Ac(a);this.c.push(l.r,l.g,l.b)}}join(e,t){for(let i=0;i<e.length;i++){let s=(i+1)%e.length,[r,o]=e[i],[a,l]=e[s],[c,u]=t[s],[h,f]=t[i];this.face(r,h,a,o,f,l),this.face(h,c,a,f,u,l)}}rod(e,t,i,s,r,o=r,a=7){let l=t.clone().sub(e).normalize(),c=ct(0,0,0).crossVectors(Fs(l.y)>.91?ct(0,0,1):Vp,l).normalize(),u=c.clone().cross(l),h=(x,m,g)=>Array.from({length:a},(_,v)=>{let b=v*cn/a;return[Et(x,c.clone().multiplyScalar(m*Xt(b))).addScaledVector(u,m*Rt(b)),Ac(g).multiplyScalar(.9+.1*Xt(v*7))]}),f=e.distanceTo(t),d=h(e.clone().addScaledVector(l,-Tc(.13*f,.31*i)),i,r),p=h(t.clone().addScaledVector(l,Tc(.13*f,.31*s)),s,o);this.join(d,p)}tuft(e,t,i,s,r,o,a=7,l=0){let c;for(let u=0;u<=3;u++){let h=[];for(let f=0;f<a;f++){let d=f*cn/a+.29*u+l,p=!u||u===3?0:.85+.15*Rt(4*d+l),x=Et(e,ct(t*p*Xt(d),i*((u-1.5)*.61+.22*p*Rt(3*d)),s*p*Rt(d))),m=Qn(r,o,u/3+.13*Rt(19*d));h.push([x,m])}if(u===2)this.join(c,h);else if(u)for(let f=0;f<a;f++){let d=(f+1)%a;u===1?this.face(c[f][0],h[d][0],h[f][0],c[f][1],h[d][1],h[f][1]):this.face(c[f][0],h[f][0],c[d][0],c[f][1],h[f][1],c[d][1])}c=h}}blade(e,t,i,s,r,o,a=3){let l=t.clone().cross(Vp).normalize(),c=e,u=e;for(let h=1;h<=a;h++){let f=h/a,d=Rt(f*Xr),p=e.clone().addScaledVector(t,f).addScaledVector(Vp,s*d),x=p.clone().addScaledVector(l,-i*d),m=p.clone().addScaledVector(l,i*d),g=Qn(r,o,(h-1)/a),_=Qn(r,o,f);h>1&&this.face(c,x,u,g,_,g),h<a&&this.face(x,m,u,_,_,g),c=x,u=m}}geometry(){let e=new ht;return e.setAttribute("position",new Xe(this.p,3)),e.setAttribute("color",new Xe(this.c,3)),e.computeVertexNormals(),e}};function d3(){let n=[],e=[],t=[];for(let s=0;s<rs.length;s++)for(let r=0;r<ss;r++){let o=rs[s],a=r*dr,l=o*Xt(a),c=o*Rt(a),u=Wp[s][r];n.push(l,u,c);let h=Ec(l*.095,c*.095),f=Ec(l*.55,c*.55),d=.45*h+.3*f+.25*Us(r,s),p=Qn(13014112,16772017,d+.13),x=Qn(615794,8510149,zn(4,9,o)),m=Qn(3305540,10861638,d);m.lerp(Qn(8542521,15048773,d),zn(19,49,l)*.89),m.lerp(Qn(1589072,3967079,d),zn(17,39,-l)*.92),m.lerp(Qn(1791054,7186506,d),zn(16,38,-c)*.88),m.lerp(Qn(5675073,14333257,d),zn(20,43,c)*.76),m.lerp(Qn(7626833,12629376,d),zn(5.2,10,u)*.74);let g=1-zn(.63,2.41,Io(l,c)+.9*(f-.5));m.lerp(Qn(11236161,15386236,d),g*.87);let _=p.clone().lerp(m,zn(11.2,16.35,o+2*(h-.5)));if(_.lerp(p,zn(68,74,o+2*d)),_.lerp(x,1-zn(7,9.35,o)),_.multiplyScalar(.87+.19*f+.14*Us(73*r,s)),e.push(_.r,_.g,_.b),s){let v=(s-1)*ss+r,b=(s-1)*ss+(r+1)%ss;s>1&&t.push(v,b,v+ss),t.push(v+ss,b,b+ss)}}let i=new ht;return i.setAttribute("position",new Xe(n,3)),i.setAttribute("color",new Xe(e,3)),i.setIndex(t),i.computeVertexNormals(),i}function p3(n,e,t,i,s){let o=new Uint8Array(262144);for(let d=0;d<256;d++)for(let p=0;p<256;p++){let x=(p+d*256)*4;o[x]=Math.round(Qa((Kt((p+.5)*.625-80,(d+.5)*.625-80)+4)/20)*255),o[x+1]=Us(p,d)*255,o[x+2]=Us(p+34,d+93)*255,o[x+3]=255}let a=new er(o,256,256);a.wrapS=a.wrapT=Ji,a.minFilter=a.magFilter=an,a.needsUpdate=!0;let l={field:{value:a},clock:e,flood:t,night:i,skies:s},c=`
    uniform sampler2D field;
    uniform float clock, flood, night, skies;
    const vec3 sun = vec3(-.375,.327,-.867);
    float n(vec2 p){return texture2D(field,p/256.).g;}
    vec3 skyColor(vec3 d){
      vec3 high=mix(vec3(.13,.58,.85),vec3(.024,.177,.55),smoothstep(.17,.96,d.y));
      float beam=max(0.,dot(d,sun));
      vec3 dawn=mix(vec3(.75,.92,.91),vec3(1.,.64,.37),pow(beam,4.));
      vec3 color=mix(dawn,high,smoothstep(-.06,.56,d.y));
      color+=vec3(1.,.74,.41)*(.75*pow(beam,39.)+.31*pow(beam,9.));
      color=mix(color,vec3(.29,.45,.53)+vec3(.19,.16,.13)*(1.-d.y),max(skies,0.)*.81);
      return mix(color,vec3(.99,.55,.24),max(-skies,0.)*.38*(1.-abs(d.y)));
    }
  `,u=new lt(new zr(1,24,14),new kn({side:wn,depthWrite:!1,uniforms:l,vertexShader:`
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
        vec2 uv=d.xz*4./max(.11,d.y+.135)+vec2(.042*clock,-.012*clock)*(1.+abs(skies)*1.75);
        float f=n(uv)*.59+n(uv*2.38)*.25+n(uv*5.12)*.16;
        float puffs=smoothstep(.539,.69,f+.13*max(skies,0.))*smoothstep(-.05,.24,d.y);
        vec3 cream=mix(vec3(.68,.81,.89),vec3(1.,.97,.88),smoothstep(.56,.72,f));
        cream=mix(cream,vec3(.30,.46,.57)+.32*f,max(skies,0.));
        sky=mix(sky,cream,puffs*.83);
        sky+=vec3(1.,.84,.58)*smoothstep(.9983,.9991,sunDot)*2.5*(1.-max(skies,0.));
        gl_FragColor=vec4(sky,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));u.frustumCulled=!1,u.renderOrder=-1e3,n.add(u);let h=new Ui(520,520);h.rotateX(-Xr/2);let f=new lt(h,new kn({uniforms:l,transparent:!0,side:pt,vertexShader:`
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
      }`}));f.renderOrder=2,f.frustumCulled=!1,n.add(f)}function O1(n){let e=new Nt;e.name="Tidekin island",n.add(e);let t=1517719;function i(Z=0,ce=1){return t=Math.imul(t,1664525)+1013904223>>>0,wc(Z,ce,t/4294967296)}let s={value:0},r={value:0},o={value:0},a={value:0};p3(e,s,r,o,a);let l=new nn({vertexColors:!0,side:pt}),c=new Ft({vertexColors:!0,side:pt}),u=new di,h=new di,f=new di,d=new di,p=new di;function x(Z,ce=l){let se=Z instanceof di?Z.geometry():Z,H=new lt(se,ce);return H.receiveShadow=!0,e.add(H),H}let m=d3(),g=[],_=m.attributes.position;for(let Z=0;Z<_.count;Z++)g.push(_.getX(Z)*.155,_.getZ(Z)*.155);m.setAttribute("uv",new Xe(g,2));let v=new Uint8Array(16384*4);for(let Z=0;Z<16384;Z++){let ce=Z%128,se=qr(Z/128),H=193+qr(30*Us(ce,se)+31*Ec(.15*ce,.15*se));v.set([H,H,H,255],4*Z)}let b=new er(v,128,128);b.wrapS=b.wrapT=Ji,b.generateMipmaps=!0,b.magFilter=an,b.minFilter=ui,b.needsUpdate=!0;let M=l.clone();M.map=b,x(m,M);function w(Z,ce,se=0,H=!1){if(!ce.length)return;let W=l.clone();se&&(W.customProgramCacheKey=()=>"breeze"+se,W.onBeforeCompile=ve=>{ve.uniforms.breeze=s,ve.vertexShader=`uniform float breeze;
`+ve.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vec3 root=instanceMatrix[3].xyz;
          float arc=sin(breeze*1.58+root.x*.44+root.z*.37)+.35*sin(breeze*3.06+root.z);
          transformed.x+=arc*max(0.,position.y)*WAVE;
          transformed.z+=arc*max(0.,position.y)*WAVE*.32;
        `.replaceAll("WAVE",se.toFixed(4)))});let te=new ln(Z.geometry(),W,ce.length),le=new vt;ce.forEach(([ve,Me,B,De],Ce)=>{le.rotation.y=B,le.scale.setScalar(Me),le.position.copy(ve),le.updateMatrix(),te.setMatrixAt(Ce,le.matrix),te.setColorAt(Ce,Ac(De))}),te.receiveShadow=!0,te.castShadow=H,e.add(te)}let y=[],S=[],L=[],E=[[0,17,5],[41,0,5],[-41,0,5],[0,-38,5],[0,38,6],[54,-19,5],[-54,-19,5],[-14,-16,3],[15,-22,3],[0,10,4],[-34,-18,4],[34,18,4]];for(let[Z,ce]of[[0,13],[-4.2,15],[4.7,16],[-3.5,20.5],[4.2,20.6],[-8,18],[8.6,18.8],[-12,11],[12,10],[-15,4],[15,3],[-15,-4],[14,-5],[-15,-11],[12,-16],[0,-29],[4,32],[-1.2,26.5],[-10,21],[12,27]])E.push([Z,ce,1.66]);function C(Z,ce,se){return E.every(([H,W,te])=>(Z-H)**2+(ce-W)**2>(te+se)**2)&&y.every(([H,W,te])=>(Z-H)**2+(ce-W)**2>(te+se+.8)**2)}function F(Z,ce,se,H=.36){function W(te,le,ve){let Me=Z+Xt(te)*le,B=ce+Rt(te)*le*.89;S.push(Me,Kt(Me,B)+.04,B),L.push(.018,.034,.021,ve)}for(let te=0;te<8;te++)W(0,0,H),W(te*Xr/4,se,0),W((te+1)*Xr/4,se,0)}function D(Z,ce,se){y.push([Z,ce,se]),F(Z,ce,se*1.87,.54)}function A(Z,ce){for(let se=0;se<3;se++){let H=!1;for(let[W,te,le]of y){let ve=Z-W,Me=ce-te,B=le+.36,De=ve*ve+Me*Me;if(De>=B*B)continue;let Ce=(B+.005)/(h3(De)||1);Z=W+(De?ve*Ce:B+.005),ce=te+Me*Ce,H=!0}if(!H)break}return[Z,ce]}function z(Z,ce,se,H,W,te,le,ve=1){let B=i(0,cn),De;for(let Ce=0;Ce<5;Ce++){let Fe=[],ye=[0,.38,.74,.95,1][Ce];for(let He=0;He<7;He++){let ue=B+He*cn/7,Oe=[1.3,.96,.77,.48,.018][Ce]*se*(1+ve*.16*Xt(He*3+B)),N=Et(ce,rn(Oe,ue,H*ye+ve*H*.026*Xt(He*7.97)*ye));N.addScaledVector(le,ye*ye),Fe.push([N,Qn(W,te,ye*.97+.11*Rt(He*4+B))])}De&&Z.join(De,Fe),De=Fe}}for(let Z=0;Z<66;Z++){let ce=Z*2.39996,se=i(95,151),H=Qa((se-95)/60),W=Qn(7382696,11783893,H),te=Qn(5279378,11321034,H);z(p,rn(se,ce,-8),i(6,18),i(15,38)+10*Rt(9*ce),W,te,rn(3,ce))}x(p,new Ft({vertexColors:!0,side:pt,fog:!1}));for(let Z=0;Z<20;Z++){let ce=Z*2.39996,se=i(7,18),H=43+se*Xt(ce),W=se*Rt(ce),te=i(1.25,3.01);if(!C(H,W,te*1.23)||Io(H,W)<2.2||af(H-45,Fs(W)-5.8)<te*1.23+2.75)continue;let le=fi(H,W,-1.95),ve=i(5,14);D(H,W,te*1.23),z(u,le,te,ve,8404528,16758612,rn(1.2,ce));let Me=Et(le,rn(1.2,ce,ve-.5));z(u,Me,te*.37,i(1,3),16175964,16772546,rn(.38,ce))}function O(Z,ce,se,H,W){let te=W?0:H,le=W?H:0,ve=fi(Z-te,ce-le,-1.2),Me=fi(Z+te,ce+le,-1.2),B=Po(ve.y,Me.y)+se;D(ve.x,ve.z,1.72),D(Me.x,Me.z,1.72);let De=Fe=>ct(Z-te*Xt(Fe),wc(Fe<Xr/2?ve.y:Me.y,B,Rt(Fe)),ce-le*Xt(Fe)+.52*Rt(Fe)),Ce;for(let Fe=0;Fe<=26;Fe++){let ye=Xr*Fe/26,He=De(ye),ue=De(ye+.004).sub(De(ye-.004)).normalize(),Oe=ct(0,0,0).crossVectors(ue,W?ct(1,0,0):ct(0,0,1)).normalize(),N=Oe.clone().cross(ue),T=[];for(let $=0;$<10;$++){let Te=$*cn/10+.31*ye,we=(1.6-.99*Rt(ye))*(1+.085*Rt(Te*4+.73*Fe)+.047*Xt(Fe*3.2)),Pe=He.clone().addScaledVector(Oe,we*Xt(Te)).addScaledVector(N,we*Rt(Te));T.push([Pe,Qn(W?8927528:4141860,W?16368497:9925699,.28+.31*Rt(ye)+.18*Xt(4*Te)+.11*Rt(3.1*Fe))])}if(Ce&&h.join(Ce,T),Ce=T,Fe>=6&&Fe<=20&&Fe%2===0){h.tuft(He,1.3,.62,1.35,2514234,W?12375888:9167227,6);let $=He.clone().add(ct(.15,-i(.71,2.58),0));h.rod(He,$,.062,.032,4487484,10672219,4),d.tuft($,.12,.25,.12,16089916,16772225,5)}}}O(45,0,10.3,5.8,!0),O(0,-46,10.4,5.7,!1);function U(Z,ce,se,H){if(!C(Z,ce,se*1.32))return;D(Z,ce,se*1.25);let W=fi(Z,ce,-.66),te=W;for(let le=1;le<=5;le++){let ve=Et(W,rn(se*.52,le*1.08,1.68*le*se));h.rod(te,ve,(1.28-le*.146)*se,(1.19-le*.146)*se,3746110,H?5589073:8537909,8),te=ve}for(let le=0;le<6;le++){let ve=le*2.39996+Z,Me=Et(W,rn(se*1.97,ve));Me.y=Kt(Me.x,Me.z)-.24,h.rod(Et(W,ct(0,2.41*se,0)),Me,.52*se,.11*se,6372909,4932391,5);let B=Et(W,rn(2.06*se,ve,se*(5.69+le*.4))),De=Et(W,rn(3.17*se,ve+.19,se*(7.11+.48*le)));h.rod(Et(W,ct(0,(4.3+le*.5)*se,0)),B,.59*se,.32*se,4400694,6703417,5),h.rod(B,De,.35*se,.09*se,6703417,9524533,5);let Ce=H?1255769:7611982,Fe=H?le%2?3648941:6065327:le%2?16744310:16757372;h.tuft(De,3.06*se,1.97*se,3.06*se,Ce,Fe,8,ve),h.tuft(Et(De,rn(se*1.5,ve,1.37*se)),2.22*se,1.34*se,2.05*se,Ce,Fe,6,ve);let ye=Et(De,ct(.14,-i(1.45,3.4)*se,.14));h.rod(De,ye,.053,.022,1461323,7974253,4),d.tuft(ye,.15,.35,.15,H?511743:16740180,H?12910580:16772502,5)}}for(let[Z,ce,se]of[[-34,8,1.52],[-39,-9,1.1],[-50,1,1.95],[-44,12,1.36],[-27,-5,1.24]])U(Z,ce,se,!0);for(let[Z,ce,se]of[[-9,-29,1.14],[9,-34,1.33],[13,-45,1.64],[-12,-43,1.49],[-5,-55,1.64]])U(Z,ce,se,!1);for(let Z of[-1,1])for(let ce=0;ce<7;ce++){let se=cn*ce/7,H=Z*(54+Xt(se)*6.6),W=-19+Rt(se)*6.6;if(!C(H,W,1)||H*Z<52)continue;let te=fi(H,W,-1.2),le=i(3.41,5.07);D(H,W,.81),z(u,te,1,le,5002583,12824976,rn(.05,se)),d.tuft(Et(te,ct(0,le+.13,0)),.26,.61,.26,Z>0?16292642:1694437,16777147,5)}for(let Z=0;Z<8;Z++){let ce=cn*Z/8+.16,se=Xt(ce)*11.26,H=38+Rt(ce)*9.7;if(!C(se,H,2.02)||Fs(se)<3)continue;let W=fi(se,H,-.32);D(se,H,2.48),h.rod(Et(W,ct(0,-1.86,0)),Et(W,ct(0,.31,0)),1.87,1.96,4404005,7294519,12);let te=Xp(38-H,-se);h.rod(W,Et(W,ct(0,3.36,0)),1.85,1.75,8407085,14788185,12);for(let Me=0;Me<9;Me++){let B=Et(W,rn(1.83,te+Xr/9+Me*cn/9,-.47));h.rod(B,Et(B,ct(0,3.93,0)),.1,.086,4927514,7950902,5)}for(let Me=0;Me<3;Me++){let B=2.72-.81*Me,De=2.85+Me*.67,Ce=Me===1?Z%2?954760:12208947:11428400;h.rod(Et(W,ct(0,De,0)),Et(W,ct(0,De+.92,0)),B,Po(.11,B-1.18),Ce,16764519,14)}let le=Et(W,rn(1.81,te,1.37));h.rod(Et(le,ct(0,-1.31,0)),Et(le,ct(0,.77,0)),.62,.54,2170660,6895399,8),h.tuft(Et(le,ct(0,.72,0)),.69,.63,.69,4663082,6567213,8);let ve=Et(W,ct(0,4.93,0));h.rod(ve,Et(ve,ct(0,1.77,0)),.12,.067,5846817,9656375),d.face(Et(ve,ct(0,1.75,0)),Et(ve,ct(1.62,1.17,0)),Et(ve,ct(0,.81,0)),Z%2?16740670:3464647),d.tuft(Et(le,rn(.71,te,1)),.19,.35,.19,16745776,16772992,6)}function X(Z,ce,se,H){let W=fi(Z,ce,-.1),te=Et(W,ct(.15*se,1.77*se,.07*se));h.rod(W,te,.098*se,.053*se,1067569,11979073,5);for(let le=0;le<8;le++){let ve=cn*le/8;f.blade(W,rn(se*1.46,ve,.45*se),.29*se,.58*se,870713,8637257),f.blade(te,rn(se*1.22,ve,.25*se),.28*se,.31*se,H,16763847),f.blade(te,rn(se*.83,ve+.39,.59*se),.26*se,.12*se,16756277,H)}d.tuft(Et(te,ct(0,.31*se,0)),.31*se,.29*se,.31*se,16750388,16773240,6),F(Z,ce,se*1.31)}for(let[Z,ce,se,H]of[[0,-38,1.49,15880358],[-14,-16,.97,1231037],[15,-22,1.04,16156468]]){for(let W of[-1,1]){let te=Z+W*3.28,le=ce-.92;y.every(([ve,Me,B])=>af(te-ve,le-Me)>B+1.73)&&(D(te,le,.63*se),X(te,le,se,H))}for(let W=0;W<6;W++){let te=Z+(W%2?1:-1)*i(3.4,6),le=ce+i(-3.5,3.5),ve=se*i(.37,.56);y.every(([Me,B,De])=>af(te-Me,le-B)>De+ve+1)&&X(te,le,ve,H)}}let P=new di,I=new di,V=new di,ae=new di,ee=new di,k=[],Q=[],Y=[],J=[],ne=[],Se=ct(.52,2.54,.15),Ee=ct(.67,4.49,0);P.rod(ct(0,-.41,0),Se,.34,.23,5978152,10775861,6),P.rod(Se,Ee,.26,.18,8736811,11897160,6);for(let Z=0;Z<13;Z++){let ce=Z*2.39996;P.blade(Ee,rn(2.37-.056*Z,ce,.21*Z-1.43),.47,1.01,1199158,Z%3?10274886:5290596,5)}I.rod(ct(0,-.5,0),ct(0,4.7,0),.48,.29,5059114,9002298,7);for(let Z=0;Z<4;Z++){let ce=Z*2.39996;I.tuft(rn(Z===3?0:1.12,ce,3.7+Z*.69),1.93,1.85,1.92,1461318,Z%2?10080086:6798681,6,ce)}for(let Z=0;Z<7;Z++){let ce=Z*2.39996;V.blade(ct(0,-.025,0),rn(.64-.068*Z,ce,.23+.084*Z),.13,.14,2117680,Z%2?12311379:7386961,2)}for(let Z=0;Z<5;Z++){let ce=cn*Z/5;ae.blade(ct(0,.28,0),rn(.25,ce,.17),.12,.055,16753214,16774082,2)}ae.rod(ct(0,-.05,0),ct(0,.35,0),.041,.038,1001259,11786050,3),ee.tuft(ct(0,.17,0),.76,.63,.57,4932935,13088659,5);for(let[Z,ce,se]of[[-7.6,11,1.14],[8.1,12,.89],[-12,4,1],[12,3,1.21],[-8,-9.4,1.29],[7,-10.7,1.12]])C(Z,ce,.49)&&(D(Z,ce,.45*se),k.push([fi(Z,ce),se,i(0,cn),16777215]));for(let Z=0;Z<308;Z++){let ce=i(0,cn),se=i(19,69),H=se*Xt(ce),W=se*Rt(ce),te=i(.82,1.67);if(!C(H,W,1.28*te)||Io(H,W)<3.56||Us(qr(H/6),qr(W/6))<.19)continue;let le=se<29||H>22||W>33;D(H,W,(le?.53:.67)*te);let ve=H<-22?8965887:W<-23?16765865:H>29?16764799:15990748;if((le?k:Q).push([fi(H,W),te,i(0,cn),ve]),k.length+Q.length>=134)break}for(let Z=0;Z<337;Z++){let ce=i(0,cn),se=i(10,68),H=se*Xt(ce),W=se*Rt(ce);if(Io(H,W)<1.82||!C(H,W,.52))continue;let te=i(.45,1.49);for(let le=0;le<4;le++){let ve=H+i(-.91,.91),Me=W+i(-.88,.88),B=ve<-20?9168624:ve>20?16757580:16777215;Y.push([fi(ve,Me),i(.41,.84)*te,i(0,cn),B]),(le===1||le===2)&&J.push([fi(ve,Me),i(.74,1.65)*te,ce,le===1?16738648:16768375])}}for(let Z=0;Z<273;Z++){let ce=i(0,cn),se=Z%3?i(8.1,11.66):i(14,66),H=se*Xt(ce),W=se*Rt(ce);if(Io(H,W)<1.42||!C(H,W,.3))continue;let te=i(.11,.53);ne.push([fi(H,W),te,i(0,cn),Z%2?16773835:12762295]),F(H,W,te*.94)}for(let Z=0;Z<580;Z++){let ce=i(0,cn),se=Z<240?i(11.1,21):i(18,53),H=Xt(ce)*se,W=Rt(ce)*se;if(Io(H,W)<1.51||!C(H,W,.09))continue;let te=i(.27,.64);for(let le=0;le<3;le++){let ve=H+i(-.37,.37),Me=W+i(-.31,.31);Y.push([fi(ve,Me),te*i(.7,1.26),le*2.4+ce,le===1?16770688:11399065])}Z%3===1&&J.push([fi(H,W),te*1.73,ce,16759966])}w(P,k,.019,!0),w(I,Q,.009,!0),w(V,Y,.14),w(ae,J,.12),w(ee,ne),x(u).castShadow=!0,x(h).castShadow=!0,x(f),x(d,c);let re=new ht;re.setAttribute("position",new Xe(S,3)),re.setAttribute("color",new Xe(L,4)),x(re,new Ft({side:pt,vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));let xe=new di;for(let Z=0;Z<13;Z++){let ce=rn(i(16,49),i(0,cn),i(11,21));for(let se of[-1,1]){let H=Et(ce,ct(.62*se,.32,.09));xe.face(ce,H,Et(ce,ct(0,.02,.31)),4478036,16771788,12437170),xe.face(H,Et(ce,ct(1.23*se,.21,.13)),Et(H,ct(0,0,.17)),16774099)}}let oe=x(xe,c);function pe(Z,ce=0,se=0,H=0){a.value=H,o.value=Qa(se),s.value=Z,r.value=3*Qa(ce),oe.rotation.y=Z*.083,oe.position.y=Rt(Z*.83)*.67}return{group:e,ground:Kt,resolve:A,update:pe}}var{sin:et,cos:St,atan2:Rc,min:Os,max:Ti,sqrt:m3,hypot:Lc,PI:No,exp:Do,abs:g3}=Math,wi=2*No,qp=[[-315,-99],[128,156],[399,-94],[-405,80],[-139,-171],[382,110],[130,-180],[-415,-61],[-85,192]],B1=[[161,-72],[-219,135],[-26,-191]],Fo=n=>Os(1,Ti(0,n)),lf=n=>Fo(n)**2*(3-2*Fo(n)),Yp=(n,e)=>[e*St(n),e*et(n)],Cc=(n,e)=>Lc(n.x-e.x,n.y-e.y),uf=1.92;function Zp(n){let e=Lc(n.x/572,n.y/237);e>1&&(n.x/=e,n.y/=e)}function cf(n,e,t){return n+(e-n)*t}function x3(n){let e=n.createElement("canvas"),t=e.width=512,i=e.height=320,s=e.getContext("2d"),r=s.createImageData(t,i);for(let o=0;o<i;o++)for(let a=0;a<t;a++){let l=a*.056,c=o*.071,u=l+.63*et(1.52*c+.41*St(2*l))+.39*et(.63*l-.72*c),h=c+.93*St(.61*l+.54*et(c*2))+.41*St(1.53*l-.36*c),f=g3(et(u*1.63)+St(h*2.19)+.3*St(2*u+h)),d=Do(-f*9)+.18*Do(-f*2),p=4*(o*t+a);r.data[p]=78,r.data[p+1]=237,r.data[p+2]=231,r.data[p+3]=Os(255,18+d*146+17*et(.65*u-h))}return s.putImageData(r,0,0),e}var ri=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t,k1=n=>!!n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Lc(n.x/572,n.y/237)<=1.000001&&Number.isFinite(n.angle),z1=({x:n,y:e,angle:t,cool:i,warn:s,dash:r})=>({x:n,y:e,angle:t,cool:i,warn:s,dash:r});function Kp(n){if(!n||!Number.isInteger(n.stage)||!ri(n.stage,0,3)||!ri(n.time,0,Number.MAX_SAFE_INTEGER)||!Number.isInteger(n.seed)||!ri(n.seed,0,4294967295)||!k1(n.hero)||!ri(n.hero.vx,-228,228)||!ri(n.hero.vy,-228,228)||!Array.isArray(n.predators)||n.predators.length!==3)return!1;for(let t of n.predators)if(!k1(t)||!ri(t.cool,-n.time,5)||!ri(t.warn,0,.95)||!ri(t.dash,0,.74)||t.warn&&t.dash)return!1;if(![n.boosted,n.spent,n.shield,n.loss,n.adapted,n.blocked].every(t=>typeof t=="boolean")||!ri(n.mana,0,1)||!ri(n.hurt,0,4.8)||!ri(n.bloom,0,.74)||!ri(n.burst,0,.46)||!ri(n.seedFlash,0,1.92)||!ri(n.split,0,uf)||!Number.isInteger(n.mask)||!ri(n.mask,0,(1<<Os(3,n.stage+1))-1)||n.shield&&!(n.mask&1<<n.stage)||!Array.isArray(n.history)||n.history.length>3||new Set(n.history).size!==n.history.length)return!1;for(let t of n.history)if(!Number.isInteger(t)||t<0||t>2)return!1;return n.split>0==(n.history.length===3)&&(n.stage<3||n.history.length===0)}function H1(n,e){let t=n.getContext("2d"),i=x3(n.ownerDocument||document),s={x:-130,y:20,vx:0,vy:0,angle:0},r=[[235,-5],[-270,92],[67,-167]].map(([H,W])=>({x:H,y:W,homeX:H,homeY:W,angle:No,cool:2,warn:0,dash:0})),o=7362,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=Array.from({length:222},()=>{let H=wi*a(),W=m3(a());return[St(H)*W*617,et(H)*W*273,1+a()*2.5,wi*a()]}),c=[],u=[],h=qp.map(([H,W])=>({x:H,y:W})),f={x:0,y:0},d=0,p=0,x=0,m=0,g=0,_=0,v=0,b=1,M=0,w=!1,y=!1,S=!1,L=!1,E=!1,C=!1,F=[];function D(){return{time:d,stage:p,mask:x,hurt:m,split:g,burst:_,bloom:v,mana:b,seedFlash:M,seed:o,boosted:w,spent:y,shield:S,loss:L,adapted:E,blocked:C,hero:{...s},history:[...F],predators:r.map(z1)}}if(Kp(e)){({time:d,stage:p,mask:x,hurt:m,split:g,burst:_,bloom:v,mana:b,seedFlash:M,seed:o,boosted:w,spent:y,shield:S,loss:L,adapted:E,blocked:C}=e);let{x:H,y:W,vx:te,vy:le,angle:ve}=e.hero;Object.assign(s,{x:H,y:W,vx:te,vy:le,angle:ve}),F.push(...e.history),r.forEach((Me,B)=>Object.assign(Me,z1(e.predators[B])))}let A,z,O,U,X,P;function I(){A=n.width||1,z=n.height||1,P=z>A*1.12,U=A*.5,X=z*(P?.458:.466),O=P?Os(A*.94/548,z*.568/1236):Os(A*.965/1236,z*.6/554)}function V(H,W,te,le=1){for(let ve=0;ve<te;ve++){let Me=a()*wi,B=a()*114+28;c.push({x:H.x,y:H.y,vx:B*St(Me),vy:B*et(Me),r:(2+a()*3)*le,life:.66+a()*.53,color:W})}}function ae(){for(let H of r)Object.assign(H,{x:H.homeX,y:H.homeY,warn:0,dash:0,cool:2.36})}function ee(){for(let W=0;W<3;W++){let te=Os(2,p)*3+W,le=h[te],ve=.39*d+W*2.15;le.x=qp[te][0]+19*St(ve)+6*St(.8*d-W),le.y=qp[te][1]+19*et(ve)+6*et(.8*d-W)}let H=Os(p,2);f.x=B1[H][0]+9*St(.61*d+H),f.y=B1[H][1]+9*et(.61*d+H)}function k(H,W){d+=H,m=Ti(0,m-H),M=Ti(0,M-H),v=Ti(0,v-H);for(let He=c.length-1;He>=0;He--){let ue=c[He];ue.x+=ue.vx*H,ue.y+=ue.vy*H,ue.vx*=Do(-H*2.31),ue.vy*=Do(-H*2.31),(ue.life-=H)<=0&&c.splice(He,1)}if(p===3)return;if(g>0){g=Ti(0,g-H),g||(p++,F.length=0,b=1,S=!1,y=!1,u.length=0,m=0,E=!1,ae(),V(s,"#b5ffe8",22,1.2));return}ee();let te=W.x||0,le=-(W.y||0),ve=P?le:te,Me=P?-te:le,B=Lc(ve,Me);_=Ti(0,_-H),(b>.38||!W.held&&!_&&b>.08)&&(y=!1),w=!!(W.held||_)&&B>.04&&!y,b=Fo(b+H*(w?-.53:.19)),b||(y=!0);let De=(w?151:79)/Ti(1,B),Ce=ve*De+12*et(.011*s.y+.42*d)+5*et(.013*s.x+.67*d),Fe=Me*De+9*St(.009*s.x-.47*d);s.vx=cf(s.vx,Ce,1-Do(-7.75*H)),s.vy=cf(s.vy,Fe,1-Do(-7.75*H)),s.x+=s.vx*H,s.y+=s.vy*H,Zp(s);let ye=Rc(s.vy,s.vx)-s.angle;Lc(s.vx,s.vy)>7&&(s.angle+=Rc(et(ye),St(ye))*(1-Do(-H*10))),(!u.length||d-u[0].birth>.036)&&(u.unshift({x:s.x,y:s.y,birth:d}),u.length>25&&u.pop()),!(x&1<<p)&&Cc(s,f)<39&&(x|=1<<p,b=1,y=!1,S=!0,M=1.92,V(f,"#64caff",8));for(let He=0;He<3;He++){if(F.includes(He))continue;let ue=h[p*3+He];if(!(Cc(s,ue)>39)&&(F.push(He),v=.74,b=Os(1,b+.34),V(ue,"#ffdd77",7),F.length===3)){g=uf,w=!1,_=0,s.vx=0,s.vy=0;return}}for(let He=0;He<=p;He++){let ue=r[He];if(ue.cool-=H,ue.dash>0)ue.x+=St(ue.angle)*252*H,ue.y+=et(ue.angle)*252*H,ue.dash=Ti(0,ue.dash-H);else if(ue.warn>0)ue.warn=Ti(0,ue.warn-H),ue.warn||(ue.dash=.74,ue.cool=4.6);else{let Oe=Cc(s,ue),N=ue.cool<=0&&Oe<221&&m<=0,T=N?s.x:ue.homeX+104*St(d*.53+2.1*He),$=N?s.y:ue.homeY+90*et(d*.53+2.1*He);ue.angle=Rc($-ue.y,T-ue.x);let Te=N?44:34;ue.x+=St(ue.angle)*Te*H,ue.y+=et(ue.angle)*Te*H,N&&Oe<169&&(ue.warn=.95)}if(Zp(ue),m<=0&&Cc(ue,s)<38){C=S,L=!S&&!E&&F.length>0,L&&(F.pop(),E=!0);let Oe=Rc(s.y-ue.y,s.x-ue.x);ue.x-=72*St(Oe),ue.y-=72*et(Oe),Zp(ue),s.vx=228*St(Oe),s.vy=228*et(Oe),ue.cool=5,ue.warn=ue.dash=0,m=4.8,V(s,S?"#64d6ff":"#ff8c9b",19),S=!1,v=0}}}function Q(H){t.fillStyle=H,t.fill()}function Y(H,W=1){t.strokeStyle=H,t.lineWidth=W,t.stroke()}function J(H,W,te,le,ve=te,Me=0){t.beginPath(),t.ellipse(H,W,te,ve,Me,0,wi),Q(le)}function ne(H,W,te,le,ve=1,Me=te,B=0){t.beginPath(),t.ellipse(H,W,te,Me,B,0,wi),Y(le,ve)}function Se(H,W,te,le,ve){let Me=t.createRadialGradient(H,W,0,H,W,te);Me.addColorStop(0,le),ve&&Me.addColorStop(.39,ve),Me.addColorStop(1,"rgba(0,0,0,0)"),J(H,W,te,Me)}function Ee(H,W,te,le){J(H,W,te,le),ne(H,W,te,"#8ce8e662",Ti(.6,te*.061)),J(H-te*.37,W-te*.54,te*.26,"#f0ffffa8",te*.11,-.49),J(H+te*.45,W+te*.58,te*.1,"#c2fffb78")}function re(){let H=t.createRadialGradient(U*.88,X,.01,U,X,Ti(A,z)*.78);H.addColorStop(0,"#087877"),H.addColorStop(.38,"#044151"),H.addColorStop(.75,"#012338"),H.addColorStop(1,"#011421"),t.fillStyle=H,t.fillRect(0,0,A,z),t.save(),t.globalCompositeOperation="screen",t.globalAlpha=.24,t.drawImage(i,-A*(.19+.066*et(d*.087)),-z*(.19+.07*St(d*.093)),A*1.42,z*1.42),t.globalAlpha=.13,t.drawImage(i,-A*(.28+.05*et(d*.14)),-z*(.34+.13*et(d*.11)),A*1.9,z*1.9),t.globalAlpha=1,Se(A*.22,z*.18,A*.54,"#70f5dc31","#128a9e13"),t.restore()}function xe(){t.save(),t.scale(1,.423);let H=t.createRadialGradient(0,0,371,0,0,682);H.addColorStop(0,"#109d930a"),H.addColorStop(.59,"#0b918812"),H.addColorStop(.72,"#66edd32a"),H.addColorStop(.79,"#88fff536"),H.addColorStop(.81,"#113f593d"),H.addColorStop(1,"#00293100"),J(0,0,686,H);for(let W=0;W<5;W++){t.beginPath();for(let te=0;te<=156;te++){let le=wi*te/156,ve=591+7*W+(2+W)*et(7*le+d*.76)+4*St(9*le-d*.53+1.2*W);t.lineTo(ve*St(le),ve*et(le))}Y(W===1?"#90fbe875":"#94ffe524",W===1?2:1.5)}t.restore();for(let W=0;W<l.length;W++){let[te,le,ve,Me]=l[W],B=d*.37+Me,De=te+19*St(B)+8*et(B*1.83),Ce=le+12*et(B);W<24?(t.globalAlpha=.36,Ee(De,Ce,ve*3.36,"#5cd8e73a"),t.globalAlpha=1):(t.globalAlpha=.22+.16*St(B*2.7),J(De,Ce,ve,"#aeffef",ve*.38,Me+.12*et(B)))}t.globalAlpha=1;for(let W=0;W<27;W++){let te=W*2.39996+d*.004,le=653+47*et(8*W),ve=le*St(te),Me=le*.43*et(te);t.save(),t.translate(ve,Me),t.rotate(Rc(.43*St(te),-et(te))),t.globalAlpha=.36,Se(0,0,49,"#2cf1cc56");for(let B=0;B<6;B++){let De=B*8.5-22,Ce=3*et(.81*B+d+W);J(De,Ce,4.4,"#51d89a8e",7.1),ne(De,Ce,4.2,"#a9ffc963",1,7)}t.restore()}}function oe(H,W,te){let le=d*2.41+te,ve=et(le)*.5+.5,Me=W?"#a1ecff":"#ffe58d",B=W?"#177dff":"#f98716";t.save(),t.translate(H.x,H.y),t.globalCompositeOperation="screen",Se(0,0,54+ve*9,W?"#1986ffda":"#ffa625bd",W?"#307cff54":"#ffb72f60"),ne(0,0,22+ve*4,W?"#a6e7ff87":"#ffd87573",1.22),t.restore(),t.save(),t.translate(H.x,H.y),t.rotate(.36*d+te);let De=W?4:7;for(let Ce=0;Ce<De;Ce++){let Fe=wi*Ce/De,ye=11.1+2*et(1.7*le+Ce),[He,ue]=Yp(Fe,ye);J(He,ue,W?11:7.8,B,W?5.47:6.9,Fe),ne(He,ue,W?11:7.8,Me,1.37,W?5.47:6.9,Fe),J(He-1,ue-1,4.6,Me),J(He-2.1,ue-2,1.98,"#ffffff")}J(0,0,8,Me),J(-1,-1,5.46,"#fffde0");for(let Ce=0;Ce<7;Ce++){let[Fe,ye]=Yp(Ce*2.39996+le*.19,28+4*et(le+Ce));J(Fe,ye,1.31+.6*St(Ce+le),Me)}t.restore()}function pe(H,W){let te=d*1.74+W*2.13;t.save(),t.translate(H.x,H.y),t.rotate(H.angle);let le=H.warn?1-H.warn/.95:0,ve=H.dash?et(No*H.dash/.74):0;Se(0,0,47+le*9,"#b6205c92","#df546432"),t.scale(1-.24*le+.26*ve,1+.16*le-.14*ve);for(let B=0;B<12;B++){let De=wi*B/12+te*.16,Ce=35.5+4.2*et(te*2.8+3*B),Fe=Ce*St(De)-9,ye=Ce*et(De);t.beginPath(),t.moveTo(16*St(De-.22),16*et(De-.22)),t.quadraticCurveTo(28*St(De+.29),28*et(De+.29),Fe,ye),t.quadraticCurveTo(22*St(De+.29),22*et(De+.29),16*St(De+.31),16*et(De+.31)),Q(B%2?"#cc205e":"#ff558d"),Y("#ff98b3b3",1),J(Fe,ye,2.58,"#ffb4c6")}let Me=t.createRadialGradient(-6,-6,1,0,0,24);Me.addColorStop(0,"#f9559e"),Me.addColorStop(.56,"#94154f"),Me.addColorStop(1,"#ff73a2"),J(0,0,23,Me,20),ne(0,0,23,"#ffe1f1",1.46,20);for(let B=0;B<8;B++){let De=wi*B/8-te*.69;J(16*St(De),13*et(De),2.25,"#ffadc2c8")}J(4,0,11,"#55103f",9),ne(4,0,11,H.warn?"#ffefbc":"#ff5e8c",2.8,9),J(8,0,4,H.warn?"#ffffff":"#ff63a7",6),t.restore()}function Z(H,W,te=!1){let le=d+W;t.save(),t.scale(H,H);let ve=p===0?"#64ffcb":p===1?"#8bf6fc":"#79ffd2",Me=et(le*5.5),B=w?17:8,De=p?3:1;for(let ue=0;ue<De;ue++){let Oe=ue===0?0:ue===1?-1:1,N=Oe?48:82;t.beginPath();for(let T=0;T<=24;T++){let $=T/24,Te=-26-$*N,we=et(le*B-$*8.42+W)*(1+$*12)+Oe*(11+13*$),Pe=4.3*(1-$)+.61;t.lineTo(Te,we-Pe)}for(let T=24;T>=0;T--){let $=T/24;t.lineTo(-26-$*N,et(le*B-$*8.42+W)*(1+$*12)+Oe*(11+13*$)+4.3*(1-$)+.61)}t.closePath(),Q(Oe?"#43e3d78f":"#4ef2d6e0"),Y("#b8fff5be",1.24)}!te&&v>0&&ne(0,0,43+(1-v/.74)*54,"#fff2b660",1.89),!te&&S&&(ne(0,0,51+Me*2,"#71cdffc0",2.46,40),Se(0,0,79,"#025bfe40","#26a9ff34")),Se(0,0,72,m>3.8?"#ff4e8444":"#24fddb5c","#41dfb549");function Ce(ue,Oe=1){let N=1+.043*St(3*ue+2.92*le)+.059*et(2*ue-le*3.28)+.019*et(ue*7+d*4);return[Oe*N*(38*St(ue)+4),Oe*N*(27+3*St(ue))*et(ue)]}for(let ue=0;ue<28;ue++){let Oe=wi*ue/28,[N,T]=Ce(Oe),[$,Te]=Ce(Oe+.14*et(7*le+ue*.4),1.25+.065*Me);t.beginPath(),t.moveTo(N,T),t.quadraticCurveTo(cf(N,$,.5)+1.8*et(le*4),cf(T,Te,.5),$,Te),Y("#a7ffea9c",1.13),p>1&&ue%2===0&&J($,Te,1.68,ve)}let Fe=t.createRadialGradient(3,-7,1,4,0,42);Fe.addColorStop(0,"#48ddbe97"),Fe.addColorStop(.64,"#107584c7"),Fe.addColorStop(.92,"#7fffe2df"),Fe.addColorStop(1,"#ffffff");for(let ue=0;ue<2;ue++){t.beginPath();for(let Oe=0;Oe<=66;Oe++){let[N,T]=Ce(Oe*wi/66,ue?.87:1);t.lineTo(N,T)}t.closePath(),ue||Q(Fe),Y(m>3.85?"#ffc3be":ue?"#9cfffaa6":ve,ue?1.51:3)}for(let ue=0;ue<33;ue++){let Oe=ue*2.3999+le*.34,[N,T]=Ce(Oe,.51+.22*et(ue*1.92+d*.86));J(N,T,1.8+et(ue*4+d),ue%4?"#beffe1ae":"#fff5a8")}for(let ue=0;ue<5;ue++){let Oe=ue*wi/5+le*.58,[N,T]=Ce(Oe,.655),$=Oe+et(le*2+ue)*.42;J(N,T,6.1,"#104e62bf",3.38,$+No/2),ne(N,T,6.1,"#83dfeb",1,3.38,$+No/2);for(let Te=-1;Te<=1;Te++)J(N-2.83*Te*et($),T+2.83*Te*St($),1.12,"#65ffcb")}let ye=4+2.71*et(le*2),He=2.83*St(le*1.67);Ee(ye,He,13.07,"#132d5aea"),ne(ye,He,13.11,ve,1.7);for(let ue=0;ue<3;ue++){let Oe=wi*ue/3+le,[N,T]=Yp(Oe,6.16);J(ye+N,He+T,4.12,F.length>ue?"#ffe68a":"#7fafaeba"),J(ye+N-1.24,He+T-1.12,1.59,"#ffffffc7")}t.beginPath(),t.ellipse(2,0,33,23,.04,3.85,5.28),Y("#efffffc7",2.71),t.restore()}function ce(){t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="source-over",re(),t.save(),t.translate(U,X),P&&t.rotate(No/2),t.scale(O,O),t.lineCap=t.lineJoin="round",xe();for(let W of u){let te=Fo(1-(d-W.birth)/.89);J(W.x,W.y,(w?18:12)*te,w?"#74ffe02f":"#89fede14")}if(!g&&p<3){for(let W=0;W<3;W++)F.includes(W)||oe(h[p*3+W],!1,W);x&1<<p||oe(f,!0,4)}if(p<3){t.globalAlpha=g?Fo(g/uf):1;for(let W=0;W<=p;W++)pe(r[W],W);t.globalAlpha=1}for(let W of c)t.globalAlpha=Fo(W.life),J(W.x,W.y,W.r*Fo(W.life*2),W.color);t.globalAlpha=1,t.save(),t.translate(s.x,s.y),t.rotate(s.angle);let H=1+.074*p+.032*F.length+.12*v;if(g){let W=1-g/uf,te=lf((W-.19)/.69),le=et(W*No);Se(0,0,147*le+.05,"#edffdcce","#86ffe295"),t.save(),t.translate(0,18*te),t.rotate(te*.27),Z(H*(1+.14*le),0),t.restore(),t.save(),t.globalAlpha=lf(W/.34)*(1-lf((W-.72)/.28)),t.translate(14*te,-84*te),t.rotate(-te*.62),Z(Ti(.03,H*lf(W/.54)*.93),1.48,!0),t.restore(),ne(0,0,38+120*te,"#b8ffe36e",2.3)}else Z(H,0);t.restore(),t.restore()}ee();function se(H,W={}){I(),W.tap&&!y&&!g&&p<3&&(_=.46);let te=Os(.12,Ti(0,H));for(;te>1e-7;){let ye=Os(.016666666666666666,te);k(ye,W),te-=ye}ee(),ce();let le=1/0,ve=[0,0];if(p<3&&!g)for(let ye=0;ye<3;ye++){if(F.includes(ye))continue;let He=h[p*3+ye],ue=Cc(He,s);if(ue>=le)continue;le=ue;let Oe=(He.x-s.x)*O,N=(He.y-s.y)*O;ve=P?[-N,Oe]:[Oe,N]}let Me=p===3,B=Me?"Ready for shore":["First light","The shallows","Open water"][p],De=Me?"Your first lineage is ready.":g?p===2?"Your young are ready for shore.":"Your cell is dividing.":m>3.3?L?"You lost a meal. Find another cluster.":C?"The blue plankton softened the sting.":E?"Your membrane has grown tougher.":"Your membrane is recovering.":M>0?"Blue plankton helps your family grow fins.":r.some((ye,He)=>He<=p&&ye.warn>0)?"The pink tendrils pull in. Swim aside.":y?"Drift for a moment to rest.":S?"Feed on the golden clusters.":d<6?"Swim to the golden clusters. Avoid pink tendrils.":"Golden clusters feed you. Blue plankton protects you.",Ce=Me||g?"":F.length+" / 3 meals",Fe=(x&1)+(x>>1&1)+(x>>2&1);return{title:B,hint:De,action:"Swim",progress:Ce,aim:ve,done:Me,gifts:Fe,mask:x,meals:p*3+F.length}}return{step:se,snapshot:D}}var{PI:zi,sin:Gn,cos:Uo,abs:Oo,atan2:Ic,hypot:Ja,min:Hn,max:Nn,floor:Qp,sqrt:_3,exp:Jn}=Math,Yr=2*zi,ls=n=>Hn(1,Nn(0,n)),pn=n=>ls(n)**2*(3-2*ls(n)),un=(n,e,t)=>n+(e-n)*t,Dn=[{name:"Orra",type:"Ocean world",x:-225,y:126,r:137,color:"#72f2ed",news:"Salt water has reached the delta."},{name:"Cinder",type:"Volcanic moon",x:-552,y:-532,r:78,color:"#ff9961",news:"The Long Tide follows this eclipse."},{name:"Halcyon",type:"Ringed giant",x:479,y:-435,r:162,color:"#ffdaa2",news:"The rings reveal the flood path."},{name:"Rime",type:"Ice moon",x:631,y:442,r:82,color:"#abceff",news:"The ice splits at the peak of the tide."}];function Pc(n,e){let t=Math.imul(n,461845907)^Math.imul(e,2246822507);return t=Math.imul(t^t>>>16,2146121005),((t^t>>>15)>>>0)/2147483648-1}function W1(n,e){let t=Qp(n),i=Qp(e),s=pn(n-t),r=pn(e-i);return un(un(Pc(t,i),Pc(t+1,i),s),un(Pc(t,i+1),Pc(t+1,i+1),s),r)}function as(n,e,t=4){let i=0,s=.65;for(let r=0;r<t;r++){i+=s*W1(n,e);let o=1.82*n-1.1*e+3.71;e=1.1*n+1.82*e+16.4,n=o,s*=.52}return i}function X1(n,e,t,i){let s=n.createElement("canvas");s.width=e,s.height=t;let r=s.getContext("2d"),o=r.createImageData(e,t);for(let a=0;a<t;a++)for(let l=0;l<e;l++)i(o.data,4*(a*e+l),2*(l+.5)/e-1,2*(a+.5)/t-1);return r.putImageData(o,0,0),s}function y3(n){return X1(n,466,336,(e,t,i,s)=>{let r=i*2.12+.34*s,o=s*2.73+.63*i,a=as(r*1.7,o*1.43),l=as(r*3+a*1.32,o*3-a*.54,6),c=as(r*9+l,o*9-l,3),u=s+.32*i+.18*a+.14*Gn(r*2.11)-.18,h=Jn(-16*u*u),f=h*ls(.38+l+.51*c)+.22*ls(.46+.72*a),d=1-.68*pn((-c-.22)*2.1)*h,p=pn(.45-.75*i+a),x=Jn(-33*(u+.027*l)**2)*pn(.2+1.4*l),m=Jn(-3*((i-.67)**2+(s+.34)**2));e[t]=5+f*d*(84-71*p)+89*x+46*m,e[t+1]=11+f*d*(32+110*p)+68*x+15*m,e[t+2]=30+f*d*(83+60*p)+84*x+31*m,e[t+3]=255})}function v3(n,e,t){let i=Math.round([412,212,392,206][e]*t),s=[[89,201,255],[255,96,36],[255,208,151],[176,219,255]][e];return X1(n,i,i,(r,o,a,l)=>{let c=a*a+l*l;if(c>=1)return;let u=_3(1-c),h=a*(1.34-.41*u),f=l*(1.34-.41*u),d=-.694*a-.53*l+.484*u,p=pn((d+.071)*3.55),x=.115+.94*Nn(0,d)**.69+.092*p,m=as(3*h+9.01*e,3*f-1.27),g=as(9*h+.54*m,9*f-.91*m,4),_=as(53*h,54*f,3),v,b,M,w=0;if(e===0){let L=as(2.95*h+.46*g+1.65,2.7*f+.29*m-2.06,7)-.105,E=pn(L*51+.45),C=pn((L+.21)*5.7),F=pn((Oo(f+.13*h)+.12*m-.908)*11),D=pn((L+.33*_-.34)*3.84),A=un(0,1,ls(.42+.28*m+.15*_));v=un(5+16*C,59+41*m+83*D,E),b=un(37+41*A+100*C,121+35*g+22*D,E),M=un(92+53*A+55*C,70+33*g+44*D,E);let z=h-.26,O=f+.21,U=5.74*Jn(-17*(z*z+O*O)),X=z*Uo(U)-O*Gn(U)+.09*g,P=z*Gn(U)+O*Uo(U)+.14*m,I=as(X*5.35,P*12.46,6),V=ls(F+.84*pn((I+.27*_-.13)*1.71)+.18*pn((I+.19)*1.25));v=un(v,246,V),b=un(b,249,V),M=un(M,237,V);let ae=Jn(-73*((a+.37)**2+(l+.26)**2))*(1-E)*(1-V);v+=119*ae,b+=97*ae,M+=83*ae,w=E*(1-p)*pn((W1(h*147,f*147)+g-.69)*3.5)*(1-V)}else if(e===1){let L=Oo(as(5.6*h+.67*m,5.6*f+1.2*g,5)+.08*_),E=Jn(-L*23)*pn((g+.47)*1.81),C=.39+.28*m+.23*g+.22*_;v=82+144*C,b=32+59*C,M=38+42*C,w=1.81*E+.53*Jn(-L*7)}else if(e===2){let L=l+.16*a,E=a-.24,C=(L-.21)*1.88,F=6.9*Jn(-23*(E*E+C*C)),D=(E*Gn(F)+C*Uo(F))/1.88+.21+.052*g+.024*_,A=as(h*2+2,D*24,5),z=.5+.5*Gn(D*36+1.71*A),O=.41+.21*Gn(D*82)+.29*m+.23*A,U=pn((z+.3*A-.42)*2);v=158+64*O+37*U,b=78+93*O+51*U,M=58+83*O+47*U;let X=pn((Gn(17*D+3.11)+A-.7)*2.16);v=un(v,110,X),b=un(b,171,X),M=un(M,176,X)}else{let L=Oo(as(h*5+.32*m,f*6+.57*m,5)),E=ls(.86+.36*m+.28*g+.27*_-.74*Jn(-L*28));v=31+204*E,b=87+161*E,M=164+90*E}let y=(1-u)**3*(.12+.81*p),S=.39*(1-p);r[o]=v*x+y*s[0]+255*w,r[o+1]=b*x+y*s[1]+132*w+9*S,r[o+2]=M*x+y*s[2]+19*w+37*S,r[o+3]=255*ls((1-c)*i*.33)})}var ff=1.49,Nc=4.85,os=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t,G1=n=>Number.isInteger(n)&&n>=0&&n<Dn.length,hf=n=>({x:n.x,y:n.y}),V1=n=>!!n&&os(n.x,-946,946)&&os(n.y,-862,812);function Jp(n){if(!n||!os(n.time,0,Number.MAX_SAFE_INTEGER)||!V1(n.ship)||!os(n.ship.vx,-200,200)||!os(n.ship.vy,-200,200)||!Number.isFinite(n.ship.heading)||!n.camera||!os(n.camera.x,-1024,1024)||!os(n.camera.y,-1024,1024)||!os(n.scan,0,ff)||!os(n.landing,0,Nc)||!os(n.report,0,1.65)||!os(n.buffer,0,.33)||!Array.isArray(n.known)||n.known.length>Dn.length||new Set(n.known).size!==n.known.length||!n.known.length&&n.report>0)return!1;for(let i of n.known)if(!G1(i))return!1;if(n.landing>0)return n.known.length===Dn.length&&n.target===-1&&n.scan===0&&n.buffer===0&&V1(n.approach);if(n.approach!==null||!G1(n.target)||n.known.includes(n.target))return!1;let e=Dn[n.target],t=Ja(e.x-n.ship.x,e.y-n.ship.y)-e.r;return t>=29-1e-6&&(!n.scan||t<=91&&n.buffer===0)}function q1(n,e){let t=n.getContext("2d"),i=n.ownerDocument||document,s=ls(Hn(n.width,n.height)/666)*.41+.59,r=y3(i),o=Dn.map((re,xe)=>v3(i,xe,s)),a={x:0,y:0,vx:0,vy:0,heading:2.63},l={x:-68,y:39},c=[],u=new Set,h=72013,f=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,d=Array.from({length:700},()=>[f(),f(),f(),Yr*f()]),p=Array.from({length:245},()=>[f()*Yr,1.22+f()*.66,.26+.92*f()]),x,m,g,_,v,b,M=0,w=0,y=0,S=-1,L=0,E=0,C=0,F=null,D=!1;function A(){return{time:M,scan:w,landing:y,report:L,buffer:E,target:C,ship:{...a},camera:hf(l),known:[...u],approach:F&&hf(F)}}if(Jp(e)){({time:M,scan:w,landing:y,report:L,buffer:E,target:C}=e);let{x:re,y:xe,vx:oe,vy:pe,heading:Z}=e.ship;Object.assign(a,{x:re,y:xe,vx:oe,vy:pe,heading:Z}),Object.assign(l,hf(e.camera));for(let ce of e.known)u.add(ce),S=ce;F=e.approach&&hf(e.approach),D=y>=Nc}function z(){x=Nn(1,n.width),m=Nn(1,n.height),g=Hn(x/519,m/548),b=Hn(x/480,m/604),_=x*.5,v=m*.458}let O=re=>Ja(re.x-a.x,re.y-a.y)-re.r;function U(){let re=1/0,xe=-1;for(let oe=0;oe<4;oe++){let pe=O(Dn[oe]);!u.has(oe)&&pe<re&&(re=pe,xe=oe)}return xe}function X(){F={x:a.x,y:a.y},y=.001}function P(re,xe){if(M+=re,E=Nn(0,E-re),L=Nn(0,L-re),y){y=Hn(Nc,y+re);let Me=pn(y/(Nc-.41)),B=Dn[0],De=un(F.x,B.x,Me),Ce=un(F.y,B.y-B.r*.71,Me);a.x=De+146*Gn(Me*zi),a.y=Ce-221*Gn(Me*zi);let Fe=zi*Uo(Me*zi),He=Ic(B.y-B.r*.71-F.y-221*Fe,B.x-F.x+146*Fe)-a.heading;a.heading+=Ic(Gn(He),Uo(He))*(1-Jn(-re*5.61)),l.x=un(l.x,a.x,1-Jn(-re*4)),l.y=un(l.y,a.y+B.r*.28,1-Jn(-re*4)),D=y>=Nc;return}if(w>0){w=Nn(0,w-re),w||(S=C,u.add(S),L=1.65,C=U(),E=0,C<0&&X());return}let oe=xe.x||0,pe=-(xe.y||0),Z=Ja(oe,pe),se=113*(.44+.56*pn((O(Dn[C])-29)/104))/Nn(1,Z);if(a.vx=un(a.vx,se*oe,1-Jn(-re*7.4)),a.vy=un(a.vy,se*pe,1-Jn(-re*7.4)),Z>.01){let Me=Ic(pe,oe)-a.heading;a.heading+=Ic(Gn(Me),Uo(Me))*(1-Jn(-re*11))}a.x=Nn(-946,Hn(946,a.x+a.vx*re)),a.y=Nn(-862,Hn(812,a.y+a.vy*re));for(let[Me,B]of Dn.entries()){let De=Ja(a.x-B.x,a.y-B.y);if(De<B.r+29){let Ce=(a.x-B.x)/Nn(.01,De),Fe=(a.y-B.y)/Nn(.01,De);a.x=B.x+Ce*(B.r+29),a.y=B.y+Fe*(B.r+29);let ye=Hn(0,a.vx*Ce+a.vy*Fe);if(a.vx-=Ce*ye,a.vy-=Fe*ye,u.has(Me)&&ye<0){let He=a.vy*Ce-a.vx*Fe,ue=Hn(-ye,Nn(0,72-Oo(He)))*(He<0?-1:1);a.vx-=Fe*ue,a.vy+=Ce*ue}}}(!c.length||M-c[0].t>.045)&&(c.unshift({x:a.x,y:a.y,t:M}),c.length>23&&c.pop());let H=U();H!==C&&O(Dn[H])+19<O(Dn[C])&&(C=H);let W=Dn[C],te=O(W),le=Hn(.36,101/(W.r+te)),ve=1-Jn(-re*4.31);l.x=un(l.x,a.x+(W.x-a.x)*le,ve),l.y=un(l.y,a.y+(W.y-a.y)*le,ve),te<=91&&(E>0||xe.held)&&(E=0,w=ff,a.vx=a.vy=0)}function I(re,xe,oe,pe,Z=oe,ce=0){t.fillStyle=pe,t.beginPath(),t.ellipse(re,xe,oe,Z,ce,0,Yr),t.fill()}function V(re,xe,oe,pe,Z=1,ce=0,se=Yr){t.strokeStyle=pe,t.lineWidth=Z,t.beginPath(),t.arc(re,xe,oe,ce,se),t.stroke()}function ae(re,xe,oe,pe){let Z=t.createRadialGradient(re,xe,0,re,xe,oe);Z.addColorStop(0,pe+"d3"),Z.addColorStop(.29,pe+"58"),Z.addColorStop(1,pe+"00"),I(re,xe,oe,Z)}function ee(re,xe){t.beginPath();for(let oe=0;oe<xe.length;oe+=2)t.lineTo(xe[oe],xe[oe+1]);t.closePath(),t.fillStyle=re,t.fill()}function k(){t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation="source-over",t.drawImage(r,(-.145-91e-6*l.x)*x,(-.149-91e-6*l.y)*m,x*1.3,m*1.3),t.globalCompositeOperation="screen";let re=pe=>pe-Qp(pe);for(let pe=0;pe<d.length;pe++){let[Z,ce,se,H]=d[pe],W=.013+.109*se**4,te=re(Z-l.x*W*g/x)*x,le=re(ce-l.y*W*g/m)*m,ve=(.31+1.27*se**3)*b,Me=pe%5===0?"#ffcd99":pe%4===0?"#85baff":"#e2faff";t.globalAlpha=.45+.39*Gn(1.53*M+H),pe%26===0&&(ae(te,le,12*ve,Me),I(te,le,.56*ve,Me,6*ve),I(te,le,5*ve,Me,.57*ve)),I(te,le,ve,Me)}let xe=x*(.84-57e-6*l.x),oe=m*(.23-69e-6*l.y);t.globalAlpha=.87,ae(xe,oe,172*b,"#e76c34"),ae(xe,oe,41*b,"#ffa94d"),I(xe,oe,46*b,"#ffb4706e",1.39*b),I(xe,oe,8.36*b,"#fff2b6"),I(xe,oe,7.4*b,"#fffef4"),t.globalAlpha=1,t.globalCompositeOperation="source-over"}function Q(re,xe){t.save(),t.rotate(-.21),t.scale(1,.274);for(let oe=0;oe<43;oe++){let pe=(1.227+oe*.016)*re;if(oe>=24&&oe<27||oe===31||oe===6)continue;let Z=oe<7?"#ffe3ac":oe>26?"#71d5dc":"#f5c49a";t.globalAlpha=.19+.59*Pc(oe,191)**2,V(0,0,pe,Z,(oe===23?.024:.0164)*re,xe?0:zi,xe?zi:Yr)}t.globalAlpha=.64;for(let[oe,pe,Z]of p){let ce=oe+M*.149/pe;xe===Gn(ce)>0&&I(re*pe*Uo(ce),re*pe*Gn(ce),Z,"#ffedce",Z*2)}t.restore()}function Y(re){let xe=Dn[re],oe=xe.r;t.save(),t.translate(xe.x,xe.y),re===2&&Q(oe,!1);let pe=t.createRadialGradient(0,0,oe*.79,0,0,oe*1.38);if(pe.addColorStop(0,xe.color+"bd"),pe.addColorStop(.35,xe.color+"59"),pe.addColorStop(.48,xe.color+"17"),pe.addColorStop(1,xe.color+"00"),I(0,0,oe*1.38,pe),t.drawImage(o[re],-oe,-oe,oe*2,oe*2),V(0,0,oe*.996,xe.color+"7a",1.63,zi*.85,1.63*zi),re===2&&Q(oe,!0),!y){let Z=re===C,ce=u.has(re),se=O(xe)<=91,H=ce?"#69f8cb":Z?"#ffdb87":"#b4e8fb",W=oe+12+2.26*Gn(M*1.9);Z&&(t.setLineDash([1.3,5]),V(0,0,oe+91,se?"#aaf9de9c":"#f5d79e6d",1.35),t.setLineDash([]));for(let te=0;te<4;te++){let le=te*zi*.5+.47+(Z?M*.12:0);V(0,0,W,H,Z?2.04:1.05,le,le+(Z?.53:.23))}if(ce&&(I(0,-oe-16,10.8,"#071928"),V(0,-oe-16,11,H,1.6),t.beginPath(),t.moveTo(-5,-oe-16),t.lineTo(-1,-oe-12),t.lineTo(5,-oe-20),t.lineWidth=2,t.strokeStyle=H,t.stroke()),Z&&w){let te=1-w/ff;t.save(),t.beginPath(),t.arc(0,0,oe,0,Yr),t.clip();let le=un(-oe,oe,te),ve=t.createLinearGradient(0,le-oe*.67,0,le);ve.addColorStop(0,"#69fff000"),ve.addColorStop(1,"#8ffff578"),t.fillStyle=ve,t.fillRect(-oe,le-oe*.67,oe*2,oe*.67),t.fillStyle="#defffb",t.fillRect(-oe,le-1.5,2*oe,3);for(let Me=-3;Me<=3;Me++)t.beginPath(),t.ellipse(0,0,Oo(Me)*oe*.277+.1,oe,.17,0,Yr),t.strokeStyle="#85fad746",t.lineWidth=.84,t.stroke();t.restore(),V(0,0,oe+7,"#acffda",3.6,-zi/2,Yr*te-zi/2)}}t.restore()}function J(){if(t.save(),t.translate(a.x,a.y),w){let oe=1-w/ff;for(let pe=0;pe<3;pe++){let Z=(3*oe+pe)/5;V(0,0,16+Z*179,"#82ffc670",1.54)}}t.rotate(a.heading);let re=y?1:ls(Ja(a.vx,a.vy)/90),xe=1.18+.034*Gn(M*3.1);t.scale(xe,xe),ae(-11,0,37,"#29d6e3");for(let oe of[-1,1]){t.save(),t.scale(1,oe);let pe=15+re*26+Gn(M*27)*2;ee("#19bef075",[-9,4,-pe,7,-9,10]),ee("#affffc",[-11,5,-pe*.8,7,-11,8.8]),ee("#085069",[-16,1,12,1,-7,19,-18,21,-11,11]),ee("#dff7ea",[14,2,-9,18,-15,19,-6,7]),ee("#ef9c40",[8,3,-14,18,-6,8]),ee("#277888",[-11,5,8,6,-6,10,-15,10]),I(-11,7,4,"#99f9ff",1.59),I(-14,17,1.13,"#fff9d0"),t.restore()}ee("#4b87a0",[-12,-4,7,-6,25,0,7,6,-12,4]),ee("#fffbdd",[-6,-3,7,-5,25,0,2,0]),ee("#e99e49",[-8,-2,10,0,-8,3,-17,0]),I(7,0,7,"#09374f",3.56),I(9,-.9,3.6,"#69efe9",1.32),t.restore()}function ne(re,xe,oe){let pe=re.x-a.x,Z=re.y-a.y,ce=Ja(pe,Z),se=Ic(Z,pe),H=pe/ce,W=Z/ce,te=Hn(H>0?(x*.88-xe)/H:(x*.12-xe)/H,W>0?(m*.691-oe)/W:(m*.228-oe)/W),le=Hn(Nn(66*b,te),Hn(141*b,(ce-re.r)*g*.62)),ve=xe+H*le,Me=oe+W*le,B=O(re)<=91,De=B?"#81ffe0":"#ffdb8c";B||(t.save(),t.translate(ve,Me),t.rotate(se),t.scale(b,b),ae(0,0,20,"#ffc548"),ee(De,[-8,-8,10,0,-8,8,-4,0]),t.restore());let Ce=B?"Scan "+re.name:re.name+" \xB7 "+Math.ceil((O(re)-91)*8)+" km",Fe=Nn(10,14.3*b);t.font="600 "+Fe+"px system-ui,sans-serif",t.textAlign="center",t.textBaseline="middle";let ye=t.measureText(Ce).width+Fe*1.46,He=Nn(ye*.5+6,Hn(x-ye*.5-6,ve)),ue=Nn(m*.208,Hn(m*.703,(B?oe:Me)+(Z<0?-1:1)*(B?51:28)*b));t.fillStyle="#051624d9",t.beginPath(),t.roundRect(He-ye/2,ue-Fe,ye,Fe*2,Fe*.88),t.fill(),t.fillStyle=De,t.fillText(Ce,He,ue)}function Se(){k();let re=pn((y-2.53)/2.25),xe=g*(1+re*3.81);if(t.save(),t.translate(_,v),t.scale(xe,xe),t.translate(-l.x,-l.y),t.lineCap="round",!y){for(let oe=1;oe<c.length;oe++){let pe=c[oe],Z=c[oe-1];t.globalAlpha=.49*ls(1-(M-pe.t)),t.strokeStyle="#6bfbe5",t.lineWidth=1.25+2.81*(1-oe/c.length),t.beginPath(),t.moveTo(pe.x,pe.y),t.lineTo(Z.x,Z.y),t.stroke()}t.globalAlpha=1}for(let oe=0;oe<4;oe++){let pe=Dn[oe],Z=pe.r*2.2;Oo(pe.x-l.x)<x/(2*xe)+Z&&Oo(pe.y-l.y)<m*.64/xe+Z&&Y(oe)}y&&(t.globalAlpha=1-pn((y-3.37)/.73)),J(),t.restore(),!w&&!y&&ne(Dn[C],_+(a.x-l.x)*g,v+(a.y-l.y)*g),y>3.31&&(t.fillStyle="rgba(189,246,239,"+pn((y-3.31)/1.54)+")",t.fillRect(0,0,x,m))}function Ee(re,xe={}){z(),xe.tap&&!w&&!y&&(E=.33);let oe=Hn(.12,Nn(0,re));for(;oe>1e-7&&!D;){let H=Hn(oe,.016666666666666666);P(H,xe),oe-=H}Se();let pe=Dn[C],Z=!!pe&&!w&&O(pe)<=91,ce=y?"Return to Orra":w?pe.name:"Planetary survey",se=y?y<1.71?Dn[S].news:"Survey complete \xB7 returning to the coast":w?"Reading "+pe.name+" \xB7 "+pe.type.toLowerCase():Z?"In range \xB7 scan "+pe.name+" now":L?Dn[S].news:xe.held?"Scan armed \xB7 fly into the ring around "+pe.name:"Fly to "+pe.name+" \xB7 tap or hold Scan inside the ring";return{title:ce,hint:se,progress:u.size+" / 4",action:"Scan",done:D,ready:Z,aim:w||y?[0,0]:[(pe.x-a.x)*g,(pe.y-a.y)*g]}}return{step:Ee,snapshot:A}}var{PI:us,sin:It,cos:_n,min:Y1,max:df,sqrt:b3}=Math,Hi=2*us,gt=(n=0,e=0,t=0)=>new j(n,e,t),M3=gt(0,1,0),At=(n,e,t,i)=>gt(n.x+e,n.y+t,n.z+i),Qt=(n,e,t,i=0)=>At(n,e*_n(t),i,e*It(t)),cs=(n,e=1)=>new Ne(n).multiplyScalar(e),hs=class{positions=[];colors=[];face(e,t,i,s,r=s,o=s){this.positions.push(e.x,e.y,e.z,t.x,t.y,t.z,i.x,i.y,i.z);for(let a of[s,r,o]){let l=a.isColor?a:cs(a);this.colors.push(l.r,l.g,l.b)}}join(e,t,i=!0){for(let s=0;s<e.length-(i?0:1);s++){let r=(s+1)%e.length,[o,a]=e[s],[l,c]=e[r],[u,h]=t[r],[f,d]=t[s];o.equals(l)||this.face(o,f,l,a,d,c),u.equals(f)||this.face(l,f,u,c,d,h)}}pole(e,t,i,s,r,o=r,a=7,l=!1){let c=t.clone().sub(e).normalize(),u=gt().crossVectors(c.y**2>.96?gt(0,0,1):M3,c).normalize(),h=u.clone().cross(c),f=(p,x,m)=>Array.from({length:a},(g,_)=>{let v=Hi*_/a;return[p.clone().addScaledVector(u,x*_n(v)).addScaledVector(h,x*It(v)),cs(m,.89+.11*_n(_*2.4))]}),d=f(t,s,o);if(this.join(f(e,i,r),d),l)for(let p=0;p<a;p++)this.face(t,d[(p+1)%a][0],d[p][0],o)}bulb(e,t,i=10,s=0){let r;for(let[o,a,l]of t){let c=Array.from({length:i},(u,h)=>{let f=Hi*h/i,d=s?_n(f*s):0;return[Qt(e,a*(1+.07*d),f,o),cs(l,.97+.09*d)]});r&&this.join(r,c),r=c}}blade(e,t,i,s,r,o,a,l,c=0,u=5){let h;for(let f=0;f<=u;f++){let d=f/u,p=f===u?0:It(d*us),x=t+c*d,m=r*p**.68,g=Qt(e,i*d,x,s*d+o*p),_=cs(a).lerp(cs(l),d*d*.46+d*.54),v=M=>Qt(g,M*m,x+us/2,-m*(.36+M*c)),b=[[v(-1),cs(_,.66)],[g,cs(_,1.17)],[v(1),cs(_,.82)]];h&&this.join(h,b,!1),h=b}}geometry(){let e=new ht;return e.setAttribute("position",new Xe(this.positions,3)),e.setAttribute("color",new Xe(this.colors,3)),e.computeVertexNormals(),e}};function S3(){let n=new hs,e=new hs,t=gt(0,-.085,0),i=gt(-.033,.225,.017),s=gt(.046,.558,-.014);n.pole(t,i,.054,.042,4864294,7885111,7),n.pole(i,s,.043,.021,7950644,7569721,6);function r(o,a,l,c,u){let h=Qt(o,l,a,c);n.pole(o,h,.017,.006,4412203,8884799,5);for(let f=-1;f<=1;f+=2){let d=o.clone().lerp(h,f<0?.58:.72);n.blade(d,a+f*.83,.225,.035+.052*It(u),.071,.071,2181939,f>0?8760144:7381589,f*.17,4)}n.blade(h,a,.183,.05+.083*_n(u*4),.063,.05,4158522,12044132,-.17,4)}for(let o=0;o<8;o++){let a=2.39996*o,l=t.clone().lerp(i,.58+.14*It(a));o%2===0&&(n.pole(l,Qt(t,.124,a),.028,.023,5914406,7950903,5),n.blade(l,a,.273,.075,.081,.069,1525292,7509578,.12,4)),r(i,a,.31+.053*_n(3*a),.106+.09*It(5*a),o)}for(let o=0;o<3;o++){let a=o*Hi/3+.18,l=i.clone().lerp(s,.21+o*.24),c=Qt(l,.19,a+.14,.19),u=Qt(c,.116,a,.175);n.pole(l,c,.028,.018,7424052,6845233,6),n.pole(c,u,.019,.009,5927465,8488497,5),r(c,a+1.24,.19,.095,o+5),n.blade(u,a+2.15,.212,.074,.069,.066,3695152,10272074,.2),n.blade(u,a-1.4,.161,.097,.053,.042,4221746,12110179,-.27);for(let h=0;h<3;h++){let f=a+(h-1)*1.55,d=.092+.013*_n(o*2+h),p=Qt(u,h===1?.219:.155,f,-.044-.024*h-.019*_n(o+h)),x=At(p,0,-d*.95,0);n.pole(u,p,.009,.006,7373609,7635257,4);let m=(o+h)%3,g=[10958107,10566420,11554581][m],_=[15291940,16087830,16750116][m],v=[16750376,16757550,16763475][m];e.bulb(x,[[-1.09*d,0,g],[-.67*d,.74*d,g],[-.18*d,d,_],[.48*d,.94*d,v],[.91*d,.58*d,v],[.98*d,0,_]],10,5);for(let b=0;b<4;b++){let M=b*us/2+f;e.face(Qt(p,.022,M-.88,.005),Qt(p,.022,M+.88,.005),Qt(p,d*.69,M,-d*.12),5073192,5793841,8425772)}}}return r(s,2.31,.13,.264,14),r(s,.56,.095,.206,15),{bush:n,fruit:e}}function w3(n){let e=new hs,[t,i,s]=[[1131388,2287824,12320754],[10167874,16748067,16772501],[6627975,16730524,16768502]][n],r=cs(i,1.57);for(let o=0;o<11;o++){let a=o*Hi/11;e.blade(gt(),a,1.05+.13*It(3*a),.13+.12*_n(5*a),.29,.16,t,r,.18,7),e.blade(gt(0,.036,0),a+.26,.78,.42+.16*It(a*4),.204,.028,r,s,-.12,6),e.blade(gt(0,.058,0),a,.48,.63+.078*_n(6*a),.139,-.029,t,r,.092);let l=Qt(gt(),.32,a,.67+.085*It(4*a));e.pole(gt(0,.15,0),l,.013,.019,15033893,16767561,4),e.bulb(l,[[-.065,0,15705378],[0,.044,16764206],[.06,0,16775813]],6)}return e.bulb(gt(),[[.05,0,t],[.29,.27,r],[.51,.19,16747799],[.69,.143,cs(16760099,2)],[.86,0,cs(16776621,2)]],12,6),e}function T3(){let n=new hs,e=gt(),t=gt(0,0,.097),i=gt(.222,.035,.159),s=gt(.149,.02,-.129),r=gt(.137,.036,.189),o=gt(.176,.027,.003),a=gt(.152,.03,.091);return n.face(e,t,r,15100213,16758339,16775852),n.face(e,r,o,16744757,16777162,16772485),n.face(r,i,o,16580592,5701605,16774050),n.face(e,o,s,15106396,16774050,4390890),n.face(e,s,gt(.043,0,-.087),16768360,6881279,16773792),n.face(At(a,.027,.005,0),At(a,-.024,.005,.03),At(a,-.01,.005,-.037),3625088),n.pole(gt(.007,0,-.074),t,.011,.016,6699081,16755788,4),n.pole(t,gt(.041,.044,.154),.004,.001,16768132,16777215,3),n}function E3(){let n=new hs,e=gt();for(let t=0;t<13;t++){let i=t*2.39996,s=.166*b3(t/12),r=Qt(e,s*1.17,i,-.13),o=Qt(e,s,i,.76),a=Qt(e,s*2.16+.04,i,1.38+.32*It(i*3+.2));n.pole(r,o,.062,.054,9394209,16763990,6),n.pole(o,a,.054,.033,12681783,16770450,6,!0),n.blade(o,i,s*2.6+.18,.37,.061,.13,8750127,16373616,.26),t%3===0&&n.bulb(a,[[-.13,.044,11552290],[.045,.065,16421937],[.19,0,16771969]],6)}for(let t of[.26,.77]){n.pole(gt(0,t-.08,0),gt(0,t+.08,0),.259,.25,1132124,3786690,12);for(let i of[-.065,.06])n.pole(gt(0,t+i-.012,0),gt(0,t+i+.015,0),.263,.263,15713885,16772012,12)}return n}function A3(n,e,t,i,s){let r=new hs,o=new hs,a=gt(),l=gt(0,i,0),c=s?1144972:11288112,u=s?6483921:16756555,h=6895651,f=12153145,d=15973729,p=(g,_)=>Qt(a,1.52-.44*_,g*us/2+us/4,i*_),x=(g,_,v,b=h,M=v)=>r.pole(g,_,v,M,b,f,6,!0);for(let g=0;g<4;g++){let _=g*us/2+us/4,v=p(g,0);v.y=n(e+v.x,t+v.z)-n(e,t)-.18,x(v,p(g,1),.19,h,.124),r.pole(v,At(v,0,.56,0),.265,.239,4208698,9790281,8,!0);for(let b=0;b<2;b++){let M=.21+b*.39,w=M+.34;x(p(g,M),p(g+1,w),.073),x(p(g,w),p(g+1,M),.073),x(p(g,M),p(g+1,M),.091);let y=p(g,M);r.pole(At(y,0,-.071,0),At(y,0,.074,0),.219,.21,c,u,7)}x(p(g,.68),Qt(l,1.69,_,-.12),.096)}for(let g of[-1,1])x(gt(g*.32,.12,-1.18),At(l,g*.32,.53,-1.31),.05);for(let g=.25;g<i;g+=.38){let _=-1.18-.13*g/i;x(gt(-.36,g,_),gt(.36,g,_),.044,f)}r.pole(At(l,0,-.46,0),At(l,0,-.15,0),1.24,1.79,h,f,12),r.pole(At(l,0,-.16,0),l,1.82,1.82,c,d,12,!0);for(let g=0;g<12;g++){let _=Hi*g/12,v=Hi*(g+1)/12,b=Qt(l,1.68,_);x(b,At(b,0,.78,0),.051),x(At(b,0,.69,0),Qt(l,1.68,v,.69),.05,f),!(g===8||g===9)&&r.face(Qt(l,1.83,_,-.13),Qt(l,1.83,v,-.13),Qt(l,1.93,(_+v)*.5,-.73),c,c,u)}let m;if(s){r.pole(l,At(l,0,1.94,0),1.11,.83,h,f,10,!0),r.pole(At(l,0,1.81,0),At(l,0,2.97,0),1.45,.18,c,u,10,!0),x(At(l,0,2.22,0),At(l,0,3.44,0),.092),m=At(l,0,1.51,-2.18),r.pole(At(l,0,1.51,0),m,.18,.19,h,d,8,!0);for(let _ of[-1,1])x(At(l,_*.65,.12,-1.11),At(m,0,-.04,.34),.074);let g=(_,v,b=0)=>gt(_*_n(v),_*It(v),b);for(let _=0;_<5;_++){let v=Hi*_/5;o.pole(a,g(2.12,v),.071,.035,h,d,6,!0);let b=g(.46,v),M=g(2.05,v),w=g(1.93,v+.38,.11),y=g(.75,v+.23,.08);o.face(b,M,y,c,u,1402256),o.face(y,M,w,1402256,u,16772275),o.face(M,g(2.18,v+.18,.042),w,16766308)}o.pole(gt(0,0,-.21),gt(0,0,.18),.231,.28,d,c,10,!0),o.pole(gt(0,0,-.248),gt(0,0,-.2),.167,.188,u,d,10,!0)}else{r.pole(l,At(l,0,.54,0),1.1,.75,h,d,10,!0);for(let _=0;_<6;_++){let v=Qt(l,1.08,Hi*_/6);x(v,At(v,0,2.64,0),.09,h,.064)}m=At(l,0,1.43,0),o.bulb(a,[[-.89,0,c],[-.56,.54,15954968],[.21,.68,16765501],[.65,.31,16773783],[.89,0,16777215]],12,6);for(let _=0;_<6;_++){let v=Hi*_/6;o.pole(Qt(a,.59,v,-.49),Qt(a,.72,v,.26),.026,.022,d,16776159,5)}for(let _=0;_<2;_++){let v=At(l,0,2.34+_*.71,0);r.pole(At(v,0,-.09,0),v,1.83-.5*_,1.94-.5*_,h,d,12),r.pole(v,At(v,0,.99,0),1.94-.5*_,.63-.49*_,c,u,12,!0)}let g=At(l,0,5.32,0);x(At(l,0,3.73,0),g,.072),r.face(g,At(g,-1.46,-.41,.27),At(g,0,-.89,0),d,2606773,1468032)}return{frame:r,moving:o,hub:m}}function Z1(n,e){let t=[[0,13],[-4.2,15],[4.7,16],[-3.5,20.5],[4.2,20.6],[-8,18],[8.6,18.8],[-12,11],[12,10],[-15,4],[15,3],[-15,-4],[14,-5],[-15,-11],[12,-16],[0,-29],[4,32],[-1.2,26.5]],i=[[-14,-16,1],[15,-22,1.1],[0,-38,1.36]],s=[[-10,21],[12,27]],r=new Nt;r.name="Sunfruit and lantern groves",n.add(r);let o=new nn({vertexColors:!0,side:pt}),a=new Ft({vertexColors:!0,side:pt}),l=(P,I,V=0)=>gt(P,e(P,I)+V,I),c=new vt;function u(P,I,V=o,ae=0){let ee=P.geometry(),k=ae?new ln(ee,V,ae):new lt(ee,V);return k.name=I,ae&&(k.instanceMatrix.setUsage(Zn),k.frustumCulled=!1),k.receiveShadow=V===o,r.add(k),k}function h(P,I,V,ae,ee,k,Q,Y,J,ne=J,Se=J){c.position.set(V,ae,ee),c.rotation.set(k,Q,Y,"YXZ"),c.scale.set(J,ne,Se),c.updateMatrix(),P.setMatrixAt(I,c.matrix)}let f=new hs,d=[],p=[];function x(P,I,V){let ae=(ee,k,Q)=>{d.push(ee,e(ee,k)+.034,k),p.push(.012,.029,.015,Q)};for(let ee=0;ee<12;ee++){ae(P,I,.57);for(let k of[ee*Hi/12,(ee+1)*Hi/12])ae(P+V*_n(k),I+V*.94*It(k),0)}}function m(P,I,V,ae){let ee=l(P,I,.035);for(let k=0;k<12;k++){let Q=V+k*2.39996,Y=k>=7,J=(Y?.32:.61)*ae*(1+.22*It(Q*5)),ne=(Y?.39:.145)*ae+.065*It(Q*3),Se=df(ne,e(P+J*_n(Q),I+J*It(Q))-ee.y+.09);f.blade(ee,Q,J,Se,(Y?.096:.142)*ae,.143*ae,Y?1332277:933428,Y?12245328:k%2?4632679:10142775,.12*_n(Q),4)}x(P,I,.75*ae)}let g=S3(),_=u(g.bush,"Sunfruit shrubs",o,t.length),v=u(g.fruit,"Ripe sunfruit",o,t.length),b={value:0},M=o.clone();M.onBeforeCompile=P=>{P.uniforms.stemTime=b,P.vertexShader=`uniform float stemTime;
`+P.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 origin=instanceMatrix[3].xyz;
      float t=stemTime*1.48+dot(origin.xz,vec2(.38,.27));
      float breeze=sin(t)+.35*sin(1.92*t+origin.x);
      float lift=max(0.,position.y);
      transformed.x+=.034*lift*lift*breeze;
      transformed.z+=.012*lift*breeze;
      transformed.y+=.035*lift*length(position.xz)*sin(3.13*t+position.x*6.+position.z*4.);
    `)},_.material=v.material=M;let w=t.map(([P,I],V)=>{let ae=1.07+.078*It(V*2.74+1),ee=l(P,I);return x(P,I,.77*ae),{point:ee,size:ae,yaw:V*2.39996,spent:!1,flex:0}}),y=i.map(([P,I,V],ae)=>{m(P,I,ae,1.92*V);let ee=l(P,I,-.12),k=At(ee,-.12*V,.79*V,.085*V),Q=At(ee,0,1.78*V,0);f.pole(ee,k,.128*V,.083*V,1922100,6792005),f.pole(k,At(Q,0,.095,0),.087*V,.13*V,6792005,8566598);for(let J=0;J<6;J++)f.blade(k,J*Hi/6,.89*V,.49*V,.162*V,.14*V,1268799,8243578,.25);let Y=u(w3(ae),"Star blossom "+(ae+1));return Y.position.copy(Q),{petals:Y,top:Q,s:V,open:0}});u(f,"Star blossom foliage");let S=[];function L(P,I,V,ae){let ee=p.length;x(P,I,V),S.push({start:ee,end:p.length,active:ae,shown:!0})}s.forEach(([P,I],V)=>L(P,I,.84,ae=>(ae.wood??0)===V));for(let P=0;P<2;P++){let I=P?3.1:-3.1;L(I,38,2.62,V=>V.towers>P);for(let V=0;V<4;V++){let ae=V*us/2+us/4;L(I+1.52*_n(ae),38+1.52*It(ae),.74,ee=>ee.towers>P)}}let E=new ht;E.setAttribute("position",new Xe(d,3)),E.setAttribute("color",new Xe(p,4));let C=new lt(E,new Ft({transparent:!0,depthWrite:!1,vertexColors:!0,side:pt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));C.name="Plant contact shadows",r.add(C);let F=u(T3(),"Lantern moths",a,30),D=new hs;D.bulb(gt(),[[-1,0,11699531],[0,.74,15121525],[1,0,15654321]],5);let A=u(D,"Golden pollen",o,36),z=u(E3(),"Gathering bundle"),O=[-3.1,3.1].map((P,I)=>{let ae=l(P,38),ee=A3(e,P,38,6.81-ae.y,!!I),k=u(ee.frame,I?"Tide mill":"Lantern tower");k.position.copy(ae),k.castShadow=!0;let Q=u(ee.moving,I?"Woven rotor":"Lantern",I?o:a);return k.add(Q),Q.position.copy(ee.hub),{tower:k,rotor:Q,height:0}}),U;function X(P,I={}){let V=U===void 0?1/0:df(0,Y1(.15,P-U));U=P;let ae=3*(I.tide||0),ee=0,k=0,Q=0;for(let ne=0;ne<w.length;ne++){let Se=w[ne],{point:Ee,size:re,yaw:xe}=Se,oe=!!I.eaten?.includes(ne);oe&&!Se.spent&&(Se.flex=1),Se.spent=oe,Se.flex*=Math.exp(-5.8*V);let pe=Se.flex*.078*It((1-Se.flex)*10);h(_,ne,Ee.x,Ee.y,Ee.z,pe,xe,-pe*.57,re),oe||h(v,k++,Ee.x,Ee.y,Ee.z,pe,xe,-pe*.57,re)}b.value=P,_.instanceMatrix.needsUpdate=!0;for(let ne=0;ne<y.length;ne++){let Se=y[ne],{petals:Ee,top:re,s:xe}=Se,oe=I.star>ne;Se.open+=(Number(oe)-Se.open)*(1-Math.exp(-V*3.2));let pe=Se.open,Z=xe*(.98+.33*pe+.021*It(2*P+ne));Ee.scale.set(Z,xe*(1.31-.19*pe),Z),Ee.rotation.set(.19+.07*It(P*1.33+ne),ne*1.13+.32*pe,.063*_n(P*1.51+ne));for(let ce=0;ce<5;ce++){let se=ce*2.4+ne*.85,H=P*(.73+.054*ce)+se,W=xe*(1.13+.34*pe+.28*It(2.43*H)),te=re.x+_n(H)*W,le=re.z+It(H)*W,ve=df(ae,re.y)+xe*(1.14+.22*It(H*4.7)+.14*ce)+.052*It(13*H),Me=.17+.93*It(P*(24+1.2*ce)+se),B=.72+.12*It(se)+.18*pe;for(let De=-1;De<=1;De+=2)h(F,Q++,te,ve,le,.14*_n(3*H),-H,De*Me,B*De,B,B)}if(pe>.003)for(let ce=0;ce<12;ce++){let se=(P*.31+ce*.412)%1,H=P*.84+ce*2.4,W=xe*(.23+.28*se);h(A,ee++,re.x+W*_n(H)+1.76*se,re.y+xe*(.72+.63*se+.19*It(H*2)),re.z+W*It(H)+.61*se,H,P,0,.026*pe*It(us*se))}}let Y=s[I.wood??0];if(z.visible=!!Y,Y){let[ne,Se]=Y,Ee=e(ne,Se);z.position.set(ne,Ee,Se),z.rotation.set(.037*_n(2*P),.31,.079+.035*It(2.1*P))}for(let ne=0;ne<2;ne++){let Se=O[ne],{tower:Ee,rotor:re}=Se,xe=I.towers>ne;Se.height=xe?Y1(1,Se.height+V*1.2):0;let oe=Se.height;Ee.visible=xe,Ee.scale.y=df(.001,oe*oe*(3-2*oe)),ne?re.rotation.z=P*.61:(re.rotation.y=P*.57,re.scale.setScalar(1+.049*It(P*3.77)+.018*It(P*7.31)))}let J=E.attributes.color;for(let ne of S){let Se=ne.active(I);if(ne.shown!==Se){ne.shown=Se;for(let Ee=ne.start+3;Ee<ne.end;Ee+=4)J.array[Ee]=Se?p[Ee]:0;J.needsUpdate=!0}}v.count=k,F.count=Q,A.count=ee,v.instanceMatrix.needsUpdate=F.instanceMatrix.needsUpdate=A.instanceMatrix.needsUpdate=!0}return X(0),U=void 0,{update:X,fruit:t,group:r}}var yn=Math.PI,fs=2*yn,{sin:Je,cos:on,abs:pr,min:Zr,max:mr}=Math,ie=(n=0,e=0,t=0)=>new j(n,e,t),R3=ie(0,1,0),uR=ie(0,0,1),pi=(n,e=0,t=1)=>Zr(t,mr(e,n)),Bs=(n,e)=>1-Math.exp(-e*n),Bo=n=>pi(n)**2*(3-2*pi(n)),$a=(n,e,t)=>n+Math.atan2(Je(e-n),on(e-n))*t,mi=(n,e=ie())=>{let t=new Nt;return t.position.copy(e),n.add(t),t};function el(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function C3(){let n=[],e=[];for(let i=0;i<=9;i++){let s=i/9,r=.018+Je(yn*s)**.74;for(let o=-1;o<=1;o++)n.push(o*r,s,.19*pr(o)*r+.3*s*s-Je(yn*s)*.13);if(i<9)for(let o=0;o<2;o++){let a=3*i+o;e.push(a,a+1,a+3,a+3,a+1,a+4)}}let t=new ht;return t.setAttribute("position",new Xe(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function L3(){let n={egg:new zr(1,12,8),chip:new kr(1,0),crown:new kr(1,1),stem:new es(1,1,1,7),taper:new es(.33,1,1,7),spike:new es(.015,1,1,8),leaf:C3()},e=new nn({side:pt}),t=new Ft({side:pt});return function(s,r=!1){let o={};function a(h,f,d,p,x=0,m=0,g=0){let _=x?.isQuaternion?x:new fn().setFromEuler(new Mi(x,m,g,"YXZ")),v=typeof p=="number"?ie(p,p,p):p,b=[new nt().compose(d,_,v),new Ne(f)];(o[h]??=[]).push(b)}function l(h,f,d,p,x="stem"){let m=d.clone().sub(f);m.lengthSq()<1e-7||a(x,h,f.clone().lerp(d,.5),ie(p,m.length(),p),new fn().setFromUnitVectors(R3,m.normalize()))}function c(h,f,d,p,x,m){a("leaf",h,f,ie(m,x,m),p,d)}function u(){for(let[h,f]of Object.entries(o)){if(!f.length)continue;let d=new ln(n[h],r?t:e,f.length);for(let p=0;p<f.length;p++)d.setMatrixAt(p,f[p][0]),d.setColorAt(p,f[p][1]);s.add(d),f.length=0}}return{add:a,rod:l,leaf:c,flush:u}}}function im(n,e,t,i,s,r,o){n.background=new Ne(i),n.fog=new zl(i,r,o);let a=new zr(1,28,22),l=[],c=a.getAttribute("position"),u=new Ne(t),h=new Ne(s),f=new Ne(i);for(let p=0;p<c.count;p++){let x=c.getY(p),m=f.clone().lerp(x>0?u:h,pi(pr(x)*1.62)**.74);l.push(m.r,m.g,m.b)}a.setAttribute("color",new Xe(l,3));let d=new lt(a,new Ft({side:wn,vertexColors:!0,fog:!1,depthWrite:!1}));return d.scale.setScalar(Zr(e.far*.83,mr(90,o*1.4))),d.renderOrder=-10,n.add(d),()=>d.position.copy(e.position)}function sm(n,e,t,i,s,r,o,a=0,l=0){n.update(e,t,i,s),n.root.position.copy(r),n.root.rotation.set(a,o,l,"YXZ")}function rm(n){let e=Math.tan((n.fov||54)*yn/360);return pi(.51/e*mr(1,1.04/n.aspect),.88,1.94)}function om(n,e=0){function t(i,s,r){return e=r&&s.held?e+i:0,!r||!s.tap&&e<n?!1:(e=0,!0)}return t.elapsed=()=>e,t}function am(n,e,t){return{title:n,hint:e,progress:"Complete",action:"Done",returning:!0,done:t}}function ja(n,e,t,i,s,r){for(let o=0;o<s;o++)n.leaf(i[o%i.length],e,fs*o/s,r+.14*Je(o*2.4),t,t*.27)}function lm(n,e,t,i,s,r,o){let a=mi(n,t),l=e(a,!0),c=el(o);for(let u=0;u<s;u++){let h=ie(c()-.5,c()-.5,c()-.5).multiply(i);l.add("chip",r,h,.014+c()*.032)}return l.flush(),u=>{a.position.y=t.y+.74*Je(u*.54),a.rotation.y=.043*u}}function $1(n,e,t){let i=mi(n),s=e(i,!0);for(let a=0;a<24;a++){let l=a*fs/24;s.add("chip",a%3?t:16775631,ie(Je(l),.17*Je(5*l),on(l)),ie(.035,.052,.035),0,l)}s.flush();let r=2,o=0;return i.visible=!1,{elapsed(){return i.visible?r:null},start(a,l=0){r=0,o=a.y,i.position.copy(a),i.visible=!0,this.update(l)},update(a){i.visible&&(r+=a,i.scale.setScalar(.56+Bo(r/.8)*1.85),i.position.y=o+r*1.45,i.rotation.y=r,i.visible=r<.89)}}}function I3(n){let e=new Ui(122,122,86,86),t=e.getAttribute("position"),i=[],s=new Ne(14795409),r=new Ne(2459020);e.rotateX(-yn/2);for(let a=0;a<t.count;a++){let l=t.getX(a),c=t.getZ(a),u=Je(c*.93+l*.32+1.1*on(.61*l)),h=.7*Je(.25*l+Je(.4*c))+.3*on(c*.47)+.17*u;t.setY(a,h);let f=r.clone().lerp(s,pi(.57-h*.42+u*.14));i.push(f.r,f.g,f.b)}e.setAttribute("color",new Xe(i,3)),e.computeVertexNormals();let o=new lt(e,new nn({vertexColors:!0}));o.position.set(-7,-1,12),n.add(o)}function $p(n,e,t,i,s){let r=mi(n),o=e(r),a=mi(r),l=e(a),c=el(14031+s);for(let u=0;u<i;u++){let h=ie((u%4-1.5)*.95,c()*1.45,(u/4|0)*1.42+c()*.51),f=u%3===0?16738128:16761149;o.add("egg",f,h,ie(.085,.18,.31)),o.add("egg",1652038,h.clone().add(ie(0,0,.11)),ie(.091,.185,.058)),o.add("egg",16774862,h.clone().add(ie(0,0,-.11)),ie(.086,.18,.035));for(let d of[-1,1])o.add("chip",6176,h.clone().add(ie(.062*d,.04,.215)),.035),o.leaf(1681304,h.clone().add(ie(.026*d,0,.015)),d*2.6,1.65,.18,.036),l.add("chip",f,h.clone().add(ie(0,d*.07,-.369)),ie(.024,.061,.16),d*.62)}return o.flush(),l.flush(),u=>{let h=s+u*.35;r.position.copy(t).add(ie(5.4*Je(h),.67*Je(2*h),4.4*on(h))),r.rotation.y=Math.atan2(5.4*on(h),-4.4*Je(h)),r.rotation.z=.09*Je(h),a.position.x=.061*Je(14*u+s)}}function P3(n,e,t,i){let s=mi(n,t),r=e(s),o=mi(s),a=e(o),l=e(o,!0),c=[[16729712,16755582],[10579421,15773183],[16746275,16767075],[1690273,9437161]];r.rod(1338985,ie(0,-5.8,0),ie(),.21,"taper");for(let u=0;u<13;u++)r.leaf(u%2?4045209:1478277,ie(0,-4.9+u*.33,0),u*2.4,1,.95+(12-u)*.057,.28);ja(a,ie(),1.65,c[i],12,1.16),ja(a,ie(0,.25,0),1.21,c[i].slice().reverse(),9,.78),l.add("egg",i===3?13238271:16772490,ie(0,.59,0),ie(.34,.57,.34));for(let u=0;u<10;u++){let h=u*fs/10,f=ie(.53*on(h),.9+.12*Je(3*h),.53*Je(h));a.rod(16758594,ie(),f,.033,"taper"),l.add("chip",16775881,f,.09)}return r.flush(),a.flush(),l.flush(),(u,h,f,d)=>{let p=(f?1:d?.85:.63)+h*.37;o.rotation.y=u*.27,o.scale.set(p,.95+.12*Je(2*u+i),p),o.rotation.z=.11*Je(u+i),o.position.y=.13*on(u*1.84+i)}}var j1=ie(0,3,2.65),K1=ie(4,2.75,-1.6),jp=[K1,ie(4,3.4,19),ie(-15,4.1,28),ie(-25,2.7,8),K1];function N3(n,e,t,i,s){let r=im(n,e,8448226,1535628,672351,7,40);I3(n);let o=el(321),a=i(n),l=i(n,!0),c=jp,u=c.slice(1).map((F,D)=>P3(n,i,F,D)),h=["rain bells","ember fans","storm lilies","blue spring"],f=[$p(n,i,ie(-1,3,9),12,0),$p(n,i,ie(-7,4,23),9,4),$p(n,i,ie(-21,2,10),9,9)],d=lm(n,i,ie(-9,4,12),ie(50,10,48),275,9825765,4),p=$1(n,i,16774069);for(let F=0;F<78;F++){let D=fs*F/78,A=F%3===0?6:23+o()*5,z=ie(-10+Je(D)*A,-1,14+on(D)*A),O=1+o()*4;a.add("crown",F%2?3765625:4350070,z,ie(1.6+o(),O,1.7+o()),.1,D,.1);for(let P=0;P<4;P++){let I=z.clone().add(ie(o()*2-1,O*.79,o()*2-1));a.leaf(P%2?2800288:5614960,I,P*2.4,.23+o()*.65,1+o()*2,.28),a.add("chip",8020142,I,ie(.33,.8,.33),0,0,P*.21)}if(F%2)continue;let U=z.clone().add(ie(0,O*.8,0)),X=F%4?16735573:15439924;for(let P=-2;P<=2;P++){let I=U.clone().add(ie(.34*P,.85+o()*.44,o()*.7-.35));a.rod(X,U,I,.11,"taper");for(let V of[-1,1]){let ae=I.clone().add(ie(.29*V,.35+o()*.3,.12));a.rod(X,I,ae,.06,"taper"),l.add("chip",16762516,ae,.063)}}}for(let F=0;F<40;F++){let D=fs*F/40,A=6+o()*4,z=ie(-10+Je(D)*A,o()*.55-1.3,13+on(D)*A);a.add("egg",15495515,z,ie(.55,.18,.58),.25,D,.1),a.add("egg",16764017,z.clone().add(ie(.17,.16,0)),ie(.47,.13,.42),.25,D,.2)}a.flush(),l.flush();let x=new Ft({color:8519663,transparent:!0,opacity:.045,blending:ac,depthWrite:!1}),m=new es(.46,1.85,18,10,1,!0);for(let F=0;F<16;F++){let D=new lt(m,x);D.position.set(8-o()*38,7,o()*34),D.rotation.z=-.32,n.add(D)}let g=s?ie().fromArray(s.pos):j1.clone(),_=s?ie().fromArray(s.origin):g.clone(),v=om(.52,s?.hold),b=s?s.growth.slice():[0,0,0,0],{leg:M=0,t:w=0,bearing:y=Math.atan2(4,16.35),yaw:S=y,side:L=0,thrust:E=0,finish:C=0}=s||{};return s?.pulse!=null&&p.start(c[M].clone().add(ie(0,.45,0)),s.pulse),{snapshot:()=>({leg:M,t:w,bearing:y,yaw:S,side:L,thrust:E,finish:C,pos:g.toArray(),origin:_.toArray(),hold:v.elapsed(),growth:b.slice(),pulse:p.elapsed()}),step(F,D,A){w+=F;let z=c[M+1],O=z?z.clone().sub(g):ie(),U=z?z.clone().sub(_).setY(0).normalize():ie(Je(y),0,on(y)),X=ie(-U.z,0,U.x),P=O.dot(U),I=z&&O.length()<3.35;D.tap&&z&&!I&&(E=.72),E=mr(0,E-F);let V=D.held||E>0,ae=pi(D.y+(V?1:0),-1,1);if(z&&!A){y=$a(y,Math.atan2(U.x,U.z),Bs(3.7,F));let re=pi(P*.35+.26,.6,3.5);L=pi(L+D.x*6.3*F,-re,re),pr(D.x)<.1&&(L*=Math.exp(-1.65*F));let xe=z.clone().sub(_).setY(0).length(),oe=pi(P-ae*F*(V?8.6:5.55),2.45,xe),pe=g.y;g.copy(z).addScaledVector(U,-oe).addScaledVector(X,L),g.y=pe+(z.y+.3*Je(w*1.37)-pe)*Bs(2,F),S=$a(S,y-D.x*.42+(ae<-.1?yn:0),Bs(6,F)),I=g.distanceTo(z)<3.35}else z||(C=Zr(1.1,C+F));sm(t,F,"swim",D.rank,w,g,S,.06*Je(w*2.91),.18*D.x);let ee=rm(e),k=ie(Je(y),0,on(y));e.position.copy(g).addScaledVector(k,-5.35*ee),e.position.y+=2.51*ee;let Q=g.clone().addScaledVector(k,3.3);Q.y+=.94,e.lookAt(Q),r(),!A&&v(F,D,I)&&(p.start(z.clone().add(ie(0,.45,0))),_.copy(g),M++,L=0,E=0),u.forEach((re,xe)=>{b[xe]+=(+(xe<M)-b[xe])*Bs(4,F),re(w,b[xe],xe<M,xe===M)}),f.forEach(re=>re(w)),d(w),p.update(F);let Y=c[M+1];if(!Y)return am("Undertow","Gardens restored \u2022 Returning to shore",C>=1.1);let J=g.distanceTo(Y),ne=J<3.35,Se=M===3,Ee=Se?"Return":"Bloom";return{title:"Undertow",hint:ne?(D.held?"Keep holding ":"Tap ")+Ee+(Se?" to finish":" to wake the "+h[M]):"Hold Swim to reach the "+h[M]+" \u2022 "+Math.ceil(J)+" m",progress:Se?"Final swim":M+" / 3 gardens",action:ne?Ee:"Swim",done:!1}}}}function D3(n,e){let t=mi(n),i=e(t),s=e(t,!0);i.add("egg",1398900,ie(),ie(.91,.34,1.25)),i.add("egg",13041650,ie(0,-.12,.04),ie(.9,.26,1.2));let r=[];for(let h of[-1,1]){i.add("egg",729139,ie(h*.54,.17,.84),ie(.13,.125,.18)),s.add("chip",15989202,ie(h*.56,.26,.89),.062),i.rod(3779237,ie(h*.29,0,.9),ie(h*.57,.12,1.55),.14,"taper");let f=mi(t,ie(h*.46,.04,.1)),d=e(f),p=e(f,!0);for(let x=0;x<12;x++){let m=x/11,g=1.03-.91*m,_=ie(h*1.97*m,-.12*m,-.22*m-.53*m*m);d.add("egg",x%3?2330525:4042662,_,ie(.27,.205-.13*m,g)),x%2===0&&p.add("egg",10289123,_.clone().add(ie(0,.18-.107*m,g*.31)),ie(.081,.037,.104))}d.flush(),p.flush(),r.push({side:f,s:h})}i.flush(),s.flush();let o=[],a=t,l=new es(.065,.09,.55,7),c=new nn({color:2196894});for(let h=0;h<6;h++){a=mi(a,ie(0,0,h?-.52:-1.06));let f=new lt(l,c);f.position.z=-.27,f.rotation.x=yn/2,a.add(f),o.push(a)}let u=e(a,!0);return u.add("egg",16768134,ie(0,0,-.58),ie(.15,.09,.33)),u.flush(),(h,f,d)=>{t.position.copy(h),t.rotation.set(.1*Je(2*f),yn-Bo(d*.75)*yn,.24*on(f*1.3));for(let{side:p,s:x}of r)p.rotation.z=x*.46*Je(3.28*f);o.forEach((p,x)=>{p.rotation.y=.16*Je(f*3.3-x*.5),p.rotation.x=.087*on(f*3-x*.4)})}}function F3(n,e){let t=e(n),i=el(820);for(let a=0;a<108;a++){let l=a%2?1:-1,c=a>34,u=l*((c?32:17)+i()*(c?29:7)),h=i()*171-15,f=i()*3.5+1.6,d=i()*(c?25:16)+7;t.add("taper",a%2?8934477:8542805,ie(u,d*.38,h),ie(f*1.3,d*1.21,f*1.23));for(let p=0;p<5;p++){let x=[10575681,11432784,12615764,16759671,5732427][p];t.add("crown",x,ie(u,d*(.19+p*.192),h),ie(f*(1.3-p*.13),d*.25,f*(1.4-p*.15)))}for(let p=0;p<6;p++){let x=p*2.39996;t.add("crown",p%2?5410921:10929251,ie(u+f*.59*Je(x),d*1.14,h+f*.53*on(x)),ie(f*.47,f*.32,f*.48))}}for(let a=0;a<118;a++){let l=ie(i()*61-30,.16,i()*151-16);t.add("chip",10086877,l,ie(1+i()*3,.083,.35))}t.flush();let s=new lt(new Ui(270,280),new Jl({color:1346967,shininess:74,specular:13762559}));s.rotation.x=-yn/2,s.position.z=53,n.add(s);let r=mi(n),o=e(r,!0);for(let a=0;a<34;a++){let l=ie(i()*91-45,21+i()*15,i()*144);for(let c=0;c<5;c++)o.add("crown",16773084,l.clone().add(ie(c*3,Je(yn*c/4)*1.2,0)),ie(4.5,1.3+i(),3))}return o.flush(),a=>{r.position.x=1.2*Je(a*.37)}}function U3(n,e){let o=[],a=[],l=new Ne;function c(v,b,M,w){o.push(...v,...b,...M),l.setHex(w);for(let y=0;y<3;y++)a.push(l.r,l.g,l.b)}function u(v,b,M,w,y,S,L){let E=[];for(let C=0;C<=8;C++){let F=C*fs/8;E.push([v+w*on(F),b+y*Je(F),M]),C!==0&&(c(E[C-1],E[C],[v,b,M+S],L),c(E[C],E[C-1],[v,b,M-S],L))}}let h=[],f=el(883);e.forEach((v,b)=>{let M=b%2?4:5;for(let w=0;w<M;w++)h.push({p:v,phase:w*fs/M+b*.49,spin:(b%2?1:-1)*(.95+f()*.25),span:.89+.29*f(),radius:3.9+1.8*f(),rise:f()*1.8})});let d=new nn({side:pt,vertexColors:!0});function p(v){let b=new ht;b.setAttribute("position",new Xe(o,3)),b.setAttribute("color",new Xe(a,3)),b.computeVertexNormals(),o.length=a.length=0;let M=new ln(b,d,h.length);return M.name=v,M.instanceMatrix.setUsage(Zn),M.frustumCulled=!1,n.add(M),M}u(0,0,0,.145,.147,.51,16773849),u(0,.076,.324,.117,.122,.203,16773849),u(0,.14,.337,.115,.076,.178,1455943),u(0,.083,.481,.06,.044,.221,16752183);for(let v of[-1,1])c([0,.019,-.205],[v*.088,.038,-.21],[v*.198,.09,-.84],16773849),c([0,.019,-.205],[v*.198,.09,-.84],[0,.037,-.49],10929862);let x=p("Windways terns"),m=[-1,1].map(v=>{let b=[[.06,.02,.14,-.18],[.56,.19,.18,-.13],[.84,.149,.095,-.16],[1.08,.12,-.05,-.255],[1.31,.13,-.32,-.335]];for(let M=1;M<b.length;M++){let[w,y,S,L]=b[M-1],[E,C,F,D]=b[M],A=[v*w,y,S],z=[v*w,y-.055,L],O=[v*E,C,F],U=[v*E,C-.055,D];c(A,O,z,M<4?16773849:1455943),c(z,O,U,M<3?10929862:1455943)}return p("Tern wing")}),g=new vt,_=new nt;return(v,b,M)=>{let w=0;for(let{p:y,phase:S,spin:L,span:E,radius:C,rise:F}of h){if(y.z<M.z-7||y.z>M.z+86)continue;let D=v*L+S,A=C+.43*Je(v*.76+S),z=y.x+on(D)*A,O=y.z+Je(D)*A*.88,U=Bo((7-Math.hypot(z-b.x,O-b.z))/5),X=y.y+.16+F+.58*Je(D+S)+U*3,P=Bo((6-Math.hypot(z-M.x,O-M.z))/4);g.position.set(z,X+mr(0,M.y+2.7-X)*P,O);let I=Math.atan2(-Je(D)*L,.88*on(D)*L);g.rotation.set(-.11*on(D+S)-.14*U,I,Math.sign(L)*.38+.12*Je(D),"YXZ"),g.scale.setScalar(E),g.updateMatrix(),x.setMatrixAt(w,g.matrix);let V=Je(v*9.4+S)*(.032+.27*Bo((Je(D*1.63)-.4)/.6)+.13*U);for(let ae=0;ae<2;ae++)_.makeRotationZ((ae?1:-1)*V).premultiply(g.matrix),m[ae].setMatrixAt(w,_);w++}for(let y of[x,...m])y.count=w,y.instanceMatrix.needsUpdate=!0}}var em=[ie(0,12,18),ie(-4,14,34),ie(1,16,51),ie(5,12,68),ie(-2,14,85),ie(-5,15,101)],tm=ie(-4,15,113);function O3(n,e,t,i,s){let r=im(n,e,3054279,16767404,8832954,20,91),o=F3(n,i),a=em,l=U3(n,a),c=D3(n,i),u=lm(n,i,ie(0,12,55),ie(28,8,112),215,16774859,132),h=s?ie().fromArray(s.pos):ie(0,12,0),f=tm,d=om(.62,s?.hold),{t:p=0,k:x=0,dx:m=0,lean:g=0,boost:_=0,free:v=0,waiting:b=0}=s||{};return{snapshot:()=>({t:p,k:x,dx:m,lean:g,boost:_,free:v,waiting:b,pos:h.toArray(),hold:d.elapsed()}),step(M,w,y){p+=M;let S=a[x]||f,L=S.z-h.z;a[x]&&w.tap&&(_=1.24),_=mr(0,_-M);let E=_>0||w.held,C=S.x-h.x,F=a[x]&&L<=3.91&&Math.hypot(C,S.y-h.y)>=2.14;y||(b=F&&pr(w.x)<.1?b+M:0);let D=b>.65&&E,A=!a[x]||D?pi(C*2,-5,5):-w.x*6.4;if(m+=(A-m)*Bs(7,M),!v&&!y){h.x=pi(h.x+m*M,-11,11),pr(w.x)<.08&&pr(C)<1.65&&(h.x+=C*Bs(2.35,M));let P=S.y+(E||!a[x]?.12:-3.26)+.28*Je(p*1.87);h.y+=(P-h.y)*Bs(E?2.2:1.08,M);let I=Math.hypot(S.x-h.x,S.y-h.y)<2.14,V=5.5+pi(w.y,-1,1)*2.3,ae=a[x]?S.z-(I?0:3.9):S.z-3.5;h.z+=mr(0,Zr(M*V,ae-h.z)),a[x]&&h.z>=S.z-.002&&I&&(x++,b=0,_=mr(_,.52)),d(M,w,!a[x]&&f.z-h.z<4.35)&&(v=.001)}else if(v){let P=Zr(M,2.2-v);v+=P,h.z+=P*4.3}g+=(m*.066-g)*Bs(6,M),sm(t,M,"glide",w.rank,p,h,m*.039,.035*Je(p*3)+(_>0||w.held?-.083:.08),-g),o(p),u(p);let z=f.clone();v?(z.x+=3.5*Je(v*1.8),z.y+=1.75*Je(v*1.12),z.z+=v*4.32):z.y+=.42*Je(p*2.3),c(z,p,v);let O=rm(e);if(e.position.set(h.x*.76,h.y+2.46*O,h.z-6.3*O),S=a[x]||f,e.lookAt(h.x*.65+S.x*.35,h.y+.42,h.z+6),r(),l(p,h,e.position),v)return am("Windways","Windray freed \u2022 Returning to shore",v>=2.2);if(!a[x]){let P=f.z-h.z<4.35;return{title:"Windways",progress:"Rescue",action:P?"Free ray":"Glide",done:!1,hint:P?w.held?"Keep holding to free the windray":"Tap Free ray to finish":"Glide toward the windray beyond the flock"}}let U=S.x-h.x,X;return b>.65?X=w.held?"Keep holding Lift and let the wind carry you":"Stop steering and hold Lift to catch the updraft":pr(U)>1.51?X="Steer "+(U>0?"left":"right")+" toward the seabirds and hold Lift":h.y<S.y-1?X="Hold Lift to climb toward the circling seabirds":h.y>S.y+1.62?X="Glide down toward the lower flock":X="Follow the circling seabirds \u2022 hold Lift",{title:"Windways",hint:X,progress:Math.ceil(f.z-h.z)+" m to ray",action:"Lift",done:!1}}}}function Q1(n,e,t){let i=mi(n),s=e(i),r=mi(i,ie(0,.59,.2)),o=e(r);i.scale.setScalar(t),s.add("egg",1671062,ie(0,.41,0),ie(.29,.28,.43)),s.add("egg",16764259,ie(0,.36,.14),ie(.253,.254,.39)),o.add("egg",16748328,ie(0,.1,0),ie(.253,.25,.26)),o.add("egg",16773831,ie(0,.04,.12),ie(.21,.17,.18)),o.rod(16751126,ie(0,.098,.17),ie(0,.042,.57),.145,"spike");for(let l=-2;l<=2;l++)o.leaf(l%2?16761656:16077629,ie(l*.038,.25,0),yn+l*.43,.88,.42-l*l*.032,.084);let a=[];for(let l of[-1,1]){let c=mi(i,ie(l*.21,.54,0)),u=e(c);o.add("egg",74812,ie(l*.207,.14,.145),ie(.052,.08,.07)),o.add("chip",16776952,ie(l*.236,.173,.188),.021),s.rod(14510371,ie(l*.14,.026,0),ie(l*.1,.31,0),.037),s.add("egg",16286251,ie(l*.14,.036,.069),ie(.056,.037,.137)),s.leaf(1402233,ie(l*.07,.49,-.17),yn+l*.22,1.8,1.14,.095),s.add("egg",16758338,ie(l*.295,.239,-1.2),ie(.065,.033,.08)),u.add("egg",965536,ie(l*.32,0,0),ie(.45,.11,.24));for(let h=0;h<7;h++){let f=ie(l*(.14+h*.085),0,0),d=ie(l*(.29+h*.136),-.03,-.49+h*.06);u.rod(h%2?1127518:2581911,f,d,.084,"spike"),u.add("chip",11862002,f.clone().lerp(d,.54).add(ie(0,.052,0)),.04)}u.flush(),a.push({s:l,side:c})}return o.flush(),s.flush(),(l,c,u,h)=>{i.position.copy(l),i.rotation.y=u;for(let{side:f,s:d}of a)f.rotation.order="YXZ",f.rotation.y=d*(1-h)*1.3,f.rotation.z=d*(-.24+(h*.87+.068)*Je(13*c));r.rotation.y=Je(2.67*c)*.3,r.rotation.x=Je(4.2*c)*.14}}function J1(n,e,t,i){let s=r=>e.clone().add(ie(0,-r,0));n.add("taper",7818040,s(12),ie(.69*t,22.5,.69*t)),n.add("stem",7688249,s(.63),ie(.96*t,1.07,.96*t)),n.add("stem",7317063,s(.1),ie(t,.2,t)),n.add("stem",11585888,s(.04),ie(t*.8,.092,t*.8));for(let r=0;r<18;r++){let o=r*fs/18,a=ie(Je(o),0,on(o)),l=e.clone().addScaledVector(a,t*.93),c=l.clone().add(ie(0,-.42,0));if(n.add("crown",r%3===0?5411399:3505237,c,ie(.81,.46,.85)),n.rod(8144948,s(3.4),c,.41,"taper"),n.leaf(r%2?2392416:8432717,c,o,1.77,1.15,.42),r%3===0){let u=c.clone().add(ie(.45,-2-i()*3,.4));n.rod(4752221,c,u,.068);for(let h=1;h<=5;h++)n.leaf(6860628,c.clone().lerp(u,h/5),o+h*2.4,2.51,.48,.15)}r%3===1&&(n.add("egg",r%2?16739398:16763459,l.clone().add(ie(0,.16,0)),ie(.124,.24,.122)),ja(n,l,.42,[16745313,16764759],5,.98))}}var ex={2:1,4:-1,5:1};function B3(n,e,t,i,s){let r=im(n,e,3904715,16767904,14527625,13,59),o=el(78045),a=i(n),l=i(n,!0),c=[ie(0,0,0),ie(0,1,8),ie(-1,1.95,16),ie(1.2,2.36,24),ie(1.35,3.55,32),ie(-.6,4.18,40),ie(.5,5.1,48)],u=ex,h={};for(let z=0;z<c.length;z++){let O=c[z];if(J1(a,O,z===6?3.5:2.48,o),!u[z])continue;let U=O.clone().add(ie(-u[z]*6.33,.45,0));J1(a,U,2.19,o);let X=mi(n,U),P=i(X,!0),I=i(X);I.add("egg",16751383,ie(),ie(.39,.67,.39)),I.rod(5214536,ie(0,-1.45,0),ie(0,-.29,0),.116,"taper"),ja(I,ie(0,-1.29,0),.9,[4558656,9553991],7,.81),P.add("chip",16771206,ie(0,.24,-.25),ie(.27,.35,.25)),ja(I,ie(0,-.45,0),.67,[16751906,16763977],8,1.18),ja(I,ie(0,.5,0),.52,[4632184,12109632],5,.92),I.flush(),P.flush(),h[z]={q:U,sprout:X}}for(let z=0;z<106;z++){let O=ie((z%2?1:-1)*(12.5+o()*29),-4+o()*16,o()*95-14),U=1.4+o()*3.9;a.add("taper",5849660,O.clone().add(ie(0,-19,0)),ie(U*.66,38,U*.65));for(let X=0;X<6;X++){let P=X*fs/6;a.add("crown",X%2?2456168:4754776,O.clone().add(ie(U*Je(P)*.74,o()*1.6,U*on(P)*.74)),ie(U*.85,.49*U,U*.85))}a.add("crown",z%3?7708227:13737026,O.clone().add(ie(0,U*.46,0)),ie(U,.7*U,U)),l.add("crown",z%2?16768950:16772561,ie(o()*60-30,-9-o()*4,o()*77-13),ie(9,5,5))}let f=c[6].clone().add(ie(-.89,0,1.48));for(let z=0;z<15;z++){let O=fs*z/15;a.add("egg",z%2?11956280:9986873,f.clone().add(ie(.86*Je(O),.15,.86*on(O))),ie(.46,.16,.12),0,O,.14*Je(z))}a.flush(),l.flush();let d=Q1(n,i,1.22),p=Q1(n,i,1.53),x=$1(n,i,16768873),m=lm(n,i,ie(0,4,23),ie(28,16,56),210,16771207,17),g=om(.53,s?.hold),{t:_=0,step:v=0,age:b=0,flight:M=!1,buffered:w=!1,finish:y=0,look:S=0,steer:L=0}=s||{},E=s?s.picked.slice():[];for(let z of E)h[z].sprout.visible=!1;let C=(E.includes(v)?h[v].q:c[v]).clone(),F=C.clone(),D=ie(),A=M&&u[v+1]===L;return M&&D.copy(A?h[v+1].q:c[v+1]),s?.pulse!=null&&x.start(y?f:C,s.pulse),{snapshot:()=>({t:_,step:v,age:b,flight:M,buffered:w,finish:y,look:S,steer:L,picked:E.slice(),hold:g.elapsed(),pulse:x.elapsed()}),step(z,O,U){_+=z;let X=v+1;if(M&&X<6&&b>.77&&O.tap&&(w=!0),!M&&!y&&!U){let ne=g(z,O,!0)||w;if(w=!1,v===6)ne&&(y=.001,x.start(f));else{pr(O.x)>.33&&(L=Math.sign(O.x));let Se=u[X]&&u[X]===L;D.copy(Se?h[X].q:c[X]),S=$a(S,Math.atan2(D.x-C.x,D.z-C.z),Bs(7,z)),ne&&(A=!!Se,M=!0,F.copy(C),b=0)}}if(M){b=Zr(1,b+z);let ne=b*.72+.28*Bo(b);C.lerpVectors(F,D,ne),C.y+=b*(1-b)*11.2,S=$a(S,Math.atan2(D.x-F.x,D.z-F.z),Bs(15,z)),b>=1&&(v=X,M=!1,b=0,C.copy(D),A&&(E.push(X),h[X].sprout.visible=!1),x.start(C),L=0)}y&&(y=Zr(2.34,y+z));for(let[ne,{q:Se,sprout:Ee}]of Object.entries(h))Ee.position.y=Se.y+1.32,Ee.rotation.z=.052*Je(2.1*_+Number(ne)),Ee.rotation.y=.6*Je(1.84*_);let P=Bo(y/1.51),I=f.clone().add(ie(-5+on(_)*3,4+.86*Je(_*2),3+Je(_)*3));I.lerp(f.clone().add(ie(-1.24,0,0)),P),d(f,_,$a(yn,-yn/2,P),.18+.14*Je(_*1.33)),p(I,_,$a(_+yn,yn/2,P),1-P),sm(t,z,M?"jump":"idle",O.rank,_,C,S,M?-.23*Je(b*fs):0);let V=rm(e),ae=M?F.y+(D.y-F.y)*b:C.y,ee=M?D:c[Zr(v+1,6)];e.position.set(C.x*.96,ae+4.65*V,C.z-6.2*V);let k=pi(e.aspect*.2,.09,.32);e.lookAt(C.x+(ee.x-C.x)*k,ae+.65+(M?.85*Je(yn*b):0),C.z+3),r(),m(_),x.update(z);let Q=E.length;if(y)return{...am("Cloudroot","Fern is safe \u2022 Returning to shore",y>=2.34),progress:"Home \u2022 "+Q+" seeds",seeds:Q};let Y=u[v+1],J="Tap Jump for the next crown, or hold to chain jumps";return M?J=A?"Landing on an amber seed":"Landing on crown "+X+" of 6":v===6?J=O.held?"Keep holding to call Fern":"Tap Call to reunite Fern with her parent":Y&&(J=L===Y?"Amber route selected \u2022 tap Jump":"Tap Jump, or steer "+(Y>0?"right":"left")+" first for a seed"),{title:"Cloudroot",progress:(v===6?"Nest":v+" / 6")+" \u2022 "+Q+" seeds",seeds:Q,hint:J,action:v===6?"Call":"Jump",done:!1}}}}var Zt=(n,e,t)=>Number.isFinite(n)&&n>=e&&n<=t,pf=(n,e)=>Number.isInteger(n)&&Zt(n,0,e),nm=n=>Array.isArray(n)&&n.length===3&&[0,1,2].every(e=>Zt(n[e],-150,150)),tx=(n,e)=>n===null||e&&Zt(n,0,.89);function k3(n){if(!pf(n.leg,4)||!nm(n.pos)||!nm(n.origin)||!Zt(n.pos[1],2,5)||!Zt(n.bearing,-100,100)||!Zt(n.yaw,-1e6,1e6)||!Zt(n.side,-3.5,3.5)||!Zt(n.thrust,0,.72)||n.hold>=.52||!Zt(n.finish,0,1.1)||!tx(n.pulse,n.leg>0)||!Array.isArray(n.growth)||n.growth.length!==4||!Array.from(n.growth).every((a,l)=>Zt(a,0,l<n.leg?1:0)))return!1;let e=ie().fromArray(n.pos),t=ie().fromArray(n.origin);if(n.leg?t.distanceTo(jp[n.leg])>=3.35:!t.equals(j1))return!1;if(n.leg===4)return e.equals(t)&&!n.hold;let i=jp[n.leg+1],s=i.clone().sub(t).setY(0),r=s.length();s.normalize();let o=e.sub(t);return!n.finish&&Zt(o.dot(s),-1e-6,r-2.45+1e-6)&&pr(o.z*s.x-o.x*s.z-n.side)<1e-6}function z3(n){if(!pf(n.k,6)||!nm(n.pos)||!Zt(n.pos[0],-11,11)||!Zt(n.pos[1],8,17)||!Zt(n.dx,-6.4,6.4)||!Zt(n.lean,-.43,.43)||!Zt(n.boost,0,1.24)||!Zt(n.waiting,0,n.t)||n.hold>=.62||!Zt(n.free,0,2.2))return!1;let e=n.pos[2],t=n.k?em[n.k-1].z-.002:0;if(n.k<6)return!n.free&&!n.hold&&Zt(e,t,em[n.k].z);let i=e-mr(0,n.free-.001)*4.3;return Zt(i,t,tm.z-3.5+1e-6)&&(!n.free&&!n.hold||i>=tm.z-4.35-1e-6)}function H3(n){return!pf(n.step,6)||typeof n.flight!="boolean"||typeof n.buffered!="boolean"||![-1,0,1].includes(n.steer)||!Zt(n.look,-yn,yn)||!Zt(n.finish,0,2.34)||!Zt(n.age,0,1)||n.hold>=.53||!tx(n.pulse,n.step>0)||!Array.isArray(n.picked)||n.picked.length>3||(n.flight?n.step>=6||n.age>=1:n.age!==0)||n.buffered&&(n.flight?n.age<=.77||n.step>=5:n.step===0||n.step===6)||n.finish&&n.step!==6?!1:Array.from(n.picked).every((e,t)=>pf(e,n.step)&&Object.hasOwn(ex,e)&&(!t||n.picked[t-1]<e))}function cm(n,e){return!e||typeof e!="object"||Array.isArray(e)||e.version!==1||e.id!==n||!Zt(e.t,0,1e9)||!Zt(e.hold,0,.62)||typeof e.held!="boolean"||!Zt(e.x,-1,1)?!1:n==="reef"?k3(e):n==="wind"?z3(e):n==="cloud"?H3(e):!1}function nx(n,e,t,i,s){let r={reef:N3,wind:O3,cloud:B3};if(!Object.hasOwn(r,n))throw new RangeError("Unknown expedition "+n);if(s!=null&&!cm(n,s))throw new RangeError("Invalid expedition snapshot");i.root.parent!==e&&e.add(i.root);let o=r[n](e,t,i,L3(),s),{x:a=0,held:l=!1}=s||{},c=s&&(n==="wind"?s.free===2.2:s.finish===(n==="reef"?1.1:2.34)),u;return{snapshot:()=>({version:1,id:n,x:a,held:l,...o.snapshot()}),step(h,f={}){return u?.done||(c||!h&&!f.tap?u=o.step(0,{x:a,y:0,held:l,rank:f.rank},!0):(a=pi(f.x||0,-1,1),l=!!f.held,u=o.step(h,{y:0,...f,x:a,held:l},!1))),u}}}var Ei=["legs","fins","armor","wings"],fm=["trails","water","hunters","heights"],ix={reef:1,wind:3,cloud:0},Dc=n=>n.reduce((e,t)=>e+t,0),dm=()=>[12,12,12,12],sx=()=>[0,0,0,0],rx=n=>Math.imul(n,1664525)+1013904223>>>0;function pm(n=Math.floor(Math.random()*4294967296)){return{seed:n>>>0,born:dm(),exposure:sx(),records:[]}}function hm(n,e){return Array.isArray(n)&&n.length===Ei.length&&n.every(e)}var um=n=>hm(n,e=>Number.isInteger(e)&&e>=1)&&Dc(n)===48;function G3(n){return n&&Number.isInteger(n.seed)&&n.seed>=0&&n.seed<=4294967295&&um(n.born)&&hm(n.exposure,e=>Number.isFinite(e)&&e>=0&&e<=30)&&Array.isArray(n.records)&&n.records.length<=3&&n.records.every(e=>e&&Number.isInteger(e.gen)&&e.gen>=2&&e.gen<=4&&Ei.includes(e.followed)&&(!e.sibling||Ei.includes(e.sibling))&&[...fm,"mixed"].includes(e.habitat)&&um(e.born)&&um(e.young)&&hm(e.survivors,(t,i)=>Number.isInteger(t)&&t>=0&&t<=e.born[i]))}function tl(n){return G3(n.population)||(n.population=pm(n.time*1e3+n.gen*9137>>>0)),n.gen<4&&!Ei.some((e,t)=>n.rank[e]<3&&n.population.born[t]>=2)&&(n.population.born=dm()),n.population}function ox(n,e,t,i,s=0){if(n.gen>=4||n.won)return;let r=(n.population||tl(n)).exposure,o=t?1:i>=1.6?3:0;e>0&&(r[o]=Math.min(o===0?14:30,r[o]+e*(t?1.36:o===3?1.16:.47))),s>0&&(r[2]=Math.min(30,r[2]+s*5))}function mm(n){let e=(n.population||tl(n)).exposure,t=Math.max(...e);return t<.35?"mixed":fm[e.indexOf(t)]}var V3=[[.88,.39,.48,.61],[.4,.91,.43,.54],[.6,.49,.92,.54],[.56,.44,.38,.9]];function W3(n){let e=Dc(n);if(!e)return dm();let t=n.map(o=>44*o/e),i=t.map(o=>1+Math.floor(o)),s=Ei.map((o,a)=>a).sort((o,a)=>t[a]%1-t[o]%1),r=48-Dc(i);for(let o=0;o<r;o++)i[s[o]]++;return i}function gm(n,e=""){let t=tl(n),i=t.exposure.slice();Object.hasOwn(ix,e)&&(i[ix[e]]+=52);let s=Math.max(...i)<.35?0:Dc(i),r=Ei.map((x,m)=>s?(i.reduce((g,_,v)=>g+_*V3[v][m],0)+1.2)/(s+2):.6),o=t.born.map((x,m)=>Math.round(x*r[m])),a=Ei.map((x,m)=>m).filter(x=>o[x]&&n.rank[Ei[x]]<3);a.sort((x,m)=>r[m]-r[x]||o[m]-o[x]);let l=a.shift(),c=rx(t.seed)/4294967296*Dc(a.map(x=>o[x])),u=a.find(x=>(c-=o[x])<0),h=[l,u].filter(x=>x!==void 0).map(x=>Ei[x]),f=Math.max(...i),d=i.indexOf(f),p=f<.35||r[d]<Math.max(...r)?"mixed":fm[d];return{options:h,habitat:p,born:t.born.slice(),survivors:o,young:W3(o)}}function nl(n){let e=n.population?.records?.at(-1);if(!e?.sibling||e.gen!==n.gen)return n.rank;let t={...n.rank};return t[e.followed]=Math.max(0,t[e.followed]-1),t[e.sibling]=Math.min(3,t[e.sibling]+1),t}function ax(n,e,t){let{options:i,...s}=gm(n,t);if(!i.includes(e))return!1;let r=n.population;return r.records.push({...s,gen:n.gen+1,followed:e,sibling:i.find(o=>o!==e)||""}),r.seed=rx(r.seed),r.born=s.young.slice(),r.exposure=sx(),n.rank[e]++,!0}var X3=[[0,4.5],[-4.7,-1.1],[4.4,-2.6]],gr=[[-24,5.5],[19,6.5]],ds=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]),lx=n=>Number.isFinite(n)&&n>=0&&n<=1,xm=(n,e)=>Math.min(1,n+e),ko=n=>n.gen===2?"rain":n.gen===3?"wind":"",Fc=n=>n.gen===2?X3:gr,_m=n=>n.gen===2?"Pond lilies":"Windfall pods";function mf(n,e=!1){if(!ko(n)){delete n.forage;return}let t=n.forage;if((e||!t||t.gen!==n.gen||typeof t.trail!="boolean"||typeof t.shared!="boolean"||!Number.isInteger(t.index)||t.index<-1||t.index>=Fc(n).length||!lx(t.progress)||!lx(t.reach)||t.index===-1&&(t.progress||t.reach||t.shared))&&(n.forage={gen:n.gen,trail:e,shared:!1,index:-1,progress:0,reach:0}),n.gen===3){let i=n.forage;(!Number.isInteger(i.fallen)||i.fallen<0||i.fallen>3)&&(i.fallen=0),i.index>=0&&(i.tree=i.index,i.progress===1&&(i.fallen|=1<<i.tree))}if(n.gen===3&&![0,1].includes(n.forage.tree)){let i=ds(n.pos,gr[1]),s=ds(n.pos,gr[0]);n.forage.tree=i+(n.hunters[0].hp>0?19:0)<s?1:0}}var Kr=n=>!!(ko(n)&&n.forage&&!n.forage.shared&&!n.won);function cx(n,e){return Kr(n)?(n.track="",n.forage.trail=e,!0):!1}function ym(n){return Kr(n)&&n.gen===3&&n.forage.trail&&n.track!=="star"&&(n.forage.index===-1||n.forage.progress===1)}function vm(n){if(!ym(n))return!1;let e=n.forage;e.tree=1-e.tree;let t=!!(e.fallen&1<<e.tree);return e.index=t?e.tree:-1,e.reach=e.progress=t?1:0,!0}function gf(n){if(!Kr(n)||!n.forage.trail||!Number.isInteger(n.forage.index)||n.forage.index>=Fc(n).length)return null;let e=Fc(n),t=n.forage,i=n.gen===2,s=t.index;!i&&s<0&&(s=t.tree===1?1:0),s<0&&(s=e.reduce((a,l,c)=>ds(l,n.pos)<ds(e[a],n.pos)?c:a,0));let r=i?t.progress===1?"Share":"Float":t.progress===1?"Crack":"Call",o=i?"Float beside a pink lily. Share its seeds when it opens.":"Call your sibling beneath a wind tree. Crack the fallen pod for Pip.";return[e[s],i?_m(n):s?"Eastern bank":"Western grove",r,o,s]}var Ai=n=>Number.isInteger(n?.[4]);function ux(n){let e=gf(n);return!e||ds(n.pos,e[0])>2.48||n.forage.index!==-1||n.track==="star"?!1:(n.forage.index=e[4],!0)}function bm(n){let e=n.forage;if(!Kr(n)||!e.trail||n.track==="star"||e.index===-1||n.gen!==3||e.progress===1)return null;let[t,i]=gr[e.index];return[t+(n.pos[0]>t?-1.05:1.05),i-1.05]}function hx(n,e,t,i,s){let r=n.forage;if(!Kr(n)||r.index<0)return;let o=Fc(n)[r.index],a=nl(n),l=!r.trail||n.track==="star"||ds(n.pos,o)>2.6;if(n.gen===2){if(l||s)return r.index=-1,r.progress=0,"closed";if(r.progress===1||ds(t,o)>3.8)return;if(r.progress=xm(r.progress,e/(n.rank.fins||a.fins?1.25:2.35)),r.progress===1)return"open"}else if(r.progress<1){if(!r.progress&&r.reach<1){if(l){r.index=-1,r.reach=0;return}if(ds(i,bm(n))>1.5)return;if(r.reach=xm(r.reach,e/(a.wings||a.legs?.88:1.6)),r.reach===1)return"shake"}else if(r.progress=xm(r.progress,e/.95),r.progress===1)return r.fallen|=1<<r.index,"landed"}}function fx(n){if(!ko(n))return[];let e=n.forage;return Fc(n).map(([t,i],s)=>{let r=e?.index===s;return n.gen===2?{x:t,z:i,open:r&&!e.shared?e.progress:0}:{x:t,z:i,drop:r?e.shared?2:e.progress:e?.fallen&1<<s?1:0}})}function Mm(n){let e=gf(n);if(!e||n.forage.progress!==1||ds(n.pos,e[0])>2.48)return null;let t=e[0],i=Math.atan2(t[0]-n.pos[0],t[1]-n.pos[1]);return{seasonal:!0,p:t,a:i,side:[t[0]-1.24*Math.cos(i),t[1]+1.24*Math.sin(i)],elapsed:0}}function dx(n,e,t,i){let s=n.forage;if(!Kr(n)||!s.trail||s.progress!==1||ds(n.pos,e.p)>2.5)return"stop";if(ds(t,e.p)>1.95)return"wait";e.elapsed+=i;let r=n.gen===2?1.68:n.rank.armor||nl(n).armor?1.35:2.55;if(e.elapsed<r)return"eat";s.shared=!0,s.trail=!1,n.meals=Math.min(3,n.meals+2),n.hp=Math.min(100,n.hp+22);let o=n.gen===2?1:3,a=n.population.exposure;return a[o]=Math.min(30,a[o]+16),"done"}var Gi={reef:{name:"Undertow",at:[0,10],tip:"Restore three coral gardens"},wind:{name:"Windways",at:[34,18],tip:"Follow the seabirds to a stranded windray"},cloud:{name:"Cloudroot",at:[-34,-18],tip:"Leap to the nest and call Fern"}},ks={legs:["Spring legs","Longer strides save breath on land. In water, long legs drag."],armor:["Stone plates","Thick plates soften bites and support a stronger jaw. Their weight slows a sprint."],fins:["Tide fins","Broad fins help you swim and heal in water. On land, they slow your stride."],wings:["Wind sails","Sails extend a bound and speed up a sprint. Running takes more breath."]},q3=[[-14,-16],[15,-22],[0,-38]],Y3=[[-10,21],[12,27]],il=[0,38],Qr=[[17,13],[-20,-12],[6,-32],[-36,11],[37,-8]],zs={east:[54,-19],west:[-54,-19]},Ut=(n,e)=>Math.hypot(e[0]-n[0],e[1]-n[1]),Ri=(n,e=0,t=1)=>Math.min(t,Math.max(e,n));function sl(n){return{version:1,population:pm(n),pos:[0,17],heading:Math.PI,hp:100,breath:100,gen:1,meals:0,star:0,rank:{legs:0,fins:0,wings:0,armor:0,star:0},eaten:[],trips:[],taught:[],track:"",finish:"",seeds:0,wood:0,towers:0,time:0,tide:0,route:"",charted:!1,swam:!1,won:!1,kills:0,ward:0,hunters:Qr.map(e=>({pos:[...e],hp:100,attack:0,cool:0})),notes:0}}function px(n){let e=t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)&&Math.hypot(...t)<72;return n?.version===1&&e(n.pos)&&Array.isArray(n.hunters)&&n.hunters.length===Qr.length&&n.hunters.every(t=>e(t.pos)&&Number.isFinite(t.hp))&&Object.keys(sl(0).rank).every(t=>Number.isInteger(n.rank?.[t])&&n.rank[t]>=0&&n.rank[t]<=3)&&Array.isArray(n.eaten)&&Array.isArray(n.trips)&&n.trips.every(t=>Object.hasOwn(Gi,t))&&[n.time,n.gen,n.star,n.hp,n.meals,n.tide,n.towers,n.wood].every(Number.isFinite)&&n.star>=0&&n.star<=3&&Number.isInteger(n.gen)&&n.gen>=1&&n.gen<=4&&Object.keys(ks).reduce((t,i)=>t+3-n.rank[i],0)>=4-n.gen&&n.meals>=0&&n.meals<=3&&Number.isInteger(n.towers)&&n.towers>=0&&n.towers<=2&&Number.isInteger(n.wood)&&n.wood>=n.towers&&n.wood<=Math.min(2,n.towers+1)&&(!n.taught||Array.isArray(n.taught)&&n.taught.every(t=>xf(n).includes(t)))&&(!n.route||Object.hasOwn(zs,n.route))}function Sm(n,e){let t=-1,i=1/0;return e.forEach((s,r)=>{let o=Ut(n.pos,s);!n.eaten.includes(r)&&o<i&&(i=o,t=r)}),t}function xf(n){return n.star===3?[...n.trips,"star"]:n.trips}var rl=n=>n==="star"?"Starfall Grove":Gi[n].name,ol=n=>n==="east"?"Dawn Spires":"Moonwood";function mx(n){return n.gen>=4?"":xf(n).find(e=>!n.taught?.includes(e))||""}function al(n){return n.gen<4&&(n.meals>=3||n.huntMedal===!0||!!mx(n))}function ll(n,e,t=n.track){return n.route?[zs[n.route],ol(n.route),"Call","Reach high ground and call Pip when the family is together."]:t==="star"&&n.star<3?[q3[n.star],"Starfall Grove","Sing","Stand by the next flower and sing to open it."]:n.won?null:n.gen<4?gf(n)||[e[Sm(n,e)],["","Pip is hungry","Along the water\u2019s edge","A growing family"][n.gen],"Feed","Share ripe sunfruit with Pip or explore a new habitat."]:n.towers<2?n.wood>n.towers?[il,"Return to the village","Build","Carry the reeds to the village and build a tower."]:[Y3[n.wood],"Gather reeds","Gather","Collect a bundle of reeds for the next tower."]:n.charted?[il,"The Long Tide","Escape","Choose an escape route at the village."]:[il,"Read the tide","Watch","Watch the water from the village towers."]}function wm(n){return n.won?4:n.gen<4?0:n.towers<2?1:n.charted?3:2}function gx(n,e){return wm(n)!==3||!Object.hasOwn(zs,e)||n.route?!1:(n.route=e,n.tide=0,n.track="",!0)}function xx(n){return n.huntMedal||n.meals>=3?"":mx(n)}function _x(n){return gm(n,xx(n))}function yx(n,e){if(!Object.hasOwn(ks,e)||!al(n)||n.rank[e]>=3)return!1;let t=xx(n);return ax(n,e,t)?(n.forage?.shared&&(n.population.records.at(-1).food=n.gen===2?"lily":"pod"),n.huntMedal?n.huntMedal=!1:n.meals>=3?n.meals=0:n.taught=[...n.taught||[],t],n.gen++,n.breath=n.hp=100,mf(n,!0),n.gen===4&&(n.meals=0),n.hunters.forEach((i,s)=>{i.hp<=0&&Ut(n.pos,Qr[s])>6&&Object.assign(i,{hp:100,pos:[...Qr[s]],attack:0,cool:2,stun:0,lunge:0,alert:0,death:0})}),!0):!1}function vx(n,e,t=0){return e==="cloud"&&(n.seeds=Math.max(n.seeds,t)),!Gi[e]||n.trips.includes(e)?!1:(n.trips.push(e),n.hp=n.breath=100,!0)}function bx(n,e,t=!1){return!e||e.hp<=0||Ut(n.pos,e.pos)>3.05||!t&&n.breath<10?0:(t||(n.breath-=10),e.hp=Math.max(0,e.hp-(t?33:26)-n.rank.armor*5),e.hp?1:(e.attack=0,n.kills++,2))}function Mx(n,e){n.route&&(n.tide=Ri(n.tide+e/28))}function Sx(n,e){return n.won||!n.route||!e||Ut(n.pos,zs[n.route])>3||Ut(n.pos,e)>4?!1:(n.finish=n.route,n.route="",n.won=!0,n.track="",n.tide=0,!0)}var je=(n,e,t="",i=!1)=>'<button data-go="'+n+'" class="'+(i?"sun":"")+'">'+e+(t?"<small>"+t+"</small>":"")+"</button>",Z3=["Raise four generations","Build both watchtowers","Read the tide","Reach high ground"];function Tm(n){let e=wm(n),t=["Generation "+n.gen+" / 4",n.towers+" / 2 towers",n.charted?"Seen from the watchtower":"Watch from the village",n.route?"Call Pip on the ridge":"Choose one ridge"];return'<ol class="chapters">'+Z3.map((i,s)=>'<li class="'+(s<e?"done":s===e?"current":"")+'"><b>'+(s<e?"\u2713":s+1)+"</b><div>"+i+"<small>"+(s<e?"Complete":t[s])+"</small></div></li>").join("")+"</ol>"}function Uc(n,e){let t=ll(n,e,"");if(!t)return"You saved Pip. Explore freely or view the ending.";if(Ai(t)){let i=n.forage.progress===1?n.gen===2?"Share the seeds before the lily closes.":"Crack the fallen pod for Pip.":t[3];return t[1]+". "+i+" This can feed Pip twice."}return n.gen<4?"Generation "+n.gen+" of 4. Pip needs "+["three more meals","two more meals","one more meal"][n.meals]+" to grow. Finishing a new adventure can also sustain a generation.":t[3]}function wx(n,e,t){let i={cell:"Feed on three golden clusters in each pool. Hold Swim while steering to move faster. Blue plankton protects you from a sting.",orbit:"Steer to each world and scan inside its ring. After four scans you will return to the coast.",star:"Find three tall flowers and sing beside each one. Their petals open in response to your call.",reef:"Swim to each of three gardens and use Bloom. Follow the beacon home and use Return. You can hold the action button.",wind:"Follow the circling seabirds. Hold Lift in the updrafts, then use Free ray.",cloud:"Jump between the crowns. When you reach the nest, use Call to bring Fern home."},s=e==="shore"&&n.track==="star"?"star":e;return'<div class="nextstep"><strong>'+(e==="title"?n.won?"Your family is safe":"Get Pip to high ground":s==="shore"?"Your next step":s==="cell"?"Begin as a cell":s==="orbit"?"Orbital survey":rl(s))+"</strong><p>"+(i[s]||(e==="title"&&n.gen===1&&!n.meals&&!n.trips.length?"Start on shore with Pip or begin life in the tidal pools. The water rises when you choose a ridge.":Uc(n,t)))+"</p></div>"+Tm(n)+"<p><strong>Find your way.</strong> Use WASD or the left stick. Drag to look. Press Q or tap Follow to face your destination. Hold \u2191 or Follow for help walking there. Open the map with M.</p><p><strong>Care for Pip.</strong> Find orange sunfruit. Press E or tap Feed and wait while Pip eats. If danger approaches, step away to leave the fruit for later. Press R or tap Call Pip to bring Pip close.</p><p><strong>Seasonal food.</strong> During the rains, stop beside a lily and choose Float. Stay still until it opens, then Share. In the wind, Call your sibling under a golden pod and Crack it after it falls. Each find can replace two meals. Switch back to sunfruit on the map.</p><p><strong>First swim.</strong> Swim together in the pond to prepare for the Long Tide. If Pip hesitates later, call or wait nearby. Families with tide fins can enter the water right away.</p><p><strong>Natural selection.</strong> Young are born with different traits. Broad fins help in the pond, long legs on the open shore and sails on windy slopes. Thick plates help where hunters stalk the family.</p><p><strong>Follow a descendant.</strong> Share three meals or complete a new habitat. Choose which survivor to follow. Your sibling travels beside you with a different trait. Open the Family journal on the Map or press J to see how the population changed.</p><p><strong>Watch the banks.</strong> Hunters hear running and smell food. Walk quietly with Brace (B or right click) or slip into deep water. When one crouches, move aside or brace just before it lunges. Bite with F or left click. Hold Shift or Run to sprint. Press Space or double-tap Run for a short bound on land.</p><p><strong>The Long Tide.</strong> Bring reeds to the village twice to build the towers. Watch the water, choose one ridge, then call Pip at the top. If a path floods, swim or climb around it.</p><p><strong>Saved games.</strong> Pause with P or the pause button. Choose Saved games to name a new save, load a family or delete a save. Continue follows your latest autosave on this device.</p>"+je("back","Got it","",!0)}function Tx(n){if(!Kr(n))return"";let e=ym(n)?n.forage.tree?je("other-grove","Cross to the western grove","A quieter trail beyond the pond."):je("other-grove","Take the eastern trail",n.hunters[0].hp>0?"A Bankstalker hunts near this tree.":"The den by this tree is empty."):"";return n.forage.trail&&n.track!=="star"?e+je("fruit-trail","Find sunfruit"):je("season-trail","Find "+_m(n).toLowerCase(),n.gen===2?"Look for pink buds in the pond.":"Look for a golden pod in the trees.")}function Ex(n){let e=xf(n),t={star:"Lantern call",reef:"Deep water",wind:"Windy slopes",cloud:"Long climbs"},i=r=>r==="star"?je(r,"Starfall Grove <span>"+n.star+" / 3</span>","Sing to three flowers \xB7 Lantern call"):je(r,Gi[r].name,Gi[r].tip+" \xB7 "+t[r]),s=e.map(r=>'<div class="earned"><div><b>\u2713 '+rl(r)+"</b><small>"+t[r]+"</small></div>"+(r==="star"?"":je("replay-"+r,"Replay"))+"</div>").join("");return'<div class="divider">Other habitats</div>'+(e.length<4?'<p class="aside">'+(n.gen<4?"A first visit can support a generation. Pip keeps any meals you shared.":"Optional. Your family can finish the story without these.")+"</p>":"")+["star",...Object.keys(Gi)].filter(r=>!e.includes(r)).map(i).join("")+s+(n.towers===2?je("orbit","Orbital survey","Optional journey \xB7 Observe four worlds from space."):"")}function Ax(n,e,t,i){let[s,r,o]=e,a=i?"Hold Follow":"Hold \u2191",l=i?"Tap "+o:"Press E";if(Ai(e)){let d=n.forage,p=n.gen===2;return t?d.progress===1?[p?"The lily has opened":"A fallen pod",l+(p?" to feed Pip the seeds.":" to open the husk for Pip."),""]:d.index!==-1?[p?"The water is settling":"Your sibling answers",p?"Stay still while the petals unfold.":"Watch the branch above your sibling.",""]:[r,l+(p?" and stay still beside the bud.":" to bring your sibling over."),""]:[p?"The rains have come":r,a+" to find "+(p?"a pink pond lily.":"a golden seedpod."),""]}let c={Feed:"share sunfruit",Sing:"sing to the flower",Gather:"gather reeds",Build:"build the "+(n.towers?"tide mill":"watchtower"),Watch:"look out over the water",Escape:"choose a ridge",Call:"call Pip to safety"},u={Feed:"a sunfruit shrub",Sing:"the next flower",Gather:"the reed beds",Build:"the village",Watch:"the watchtower",Escape:"the village",Call:"the ridge"},h=o==="Feed"?["Pip is hungry","Pip is growing","One more meal"][n.meals]:r,f=t?l+" to "+c[o]+".":a+" to find "+u[o]+".";return[h,f,""]}var{atan2:zo,cos:_r,exp:Em,hypot:cl,max:Oc,min:Am,PI:K3,sin:ps}=Math,xr=(n,e,t)=>Am(t,Oc(e,n)),Rx=n=>zo(ps(n),_r(n)),Q3={};function Cx(n,e,t,i){let s=[[4.35,13.4],[-16,-5.1],[15,-8.6]],r=n.map((c,u)=>{let h=s[u]||[20*ps(u*2.4),20*_r(u*2.4)],f=[.88,1.01,.95][u%3];return c.root.scale.setScalar(f),{animal:c,scale:f,p:e.resolve(...h),yaw:zo(h[1],-h[0]),speed:0,lean:0,pitch:0,alert:0,side:u%2?-1:1,clock:u*4.73,blocked:0}}),o,a;function l(c,u,h,f){let d=ps(h)*f,p=_r(h)*f;for(let x of[.93,-.86,.44,-.4,0]){let m=c+d*x,g=u+p*x,_=e.resolve(m,g);c+=_[0]-m,u+=_[1]-g}return[c,u]}return function(u,h,f,d,p,x,m){for(let D of r)D.animal.root.visible=f==="shore";if(f!=="shore"){o=a=void 0;return}let g=xr(u,0,.075),[_,v]=d.pos,b=p.position,M=b.x-_,w=b.z-v,y=M*M+w*w,S=(_-(o??_))/(g||1),L=(v-(a??v))/(g||1),E=cl(S,L),C=E<15?.42:0;o=_,a=v;let F=[[_,v,2.18,5.3]];for(let D of[x,m]){let{position:A,scale:z,visible:O}=D.root;O&&F.push([A.x,A.z,1.02+z.x,4.4])}for(let D of d.hunters||[])D.hp>0&&F.push([...D.pos,2.3,6.2]);for(let D=0;D<(d.towers||0);D++)F.push([D?3.1:-3.1,38,2.8,4.1]);for(let[D,A]of r.entries()){let ne=function(de,_e,Ae,G){let be=X-de,ge=P-_e,Re=cl(be,ge);if(Re>=Ae)return;let Le=1-Re/Ae,Ue=G*Le*Le;Q+=Ue*(Re>.001?be/Re:A.side),Y+=Ue*(Re>.001?ge/Re:0),J=Oc(J,Le)},ye=function(de,_e,Ae){let G=De-de,be=Ce-_e,ge=cl(G,be);if(ge>=Ae)return;let Re=Am(Ae-ge,Fe);De+=Re*(ge>.001?G/ge:ps(Me)),Ce+=Re*(ge>.001?be/ge:_r(Me))},{animal:z,p:O,scale:U}=A,[X,P]=O,I=cl(X,P);A.clock+=g;let V=A.clock%(12.8+D*1.31),ae=zo(X,P)+K3/2,ee=17.2+2.67*ps(.32*A.clock+D)+D*1.55,k=ae+xr((I-ee)*.38,-1.29,1.29)+.2*ps(A.clock*1.21),Q=ps(k),Y=_r(k),J=0;for(let[de,_e,,Ae]of F)ne(de,_e,Ae,7);for(let de of r)de!==A&&ne(...de.p,3.8,8);if(i(O,d.pos)<7.5){let de=xr(((X-_)*S+(P-v)*L)/(S*S+L*L||1),0,C);if(de>0&&E>.05){ne(_+S*de,v+L*de,3.7,8);let _e=((X-_)*L-(P-v)*S)/E,Ae=Math.sign(_e)||A.side,G=xr((3.95-Math.abs(_e))*.48,0,1.48);Q+=Ae*L*de*G,Y-=Ae*S*de*G}}let Se=xr(((X-_)*M+(P-v)*w)/(y||1),0,1);ne(b.x,b.z,3.95,8),Se>0&&Se<1&&ne(_+M*Se,v+w*Se,2.34,6),I<13.65&&ne(0,0,14.1,38);let Ee=zo(Q,Y),re=U*(1.65+.13*A.speed),xe=X+re*ps(Ee),oe=P+re*_r(Ee),pe=e.resolve(xe,oe),Z=pe[0]-xe,ce=pe[1]-oe,se=cl(Z,ce);A.blocked=Oc(0,A.blocked-g);let H=Ee;if(se>.003){let de=zo(Z,ce);A.blocked||(A.side=Math.sign(Rx(Ee-de))||A.side),A.blocked=.66,H=de+A.side*1.34}A.alert=Oc(A.alert-g*.41,J);let W=A.alert>.25,te=!W&&V>8.2+D*1.31,le=Rx(H-A.yaw),ve=xr(le,-1,1)*(W?6.3:3.1),Me=A.yaw+(te?0:ve*g),B=te?0:W?3.9+Am(1.7,A.alert*2):1.62+.21*ps(A.clock*1.35);A.speed+=(B*Oc(.12,_r(le))-A.speed)*(1-Em(-g*(W?11:6)));let De=X+ps(Me)*g*A.speed,Ce=P+_r(Me)*g*A.speed,Fe=g*(C?xr(E+2,7.4,11.4):7.4);for(let[de,_e,Ae]of F)ye(de,_e,Ae);for(let de of r)de!==A&&ye(...de.p,1.11*(U+de.scale));let He=cl(De-X,Ce-P);He>Fe&&(De=X+(De-X)*Fe/He,Ce=P+(Ce-P)*Fe/He);let ue=l(De,Ce,Me,U);i(ue,O)<=Fe+g*.7+1e-4&&(A.p=ue,A.yaw=Me);let Oe=i(O,A.p)/(g||1),N=e.ground(...A.p)<(d.tide||0)*3-.37,T=ps(A.yaw)*.55*U,$=_r(A.yaw)*.55*U,Te=(de,_e)=>e.ground(A.p[0]+de,A.p[1]+_e),we=N?0:zo(Te(T,$)-Te(-T,-$),1.1*U),Pe=N?0:zo(Te($,-T)-Te(-$,T),1.1*U);A.pitch+=(-xr(we,-.48,.48)-A.pitch)*(1-Em(-16*g)),A.lean+=(xr(Pe,-.27,.27)-A.lean)*(1-Em(-14*g)),t(z,A.p),z.root.rotation.set(A.pitch,A.yaw,A.lean,"YXZ");let Be=Oe>2.94?"run":Oe>.24?"walk":te?"feed":"idle";z.update(g,Be,Q3,h)}}}var{min:_f,max:yf,sin:Lx,cos:Ix}=Math;function Rm(){return{boost:0,span:0,turn:0,flash:0,settle:0,pace:0,braced:0}}var Bc=n=>Number.isFinite(n)?_f(3,yf(0,n)):0;function Px(n,e,t,i){let s=Bc(n?.legs),r=Bc(n?.fins),o=e?3.65*(.64+.2*r)-.1*s:3.65+.54*s-.11*r;if(i)return{speed:o*.48,breath:-4};if(!t)return{speed:o,breath:14};let a=Bc(n?.wings),l=Bc(n?.armor),c=o*(1.7+.09*a-.075*l),u=-13+s-a+(Bc(n?.star)>1?3:0);return{speed:c,breath:u}}function Nx(n,e,t,i){return n.boost||n.settle||e.breath<16?!1:(e.breath-=16,n.turn=t,n.span=n.boost=.5+.04*e.rank.legs+.08*e.rank.wings,n.pace=(i?6.45:4.35)+.52*e.rank.legs,e.heading=t,!0)}function Dx(n,e,t,i){if(n.flash=yf(0,n.flash-t),n.settle=n.settle-t<1e-9?0:n.settle-t,!n.boost)return 0;let s=_f(n.boost,t);for(let o=s;o>0;o-=.026){let a=_f(o,.026)*n.pace;e.pos=i(e.pos,Lx(n.turn)*a,Ix(n.turn)*a)}n.boost-=s,n.boost<1e-9&&(n.boost=0,n.settle=yf(0,.26-(t-s)));let r=n.boost/n.span;return 4*r*(1-r)*(.43+.115*e.rank.legs)}function Cm(n,e){let t=Sm(n,e);if(t<0||Ut(n.pos,e[t])>2.48||n.gen>=4||n.meals>=3)return null;let i=e[t],s=i[0]-n.pos[0],r=i[1]-n.pos[1],o=s||r?Math.atan2(s,r):n.heading,a=yf(.81,1.52-Ut(n.pos,i));return{i:t,p:i,a:o,side:[i[0]-a*Ix(o),i[1]+a*Lx(o)],elapsed:0}}function Fx(n,e,t,i,s){return s||Ut(n.pos,e.p)>2.5||n.eaten.includes(e.i)?"stop":Ut(t,e.p)>1.85?"wait":(e.elapsed+=i,e.elapsed<1.65-1e-9?"eat":(n.eaten.push(e.i),n.meals++,n.hp=_f(100,n.hp+15),"done"))}function Ux(n,e,t,i,s,r){if(n.swam||n.rank.fins||n.won)return"follow";if(i&&s)return n.swam=!0,"learned";if(!n.route||!i||(r&&(e.waited=!0),e.waited))return"follow";let o=e.hesitate||0;return e.hesitate=o+t,e.hesitate>=2.8?(e.waited=!0,"follow"):o?"wait":"listen"}var{min:vf,max:ms,ceil:J3,atan2:Bx,sin:Hc,cos:Mf}=Math,ul=(n,e)=>Bx(e[0]-n[0],e[1]-n[1]),$3=(n,e,t)=>n+Bx(Hc(e-n),Mf(e-n))*t,Ox=n=>Array.isArray(n)&&n.length===2&&n.every(Number.isFinite),yr=n=>Number.isFinite(n)?ms(0,n):0,hl=(n,e)=>Kt(n,e)<-.55,Im=1.05,kx=.31;function kc(n,e,t){let i=ms(1,J3(Ut(n,e)/.34));for(let s=1;s<=i;s++){let r=(e[0]-n[0])*s/i,o=(e[1]-n[1])*s/i,a=n[0]+r,l=n[1]+o;if(hl(a,l))return!1;if(t){let[c,u]=t(n,r,o);if((a-c)**2+(l-u)**2>1e-4)return!1}}return!0}function Pm(n,e,t){n.lastSeen=[...e],n.alert=t}function bf(n){n.alert=0,n.lastSeen=null}function zc(n){n.attack=n.lunge=0,n.aim=null}function Nm(n){if(n.route||n.hp<=0||hl(...n.pos))return!1;let e=!1;for(let t of n.hunters)t.hp<=0||Ut(t.pos,n.pos)>14||!kc(t.pos,n.pos)||(Pm(t,n.pos,5.5),e=!0);return e}function j3(n,e){let t=ul(n.pos,e.pos),i=Ut(n.pos,e.pos)+.95;n.aim=[n.pos[0]+Hc(t)*i,n.pos[1]+Mf(t)*i],n.delay=n.attack=Im,n.angle=t,n.behavior="crouch",n.action="brace"}function ew(n,e){n.action="idle",n.behavior="idle",n.death=ms(0,yr(n.death)-e),n.cool=ms(0,yr(n.cool)-e),n.stun=ms(0,yr(n.stun)-e),n.alert=ms(0,yr(n.alert)-e),(!n.alert||!Ox(n.lastSeen)||Ut(n.lastSeen,n.pos)>24)&&bf(n),n.attack=yr(n.attack),n.lunge=yr(n.lunge),!Ox(n.aim)||Ut(n.aim,n.pos)>6.5||n.attack>Im||n.lunge>kx?zc(n):n.attack&&(n.delay=Im),n.hp||(zc(n),bf(n))}function Lm(n,e,t,i,s){let r=Ut(n.pos,e);if(r<.24)return;let o=ul(n.pos,e),a=vf(r,i*t);n.angle=$3(n.angle,o,vf(1,i*8));let l=Hc(o-ul(n.pos,[0,0]))<0?-1:1;for(let c of[0,l*.85,l*1.68,-l*1.68]){let u=s(n.pos,Hc(o+c)*a,Mf(o+c)*a);if(!(Ut(u,n.pos)<a*.12)&&!(hl(...u)&&!hl(...n.pos))){n.pos=u,n.action=t>3?"run":"walk";return}}}function zx(n,e,t,i,s,r){if(n.hp<=0)return null;let o=i.guard&&n.breath>2&&!e.boost;e.braced=o?yr(e.braced)+t:0,e.bite=ms(0,yr(e.bite)-t),e.recover=ms(0,yr(e.recover)-t);let a=n.route||i.protected,l=hl(...n.pos),c=i.moving&&i.speed&&!o,u=c?13:o||!i.moving?4:i.wading?9:6.5,h=null,f=1/0,d=null;i.feeding&&!a&&Nm(n);function p(x,m){let g=x.hp;bx(n,x,m==="counter")&&(m==="bite"?(e.bite=.51,n.heading=ul(n.pos,x.pos)):(x.stun=1.55,x.behavior="recover",e.recover=.45),x.hp?Pm(x,n.pos,2.2):(x.death=1,zc(x),bf(x)),r(m,x,!x.hp,g-x.hp))}for(let[x,m]of n.hunters.entries()){if(ew(m,t),m.hp<=0)continue;let g=Qr[x],_=Ut(m.pos,n.pos);Number.isFinite(m.angle)||(m.angle=ul(m.pos,g));let v=Ut(g,m.pos)<18||_<3.05,b=!a&&!l&&v&&_<=u&&kc(m.pos,n.pos,s);if(a||!v?bf(m):b&&Pm(m,n.pos,2.2),(a||m.stun)&&zc(m),m.stun)m.behavior="recover";else if(m.attack)m.attack=ms(0,m.attack-t),m.action="brace",m.behavior="crouch",m.attack||(m.lunge=kx);else if(m.lunge){m.behavior="lunge",m.action="bite";let w=vf(1,t/m.lunge),y=m.pos,S=[y[0]+(m.aim[0]-y[0])*w,y[1]+(m.aim[1]-y[1])*w];if(m.lunge=ms(0,m.lunge-t),kc(y,S,s)?m.pos=S:m.lunge=0,!l&&Ut(m.pos,n.pos)<2.3&&kc(m.pos,n.pos,s)&&(m.lunge=0,!e.recover))if(o&&e.braced<=.55)p(m,"counter");else{e.recover=.94,e.flash=.24;let L=vf(n.hp,o?4:ms(7,17-3*n.rank.armor));if(n.hp-=L,r(o?"block":"hurt",m,!1,L),!n.hp)return null}m.lunge||(m.cool=1.15,zc(m))}else if(b&&_<=4.6&&!m.cool)j3(m,n),r("alert",m);else if(b){let w=_<5.25||c;m.behavior=w?"pursue":"stalk",_>2.28&&Lm(m,n.pos,w?4.45:2.05,t,s)}else m.alert>0?(m.behavior="search",Lm(m,m.lastSeen,2.25,t,s)):Ut(m.pos,g)>.36&&(m.behavior="return",Lm(m,g,1.85,t,s));if(!m.hp||a||l)continue;let M=Ut(m.pos,n.pos);if(M<1.86&&!e.boost&&!m.attack&&!m.lunge){let w=M===0?m.angle+Math.PI:ul(n.pos,m.pos),y=s(m.pos,(1.86-M)*Hc(w),(1.86-M)*Mf(w));hl(...y)||(m.pos=y)}(m.attack||m.lunge)&&(!d||m.attack<d.attack)&&(d=m),M<f&&(M<=3.05||b)&&kc(m.pos,n.pos,s)&&(f=M,h=m)}return i.bite&&!e.bite&&!e.boost&&!a&&(!h||f>3.05?r("miss"):n.breath<10?r("tired"):p(h,"bite")),d?.hp>0?d:h?.hp>0?h:null}var{sin:Ho,cos:Gc,PI:Go,min:Um,max:Xc,exp:tw}=Math,Dm=n=>Um(1,Xc(0,n)),dl=n=>n.map(e=>new Ne(e)),nw=dl([7688249,4864038,9660231,5850928]),iw=dl([13083767,9726790,11833961]),sw=dl([9287859,12443611,15267565]),Hx=dl([10319412,11896643,9275444,14658644]),rw=dl([5534004,9346625,4486967]),[ow,aw,lw]=dl([14334351,11705202,13744245]),Gx=0,Vc=1,Fm=2,Wc=3,fl=4;function cw(n,e){let t=new Mo;t.setAttribute("position",new Xe([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=new oc(new Float32Array(12*e),12);i.setUsage(Zn);for(let[o,a]of[["center",0],["ink",4],["drift",8]])t.setAttribute(o,new Ts(i,4,a));let s=new kn({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),r=new lt(t,s);return r.name="Silt, soil and spray",r.frustumCulled=!1,r.renderOrder=4,n.add(r),{buffer:i.array,finish(o){r.visible=o!==0,t.instanceCount=o,o&&(i.clearUpdateRanges(),i.addUpdateRange(0,12*o),i.needsUpdate=!0)}}}function uw(n,e){let t=new ht;t.setAttribute("position",new Xe([0,0,-1,-.38,.08,-.46,.43,.14,-.49,.05,.21,0,-.36,.2,.34,.35,.24,.41,-.08,.48,1],3)),t.setIndex([0,1,3,0,3,2,1,4,3,2,3,5,4,6,3,5,3,6]),t.computeVertexNormals();let i=new ln(t,new nn({side:pt}),e);return i.instanceMatrix.setUsage(Zn),i.frustumCulled=!1,i.name="Windblown leaves",n.add(i),i}function hw(n,e,t){let i=new ht,s=new js(new Float32Array(e*(t+1)*3*7),7);s.setUsage(Zn),i.setAttribute("position",new Ts(s,3,0)),i.setAttribute("color",new Ts(s,4,3));let r=[];for(let a=0;a<e;a++)for(let l=0;l<t;l++)for(let c=0;c<2;c++){let u=(a*(t+1)+l)*3+c;r.push(u,u+1,u+3,u+1,u+4,u+3)}i.setIndex(r);let o=new lt(i,new Ft({vertexColors:!0,side:pt,transparent:!0,depthWrite:!1,forceSinglePass:!0}));return o.frustumCulled=!1,o.name="Surface ripples",o.renderOrder=3,n.add(o),{buffer:s.array,finish(a){o.visible=a!==0,i.setDrawRange(0,a*t*12),a&&(s.clearUpdateRanges(),s.addUpdateRange(0,a*(t+1)*21),s.needsUpdate=!0)}}}function Vx(n,e){let t=new Nt;t.name="Shore effects",n.add(t);let i=22,s=Array.from({length:112},()=>({live:!1})),r=Array.from({length:16},()=>({live:!1})),o=Array.from({length:16},()=>({})),a=cw(t,s.length),l=uw(t,s.length),c=hw(t,r.length,i),u=new vt,h=0,f=0,d=0,p=0,x=0,m=17,g=!1,_=1;function v(O=0,U=1){return m=Math.imul(m,1664525)+1013904223>>>0,O+(U-O)*(m/4294967296)}let b=O=>O[Math.floor(v()*O.length)];function M(){h=f=d=p=x=0,g=!1,_=1,m=17;for(let O of s)O.live=!1;for(let O of r)O.live=!1;a.finish(0),c.finish(0),l.count=0,t.visible=!1}function w(O,U){if(!Number.isFinite(U?.[0])||!Number.isFinite(U?.[1]))return;let X=o[Um(d,o.length-1)];X.kind=O,X.x=U[0],X.z=U[1],d=Um(o.length,d+1)}function y(O,U,X,P,I,V,ae,ee,k,Q,Y=0){let J=s[h];h=(h+1)%s.length,J.live=!0,J.type=O,J.color=U,J.age=-Y,J.life=Q,J.x=X,J.y=P,J.z=I,J.vx=Ho(V)*ae,J.vy=ee,J.vz=Gc(V)*ae,J.size=k,J.phase=v(0,2*Go),J.spin=v(4,9),J.drag=O===fl?1.73:O===Vc||O===Wc?2.7:.41,J.weight=O===fl?3.25:O===Wc?.64:O===Vc?.46:9.81}function S(O,U,X,P,I){let V=r[f];f=(f+1)%r.length,V.live=!0,V.x=O,V.z=U,V.age=-I,V.life=v(.63,.94),V.a=X,V.span=v(2.5,3.46),V.speed=P*v(1.21,1.72)}function L(O,U,X,P){let I=e(O,U);if(I<p+.007){S(O,U,X,P,0),S(O,U,X+v(-.41,.41),P*.82,.098);for(let ae=0;ae<Math.ceil(11*P);ae++){let ee=X+v(-1.25,1.25);y(Fm,b(sw),O,p+.018,U,ee,v(.41,2.25)*P,v(.62,2.92)*P,v(.012,.039),.83,v(0,.055))}return}let V=I<.75;for(let ae=0;ae<Math.ceil(6*P);ae++){let ee=X+v(-.99,.99);y(Gx,b(V?iw:nw),O,I+.041,U,ee,v(.67,2.44)*P,v(.8,2.14)*P,v(.013,.035),.62,v(0,.04))}if(I>p+.14)for(let ae=0;ae<3;ae++)y(Vc,V?ow:aw,O,I+.046,U,X+v(-.92,.92),v(.79,1.69)*P,v(.28,.59)*P,v(.16,.29)*P,v(.43,.78),ae*.023);!V&&P>.79&&y(fl,b(Hx),O,I+.055,U,X+v(-.8,.8),v(.81,1.69),v(1.14,1.64)*P,v(.047,.087),1.03)}function E(O,U,X,P,I,V){let ae=Ho(x),ee=Gc(x);L(O+ae*X+ee*P*.263,U+ee*X-ae*P*.263,V,I)}function C(O,U,X){let P=X==="pickup",I=X==="victory",V=Xc(p,e(O,U)),ae=P?.21:I?1.62:.93;for(let ee=0;ee<(P?9:I?22:14);ee++){let k=ee%4===0,Q=O+v(-ae,ae),Y=U+v(-ae,ae),J=Xc(e(Q,Y),p,V),ne=P?v(.49,.82):I?v(.51,1.56):v(.14,.58);y(k?fl:Wc,k?b(P?rw:Hx):lw,Q,J+ne,Y,P?v(-Go,Go):v(.66,1.87),v(.45,1.31),v(.13,.76),k?v(.044,.083):v(.009,.021),I?1.63:1.06,v(0,P?.14:I?.72:.44))}}function F({kind:O,x:U,z:X}){if(O==="splash"){if(g)return;_=-_,E(U,X,-.39,_,.67,x+Go-_*.72)}else if(O==="bound")for(let P of[-1,1])E(U,X,-.46,P,1.04,x+Go-P*.49);else if(O==="hit"||O==="hurt"||O==="counter"){let P=O==="hit"?x:x+Go;for(let I of[-1,1])E(U,X,O==="hit"?-.33:.38,I,O==="counter"?1.1:.86,P+I*.82)}else(O==="pickup"||O==="victory"||O==="evolve")&&C(U,X,O)}function D(O){let U=a.buffer,X=0,P=0;for(let I of s){if(!I.live||(I.age+=O,I.age<0))continue;if(I.age>=I.life){I.live=!1;continue}let V=I.age,ae=V/I.life,ee=I.phase+I.spin*V,k=(1-tw(-I.drag*V))/I.drag,Q=I.type===fl||I.type===Wc||I.type===Vc,Y=I.x+I.vx*k+(Q?.55*(V-k):0),J=I.z+I.vz*k+(Q?.18*(V-k):0),ne=I.y+I.vy*k-I.weight*(V-k)/I.drag,Se=Xc(p,e(Y,J));if(ne<=Se){I.live=!1;continue}let Ee=Dm((1-ae)*3)*Dm((ne-Se)*14);if(I.type===fl){u.position.set(Y,ne,J),u.rotation.set(.49*Ho(ee),ee,.65*Gc(ee*1.7)),u.scale.setScalar(I.size*Ee),u.updateMatrix(),l.setMatrixAt(P,u.matrix),l.setColorAt(P++,I.color);continue}let re=I.type===Vc,xe=re?I.size*(.42+1.32*ae):I.size,oe=re?.28*(1-ae):I.type===Fm?.71:I.type===Wc?.62:.94,pe=I.type===Fm?.012:I.type===Gx?.003:0;U[X++]=Y,U[X++]=ne,U[X++]=J,U[X++]=xe,U[X++]=I.color.r,U[X++]=I.color.g,U[X++]=I.color.b,U[X++]=oe*Ee,U[X++]=pe*I.vx,U[X++]=pe*(I.vy-I.weight*V),U[X++]=pe*I.vz,U[X++]=I.type}return l.count=P,P&&(l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=!0),a.finish(X/12),P+X}function A(O){let U=c.buffer,X=0,P=0;for(let I of r){if(!I.live||(I.age+=O,I.age<0))continue;if(I.age>=I.life){I.live=!1;continue}let V=I.age/I.life,ae=.12+I.speed*V*(1.25-.25*V);for(let ee=0;ee<=i;ee++){let k=ee/i,Q=I.a+I.span*(k-.5),Y=Ho(Q),J=Gc(Q),ne=ae*(1+.029*Ho(Q*7+I.x)+.014*Ho(Q*16+I.z)),Se=p-e(I.x+ne*Y,I.z+ne*J),Ee=Dm(Se*8)*Ho(k*Go)*(1-V)*(.72+.27*Gc(Q*5+V*3)),re=.042+.056*(1-V);for(let xe=0;xe<3;xe++){let oe=ne+(xe-1)*re;U[P++]=I.x+Y*oe,U[P++]=p+.021,U[P++]=I.z+J*oe,U[P++]=xe===1?.87:.034,U[P++]=xe===1?.97:.22,U[P++]=xe===1?.92:.26,U[P++]=Ee*(xe===1?.63:xe===0?.19:0)}}X++}return c.finish(X),X}function z(O,U,X=!1){let P=Xc(0,O);x=U.heading||0,p=3*(U.tide||0);for(let I=0;I<d;I++)F(o[I]);if(d=0,g&&!X)for(let I of[-1,1])E(U.pos[0],U.pos[1],.48,I,.92,x+I*1.21);g=X,t.visible=D(P)+A(P)>0}return M(),{burst:w,update:z,reset:M}}var{sin:qt,PI:Vo,exp:RR,min:Wx,max:Om}=Math,Xx=2*Vo,it=(n,e)=>n+Math.random()*(e-n),Sf=n=>n[Math.floor(Math.random()*n.length)],Bm=()=>Math.random()*2-1;function fw(n,e){let t=Math.ceil(e*14),i=n.createBuffer(1,t,e),s=n.createBuffer(1,t,e),r=i.getChannelData(0),o=s.getChannelData(0),a=0,l=0,c=0;for(let u=0;u<t;u++){let h=Bm();a=.997*a+.095*h,l=.965*l+.28*h,c=.58*c+.89*h,r[u]=(a+l+c+.16*h)*.158,o[u]=h}return{air:i,water:s}}function dw(n,e,t){let i={tern:.51,wren:.19,dove:.71,contact:.68,young:.45,hurt:.33,growl:.83}[t],s=n.createBuffer(1,Math.ceil(i*e),e),r=s.getChannelData(0),o=0,a=0,l=0,c=.01;for(let u=0;u<r.length;u++){let h=u/r.length,f=u/e,d=qt(Vo*h),p=qt(Vo*h**.77),x=Bm();a+=.016*(x-a),l+=.34*(x-l);let m,g,_,v;switch(t){case"wren":m=1790+975*qt(Vo*h**1.4)-690*h+46*qt(158*f),g=d**1.25,_=.08,v=.036;break;case"tern":m=790+424*qt(Vo*h**.58)-157*h+27*qt(62*f+h),g=p*(.83+.17*qt(57*f)),_=.22,v=.08;break;case"dove":m=365+41*d-96*h+7*qt(51*f),g=p**1.6,_=.14,v=.055;break;case"growl":m=72+21*qt(Vo*h**.72)-23*h+6*qt(69*f)+4*qt(112*f),g=p**.76*(.76+.13*qt(113*f)+.11*qt(67*f+.8)),_=1,v=.58;break;case"hurt":m=189+152*qt(Vo*h**.42)-85*h+12*qt(67*f),g=p**1.4,_=.74,v=.38;break;default:{let y=t==="young";m=(y?347:193)*(1+.29*d+.12*qt(6*h)-.17*h+.042*qt(36*f)),g=p*(.84+.16*qt(27*f)),_=y?.31:.49,v=.21}}o+=Xx*m*(1+a*_*2.4)/e;let b=qt(o)+_*(.81*qt(2*o+.7)+.55*qt(3*o-.37)+.27*qt(5*o+.24)),M=t==="growl"?.48*qt(.5*o)*qt(4*o+l)+.22*qt(7*o):0,w=g*(b+M+v*l*(.72+.25*qt(o)));r[u]=w,c=Om(c,Math.abs(w))}for(let u=0;u<r.length;u++)r[u]/=c;return s}function pw(n,e){let t=n.createBuffer(1,e*8,e),i=t.getChannelData(0);for(let s=0;s<i.length;s+=Math.ceil(e*it(.002,.021))){let r=Math.random()<.1,o=it(710,2230),a=Math.floor(e*(r?it(.029,.067):it(.006,.028))),l=it(.04,.31),c=0;for(let u=0;u<a&&s+u<i.length;u++){let h=u/a,f=Bm(),d=r?qt(Xx*o*u/e*(1+.14*h))+.27*f:f-.6*c;i[s+u]+=l*d*Wx(1,22*h)*(1-h)**3,c=f}}return t}function qx(n){let e=Wx(24e3,n.sampleRate),{air:t,water:i}=fw(n,e),s=new Map,r=new Map,o=new Set,a=(ee,k=n.destination)=>{let Q=n.createGain();return Q.gain.value=ee,Q.connect(k),Q},l=a(0),c=a(0),u=a(.88),h=a(0,l),f="",d=0,p,x=!0,m="quiet",g=1,_=0,v=0,b=0,M=0;function w(ee,k,Q,Y){ee.cancelScheduledValues(k),ee.setTargetAtTime(Q,k,Y)}function y(ee,k){for(let Q of o)!k&&Q.mix===u||(Q.src.stop(ee+.08),o.delete(Q))}function S(ee,k,Q,Y,J,ne,Se,Ee,re,xe=!1){if(o.size>=(xe?24:ee===u?22:16))return;let oe=n.createBufferSource(),pe=n.createGain(),Z=n.createStereoPanner();Z.pan.value=ne,Z.connect(ee),oe.buffer=Q,oe.playbackRate.value=Y;let ce;if(re){let[te,le,ve]=re;ce=n.createBiquadFilter(),ce.type="bandpass",ce.Q.value=ve,ce.frequency.setValueAtTime(te,k),ce.frequency.exponentialRampToValueAtTime(le,k+J),oe.connect(ce).connect(pe)}else oe.connect(pe);pe.connect(Z);let se=pe.gain;se.setValueAtTime(0,k);for(let[te,le]of Ee)se.linearRampToValueAtTime(Se*le,k+J*te);se.linearRampToValueAtTime(0,k+J);let H={src:oe,mix:ee};o.add(H),oe.onended=()=>{o.delete(H),oe.disconnect(),ce?.disconnect(),pe.disconnect(),Z.disconnect()};let W=it(0,Om(0,Q.duration-J*Y-.002));oe.start(k,W),oe.stop(k+J+.005)}let L=[[.13,.36],[.29,.86],[.39,1],[.55,.67],[.61,.74],[.78,.28],[.92,.08]],E=[[.18,.26],[.36,.82],[.4,1],[.54,.69],[.75,.35],[.92,.05]],C=[[.045,.88],[.12,1],[.28,.6],[.58,.23],[.85,.04]],F=[[.02,1],[.92,1]];function D(ee,k,Q,Y,J,ne,Se,Ee,re=.83,xe=C){S(ee,k,Q,it(.84,1.1),Y,ne,J,xe,[Se,Ee,re])}function A(ee,k,Q,Y,J,ne=1){s.has(k)||s.set(k,dw(n,e,k));let Se=s.get(k);S(ee,Q,Se,ne,Se.duration/ne,Y,J,F,null,k==="growl"||k==="hurt")}function z(ee,k){let Q=it(-.52,.52),Y=it(.83,1.15),J=it(5.4,8.25);D(l,ee,t,J,.151*Y,Q,it(108,170),it(225,342),.62,k?[[.04,.68],[.21,1],[.47,.76],[.71,.26],[.87,.09]]:L),D(l,ee+J*.14,i,J*.58,.068*Y,Q*.56,1720,586,.61,E),D(l,ee+J*.32,t,J*.61,.068*Y,-Q,1260,332,.8,E),_=ee+J*it(.49,.74)}function O(ee){let k=Sf([-1,1])*it(.39,.81),Q=it(7.2,10.7);D(l,ee,t,Q,.077,k,it(280,530),720,.76,L),D(l,ee+.43,t,Q*.73,.046,-k,1260,it(1890,2970),.87,E),v=ee+Q*it(.52,.79)}function U(ee){let k=it(-.85,.85),Q=it(.88,1.13),Y=Sf(["tern","wren","dove"]),J=Y==="wren"?.024:Y==="dove"?.048:.033;if(A(l,Y,ee,k,J,Q),Y==="wren"){let ne=it(.161,.29);A(l,Y,ee+ne,k,J*.74,Q*it(.91,1.16)),Math.random()<.47&&A(l,Y,ee+ne*1.87,k,J*.49,Q*.9)}Math.random()<.36&&A(l,Y,ee+it(.93,2.14),-k*.76,J*.48,Q*it(.8,1.04)),b=ee+it(5.1,13.4)}function X(ee){let k=it(4.3,7.1),Q=it(-.43,.43);D(c,ee,t,k,.34,Q,it(90,130),it(62,88),1.28,L),D(c,ee+.21,t,k*.89,.17,-Q,it(237,319),126,2.7,E),m==="urgent"&&D(c,ee+.37,i,k*.77,.082,-Q,810,2020,.58,L),M=ee+k*it(.44,.61)}function P(ee){let k=Sf([-1,1])*it(.35,.68);if(f==="rain"){p??=pw(n,e);let Q=it(4.3,5.9);S(h,ee,p,it(.84,1.13),Q,k,.198,L),D(h,ee,i,Q,.036,-k,it(2300,3450),1550,.56,E),d=ee+Q*it(.43,.57)}else{let Q=it(3.7,6.5);D(h,ee,t,Q,.185,k,184,it(410,710),.72,L),D(h,ee+.37,t,Q*.83,.115,-k,2020,589,.76,E),d=ee+Q+it(.6,4.2)}}function I(ee,k=!0,Q=""){let Y=n.currentTime;k!==x&&(x=k,w(u.gain,Y,k?.88:0,.012),k||(y(Y,!0),r.clear()));let J=k&&n.state==="running"?ee:"quiet";if(J!==m){if(J==="quiet")w(l.gain,Y,0,.014),w(c.gain,Y,0,.014),y(Y,!1);else{let Se=m==="quiet";w(l.gain,Y,J==="calm"?1.17:J==="urgent"?1.28:.98,.67),w(c.gain,Y,J==="urgent"?.95:J==="chase"?.64:0,.56),Se&&(z(Y+.008,!0),v=Y+.12,b=Y+it(1.8,5.6),M=Y)}m=J}let ne=J!=="quiet"&&(Q==="rain"||Q==="wind")?Q:"";if(ne!==f){f=ne,w(h.gain,Y,0,.06);for(let Se of o)Se.mix===h&&Se.src.stop(Y+.3);d=Y+.31,f&&h.gain.setTargetAtTime(1,d,.24)}m!=="quiet"&&(Y>=_&&z(Y+.008,!1),Y>=v&&O(Y+.008),f&&Y>=d&&P(Y+.008),m==="calm"?Y>=b&&U(Y+.008):(Y>=M&&X(Y+.008),b=Om(b,Y+3.7)))}function V(ee){if(!x||n.state!=="running")return;let k=n.currentTime+.004;if(k<(r.get(ee)??0))return;let Q=it(.92,1.08),Y=it(-.11,.11),J=.1;switch(ee){case"step":{g=-g;let ne=g*.09,Se=it(.8,1.16);D(u,k,t,.14,.359*Se,ne,264*Q,103,.66),D(u,k+.013,i,.15,.134*Se,ne,1670*Q,516,.84);break}case"splash":{g=-g;let ne=g*.17;D(u,k,t,.285,.236,ne,435*Q,145,.56),D(u,k+.014,i,.32,.174,ne,2500*Q,643,.78),D(u,k+it(.055,.108),i,.16,.082,-ne*.61,2050,3610,.77),J=.14;break}case"shake":D(u,k,t,.47,.24,Y,328*Q,972,.76),D(u,k+.024,i,.41,.121,Y+.21,1550,3970,.88),D(u,k+it(.13,.21),i,.46,.085,Y-.24,3480,880,.64),J=.41;break;case"landed":D(u,k,t,.23,.48,Y,185*Q,71,.64),D(u,k+.006,i,.125,.112,Y,1300,303,.85),D(u,k+it(.103,.15),t,.156,.18,Y+.13,244,116,.76),J=.25;break;case"feed":D(u,k,i,.115,.13,Y,1630,390,.75),D(u,k+.081,t,.27,.17,Y,631,261,.63),D(u,k+it(.17,.23),i,.085,.093,Y,2120,750,.98),J=.29;break;case"pickup":D(u,k,t,.149,.117,Y,880,1900,.6),J=.21;break;case"bound":D(u,k,t,.32,.216,Y,483,1380,.8,E),D(u,k+.016,i,.19,.086,-Y,1550,602,.65),J=.22;break;case"young":A(u,"young",k,.27,.092,Q),J=1.45;break;case"call":A(u,"contact",k,0,.156,Q),A(u,"young",k+it(.54,.81),Sf([-.34,.34]),.071,Q*1.07),J=1.02;break;case"alert":A(u,"growl",k,Y,.242,Q),D(u,k,t,.76,.178,Y,587,235,1.12,E),J=.72;break;case"hurt":A(u,"hurt",k,Y,.157,Q),D(u,k+.018,t,.26,.162,Y,751,251,.74),J=.29;break;case"counter":case"hit":D(u,k,t,.231,.51,Y,372*Q,96,.64),D(u,k+.009,i,.14,.197,Y,1770*Q,310,.76),ee==="counter"&&D(u,k+.068,t,.29,.203,-Y,932,188,.87),J=.18;break;case"miss":D(u,k,t,.202,.164,Y,1520*Q,382,.67,E),J=.19;break;case"evolve":D(u,k,t,1.12,.155,-.25,479,1295,.72,L),D(u,k+.11,i,.94,.074,.25,1790,812,.65,E),J=1.13;break;default:return}r.set(ee,k+J)}function ae(){I("quiet",!1)}return{update:I,cue:V,stop:ae}}var Yx={legs:`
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
    <path fill="#d4a867" d="M24 15 Q26 10 30 12 Q33 16 28 18Z"/> `};function wf(n){return Object.hasOwn(Yx,n)?`<svg class="sketch" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <g fill="none" stroke="#f5e4bd" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">
      ${Yx[n]}
    </g>
  </svg>`:""}var km={trails:["Open paths","Long-legged young kept up on long trips between feeding grounds."],water:["Deep water","Young with broad fins could reach food on the far bank."],hunters:["Hunting grounds","Thick plates helped the young survive Bankstalker bites."],heights:["Windy slopes","Young with wide sails could ride the updrafts across gaps."],mixed:["Mixed coast","Several different builds survived along this stretch of coast."]},mw={legs:["Longer strides","Farther strides","Tall running legs"],armor:["Thicker plates","Overlapping plates","Heavy armor"],wings:["Wider sails","Broad sails","Full wind sails"],fins:["Broader fins","Deep fins","Full tide fins"]};function zm(n){return km[n.habitat][1]}function Hm(n,e){return mw[e][n.rank[e]]||ks[e][0]}function Zx(n,e){return'<button class="heir" data-go="pick-'+e+'">'+wf(e)+"<div>"+Hm(n,e)+"<small>"+ks[e][1]+"</small></div></button>"}function Kx(n){return n.gen>=4?"Four generations on Orra":km[mm(n)][0]+" \xB7 Generation "+n.gen}function Qx(n){let{born:e,records:t}=n.population,i={mixed:"The young already differ at birth. Some have longer legs. Others have wider fins, sails or thicker plates.",water:"Your family has been crossing deep water. Young with broad fins have an easier swim.",hunters:"Bankstalkers have been closing in. Young with thick plates are more likely to survive a bite.",heights:"Your family has been traveling high on the slopes. Here the wind can lift a youngster with wide sails.",trails:"Your family has been foraging on dry ground. Long-legged young can travel farther between meals."},s=Ei.filter(c=>n.rank[c]).map(c=>ks[c][0].toLowerCase()),o="<p>"+(n.gen<4?i[mm(n)]:"Your family has reached the fourth generation.")+(s.length?" Your family carries "+new Intl.ListFormat("en").format(s)+".":"")+"</p>",a=t.slice().reverse().map(c=>{let u=Ei.indexOf(c.followed),h=c.food==="lily"?" Pip shared a pond lily in the rain.":c.food==="pod"?" Your family brought a seedpod down together.":"",f=c.sibling?" Your sibling inherited "+ks[c.sibling][0].toLowerCase()+".":"";return"<li>"+wf(c.followed)+"<div><small>Generation "+c.gen+" &nbsp; \xB7 &nbsp; "+km[c.habitat][0]+"</small><strong>"+ks[c.followed][0]+"</strong><p>"+zm(c)+h+" Across the coast, "+c.survivors[u]+" of "+c.born[u]+" with "+ks[c.followed][0].toLowerCase()+" survived."+f+"</p></div></li>"}).join(""),l='<table class="census"><caption>Young born on the coast</caption><thead><tr><th>Trait</th><th>First record</th><th>Now</th></tr></thead><tbody>'+Ei.map((c,u)=>'<tr><th scope="row">'+wf(c)+ks[c][0]+"</th><td>"+(t[0]?.born[u]??e[u])+"</td><td>"+e[u]+"</td></tr>").join("")+"</tbody></table>";return o+(a?'<ol class="ancestry">'+a+"</ol>":"")+l+'<p class="aside">Each season, survivors raise the next generation. Four of the 48 young come from neighboring habitats, bringing rare traits back to the coast.</p>'}var{sin:Xo,cos:Tf,PI:jx,max:Wo,min:Jx,abs:UR}=Math,Gm=jx*2,gw=j,{clamp:e_}=hr,$x=["legs","armor","fins","wings"],xw=[16759127,16751188,5307356,16767604];function t_(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function _w(){let n=document.createElement("canvas"),e=n.width=960,t=n.height=560,i=n.getContext("2d"),s=t_(7531),r=i.createLinearGradient(0,0,0,t);["#365754","#8bb99b","#ffdf92","#548f78","#10383e"].forEach((u,h)=>r.addColorStop(h/4,u)),i.fillStyle=r,i.fillRect(0,0,e,t);let o=i.createRadialGradient(693,104,0,693,104,361);o.addColorStop(0,"#fff5bd"),o.addColorStop(.43,"#ffe49699"),o.addColorStop(1,"#ffd67900"),i.fillStyle=o,i.fillRect(0,0,e,t);let a=(u,h,f,d,p,x=0)=>{i.fillStyle=p,i.beginPath(),i.ellipse(u,h,f,d,x,0,Gm),i.fill()};i.save(),i.filter="blur(7px)";for(let u=0;u<3;u++){let h=["#5786774f","#2b64596b","#123f3d98"][u];for(let f=0;f<14;f++){let d=f%2?-20+s()*(605-u*225):e+20-s()*(605-u*225),p=9+s()*8+u*5;i.strokeStyle=h,i.lineWidth=p,i.beginPath(),i.moveTo(d,400),i.quadraticCurveTo(d+s()*110-55,220,d-40,-50),i.stroke();for(let x=0;x<5;x++)a(d-75+s()*139,-62+s()*156,65,41,h,s()*.8-.4)}for(let f=0;f<39;f++)a(s()*e,349+u*52+s()*67,129,31+s()*25,h,s()*.19-.09)}for(let u=0;u<7;u++){let h=530+s()*300;i.fillStyle="#ffeb9c17",i.beginPath(),i.moveTo(h,-30),i.lineTo(h-345,406),i.lineTo(h-253,406),i.lineTo(h+28,-30),i.fill()}i.restore();for(let u=0;u<120;u++){let h=s()*e,f=s()*t,d=s()>.6,p=d?4+s()*11:1+s()*2;a(h,f,p,p,d?"#fff4a919":"#fffac47b")}let l=i.createRadialGradient(e/2,211,165,e/2,211,534);l.addColorStop(0,"#0b242900"),l.addColorStop(1,"#03202ae3"),i.fillStyle=l,i.fillRect(0,0,e,t);let c=new _o(n);return c.colorSpace=hn,c}function yw(n){let e=t_(821),t=new es(1.37,1.19,.38,54,9),i=t.getAttribute("position"),s=new Ne,r=[];for(let _=0;_<i.count;_++){let v=i.getX(_),b=i.getY(_)-.19,M=i.getZ(_),w=Math.atan2(M,v),y=1+.029*Xo(3*w+.3)+.019*Tf(11*w)+.012*Xo(19*w)+.016*Xo(35*b);Math.hypot(v,M)>.9&&(b-=.015+.008*Xo(13*w),v*=y,M*=y),i.setXYZ(_,v,b,M),s.setHex(b>-.048?5796675:b>-.104?4544068:b>-.19?2967618:1848887),s.multiplyScalar(.82+e()*.35),r.push(s.r,s.g,s.b)}t.setAttribute("color",new Xe(r,3)),t.computeVertexNormals();let o=new nn({vertexColors:!0}),a=new lt(t,o);a.receiveShadow=!0,n.add(a);let l=new Ql(0,1.31,74,13);l.rotateX(-jx/2);let c=l.getAttribute("position"),u=[],h=new Ne(11770983),f=new Ne(7902805);for(let _=0;_<c.count;_++){let v=c.getX(_),b=c.getZ(_),M=Math.hypot(v,b),w=e_((M-.48)*1.7,0,1),y=1-.59*Math.exp(-6.3*v*v-2.5*b*b);s.copy(h).lerp(f,w).multiplyScalar(y*(.76+e()*.32)),u.push(s.r,s.g,s.b),c.setY(_,.001-w*(.007+e()*.009))}l.setAttribute("color",new Xe(u,3));let d=new lt(l,o);d.receiveShadow=!0,n.add(d);let p=new ln(new kr(1,0),new nn,174),x=new vt,m=0;function g(_,v,b,M,w,y,S,L,E){x.position.set(_,b,v),x.rotation.set(S,L,0,"YXZ"),x.scale.set(M,w,y),x.updateMatrix(),p.setMatrixAt(m,x.matrix),p.setColorAt(m++,s.setHex(E))}for(let _=0;_<29;_++){let v=Gm*_/29,b=1.14+.18*e(),M=Tf(v)*b,w=Xo(v)*b;g(M,w,-.026,.061+e()*.092,.074,.09,0,-v,_%3?3629380:4084038);for(let y=0;y<4;y++){let S=.039+.052*e(),L=y*2.4;g(M+.035*Xo(L),w+.035*Tf(L),S*.45,.023,S,.012,.42+e()*.83,L,y%2?5608790:9812569)}_%3===0&&g(M,w,.105,.029,.041,.027,.38,-v,_%2?16755780:16772524)}p.count=m,n.add(p)}function vw(n){n.add(new bo(16774368,11853534,1.57));let e=new ts(16770227,2.47);e.position.set(3.5,5,3),e.castShadow=!0,e.shadow.mapSize.set(512,512),Object.assign(e.shadow.camera,{left:-2,right:2,bottom:-2,top:2,near:.1,far:12}),e.shadow.camera.updateProjectionMatrix(),e.shadow.normalBias=.009,e.shadow.bias=-56e-5,n.add(e);let t=new ts(16763767,3.11);t.position.set(.24,2,-4);let i=new ts(10611966,.93);i.position.set(-3,.65,2),n.add(t,i)}function bw(){let n=new WeakMap,e={value:new Dt},t={value:new Ne},i=[/^(Fl|Fr|Hl|Hr)(Upper|Lower|Hock|Foot)$/,/^(Ram|Shield|Plate)/,/^(Gill|Tip|Web)/,/^Sail/];function s(r){if(!r.isSkinnedMesh)return;let o=n.get(r.geometry);if(!o){let a=r.geometry.clone(),l=r.material.clone(),c=a.attributes.skinIndex,u=a.attributes.skinWeight,h=r.skeleton.bones.map(d=>i.findIndex(p=>p.test(d.name))),f=new Float32Array(c.count*4);for(let d=0;d<c.count;d++)for(let p=0;p<4;p++){let x=h[c.getComponent(d,p)];x>=0&&(f[4*d+x]+=u.getComponent(d,p))}a.setAttribute("traitLink",new tn(f,4)),l.onBeforeCompile=d=>{d.uniforms.traitFocus=e,d.uniforms.traitLight=t,d.vertexShader=`attribute vec4 traitLink; varying vec4 marking;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
marking=traitLink;`),d.fragmentShader=`varying vec4 marking; uniform vec4 traitFocus; uniform vec3 traitLight;
`+d.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=traitLight*dot(marking,traitFocus);`)},o={geometry:a,material:l},n.set(r.geometry,o)}r.geometry=o.geometry,r.material=o.material}return{highlight:s,glow(r,o){e.value.set(0,0,0,0).setComponent(r,1);let a=(.078+.233*Math.exp(-o*1.79)+.052*Tf(o*3.4))*(r===0?.61:1);t.value.setHex(xw[r]).multiplyScalar(a)}}}function Mw(){let n=new gw,e=new ii,t=new nt,i=new nt;return(r,o)=>(e.makeEmpty(),r.parent.updateMatrixWorld(!0),r.traverseVisible(a=>{if(!a.isMesh)return;let l=a.geometry.attributes.position;if(a.isInstancedMesh)for(let c=0;c<a.count;c++){a.getMatrixAt(c,i),t.multiplyMatrices(o.matrixWorldInverse,a.matrixWorld).multiply(i);for(let u=0;u<l.count;u+=4)e.expandByPoint(n.fromBufferAttribute(l,u).applyMatrix4(t))}else{t.multiplyMatrices(o.matrixWorldInverse,a.matrixWorld);for(let c=0;c<l.count;c+=9)e.expandByPoint(a.getVertexPosition(c,n).applyMatrix4(t))}}),e)}function n_(){let n=new Wa({antialias:!0,alpha:!1,powerPreference:"low-power"});n.shadowMap.enabled=!0,n.shadowMap.type=So;let e=new Ur,t=new ar(-2,2,1,-1,.1,16);t.position.set(0,1.13,6),t.lookAt(0,0,0),t.updateMatrixWorld(),e.background=_w();let i=new Nt;e.add(i),vw(e),yw(i);let s=bw(),r=Mw(),o,a,l,c=null,u=0,h=0,f=0,d=0,p="",x="",m,g,_,v,b=null;function M(){l?.abort(),l=null,c=null,o=a=null}function w(E){M(),o=E,a=E.getContext("2d"),l=new AbortController;let C={signal:l.signal};E.style.touchAction="pan-y",E.style.cursor="grab",E.addEventListener("pointerdown",F=>{F.isPrimary&&(c={id:F.pointerId,start:F.clientX,angle:u},E.setPointerCapture(F.pointerId),E.style.cursor="grabbing")},C),E.addEventListener("pointermove",F=>{c?.id===F.pointerId&&(u=c.angle+(F.clientX-c.start)*Gm/Wo(1,E.clientWidth))},C),E.addEventListener("lostpointercapture",()=>{c=null,E.style.cursor="grab"},C)}function y(E){if(!E)return;i.remove(E.root);let C=new Set;E.root.traverse(F=>{F.isSkinnedMesh&&!C.has(F.skeleton)?(C.add(F.skeleton),F.skeleton.dispose()):F.isInstancedMesh&&F.dispose()})}function S(){M(),h=f=u=d=0,v=void 0,b=null}function L(E,C,F,D,A=!1){if(!E)return;let z=E.clientWidth,O=E.clientHeight;if(!z||!O)return;let U=Jx(2,Wo(1.5,window.devicePixelRatio||1),960/z),X=Math.round(z*U),P=Math.round(O*U),I=$x.concat("star").map(re=>F[re]||0).join(","),V=I!==p||x!==D,ae=o!==E||E.width!==X||E.height!==P;if(d+=e_(Number(C)||0,0,.12),!ae&&!V&&v===A&&d<1/24)return;let ee=d;d=0,h+=ee,o!==E&&w(E),ae&&(E.width=X,E.height=P,n.setSize(X,P,!1),b=null),V&&(p=I,x=D,y(m),y(g),m=fr("reed"),g=fr("reed"),g.root.traverse(s.highlight),i.add(m.root,g.root),_={...F,[D]:Jx(3,(F[D]||0)+1)}),f=V||v!==A?0:f+ee,v=A,m.update(ee,"idle",F,h),g.update(ee,"idle",_,h);let k=Wo(0,$x.indexOf(D)),Q=[1.05,.91,.94,1.13][k];i.rotation.y=Q+u+.079*Xo(h*.71),s.glow(k,f),g.root.visible=!0;let Y=r(g.root,t);m.root.visible=A,g.root.visible=!A;let J=X/P,ne=Wo(1.89,(Y.max.x-Y.min.x)/.85,(Y.max.y-Y.min.y)*J/.745),Se=(Y.max.x+Y.min.x)/2,Ee=(Y.max.y+Y.min.y)/2-ne/J*.045;if(!b||c||V)b={x:Se,y:Ee,wide:ne};else{let re=1-Math.exp(-ee*7);b.x+=(Se-b.x)*re,b.y+=(Ee-b.y)*re,b.wide+=(ne-b.wide)*re}b.wide=Wo(b.wide,Wo(b.x-Y.min.x,Y.max.x-b.x)*2.15,Wo(b.y-Y.min.y,Y.max.y-b.y)*J*2.18),t.left=b.x-b.wide/2,t.right=b.x+b.wide/2,t.top=b.y+b.wide/J/2,t.bottom=b.y-b.wide/J/2,t.updateProjectionMatrix(),n.render(e,t),a.drawImage(n.domElement,0,0,X,P)}return{render:L,reset:S}}var qo="tidekin.coast.v1",i_="tidekin.manual.v1.",Ef=36,Sw="This browser could not save the game. Check storage permissions and free space, then try again.";function ww(n){let e=t=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)&&Math.hypot(...t)<75;return n&&e(n.pip)&&e(n.partner)&&[n.facing,n.tilt,n.zoom,n.watch,n.warden,n.gather].every(Number.isFinite)&&n.zoom>=3.3&&n.zoom<=8&&n.tilt>=-.08&&n.tilt<=1.03&&(!Number.isInteger(n.meal)||Number.isFinite(n.ate))}function Vm(n,e){if(e==null)return null;let t=n===qo;try{let{saveInfo:i,...s}=JSON.parse(e),{mode:r="shore",progress:o=null,view:a=null,name:l,updated:c}=i??{},u=r==="shore"?o===null:r==="cell"?Kp(o):r==="orbit"?Jp(o):cm(r,o);if(px(s)&&s.hp>0&&u&&(!i||i.version===1)&&(t||typeof l=="string"&&l.trim()&&l.length<=Ef))return{id:n,auto:t,raw:e,state:s,mode:r,progress:o,view:ww(a)?a:null,name:t?"Autosave":l,updated:Number.isSafeInteger(c)&&c>0&&c<864e13?c:0}}catch{}return{id:n,auto:t,raw:e,name:t?"Autosave":"Unreadable save",updated:0}}function s_(n,{state:e,mode:t,progress:i,view:s},r){let o=JSON.stringify({...e,saveInfo:{version:1,name:r,updated:Date.now(),mode:t,progress:i,view:s}}),a=Vm(n,o);if(!a.state)throw Error("This game cannot be saved at this point. Resume play and try again.");return a}function r_(n=()=>localStorage){let e=null;function t(){if(e)return e;try{return Vm(qo,n().getItem(qo))}catch{return null}}function i(l){let c=s_(qo,l);try{n().setItem(qo,c.raw),e=null}catch{e=c,c.temporary=!0}return c}function s(){let l=[],c=t(),u="";try{let h=n();for(let f=0;f<h.length;f++){let d=h.key(f);if(d?.startsWith(i_)){let p=Vm(d,h.getItem(d));p&&l.push(p)}}}catch{u="Saved games are unavailable. Allow this site to store data in your browser."}return l.sort((h,f)=>f.updated-h.updated),c&&l.unshift(c),e&&(u="Your current progress is only in this tab. Check browser storage before closing it."),{rows:l,error:u}}function r(l){if(l===e)return;let c;try{c=n().getItem(l.id)}catch{throw Error("This browser could not access your saved games.")}if(c!==l.raw)throw Error("This save changed in another tab. Please select it again.")}function o(l,c,u){if(c=c.trim(),!c||c.length>Ef||c.toLowerCase()==="autosave")throw Error("Choose a name other than Autosave.");if(u){if(u.auto)throw Error("Choose a named save to overwrite.");r(u)}let h=u?.id??i_+crypto.getRandomValues(new Uint32Array(4)).join("-"),f=s_(h,l,c);try{n().setItem(h,f.raw)}catch{throw Error(Sw)}return f}function a(l){if(r(l),l===e){e=null;return}try{n().removeItem(l.id)}catch{throw Error("This browser could not delete that save.")}}return{current:t,autosave:i,list:s,saveAs:o,remove:a,check:r}}var vr={morning:["#76b8ba","#f2dfab","#fff5b9","#74a39a","#467f70","#4daba3","#b1e5c7"],noon:["#72b5ce","#dedfba","#fff2c6","#72a3a8","#486f7c","#3799a6","#8dd7cd"],evening:["#a27d93","#ffbc86","#ffefb0","#aa7772","#795869","#48818b","#a8bfb1"],village:["#76aeac","#f6d79a","#fff1bd","#b8a273","#6d8b68","#478479","#93c4a0"],dusk:["#505b83","#d78e83","#ffe0a5","#805e76","#534662","#3e6379","#8494ab"],tide:["#33566a","#94b9b8","#d0e1cb","#628390","#345669","#2f727e","#99ceca"],dawn:["#d47860","#ffd58d","#fff9c4","#d68f64","#985748","#559393","#bae0b4"],moon:["#36567f","#afa4c5","#ffefc5","#787c9e","#4b6383","#398683","#98cfc2"]};function Af(n,e,t,i){return`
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
        M-12 56 L7 55 L11 56 L1 57Z M-7 61 L5 60 L12 61 L-4 62Z M-2 66 L4 65 L7 66Z"/>`}function Vi(n,e,t,i="#27594b",s="#80a25a"){return`<g transform="translate(${n} ${e}) scale(${t})">
    <path fill="#163c37" d="M-6 1 Q2 -6 -3 -17 L-13 -24 L-4 -21 L-7 -27 L1 -18
      L5 -29 L4 -21 L13 -25 L4 -17 Q0 -5 6 1Z"/>
    <path fill="${i}" d="M-18 -21 Q-20 -26 -12 -27 Q-12 -32 -4 -31 Q1 -36 7 -30
      Q17 -31 16 -26 Q23 -25 18 -21 L9 -21 L7 -23 Q2 -19 -5 -22 Q-10 -19 -18 -21Z"/>
    <path fill="${s}" d="M-17 -25 Q-16 -27 -12 -27 Q-9 -33 -4 -31 Q1 -36 7 -30
      L3 -30 L0 -28 L-7 -29 L-10 -26Z M7 -27 Q13 -31 16 -26 L11 -27Z"/>
  </g>`}function Yo(n,e){return`<path transform="translate(${n} ${e})" stroke="#244344" stroke-width="1.4" fill="none"
    d="M0 0 Q3 0 5 3 Q6 0 10 -1 M13 -4 Q15 -4 16 -2 Q17 -4 20 -4 M10 6 L13 8 L16 5"/>`}function Tw(n){let e=n===3?vr.evening:n===2?vr.noon:vr.morning;return Af(e,n===2?39:75,n===3?28:18,n===3?12:9)+(n===2?`
      <path fill="#366366" d="M0 46 V38 L12 37 L20 21 L29 18 L34 26 L31 34 L37 45
        L29 44 Q24 34 18 44Z"/>
      <path fill="#7b9b79" d="M12 37 L20 21 L29 18 L23 25 L22 30Z"/>`:"")+Vi(97,43,.54,"#36685e","#81a65d")+`<path fill="#356346" d="M0 38 Q14 42 31 47 L50 50 L21 51 L5 55 H0Z
      M80 48 L91 43 L112 40 V52 L96 50Z"/>
    <path fill="#b0bb64" d="M0 38 Q19 43 28 43 L49 50 L20 47 L2 47Z M88 45 L112 41 V47Z"/>
    <path fill="#174341" d="M0 54 Q14 55 20 60 L36 64 L43 70 Q76 75 86 65 L112 54 V76 H0Z"/>
    <path fill="#538248" d="M0 51 L21 57 L37 64 L19 62 L4 56Z M112 55 L89 65 L92 61Z"/>`+(n===2?Vi(99,62,1.62):Vi(16,57,1.46,n===3?"#2f4042":"#21534a",n===3?"#be7542":"#96ad58"))+(n===3?Vi(5,57,.85)+Yo(42,13):Yo(n===2?52:40,12))+`<path fill="#102f30" d="M0 60 L8 65 L10 54 L16 68 L24 63 L23 69 L38 76 H0Z
      M76 76 L91 66 L87 60 L96 65 L101 50 L104 63 L112 59 V76Z"/>
    <path fill="#e5ae54" d="M19 67 Q13 59 17 56 Q22 59 19 67 M23 68 Q23 60 27 61 Q29 64 23 68
      M94 68 Q87 61 90 58 Q94 58 94 68 M97 66 Q97 54 100 57 Q103 60 97 66"/>`}function o_(n,e,t){return`<g transform="translate(${n} ${e}) scale(${t})">
    <path fill="none" stroke="#493a30" stroke-width="2.5" d="M-8 0 L-5 -27 M8 0 L5 -27 M-7 -16 L7 -2 M7 -16 L-7 -2"/>
    <path fill="#553b30" d="M-10 -19 H10 L8 -15 H-8Z M-13 -25 L-5 -31 L0 -37 L6 -31 L13 -25Z"/>
    <path fill="#d88441" d="M-13 -25 L0 -37 L-3 -28 L7 -27Z"/>
    <path fill="#ffda7b" d="M-4 -25 H4 V-20 H-4Z"/>
    <path fill="#ad512e" d="M-1 -36 V-45 L10 -43 L0 -40 V-36Z"/>
  </g>`}function Ew(n){let e=n.charted;return Af(e?vr.dusk:vr.village,86,e?28:15,e?10:8)+Vi(9,42,.83)+Vi(105,43,.58)+`<path fill="#25463a" d="M0 49 Q21 44 41 49 L64 53 L83 49 L112 47 V55 L87 54 L74 59 L32 55 L0 56Z"/>
    <path fill="#a3a45b" d="M6 49 L24 46 L60 49 L72 47 L99 51 L63 54 L23 51Z"/>
    <path fill="#533b32" d="M27 49 L26 42 L21 42 L34 31 L47 42 L43 42 V49Z"/>
    <path fill="#ca793a" d="M21 42 L34 31 L40 38 L32 36 L28 41Z"/>
    <path fill="#ffc565" d="M33 43 H37 V49 H33Z"/>`+(n.towers>1?o_(72,48,.8):"")+(n.towers?o_(51,51,1):"")+`<path fill="#143d39" d="M0 51 L16 57 L13 49 L19 54 L21 46 L24 60 L36 64 L59 76 H0Z
      M112 49 Q105 63 78 70 L70 76 H112Z"/>
    <path fill="none" stroke="#879a54" stroke-width="2" d="M4 48 L12 67 M15 68 L16 52 M20 72 L26 57 M95 71 L94 52 M98 69 L105 52"/>
    <path fill="#e2ab59" d="M5 54 Q0 44 4 42 Q8 44 5 54 M17 55 Q13 45 18 44 Q20 48 17 55 M26 62 Q24 55 30 51 L29 58Z
      M94 57 Q90 46 94 46 Q97 48 94 57 M103 57 Q102 48 107 47 Q110 51 103 57"/>`+(e?Yo(19,11):Yo(63,15))}function a_(n,e,t){return`<path transform="translate(${n} ${e}) scale(${t})" fill="#112e30"
    d="M-10 0 L-8 -5 Q-17 -6 -20 -12 Q-14 -8 -8 -9 L1 -9 L5 -14 L4 -18
      L8 -16 L10 -18 L11 -15 L16 -14 L13 -11 L10 -11 L6 -5 L7 0 H4 L2 -5
      L-4 -5 L-7 0Z"/>`}function Aw(n,e){let t=e?n?vr.moon:vr.dawn:vr.tide,i=n?Vi(86,43,1.2,"#25424e","#658488")+Vi(66,44,.82,"#24434b","#61a091")+Vi(108,42,1.56,"#1d3d45","#609284")+`<path fill="#163c42" d="M47 48 L61 41 L68 42 L77 38 L85 40 L91 35 L112 35 V51 L96 49 L84 50Z"/>
    <path fill="#69ac92" d="M47 48 L61 41 L68 42 L77 38 L76 41 L66 45Z M85 40 L91 35 L103 35 L94 37Z"/>`:`<path fill="#773f43" d="M52 47 L63 39 L70 21 L75 18 L77 34 L82 31 L88 10 L94 5 L96 30
      L99 28 L104 16 L112 11 V52 L94 49 L83 51Z"/>
    <path fill="#c3663c" d="M52 47 L63 39 L70 21 L75 18 L68 40 L77 34 L82 31 L88 10 L94 5 L88 36
      L79 43 L62 45Z M95 39 L99 28 L104 16 L112 11 L107 26Z"/>
    <path fill="#f6b96a" d="M63 39 L70 21 L75 18 L70 29Z M82 31 L88 10 L94 5 L88 21Z M99 28 L104 16 L112 11Z"/>`,s=e?`<path fill="#112e30" d="M0 50 L23 52 L34 50 L52 51 L62 57 L47 61 L39 72 L34 76 H0Z"/>
    <path fill="#376659" d="M0 51 L34 51 L52 52 L59 56 L40 54 L35 56 L19 54 L14 59Z
       M48 60 L60 57 L47 61 L39 72Z"/>`+a_(42,51,1)+a_(13,52,.65)+(n?Yo(6,11):Yo(54,9)):`<path fill="#1e4959" d="M0 56 Q13 60 26 54 Q47 46 53 52 Q44 50 44 56 Q49 64 69 58
      Q85 51 101 56 L112 54 V76 H0Z"/>
    <path fill="#398b94" d="M0 64 Q19 67 34 59 Q63 69 79 60 Q87 56 103 58 Q91 58 90 62 Q92 67 112 64 V76 H0Z"/>
    <path fill="#c9eadc" d="M0 54 Q13 58 26 52 Q47 44 53 52 Q43 50 44 56 L37 53 L25 56 Q12 61 0 57Z
       M43 64 Q60 66 77 58 Q91 52 103 58 Q91 56 89 62 L83 60 Q61 71 43 64Z
       M14 70 Q22 69 35 64 L31 68Z M63 73 Q70 73 87 67 L82 71Z"/><path fill="#1b3b48" d="M0 44 L9 46 L17 59 L27 62 L32 76 H0Z"/>`;return`<g${n?' transform="translate(112 0) scale(-1 1)"':""}>`+Af(t,37,e?21:25,e?16:9)+i+s+"</g>"}var oi=(n,e)=>e.map(([t,i,s])=>`<circle fill="${n}" cx="${t}" cy="${i}" r="${s}"/>`).join(""),l_={cell:`<rect width="112" height="76" fill="#103d50"/>
    <path fill="#116774" d="M0 0H112V18 Q86 5 72 25 T19 47 L0 58Z M66 76 Q96 66 112 37 V76Z"/>
    <path stroke="#398589" stroke-width="2" d="M0 24 Q12 17 15 4 Q29 26 63 0 M0 49 Q17 38 9 21 M81 76 Q85 62 112 60"/>
    <path stroke="#64dfbf" stroke-width="3" d="M48 43 C30 48 43 74 21 65 Q13 61 6 68"/>
    <ellipse transform="rotate(-27 58 33)" cx="58" cy="33" rx="26" ry="19" fill="#36bca8" stroke="#a4ffdb" stroke-width="3"/>
    <path fill="#208585" d="M35 39 Q42 49 60 43 T80 22 Q87 36 69 46 T35 39Z"/>
    ${oi("#155069",[[57,32,10],[70,22,3],[73,35,4],[47,42,3]])}
    ${oi("#baffdf",[[54,29,3],[62,33,2],[9,32,2],[87,13,1.5],[31,29,1.6],[81,64,2]])}
    ${oi("#ffdd86",[[58,36,2.5],[20,20,5],[95,48,5],[99,23,2],[67,63,3]])}`,reef:`<rect width="112" height="76" fill="#145576"/>
    <path fill="#20869a" d="M0 0H112V38 Q69 61 0 33Z"/>
    <path fill="#76d6c1" d="M0 0H112V5 Q97 11 78 8 T45 9 T0 6Z"/>
    <path fill="#c3f8d5" opacity=".35" d="M42 0H55L19 54L6 56Z M63 0H69L39 54Z M82 0H94L70 49Z"/>
    <path fill="#113952" d="M0 30 Q10 28 15 50 L40 61 L60 68 L89 55 L102 38 L112 35 V76H0Z"/>
    <path stroke="#fa8660" stroke-width="6" d="M35 70 Q26 59 36 46 L33 27 M32 54 L19 44 L18 35 M36 46 L48 39 L52 30 M31 62 L50 57 L58 46"/>
    <path stroke="#ffcf85" stroke-width="4" d="M18 37L15 32 M34 31L35 24 M48 39L46 31 M51 32L55 27 M55 51L65 50"/>
    <path fill="#61b692" d="M78 76 Q97 62 76 44 Q92 47 89 62 Q88 38 106 28 L97 59 L112 46 V76Z"/>
    <path fill="#ffce6e" d="M55 21 Q66 10 76 20 L84 14V27 L76 23 Q65 32 55 21 M70 35 Q78 28 84 34 L89 31V39L84 36 Q78 43 70 35"/>
    ${oi("#c7ffe1",[[23,22,2],[26,13,3],[69,43,1.3],[100,18,2]])}`,wind:`<rect width="112" height="76" fill="#80bad0"/>
    ${oi("#f7dfab",[[77,23,19]])}${oi("#fff5cc",[[77,23,14]])}
    <path fill="#ffedd1" d="M0 14 Q15 10 19 17 L39 19 H0Z M0 53 Q7 40 17 45 Q23 36 36 49 L64 51 L86 45 Q94 27 112 34 V76H0Z"/>
    <path fill="#dbaf8e" d="M0 59 L19 52 L57 57 L84 51 L103 48 L112 42 V76H0Z"/>
    <path fill="#a07d79" d="M0 76 V62 L15 58 L29 69 L55 73 L78 69 L104 55 L112 59 V76Z"/>
    <path stroke="#155978" stroke-width="3" d="M54 36 C72 47 63 64 88 60"/>
    <path fill="#135473" d="M43 22 Q51 25 55 19 Q71 11 97 15 Q72 24 64 35 Q58 44 48 42 Q30 31 9 42 Q21 21 43 22Z"/>
    <path fill="#238d93" d="M44 25 Q27 23 14 37 Q34 27 48 36Z M54 22 Q67 13 89 16 Q71 17 59 31Z"/>
    <path fill="#154e64" d="M44 26L39 15L47 20L51 12L53 24Z"/>
    ${oi("#b0ffde",[[33,27,2],[25,30,1.5],[45,25,1.5],[53,23,1.5],[66,20,2],[74,18,1.5]])}
    ${oi("#ffcf6d",[[89,60,3.5]])}`,cloud:Af(vr.morning,53,15,10)+`<path fill="#87bdb0" d="M0 39 H112V76H0Z"/>
    <path fill="#d0dfbb" d="M0 49 Q25 56 61 46 L96 47 L53 52 L19 58 L0 57Z M48 66 Q69 58 112 59 V66Z"/>`+Vi(95,66,1.85)+Vi(14,73,2)+Vi(58,65,.89)+`<path stroke="#275749" stroke-width="2" d="M11 27 Q15 62 38 25 Q37 48 53 40 M70 21 Q71 53 95 21 M74 21 V42"/>
    <path fill="#164139" d="M0 49 Q19 62 16 69 Q29 66 38 76H0Z M68 76 Q79 61 94 64 Q99 54 112 51 V76Z"/>
    ${oi("#ee9263",[[24,25,3],[19,21,2],[86,19,3],[80,21,2],[57,36,2]])}`+Yo(40,17),orbit:`<rect width="112" height="76" fill="#17213f"/>
    <path fill="#433558" d="M0 18 Q40 53 112 8 V23 Q87 25 76 43 T0 52Z"/>
    ${oi("#fff1bf",[[10,10,1.4],[40,17,1],[17,39,1],[98,14,1.5],[92,45,1],[104,37,1.3],[33,27,1.6]])}
    ${oi("#93566a",[[63,32,27]])}${oi("#ec9161",[[63,32,23]])}
    ${oi("#ffecac",[[63,32,20]])}${oi("#1c213c",[[60,30,18.5]])}
    <path fill="#ffc971" d="M76 44L97 63L73 49L61 46Z"/>
    ${oi("#fffada",[[76,46,4]])}
    <path fill="#95dcd7" d="M0 47 Q42 44 84 76 H0Z"/>
    <path fill="#27688b" d="M0 50 Q37 47 76 76 H0Z"/>
    <path fill="#58ac9e" d="M0 57 L15 51 L29 55 L24 60 L43 67 L37 76 H23 L18 67Z"/>`};function c_(n={},e="shore"){return`<svg class="saveArt" viewBox="0 0 112 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
    focusable="false" preserveAspectRatio="xMidYMid slice">
    <g fill="none" stroke="none" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(l_,e)?l_[e]:n.won||n.route?Aw((n.won?n.finish:n.route)==="west",n.won):n.towers||n.charted||n.gen>=4?Ew(n):Tw(n.gen||1)}</g></svg>`}var Rw=new Intl.DateTimeFormat(void 0,{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit"}),h_=n=>n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Cw({state:n,mode:e,progress:t}){if(e==="cell")return"Cell stage \xB7 Tidal pool "+Math.min(3,t.stage+1)+" of 3";if(e==="orbit")return"Orbital survey \xB7 "+t.known.length+" of 4 worlds";let i=Gi[e]?.name||(n.won?"Story complete":n.route?"Crossing to "+ol(n.route):n.track==="star"?"Starfall Grove":n.charted?"The Long Tide":n.gen===4?"Village \xB7 "+n.towers+" of 2 towers":"Shore \xB7 "+n.meals+" of 3 meals");return"Generation "+n.gen+" \xB7 "+i}function u_(n,e=""){let{name:t,state:i,updated:s,temporary:r}=n,o=r?"In this tab only":s?Rw.format(s):"Earlier version";return'<article class="saveRow">'+(i?c_(i,n.mode):"")+'<div class="saveText"><strong dir="auto">'+h_(t)+"</strong>"+(i?"<div>"+Cw(n)+"</div><small>"+o+"</small>":"<div>Unable to read this save.</div>")+"</div>"+e+"</article>"}function f_({store:n,modal:e,playing:t,capture:i,load:s,exit:r,refresh:o,quit:a}){let l=[],c,u,h;function f(_="",v=!1){let b=n.list();l=b.rows;let M=t(),w=l.find(L=>L.auto);c=M?i():w?.state?w:null,o(w);let y=M?"Save your current game in a new slot or overwrite a named save.":w?.state?"Continue opens your autosave. Save it in a new slot or over a named save.":"Load a family to continue its story.",S=l.map((L,E)=>{let C=(L.state?je("load-"+E,"Load"):"")+(c&&!L.auto&&L.state?je("save-"+E,"Save"):"")+je("delete-"+E,"Delete");return u_(L,'<div class="slotActions">'+C+"</div>")}).join("");e("saves","Saved games",(l.length||M?"<p>"+y+"</p>":"")+(c?je("save-new",M?"Save as new":"Save a copy","",!0):"")+(_?'<p role="status" class="'+(v?"saveWarning":"saveNotice")+'">'+h_(_)+"</p>":"")+(b.error?'<p class="saveWarning" role="alert">'+b.error+"</p>":"")+(S||(b.error?"":'<div class="emptySaves"><strong>No saved games yet</strong><p>Start on shore or begin as a cell. Your first autosave will appear here.</p></div>'))+'<div class="saveFooter"><small>Saved in this browser on this device.</small>'+je("save-back",M?"Back to pause":"Back to title")+"</div>")}function d(){let _=1,v=new Set(l.map(M=>M.name.toLowerCase()));for(;v.has("family "+_);)_++;e("saveName","Save as new",'<label for="saveName">Save name</label><input id="saveName" maxlength="'+Ef+'" autocomplete="off" enterkeyhint="done" dir="auto"><p id="nameError" class="saveWarning" role="alert"></p><div class="grid">'+je("saves","Cancel")+je("create-save","Save","",!0)+"</div>");let b=document.getElementById("saveName");b.value="Family "+_,b.focus(),b.select()}function p(){let _=document.getElementById("saveName"),v=_.value.trim();if(!v||l.some(b=>b.name.toLowerCase()===v.toLowerCase())||v.toLowerCase()==="autosave"){document.getElementById("nameError").textContent=v?"That name is already in use. Choose another name.":"Enter a save name.",_.focus();return}t()||n.check(c),n.saveAs(c,v),f("Saved \u201C"+v+"\u201D.")}function x(_,v){if(u=v,h=_,_==="load"&&(v.auto||!l.some(y=>y.auto)&&!t())){m();return}let[b,M,w]=_==="delete"?["Delete this save?",v.auto&&t()?"Deleting the autosave ends this session and returns you to the title. Named saves will stay here.":"This permanently removes only the save shown above.","Delete"]:_==="save"?["Overwrite this save?",(t()?"Your current game":"Your autosave")+" will replace the progress shown above.","Overwrite"]:["Load this game?","Loading replaces the autosave. Your named saves will stay here.","Load"];e("saveConfirm",b,u_(v)+"<p>"+M+'</p><div class="grid">'+je("saves","Cancel")+je("confirm-"+_,w,"",_!=="delete")+"</div>")}function m(){let _=u;if(h==="delete"){if(n.remove(_),_.auto&&t()){a();return}f("Deleted \u201C"+_.name+"\u201D.")}else if(h==="save")t()||n.check(c),n.saveAs(c,_.name,_),f("Updated \u201C"+_.name+"\u201D.");else{if(n.check(_),!_.auto&&n.current()?.raw!==l.find(v=>v.auto)?.raw)throw Error("The autosave changed in another tab. Please select a game again.");s(_)}}function g(_){try{if(_==="saves")f();else if(_==="save-back")r();else if(_==="save-new")d();else if(_==="create-save")p();else if(_==="confirm-"+h)m();else{let v=/^(load|save|delete)-(\d+)$/.exec(_);if(!v)return!1;x(v[1],l[Number(v[2])])}}catch(v){f(v.message,!0)}return!0}return{command:g}}var{sin:$n,cos:Hs,PI:qm,min:Wm,max:d_}=Math,qc=qm*2,Yc=(n,e,t)=>[e*$n(n),t,e*Hs(n)],Ci=(n,e=1)=>new Ne(n).multiplyScalar(e),pl=class{p=[];c=[];face(e,t,i){for(let[s,r,o]of[e,t,i])this.p.push(...s),this.c.push(r.r,r.g,r.b),o!==void 0&&this.c.push(o)}join(e,t){if(e)for(let i=1;i<e.length;i++){let s=e[i-1],r=e[i],o=t[i],a=t[i-1];s[0]!==r[0]&&this.face(s,a,r),o[0]!==a[0]&&this.face(r,a,o)}return t}bulb(e,t,i,s,r,o,a,l=6){let c=[e,t+r,i],u=[e,t-r,i],h=(d,p,x)=>Array.from({length:l+1},(m,g)=>{let _=qc*g/l;return[[e+d*s*$n(_),t+p*r,i+d*s*Hs(_)],Ci(x,.91+.12*Hs(2*_))]}),f=this.join(Array(l+1).fill([u,Ci(o)]),h(1,-.35,o));f=this.join(f,h(.8,.52,a)),this.join(f,Array(l+1).fill([c,Ci(a,1.28)]))}geometry(e=!1){let t=new ht;return t.setAttribute("position",new Xe(this.p,3)),t.setAttribute("color",new Xe(this.c,e?4:3)),e||t.computeVertexNormals(),t}};function Lw(){let n=new pl,e=[0,0,0],t=Array(33).fill([e,Ci(10270534)]);for(let[i,s,r]of[[.24,.028,7841843],[.62,.012,3637576],[.93,.03,5344566],[1,.06,10204224],[1,.007,8009768]]){let o=[];for(let a=0;a<=32;a++){let l=.17+(qc-.34)*a/32,c=a%4===0,u=i*(1+.027*$n(5*l)+.018*Hs(9*l)),h=s+i*(.024*$n(3*l)+.013*$n(7*l))+(c?.025:0);o.push([Yc(l,u,h),Ci(r,c?1.38:.87+.11*Hs(a*9))])}t=n.join(t,o)}for(let[i,s,r]of[[.25,.26,.058],[.37,.21,.026],[-.43,-.42,.042]])n.bulb(i,.043,s,r,r*.7,4035475,13959167,5);return n.geometry()}function Iw(){let n=new pl,e,t=[15962425,16548976,16764331,16774873,16776944,16772082,16760781,16217246];for(let i=0;i<t.length;i++){let s=i/(t.length-1),r=$n(qm*s),o=[.022*r,.094*s*s-.088*r,.66*s],a=[-1,-.7,0,.7,1].map(l=>{let c=Ci(t[i],1.19).lerp(Ci(16136309),.75*l**4);return!i||i===t.length-1?[o,c]:[[o[0]+l*.168*r**.8,o[1]+r*(.063*l*l+.012*l),o[2]],c]});e=n.join(e,a)}return n.geometry()}function Pw(){let n=new pl;n.bulb(0,.068,0,.071,.24,2249787,9155649,7),n.bulb(0,.19,0,.163,.091,2712375,11517500,9),n.bulb(0,.323,0,.147,.146,14109717,16755732,10);for(let e=0;e<19;e++){let t=e*2.39996,i=e<12?.193:.119,[s,r,o]=Yc(t,i,.478-.033*Hs(e*3.49)+(e<12?0:.067)),a=Yc(t,.07,.3),l=(c,u)=>[s+c*Hs(t),r+u,o-c*$n(t)];n.face([a,Ci(15094810)],[l(-.019,0),Ci(16757778)],[l(.019,0),Ci(16772449)]),n.bulb(s,r,o,.032,.055,15959299,16769846,5)}return n.bulb(0,.49,0,.078,.04,16759061,16776842,8),n.geometry()}function Nw(){let n=new pl,e=Array(25).fill([[0,0,0],Ci(405300),.72]);for(let t of[.95,1.19])e=n.join(e,Array.from({length:25},(i,s)=>[Yc(qc*s/24,t,0),Ci(408377),t<1?.52:0]));for(let t=0;t<5;t++){let i;for(let s=0;s<=7;s++){let r=t*qc/5+.94*s/7,o=1.25+.05*$n(6*r+t),a=$n(qm*s/7);i=n.join(i,[-1,1].map(l=>[Yc(r,o+l*.031*a,0),Ci(12252647),a*.62]))}}return n.geometry(!0)}var Xm=[[0,.62,.52],[1.69,.6,.44],[3.18,.69,.56],[4.78,.72,.41],[2.2,1.31,.29],[5.29,1.26,.23]],p_=[[11,.124,.089,1.07,1.14],[9,.103,.44,.96,1],[7,.082,.85,.82,.82]];function m_(n){let e=new Nt;e.name="Rain lilies",n.add(e);let t=new nn({vertexColors:!0,side:pt}),i=new Ft({vertexColors:!0,transparent:!0,depthWrite:!1,side:pt});i.forceSinglePass=!0;function s(f,d,p,x=t){let m=new ln(d,x,p*3);return m.name=f,m.instanceMatrix.setUsage(Zn),m.frustumCulled=!1,e.add(m),m}let r=s("Notched leaves",Lw(),Xm.length),o=s("Pool ripples",Nw(),Xm.length,i);o.renderOrder=3;let a=s("Lily stamens",Pw(),1),l=s("Rose petals",Iw(),p_.reduce((f,d)=>f+d[0],0)),c=new vt;function u(f,d,p,x,m,g,_,v=_,b=_){c.position.set(d,p,x),c.rotation.set(g,m,0,"YXZ"),c.scale.set(_,v,b),c.updateMatrix(),f.setMatrixAt(f.count++,c.matrix)}function h(f,d=[]){if(e.visible=d.length>0,!!e.visible){for(let p of e.children)p.count=0;for(let p=0;p<Wm(3,d.length);p++){let{x,z:m,open:g}=d[p],_=x*.9+m*1.37,v=$n(f*1.64+_),b=.024*v,M=_+.041*$n(f*.73+_);for(let[y,S,L]of Xm){let E=M+y,C=$n(f*1.75+_+3*y),F=S+.022*C,D=x+F*$n(E),A=m+F*Hs(E);u(r,D,.029+.009*C,A,E+1,.028*C,L),u(o,D,.006,A,E+C*.15,0,L*(1+.036*C))}let w=Wm(1,d_(0,g));u(a,x,b,m,M,0,.73+.27*w,.87+.13*w,.73+.27*w);for(let[y,S,L,E,C]of p_){let F=Wm(1,d_(0,w*1.23-.23*L));for(let D=0;D<y;D++){let A=M+qc*D/y+y,z=1.55+(L-1.55)*F+F*(.06*$n(4*A)+.025*$n(f*2+3*A)),O=E*(1+.04*Hs(D*2.8));u(l,x+$n(A)*S,.22+b+.053*L,m+Hs(A)*S,A,-z,C*(.63+.37*F),O,O)}}}for(let p of e.children)p.instanceMatrix.needsUpdate=!0}}return h(0),{update:h}}var{PI:Ym,sin:vn,cos:gs,max:__,min:y_}=Math,Qo=Ym*2,zt=(n=0,e=0,t=0)=>new j(n,e,t),xs=(n,e,t,i)=>zt(n.x+e,n.y+t,n.z+i),Zo=(n,e=1)=>new Ne(n).multiplyScalar(e),Dw=zt(0,1,0),Zc=class{points=[];colors=[];tips=[];face(...e){for(let[t,i,s=0]of e)this.points.push(t.x,t.y,t.z),this.colors.push(i.r,i.g,i.b),this.tips.push(s)}bridge(e,t){for(let i=0;i<e.length;i++){let s=(i+1)%e.length;e[i][0].equals(e[s][0])||this.face(e[i],t[i],e[s]),t[i][0].equals(t[s][0])||this.face(e[s],t[i],t[s])}}branch(e,t=6){let i,s=zt(1,0,0);e.forEach(([r,o,a],l)=>{let c=e[y_(l+1,e.length-1)][0].clone().sub(e[__(0,l-1)][0]).normalize();Math.abs(s.dot(c))>.97&&(s=Dw.clone());let u=s.clone().cross(c).normalize();s=c.clone().cross(u);let h=Array.from({length:t},(f,d)=>{let p=Qo*d/t,x=o*(1+.075*vn(8*d));return[r.clone().addScaledVector(s,x*gs(p)).addScaledVector(u,x*vn(p)),Zo(a,.9+.18*vn(d*4))]});i&&this.bridge(i,h),i=h})}blade(e,t,i,s,r,o,a,l){let c=gs(t),u=vn(t),h;for(let f=0;f<=4;f++){let d=f/4,p=f===4?0:vn(Ym*d),x=r*p,m=xs(e,c*d*i,s*d+o*p,u*d*i),g=Zo(a).lerp(Zo(l),d),_=b=>[xs(m,b*x*u,-.52*x,-b*x*c),Zo(g,b===1?.91:.72),d],v=[_(-1),[m,Zo(g,1.14),d],_(1)];if(h)for(let b=0;b<2;b++)f>1&&this.face(h[b],v[b],h[b+1]),f<4&&this.face(h[b+1],v[b],v[b+1]);h=v}}geometry(){let e=new ht;return e.setAttribute("position",new Xe(this.points,3)),e.setAttribute("color",new Xe(this.colors,3)),e.setAttribute("flutter",new Xe(this.tips,1)),e.computeVertexNormals(),e}};function Fw(){let n=new Zc,e;for(let[t,i,s]of[[-.5,0,9056788],[-.42,.26,13453074],[-.26,.43,15689739],[.025,.49,16754711],[.245,.4,16764732],[.42,.21,16755730],[.46,0,12870418]]){let r=Array.from({length:30},(o,a)=>{let l=Qo*a/30+.13*t,c=gs(6*l),u=i*(1+.09*c),h=Zo(s,.98+.06*c);return a%5===0&&h.lerp(Zo(16772489),.65),[zt(u*gs(l),t,u*vn(l)),h]});e&&n.bridge(e,r),e=r}n.branch([[zt(0,.37,0),.083,5917217],[zt(-.03,.52,0),.052,10525499],[zt(0,.68,0),.019,10008646]]);for(let t=0;t<6;t++){let i=t*Qo/6+.52;n.blade(zt(0,.42,0),i,.44,-.16,.094,.12,3302201,10075465),t%2&&n.blade(zt(0,.48,0),i-.41,.37,.21,.074,.025,4355141,15259973)}return n.geometry()}function g_(n,e,t,i,s){let r=s%2?14273872:12048747;for(let o=0;o<17;o++){let a=o*2.4+i,l=1+.16*vn(7*a),c=o>=9,u=Math.atan2(vn(a),gs(a)+.37),h=xs(e,.22*t*gs(a),.035*o*t,.22*t*vn(a));n.blade(h,u,t*l*(.98+.26*gs(a)),t*(c?.03:-.37)+.17*vn(4*a),t*(c?.22:.29),t*(c?.28:.19),c?4223300:1066815,c?r:6398044)}for(let o=0;o<5;o++){let a=i+o*1.27,l=xs(e,.21*gs(a),.54*t,.21*vn(a));n.blade(l,a,.73*t,.12+.15*vn(o),.137*t,.22*t,10390315,o%2?16751397:16767849)}if(s%2)for(let o=0;o<3;o++){let a=xs(e,.34*(o-1),-.2,.17),l=xs(a,.08,-.58-.21*gs(4*o),.06);n.branch([[e,.026,5392165],[a,.021,9536823],[l.clone().lerp(a,.51),.098,14401080],[l.clone().lerp(a,.22),.119,15502627],[l,0,10504734]],5)}}var Ko=zt(-.17,2.06,.09);function Uw(n){let e=new Zc,t=zt(0,-.17,0),i=zt(.19,1.13,-.22),s=zt(1.46,2.67,-.68);e.branch([[t,.28,7487530],[i,.235,9850928],[zt(.75,1.61,-.48),.21,10904117],[s,.12,9001009],[zt(2.44,3.04,-.72),.075,8676654],[zt(3.14,3.26,-.98),.024,7828274]],9),[[i,-2.15,2.12,-.39,1.37],[i,-.68,2.49,-1.82,1.52],[s,.54,3.63,-.31,1.41],[s,2.81,3.23,-.91,1.45],[s,2.27,2.72,1.05,1.39],[i,1.12,2.51,-2.04,1.22],[t,-1.39,2.57,1.42,1.31]].forEach(([u,h,f,d,p],x)=>{let m=zt(h,f,d),g=u.clone().lerp(m,.58);g.y+=.37,g.x-=.28,e.branch([[u,.124,6700073],[g,.078,9658419],[m,.03,9667377]]),g_(e,m,p,x*.97,x)});let o=zt(-Ko.x,n+2.95-Ko.y,2.8-Ko.z),a=xs(o,-.18,.94,-.38),l=zt(-.26,1.41,.86);e.branch([[zt(0,.22,0),.18,6371105],[l,.133,11231539],[a,.08,12092480],[xs(o,.02,.6,0),.044,7759410],[o,.026,9605682]],7);let c=xs(a,.74,.72,-.54);e.branch([[a,.057,9987124],[c,.024,6582840]]),g_(e,c,1.15,.3,7);for(let u=0;u<5;u++)e.blade(xs(o,0,.57,0),u*2.41,.48,-.13,.104,.13,1988402,13358665);return{tip:o,geometry:e.geometry()}}function Ow(n){let e=new Zc;e.branch([[zt(0,-.38,0),.64,3746594],[zt(0,.36,0),.49,5584168],[zt(-.25,1.18,.03),.34,10113069],[Ko,.288,7815211],[xs(Ko,0,.24,0),.25,8472616]],10);for(let t=0;t<7;t++){let i=Qo*t/7,s=gs(i),r=vn(i);e.branch([[zt(-.17,.82,.03),.155,10179884],[zt(.42*s,.24,.42*r),.16,6897710],[zt(.71*s,n(.71*s,.71*r)+.048,.71*r),.099,5454115],[zt(s,n(s,r)-.09,r),.041,4534559]])}return e.geometry()}function x_(n,e,t,i){let s=[],r=[];for(let l=0;l<16;l++){s.push(0,e(0,t)+.034,t),r.push(.017,.031,.019,1);for(let c of[l*Qo/16,(l+1)*Qo/16]){let u=i*gs(c),h=t+.92*i*vn(c);s.push(u,e(u,h)+.034,h),r.push(.017,.031,.019,0)}}let o=new ht;o.setAttribute("position",new Xe(s,3)),o.setAttribute("color",new Xe(r,4));let a=new lt(o,new Ft({vertexColors:!0,transparent:!0,opacity:.63,side:pt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));return n.add(a),a}function v_(n,e){let t=[],i=Fw(),s={value:0},r=new nn({vertexColors:!0,side:pt}),o=r.clone();o.onBeforeCompile=c=>{c.uniforms.gustTime=s,c.vertexShader=`uniform float gustTime; attribute float flutter;
`+c.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float gust=gustTime*4.3+position.x*1.7+position.z;
      transformed.x+=flutter*.089*sin(gust);
      transformed.y+=flutter*.073*sin(gust*1.8);
      transformed.z+=flutter*.044*cos(gust);
    `)};function a(c,u){let h=new Nt,f=e(c,u-2.8);h.name="Wind tree",h.position.set(c,f,u-2.8),n.add(h);let d=(E,C)=>e(c+E,u-2.8+C)-f,p=d(0,2.8),{tip:x,geometry:m}=Uw(p),g=new lt(Ow(d),r),_=new lt(m,o);_.position.copy(Ko);let v=new lt(i,r);v.name="Golden seedpod",h.add(g,_,v);let b=x_(h,d,0,1.62),M=x_(h,d,2.8,.87),w=zt(0,p+.528,2.8),y=zt();function S(E,C){let F=vn(E*1.58+c*.44+u*.37)+.35*vn(E*3.06+u);if(_.rotation.set(.016*F,.04*vn(1.75*E+c),-.045*F),v.visible=M.visible=C<=1,!v.visible)return;let D=y_(1,C/.78),A=__(0,(C-.78)/.22);v.rotation.set(.07*vn(E*2.9),0,.14*F),y.set(0,-.68,0).applyQuaternion(v.quaternion),v.position.copy(x).applyQuaternion(_.quaternion).add(Ko).add(y),_.rotation.x-=.104*vn(C*Qo*2)*(1-C)**2,v.rotation.set(v.rotation.x*(1-D)+.2*C,C*2.31,v.rotation.z*(1-D)+C*1.26),v.position.lerp(w,D*D),v.position.y+=.13*4*A*(1-A),M.material.opacity=.14+.53*D*D-.13*vn(Ym*A)}function L(){n.remove(h),g.geometry.dispose(),_.geometry.dispose();for(let E of[b,M])E.geometry.dispose(),E.material.dispose()}return{root:h,x:c,z:u,update:S,dispose:L}}function l(c,u){s.value=c;for(let h=0;h<2;h++){let f=u[h],d=t[h];if(!f){d&&(d.root.visible=!1);continue}let{x:p,z:x,drop:m}=f;(!d||d.x!==p||d.z!==x)&&(d?.dispose(),t[h]=d=a(p,x)),d.root.visible=!0,d.update(c,m)}}return{update:l}}var{sin:Kc,cos:Zm,PI:Bw,sqrt:kw,min:zw,max:Km,floor:Hw}=Math,b_=[{rain:620,rings:38,motes:96},{rain:1050,rings:66,motes:170},{rain:1520,rings:94,motes:240}],M_=n=>zw(1,Km(0,n)),S_=n=>n-32*Hw(n/32+.5);function Gw(n,e){let t={value:0};function i(o,a,l,c,u){let h=new Mo;h.setAttribute("position",new Xe([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),h.setIndex([0,1,2,1,3,2]);let f=Float32Array.from({length:a*4},e);h.setAttribute("seed",new ji(f,4));let d="varying vec2 local; varying float alpha;",p=new kn({transparent:!0,depthWrite:!1,uniforms:{clock:t},vertexShader:d+"uniform float clock; attribute vec4 seed; void main(){local=position.xy;"+c+"}",fragmentShader:d+"void main(){"+u+`
#include <colorspace_fragment>
}`}),x=new lt(h,p);return x.frustumCulled=!1,x.name=o,x.renderOrder=l,n.add(x),x}let s=i("Sun shower",1520,5,`
   vec3 box=vec3(32.,12.,32.);
   vec3 velocity=vec3(1.42,-7.2-3.8*seed.w,.45);
   vec3 d=mod(seed.xyz*box+clock*velocity-cameraPosition+.5*box,box)-.5*box;
   vec4 p=viewMatrix*vec4(d+cameraPosition,1.);
   vec3 v=mat3(viewMatrix)*velocity;
   vec2 direction=v.xy-v.z*p.xy/min(-1.4,p.z);
   vec2 side=vec2(direction.y,-direction.x)/max(.01,length(direction));
   alpha=smoothstep(1.4,4.8,-p.z)*(1.-smoothstep(9.,16.,length(d)))
        *(1.-smoothstep(4.3,6.,abs(d.y)))*(.23+.22*seed.w);
   p.xy+=side*local.x*(.006-.00068*p.z)+direction*local.y*.017;
   gl_Position=projectionMatrix*p;
 `,`
   float fade=(1.-abs(local.x))*(1.-local.y*local.y);
   gl_FragColor=vec4(.76,.93,.99,alpha*fade);
 `),r=i("Rain on the pond",94,3,`
   float cycle=clock*(1.1+.68*seed.w)+seed.z;
   float age=fract(cycle);
   vec2 uv=fract(seed.xy+floor(cycle)*vec2(.381966,.754878));
   float angle=uv.x*6.283185;
   vec2 center=vec2(cos(angle),sin(angle))*sqrt(uv.y)*8.39;
   float radius=.047+(.28+.17*seed.w)*age*(1.34-.34*age);
   vec2 p=center+vec2(position.x,-position.y)*radius;
   gl_Position=projectionMatrix*viewMatrix*vec4(p.x,.016,p.y,1.);
   alpha=.55*(1.-age)*(1.-smoothstep(12.,32.,gl_Position.w));
 `,`
   float r=length(local);
   float edge=max(.065,fwidth(r));
   float crest=1.-smoothstep(.0,edge+.065,abs(r-.84));
   float trough=1.-smoothstep(.0,edge+.065,abs(r-.68));
   gl_FragColor=vec4(mix(vec3(.018,.16,.21),vec3(.88,1.,.91),crest),
                     alpha*(crest+.58*trough)*min(1.,.22/edge));
 `);return(o,a,l)=>{t.value=o,s.geometry.instanceCount=l.rain,r.visible=a.position.x**2+a.position.z**2<42**2,r.geometry.instanceCount=l.rings}}function Vw(n,e){let t=new ht;t.setAttribute("position",new Xe([0,0,-1,-.08,.06,-.69,.08,.06,-.69,-.42,.13,-.21,.01,-.04,-.24,.48,.18,-.28,-.31,.12,.42,.05,-.01,.39,.35,.02,.33,.07,.26,1],3)),t.setIndex([0,1,2,1,3,4,1,4,2,2,4,5,3,6,4,4,6,7,4,7,5,5,7,8,6,9,7,7,9,8]),t.computeVertexNormals();let i=new ln(t,new nn({side:pt}),110);i.name="Autumn gusts",i.instanceMatrix.setUsage(Zn),i.frustumCulled=!1;let s=[15311154,11359016,13464091,15187273,10719799].map(u=>new Ne(u));for(let u=0;u<110;u++)i.setColorAt(u,s[u%s.length]);let r=new ht,o=new tn(new Float32Array(390),3).setUsage(Zn);r.setAttribute("position",o);let a=new xo(r,new Br({color:16772014,size:.053,transparent:!0,opacity:.63,depthWrite:!1}));a.material.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
     diffuseColor.a*=1.-smoothstep(.12,.5,length(gl_PointCoord-.5));
     #include <opaque_fragment>
   `)},a.frustumCulled=!1,a.name="Windborne pollen",a.renderOrder=4,n.add(i,a);let l=Array.from({length:240},()=>({x:32*e(),z:32*e(),h:e(),phase:2*Bw*e(),size:.078+.077*e()})),c=new vt;return(u,h,f)=>{let d=f.motes,p=h.position,x=2.44*u+1.03*Kc(1.27*u)+.33*Kc(2.18*u),m=0,g=0;for(let _=0;_<d;_++){let v=l[_],b=_%2===0&&m<110,M=.94*u+v.phase,w=S_(v.x+x+.56*Kc(M)-p.x),y=S_(v.z+.32*x+1.07*Zm(M)-p.z),S=kw(w*w+y*y),L=M_((S-1.6)*.53)*M_((16-S)*.38),E=p.x+w,C=p.z+y,F=Km(0,Kt(E,C))+.32+4.2*v.h*v.h+.24*Kc(1.9*M)+.56*(1+Zm(1.37*u-.31*E));if(b){let D=v.phase+u*(1.7+v.size*9);c.position.set(E,F,C),c.rotation.set(.55*Kc(1.55*D),D,1.13*Zm(D*.79)),c.scale.setScalar(v.size*Km(1e-4,L)),c.updateMatrix(),i.setMatrixAt(m++,c.matrix)}else L>.38&&o.setXYZ(g++,E,F,C)}i.count=m,i.instanceMatrix.needsUpdate=!0,r.setDrawRange(0,g),o.needsUpdate=!0}}function w_(n){let e=689266,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,i=new Nt,s=new Nt;i.visible=s.visible=!1,n.add(i,s);let r=Gw(i,t),o=Vw(s,t);return{update(a,l,c,u,h=1){i.visible=u==="rain",s.visible=u==="wind";let f=b_[h]||b_[1];i.visible&&r(l,c,f),s.visible&&o(l,c,f)}}}var Ct=n=>document.getElementById(n),jm=n=>document.querySelectorAll(n),{sin:xi,cos:Mr,atan2:wr,hypot:Gs,PI:vl,min:Li,max:Fn}=Math,Ww=j,Wi=(n,e)=>{Ct(n).textContent!==e&&(Ct(n).textContent=e)},Ht=(n,e)=>{Ct(n).hidden=!e},bl=r_(),A_="tidekin.settings";function Xw(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function qw(n,e){try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}}var Vt={sound:!0,music:!0,guidance:0,quality:1,reverse:!1,sensitivity:1,...Xw(A_)},q=sl(),gi=bl.current(),bt="title",yt="",Rn=0,e0=0,R_=0,na=null,Sr=null,eu,Bt,xl,Pi,C_,L_,I_,jn,bn,mn,Jt,_l,Jc,P_,Tr=0,eo=.31,oa=5,ia="",bs=0,Vs=0,st=null,Er=0,Ms=0,Un=0,$r=0,Qm=0,Jo=0,$o,ai=Rm(),Xi=!1,aa,Nf,jr,tu="",jo=!1;function On(n){Vt.sound&&Nf?.cue(n)}function sa(n,e){aa.burst(n,e),On(n)}function Df(){let n=yt&&yt!=="win"||bt==="title"||document.hidden||!Vt.music?"quiet":Xi?"chase":q.route?"urgent":"calm";Nf?.update(n,Vt.sound,bt==="shore"?ko(q):"")}var Qc,t0="",$t={},br={},_s=null,ml=null,ta=[0,0],T_=0,Rf=-1/0,$c=(n,e,t)=>n+wr(xi(e-n),Mr(e-n))*t;function An(n,e=3.5){Wi("notice",n),R_=e}function N_(){let n=bt==="shore"?{facing:Tr,tilt:eo,zoom:oa,warden:Vs,watch:Un,gather:Ms,pip:ea(),partner:[mn.root.position.x,mn.root.position.z],meal:st?.seasonal?"seasonal":st?.i,ate:st?.elapsed}:null;return{state:q,mode:bt,view:n,progress:na?.snapshot()??null}}function jt(){if(!(bt==="title"||q.hp<=0||yt.startsWith("save"))){e0=5;try{gi=bl.autosave(N_()),gi.temporary&&An("Storage unavailable. Keep this tab open to continue.")}catch(n){An(n.message)}}}var Yw=f_({store:bl,modal:_i,playing:()=>bt!=="title",capture:N_,load:G_,refresh:s0,exit(){ys(),bt!=="title"&&gl()},quit(){H_(!1)}});function D_(){!Qc&&window.AudioContext&&(Qc=new AudioContext,Nf=qx(Qc),Df()),Qc?.state==="suspended"&&Qc.resume()}var Zw=matchMedia("(pointer:coarse)");function $m(){return Zw.matches||innerWidth<=850}function n0(){Rf=-1/0,$t={},br={},_s=ml=null,ta=[0,0],Ct("stick").firstElementChild.style.transform=""}function F_(n){for(let e of["splash","toolbar","hud"])Ct(e).inert=n}function _i(n,e,t){F_(!0),yt=n,n0(),Ht("modal",!0),Ct("sheet").dataset.page=n;let i=n==="saves"?"save-back":n.startsWith("save")?"saves":n==="help"?"back":n==="map"?"close":n==="lineage"?"map":"",s=i?'<button class="dismiss" aria-label="Close" data-go="'+i+'">\xD7</button>':"";Ct("body").innerHTML=s+'<div class="section">Tidekin &nbsp; / &nbsp; '+(bt==="title"?"THE LONG TIDE":n==="evolve"?"NATURAL SELECTION":"GENERATION "+q.gen)+'</div><h2 id="dialog-heading">'+e+"</h2>"+t,Ct("sheet").scrollTop=0,Ct("sheet").focus({preventScroll:!0})}function ys(){yt==="win"&&(Ht("hud",!0),Ht("toolbar",!0),Ct("modal").classList.remove("outlook")),yt==="evolve"&&jr&&jr.reset(),jo=!1,F_(!1),yt="",Ht("modal",!1),n0()}function U_(){t0=yt,_i("help","How to play",wx(bt==="title"&&gi?.state?gi.state:q,bt,Pi.fruit))}function Lf(){yt!=="settings"&&(t0=yt),_i("settings","Settings",je("full","Fullscreen <span>"+(document.fullscreenElement?"Exit":"Enter")+"</span>")+je("sound","Sound <span>"+(Vt.sound?"On":"Off")+"</span>")+je("music","Coast ambience <span>"+(Vt.music?"On":"Off")+"</span>")+je("guidance","Trail hints <span>"+["Brief","Always","On request"][Vt.guidance]+"</span>")+je("quality","Graphics <span>"+["Low","Balanced","High"][Vt.quality]+"</span>")+je("reverse","Invert vertical look <span>"+(Vt.reverse?"On":"Off")+"</span>")+je("sense","Look sensitivity <span>"+Math.round(Vt.sensitivity*100)+"%</span>")+"<p>Open Saved games from the title or pause menu to keep a named copy. Progress stays in this browser.</p>"+je("back","Done","",!0))}function gl(){bt==="title"||yt||(jt(),_i("pause","Game paused",(bt==="shore"?"<p>"+Uc(q,Pi.fruit)+"</p>":"")+je("close","Resume","",!0)+je("saves","Saved games <span>\u203A</span>","Save, load or delete a game")+(bt==="shore"?q.route?je("rest","Return to the pond"):je("map","Map & adventures"):bt!=="cell"?je("leave","Return to shore"):"")+je("help","How to play")+je("settings","Settings")+je("title","Return to title")))}function If(){if(bt!=="shore")return;let n=ll(q,Pi.fruit),e=q.route?je("close","Continue to "+ol(q.route),"Follow the high ground and call Pip on the ridge.",!0):q.won?je("ending","Story complete","Remember the crossing",!0):je("main",q.track==="star"?"Return to the family story":"Follow the family story",Uc(q,Pi.fruit),!0);_i("map","Your coast",'<div class="atlas"><div>'+e+Tx(q)+'<canvas id="chart" width="760" height="422" aria-label="Island map"></canvas>'+Tm(q)+je("lineage","Family journal <span>\u203A</span>",Kx(q))+"</div><div>"+(q.route?"<p>The low trails are flooding. Pip can swim. Stay close on the crossing.</p>":Ex(q))+"</div></div>"+je("close","Back to shore"));let t=Ct("chart").getContext("2d");t.save(),t.translate(380,210);for(let r=-72;r<72;r++)for(let o=-72;o<72;o++){let a=Kt(o,r);Gs(o,r)>70||(t.fillStyle=a<q.tide*3?"#166682":a<q.tide*3+.5?"#c6b682":a<3?"#397565":a<6?"#50816e":"#a7b397",t.fillRect(o*2.78,r*2.78,3,3))}t.textBaseline="middle",t.font="600 28px system-ui";let i=[];function s(r,o,a,l=1){let[c,u]=r.map(f=>f*2.78),h=t.measureText(o).width;for(let f of[0,40,-40,80,-80]){let d=c+l*16,p=u+f,x=l===1?d:d-h,m=x+h;if(!(Math.abs(p)>193||i.some(g=>x<g.hi+8&&m>g.lo-8&&Math.abs(p-g.v)<35))){i.push({lo:x,hi:m,v:p}),f&&(t.beginPath(),t.moveTo(c,u),t.lineTo(c,p),t.lineTo(d,p),t.lineWidth=2,t.strokeStyle=a,t.stroke()),t.fillStyle=a,t.textAlign=l===1?"left":"right",t.strokeStyle="#09282b",t.lineWidth=5,t.strokeText(o,d,p),t.fillText(o,d,p);break}}t.beginPath(),t.arc(c,u,9,0,vl*2),t.fillStyle=a,t.fill()}if(s([0,-38],"Starfall","#e3c5ed"),s(il,"Village","#faf0bc"),s(zs.east,"Dawn Spires","#fff3cc"),s(zs.west,"Moonwood","#fff3cc",-1),Ai(n)&&q.gen===3)for(let[r,o]of gr.entries())s(o,r?"East":"West",n[4]===r?"#ffd062":"#d5e4c8",r?1:-1);else n&&!q.route&&n[0]!==il&&s(n[0],Ai(n)?"Lilies":n[2]==="Feed"?"Sunfruit":n[2],"#ffd062");s(q.pos,"You","#acfdec",q.pos[0]>0?1:-1),t.restore()}function O_(){bt==="shore"&&_i("lineage","Family journal",Qx(q)+je("map","Back to map","",!0))}function Ff(){let n=_x(q);jt(),tu=n.options[0],jo=!1,_i("evolve","Generation "+(q.gen+1)+" of 4",'<div class="growView"><div><canvas id="creature" aria-label="Drag to turn the descendant"></canvas><div class="compare"><span>Drag to turn</span><button id="compare">Hold to see parent</button></div></div><div class="traits"><p class="season">'+zm(n)+'</p><div class="offspring">'+n.options.map(e=>Zx(q,e)).join("")+"</div>"+je("inherit","Follow this branch","",!0)+"</div></div>"),B_(tu),Ct("compare").onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId),jo=!0},Ct("compare").onlostpointercapture=()=>{jo=!1},Ct("compare").onkeydown=e=>{["Enter","Space"].includes(e.code)&&(jo=!0)},Ct("compare").onkeyup=Ct("compare").onblur=()=>{jo=!1}}function B_(n){tu=n;for(let e of jm('.traits [data-go^="pick-"]'))e.setAttribute("aria-pressed",String(e.dataset.go==="pick-"+n));document.querySelector('[data-go="inherit"]').textContent="Follow the young with "+Hm(q,n).toLowerCase()}function i0(){let n=ol(q.finish||"east");Jo=0,aa.reset(),Ht("hud",!1),Ht("toolbar",!1),Ct("modal").classList.add("outlook"),_i("win","Above the tide","<p>The low paths lie underwater. Here at "+n+', Pip answers your call. Your family is safe.</p><div class="grid">'+je("title","Finish the story","",!0)+je("roam","Explore the coast")+"</div>")}function Kw(n){Rn+=n,Jo+=n;let[e,t]=zs[q.finish]||zs.east,i=wr(-e,38-t),s=i+vl/2,r=xi(s),o=Mr(s);for(let[h,f,d,p]of[[mn,-2.06,.19,.92],[bn,0,.39,1],[Jt,1.51,-.67,.58]])h.root.visible=!0,h.root.rotation.set(0,i+d,0),h.root.scale.setScalar(p),Ii(h,[e+r*f,t+o*f]),h.update(n,h===bn&&Jo<.94||h===Jt&&Jo>.78&&Jo<1.91?"sing":"idle",h===mn?nl(q):q.rank,Rn+f);for(let h of[..._l,...Jc])h.root.visible=!1;let a=Bt.aspect<.85,l=Fn(5.5,6/Bt.aspect)+.85*(1-Math.exp(-Jo*.39)),c=i+(e<0?.63:-.16)+.06*xi(Jo*.18),u=Kt(e,t);Bt.position.set(e-xi(c)*l,u+l*.41,t-Mr(c)*l),Bt.lookAt(e,u+(a?-1.74:-.01),t),o0(1),Pi.update(Rn,{...q,tide:1}),W_()}function k_(n,e){if(al(q)){Ff();return}let t=n==="star"?"Your family learned the lantern call.":"Your family made it home from "+rl(n)+".";_i("reward",rl(n),"<p>"+(e?t:"The family remembers this place.")+"</p><p>"+Uc(q,Pi.fruit)+"</p>"+je(q.won?"roam":"main",q.won?"Explore freely":"Follow the family story","",!0)+je("map","View map"))}function z_(){_i("escape","The Long Tide","<p>From the watchtower you see the tide turning. The low paths will flood first. Lead Pip to either ridge, then call your family together. You can swim if the water overtakes you.</p>"+je("east","Dawn Spires","A low crossing by the red stone ridge. A good route for swimmers.")+je("west","Moonwood","The higher forest trail stays dry longer.")+je("close","Stay in the village"))}function Uf(n){bt=n,ys(),ai=Rm(),Xi=!1,st=null,Ms=Un=$r=0,Er=n==="shore"&&Vt.guidance!==2?9:0,aa.reset(),Ct("vignette").style.opacity="0",Bt.fov=49,Bt.updateProjectionMatrix(),Ht("splash",n==="title"),Ht("hud",n!=="title");let e=n==="cell"||n==="orbit",t=n==="shore";Ht("sea",!e),Ht("micro",e),Ht("stats",t),Ht("target",!1),Ht("nav",!1),Ht("objective",!0),Ht("kb",!0),Ct("hudbuttons").querySelector('[data-go="map"]').hidden=!t,document.querySelector('[data-go="pause"]').hidden=n==="title",Ct("moves").classList.toggle("single",!t);for(let i of jm("#moves button:not(#primary)"))i.hidden=!t;Ht("primary",!0),An("",0),bs=0,n==="title"&&(q_(0,""),s0(bl.current()))}function s0(n){gi=n;let e=document.querySelector('[data-go="continue"]');e.hidden=!gi?.state,e.textContent=gi?.mode==="shore"&&gi.state.won&&!gi.state.track?"View completed story":gi?.mode==="cell"?"Continue as a cell":gi?.mode&&gi.mode!=="shore"?"Continue adventure":"Continue family",document.querySelector('[data-go="shore"]').classList.toggle("sun",e.hidden)}function Of(){if(na&&Sr){jn.add(bn.root);let n=new Set;Sr.traverse(e=>{for(let t of[e.geometry,...Array.isArray(e.material)?e.material:[e.material]])t&&!n.has(t)&&(t.dispose(),n.add(t))})}na=Sr=null}function ra(n){if(tl(q),mf(q),Of(),Uf("shore"),Tr=q.heading-vl,eo=.32,oa=5.35,n){if(Tr=n.facing,eo=n.tilt,oa=n.zoom,Vs=n.warden,Un=n.watch,Ms=n.gather,n.meal==="seasonal")st=Mm(q),st&&Number.isFinite(n.ate)&&(st.elapsed=Ri(n.ate,0,2.55));else if(Number.isInteger(n.meal)){let i=Cm(q,Pi.fruit);i&&i.i===n.meal&&(st={...i,elapsed:n.ate})}}bn.root.rotation.set(0,q.heading,0);let[e,t]=q.pos;Ii(bn,q.pos),mn.root.rotation.y=Jt.root.rotation.y=q.heading,Ii(mn,n?.partner??xl.resolve(e-1.8,t+1.9)),Ii(Jt,n?.pip??xl.resolve(e+1.6,t+2)),mn.root.visible=Jt.root.visible=!0,jt(),al(q)&&Ff()}function H_(n=!0){n&&jt(),Of(),q=sl(),Uf("title")}function G_(n){if(n?.state){if(Of(),q=JSON.parse(JSON.stringify(n.state)),q.won&&(q.route="",q.tide=0),(q.star===3||q.route)&&(q.track=""),Vs=0,n.mode!=="shore"){tl(q),jc(n.mode,n.progress);return}ra(n.view),q.won&&!q.track?i0():!n.view&&!yt&&Vt.guidance!==2&&ll(q,Pi.fruit)&&vs()}}function E_(n){if(n==="continue"){G_(bl.current());return}if(gi&&yt!=="replace"){_i("replace","Start a new family?","<p>Starting over replaces your autosave. Named saves stay safe.</p>"+je("saves","Saved games","Keep a copy of your autosave first.")+je("new-"+n,"Replace autosave")+je("close","Cancel","",!0));return}q=sl(),Vs=0,n==="cell"?jc(n):ra()}function jc(n,e){q.track="",Of(),Uf(n),n==="cell"?na=H1(Ct("micro"),e):n==="orbit"?na=q1(Ct("micro"),e):(Sr=new Ur,Sr.background=new Ne(8902374),V_(Sr),bn.root.scale.setScalar(1),na=nx(n,Sr,Bt,bn,e)),jt()}async function Qw(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else throw Error()}catch{_i("full","Fullscreen unavailable","<p>Open the game in a standalone browser tab. On iPhone, choose Share and Add to Home Screen.</p>"+je("close","Close"))}}function Jr(n){if(D_(),n==="full"){Qw();return}if(!((n==="saves"||yt.startsWith("save"))&&Yw.command(n)))if(n.startsWith("pick-")&&yt==="evolve")B_(n.slice(5));else if(["cell","shore","continue"].includes(n))E_(n);else if(n.startsWith("new-"))E_(n.slice(4));else if(n==="pause")gl();else if(n==="settings")Lf();else if(n==="help")U_();else if(n==="back")ys(),t0==="pause"&&gl();else if(n==="close")ys();else if(n==="map")If();else if(n==="lineage")O_();else if(n==="title")H_();else if(n==="leave")ra();else if(n==="other-grove"&&vm(q))st=null,ys(),vs(),jt();else if(n==="fruit-trail"||n==="season-trail")cx(q,n==="season-trail")&&(st=null,ys(),vs(),jt());else if(n==="main"||n==="star"||n==="roam")n==="star"&&(st=null),q.track=n==="star"&&q.star<3?"star":"",ys(),vs(),jt();else if(n==="ending"&&q.won)i0();else if(n==="lantern")!yt&&bt==="shore"&&r0();else if(n.startsWith("replay-")&&q.trips.includes(n.slice(7))){let e=n.slice(7);_i("replay","Replay "+Gi[e].name+"?","<p>You already finished this adventure. Replaying it is optional and won\u2019t advance the story.</p>"+je("map","Back to map","",!0)+je("again-"+e,"Replay adventure"))}else n.startsWith("again-")&&q.trips.includes(n.slice(6))?jc(n.slice(6)):Gi[n]&&!q.trips.includes(n)?jc(n):n==="orbit"&&q.towers===2&&!q.route?jc("orbit"):n==="rest"?(yt==="lost"&&q.gen===3&&q.forage?.tree===1&&vm(q),q.route="",q.tide=0,q.pos=[0,17],q.hp=q.breath=100,ra()):zs[n]&&gx(q,n)?(ys(),vs(),On("call"),jt()):n==="inherit"&&yt==="evolve"?yx(q,tu)&&(ys(),sa("evolve",q.pos),Vs=2.35,vs(),jt(),al(q)?Ff():q.gen===2?An("Rain stirs the pond. Pink lilies are rising through the water.",4):q.gen===3?An("Two trees bear seedpods. Choose a trail on the map.",4):q.gen===4&&An("Your family can now build watchtowers. Gather reeds by the village.")):["sound","music","reverse","quality","sense","guidance"].includes(n)&&(n==="sense"?Vt.sensitivity=Vt.sensitivity>=1.5?.5:Vt.sensitivity+.25:n==="guidance"?(Vt.guidance=(Vt.guidance+1)%3,Er=0):Vt[n]=n==="quality"?(Vt[n]+1)%3:!Vt[n],qw(A_,Vt),Df(),Pf(),Lf())}function vs(){Er=7;let n=nu();if(!n)return;let[e]=n;Tr=wr(q.pos[0]-e[0],q.pos[1]-e[1]),eo=Ai(n)?q.gen===2?.42:.16:.33}function Pf(){let n=innerWidth,e=innerHeight,t=Li(devicePixelRatio,[.75,1.2,1.8][Vt.quality],Math.sqrt(24e5/(n*e)));eu.setPixelRatio(t),eu.setSize(n,e,!1),Bt.aspect=n/e,Bt.updateProjectionMatrix(),Ct("micro").width=Math.round(n*Li(1.5,devicePixelRatio)),Ct("micro").height=Math.round(e*Li(1.5,devicePixelRatio))}function V_(n){let e=new bo(16775924,11322546,1.83),t=new ts(16773064,2.36);t.position.set(24,44,20),n.add(t,e),n===jn&&($o={sky:e,star:t})}function Ii(n,e,t=0){n.root.position.set(e[0],Fn(Kt(...e),q.tide*3-.37*n.root.scale.x)+t,e[1])}function yl(n,e,t,i=70){let s=n[0]+e,r=n[1]+t,o=Li(1,i/Fn(.01,Gs(s,r)));if(s*=o,r*=o,q.gen===3)for(let[a,l]of gr){let c=s-a,u=r-l+2.8,h=Gs(c,u);h<1.1&&(s=a+1.1*c/(h||1),r=l-2.8+1.1*(h?u/h:1))}for(let a=0;a<q.towers;a++){let l=a?3.1:-3.1,c=Gs(s-l,r-38);c<1.82&&(s=l+1.82*(s-l)/(c||1),r=38+1.82*(r-38)/(c||1))}return xl.resolve(s,r)}function Jw(n,e){let t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=i.createRadialGradient(32,32,1,32,32,32);s.addColorStop(0,"rgba(12,27,13,.72)"),s.addColorStop(.55,"rgba(12,27,13,.36)"),s.addColorStop(1,"rgba(12,27,13,0)"),i.fillStyle=s,i.fillRect(0,0,64,64);let r=new lt(new Ui(2*e,2.6*e,6,8),new Ft({map:new _o(t),transparent:!0,depthWrite:!1}));r.rotation.x=-vl/2,r.scale.set(.64,1,1),n.root.add(r);let o=r.geometry.attributes.position,a=new nt;r.updateMatrix(),n.shade=()=>{if(!n.root.visible)return;n.root.updateMatrix();let l=a.multiplyMatrices(n.root.matrix,r.matrix).elements;if(r.visible=l[9]>.2&&Kt(l[12],l[14])>=q.tide*3-.03,!!r.visible){for(let c=0;c<o.count;c++){let u=o.getX(c),h=o.getY(c),f=Kt(l[12]+u*l[0]+h*l[4],l[14]+u*l[2]+h*l[6]);o.setZ(c,(f+.023-l[13]-u*l[1]-h*l[5])/l[9])}o.needsUpdate=!0}}}function W_(){bn.shade(),Jt.shade(),mn.shade(),_l.forEach(n=>n.shade()),Jc.forEach(n=>n.shade()),eu.render(jn,Bt)}function Jm(n,e,t,i,s,r,o=null,a=""){let l=n.root.position,c=Gs(e-l.x,t-l.z),u=Li(c,i*Li(11,1.25+c*2.4)),h=(e-l.x)/(c||1),f=(t-l.z)/(c||1),d=c>.18;n.root.scale.setScalar(s),d?Ii(n,yl([l.x,l.z],h*u,f*u)):Ii(n,[l.x,l.z]);let p=o&&Gs(o[0]-l.x,o[1]-l.z)<=1.85;if(d||p){let m=p?wr(o[0]-l.x,o[1]-l.z):wr(h,f);n.root.rotation.y=$c(n.root.rotation.y,m,1-Math.exp(-i*7))}let x=Kt(l.x,l.z)<q.tide*3-.31;n.update(i,a||(x?"swim":p?"feed":c>1.75?"run":d?"walk":"idle"),r,Rn+(n===Jt?.71:1.39))}function nu(){return ll(q,Pi.fruit)}function iu(n){return!!n&&Ut(q.pos,n[0])<=(Ai(n)||n[2]==="Feed"?2.48:2.95)}function ea(){let n=Jt.root.position;return[n.x,n.z]}function X_(n,e){if(!n){If();return}if(!e){vs();return}let t=n[2];if(Er=Vt.guidance===2?0:6,Ai(n)){q.forage.progress===1?(st=Mm(q),st&&On(q.gen===2?"young":"feed")):ux(q)&&(vs(),Ms=4,ia="sing",bs=.85,On(q.gen===2?"young":"call"),jt());return}if(t==="Feed"){st=Cm(q,Pi.fruit),st&&On("call");return}if(bs=.95,ia="feed",t==="Sing"){if(ia="sing",On("call"),q.notes=0,q.rank.star=++q.star,q.hp=100,Vs=12,q.star===3){q.track="",jt(),k_("star",!0);return}An(q.star===1?"Star feelers stir in the wind.":"Amber fins let you run farther.")}else if(t==="Gather")q.wood++,On("feed"),An("Carry the reeds back to the village.");else if(t==="Build")q.towers++,On("step"),An(q.towers===1?"One more bundle for the tide mill.":"The watchtower looks out over both ridges.");else if(t==="Watch")bs=0,Un=.001,Tr=0,eo=.32,An("The birds are leaving the low ground.",3);else if(t==="Escape")z_();else if(t==="Call"){r0();return}jt()}function r0(){if(st||Un||yt)return;let n=nu();if(Ai(n)&&n[2]==="Call"&&iu(n)){X_(n,!0);return}if(q.route&&iu(n)){if(Sx(q,ea())){On("call"),jt(),i0();return}An("Wait for Pip to reach you, then call again.")}Ms>5||(ai.hesitate&&!ai.waited&&An("Pip follows your voice.",1.5),Ms=6,ia="sing",bs=1.12,On("call"),q.star===3&&q.ward<=0&&(q.ward=24,Vs=6,jt()))}function $w(n,e,t){if(n==="alert"){On("alert");return}if(n==="miss"||n==="tired"){n==="miss"?(ia="bite",bs=.44,ai.bite=.38,On(n)):An("You need to catch your breath.",1.5);return}if(n==="hurt"||n==="block"){st=null,sa("hurt",q.pos);return}n==="bite"&&(ia="bite",bs=.44),n==="counter"?sa("counter",q.pos):sa("hit",e.pos),t&&jt()}function jw(n,e){let t=zx(q,ai,n,{...e,protected:Vs>0||Un>0},yl,$w);Xi=!!t;for(let[i,s]of q.hunters.entries()){let r=_l[i],o=Ut(s.pos,q.pos);r.root.visible=s.hp>0?o<36:s.death>0,r.root.visible&&(Ii(r,s.pos),r.crouch??=0,r.crouch+=(+(s.behavior==="crouch")-r.crouch)*(1-Math.exp(-n*9)),r.root.rotation.set(.09*r.crouch,s.angle||0,s.hp?0:1.33*(1-s.death),"YXZ"),r.root.scale.setScalar(1.13*(s.hp?1:Ri(s.death*3))),r.root.scale.y*=1-.16*r.crouch,r.update(n,s.action||"idle",{},Rn+i*.47))}Ht("target",Xi),t&&Wi("target",t.behavior==="crouch"?"The Bankstalker crouches.":t.behavior==="recover"?"It pulls back.":"A Bankstalker is close.")}function eT(n,e){let[t,i]=q.pos,s=xi(q.heading),r=Mr(q.heading),o=Ms||Xi,a=o?1.18:1.72,l=o?-.88:st?0:.24+.42*xi(Rn*.82),c=bm(q),u=nl(q);if(c){let _=q.forage,v=gr[_.index],b=xi(vl*_.reach);Jm(mn,...c,n,.92,u,[v[0],v[1]-2.8],b>.03?"jump":""),b>0?(mn.root.position.y+=b*(.54+.14*u.legs+.09*u.wings),mn.root.rotation.x=-b*.21):mn.root.rotation.x=0}else mn.root.rotation.x=0,Jm(mn,t-1.42*s+1.8*r,i-1.42*r-1.8*s,n,.92,u);let h=st?.side||[t+l*s-a*r,i+l*r+a*s],f=_=>Kt(..._)<q.tide*3-.31,d=Ux(q,ai,n,f(q.pos),f(ea()),Ms>0);if(d==="listen"||d==="wait"){d==="listen"&&(On("young"),An("Pip hesitates at the water. "+($m()?"Tap Call Pip.":"Press R to call."),2.8));let _=ea();Ii(Jt,_),Jt.root.rotation.y=$c(Jt.root.rotation.y,wr(t-_[0],i-_[1]),1-Math.exp(-8*n)),Jt.update(n,"sing",q.rank,Rn)}else Jm(Jt,...h,n,.53+q.meals*.1,q.rank,st?.p),d==="learned"&&(On("young"),Xi||An(q.route?"Pip paddles after you.":"Pip has learned to swim beside you."),jt());for(let[_,v,b]of[[mn,bn,1.75],[Jt,bn,1.38],[Jt,mn,1.41]]){let M=_.root.position,w=v.root.position,y=Gs(M.x-w.x,M.z-w.z);y<b&&Ii(_,yl([w.x,w.z],b*(M.x-w.x)/(y||1),b*(M.z-w.z)/(y||1)))}let p=mn.root.position,x=hx(q,n,ea(),[p.x,p.z],e);if(x&&(Er=Vt.guidance===2?0:6,x==="open"?On("young"):x==="closed"?An("The petals folded. Float again when the water is still."):(x==="shake"||x==="landed")&&On(x),jt()),!st)return;let m=st.seasonal,g=m?dx(q,st,ea(),n):Fx(q,st,ea(),n,!1);if(g==="done"){sa("feed",st.p),aa.burst("pickup",st.p),st=null,Er=Vt.guidance===2?0:5;let _=(!m||q.gen===3)&&Nm(q);if(jt(),al(q)){Ff();return}m?(vs(),An(_?"Pip is nearly full. A Bankstalker caught the scent.":"One meal left. Pip can finish with sunfruit.",4)):_&&An("A Bankstalker has picked up the scent. Move quietly or cross the pond.",4)}else g==="stop"&&(st=null)}function tT(n,e){if(q.time+=n,q.ward=Fn(0,q.ward-n),Vs=Fn(0,Vs-n),bs=Fn(0,bs-n),Er=Fn(0,Er-n),Ms=Fn(0,Ms-n),Mx(q,n),Un&&(Un+=n,Un>=3.4)){Un=0,q.charted=!0,jt(),z_();return}let t=nu(),i=e.x,s=e.y,r=t&&($t.ArrowUp||$t.follow)&&!$t.KeyW;r&&!Un&&!st&&(vs(),i=0,s=Ut(q.pos,t[0])<(Ai(t)?1.95:1.6)?0:1),st&&(st.brake=(st.brake||0)+n,(r||st.brake<.22)&&(i=0,s=0)),Un&&(i=0,s=0,e={});let o=Li(1,Gs(i,s)),a=Kt(...q.pos)<q.tide*3-.31;st&&(o>.08||e.guard||e.bite||e.jump)&&(st=null);let l=o>.05&&e.speed&&q.breath>1&&!e.guard,c=o>.05?Tr+wr(i,-s):q.heading,u=q.pos;e.jump&&!a&&!e.guard&&Nx(ai,q,c,l)&&(sa("bound",q.pos),bs=0);let h=ai.boost>0,f=Dx(ai,q,n,yl),d=Px(q.rank,a,l,e.guard);if(h||(q.breath=Ri(q.breath+n*d.breath,0,100)),o>.05&&!h){let p=d.speed*o;q.heading=$c(q.heading,c,1-Math.exp(-10*n)),q.pos=yl(q.pos,n*p*xi(c),n*p*Mr(c)),Qm-=n,Qm<0&&(Qm=l?.23:e.guard?.52:.37,a?sa("splash",q.pos):e.guard||(On("step"),l&&aa.burst("splash",q.pos)))}else st?q.heading=$c(q.heading,st.a,1-Math.exp(-7*n)):Ai(t)&&q.forage.index!==-1&&iu(t)&&!Xi&&(q.heading=$c(q.heading,wr(t[0][0]-q.pos[0],t[0][1]-q.pos[1]),1-Math.exp(-5*n)));if(ox(q,Ut(u,q.pos),a,Kt(...q.pos),Xi?n:0),a&&(q.hp=Li(100,q.hp+n*(1.5+q.rank.fins))),t=nu(),e.tap&&!st&&!h&&X_(t,iu(t)),e.call&&r0(),!(bt!=="shore"||yt)){if(jw(n,{...e,speed:l,moving:o>.05||h,wading:a,feeding:!!st}),!q.hp){_i("lost","Back to the pond","<p>Your family pulls you out of danger. Rest by the pond with Pip. Bankstalkers won\u2019t follow you into deep water.</p>"+je("rest","Rejoin Pip","",!0));return}bn.root.rotation.y=q.heading,Ii(bn,q.pos,f),bn.update(n,h?q.rank.wings?"glide":"jump":st?"feed":bs?ia:e.guard?"brace":a?"swim":l?"run":o?"walk":"idle",q.rank,Rn),eT(n,o>.08||h||e.bite),!yt&&(Pi.update(Rn,q),o0(q.tide),iT(n),q_(n,ko(q)),nT(),(e0-=n)<=0&&jt())}}function q_(n,e){let t=e?fx(q):[];C_.update(Rn,e==="rain"?t:[]),L_.update(Rn,e==="wind"?t:[]),I_.update(n,Rn,Bt,e,Vt.quality)}function o0(n){let e=bt==="shore"?ko(q):"",t=e==="rain",i=e==="wind",s=.12+.38*n+(t?.28:0);$o.sky.intensity=1.73-s*.54,$o.sky.color.setHex(t?14086911:i?16773075:16775924),$o.star.intensity=(t?1.57:2.08)-s*.64,t?$o.star.color.setRGB(.8,.93,1):i?$o.star.color.setRGB(1,.76,.44):$o.star.color.setRGB(1,.87-.21*s,.65-.18*s),jn.fog.color.setHex(t?11323343:i?15980990:12706014),jn.fog.density=t?.023:.016,xl.update(Rn,n,s,t?1:i?-1:0)}function nT(){let n=nu(),e=iu(n),t=e&&Ai(n)&&q.forage.index!==-1&&q.forage.progress<1,i=Vt.guidance===1||Er>0,s=!!n&&i&&!st&&!Un&&!Xi;if(Ht("nav",s&&!e),Ht("objective",!Un&&(s||e||!!st)),Ht("kb",!Un&&!t&&(i||Xi||e)),Ht("primary",!t&&!st),st)Cf(st.seasonal?q.gen===2?"Sharing lily seeds":"Opening the husk":"Sharing sunfruit","Stay close while Pip eats.","","Feed");else if(n){Cf(...Ax(q,n,e,$m()),e?n[2]:"Follow");let o=n[0],a=wr(o[0]-q.pos[0],-(o[1]-q.pos[1]))+Tr;Ct("bearing").style.transform="rotate("+(a-vl/2)+"rad)",Wi("meters",Math.round(Ut(q.pos,o))+" m")}else Cf("","","","Map");let r=q.star===3&&q.ward<=0;Ht("lantern",!Un),Ct("lantern").disabled=Ms>5||!!st,Wi("lantern",($m()?"":"R \xB7 ")+(r?"Lantern call":"Call Pip")),Ht("health",q.hp<99||Xi),Ht("breath",q.breath<97),Ct("health").firstElementChild.style.width=q.hp+"%",Ct("breath").firstElementChild.style.width=q.breath+"%",Ct("vignette").style.opacity=String(ai.flash>0?ai.flash*1.6:q.hp<28?.16:0),Wi("kb",st?"Move to leave the food for later":Xi?"B  Brace    F  Bite    Shift  Run    Space  Bound":e?"E  "+n[2]+"     R  Call Pip     M  Map":"WASD  Move    Drag  Look    "+(n?"Q  Face goal    \u2191  Follow    ":"")+"M  Map    H  Help")}function iT(n){$r+=(+!!st-$r)*(1-Math.exp(-n*3));let e=Ri(Un/2.9),t=e*e*(3-2*e),s=q.gen===3&&q.forage?.trail&&q.forage.index>=0&&q.track!=="star"?q.forage.progress*Ri((5-Ut(q.pos,gr[q.forage.index]))/2):0,r=Tr+.6*$r+.54*s*(1-$r),o=Li(1.03,eo+.24*s),a=bn.root.position.clone();a.y=Fn(Kt(...q.pos),q.tide*3-.37)+.96,a.y+=t*9.5-.27*$r;let l=Ri((1-Bt.aspect)*1.85),c=Ri(.23*l+.26*$r);a.x+=(Jt.root.position.x-a.x)*c,a.z+=(Jt.root.position.z-a.z)*c,a.z-=t*8;let u=new Ww(xi(r)*Mr(o),xi(o),Mr(r)*Mr(o)),h=(oa-.42*$r+6*t)*Fn(1,Li(2.04,.825/Bt.aspect));for(let p=1.1;p<h;p+=.32){let x=a.clone().addScaledVector(u,p),[m,g]=yl([x.x,x.z],0,0,1/0);if(Kt(x.x,x.z)>x.y-.25||Gs(x.x-m,x.z-g)>.015){h=Fn(1.65,p-.35);break}}Bt.position.copy(a).addScaledVector(u,h);let f=Li(oa,3.86)*Fn(1,Li(1.5,.71/Bt.aspect)),d=h<f?Math.sqrt(Fn(0,f*f-(h*Mr(o))**2))-h*xi(o):0;ai.lift=Fn(d,(ai.lift||0)*Math.exp(-n*5)),Bt.position.y+=ai.lift,Bt.position.y=Fn(Bt.position.y,Kt(Bt.position.x,Bt.position.z)+.55,q.tide*3+.55),Bt.lookAt(a)}function Cf(n,e,t,i){Wi("chapter",n),Wi("hint",e),Wi("count",t),Wi("primary",i)}function sT(n){let e=Bt.aspect<.8,t=Rn*.19;Ii(bn,[0,17]),bn.root.rotation.set(0,-.93+.085*xi(t),0),bn.update(n,"idle",{legs:1},Rn),Jt.root.visible=!0,Jt.root.scale.setScalar(.49),Ii(Jt,[-1.16,18.22]),Jt.root.rotation.set(0,1.98+.14*xi(t*2.7),0),Jt.update(n,"idle",{},Rn+.8);let s=bn.root.position.clone();s.y+=.54;let r=e?3.94/Fn(.38,Bt.aspect):Fn(3.48,7.21/Bt.aspect);Bt.position.set(.21+.32*xi(t),s.y+.79,17+r),Bt.lookAt(s.x-(e?.52:r*Bt.aspect*.22),s.y+(e?.04:0),17),Pi.update(Rn,{...q,eaten:[0,1,2,3,4]}),o0(0),mn.root.visible=!1,_l.forEach(o=>o.root.visible=!1)}function rT(n,e){let t=na.step(n,e);if(Cf(t.title,t.hint,t.progress,t.action),Ht("primary",!t.returning),Wi("kb",t.returning?"Returning to shore\u2026":"WASD  Steer       Space  "+t.action+"       P  Pause"),t.done){let i=bt;if(i==="cell")q=sl(),q.rank.fins=t.gifts>0?1:0,ra(),On("call");else if(i==="orbit")ra(),An("The Long Tide follows the eclipse.");else{let s=vx(q,i,t.seeds||0);ra(),yt||k_(i,s)}}else(e0-=n)<=0&&jt()}function Y_(n){let e=Li(.075,(n-T_)*.001)||.016;if(T_=n,!yt||bt==="title"){Rn+=e,(R_-=e)<=0&&Wi("notice","");let t={x:Ri(ta[0]+!!$t.KeyD-!!$t.KeyA+!!$t.ArrowRight-!!$t.ArrowLeft,-1,1),y:Ri(ta[1]+!!$t.KeyW-!!$t.KeyS+!!$t.ArrowUp-!!$t.ArrowDown,-1,1),tap:!!br.act,held:!!$t.act,jump:!!br.jump,bite:!!br.bite,guard:!!$t.guard,speed:!!$t.speed,call:!!br.KeyR,rank:q.rank};br={},bt==="title"?sT(e):bt==="shore"?tT(e,t):rT(e,t),bt==="shore"||bt==="title"?(P_(e,Rn,bt,q,Bt,mn,Jt),bt==="shore"&&aa.update(e,q,ai.boost>0),W_()):Sr&&eu.render(Sr,Bt)}else if(yt==="win")Kw(e);else if(yt==="evolve"){if(jr!==!1)try{jr||(jr=n_()),jr.render(Ct("creature"),e,q.rank,tu,jo)}catch(t){console.warn("Evolution preview unavailable",t),jr=!1}jr===!1&&(Ht("creature",!1),Ht("compare",!1))}Df(),requestAnimationFrame(Y_)}function oT(){let n={KeyE:"act",Enter:"act",Space:"act",KeyF:"bite",ShiftLeft:"speed",ShiftRight:"speed",KeyB:"guard"},e=r=>r==="Space"&&bt==="shore"?"jump":n[r]||r,t=r=>{$t[r]||(br[r]=!0),$t[r]=!0};window.addEventListener("keydown",r=>{if(r.metaKey||r.ctrlKey||r.altKey||r.repeat)return;let o=r.code;if(r.target.id==="saveName"){!r.isComposing&&(r.key==="Enter"||r.key==="Escape")&&(r.preventDefault(),Jr(r.key==="Enter"?"create-save":"saves"));return}if(!(r.target.closest?.("button[data-go]")&&["Space","Enter"].includes(o))){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter"].includes(o)&&!yt&&bt!=="title"&&r.preventDefault(),o==="F2"){r.preventDefault(),yt?yt==="settings"&&ys():Lf();return}if(o==="Escape"||o==="KeyP"){yt.startsWith("save")?Jr(yt==="saves"?"save-back":"saves"):yt==="lineage"?If():yt?["evolve","lost","win"].includes(yt)||ys():gl();return}if(yt==="evolve"&&r.target.id!=="compare"){if(/^Digit[12]$/.test(o)){let a=jm('.traits [data-go^="pick-"]')[Number(o.slice(-1))-1];a&&Jr(a.dataset.go)}o==="Enter"&&(r.preventDefault(),Jr("inherit"));return}if(!yt){if(bt==="title"){o==="Digit1"&&Jr("cell"),o==="Digit2"&&Jr("shore"),o==="Enter"&&gi?.state&&r.target.tagName!=="BUTTON"&&Jr("continue");return}o==="KeyM"?If():o==="KeyH"?U_():o==="KeyJ"&&bt==="shore"?O_():o==="KeyQ"&&bt==="shore"?vs():t(e(o))}}}),onkeyup=r=>{$t[e(r.code)]=!1,r.code==="Space"&&($t.jump=$t.act=!1)},onblur=()=>{n0(),gl(),Df()},document.addEventListener("visibilitychange",()=>{document.hidden&&(jt(),gl())}),window.addEventListener("storage",r=>{bt==="title"&&(r.key===qo||!r.key)&&s0(bl.current())}),window.addEventListener("pagehide",()=>{jt(),Nf?.stop()}),document.addEventListener("fullscreenchange",()=>{Pf(),yt==="settings"&&Lf()}),document.addEventListener("contextmenu",r=>r.preventDefault()),document.addEventListener("click",r=>{let o=r.target.closest("button[data-go]");o&&(!yt||o.closest("#sheet"))&&(o.blur(),Jr(o.dataset.go))}),document.addEventListener("pointerdown",r=>{if(D_(),yt||bt==="title")return;let o=r.target.closest("button");if(o){o.dataset.bind&&(o.setPointerCapture(r.pointerId),o.id==="primary"&&bt==="shore"&&o.textContent==="Follow"&&($t.follow=!0),o.dataset.bind==="speed"&&(r.timeStamp-Rf<320?(br.jump=!0,Rf=-1/0):Rf=r.timeStamp),t(o.dataset.bind));return}if(r.target.closest("#stick")){ml=r.pointerId,Ct("stick").setPointerCapture(ml),i(r);return}if(r.button===2){t("guard");return}_s={x:r.clientX,y:r.clientY,id:r.pointerId,d:0}});function i(r){let o=Ct("stick").getBoundingClientRect(),a=(r.clientX-o.left)/o.width*2-1,l=(r.clientY-o.top)/o.height*2-1,c=Fn(.59,Gs(a,l));ta=[a/c,-l/c],Ct("stick").firstElementChild.style.transform="translate("+ta[0]*36+"px,"+-ta[1]*36+"px)"}document.addEventListener("pointermove",r=>{if(ml===r.pointerId){i(r);return}if(_s?.id!==r.pointerId)return;let o=r.clientX-_s.x,a=r.clientY-_s.y;_s.x=r.clientX,_s.y=r.clientY,_s.d+=Math.abs(o)+Math.abs(a),bt==="shore"&&!Un&&(Tr-=o*.006*Vt.sensitivity,eo=Ri(eo+a*.004*(Vt.reverse?-1:1),-.08,1.03))});function s(r){let o=r.target.closest("button");o?.dataset.bind&&($t[o.dataset.bind]=!1),o?.id==="primary"&&($t.follow=!1),r.button===2&&($t.guard=!1),ml===r.pointerId&&(ml=null,ta=[0,0],Ct("stick").firstElementChild.style.transform=""),_s?.id===r.pointerId&&(_s.d<8&&r.type==="pointerup"&&(br[bt==="shore"?"bite":"act"]=!0),_s=null)}document.addEventListener("pointerup",s),document.addEventListener("pointercancel",s),window.addEventListener("wheel",r=>{yt||(oa=Ri(oa+r.deltaY*.004,3.3,8))}),window.addEventListener("resize",Pf)}async function aT(){eu=new Wa({canvas:Ct("sea"),antialias:!0,powerPreference:"high-performance"}),Bt=new Mn(49,1,.05,430),Pf(),jn=new Ur,jn.background=new Ne(12051434),jn.fog=new kl(12706014,.016),V_(jn),xl=O1(jn),Pi=Z1(jn,Kt),C_=m_(jn),L_=v_(jn,Kt),I_=w_(jn),aa=Vx(jn,Kt),await F1(),bn=fr(),mn=fr(),Jt=fr(),_l=Qr.map(()=>fr("hunter")),Jc=Array.from({length:3},()=>fr("shell")),P_=Cx(Jc,xl,Ii,Ut);for(let n of[bn,Jt,mn,..._l,...Jc])jn.add(n.root),Jw(n,1.04);oT(),Uf("title"),Ht("beginnings",!0),Ht("loading",!1),requestAnimationFrame(Y_)}aT().catch(n=>{console.error(n),Wi("loading","Could not load Tidekin. Use a browser with WebGL 2 and reload this page.")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
