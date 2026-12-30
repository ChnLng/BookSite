var xp=0,ah=1,_p=2;var ch=1,Lc=2,vi=3,$n=0,$t=1,Ft=2,Wi=0,di=1,ea=2,lh=3,uh=4,yp=5,as=100,vp=101,Mp=102,bp=103,Sp=104,Tp=200,wp=201,Ap=202,Ep=203,uc=204,hc=205,Cp=206,Rp=207,Ip=208,Pp=209,Lp=210,Dp=211,Up=212,Np=213,Fp=214,Dc=0,Uc=1,Nc=2,Is=3,Fc=4,Oc=5,Bc=6,kc=7,hh=0,Op=1,Bp=2,Xi=0,kp=1,zp=2,Vp=3,zc=4,Hp=5,Gp=6,Wp=7,ju="attached",Xp="detached",dh=300,Ws=301,Xs=302,qr=303,Vc=304,ta=306,fi=1e3,ui=1001,Pr=1002,Yt=1003,Hc=1004;var qs=1005;var Ht=1006,Yr=1007;var jn=1008;var Qn=1009,fh=1010,ph=1011,$r=1012,Gc=1013,ds=1014,Pn=1015,fs=1016,Wc=1017,Xc=1018,Zr=1020,mh=35902,gh=35899,xh=1021,_h=1022,ln=1023,Lr=1026,Kr=1027,qc=1028,Yc=1029,yh=1030,$c=1031;var Zc=1033,na=33776,ia=33777,sa=33778,ra=33779,Kc=35840,Jc=35841,jc=35842,Qc=35843,el=36196,tl=37492,nl=37496,il=37808,sl=37809,rl=37810,ol=37811,al=37812,cl=37813,ll=37814,ul=37815,hl=37816,dl=37817,fl=37818,pl=37819,ml=37820,gl=37821,xl=36492,_l=36494,yl=36495,vl=36283,Ml=36284,bl=36285,Sl=36286,qp=2200,Yp=2201,$p=2202,Ps=2300,Ls=2301,lc=2302,Cs=2400,Rs=2401,Ro=2402,Tl=2500,Zp=2501,vh=0,oa=1,Jr=2,Kp=3200,Jp=3201;var Mh=0,jp=1,ei="",vt="srgb",Pt="srgb-linear",Io="linear",mt="srgb";var Es=7680;var Qu=519,Qp=512,em=513,tm=514,bh=515,nm=516,im=517,sm=518,rm=519,dc=35044,Mi=35048;var Sh="300 es",qn=2e3,Po=2001;var pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,Eo=Math.PI/180,Ds=180/Math.PI;function Yn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function Th(i,e){return(i%e+e)%e}function L0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function D0(i,e,t){return i!==e?(t-i)/(e-i):0}function Co(i,e,t){return(1-t)*i+t*e}function U0(i,e,t,n){return Co(i,e,1-Math.exp(-t*n))}function N0(i,e=1){return e-Math.abs(Th(i,e*2)-e)}function F0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function O0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function B0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function k0(i,e){return i+Math.random()*(e-i)}function z0(i){return i*(.5-Math.random())}function V0(i){i!==void 0&&(Df=i);let e=Df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function H0(i){return i*Eo}function G0(i){return i*Ds}function W0(i){return(i&i-1)===0&&i!==0}function X0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function q0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Y0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var je={DEG2RAD:Eo,RAD2DEG:Ds,generateUUID:Yn,clamp:Ke,euclideanModulo:Th,mapLinear:L0,inverseLerp:D0,lerp:Co,damp:U0,pingpong:N0,smoothstep:F0,smootherstep:O0,randInt:B0,randFloat:k0,randFloatSpread:z0,seededRandom:V0,degToRad:H0,radToDeg:G0,isPowerOfTwo:W0,ceilPowerOfTwo:X0,floorPowerOfTwo:q0,setQuaternionFromProperEuler:Y0,normalize:pt,denormalize:Xn},We=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==g){let m=1-a,p=c*d+l*f+u*g+h*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let w=Math.sqrt(v),A=Math.atan2(w,p*y);m=Math.sin(m*A)/w,a=Math.sin(a*A)/w}let _=a*y;if(c=c*m+d*_,l=l*m+f*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bu.copy(this).projectOnVector(e),this.sub(bu)}reflect(e){return this.sub(bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bu=new I,Uf=new ot,qe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],v=s[4],_=s[7],w=s[2],A=s[5],E=s[8];return r[0]=o*x+a*y+c*w,r[3]=o*m+a*v+c*A,r[6]=o*p+a*_+c*E,r[1]=l*x+u*y+h*w,r[4]=l*m+u*v+h*A,r[7]=l*p+u*_+h*E,r[2]=d*x+f*y+g*w,r[5]=d*m+f*v+g*A,r[8]=d*p+f*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Su.makeScale(e,t)),this}rotate(e){return this.premultiply(Su.makeRotation(-e)),this}translate(e,t){return this.premultiply(Su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Su=new qe;function wh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function om(){let i=Dr("canvas");return i.style.display="block",i}var Nf={};function Ur(i){i in Nf||(Nf[i]=!0,console.warn(i))}function am(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ff=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $0(){let i={enabled:!0,workingColorSpace:Pt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pt]:{primaries:e,whitePoint:n,transfer:Io,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Ff,fromXYZ:Of,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),i}var Qe=$0();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,fc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Dr("canvas")),gr.width=e.width,gr.height=e.height;let s=gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Z0=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Tu(s[o].image)):r.push(Tu(s[o]))}else r=Tu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var K0=0,wu=new I,Ot=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,r=Ht,o=jn,a=ln,c=Qn,l=i.DEFAULT_ANISOTROPY,u=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Yn(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wu).x}get height(){return this.source.getSize(wu).y}get depth(){return this.source.getSize(wu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=dh;Ot.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(f+1)/2,w=(p+1)/2,A=(u+d)/4,E=(h+x)/4,R=(g+m)/4;return v>_&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=E/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=E/r,s=R/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pc=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ot(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends pc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lo=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mc=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yo),ka.subVectors(this.max,yo),xr.subVectors(e.a,yo),_r.subVectors(e.b,yo),yr.subVectors(e.c,yo),es.subVectors(_r,xr),ts.subVectors(yr,_r),Ss.subVectors(xr,yr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Ss.z,Ss.y,es.z,0,-es.x,ts.z,0,-ts.x,Ss.z,0,-Ss.x,-es.y,es.x,0,-ts.y,ts.x,0,-Ss.y,Ss.x,0];return!Au(t,xr,_r,yr,ka)||(t=[1,0,0,0,1,0,0,0,1],!Au(t,xr,_r,yr,ka))?!1:(za.crossVectors(es,ts),t=[za.x,za.y,za.z],Au(t,xr,_r,yr,ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new I,new I,new I,new I,new I,new I,new I,new I],Hn=new I,Ba=new en,xr=new I,_r=new I,yr=new I,es=new I,ts=new I,Ss=new I,yo=new I,ka=new I,za=new I,Ts=new I;function Au(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ts.fromArray(i,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=e.dot(Ts),l=t.dot(Ts),u=n.dot(Ts);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var J0=new en,vo=new I,Eu=new I,hn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):J0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);let t=vo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(Eu)),this.expandByPoint(vo.copy(e.center).sub(Eu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pi=new I,Cu=new I,Va=new I,ns=new I,Ru=new I,Ha=new I,Iu=new I,cs=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cu.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Cu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Va),a=ns.dot(this.direction),c=-ns.dot(Va),l=ns.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Cu).addScaledVector(Va,d),f}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){Ru.subVectors(t,e),Ha.subVectors(n,e),Iu.crossVectors(Ru,Ha);let o=this.direction.dot(Iu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let c=a*this.direction.dot(Ha.crossVectors(ns,Ha));if(c<0)return null;let l=a*this.direction.dot(Ru.cross(ns));if(l<0||c+l>o)return null;let u=-a*ns.dot(Iu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(j0,e,Q0)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),is.crossVectors(n,yn),is.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),is.crossVectors(n,yn)),is.normalize(),Ga.crossVectors(yn,is),s[0]=is.x,s[4]=Ga.x,s[8]=yn.x,s[1]=is.y,s[5]=Ga.y,s[9]=yn.y,s[2]=is.z,s[6]=Ga.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],w=n[15],A=s[0],E=s[4],R=s[8],b=s[12],S=s[1],L=s[5],N=s[9],U=s[13],O=s[2],q=s[6],W=s[10],ee=s[14],V=s[3],ne=s[7],ce=s[11],ge=s[15];return r[0]=o*A+a*S+c*O+l*V,r[4]=o*E+a*L+c*q+l*ne,r[8]=o*R+a*N+c*W+l*ce,r[12]=o*b+a*U+c*ee+l*ge,r[1]=u*A+h*S+d*O+f*V,r[5]=u*E+h*L+d*q+f*ne,r[9]=u*R+h*N+d*W+f*ce,r[13]=u*b+h*U+d*ee+f*ge,r[2]=g*A+x*S+m*O+p*V,r[6]=g*E+x*L+m*q+p*ne,r[10]=g*R+x*N+m*W+p*ce,r[14]=g*b+x*U+m*ee+p*ge,r[3]=y*A+v*S+_*O+w*V,r[7]=y*E+v*L+_*q+w*ne,r[11]=y*R+v*N+_*W+w*ce,r[15]=y*b+v*U+_*ee+w*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+m*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*d+s*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=h*m*l-x*d*l+x*c*f-a*m*f-h*c*p+a*d*p,v=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,_=u*x*l-g*h*l+g*a*f-o*x*f-u*a*p+o*h*p,w=g*h*c-u*x*c-g*a*d+o*x*d+u*a*m-o*h*m,A=t*y+n*v+s*_+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return e[0]=y*E,e[1]=(x*d*r-h*m*r-x*s*f+n*m*f+h*s*p-n*d*p)*E,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*E,e[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*E,e[4]=v*E,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*E,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*E,e[8]=_*E,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*E,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*E,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*E,e[12]=w*E,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*E,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*E,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,x=o*u,m=o*h,p=a*h,y=c*l,v=c*u,_=c*h,w=n.x,A=n.y,E=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+_)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(d+p))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(g+v)*E,s[9]=(m-y)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),a=vr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let l=1/r,u=1/o,h=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,t.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=qn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===qn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Po)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=qn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===qn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Po)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new I,Gn=new ze,j0=new I(0,0,0),Q0=new I(1,1,1),is=new I,Ga=new I,yn=new I,Bf=new ze,kf=new ot,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kf.setFromEuler(this),this.setFromQuaternion(kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ex=0,zf=new I,Mr=new ot,Li=new ze,Wa=new I,Mo=new I,tx=new I,nx=new ot,Vf=new I(1,0,0),Hf=new I(0,1,0),Gf=new I(0,0,1),Wf={type:"added"},ix={type:"removed"},br={type:"childadded",child:null},Pu={type:"childremoved",child:null},ft=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Zn,n=new ot,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new qe}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(Vf,e)}rotateY(e){return this.rotateOnAxis(Hf,e)}rotateZ(e){return this.rotateOnAxis(Gf,e)}translateOnAxis(e,t){return zf.copy(e).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vf,e)}translateY(e){return this.translateOnAxis(Hf,e)}translateZ(e){return this.translateOnAxis(Gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wa.copy(e):Wa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Mo,Wa,this.up):Li.lookAt(Wa,Mo,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Li),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wf),br.child=e,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ix),Pu.child=e,this.dispatchEvent(Pu),Pu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wf),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,e,tx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,nx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};ft.DEFAULT_UP=new I(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new I,Di=new I,Lu=new I,Ui=new I,Sr=new I,Tr=new I,Xf=new I,Du=new I,Uu=new I,Nu=new I,Fu=new lt,Ou=new lt,Bu=new lt,os=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wn.subVectors(s,t),Di.subVectors(n,t),Lu.subVectors(e,t);let o=Wn.dot(Wn),a=Wn.dot(Di),c=Wn.dot(Lu),l=Di.dot(Di),u=Di.dot(Lu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ui.x),c.addScaledVector(o,Ui.y),c.addScaledVector(a,Ui.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Fu.setScalar(0),Ou.setScalar(0),Bu.setScalar(0),Fu.fromBufferAttribute(e,t),Ou.fromBufferAttribute(e,n),Bu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fu,r.x),o.addScaledVector(Ou,r.y),o.addScaledVector(Bu,r.z),o}static isFrontFacing(e,t,n,s){return Wn.subVectors(n,t),Di.subVectors(e,t),Wn.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),Wn.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Sr.subVectors(s,n),Tr.subVectors(r,n),Du.subVectors(e,n);let c=Sr.dot(Du),l=Tr.dot(Du);if(c<=0&&l<=0)return t.copy(n);Uu.subVectors(e,s);let u=Sr.dot(Uu),h=Tr.dot(Uu);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Sr,o);Nu.subVectors(e,r);let f=Sr.dot(Nu),g=Tr.dot(Nu);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Tr,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Xf.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(Xf,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Sr,o).addScaledVector(Tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function ku(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Th(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ku(o,r,e+1/3),this.g=ku(o,r,e),this.b=ku(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=cm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Qe.workingToColorSpace(Qt.copy(this),e),Math.round(Ke(Qt.r*255,0,255))*65536+Math.round(Ke(Qt.g*255,0,255))*256+Math.round(Ke(Qt.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=vt){Qe.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,s=Qt.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Xa);let n=Co(ss.h,Xa.h,t),s=Co(ss.s,Xa.s,t),r=Co(ss.l,Xa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Pe;Pe.NAMES=cm;var sx=0,dn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=di,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=hc,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==di&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uc&&(n.blendSrc=this.blendSrc),this.blendDst!==hc&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},cn=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fi=rx();function rx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function ox(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ke(i,-65504,65504),Fi.floatView[0]=i;let e=Fi.uint32View[0],t=e>>23&511;return Fi.baseTable[t]+((e&8388607)>>Fi.shiftTable[t])}function ax(i){let e=i>>10;return Fi.uint32View[0]=Fi.mantissaTable[Fi.offsetTable[e]+(i&1023)]+Fi.exponentTable[e],Fi.floatView[0]}var ls=class{static toHalfFloat(e){return ox(e)}static fromHalfFloat(e){return ax(e)}},Dt=new I,qa=new We,cx=0,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dc,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dc&&(e.usage=this.usage),e}};var Do=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Uo=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},lx=0,Rn=new ze,zu=new ft,wr=new I,vn=new en,bo=new en,zt=new I,ht=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wh(e)?Uo:Do)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return zu.lookAt(e),zu.updateMatrix(),this.applyMatrix4(zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(vn.min,bo.min),vn.expandByPoint(zt),zt.addVectors(vn.max,bo.max),vn.expandByPoint(zt)):(vn.expandByPoint(bo.min),vn.expandByPoint(bo.max))}vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)zt.fromBufferAttribute(a,l),c&&(wr.fromBufferAttribute(e,l),zt.add(wr)),s=Math.max(s,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new I,c[R]=new I;let l=new I,u=new I,h=new I,d=new We,f=new We,g=new We,x=new I,m=new I;function p(R,b,S){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(L),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(L),a[R].add(x),a[b].add(x),a[S].add(x),c[R].add(m),c[b].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,b=y.length;R<b;++R){let S=y[R],L=S.start,N=S.count;for(let U=L,O=L+N;U<O;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new I,_=new I,w=new I,A=new I;function E(R){w.fromBufferAttribute(s,R),A.copy(w);let b=a[R];v.copy(b),v.sub(w.multiplyScalar(w.dot(b))).normalize(),_.crossVectors(A,b);let L=_.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,L)}for(let R=0,b=y.length;R<b;++R){let S=y[R],L=S.start,N=S.count;for(let U=L,O=L+N;U<O;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new st(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qf=new ze,ws=new cs,Ya=new hn,Yf=new I,$a=new I,Za=new I,Ka=new I,Vu=new I,Ja=new I,$f=new I,ja=new I,ut=class extends ft{constructor(e=new ht,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ja.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Vu.fromBufferAttribute(h,e),o?Ja.addScaledVector(Vu,u):Ja.addScaledVector(Vu.sub(t),u))}t.add(Ja)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(Ya.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Ya,Yf)===null||ws.origin.distanceToSquared(Yf)>(e.far-e.near)**2))&&(qf.copy(r).invert(),ws.copy(e.ray).applyMatrix4(qf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,w=v;_<w;_+=3){let A=a.getX(_),E=a.getX(_+1),R=a.getX(_+2);s=Qa(this,p,e,n,l,u,h,A,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Qa(this,o,e,n,l,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,w=v;_<w;_+=3){let A=_,E=_+1,R=_+2;s=Qa(this,p,e,n,l,u,h,A,E,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;s=Qa(this,o,e,n,l,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ux(i,e,t,n,s,r,o,a){let c;if(e.side===$t?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===$n,a),c===null)return null;ja.copy(a),ja.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ja);return l<t.near||l>t.far?null:{distance:l,point:ja.clone(),object:i}}function Qa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,$a),i.getVertexPosition(c,Za),i.getVertexPosition(l,Ka);let u=ux(i,e,t,n,$a,Za,Ka,$f);if(u){let h=new I;os.getBarycoord($f,$a,Za,Ka,h),s&&(u.uv=os.getInterpolatedAttribute(s,a,c,l,h,new We)),r&&(u.uv1=os.getInterpolatedAttribute(r,a,c,l,h,new We)),o&&(u.normal=os.getInterpolatedAttribute(o,a,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};os.getNormal($a,Za,Ka,d.normal),u.face=d,u.barycoord=h}return u}var Kn=class i extends ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2));function g(x,m,p,y,v,_,w,A,E,R,b){let S=_/E,L=w/R,N=_/2,U=w/2,O=A/2,q=E+1,W=R+1,ee=0,V=0,ne=new I;for(let ce=0;ce<W;ce++){let ge=ce*L-U;for(let _e=0;_e<q;_e++){let Be=_e*S-N;ne[x]=Be*y,ne[m]=ge*v,ne[p]=O,l.push(ne.x,ne.y,ne.z),ne[x]=0,ne[m]=0,ne[p]=A>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(_e/E),h.push(1-ce/R),ee+=1}}for(let ce=0;ce<R;ce++)for(let ge=0;ge<E;ge++){let _e=d+ge+q*ce,Be=d+ge+q*(ce+1),Ge=d+(ge+1)+q*(ce+1),Ve=d+(ge+1)+q*ce;c.push(_e,Be,Ve),c.push(Be,Ge,Ve),V+=6}a.addGroup(f,V,b),f+=V,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=Ys(i[t]);for(let s in n)e[s]=n[s]}return e}function hx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ah(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var lm={clone:Ys,merge:tn},dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=hx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},No=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new I,Zf=new We,Kf=new We,Ut=class extends No{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Zf,Kf),t.subVectors(Kf,Zf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ar=-90,Er=1,gc=class extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(Ar,Er,e,t);s.layers=this.layers,this.add(s);let r=new Ut(Ar,Er,e,t);r.layers=this.layers,this.add(r);let o=new Ut(Ar,Er,e,t);o.layers=this.layers,this.add(o);let a=new Ut(Ar,Er,e,t);a.layers=this.layers,this.add(a);let c=new Ut(Ar,Er,e,t);c.layers=this.layers,this.add(c);let l=new Ut(Ar,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fo=class extends Ot{constructor(e=[],t=Ws,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xc=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Wi});r.uniforms.tEquirect.value=t;let o=new ut(s,r),a=t.minFilter;return t.minFilter===jn&&(t.minFilter=Ht),new gc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Vt=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},px={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(px)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Oo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Bo=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Br=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dc,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new I,kr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),s=pt(s,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Jf=new I,jf=new lt,Qf=new lt,mx=new I,ep=new ze,ec=new I,Hu=new hn,tp=new ze,Gu=new cs,ko=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ju,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new en),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ec),this.boundingBox.expandByPoint(ec)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ec),this.boundingSphere.expandByPoint(ec)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hu.copy(this.boundingSphere),Hu.applyMatrix4(s),e.ray.intersectsSphere(Hu)!==!1&&(tp.copy(s).invert(),Gu.copy(e.ray).applyMatrix4(tp),!(this.boundingBox!==null&&Gu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ju?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;jf.fromBufferAttribute(s.attributes.skinIndex,e),Qf.fromBufferAttribute(s.attributes.skinWeight,e),Jf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Qf.getComponent(r);if(o!==0){let a=jf.getComponent(r);ep.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(mx.copy(Jf).applyMatrix4(ep),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},zr=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Us=class extends Ot{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Yt,u=Yt,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},np=new ze,gx=new ze,zo=class i{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:gx;np.multiplyMatrices(a,t[r]),np.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Us(t,e,e,ln,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new zr),this.bones.push(o),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},us=class extends st{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new ze,ip=new ze,tc=[],sp=new en,xx=new ze,So=new ut,To=new hn,Mn=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new en),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),sp.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(sp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),To.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(To)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),e.ray.intersectsSphere(To)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),ip.multiplyMatrices(n,Cr),So.matrixWorld=ip,So.raycast(e,tc);for(let o=0,a=tc.length;o<a;o++){let c=tc[o];c.instanceId=r,c.object=this,t.push(c)}tc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(s*this.count),s,this.count,qc,Pn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wu=new I,_x=new I,yx=new qe,li=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wu.subVectors(n,t).cross(_x.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yx.getNormalMatrix(e),s=this.coplanarPoint(Wu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new hn,vx=new We(.5,.5),nc=new I,Vr=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],v=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-o,f-u,p-g,w-y).normalize(),s[1].setComponents(l+o,f+u,p+g,w+y).normalize(),s[2].setComponents(l+a,f+h,p+x,w+v).normalize(),s[3].setComponents(l-a,f-h,p-x,w-v).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,p-m,w-_).normalize();else if(s[4].setComponents(l-c,f-d,p-m,w-_).normalize(),t===qn)s[5].setComponents(l+c,f+d,p+m,w+_).normalize();else if(t===Po)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=vx.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(nc.x=s.normal.x>0?e.max.x:e.min.x,nc.y=s.normal.y>0?e.max.y:e.min.y,nc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hr=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_c=new I,yc=new I,rp=new ze,wo=new cs,ic=new hn,Xu=new I,op=new I,Ns=class extends ft{constructor(e=new ht,t=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)_c.fromBufferAttribute(t,s-1),yc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=_c.distanceTo(yc);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(s),ic.radius+=r,e.ray.intersectsSphere(ic)===!1)return;rp.copy(s).invert(),wo.copy(e.ray).applyMatrix4(rp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=u.getX(x),y=u.getX(x+1),v=sc(this,e,wo,c,p,y,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=sc(this,e,wo,c,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=sc(this,e,wo,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=sc(this,e,wo,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(_c.fromBufferAttribute(a,s),yc.fromBufferAttribute(a,r),t.distanceSqToSegment(_c,yc,Xu,op)>n)return;Xu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xu);if(!(l<e.near||l>e.far))return{distance:l,point:op.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ap=new I,cp=new I,Vo=class extends Ns{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ap.fromBufferAttribute(t,s),cp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ap.distanceTo(cp);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ho=class extends Ns{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Gr=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lp=new ze,eh=new cs,rc=new hn,oc=new I,Jn=class extends ft{constructor(e=new ht,t=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,e.ray.intersectsSphere(rc)===!1)return;lp.copy(s).invert(),eh.copy(e.ray).applyMatrix4(lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);oc.fromBufferAttribute(h,m),up(oc,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)oc.fromBufferAttribute(h,g),up(oc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function up(i,e,t,n,s,r,o){let a=eh.distanceSqToPoint(i);if(a<t){let c=new I;eh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fs=class extends Ot{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Go=class extends Ot{constructor(e,t,n=ds,s,r,o,a=Yt,c=Yt,l,u=Lr,h=1){if(u!==Lr&&u!==Kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wo=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Xo=class i extends ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new I,u=new We;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qo=class i extends ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function y(){let _=new I,w=new I,A=0,E=(t-e)/n;for(let R=0;R<=r;R++){let b=[],S=R/r,L=S*(t-e)+e;for(let N=0;N<=s;N++){let U=N/s,O=U*c+a,q=Math.sin(O),W=Math.cos(O);w.x=L*q,w.y=-S*n+m,w.z=L*W,h.push(w.x,w.y,w.z),_.set(q,E,W).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-S),b.push(g++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let S=x[b][R],L=x[b+1][R],N=x[b+1][R+1],U=x[b][R+1];(e>0||b!==0)&&(u.push(S,L,U),A+=3),(t>0||b!==r-1)&&(u.push(L,N,U),A+=3)}l.addGroup(p,A,0),p+=A}function v(_){let w=g,A=new We,E=new I,R=0,b=_===!0?e:t,S=_===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let L=g;for(let N=0;N<=s;N++){let O=N/s*c+a,q=Math.cos(O),W=Math.sin(O);E.x=b*W,E.y=m*S,E.z=b*q,h.push(E.x,E.y,E.z),d.push(0,S,0),A.x=q*.5+.5,A.y=W*.5*S+.5,f.push(A.x,A.y),g++}for(let N=0;N<s;N++){let U=w+N,O=L+N;_===!0?u.push(O,O+1,U):u.push(O+1,O,U),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vc=class i extends ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new I,_=new I,w=new I;for(let A=0;A<t.length;A+=3)f(t[A+0],v),f(t[A+1],_),f(t[A+2],w),c(v,_,w,y)}function c(y,v,_,w){let A=w+1,E=[];for(let R=0;R<=A;R++){E[R]=[];let b=y.clone().lerp(_,R/A),S=v.clone().lerp(_,R/A),L=A-R;for(let N=0;N<=L;N++)N===0&&R===A?E[R][N]=b:E[R][N]=b.clone().lerp(S,N/L)}for(let R=0;R<A;R++)for(let b=0;b<2*(A-R)-1;b++){let S=Math.floor(b/2);b%2===0?(d(E[R][S+1]),d(E[R+1][S]),d(E[R][S])):(d(E[R][S+1]),d(E[R+1][S+1]),d(E[R+1][S]))}}function l(y){let v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let y=new I;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;o.push(_,1-w)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],w=o[y+4],A=Math.max(v,_,w),E=Math.min(v,_,w);A>.9&&E<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let y=new I,v=new I,_=new I,w=new I,A=new We,E=new We,R=new We;for(let b=0,S=0;b<r.length;b+=9,S+=6){y.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),A.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),w.copy(y).add(v).add(_).divideScalar(3);let L=m(w);x(A,S+0,y,L),x(E,S+2,v,L),x(R,S+4,_,L)}}function x(y,v,_,w){w<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Mc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new We:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],o=[],a=new I,c=new ze;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ke(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ke(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Eh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ac=new I,qu=new Eh,Yu=new Eh,$u=new Eh,Wr=class extends Mc{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ac.subVectors(s[0],s[1]).add(s[0]),l=ac);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ac.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ac),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),qu.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,x,m),Yu.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,x,m),$u.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(qu.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Yu.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),$u.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(qu.calc(c),Yu.calc(c),$u.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Yo=class i extends vc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bi=class i extends ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let y=p*d-o;for(let v=0;v<l;v++){let _=v*h-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,_=y+l*(p+1),w=y+1+l*(p+1),A=y+1+l*p;f.push(v,_,A),f.push(_,w,A)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Os=class i extends ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new I,d=new I,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let A=w/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(A+_,1-v),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=u[p][y+1],_=u[p][y],w=u[p+1][y],A=u[p+1][y+1];(p!==0||o>0)&&f.push(v,_,A),(p!==n-1||c<Math.PI)&&f.push(_,w,A)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xr=class i extends ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new I,h=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Nt=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var bc=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sc=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function hp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function um(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Tc=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cs,endingEnd:Cs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rs:r=e,a=2*t-n;break;case Ro:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rs:o=e,c=2*n-t;break;case Ro:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+y*o[l+w]+v*o[c+w]+_*o[h+w];return r}},$o=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},wc=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cc(t,this.TimeBufferType),this.values=cc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cc(e.times,Array),values:cc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Ls:t=this.InterpolantFactoryMethodLinear;break;case lc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Mx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Ls;var zi=class extends pn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ps;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};Zo.prototype.ValueTypeName="color";var gi=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};gi.prototype.ValueTypeName="number";var Ac=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)ot.slerpFlat(r,0,o,l-a,o,l,c);return r}},xi=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends pn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ps;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};_i.prototype.ValueTypeName="vector";var yi=class{constructor(e="",t=-1,n=[],s=Tl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Tx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=bx(c);c=hp(c,1,u),l=hp(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new gi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];um(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let v=d[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new gi(".morphTargetInfluence["+x+"]",m,p))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n(_i,f+".position",d,"pos",s),n(xi,f+".quaternion",d,"rot",s),n(_i,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Sx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gi;case"vector":case"vector2":case"vector3":case"vector4":return _i;case"color":return Zo;case"quaternion":return xi;case"bool":case"boolean":return zi;case"string":return Vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Tx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Sx(i.type);if(i.times===void 0){let t=[],n=[];um(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var hi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ec=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hm=new Ec,In=class{constructor(e){this.manager=e!==void 0?e:hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};In.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={},th=class extends Error{constructor(e,t){super(e),this.response=t}},Hi=class extends In{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=hi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:n,onError:s});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ni[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){y();function y(){h.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let A=0,E=u.length;A<E;A++){let R=u[A];R.onProgress&&R.onProgress(w)}p.enqueue(_),y()}},v=>{p.error(v)})}}});return new Response(m)}else throw new th(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{hi.add(`file:${e}`,l);let u=Ni[e];delete Ni[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Ni[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ni[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=new WeakMap,Cc=class extends In{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=hi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Rr.get(o);h===void 0&&(h=[],Rr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Dr("img");function c(){u(),t&&t(this);let h=Rr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Rr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),hi.remove(`image:${e}`);let d=Rr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),hi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Bs=class extends In{constructor(e){super(e)}load(e,t,n,s){let r=new Ot,o=new Cc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ks=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ko=class extends ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zu=new ze,dp=new I,fp=new I,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;dp.setFromMatrixPosition(e.matrixWorld),t.position.copy(dp),fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fp),t.updateMatrixWorld(),Zu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nh=class extends Jo{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ds*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},jo=class extends ks{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pp=new ze,Ao=new I,Ku=new I,ih=class extends Jo{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ao.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ao),Ku.copy(n.position),Ku.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ku),n.updateMatrixWorld(),s.makeTranslation(-Ao.x,-Ao.y,-Ao.z),pp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pp,n.coordinateSystem,n.reversedDepth)}},zs=class extends ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Vs=class extends No{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sh=class extends Jo{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ju=new WeakMap,Qo=class extends In{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=hi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Ju.has(o)===!0)s&&s(Ju.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return hi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ju.set(c,l),hi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});hi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rc=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ic=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){ot.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;ot.multiplyQuaternionsFlat(e,o,e,t,e,n),ot.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Ch="\\[\\]\\.:\\/",wx=new RegExp("["+Ch+"]","g"),Rh="[^"+Ch+"]",Ax="[^"+Ch.replace("\\.","")+"]",Ex=/((?:WC+[\/:])*)/.source.replace("WC",Rh),Cx=/(WCOD+)?/.source.replace("WCOD",Ax),Rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),Px=new RegExp("^"+Ex+Cx+Rx+Ix+"$"),Lx=["material","materials","bones","map"],rh=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wx,"")}static parseTrackName(e){let t=Px.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=rh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Cs,endingEnd:Cs};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Yp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Zp:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Tl:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===$p;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===qp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Rs,s.endingEnd=Rs):(e?s.endingStart=this.zeroSlopeAtStart?Rs:Cs:s.endingStart=Ro,t?s.endingEnd=this.zeroSlopeAtEnd?Rs:Cs:s.endingEnd=Ro)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},Dx=new Float32Array(1),hs=class extends pi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let d=s[h],f=d.name,g=u[f];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;g=new Ic(xt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new $o(new Float32Array(2),new Float32Array(2),1,Dx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?yi.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Tl),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Pc(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?yi.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var mp=new ze,Gs=class{constructor(e,t,n=0,s=1/0){this.ray=new cs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mp),this}intersectObject(e,t=!0,n=[]){return oh(e,this,n,t),n.sort(gp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)oh(e[s],this,n,t);return n.sort(gp),n}};function gp(i,e){return i.distance-e.distance}function oh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)oh(r[o],e,t,!0)}}function Ih(i,e,t,n){let s=Ux(n);switch(t){case xh:return i*e;case qc:return i*e/s.components*s.byteLength;case Yc:return i*e/s.components*s.byteLength;case yh:return i*e*2/s.components*s.byteLength;case $c:return i*e*2/s.components*s.byteLength;case _h:return i*e*3/s.components*s.byteLength;case ln:return i*e*4/s.components*s.byteLength;case Zc:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:case Qc:return Math.max(i,16)*Math.max(e,8)/4;case Kc:case jc:return Math.max(i,8)*Math.max(e,8)/2;case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xl:case _l:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bl:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ux(i){switch(i){case Qn:case fh:return{byteLength:1,components:1};case $r:case ph:case fs:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case ds:case Gc:case Pn:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Nm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Fx(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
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
#endif`,kx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gx=`#ifdef USE_AOMAP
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
#endif`,Wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xx=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kx=`#ifdef USE_IRIDESCENCE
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
#endif`,Jx=`#ifdef USE_BUMPMAP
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,o_=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,a_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,c_=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,l_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f_="gl_FragColor = linearToOutputTexel( gl_FragColor );",p_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,g_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,v_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T_=`#ifdef USE_GRADIENTMAP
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
}`,w_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C_=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,R_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,I_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,N_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,F_=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,O_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,B_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q_=`#if defined( USE_POINTS_UV )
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
#endif`,Y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j_=`#ifdef USE_MORPHTARGETS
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
#endif`,Q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ty=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ry=`#ifdef USE_NORMALMAP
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
#endif`,oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,dy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,py=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,my=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,My=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,by=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,Ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,Ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iy=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Oy=`uniform sampler2D t2D;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`#include <common>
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
}`,Gy=`#if DEPTH_PACKING == 3200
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
}`,Wy=`#define DISTANCE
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
}`,Xy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`uniform float scale;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Ky=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,jy=`#define LAMBERT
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
}`,Qy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ev=`#define MATCAP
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
}`,tv=`#define MATCAP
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
}`,nv=`#define NORMAL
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
}`,iv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sv=`#define PHONG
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
}`,rv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ov=`#define STANDARD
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
}`,av=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,cv=`#define TOON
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
}`,lv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,uv=`uniform float size;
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
}`,hv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,fv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pv=`uniform float rotation;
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
}`,mv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Ox,alphahash_pars_fragment:Bx,alphamap_fragment:kx,alphamap_pars_fragment:zx,alphatest_fragment:Vx,alphatest_pars_fragment:Hx,aomap_fragment:Gx,aomap_pars_fragment:Wx,batching_pars_vertex:Xx,batching_vertex:qx,begin_vertex:Yx,beginnormal_vertex:$x,bsdfs:Zx,iridescence_fragment:Kx,bumpmap_pars_fragment:Jx,clipping_planes_fragment:jx,clipping_planes_pars_fragment:Qx,clipping_planes_pars_vertex:e_,clipping_planes_vertex:t_,color_fragment:n_,color_pars_fragment:i_,color_pars_vertex:s_,color_vertex:r_,common:o_,cube_uv_reflection_fragment:a_,defaultnormal_vertex:c_,displacementmap_pars_vertex:l_,displacementmap_vertex:u_,emissivemap_fragment:h_,emissivemap_pars_fragment:d_,colorspace_fragment:f_,colorspace_pars_fragment:p_,envmap_fragment:m_,envmap_common_pars_fragment:g_,envmap_pars_fragment:x_,envmap_pars_vertex:__,envmap_physical_pars_fragment:R_,envmap_vertex:y_,fog_vertex:v_,fog_pars_vertex:M_,fog_fragment:b_,fog_pars_fragment:S_,gradientmap_pars_fragment:T_,lightmap_pars_fragment:w_,lights_lambert_fragment:A_,lights_lambert_pars_fragment:E_,lights_pars_begin:C_,lights_toon_fragment:I_,lights_toon_pars_fragment:P_,lights_phong_fragment:L_,lights_phong_pars_fragment:D_,lights_physical_fragment:U_,lights_physical_pars_fragment:N_,lights_fragment_begin:F_,lights_fragment_maps:O_,lights_fragment_end:B_,logdepthbuf_fragment:k_,logdepthbuf_pars_fragment:z_,logdepthbuf_pars_vertex:V_,logdepthbuf_vertex:H_,map_fragment:G_,map_pars_fragment:W_,map_particle_fragment:X_,map_particle_pars_fragment:q_,metalnessmap_fragment:Y_,metalnessmap_pars_fragment:$_,morphinstance_vertex:Z_,morphcolor_vertex:K_,morphnormal_vertex:J_,morphtarget_pars_vertex:j_,morphtarget_vertex:Q_,normal_fragment_begin:ey,normal_fragment_maps:ty,normal_pars_fragment:ny,normal_pars_vertex:iy,normal_vertex:sy,normalmap_pars_fragment:ry,clearcoat_normal_fragment_begin:oy,clearcoat_normal_fragment_maps:ay,clearcoat_pars_fragment:cy,iridescence_pars_fragment:ly,opaque_fragment:uy,packing:hy,premultiplied_alpha_fragment:dy,project_vertex:fy,dithering_fragment:py,dithering_pars_fragment:my,roughnessmap_fragment:gy,roughnessmap_pars_fragment:xy,shadowmap_pars_fragment:_y,shadowmap_pars_vertex:yy,shadowmap_vertex:vy,shadowmask_pars_fragment:My,skinbase_vertex:by,skinning_pars_vertex:Sy,skinning_vertex:Ty,skinnormal_vertex:wy,specularmap_fragment:Ay,specularmap_pars_fragment:Ey,tonemapping_fragment:Cy,tonemapping_pars_fragment:Ry,transmission_fragment:Iy,transmission_pars_fragment:Py,uv_pars_fragment:Ly,uv_pars_vertex:Dy,uv_vertex:Uy,worldpos_vertex:Ny,background_vert:Fy,background_frag:Oy,backgroundCube_vert:By,backgroundCube_frag:ky,cube_vert:zy,cube_frag:Vy,depth_vert:Hy,depth_frag:Gy,distanceRGBA_vert:Wy,distanceRGBA_frag:Xy,equirect_vert:qy,equirect_frag:Yy,linedashed_vert:$y,linedashed_frag:Zy,meshbasic_vert:Ky,meshbasic_frag:Jy,meshlambert_vert:jy,meshlambert_frag:Qy,meshmatcap_vert:ev,meshmatcap_frag:tv,meshnormal_vert:nv,meshnormal_frag:iv,meshphong_vert:sv,meshphong_frag:rv,meshphysical_vert:ov,meshphysical_frag:av,meshtoon_vert:cv,meshtoon_frag:lv,points_vert:uv,points_frag:hv,shadow_vert:dv,shadow_frag:fv,sprite_vert:pv,sprite_frag:mv},he={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},bi={basic:{uniforms:tn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:tn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:tn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:tn([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:tn([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:tn([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:tn([he.points,he.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:tn([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:tn([he.common,he.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:tn([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:tn([he.sprite,he.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:tn([he.common,he.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:tn([he.lights,he.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};bi.physical={uniforms:tn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var wl={r:0,b:0,g:0},$s=new Zn,gv=new ze;function xv(i,e,t,n,s,r,o){let a=new Pe(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,w=g(v);w===null?p(a,c):w&&w.isColor&&(p(w,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===ta)?(u===void 0&&(u=new ut(new Kn(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Ys(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),$s.copy(_.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gv.makeRotationFromEuler($s)),u.material.toneMapped=Qe.getTransfer(w.colorSpace)!==mt,(h!==w||d!==w.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ut(new Bi(2,2),new Gt({name:"BackgroundMaterial",uniforms:Ys(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(w.colorSpace)!==mt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(wl,Ah(i)),n.buffers.color.setClear(wl.r,wl.g,wl.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:y}}function _v(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,L,N,U,O){let q=!1,W=h(U,N,L);r!==W&&(r=W,l(r.object)),q=f(S,U,N,O),q&&g(S,U,N,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(S,L,N,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,L,N){let U=N.wireframe===!0,O=n[S.id];O===void 0&&(O={},n[S.id]=O);let q=O[L.id];q===void 0&&(q={},O[L.id]=q);let W=q[U];return W===void 0&&(W=d(c()),q[U]=W),W}function d(S){let L=[],N=[],U=[];for(let O=0;O<t;O++)L[O]=0,N[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,L,N,U){let O=r.attributes,q=L.attributes,W=0,ee=N.getAttributes();for(let V in ee)if(ee[V].location>=0){let ce=O[V],ge=q[V];if(ge===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor)),ce===void 0||ce.attribute!==ge||ge&&ce.data!==ge.data)return!0;W++}return r.attributesNum!==W||r.index!==U}function g(S,L,N,U){let O={},q=L.attributes,W=0,ee=N.getAttributes();for(let V in ee)if(ee[V].location>=0){let ce=q[V];ce===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor));let ge={};ge.attribute=ce,ce&&ce.data&&(ge.data=ce.data),O[V]=ge,W++}r.attributes=O,r.attributesNum=W,r.index=U}function x(){let S=r.newAttributes;for(let L=0,N=S.length;L<N;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){let N=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;N[S]=1,U[S]===0&&(i.enableVertexAttribArray(S),U[S]=1),O[S]!==L&&(i.vertexAttribDivisor(S,L),O[S]=L)}function y(){let S=r.newAttributes,L=r.enabledAttributes;for(let N=0,U=L.length;N<U;N++)L[N]!==S[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function v(S,L,N,U,O,q,W){W===!0?i.vertexAttribIPointer(S,L,N,O,q):i.vertexAttribPointer(S,L,N,U,O,q)}function _(S,L,N,U){x();let O=U.attributes,q=N.getAttributes(),W=L.defaultAttributeValues;for(let ee in q){let V=q[ee];if(V.location>=0){let ne=O[ee];if(ne===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(ne=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(ne=S.instanceColor)),ne!==void 0){let ce=ne.normalized,ge=ne.itemSize,_e=e.get(ne);if(_e===void 0)continue;let Be=_e.buffer,Ge=_e.type,Ve=_e.bytesPerElement,K=Ge===i.INT||Ge===i.UNSIGNED_INT||ne.gpuType===Gc;if(ne.isInterleavedBufferAttribute){let j=ne.data,de=j.stride,we=ne.offset;if(j.isInstancedInterleavedBuffer){for(let xe=0;xe<V.locationSize;xe++)p(V.location+xe,j.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xe=0;xe<V.locationSize;xe++)m(V.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let xe=0;xe<V.locationSize;xe++)v(V.location+xe,ge/V.locationSize,Ge,ce,de*Ve,(we+ge/V.locationSize*xe)*Ve,K)}else{if(ne.isInstancedBufferAttribute){for(let j=0;j<V.locationSize;j++)p(V.location+j,ne.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let j=0;j<V.locationSize;j++)m(V.location+j);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let j=0;j<V.locationSize;j++)v(V.location+j,ge/V.locationSize,Ge,ce,ge*Ve,ge/V.locationSize*j*Ve,K)}}else if(W!==void 0){let ce=W[ee];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(V.location,ce);break;case 3:i.vertexAttrib3fv(V.location,ce);break;case 4:i.vertexAttrib4fv(V.location,ce);break;default:i.vertexAttrib1fv(V.location,ce)}}}}y()}function w(){R();for(let S in n){let L=n[S];for(let N in L){let U=L[N];for(let O in U)u(U[O].object),delete U[O];delete L[N]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let N in L){let U=L[N];for(let O in U)u(U[O].object),delete U[O];delete L[N]}delete n[S.id]}function E(S){for(let L in n){let N=n[L];if(N[S.id]===void 0)continue;let U=N[S.id];for(let O in U)u(U[O].object),delete U[O];delete N[S.id]}}function R(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function yv(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function vv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==ln&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Qn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Pn&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:w,maxSamples:A}}function Mv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new li,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,v=y*4,_=p.clippingState||null;c.value=_,_=u(g,d,v,f);for(let w=0;w!==v;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function bv(i){let e=new WeakMap;function t(o,a){return a===qr?o.mapping=Ws:a===Vc&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===qr||a===Vc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Qr=4,dm=[.125,.215,.35,.446,.526,.582],Js=20,Ph=new Vs,fm=new Pe,Lh=null,Dh=0,Uh=0,Nh=!1,Ks=(1+Math.sqrt(5))/2,jr=1/Ks,pm=[new I(-Ks,jr,0),new I(Ks,jr,0),new I(-jr,0,Ks),new I(jr,0,Ks),new I(0,Ks,-jr),new I(0,Ks,jr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Sv=new I,to=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Sv}=r;Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lh,Dh,Uh),this._renderer.xr.enabled=Nh,e.scissorTest=!1,Al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===Xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Uh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:fs,format:ln,colorSpace:Pt,depthBuffer:!1},s=mm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tv(r)),this._blurMaterial=wv(r,e,t)}return s}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Ph)}_sceneToCubeUV(e,t,n,s,r){let c=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(fm),h.toneMapping=Xi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new cn({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),m=new ut(new Kn,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(fm),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let w=this._cubeSize;Al(s,_*w,v>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ws||e.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Al(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ph)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pm[(s-r-1)%pm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ut(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Js-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Js;m>Js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Js}`);let p=[],y=0;for(let E=0;E<Js;++E){let R=E/x,b=Math.exp(-R*R/2);p.push(b),E===0?y+=b:E<m&&(y+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let _=this._sizeLods[s],w=3*_*(s>v-Qr?s-v+Qr:0),A=4*(this._cubeSize-_);Al(t,w,A,3*_,2*_),c.setRenderTarget(t),c.render(h,Ph)}};function Tv(i){let e=[],t=[],n=[],s=i,r=i-Qr+1+dm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Qr?c=dm[o-i+Qr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){let E=A%3*2/3-1,R=A>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];y.set(b,x*g*A),v.set(d,m*g*A);let S=[A,A,A,A,A,A];_.set(S,p*g*A)}let w=new ht;w.setAttribute("position",new st(y,x)),w.setAttribute("uv",new st(v,m)),w.setAttribute("faceIndex",new st(_,p)),e.push(w),s>Qr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function mm(i,e,t){let n=new mi(i,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Al(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function wv(i,e,t){let n=new Float32Array(Js),s=new I(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function gm(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function xm(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Xh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Av(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===qr||c===Vc,u=c===Ws||c===Xs;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new to(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new to(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ev(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cv(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,_=y.length;v<_;v+=3){let w=y[v+0],A=y[v+1],E=y[v+2];d.push(w,A,A,E,E,w)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let w=v+0,A=v+1,E=v+2;d.push(w,A,A,E,E,w)}}else return;let m=new(wh(d)?Uo:Do)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Rv(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Iv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Pv(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*w*4*h),E=new Lo(A,_,w,h);E.type=Pn,E.needsUpdate=!0;let R=v*4;for(let S=0;S<h;S++){let L=m[S],N=p[S],U=y[S],O=_*w*4*S;for(let q=0;q<L.count;q++){let W=q*R;f===!0&&(s.fromBufferAttribute(L,q),A[O+W+0]=s.x,A[O+W+1]=s.y,A[O+W+2]=s.z,A[O+W+3]=0),g===!0&&(s.fromBufferAttribute(N,q),A[O+W+4]=s.x,A[O+W+5]=s.y,A[O+W+6]=s.z,A[O+W+7]=0),x===!0&&(s.fromBufferAttribute(U,q),A[O+W+8]=s.x,A[O+W+9]=s.y,A[O+W+10]=s.z,A[O+W+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new We(_,w)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Lv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Fm=new Ot,_m=new Go(1,1),Om=new Lo,Bm=new mc,km=new Fo,ym=[],vm=[],Mm=new Float32Array(16),bm=new Float32Array(9),Sm=new Float32Array(4);function no(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ym[s];if(r===void 0&&(r=new Float32Array(s),ym[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rl(i,e){let t=vm[e];t===void 0&&(t=new Int32Array(e),vm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Ov(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Sm.set(n),i.uniformMatrix2fv(this.addr,!1,Sm),kt(t,n)}}function Bv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;bm.set(n),i.uniformMatrix3fv(this.addr,!1,bm),kt(t,n)}}function kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Mm.set(n),i.uniformMatrix4fv(this.addr,!1,Mm),kt(t,n)}}function zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function Wv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function $v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_m.compareFunction=bh,r=_m):r=Fm,t.setTexture2D(e||r,s)}function Zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bm,s)}function Kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||km,s)}function Jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Om,s)}function jv(i){switch(i){case 5126:return Dv;case 35664:return Uv;case 35665:return Nv;case 35666:return Fv;case 35674:return Ov;case 35675:return Bv;case 35676:return kv;case 5124:case 35670:return zv;case 35667:case 35671:return Vv;case 35668:case 35672:return Hv;case 35669:case 35673:return Gv;case 5125:return Wv;case 36294:return Xv;case 36295:return qv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Jv}}function Qv(i,e){i.uniform1fv(this.addr,e)}function eM(i,e){let t=no(e,this.size,2);i.uniform2fv(this.addr,t)}function tM(i,e){let t=no(e,this.size,3);i.uniform3fv(this.addr,t)}function nM(i,e){let t=no(e,this.size,4);i.uniform4fv(this.addr,t)}function iM(i,e){let t=no(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sM(i,e){let t=no(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rM(i,e){let t=no(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function oM(i,e){i.uniform1iv(this.addr,e)}function aM(i,e){i.uniform2iv(this.addr,e)}function cM(i,e){i.uniform3iv(this.addr,e)}function lM(i,e){i.uniform4iv(this.addr,e)}function uM(i,e){i.uniform1uiv(this.addr,e)}function hM(i,e){i.uniform2uiv(this.addr,e)}function dM(i,e){i.uniform3uiv(this.addr,e)}function fM(i,e){i.uniform4uiv(this.addr,e)}function pM(i,e,t){let n=this.cache,s=e.length,r=Rl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Fm,r[o])}function mM(i,e,t){let n=this.cache,s=e.length,r=Rl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bm,r[o])}function gM(i,e,t){let n=this.cache,s=e.length,r=Rl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||km,r[o])}function xM(i,e,t){let n=this.cache,s=e.length,r=Rl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Om,r[o])}function _M(i){switch(i){case 5126:return Qv;case 35664:return eM;case 35665:return tM;case 35666:return nM;case 35674:return iM;case 35675:return sM;case 35676:return rM;case 5124:case 35670:return oM;case 35667:case 35671:return aM;case 35668:case 35672:return cM;case 35669:case 35673:return lM;case 5125:return uM;case 36294:return hM;case 36295:return dM;case 36296:return fM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return xM}}var Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jv(t.type)}},Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_M(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function Tm(i,e){i.seq.push(e),i.map[e.id]=e}function yM(i,e,t){let n=i.name,s=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),o=Fh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Tm(t,l===void 0?new Oh(a,i,e):new Bh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new kh(a),Tm(t,h)),t=h}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);yM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function wm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vM=37297,MM=0;function bM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Am=new qe;function SM(i){Qe._getMatrix(Am,Qe.workingColorSpace,i);let e=`mat3( ${Am.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Io:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Em(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bM(i.getShaderSource(e),a)}else return r}function TM(i,e){let t=SM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wM(i,e){let t;switch(e){case kp:t="Linear";break;case zp:t="Reinhard";break;case Vp:t="Cineon";break;case zc:t="ACESFilmic";break;case Gp:t="AgX";break;case Wp:t="Neutral";break;case Hp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var El=new I;function AM(){Qe.getLuminanceCoefficients(El);let i=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function CM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function RM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function aa(i){return i!==""}function Cm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IM=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(IM,LM)}var PM=new Map;function LM(i,e){let t=Je[e];if(t===void 0){let n=PM.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zh(t)}var DM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Im(i){return i.replace(DM,UM)}function UM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function NM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function FM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ws:case Xs:e="ENVMAP_TYPE_CUBE";break;case ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function OM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xs:e="ENVMAP_MODE_REFRACTION";break}return e}function BM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hh:e="ENVMAP_BLENDING_MULTIPLY";break;case Op:e="ENVMAP_BLENDING_MIX";break;case Bp:e="ENVMAP_BLENDING_ADD";break}return e}function kM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=NM(t),l=FM(t),u=OM(t),h=BM(t),d=kM(t),f=EM(t),g=CM(r),x=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),p.length>0&&(p+=`
`)):(m=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),p=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Je.tonemapping_pars_fragment:"",t.toneMapping!==Xi?wM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,TM("linearToOutputTexel",t.outputColorSpace),AM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),o=zh(o),o=Cm(o,t),o=Rm(o,t),a=zh(a),a=Cm(a,t),a=Rm(a,t),o=Im(o),a=Im(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,w=wm(s,s.VERTEX_SHADER,v),A=wm(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(L){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(A)||"",q=N.trim(),W=U.trim(),ee=O.trim(),V=!0,ne=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,A);else{let ce=Em(s,w,"vertex"),ge=Em(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+ce+`
`+ge)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||ee==="")&&(ne=!1);ne&&(L.diagnostics={runnable:V,programLog:q,vertexShader:{log:W,prefix:m},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(w),s.deleteShader(A),R=new eo(s,x),b=RM(s,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,vM)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=MM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}var VM=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hh(e),t.set(e,n)),n}},Hh=class{constructor(e){this.id=VM++,this.code=e,this.usedTimes=0}};function HM(i,e,t,n,s,r,o){let a=new Fr,c=new Vh,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,L,N,U){let O=N.fog,q=U.geometry,W=b.isMeshStandardMaterial?N.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),V=ee&&ee.mapping===ta?ee.image.height:null,ne=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ge=ce!==void 0?ce.length:0,_e=0;q.morphAttributes.position!==void 0&&(_e=1),q.morphAttributes.normal!==void 0&&(_e=2),q.morphAttributes.color!==void 0&&(_e=3);let Be,Ge,Ve,K;if(ne){let dt=bi[ne];Be=dt.vertexShader,Ge=dt.fragmentShader}else Be=b.vertexShader,Ge=b.fragmentShader,c.update(b),Ve=c.getVertexShaderID(b),K=c.getFragmentShaderID(b);let j=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),we=U.isInstancedMesh===!0,xe=U.isBatchedMesh===!0,$e=!!b.map,It=!!b.matcap,P=!!ee,at=!!b.aoMap,be=!!b.lightMap,Ue=!!b.bumpMap,z=!!b.normalMap,De=!!b.displacementMap,oe=!!b.emissiveMap,Re=!!b.metalnessMap,rt=!!b.roughnessMap,Ze=b.anisotropy>0,C=b.clearcoat>0,M=b.dispersion>0,k=b.iridescence>0,Z=b.sheen>0,J=b.transmission>0,Y=Ze&&!!b.anisotropyMap,ye=C&&!!b.clearcoatMap,le=C&&!!b.clearcoatNormalMap,Se=C&&!!b.clearcoatRoughnessMap,Ae=k&&!!b.iridescenceMap,re=k&&!!b.iridescenceThicknessMap,fe=Z&&!!b.sheenColorMap,Ie=Z&&!!b.sheenRoughnessMap,ve=!!b.specularMap,ue=!!b.specularColorMap,He=!!b.specularIntensityMap,D=J&&!!b.transmissionMap,H=J&&!!b.thicknessMap,te=!!b.gradientMap,pe=!!b.alphaMap,se=b.alphaTest>0,Q=!!b.alphaHash,Ee=!!b.extensions,Xe=Xi;b.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let Mt={shaderID:ne,shaderType:b.type,shaderName:b.name,vertexShader:Be,fragmentShader:Ge,defines:b.defines,customVertexShaderID:Ve,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:xe,batchingColor:xe&&U._colorsTexture!==null,instancing:we,instancingColor:we&&U.instanceColor!==null,instancingMorph:we&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Pt,alphaToCoverage:!!b.alphaToCoverage,map:$e,matcap:It,envMap:P,envMapMode:P&&ee.mapping,envMapCubeUVHeight:V,aoMap:at,lightMap:be,bumpMap:Ue,normalMap:z,displacementMap:d&&De,emissiveMap:oe,normalMapObjectSpace:z&&b.normalMapType===jp,normalMapTangentSpace:z&&b.normalMapType===Mh,metalnessMap:Re,roughnessMap:rt,anisotropy:Ze,anisotropyMap:Y,clearcoat:C,clearcoatMap:ye,clearcoatNormalMap:le,clearcoatRoughnessMap:Se,dispersion:M,iridescence:k,iridescenceMap:Ae,iridescenceThicknessMap:re,sheen:Z,sheenColorMap:fe,sheenRoughnessMap:Ie,specularMap:ve,specularColorMap:ue,specularIntensityMap:He,transmission:J,transmissionMap:D,thicknessMap:H,gradientMap:te,opaque:b.transparent===!1&&b.blending===di&&b.alphaToCoverage===!1,alphaMap:pe,alphaTest:se,alphaHash:Q,combine:b.combine,mapUv:$e&&x(b.map.channel),aoMapUv:at&&x(b.aoMap.channel),lightMapUv:be&&x(b.lightMap.channel),bumpMapUv:Ue&&x(b.bumpMap.channel),normalMapUv:z&&x(b.normalMap.channel),displacementMapUv:De&&x(b.displacementMap.channel),emissiveMapUv:oe&&x(b.emissiveMap.channel),metalnessMapUv:Re&&x(b.metalnessMap.channel),roughnessMapUv:rt&&x(b.roughnessMap.channel),anisotropyMapUv:Y&&x(b.anisotropyMap.channel),clearcoatMapUv:ye&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&x(b.sheenRoughnessMap.channel),specularMapUv:ve&&x(b.specularMap.channel),specularColorMapUv:ue&&x(b.specularColorMap.channel),specularIntensityMapUv:He&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:H&&x(b.thicknessMap.channel),alphaMapUv:pe&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(z||Ze),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&($e||pe),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:U.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:_e,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:$e&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===mt,decodeVideoTextureEmissive:oe&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ft,flipSided:b.side===$t,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ee&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&b.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(y(S,b),v(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let S=g[b.type],L;if(S){let N=bi[S];L=lm.clone(N.uniforms)}else L=b.uniforms;return L}function w(b,S){let L;for(let N=0,U=u.length;N<U;N++){let O=u[N];if(O.cacheKey===S){L=O,++L.usedTimes;break}}return L===void 0&&(L=new zM(i,S,b,r),u.push(L)),L}function A(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function E(b){c.remove(b)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:A,releaseShaderCache:E,programs:u,dispose:R}}function GM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function WM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Lm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||WM),n.length>1&&n.sort(d||Lm),s.length>1&&s.sort(d||Lm)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function XM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Dm,i.set(n,[o])):s>=r.length?(o=new Dm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function qM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Pe};break;case"SpotLight":t={position:new I,direction:new I,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function YM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $M=0;function ZM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function KM(i){let e=new qM,t=YM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new ze,o=new ze;function a(l){let u=0,h=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,w=0,A=0,E=0;l.sort(ZM);for(let b=0,S=l.length;b<S;b++){let L=l[b],N=L.color,U=L.intensity,O=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=N.r*U,h+=N.g*U,d+=N.b*U;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],U);E++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ee=L.shadow,V=t.get(L);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=L.shadow.matrix,y++}n.directional[f]=W,f++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(N).multiplyScalar(U),W.distance=O,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[x]=W;let ee=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,ee.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[x]=ee.matrix,L.castShadow){let V=t.get(L);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=q,_++}x++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(N).multiplyScalar(U),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=W,m++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let ee=L.shadow,V=t.get(L);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,V.shadowCameraNear=ee.camera.near,V.shadowCameraFar=ee.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=W,g++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(U),W.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=E,n.version=$M++)}function c(l,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Um(i){let e=new KM(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function JM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Um(i),e.set(s,[a])):r>=o.length?(a=new Um(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var jM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function eb(i,e,t){let n=new Vr,s=new We,r=new We,o=new lt,a=new bc({depthPacking:Jp}),c=new Sc,l={},u=t.maxTextureSize,h={[$n]:$t,[$t]:$n,[Ft]:Ft},d=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:jM,fragmentShader:QM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ht;g.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ut(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let p=this.type;this.render=function(A,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Wi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=p!==vi&&this.type===vi,O=p===vi&&this.type!==vi;for(let q=0,W=A.length;q<W;q++){let ee=A[q],V=ee.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ne=V.getFrameExtents();if(s.multiply(ne),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,V.mapSize.y=r.y)),V.map===null||U===!0||O===!0){let ge=this.type!==vi?{minFilter:Yt,magFilter:Yt}:{};V.map!==null&&V.map.dispose(),V.map=new mi(s.x,s.y,ge),V.map.texture.name=ee.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ce=V.getViewportCount();for(let ge=0;ge<ce;ge++){let _e=V.getViewport(ge);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),N.viewport(o),V.updateMatrices(ee,ge),n=V.getFrustum(),_(E,R,V.camera,ee,this.type)}V.isPointLightShadow!==!0&&this.type===vi&&y(V,R),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,L)};function y(A,E){let R=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new mi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,R,f,x,null)}function v(A,E,R,b){let S=null,L=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=R.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=S.uuid,U=E.uuid,O=l[N];O===void 0&&(O={},l[N]=O);let q=O[U];q===void 0&&(q=S.clone(),O[U]=q,E.addEventListener("dispose",w)),S=q}if(S.visible=E.visible,S.wireframe=E.wireframe,b===vi?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=i.properties.get(S);N.light=R}return S}function _(A,E,R,b,S){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===vi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let U=e.update(A),O=A.material;if(Array.isArray(O)){let q=U.groups;for(let W=0,ee=q.length;W<ee;W++){let V=q[W],ne=O[V.materialIndex];if(ne&&ne.visible){let ce=v(A,ne,b,S);A.onBeforeShadow(i,A,E,R,U,ce,V),i.renderBufferDirect(R,null,U,ce,A,V),A.onAfterShadow(i,A,E,R,U,ce,V)}}}else if(O.visible){let q=v(A,O,b,S);A.onBeforeShadow(i,A,E,R,U,q,null),i.renderBufferDirect(R,null,U,q,A,null),A.onAfterShadow(i,A,E,R,U,q,null)}}let N=A.children;for(let U=0,O=N.length;U<O;U++)_(N[U],E,R,b,S)}function w(A){A.target.removeEventListener("dispose",w);for(let R in l){let b=l[R],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var tb={[Dc]:Uc,[Nc]:Bc,[Fc]:kc,[Is]:Oc,[Uc]:Dc,[Bc]:Nc,[kc]:Fc,[Oc]:Is};function nb(i,e){function t(){let D=!1,H=new lt,te=null,pe=new lt(0,0,0,0);return{setMask:function(se){te!==se&&!D&&(i.colorMask(se,se,se,se),te=se)},setLocked:function(se){D=se},setClear:function(se,Q,Ee,Xe,Mt){Mt===!0&&(se*=Xe,Q*=Xe,Ee*=Xe),H.set(se,Q,Ee,Xe),pe.equals(H)===!1&&(i.clearColor(se,Q,Ee,Xe),pe.copy(H))},reset:function(){D=!1,te=null,pe.set(-1,0,0,0)}}}function n(){let D=!1,H=!1,te=null,pe=null,se=null;return{setReversed:function(Q){if(H!==Q){let Ee=e.get("EXT_clip_control");Q?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),H=Q;let Xe=se;se=null,this.setClear(Xe)}},getReversed:function(){return H},setTest:function(Q){Q?j(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(Q){te!==Q&&!D&&(i.depthMask(Q),te=Q)},setFunc:function(Q){if(H&&(Q=tb[Q]),pe!==Q){switch(Q){case Dc:i.depthFunc(i.NEVER);break;case Uc:i.depthFunc(i.ALWAYS);break;case Nc:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Fc:i.depthFunc(i.EQUAL);break;case Oc:i.depthFunc(i.GEQUAL);break;case Bc:i.depthFunc(i.GREATER);break;case kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Q}},setLocked:function(Q){D=Q},setClear:function(Q){se!==Q&&(H&&(Q=1-Q),i.clearDepth(Q),se=Q)},reset:function(){D=!1,te=null,pe=null,se=null,H=!1}}}function s(){let D=!1,H=null,te=null,pe=null,se=null,Q=null,Ee=null,Xe=null,Mt=null;return{setTest:function(dt){D||(dt?j(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(dt){H!==dt&&!D&&(i.stencilMask(dt),H=dt)},setFunc:function(dt,Ri,ci){(te!==dt||pe!==Ri||se!==ci)&&(i.stencilFunc(dt,Ri,ci),te=dt,pe=Ri,se=ci)},setOp:function(dt,Ri,ci){(Q!==dt||Ee!==Ri||Xe!==ci)&&(i.stencilOp(dt,Ri,ci),Q=dt,Ee=Ri,Xe=ci)},setLocked:function(dt){D=dt},setClear:function(dt){Mt!==dt&&(i.clearStencil(dt),Mt=dt)},reset:function(){D=!1,H=null,te=null,pe=null,se=null,Q=null,Ee=null,Xe=null,Mt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,w=null,A=null,E=new Pe(0,0,0),R=0,b=!1,S=null,L=null,N=null,U=null,O=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ee=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=ee>=1):V.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=ee>=2);let ne=null,ce={},ge=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),Be=new lt().fromArray(ge),Ge=new lt().fromArray(_e);function Ve(D,H,te,pe){let se=new Uint8Array(4),Q=i.createTexture();i.bindTexture(D,Q),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<te;Ee++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(H,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(H+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return Q}let K={};K[i.TEXTURE_2D]=Ve(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Is),Ue(!1),z(ah),j(i.CULL_FACE),at(Wi);function j(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function de(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function we(D,H){return h[D]!==H?(i.bindFramebuffer(D,H),h[D]=H,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=H),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=H),!0):!1}function xe(D,H){let te=f,pe=!1;if(D){te=d.get(H),te===void 0&&(te=[],d.set(H,te));let se=D.textures;if(te.length!==se.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Ee=se.length;Q<Ee;Q++)te[Q]=i.COLOR_ATTACHMENT0+Q;te.length=se.length,pe=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,pe=!0);pe&&i.drawBuffers(te)}function $e(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let It={[as]:i.FUNC_ADD,[vp]:i.FUNC_SUBTRACT,[Mp]:i.FUNC_REVERSE_SUBTRACT};It[bp]=i.MIN,It[Sp]=i.MAX;let P={[Tp]:i.ZERO,[wp]:i.ONE,[Ap]:i.SRC_COLOR,[uc]:i.SRC_ALPHA,[Lp]:i.SRC_ALPHA_SATURATE,[Ip]:i.DST_COLOR,[Cp]:i.DST_ALPHA,[Ep]:i.ONE_MINUS_SRC_COLOR,[hc]:i.ONE_MINUS_SRC_ALPHA,[Pp]:i.ONE_MINUS_DST_COLOR,[Rp]:i.ONE_MINUS_DST_ALPHA,[Dp]:i.CONSTANT_COLOR,[Up]:i.ONE_MINUS_CONSTANT_COLOR,[Np]:i.CONSTANT_ALPHA,[Fp]:i.ONE_MINUS_CONSTANT_ALPHA};function at(D,H,te,pe,se,Q,Ee,Xe,Mt,dt){if(D===Wi){x===!0&&(de(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),D!==yp){if(D!==m||dt!==b){if((p!==as||_!==as)&&(i.blendEquation(i.FUNC_ADD),p=as,_=as),dt)switch(D){case di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ea:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,v=null,w=null,A=null,E.set(0,0,0),R=0,m=D,b=dt}return}se=se||H,Q=Q||te,Ee=Ee||pe,(H!==p||se!==_)&&(i.blendEquationSeparate(It[H],It[se]),p=H,_=se),(te!==y||pe!==v||Q!==w||Ee!==A)&&(i.blendFuncSeparate(P[te],P[pe],P[Q],P[Ee]),y=te,v=pe,w=Q,A=Ee),(Xe.equals(E)===!1||Mt!==R)&&(i.blendColor(Xe.r,Xe.g,Xe.b,Mt),E.copy(Xe),R=Mt),m=D,b=!1}function be(D,H){D.side===Ft?de(i.CULL_FACE):j(i.CULL_FACE);let te=D.side===$t;H&&(te=!te),Ue(te),D.blending===di&&D.transparent===!1?at(Wi):at(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let pe=D.stencilWrite;a.setTest(pe),pe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function z(D){D!==xp?(j(i.CULL_FACE),D!==L&&(D===ah?i.cullFace(i.BACK):D===_p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),L=D}function De(D){D!==N&&(W&&i.lineWidth(D),N=D)}function oe(D,H,te){D?(j(i.POLYGON_OFFSET_FILL),(U!==H||O!==te)&&(i.polygonOffset(H,te),U=H,O=te)):de(i.POLYGON_OFFSET_FILL)}function Re(D){D?j(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function rt(D){D===void 0&&(D=i.TEXTURE0+q-1),ne!==D&&(i.activeTexture(D),ne=D)}function Ze(D,H,te){te===void 0&&(ne===null?te=i.TEXTURE0+q-1:te=ne);let pe=ce[te];pe===void 0&&(pe={type:void 0,texture:void 0},ce[te]=pe),(pe.type!==D||pe.texture!==H)&&(ne!==te&&(i.activeTexture(te),ne=te),i.bindTexture(D,H||K[D]),pe.type=D,pe.texture=H)}function C(){let D=ce[ne];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(D){Be.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Be.copy(D))}function Ie(D){Ge.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Ge.copy(D))}function ve(D,H){let te=l.get(H);te===void 0&&(te=new WeakMap,l.set(H,te));let pe=te.get(D);pe===void 0&&(pe=i.getUniformBlockIndex(H,D.name),te.set(D,pe))}function ue(D,H){let pe=l.get(H).get(D);c.get(H)!==pe&&(i.uniformBlockBinding(H,pe,D.__bindingPointIndex),c.set(H,pe))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ne=null,ce={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,w=null,A=null,E=new Pe(0,0,0),R=0,b=!1,S=null,L=null,N=null,U=null,O=null,Be.set(0,0,i.canvas.width,i.canvas.height),Ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:de,bindFramebuffer:we,drawBuffers:xe,useProgram:$e,setBlending:at,setMaterial:be,setFlipSided:Ue,setCullFace:z,setLineWidth:De,setPolygonOffset:oe,setScissorTest:Re,activeTexture:rt,bindTexture:Ze,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:Ae,texImage3D:re,updateUBOMapping:ve,uniformBlockBinding:ue,texStorage2D:le,texStorage3D:Se,texSubImage2D:Z,texSubImage3D:J,compressedTexSubImage2D:Y,compressedTexSubImage3D:ye,scissor:fe,viewport:Ie,reset:He}}function ib(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return f?new OffscreenCanvas(C,M):Dr("canvas")}function x(C,M,k){let Z=1,J=Ze(C);if((J.width>k||J.height>k)&&(Z=k/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Y=Math.floor(Z*J.width),ye=Math.floor(Z*J.height);h===void 0&&(h=g(Y,ye));let le=M?g(Y,ye):h;return le.width=Y,le.height=ye,le.getContext("2d").drawImage(C,0,0,Y,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+ye+")."),le}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,M,k,Z,J=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=M;if(M===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),M===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){let ye=J?Io:Qe.getTransfer(Z);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=ye===mt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(C,M){let k;return C?M===null||M===ds||M===Zr?k=i.DEPTH24_STENCIL8:M===Pn?k=i.DEPTH32F_STENCIL8:M===$r&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ds||M===Zr?k=i.DEPTH_COMPONENT24:M===Pn?k=i.DEPTH_COMPONENT32F:M===$r&&(k=i.DEPTH_COMPONENT16),k}function w(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Yt&&C.minFilter!==Ht?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function A(C){let M=C.target;M.removeEventListener("dispose",A),R(M),M.isVideoTexture&&u.delete(M)}function E(C){let M=C.target;M.removeEventListener("dispose",E),S(M)}function R(C){let M=n.get(C);if(M.__webglInit===void 0)return;let k=C.source,Z=d.get(k);if(Z){let J=Z[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(C),Object.keys(Z).length===0&&d.delete(k)}n.remove(C)}function b(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let k=C.source,Z=d.get(k);delete Z[M.__cacheKey],o.memory.textures--}function S(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let J=0;J<M.__webglFramebuffer[Z].length;J++)i.deleteFramebuffer(M.__webglFramebuffer[Z][J]);else i.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[Z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=C.textures;for(let Z=0,J=k.length;Z<J;Z++){let Y=n.get(k[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(k[Z])}n.remove(C)}let L=0;function N(){L=0}function U(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function O(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function q(C,M){let k=n.get(C);if(C.isVideoTexture&&Re(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,C,M);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function W(C,M){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){K(k,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function ee(C,M){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){K(k,C,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function V(C,M){let k=n.get(C);if(C.version>0&&k.__version!==C.version){j(k,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let ne={[fi]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Pr]:i.MIRRORED_REPEAT},ce={[Yt]:i.NEAREST,[Hc]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},ge={[Qp]:i.NEVER,[rm]:i.ALWAYS,[em]:i.LESS,[bh]:i.LEQUAL,[tm]:i.EQUAL,[sm]:i.GEQUAL,[nm]:i.GREATER,[im]:i.NOTEQUAL};function _e(C,M){if(M.type===Pn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Ht||M.magFilter===Yr||M.magFilter===qs||M.magFilter===jn||M.minFilter===Ht||M.minFilter===Yr||M.minFilter===qs||M.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ne[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ne[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ne[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ce[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ce[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ge[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Yt||M.minFilter!==qs&&M.minFilter!==jn||M.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Be(C,M){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",A));let Z=M.source,J=d.get(Z);J===void 0&&(J={},d.set(Z,J));let Y=O(M);if(Y!==C.__cacheKey){J[Y]===void 0&&(J[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),J[Y].usedTimes++;let ye=J[C.__cacheKey];ye!==void 0&&(J[C.__cacheKey].usedTimes--,ye.usedTimes===0&&b(M)),C.__cacheKey=Y,C.__webglTexture=J[Y].texture}return k}function Ge(C,M,k){return Math.floor(Math.floor(C/k)/M)}function Ve(C,M,k,Z){let Y=C.updateRanges;if(Y.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,Z,M.data);else{Y.sort((re,fe)=>re.start-fe.start);let ye=0;for(let re=1;re<Y.length;re++){let fe=Y[ye],Ie=Y[re],ve=fe.start+fe.count,ue=Ge(Ie.start,M.width,4),He=Ge(fe.start,M.width,4);Ie.start<=ve+1&&ue===He&&Ge(Ie.start+Ie.count-1,M.width,4)===ue?fe.count=Math.max(fe.count,Ie.start+Ie.count-fe.start):(++ye,Y[ye]=Ie)}Y.length=ye+1;let le=i.getParameter(i.UNPACK_ROW_LENGTH),Se=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let re=0,fe=Y.length;re<fe;re++){let Ie=Y[re],ve=Math.floor(Ie.start/4),ue=Math.ceil(Ie.count/4),He=ve%M.width,D=Math.floor(ve/M.width),H=ue,te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,He),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,He,D,H,te,k,Z,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function K(C,M,k){let Z=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=i.TEXTURE_3D);let J=Be(C,M),Y=M.source;t.bindTexture(Z,C.__webglTexture,i.TEXTURE0+k);let ye=n.get(Y);if(Y.version!==ye.__version||J===!0){t.activeTexture(i.TEXTURE0+k);let le=Qe.getPrimaries(Qe.workingColorSpace),Se=M.colorSpace===ei?null:Qe.getPrimaries(M.colorSpace),Ae=M.colorSpace===ei||le===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let re=x(M.image,!1,s.maxTextureSize);re=rt(M,re);let fe=r.convert(M.format,M.colorSpace),Ie=r.convert(M.type),ve=v(M.internalFormat,fe,Ie,M.colorSpace,M.isVideoTexture);_e(Z,M);let ue,He=M.mipmaps,D=M.isVideoTexture!==!0,H=ye.__version===void 0||J===!0,te=Y.dataReady,pe=w(M,re);if(M.isDepthTexture)ve=_(M.format===Kr,M.type),H&&(D?t.texStorage2D(i.TEXTURE_2D,1,ve,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ve,re.width,re.height,0,fe,Ie,null));else if(M.isDataTexture)if(He.length>0){D&&H&&t.texStorage2D(i.TEXTURE_2D,pe,ve,He[0].width,He[0].height);for(let se=0,Q=He.length;se<Q;se++)ue=He[se],D?te&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ue.width,ue.height,fe,Ie,ue.data):t.texImage2D(i.TEXTURE_2D,se,ve,ue.width,ue.height,0,fe,Ie,ue.data);M.generateMipmaps=!1}else D?(H&&t.texStorage2D(i.TEXTURE_2D,pe,ve,re.width,re.height),te&&Ve(M,re,fe,Ie)):t.texImage2D(i.TEXTURE_2D,0,ve,re.width,re.height,0,fe,Ie,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&H&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ve,He[0].width,He[0].height,re.depth);for(let se=0,Q=He.length;se<Q;se++)if(ue=He[se],M.format!==ln)if(fe!==null)if(D){if(te)if(M.layerUpdates.size>0){let Ee=Ih(ue.width,ue.height,M.format,M.type);for(let Xe of M.layerUpdates){let Mt=ue.data.subarray(Xe*Ee/ue.data.BYTES_PER_ELEMENT,(Xe+1)*Ee/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Xe,ue.width,ue.height,1,fe,Mt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,ue.width,ue.height,re.depth,fe,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,ve,ue.width,ue.height,re.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,ue.width,ue.height,re.depth,fe,Ie,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,ve,ue.width,ue.height,re.depth,0,fe,Ie,ue.data)}else{D&&H&&t.texStorage2D(i.TEXTURE_2D,pe,ve,He[0].width,He[0].height);for(let se=0,Q=He.length;se<Q;se++)ue=He[se],M.format!==ln?fe!==null?D?te&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,ue.width,ue.height,fe,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,se,ve,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?te&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ue.width,ue.height,fe,Ie,ue.data):t.texImage2D(i.TEXTURE_2D,se,ve,ue.width,ue.height,0,fe,Ie,ue.data)}else if(M.isDataArrayTexture)if(D){if(H&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ve,re.width,re.height,re.depth),te)if(M.layerUpdates.size>0){let se=Ih(re.width,re.height,M.format,M.type);for(let Q of M.layerUpdates){let Ee=re.data.subarray(Q*se/re.data.BYTES_PER_ELEMENT,(Q+1)*se/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,fe,Ie,Ee)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,fe,Ie,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,re.width,re.height,re.depth,0,fe,Ie,re.data);else if(M.isData3DTexture)D?(H&&t.texStorage3D(i.TEXTURE_3D,pe,ve,re.width,re.height,re.depth),te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,fe,Ie,re.data)):t.texImage3D(i.TEXTURE_3D,0,ve,re.width,re.height,re.depth,0,fe,Ie,re.data);else if(M.isFramebufferTexture){if(H)if(D)t.texStorage2D(i.TEXTURE_2D,pe,ve,re.width,re.height);else{let se=re.width,Q=re.height;for(let Ee=0;Ee<pe;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,ve,se,Q,0,fe,Ie,null),se>>=1,Q>>=1}}else if(He.length>0){if(D&&H){let se=Ze(He[0]);t.texStorage2D(i.TEXTURE_2D,pe,ve,se.width,se.height)}for(let se=0,Q=He.length;se<Q;se++)ue=He[se],D?te&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe,Ie,ue):t.texImage2D(i.TEXTURE_2D,se,ve,fe,Ie,ue);M.generateMipmaps=!1}else if(D){if(H){let se=Ze(re);t.texStorage2D(i.TEXTURE_2D,pe,ve,se.width,se.height)}te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ie,re)}else t.texImage2D(i.TEXTURE_2D,0,ve,fe,Ie,re);m(M)&&p(Z),ye.__version=Y.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function j(C,M,k){if(M.image.length!==6)return;let Z=Be(C,M),J=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+k);let Y=n.get(J);if(J.version!==Y.__version||Z===!0){t.activeTexture(i.TEXTURE0+k);let ye=Qe.getPrimaries(Qe.workingColorSpace),le=M.colorSpace===ei?null:Qe.getPrimaries(M.colorSpace),Se=M.colorSpace===ei||ye===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ae=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,fe=[];for(let Q=0;Q<6;Q++)!Ae&&!re?fe[Q]=x(M.image[Q],!0,s.maxCubemapSize):fe[Q]=re?M.image[Q].image:M.image[Q],fe[Q]=rt(M,fe[Q]);let Ie=fe[0],ve=r.convert(M.format,M.colorSpace),ue=r.convert(M.type),He=v(M.internalFormat,ve,ue,M.colorSpace),D=M.isVideoTexture!==!0,H=Y.__version===void 0||Z===!0,te=J.dataReady,pe=w(M,Ie);_e(i.TEXTURE_CUBE_MAP,M);let se;if(Ae){D&&H&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,He,Ie.width,Ie.height);for(let Q=0;Q<6;Q++){se=fe[Q].mipmaps;for(let Ee=0;Ee<se.length;Ee++){let Xe=se[Ee];M.format!==ln?ve!==null?D?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee,0,0,Xe.width,Xe.height,ve,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee,He,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee,0,0,Xe.width,Xe.height,ve,ue,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee,He,Xe.width,Xe.height,0,ve,ue,Xe.data)}}}else{if(se=M.mipmaps,D&&H){se.length>0&&pe++;let Q=Ze(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,He,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){D?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,fe[Q].width,fe[Q].height,ve,ue,fe[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,He,fe[Q].width,fe[Q].height,0,ve,ue,fe[Q].data);for(let Ee=0;Ee<se.length;Ee++){let Mt=se[Ee].image[Q].image;D?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee+1,0,0,Mt.width,Mt.height,ve,ue,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee+1,He,Mt.width,Mt.height,0,ve,ue,Mt.data)}}else{D?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ve,ue,fe[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,He,ve,ue,fe[Q]);for(let Ee=0;Ee<se.length;Ee++){let Xe=se[Ee];D?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee+1,0,0,ve,ue,Xe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ee+1,He,ve,ue,Xe.image[Q])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),Y.__version=J.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function de(C,M,k,Z,J,Y){let ye=r.convert(k.format,k.colorSpace),le=r.convert(k.type),Se=v(k.internalFormat,ye,le,k.colorSpace),Ae=n.get(M),re=n.get(k);if(re.__renderTarget=M,!Ae.__hasExternalTextures){let fe=Math.max(1,M.width>>Y),Ie=Math.max(1,M.height>>Y);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,Y,Se,fe,Ie,M.depth,0,ye,le,null):t.texImage2D(J,Y,Se,fe,Ie,0,ye,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),oe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,J,re.__webglTexture,0,De(M)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,J,re.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(C,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let Z=M.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,Y=_(M.stencilBuffer,J),ye=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=De(M);oe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Y,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Y,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Y,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,C)}else{let Z=M.textures;for(let J=0;J<Z.length;J++){let Y=Z[J],ye=r.convert(Y.format,Y.colorSpace),le=r.convert(Y.type),Se=v(Y.internalFormat,ye,le,Y.colorSpace),Ae=De(M);k&&oe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Se,M.width,M.height):oe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Se,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Se,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);let J=Z.__webglTexture,Y=De(M);if(M.depthTexture.format===Lr)oe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(M.depthTexture.format===Kr)oe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function $e(C){let M=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=Z}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Z=C.texture.mipmaps;Z&&Z.length>0?xe(M.__webglFramebuffer[0],C):xe(M.__webglFramebuffer,C)}else if(k){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=i.createRenderbuffer(),we(M.__webglDepthbuffer[Z],C,!1);else{let J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}else{let Z=C.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),we(M.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(C,M,k){let Z=n.get(C);M!==void 0&&de(Z.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&$e(C)}function P(C){let M=C.texture,k=n.get(C),Z=n.get(M);C.addEventListener("dispose",E);let J=C.textures,Y=C.isWebGLCubeRenderTarget===!0,ye=J.length>1;if(ye||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=M.version,o.memory.textures++),Y){k.__webglFramebuffer=[];for(let le=0;le<6;le++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[le]=[];for(let Se=0;Se<M.mipmaps.length;Se++)k.__webglFramebuffer[le][Se]=i.createFramebuffer()}else k.__webglFramebuffer[le]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let le=0;le<M.mipmaps.length;le++)k.__webglFramebuffer[le]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ye)for(let le=0,Se=J.length;le<Se;le++){let Ae=n.get(J[le]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&oe(C)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let le=0;le<J.length;le++){let Se=J[le];k.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[le]);let Ae=r.convert(Se.format,Se.colorSpace),re=r.convert(Se.type),fe=v(Se.internalFormat,Ae,re,Se.colorSpace,C.isXRRenderTarget===!0),Ie=De(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,fe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,k.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),we(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),_e(i.TEXTURE_CUBE_MAP,M);for(let le=0;le<6;le++)if(M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)de(k.__webglFramebuffer[le][Se],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Se);else de(k.__webglFramebuffer[le],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let le=0,Se=J.length;le<Se;le++){let Ae=J[le],re=n.get(Ae),fe=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,re.__webglTexture),_e(fe,Ae),de(k.__webglFramebuffer,C,Ae,i.COLOR_ATTACHMENT0+le,fe,0),m(Ae)&&p(fe)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(le=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Z.__webglTexture),_e(le,M),M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)de(k.__webglFramebuffer[Se],C,M,i.COLOR_ATTACHMENT0,le,Se);else de(k.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,le,0);m(M)&&p(le),t.unbindTexture()}C.depthBuffer&&$e(C)}function at(C){let M=C.textures;for(let k=0,Z=M.length;k<Z;k++){let J=M[k];if(m(J)){let Y=y(C),ye=n.get(J).__webglTexture;t.bindTexture(Y,ye),p(Y),t.unbindTexture()}}}let be=[],Ue=[];function z(C){if(C.samples>0){if(oe(C)===!1){let M=C.textures,k=C.width,Z=C.height,J=i.COLOR_BUFFER_BIT,Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(C),le=M.length>1;if(le)for(let Ae=0;Ae<M.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);let Se=C.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ae=0;Ae<M.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);let re=n.get(M[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,J,i.NEAREST),c===!0&&(be.length=0,Ue.length=0,be.push(i.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(be.push(Y),Ue.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Ae=0;Ae<M.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);let re=n.get(M[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function De(C){return Math.min(s.maxSamples,C.samples)}function oe(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Re(C){let M=o.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function rt(C,M){let k=C.colorSpace,Z=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Pt&&k!==ei&&(Qe.getTransfer(k)===mt?(Z!==ln||J!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function Ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=ee,this.setTextureCube=V,this.rebindTextures=It,this.setupRenderTarget=P,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=de,this.useMultisampledRTT=oe}function sb(i,e){function t(n,s=ei){let r,o=Qe.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return i.BYTE;if(n===ph)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===Gc)return i.INT;if(n===ds)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===fs)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===_h)return i.RGB;if(n===ln)return i.RGBA;if(n===Lr)return i.DEPTH_COMPONENT;if(n===Kr)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Yc)return i.RED_INTEGER;if(n===yh)return i.RG;if(n===$c)return i.RG_INTEGER;if(n===Zc)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Jc||n===jc||n===Qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===tl||n===nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===tl)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===ul||n===hl||n===dl||n===fl||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===_l||n===yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xl)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===Ml||n===bl||n===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ob=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:rb,fragmentShader:ob,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gh,p={},y=t.getContextAttributes(),v=null,_=null,w=[],A=[],E=new We,R=null,b=new Ut;b.viewport=new lt;let S=new Ut;S.viewport=new lt;let L=[b,S],N=new Rc,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=w[K];return j===void 0&&(j=new Or,w[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=w[K];return j===void 0&&(j=new Or,w[K]=j),j.getGripSpace()},this.getHand=function(K){let j=w[K];return j===void 0&&(j=new Or,w[K]=j),j.getHandSpace()};function q(K){let j=A.indexOf(K.inputSource);if(j===-1)return;let de=w[j];de!==void 0&&(de.update(K.inputSource,K.frame,l||o),de.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ee);for(let K=0;K<w.length;K++){let j=A[K];j!==null&&(A[K]=null,w[K].disconnect(j))}U=null,O=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(v),f=null,d=null,h=null,s=null,_=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,we=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?Kr:Lr,we=y.stencil?Zr:ds);let $e={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer($e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new mi(d.textureWidth,d.textureHeight,{format:ln,type:Qn,depthTexture:new Go(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new mi(f.framebufferWidth,f.framebufferHeight,{format:ln,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(K){for(let j=0;j<K.removed.length;j++){let de=K.removed[j],we=A.indexOf(de);we>=0&&(A[we]=null,w[we].disconnect(de))}for(let j=0;j<K.added.length;j++){let de=K.added[j],we=A.indexOf(de);if(we===-1){for(let $e=0;$e<w.length;$e++)if($e>=A.length){A.push(de),we=$e;break}else if(A[$e]===null){A[$e]=de,we=$e;break}if(we===-1)break}let xe=w[we];xe&&xe.connect(de)}}let V=new I,ne=new I;function ce(K,j,de){V.setFromMatrixPosition(j.matrixWorld),ne.setFromMatrixPosition(de.matrixWorld);let we=V.distanceTo(ne),xe=j.projectionMatrix.elements,$e=de.projectionMatrix.elements,It=xe[14]/(xe[10]-1),P=xe[14]/(xe[10]+1),at=(xe[9]+1)/xe[5],be=(xe[9]-1)/xe[5],Ue=(xe[8]-1)/xe[0],z=($e[8]+1)/$e[0],De=It*Ue,oe=It*z,Re=we/(-Ue+z),rt=Re*-Ue;if(j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(rt),K.translateZ(Re),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),xe[10]===-1)K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ze=It+Re,C=P+Re,M=De-rt,k=oe+(we-rt),Z=at*P/C*Ze,J=be*P/C*Ze;K.projectionMatrix.makePerspective(M,k,Z,J,Ze,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ge(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let j=K.near,de=K.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(de=m.depthFar)),N.near=S.near=b.near=j,N.far=S.far=b.far=de,(U!==N.near||O!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,O=N.far),N.layers.mask=K.layers.mask|6,b.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;let we=K.parent,xe=N.cameras;ge(N,we);for(let $e=0;$e<xe.length;$e++)ge(xe[$e],we);xe.length===2?ce(N,b,S):N.projectionMatrix.copy(b.projectionMatrix),_e(K,N,we)};function _e(K,j,de){de===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(de.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ds*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return p[K]};let Be=null;function Ge(K,j){if(u=j.getViewerPose(l||o),g=j,u!==null){let de=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let we=!1;de.length!==N.cameras.length&&(N.cameras.length=0,we=!0);for(let P=0;P<de.length;P++){let at=de[P],be=null;if(f!==null)be=f.getViewport(at);else{let z=h.getViewSubImage(d,at);be=z.viewport,P===0&&(e.setRenderTargetTextures(_,z.colorTexture,z.depthStencilTexture),e.setRenderTarget(_))}let Ue=L[P];Ue===void 0&&(Ue=new Ut,Ue.layers.enable(P),Ue.viewport=new lt,L[P]=Ue),Ue.matrix.fromArray(at.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(at.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(be.x,be.y,be.width,be.height),P===0&&(N.matrix.copy(Ue.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),we===!0&&N.cameras.push(Ue)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let P=h.getDepthInformation(de[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let P=0;P<de.length;P++){let at=de[P].camera;if(at){let be=p[at];be||(be=new Wo,p[at]=be);let Ue=h.getCameraImage(at);be.sourceTexture=Ue}}}}for(let de=0;de<w.length;de++){let we=A[de],xe=w[de];we!==null&&xe!==void 0&&xe.update(we,j,l||o)}Be&&Be(K,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Ve=new Nm;Ve.setAnimationLoop(Ge),this.setAnimationLoop=function(K){Be=K},this.dispose=function(){}}},Zs=new Zn,ab=new ze;function cb(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ah(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$t&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$t&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,Zs.copy(_),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),m.envMapRotation.value.setFromMatrix4(ab.makeRotationFromEuler(Zs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lb(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=s[y.id];_===void 0&&(g(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(y,w);let A=e.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function u(y){let v=h();y.__bindingPointIndex=v;let _=i.createBuffer(),w=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=s[y.id],_=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,E=_.length;A<E;A++){let R=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,S=R.length;b<S;b++){let L=R[b];if(f(L,A,b,w)===!0){let N=L.__offset,U=Array.isArray(L.value)?L.value:[L.value],O=0;for(let q=0;q<U.length;q++){let W=U[q],ee=x(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,N+O,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,O),O+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,v,_,w){let A=y.value,E=v+"_"+_;if(w[E]===void 0)return typeof A=="number"||typeof A=="boolean"?w[E]=A:w[E]=A.clone(),!0;{let R=w[E];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return w[E]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(y){let v=y.uniforms,_=0,w=16;for(let E=0,R=v.length;E<R;E++){let b=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,L=b.length;S<L;S++){let N=b[S],U=Array.isArray(N.value)?N.value:[N.value];for(let O=0,q=U.length;O<q;O++){let W=U[O],ee=x(W),V=_%w,ne=V%ee.boundary,ce=V+ne;_+=ne,ce!==0&&w-ce<ee.storage&&(_+=w-ce),N.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=ee.storage}}}let A=_%w;return A>0&&(_+=w-A),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Cl=class{constructor(e={}){let{canvas:t=om(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=vt;let A=0,E=0,R=null,b=-1,S=null,L=new lt,N=new lt,U=null,O=new Pe(0),q=0,W=t.width,ee=t.height,V=1,ne=null,ce=null,ge=new lt(0,0,W,ee),_e=new lt(0,0,W,ee),Be=!1,Ge=new Vr,Ve=!1,K=!1,j=new ze,de=new I,we=new lt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function It(){return R===null?V:1}let P=n;function at(T,F){return t.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",se,!1),P===null){let F="webgl2";if(P=at(F,T),P===null)throw at(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let be,Ue,z,De,oe,Re,rt,Ze,C,M,k,Z,J,Y,ye,le,Se,Ae,re,fe,Ie,ve,ue,He;function D(){be=new Ev(P),be.init(),ve=new sb(P,be),Ue=new vv(P,be,e,ve),z=new nb(P,be),Ue.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),De=new Iv(P),oe=new GM,Re=new ib(P,be,z,oe,Ue,ve,De),rt=new bv(_),Ze=new Av(_),C=new Fx(P),ue=new _v(P,C),M=new Cv(P,C,De,ue),k=new Lv(P,M,C,De),re=new Pv(P,Ue,Re),le=new Mv(oe),Z=new HM(_,rt,Ze,be,Ue,ue,le),J=new cb(_,oe),Y=new XM,ye=new JM(be),Ae=new xv(_,rt,Ze,z,k,f,c),Se=new eb(_,k,Ue),He=new lb(P,De,Ue,z),fe=new yv(P,be,De),Ie=new Rv(P,be,De),De.programs=Z.programs,_.capabilities=Ue,_.extensions=be,_.properties=oe,_.renderLists=Y,_.shadowMap=Se,_.state=z,_.info=De}D();let H=new Wh(_,P);this.xr=H,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=be.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=be.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(W,ee,!1))},this.getSize=function(T){return T.set(W,ee)},this.setSize=function(T,F,G=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,ee=F,t.width=Math.floor(T*V),t.height=Math.floor(F*V),G===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(W*V,ee*V).floor()},this.setDrawingBufferSize=function(T,F,G){W=T,ee=F,V=G,t.width=Math.floor(T*G),t.height=Math.floor(F*G),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(ge)},this.setViewport=function(T,F,G,X){T.isVector4?ge.set(T.x,T.y,T.z,T.w):ge.set(T,F,G,X),z.viewport(L.copy(ge).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(_e)},this.setScissor=function(T,F,G,X){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,F,G,X),z.scissor(N.copy(_e).multiplyScalar(V).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(T){z.setScissorTest(Be=T)},this.setOpaqueSort=function(T){ne=T},this.setTransparentSort=function(T){ce=T},this.getClearColor=function(T){return T.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,G=!0){let X=0;if(T){let B=!1;if(R!==null){let ae=R.texture.format;B=ae===Zc||ae===$c||ae===Yc}if(B){let ae=R.texture.type,me=ae===Qn||ae===ds||ae===$r||ae===Zr||ae===Wc||ae===Xc,Te=Ae.getClearColor(),Me=Ae.getClearAlpha(),Fe=Te.r,ke=Te.g,Le=Te.b;me?(g[0]=Fe,g[1]=ke,g[2]=Le,g[3]=Me,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Fe,x[1]=ke,x[2]=Le,x[3]=Me,P.clearBufferiv(P.COLOR,0,x))}else X|=P.COLOR_BUFFER_BIT}F&&(X|=P.DEPTH_BUFFER_BIT),G&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",se,!1),Ae.dispose(),Y.dispose(),ye.dispose(),oe.dispose(),rt.dispose(),Ze.dispose(),k.dispose(),ue.dispose(),He.dispose(),Z.dispose(),H.dispose(),H.removeEventListener("sessionstart",ci),H.removeEventListener("sessionend",Ef),Ms.stop()};function te(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=De.autoReset,F=Se.enabled,G=Se.autoUpdate,X=Se.needsUpdate,B=Se.type;D(),De.autoReset=T,Se.enabled=F,Se.autoUpdate=G,Se.needsUpdate=X,Se.type=B}function se(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Q(T){let F=T.target;F.removeEventListener("dispose",Q),Ee(F)}function Ee(T){Xe(T),oe.remove(T)}function Xe(T){let F=oe.get(T).programs;F!==void 0&&(F.forEach(function(G){Z.releaseProgram(G)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,G,X,B,ae){F===null&&(F=xe);let me=B.isMesh&&B.matrixWorld.determinant()<0,Te=A0(T,F,G,X,B);z.setMaterial(X,me);let Me=G.index,Fe=1;if(X.wireframe===!0){if(Me=M.getWireframeAttribute(G),Me===void 0)return;Fe=2}let ke=G.drawRange,Le=G.attributes.position,it=ke.start*Fe,gt=(ke.start+ke.count)*Fe;ae!==null&&(it=Math.max(it,ae.start*Fe),gt=Math.min(gt,(ae.start+ae.count)*Fe)),Me!==null?(it=Math.max(it,0),gt=Math.min(gt,Me.count)):Le!=null&&(it=Math.max(it,0),gt=Math.min(gt,Le.count));let Rt=gt-it;if(Rt<0||Rt===1/0)return;ue.setup(B,X,Te,G,Me);let bt,yt=fe;if(Me!==null&&(bt=C.get(Me),yt=Ie,yt.setIndex(bt)),B.isMesh)X.wireframe===!0?(z.setLineWidth(X.wireframeLinewidth*It()),yt.setMode(P.LINES)):yt.setMode(P.TRIANGLES);else if(B.isLine){let Ne=X.linewidth;Ne===void 0&&(Ne=1),z.setLineWidth(Ne*It()),B.isLineSegments?yt.setMode(P.LINES):B.isLineLoop?yt.setMode(P.LINE_LOOP):yt.setMode(P.LINE_STRIP)}else B.isPoints?yt.setMode(P.POINTS):B.isSprite&&yt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))yt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ne=B._multiDrawStarts,At=B._multiDrawCounts,ct=B._multiDrawCount,xn=Me?C.get(Me).bytesPerElement:1,mr=oe.get(X).currentProgram.getUniforms();for(let _n=0;_n<ct;_n++)mr.setValue(P,"_gl_DrawID",_n),yt.render(Ne[_n]/xn,At[_n])}else if(B.isInstancedMesh)yt.renderInstances(it,Rt,B.count);else if(G.isInstancedBufferGeometry){let Ne=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,At=Math.min(G.instanceCount,Ne);yt.renderInstances(it,Rt,At)}else yt.render(it,Rt)};function Mt(T,F,G){T.transparent===!0&&T.side===Ft&&T.forceSinglePass===!1?(T.side=$t,T.needsUpdate=!0,Oa(T,F,G),T.side=$n,T.needsUpdate=!0,Oa(T,F,G),T.side=Ft):Oa(T,F,G)}this.compile=function(T,F,G=null){G===null&&(G=T),p=ye.get(G),p.init(F),v.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==G&&T.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ae=B.material;if(ae)if(Array.isArray(ae))for(let me=0;me<ae.length;me++){let Te=ae[me];Mt(Te,G,B),X.add(Te)}else Mt(ae,G,B),X.add(ae)}),p=v.pop(),X},this.compileAsync=function(T,F,G=null){let X=this.compile(T,F,G);return new Promise(B=>{function ae(){if(X.forEach(function(me){oe.get(me).currentProgram.isReady()&&X.delete(me)}),X.size===0){B(T);return}setTimeout(ae,10)}be.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let dt=null;function Ri(T){dt&&dt(T)}function ci(){Ms.stop()}function Ef(){Ms.start()}let Ms=new Nm;Ms.setAnimationLoop(Ri),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(T){dt=T,H.setAnimationLoop(T),T===null?Ms.stop():Ms.start()},H.addEventListener("sessionstart",ci),H.addEventListener("sessionend",Ef),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(F),F=H.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,R),p=ye.get(T,v.length),p.init(F),v.push(p),j.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Ge.setFromProjectionMatrix(j,qn,F.reversedDepth),K=this.localClippingEnabled,Ve=le.init(this.clippingPlanes,K),m=Y.get(T,y.length),m.init(),y.push(m),H.enabled===!0&&H.isPresenting===!0){let ae=_.xr.getDepthSensingMesh();ae!==null&&vu(ae,F,-1/0,_.sortObjects)}vu(T,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ne,ce),$e=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,$e&&Ae.addToRenderList(m,T),this.info.render.frame++,Ve===!0&&le.beginShadows();let G=p.state.shadowsArray;Se.render(G,T,F),Ve===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let ae=F.cameras;if(B.length>0)for(let me=0,Te=ae.length;me<Te;me++){let Me=ae[me];Rf(X,B,T,Me)}$e&&Ae.render(T);for(let me=0,Te=ae.length;me<Te;me++){let Me=ae[me];Cf(m,T,Me,Me.viewport)}}else B.length>0&&Rf(X,B,T,F),$e&&Ae.render(T),Cf(m,T,F);R!==null&&E===0&&(Re.updateMultisampleRenderTarget(R),Re.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(_,T,F),ue.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],Ve===!0&&le.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function vu(T,F,G,X){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ge.intersectsSprite(T)){X&&we.setFromMatrixPosition(T.matrixWorld).applyMatrix4(j);let me=k.update(T),Te=T.material;Te.visible&&m.push(T,me,Te,G,we.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ge.intersectsObject(T))){let me=k.update(T),Te=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),we.copy(T.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),we.copy(me.boundingSphere.center)),we.applyMatrix4(T.matrixWorld).applyMatrix4(j)),Array.isArray(Te)){let Me=me.groups;for(let Fe=0,ke=Me.length;Fe<ke;Fe++){let Le=Me[Fe],it=Te[Le.materialIndex];it&&it.visible&&m.push(T,me,it,G,we.z,Le)}}else Te.visible&&m.push(T,me,Te,G,we.z,null)}}let ae=T.children;for(let me=0,Te=ae.length;me<Te;me++)vu(ae[me],F,G,X)}function Cf(T,F,G,X){let B=T.opaque,ae=T.transmissive,me=T.transparent;p.setupLightsView(G),Ve===!0&&le.setGlobalState(_.clippingPlanes,G),X&&z.viewport(L.copy(X)),B.length>0&&Fa(B,F,G),ae.length>0&&Fa(ae,F,G),me.length>0&&Fa(me,F,G),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Rf(T,F,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new mi(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?fs:Qn,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let ae=p.state.transmissionRenderTarget[X.id],me=X.viewport||L;ae.setSize(me.z*_.transmissionResolutionScale,me.w*_.transmissionResolutionScale);let Te=_.getRenderTarget(),Me=_.getActiveCubeFace(),Fe=_.getActiveMipmapLevel();_.setRenderTarget(ae),_.getClearColor(O),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),$e&&Ae.render(G);let ke=_.toneMapping;_.toneMapping=Xi;let Le=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Ve===!0&&le.setGlobalState(_.clippingPlanes,X),Fa(T,G,X),Re.updateMultisampleRenderTarget(ae),Re.updateRenderTargetMipmap(ae),be.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let gt=0,Rt=F.length;gt<Rt;gt++){let bt=F[gt],yt=bt.object,Ne=bt.geometry,At=bt.material,ct=bt.group;if(At.side===Ft&&yt.layers.test(X.layers)){let xn=At.side;At.side=$t,At.needsUpdate=!0,If(yt,G,X,Ne,At,ct),At.side=xn,At.needsUpdate=!0,it=!0}}it===!0&&(Re.updateMultisampleRenderTarget(ae),Re.updateRenderTargetMipmap(ae))}_.setRenderTarget(Te,Me,Fe),_.setClearColor(O,q),Le!==void 0&&(X.viewport=Le),_.toneMapping=ke}function Fa(T,F,G){let X=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ae=T.length;B<ae;B++){let me=T[B],Te=me.object,Me=me.geometry,Fe=me.group,ke=me.material;ke.allowOverride===!0&&X!==null&&(ke=X),Te.layers.test(G.layers)&&If(Te,F,G,Me,ke,Fe)}}function If(T,F,G,X,B,ae){T.onBeforeRender(_,F,G,X,B,ae),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(_,F,G,X,T,ae),B.transparent===!0&&B.side===Ft&&B.forceSinglePass===!1?(B.side=$t,B.needsUpdate=!0,_.renderBufferDirect(G,F,X,B,T,ae),B.side=$n,B.needsUpdate=!0,_.renderBufferDirect(G,F,X,B,T,ae),B.side=Ft):_.renderBufferDirect(G,F,X,B,T,ae),T.onAfterRender(_,F,G,X,B,ae)}function Oa(T,F,G){F.isScene!==!0&&(F=xe);let X=oe.get(T),B=p.state.lights,ae=p.state.shadowsArray,me=B.state.version,Te=Z.getParameters(T,B.state,ae,F,G),Me=Z.getProgramCacheKey(Te),Fe=X.programs;X.environment=T.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(T.isMeshStandardMaterial?Ze:rt).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",Q),Fe=new Map,X.programs=Fe);let ke=Fe.get(Me);if(ke!==void 0){if(X.currentProgram===ke&&X.lightsStateVersion===me)return Lf(T,Te),ke}else Te.uniforms=Z.getUniforms(T),T.onBeforeCompile(Te,_),ke=Z.acquireProgram(Te,Me),Fe.set(Me,ke),X.uniforms=Te.uniforms;let Le=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=le.uniform),Lf(T,Te),X.needsLights=C0(T),X.lightsStateVersion=me,X.needsLights&&(Le.ambientLightColor.value=B.state.ambient,Le.lightProbe.value=B.state.probe,Le.directionalLights.value=B.state.directional,Le.directionalLightShadows.value=B.state.directionalShadow,Le.spotLights.value=B.state.spot,Le.spotLightShadows.value=B.state.spotShadow,Le.rectAreaLights.value=B.state.rectArea,Le.ltc_1.value=B.state.rectAreaLTC1,Le.ltc_2.value=B.state.rectAreaLTC2,Le.pointLights.value=B.state.point,Le.pointLightShadows.value=B.state.pointShadow,Le.hemisphereLights.value=B.state.hemi,Le.directionalShadowMap.value=B.state.directionalShadowMap,Le.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Le.spotShadowMap.value=B.state.spotShadowMap,Le.spotLightMatrix.value=B.state.spotLightMatrix,Le.spotLightMap.value=B.state.spotLightMap,Le.pointShadowMap.value=B.state.pointShadowMap,Le.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=ke,X.uniformsList=null,ke}function Pf(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=eo.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Lf(T,F){let G=oe.get(T);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function A0(T,F,G,X,B){F.isScene!==!0&&(F=xe),Re.resetTextureUnits();let ae=F.fog,me=X.isMeshStandardMaterial?F.environment:null,Te=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Pt,Me=(X.isMeshStandardMaterial?Ze:rt).get(X.envMap||me),Fe=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ke=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Le=!!G.morphAttributes.position,it=!!G.morphAttributes.normal,gt=!!G.morphAttributes.color,Rt=Xi;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Rt=_.toneMapping);let bt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yt=bt!==void 0?bt.length:0,Ne=oe.get(X),At=p.state.lights;if(Ve===!0&&(K===!0||T!==S)){let on=T===S&&X.id===b;le.setState(X,T,on)}let ct=!1;X.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==At.state.version||Ne.outputColorSpace!==Te||B.isBatchedMesh&&Ne.batching===!1||!B.isBatchedMesh&&Ne.batching===!0||B.isBatchedMesh&&Ne.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ne.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ne.instancing===!1||!B.isInstancedMesh&&Ne.instancing===!0||B.isSkinnedMesh&&Ne.skinning===!1||!B.isSkinnedMesh&&Ne.skinning===!0||B.isInstancedMesh&&Ne.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ne.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ne.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ne.instancingMorph===!1&&B.morphTexture!==null||Ne.envMap!==Me||X.fog===!0&&Ne.fog!==ae||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==le.numPlanes||Ne.numIntersection!==le.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==ke||Ne.morphTargets!==Le||Ne.morphNormals!==it||Ne.morphColors!==gt||Ne.toneMapping!==Rt||Ne.morphTargetsCount!==yt)&&(ct=!0):(ct=!0,Ne.__version=X.version);let xn=Ne.currentProgram;ct===!0&&(xn=Oa(X,F,B));let mr=!1,_n=!1,_o=!1,Et=xn.getUniforms(),En=Ne.uniforms;if(z.useProgram(xn.program)&&(mr=!0,_n=!0,_o=!0),X.id!==b&&(b=X.id,_n=!0),mr||S!==T){z.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Et.setValue(P,"projectionMatrix",T.projectionMatrix),Et.setValue(P,"viewMatrix",T.matrixWorldInverse);let un=Et.map.cameraPosition;un!==void 0&&un.setValue(P,de.setFromMatrixPosition(T.matrixWorld)),Ue.logarithmicDepthBuffer&&Et.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Et.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,_n=!0,_o=!0)}if(B.isSkinnedMesh){Et.setOptional(P,B,"bindMatrix"),Et.setOptional(P,B,"bindMatrixInverse");let on=B.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Et.setValue(P,"boneTexture",on.boneTexture,Re))}B.isBatchedMesh&&(Et.setOptional(P,B,"batchingTexture"),Et.setValue(P,"batchingTexture",B._matricesTexture,Re),Et.setOptional(P,B,"batchingIdTexture"),Et.setValue(P,"batchingIdTexture",B._indirectTexture,Re),Et.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&Et.setValue(P,"batchingColorTexture",B._colorsTexture,Re));let Cn=G.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&re.update(B,G,xn),(_n||Ne.receiveShadow!==B.receiveShadow)&&(Ne.receiveShadow=B.receiveShadow,Et.setValue(P,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(En.envMap.value=Me,En.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(En.envMapIntensity.value=F.environmentIntensity),_n&&(Et.setValue(P,"toneMappingExposure",_.toneMappingExposure),Ne.needsLights&&E0(En,_o),ae&&X.fog===!0&&J.refreshFogUniforms(En,ae),J.refreshMaterialUniforms(En,X,V,ee,p.state.transmissionRenderTarget[T.id]),eo.upload(P,Pf(Ne),En,Re)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(eo.upload(P,Pf(Ne),En,Re),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Et.setValue(P,"center",B.center),Et.setValue(P,"modelViewMatrix",B.modelViewMatrix),Et.setValue(P,"normalMatrix",B.normalMatrix),Et.setValue(P,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let on=X.uniformsGroups;for(let un=0,Mu=on.length;un<Mu;un++){let bs=on[un];He.update(bs,xn),He.bind(bs,xn)}}return xn}function E0(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function C0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,F,G){let X=oe.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),oe.get(T.texture).__webglTexture=F,oe.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let G=oe.get(T);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};let R0=P.createFramebuffer();this.setRenderTarget=function(T,F=0,G=0){R=T,A=F,E=G;let X=!0,B=null,ae=!1,me=!1;if(T){let Me=oe.get(T);if(Me.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Me.__webglFramebuffer===void 0)Re.setupRenderTarget(T);else if(Me.__hasExternalTextures)Re.rebindTextures(T,oe.get(T.texture).__webglTexture,oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Le=T.depthTexture;if(Me.__boundDepthTexture!==Le){if(Le!==null&&oe.has(Le)&&(T.width!==Le.image.width||T.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(T)}}let Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(me=!0);let ke=oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[F])?B=ke[F][G]:B=ke[F],ae=!0):T.samples>0&&Re.useMultisampledRTT(T)===!1?B=oe.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?B=ke[G]:B=ke,L.copy(T.viewport),N.copy(T.scissor),U=T.scissorTest}else L.copy(ge).multiplyScalar(V).floor(),N.copy(_e).multiplyScalar(V).floor(),U=Be;if(G!==0&&(B=R0),z.bindFramebuffer(P.FRAMEBUFFER,B)&&X&&z.drawBuffers(T,B),z.viewport(L),z.scissor(N),z.setScissorTest(U),ae){let Me=oe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Me.__webglTexture,G)}else if(me){let Me=F;for(let Fe=0;Fe<T.textures.length;Fe++){let ke=oe.get(T.textures[Fe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Fe,ke.__webglTexture,G,Me)}}else if(T!==null&&G!==0){let Me=oe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Me.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(T,F,G,X,B,ae,me,Te=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me){z.bindFramebuffer(P.FRAMEBUFFER,Me);try{let Fe=T.textures[Te],ke=Fe.format,Le=Fe.type;if(!Ue.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-X&&G>=0&&G<=T.height-B&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),P.readPixels(F,G,X,B,ve.convert(ke),ve.convert(Le),ae))}finally{let Fe=R!==null?oe.get(R).__webglFramebuffer:null;z.bindFramebuffer(P.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,F,G,X,B,ae,me,Te=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(Me=Me[me]),Me)if(F>=0&&F<=T.width-X&&G>=0&&G<=T.height-B){z.bindFramebuffer(P.FRAMEBUFFER,Me);let Fe=T.textures[Te],ke=Fe.format,Le=Fe.type;if(!Ue.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,it),P.bufferData(P.PIXEL_PACK_BUFFER,ae.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),P.readPixels(F,G,X,B,ve.convert(ke),ve.convert(Le),0);let gt=R!==null?oe.get(R).__webglFramebuffer:null;z.bindFramebuffer(P.FRAMEBUFFER,gt);let Rt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await am(P,Rt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,it),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ae),P.deleteBuffer(it),P.deleteSync(Rt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,G=0){let X=Math.pow(2,-G),B=Math.floor(T.image.width*X),ae=Math.floor(T.image.height*X),me=F!==null?F.x:0,Te=F!==null?F.y:0;Re.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,me,Te,B,ae),z.unbindTexture()};let I0=P.createFramebuffer(),P0=P.createFramebuffer();this.copyTextureToTexture=function(T,F,G=null,X=null,B=0,ae=null){ae===null&&(B!==0?(Ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=B,B=0):ae=0);let me,Te,Me,Fe,ke,Le,it,gt,Rt,bt=T.isCompressedTexture?T.mipmaps[ae]:T.image;if(G!==null)me=G.max.x-G.min.x,Te=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,Fe=G.min.x,ke=G.min.y,Le=G.isBox3?G.min.z:0;else{let Cn=Math.pow(2,-B);me=Math.floor(bt.width*Cn),Te=Math.floor(bt.height*Cn),T.isDataArrayTexture?Me=bt.depth:T.isData3DTexture?Me=Math.floor(bt.depth*Cn):Me=1,Fe=0,ke=0,Le=0}X!==null?(it=X.x,gt=X.y,Rt=X.z):(it=0,gt=0,Rt=0);let yt=ve.convert(F.format),Ne=ve.convert(F.type),At;F.isData3DTexture?(Re.setTexture3D(F,0),At=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Re.setTexture2DArray(F,0),At=P.TEXTURE_2D_ARRAY):(Re.setTexture2D(F,0),At=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let ct=P.getParameter(P.UNPACK_ROW_LENGTH),xn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),mr=P.getParameter(P.UNPACK_SKIP_PIXELS),_n=P.getParameter(P.UNPACK_SKIP_ROWS),_o=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,bt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,bt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Fe),P.pixelStorei(P.UNPACK_SKIP_ROWS,ke),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Le);let Et=T.isDataArrayTexture||T.isData3DTexture,En=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Cn=oe.get(T),on=oe.get(F),un=oe.get(Cn.__renderTarget),Mu=oe.get(on.__renderTarget);z.bindFramebuffer(P.READ_FRAMEBUFFER,un.__webglFramebuffer),z.bindFramebuffer(P.DRAW_FRAMEBUFFER,Mu.__webglFramebuffer);for(let bs=0;bs<Me;bs++)Et&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,oe.get(T).__webglTexture,B,Le+bs),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,oe.get(F).__webglTexture,ae,Rt+bs)),P.blitFramebuffer(Fe,ke,me,Te,it,gt,me,Te,P.DEPTH_BUFFER_BIT,P.NEAREST);z.bindFramebuffer(P.READ_FRAMEBUFFER,null),z.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||oe.has(T)){let Cn=oe.get(T),on=oe.get(F);z.bindFramebuffer(P.READ_FRAMEBUFFER,I0),z.bindFramebuffer(P.DRAW_FRAMEBUFFER,P0);for(let un=0;un<Me;un++)Et?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Cn.__webglTexture,B,Le+un):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Cn.__webglTexture,B),En?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,on.__webglTexture,ae,Rt+un):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,on.__webglTexture,ae),B!==0?P.blitFramebuffer(Fe,ke,me,Te,it,gt,me,Te,P.COLOR_BUFFER_BIT,P.NEAREST):En?P.copyTexSubImage3D(At,ae,it,gt,Rt+un,Fe,ke,me,Te):P.copyTexSubImage2D(At,ae,it,gt,Fe,ke,me,Te);z.bindFramebuffer(P.READ_FRAMEBUFFER,null),z.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else En?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(At,ae,it,gt,Rt,me,Te,Me,yt,Ne,bt.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(At,ae,it,gt,Rt,me,Te,Me,yt,bt.data):P.texSubImage3D(At,ae,it,gt,Rt,me,Te,Me,yt,Ne,bt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ae,it,gt,me,Te,yt,Ne,bt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ae,it,gt,bt.width,bt.height,yt,bt.data):P.texSubImage2D(P.TEXTURE_2D,ae,it,gt,me,Te,yt,Ne,bt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ct),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,mr),P.pixelStorei(P.UNPACK_SKIP_ROWS,_n),P.pixelStorei(P.UNPACK_SKIP_IMAGES,_o),ae===0&&F.generateMipmaps&&P.generateMipmap(At),z.unbindTexture()},this.initRenderTarget=function(T){oe.get(T).__webglFramebuffer===void 0&&Re.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Re.setTextureCube(T,0):T.isData3DTexture?Re.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Re.setTexture2DArray(T,0):Re.setTexture2D(T,0),z.unbindTexture()},this.resetState=function(){A=0,E=0,R=null,z.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Yh=new WeakMap,Il=class extends In{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new Hi(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,vt,n).catch(n)}decodeDracoFile(e,t,n,s,r=Pt,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Yh.has(e)){let c=Yh.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(c=>(s=c,new Promise((l,u)=>{s._callbacks[r]={resolve:l,reject:u},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return a.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),Yh.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new ht;e.index&&t.setIndex(new st(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let s=e.attributes[n],r=s.name,o=s.array,a=s.itemSize,c=new st(o,a);r==="color"&&(this._assignVertexColorSpace(c,s.vertexColorSpace),c.normalized=!(o instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==vt)return;let n=new Pe;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),Qe.colorSpaceToWorking(n,vt),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Hi(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{let s=n[0];e||(this.decoderConfig.wasmBinary=n[1]);let r=ub.toString(),o=["/* draco decoder */",s,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let o=r.data;switch(o.type){case"decode":s._callbacks[o.id].resolve(o);break;case"error":s._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function ub(){let i,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":i=a.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(i)});break;case"decode":let c=a.buffer,l=a.taskConfig;e.then(u=>{let h=u.draco,d=new h.Decoder;try{let f=t(h,d,new Int8Array(c),l),g=f.attributes.map(x=>x.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{h.destroy(d)}});break}};function t(o,a,c,l){let u=l.attributeIDs,h=l.attributeTypes,d,f,g=a.GetEncodedGeometryType(c);if(g===o.TRIANGULAR_MESH)d=new o.Mesh,f=a.DecodeArrayToMesh(c,c.byteLength,d);else if(g===o.POINT_CLOUD)d=new o.PointCloud,f=a.DecodeArrayToPointCloud(c,c.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let x={index:null,attributes:[]};for(let m in u){let p=self[h[m]],y,v;if(l.useUniqueIDs)v=u[m],y=a.GetAttributeByUniqueId(d,v);else{if(v=a.GetAttributeId(d,o[u[m]]),v===-1)continue;y=a.GetAttribute(d,v)}let _=s(o,a,d,m,p,y);m==="color"&&(_.vertexColorSpace=l.vertexColorSpace),x.attributes.push(_)}return g===o.TRIANGULAR_MESH&&(x.index=n(o,a,d)),o.destroy(d),x}function n(o,a,c){let u=c.num_faces()*3,h=u*4,d=o._malloc(h);a.GetTrianglesUInt32Array(c,h,d);let f=new Uint32Array(o.HEAPF32.buffer,d,u).slice();return o._free(d),{array:f,itemSize:1}}function s(o,a,c,l,u,h){let d=h.num_components(),g=c.num_points()*d,x=g*u.BYTES_PER_ELEMENT,m=r(o,u),p=o._malloc(x);a.GetAttributeDataArrayForAllPoints(c,h,m,x,p);let y=new u(o.HEAPF32.buffer,p,g).slice();return o._free(p),{name:l,array:y,itemSize:d}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}function $h(i,e){if(e===vh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Jr||e===oa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Jr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Pl=class extends In{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Gi.extractUrlBase(e);o=Gi.resolveURL(l,this.path)}else o=Gi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Hi(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Wm){try{o[nt.KHR_BINARY_GLTF]=new gd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Sd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case nt.KHR_MATERIALS_UNLIT:o[h]=new Qh;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[h]=new xd(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[h]=new _d;break;case nt.KHR_MESH_QUANTIZATION:o[h]=new yd;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function hb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},jh=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Pe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Pt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Hs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new zs(u),l.distance=h;break;case"spot":l=new jo(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Qh=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return cn}extendParams(e,t,n){let s=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Pt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(s)}},ed=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},td=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new We(a,a)}return Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},id=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},sd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Pt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,vt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},od=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(a[0],a[1],a[2],Pt),Promise.all(r)}},ad=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},cd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(a[0],a[1],a[2],Pt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,vt)),Promise.all(r)}},ld=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},ud=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},hd=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},dd=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},fd=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},pd=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},md=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Ln.TRIANGLES&&l.mode!==Ln.TRIANGLE_STRIP&&l.mode!==Ln.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let x=new ze,m=new I,p=new ot,y=new I(1,1,1),v=new Mn(g.geometry,g.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,x.compose(m,p,y));for(let _ in c)if(_==="_COLOR_0"){let w=c[_];v.instanceColor=new us(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);ft.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Wm="glTF",ca=12,zm={JSON:1313821514,BIN:5130562},gd=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ca,r=new DataView(e,ca),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===zm.JSON){let l=new Uint8Array(e,ca+o,a);this.content=n.decode(l)}else if(c===zm.BIN){let l=ca+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},xd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Md[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Md[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=io[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}h(f)},a,l,Pt,d)})})}},_d=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},yd=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},Ll=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,x=g-l,m=-2*f+3*d,p=f-d,y=1-m,v=p-d+h;for(let _=0;_!==a;_++){let w=o[x+_+a],A=o[x+_+c]*u,E=o[g+_+a],R=o[g+_]*u;r[_]=y*w+v*A+m*E+p*R}return r}},db=new ot,vd=class extends Ll{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return db.fromArray(r).normalize().toArray(r),r}},Ln={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},io={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vm={9728:Yt,9729:Ht,9984:Hc,9985:Yr,9986:qs,9987:jn},Hm={33071:ui,33648:Pr,10497:fi},Zh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fb={CUBICSPLINE:void 0,LINEAR:Ls,STEP:Ps},Kh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),i.DefaultMaterial}function js(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function mb(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function gb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xb(i){let e,t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Jh(t.attributes):e=i.indices+":"+Jh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Jh(i.targets[n]);return e}function Jh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function bd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _b(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var yb=new ze,Sd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Bs(this.options.manager):this.textureLoader=new Qo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return js(r,a,s),Si(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Gi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Zh[s.type],a=io[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new st(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Zh[s.type],l=io[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(y);v||(x=new l(a,p*f,s.count*f/u),v=new Br(x,f/u),t.cache.add(y,v)),m=new kr(v,c,d%f/u,g)}else a===null?x=new l(s.count*c):x=new l(a,d,s.count*c),m=new st(x,c,g);if(s.sparse!==void 0){let p=Zh.SCALAR,y=io[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new y(o[1],v,s.sparse.count*p),A=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new st(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,R=w.length;E<R;E++){let b=w[E];if(m.setX(b,A[E*c]),c>=2&&m.setY(b,A[E*c+1]),c>=3&&m.setZ(b,A[E*c+2]),c>=4&&m.setW(b,A[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Vm[d.magFilter]||Ht,u.minFilter=Vm[d.minFilter]||jn,u.wrapS=Hm[d.wrapS]||fi,u.wrapT=Hm[d.wrapT]||fi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Yt&&u.minFilter!==Ht,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Ot(x);m.needsUpdate=!0,d(m)}),t.load(Gi.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Si(h,o),h.userData.mimeType=o.mimeType||_b(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Gr,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Hr,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Nt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){let h=s[nt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Pe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Pt),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,vt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ft);let u=r.alphaMode||Kh.OPAQUE;if(u===Kh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Kh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==cn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new We(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==cn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==cn){let h=r.emissiveFactor;a.emissive=new Pe().setRGB(h[0],h[1],h[2],Pt)}return r.emissiveTexture!==void 0&&o!==cn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,vt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Si(h,r),t.associations.set(h,{materials:e}),r.extensions&&js(s,h,r),h})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Gm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=xb(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Gm(new ht,l,t),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?pb(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,y=l[f];if(m.mode===Ln.TRIANGLES||m.mode===Ln.TRIANGLE_STRIP||m.mode===Ln.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ko(x,y):new ut(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Ln.TRIANGLE_STRIP?p.geometry=$h(p.geometry,oa):m.mode===Ln.TRIANGLE_FAN&&(p.geometry=$h(p.geometry,Jr));else if(m.mode===Ln.LINES)p=new Vo(x,y);else if(m.mode===Ln.LINE_STRIP)p=new Ns(x,y);else if(m.mode===Ln.LINE_LOOP)p=new Ho(x,y);else if(m.mode===Ln.POINTS)p=new Jn(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&gb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Si(p,r),m.extensions&&js(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&js(s,h[0],r),h[0];let d=new Vt;r.extensions&&js(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ut(je.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Vs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new ze;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new zo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let v=0,_=d.length;v<_;v++){let w=d[v],A=f[v],E=g[v],R=x[v],b=m[v];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let S=n._createAnimationTracks(w,A,E,R,b);if(S)for(let L=0;L<S.length;L++)p.push(S[L])}let y=new yi(r,void 0,p);return Si(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,yb)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new zr:l.length>1?u=new Vt:l.length===1?u=l[0]:u=new ft,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Si(u,r),r.extensions&&js(n,u,r),r.matrix!==void 0){let h=new ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Vt;n.name&&(r.name=s.createUniqueName(n.name)),Si(r,n),n.extensions&&js(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof dn||d instanceof Ot)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];ps[r.path]===ps.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(ps[r.path]){case ps.weights:l=gi;break;case ps.rotation:l=xi;break;case ps.translation:case ps.scale:l=_i;break;default:switch(n.itemSize){case 1:l=gi;break;case 2:case 3:default:l=_i;break}break}let u=s.interpolation!==void 0?fb[s.interpolation]:Ls,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+ps[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=bd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof xi?vd:Ll;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function vb(i,e,t){let n=e.attributes,s=new en;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let u=bd(io[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=bd(io[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new hn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Gm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Md[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Qe.workingColorSpace!==Pt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),Si(i,e),vb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?mb(i,e.targets,t):i})}var ua=[["\u83DC","c\xE0i","l\xE9gume; plat","vegetable; dish",1,"\u91C7"],["\u8336","ch\xE1","th\xE9","tea",1,"\u8336"],["苹","píng","〈dans 苹果〉 (pomme)","〈in 苹果〉 (apple)",1,"\u5E73"],["\u82B1","hu\u0101","fleur","flower",2,"\u5316"],["\u836F","y\xE0o","m\xE9dicament","medicine",2,"\u7EA6"],["\u8349","c\u01CEo","herbe","grass",3,"\u65E9"],["蕉","jiāo","〈dans 香蕉〉 (banane)","〈in 香蕉〉 (banana)",3,"\u7126"],["\u8282","ji\xE9","section; f\xEAte","section; festival",3,"\u5369"],["蓝","lán","couleur bleue","blue color",3,"\u76D1"],["\u83B7","hu\xF2","obtenir","obtain",4,"\u72AD|\u72AC"],["\u82E6","k\u01D4","amer; p\xE9nible","bitter; hard",4,"\u53E4"],["\u843D","lu\xF2","tomber","fall",4,"\u6D1B"],["葡","pú","〈dans 葡萄〉 (raisin)","〈in 葡萄〉 (grapes)",4,"\u530D"],["萄","táo","〈dans 葡萄〉 (raisin)","〈in 葡萄〉 (grapes)",4,"\u530B"],["\u827A","y\xEC","art; technique","art; skill",4,"\u4E59"],["著","zhù","écrire; notable","to write; notable",4,"\u8005"],["\u8584","b\xE1o / b\xF3","mince ; faible","thin; weak",5,"\u6EA5"],["\u85CF","c\xE1ng / z\xE0ng","cacher ; Tibet","hide; Tibet",5,"\u81E7"],["\u8303","f\xE0n","mod\xE8le; exemple","model; example",5,"\u6C3E"],["\u8350","ji\xE0n","recommander","recommend",5,"\u5B58"],["\u52B3","l\xE1o","travail; peine","labor; toil",5,"\u5196/\u529B"],["\u8304","qi\xE9 / ji\u0101","aubergine ; cigare","eggplant; cigar",5,"\u52A0"],["\u8363","r\xF3ng","honneur; prosp\xE9rer","honor; thrive",5,"\u5196/\u6728"],["\u852C","sh\u016B","l\xE9gumes","vegetables",5,"\u758F"],["\u8425","y\xEDng","g\xE9rer; campement","operate; camp",5,"\u5196/\u5415"],["\u83CA","j\xFA","chrysanth\xE8me","chrysanthemum",6,"\u530A"],["\u83CC","j\u016Bn","microbe; champignon","microbe; fungus",6,"\u56F7"],["\u85AF","sh\u01D4","tubercule comestible","edible tuber",6,"\u7F72"],["\u85AA","x\u012Bn","salaire; bois de chauffe","salary; firewood",6,"\u65B0"],["\u84C4","x\xF9","accumuler; stocker","accumulate; store",6,"\u755C"],["英","yīng","anglais; éminent","English; outstanding",6,"\u592E"]],qm={\u91C7:"c\u01CEi",\u5E73:"p\xEDng",\u5316:"hu\xE0",\u7EA6:"yu\u0113",\u65E9:"z\u01CEo",\u7126:"ji\u0101o",\u5369:"ji\xE9",\u76D1:"ji\u0101n",\u53E4:"g\u01D4",\u6D1B:"lu\xF2",\u530D:"p\xFA",\u530B:"t\xE1o",\u4E59:"y\u01D0",\u8005:"zh\u011B",\u6EA5:"p\u01D4",\u81E7:"z\u0101ng",\u6C3E:"f\xE0n",\u5B58:"c\xFAn",\u52A0:"ji\u0101",\u758F:"sh\u016B",\u530A:"j\u016B",\u56F7:"q\u016Bn",\u7F72:"sh\u01D4",\u65B0:"x\u012Bn",\u755C:"ch\xF9",\u592E:"y\u0101ng"},Ul=100,Td=6,qi=i=>Number.isSafeInteger(i)&&i>=Ul&&i<Ul+ua.length,Dl=i=>ua[i-Ul],Xm=[[],...Array.from({length:6},(i,e)=>ua.flatMap((t,n)=>(t[4]<=3?1:t[4])===e+1?[n+Ul]:[]))],so=i=>Xm[i]||Xm[0],Ym=(i,e)=>so(i).slice(Td*e,Td*(e+1)),ro=i=>Math.max(1,Math.ceil(so(i).length/Td)),wd=i=>{let[e,t,n,s]=Dl(i);return[e,t,n,s]},Ad={\u8279:["cl\xE9 de l\u2019herbe","grass radical","\u9752\u8349","q\u012Bng c\u01CEo","herbe verte","green grass"],\u5316:["transformer","transform","\u53D8\u5316","bi\xE0n hu\xE0","changement","change"],\u6728:["bois","wood","\u6728\u5934","m\xF9 tou","bois","wood"],\u7530:["champ","field","\u7A3B\u7530","d\xE0o ti\xE1n","rizi\xE8re","rice field"],\u65E9:["t\xF4t","early","\u5F88\u65E9","h\u011Bn z\u01CEo","tr\xE8s t\xF4t","very early"],\u91C7:["cueillir","pick","\u91C7\u6458","c\u01CEi zh\u0101i","cueillir","to pick"],\u660E:["clair","bright","\u660E\u4EAE","m\xEDng li\xE0ng","lumineux","bright"],\u5E73:["plat","flat","\u5E73\u5730","p\xEDng d\xEC","terrain plat","flat ground"],\u7EA6:["convenir","arrange","\u7EA6\u5B9A","yu\u0113 d\xECng","convenir de","to agree on"],\u7126:["br\xFBl\xE9","burnt","\u70E7\u7126","sh\u0101o ji\u0101o","br\xFBler","to burn"],\u76D1:["surveiller","supervise","\u76D1\u7763","ji\u0101n d\u016B","superviser","to supervise"],\u53E4:["ancien","ancient","\u53E4\u4EE3","g\u01D4 d\xE0i","Antiquit\xE9","ancient times"],\u4E59:["deuxi\xE8me","second","\u4E59\u65B9","y\u01D0 f\u0101ng","partie B","party B"],\u8005:["personne qui\u2026","person who\u2026","\u8BFB\u8005","d\xFA zh\u011B","lecteur","reader"],\u5B58:["garder","keep","\u4FDD\u5B58","b\u01CEo c\xFAn","conserver","to keep"],\u52A0:["ajouter","add","\u52A0\u4E0A","ji\u0101 sh\xE0ng","ajouter","to add"],\u758F:["peu dense","sparse","\u7A00\u758F","x\u012B sh\u016B","clairsem\xE9","sparse"],\u7F72:["signer","sign","\u7F72\u540D","sh\u01D4 m\xEDng","signer de son nom","to sign one\u2019s name"],\u65B0:["nouveau","new","\u65B0\u95FB","x\u012Bn w\xE9n","nouvelles","news"],\u755C:["animal d\u2019\xE9levage","livestock","\u5BB6\u755C","ji\u0101 ch\xF9","b\xE9tail","livestock"],\u592E:["milieu","centre","\u4E2D\u592E","zh\u014Dng y\u0101ng","centre","centre"]};function Ed(i){let e=Dl(i)[5],t=qm[e]||"",n=Ad[e];return Dl(i)[0]==="\u8336"?[e,"","composant graphique","graphic component","chaLower"]:Dl(i)[0]==="\u8282"?[e,t,"〈forme de \u5369 dans \u8282〉","〈form of \u5369 in \u8282〉","jieLower"]:[e,t,n?.[0]||"composant graphique",n?.[1]||"graphic component"]}function la(i){let e={"\u0304":1,"\u0301":2,"\u030C":3,"\u0300":4},t=5,n="";for(let s of i.normalize("NFD").toLowerCase())e[s]?t=e[s]:s==="\u0308"?n=n.replace(/u$/,"v"):/[a-z]/.test(s)&&(n+=s);return n?n+t:""}var $m=[...new Set(ua.flatMap(i=>i[1].split(" / ").map(la)).concat(Object.values(qm).map(la)))].sort(),Zm=[...new Set(ua.flatMap(i=>[...i[0],...i[5],...i[2],...i[3]]).filter(i=>/\p{Script=Han}/u.test(i)))].join(""),oo=[1,4,5,6],Yi=[["\u840C\u82BD","m\xE9ng y\xE1","Jeunes pousses","First Shoots"],["\u5C55\u53F6","zh\u01CEn y\xE8","Premi\xE8res feuilles","New Leaves"],["\u6500\u85E4","p\u0101n t\xE9ng","Vers la lumi\xE8re","Climbing Vines"],["\u5F00\u82B1","k\u0101i hu\u0101","En fleurs","In Bloom"],["\u7ED3\u4E32","ji\xE9 chu\xE0n","Grappes d\u2019or","Golden Bunches"],["\u667E\u679C","li\xE0ng gu\u01D2","Fruits au soleil","Sun-dried Fruit"]],Km={\u82F9:[["\u82F9\u679C","p\xEDng gu\u01D2"]],\u8549:[["\u9999\u8549","xi\u0101ng ji\u0101o"]],\u8461:[["\u8461\u8404","p\xFA t\xE1o"]],\u8404:[["\u8461\u8404","p\xFA t\xE1o"]],\u8457:[["\u8457\u540D","zh\xF9 m\xEDng"]],\u8584:[["\u8584\u7247","b\xE1o pi\xE0n"],["\u8584\u5F31","b\xF3 ru\xF2"]],\u85CF:[["\u8EB2\u85CF","du\u01D2 c\xE1ng"],["\u897F\u85CF","x\u012B z\xE0ng"]],\u8304:[["\u8304\u5B50","qi\xE9 zi"],["\u96EA\u8304","xu\u011B ji\u0101"]],\u852C:[["\u852C\u83DC","sh\u016B c\xE0i"]],\u82F1:[["\u82F1\u8BED","y\u012Bng y\u01D4"],["\u82F1\u96C4","y\u012Bng xi\xF3ng"]]};var Rd=[[-2.39,-3.98,2.44,52.99],[-11.46,11.02,-3.11,52.99],[-4.32,12.17,-1.92,18.83],[-4.32,32.17,-1.92,38.83],[-4.32,44.17,-1.92,50.83]],Id=[[-11.5,21.82,-9.6,29.52],[-11.56,40,-10,40.51],[-5.65,40,-3.08,40.51],[-6.49,30.5,-3.08,31],[-9.67,24.4,-7.41,24.9],[-11.43,44.9,-10.57,46.96],[-11.43,49.64,-10.55,51.83]],Pd=[24.3,44],Ol=Pd.map(i=>[-2.715,i-.65,-2.385,i+.65]),Mb=[[.81,-.32,2.63],[.39,2.32,4.28]];function bb(i,e,t,n){for(let[s,r,o,a]of Ol)for(let[c,l,u]of Mb){let h=(l+u)*.5,d=(u-l)*.5,f=(s+o)*.5-i-h*t,g=(r+a)*.5-e-h*n,x=(o-s)*.5,m=(a-r)*.5,p=Math.abs(n),y=Math.abs(t);if(!(Math.abs(f)>x+c*p+d*y||Math.abs(g)>m+c*y+d*p)&&!(Math.abs(f*n-g*t)>c+x*p+m*y||Math.abs(f*t+g*n)>d+x*y+m*p))return!0}return!1}var Bl=[[-10.48,14.7,.28],[-10.57,19.5,.23],[-9.02,30.12,.25],[-10.91,45.42,.29],[-10.7,49.42,.3],[4.74,9.85,.25],[4.76,20,.24],[4.68,38.5,.28]],Sb=[],ha=[[1,1.4,1.11,8.5],[3,-4.6,1.18,35.6],[4,1.36,1.13,27.8],[5,-5.82,1.1,48.6],[6,1.22,1.32,48],[2,-8.58,1.24,33.85]],kl=[0,.82,1.43,5.25],Ld=[["\u8279","c\u01CEo","cl\xE9 de l\u2019herbe","grass radical"],["\u5316","hu\xE0","transformer","transform"],["\u6728","m\xF9","bois","wood"],["\u7530","ti\xE1n","champ cultiv\xE9","field"],["\u65E9","z\u01CEo","t\xF4t","early"],["\u91C7","c\u01CEi","cueillir","pick"],["\u660E","m\xEDng","lumineux","bright"]],Dd=[["\u82B1","hu\u0101","fleur","flower"],["\u82D7","mi\xE1o","jeune pousse","seedling"],["\u8349","c\u01CEo","herbe","grass"],["\u83DC","c\xE0i","l\xE9gume","vegetable"],["\u840C","m\xE9ng","germer","sprout"],["\u6797","l\xEDn","bosquet","grove"]],Cd=(i,e,[t,n,s,r])=>i>=t&&i<s&&e>=n&&e<r,jm=(i,e)=>Rd.some(t=>Cd(i,e,t))&&!Id.some(t=>Cd(i,e,t))&&!Ol.some(t=>Cd(i,e,t))&&!Sb.some(([t,n])=>(i-t)**2+(e-n)**2<.0324)&&!Bl.some(([t,n,s])=>(i-t)**2+(e-n)**2<s*s);function zl(i,e,t,n){let s=Math.max(1,Math.ceil(Math.hypot(t-i,n-e)/.14));for(let r=1;r<=s;r++)if(!jm(i+(t-i)*r/s,e+(n-e)*r/s))return!1;return!0}function er(i,e,t){let n=Math.sin(t),s=Math.cos(t);if(bb(i,e,n,s))return!1;for(let[r,o,a]of Bl){let c=r-i,l=o-e;if(c*c+l*l>16)continue;let u=Math.abs(c*s-l*n),h=c*n+l*s;for(let[d,f,g]of[[.81,-.37,1.1],[.53,1.1,2.1],[.31,2.1,3.75]])if(Math.max(0,u-d)**2+(h-Math.max(f,Math.min(g,h)))**2<=a*a)return!1}for(let r=0;r<=17;r++){let o=-.34+r*.24,a=o<1.1?.81:o<2.1?.53:.3;for(let c=-3;c<=3;c++){let l=c*a/3;if(!jm(i+n*o+s*l,e+s*o-n*l))return!1}}return!0}function Qm(i,e){if(i===2&&e===2)return 5;let t=i===0?e:e===0?i:-1;return[1,3,4,5,6].indexOf(t)}var da=()=>({x:0,z:2,h:0,trailSeed:Math.random()*4294967296>>>0,inventory:0,seen:0,composed:0,intro:!1,bagLesson:0,drag:!1,hsk:null,hskPicked:[],hskBuilt:[],goldLearned:[],friendshipSeen:false});function eg(i){let e=da();if(!i||typeof i!="object")return e;if([i.x,i.z,i.h].every(Number.isFinite)&&er(i.x,i.z,i.h)&&(e.x=i.x,e.z=i.z,e.h=i.h),e.trailSeed=Number.isInteger(i.trailSeed)?i.trailSeed>>>0:0,e.inventory=(i.inventory|0)&127,e.seen=(i.seen|0)&63,e.composed=(i.composed|0)&63,e.intro=!!i.intro,e.drag=!!i.drag,e.bagLesson=e.inventory&1?i.bagLesson===1?1:2:0,e.friendshipSeen=!!i.friendshipSeen,i.hsk&&Number.isInteger(i.hsk.level)&&i.hsk.level>=1&&i.hsk.level<=6){let t=i.hsk.level<=3?1:i.hsk.level;e.hsk={level:t,page:Number.isInteger(i.hsk.page)&&i.hsk.page>=0&&i.hsk.page<ro(t)?i.hsk.page:0}}return e.hskPicked=Array.isArray(i.hskPicked)?[...new Set(i.hskPicked.filter(qi))]:[],e.hskBuilt=Array.isArray(i.hskBuilt)?[...new Set(i.hskBuilt.filter(t=>e.hskPicked.includes(t)))]:[],e.goldLearned=Array.isArray(i.goldLearned)?i.goldLearned.filter(r=>r&&qi(r.id)&&[r.x,r.y,r.z,r.scale].every(Number.isFinite)):[],e}var Nl=.27,Rw=[[.81,-.37,1.1],[.53,1.1,2.1],[.31,2.1,3.75]].map(([i,e,t])=>[-i-Nl,e-Nl,i+Nl,t+Nl]);var ms=(i,e,t,n="trail")=>[null,i,t,e,n],$i=(i,e,t)=>ms(i,e,t,"vine"),Zi=(i,e,t)=>ms(i,e,t,"grass"),Qs=(i,e,t)=>ms(i,e,t,"wall"),Jm=(i,e,t)=>ms(i,e,t,"jar"),Tb={1:[$i(1.43,6.51,2.25),Zi(2.3,14.53,.29),Qs(-2.31,23.1,1.66),Jm(-11.11,16.3,1),$i(.62,24.01,2.42),Zi(-8.9,32.15,.36),Qs(-5.96,31.43,.97),ms(-6.3,46.6,.59),$i(1.51,33.47,2.25)],4:[$i(-.78,7.93,2.41),Qs(-2.32,27.1,.64),Zi(2.32,21.59,.37),Qs(-10.43,40.9,1.35),$i(.3,16.45,2.43),ms(-6.09,43.21,1.11),Zi(-10.83,48.2,.31)],5:[Zi(-2.14,8.05,.3),$i(.64,9.49,2.48),Qs(-2.27,20.05,1.35),Jm(-10.92,34.4,.84),$i(.21,27.56,2.39),Zi(2.33,32.14,.28),Qs(-11.1,42.34,1.61),ms(-7.3,37.28,.73),Zi(-10.4,47.41,.45)],6:[$i(-.26,12.79,2.39),Zi(2.33,25.12,.28),Qs(-2.3,41.72,1.72),ms(-7.38,29.3,.77),$i(.76,34.42,2.36),Zi(-5.86,51.25,.42)]},Fl=new Map;function tg(i,e,t=0){let n=Tb[i];if(!n||e<0||e>=n.length)return null;if(!t)return n[e];let s=i+":"+t,r=Fl.get(s);if(!r){r=n.slice();let o=(t^Math.imul(i,2654435769))>>>0;for(let a=r.length-1;a>0;a--){o=Math.imul(o,1664525)+1013904223>>>0;let c=o%(a+1);[r[a],r[c]]=[r[c],r[a]]}if(i===1){const f=so(i).findIndex(id=>Dl(id)[0]==="花"),j=r.indexOf(n[0]);if(f>=0&&j>=0)[r[f],r[j]]=[r[j],r[f]]}Fl.size>=64&&Fl.clear(),Fl.set(s,r)}return r[e]}var fa=i=>Math.atan2(Math.sin(i),Math.cos(i));function ng(i,e){let t=(n,s)=>Math.sign(n)*Math.pow(Math.max(0,Math.abs(n)-s)/(1-s),1.35);return{steer:t(i,.12),throttle:t(-e,.15)}}function gs(i,e){if(typeof i!="string")return i;let t=i;return e==="fr"&&(t=t.replace(/[ \u00a0\u202f]+(?=[!?;:])/g,"\u202F").replace(/«[ \u00a0\u202f]*/g,"«\u202f").replace(/[ \u00a0\u202f]*»/g,"\u202f»")),t.replace(/([^\s\u00a0\u202f\u2060])([!?.,，。！？、])/gu,"$1\u2060$2")}var Dn={fr:{locked:"Et si on ramassait la cl\xE9 de l\u2019herbe ?",open:"Bien jou\xE9 ! On ouvre la bourse ?",hunt:"Y a-t-il des composants autour de nous ?",assemble:"Bien jou\xE9 ! On assemble dans la bourse ?",near:"Des composants dor\xE9s ! Un clic pour former un sinogramme.",obstacle:"Oups ! On rel\xE2che, puis on tourne ou on recule ?",stored:"Bien jou\xE9 ! Hop, dans la bourse !",approach:"Hi-han ! Un peu plus pr\xE8s, le clic fonctionnera.",rank:"Une nouvelle piste dor\xE9e nous attend !",classic:"C\u2019est parti pour le parcours classique !"},en:{locked:"Shall we collect the grass radical?",open:"Well done! Shall we open the pouch?",hunt:"Are there any components around us?",assemble:"Well done! Shall we assemble in the pouch?",near:"Golden components! A click forms a character.",obstacle:"Oops! Shall we release, then turn or reverse?",stored:"Well done! Into the pouch it goes!",approach:"Hee-haw! A click will work a little closer.",rank:"A new golden trail is waiting for us!",classic:"Off we go on the classic trail!"}},wb={near:[[Dn.fr.near,Dn.en.near],["Un composant dor\xE9, par ici ! Un clic suffit.","A golden component over here! One click is enough."],["Et si on formait un sinogramme ici ? Un clic suffit.","How about collecting this one? One click is enough."]],stored:[[Dn.fr.stored,Dn.en.stored],["Et hop, dans la bourse !","And in it goes!"],["Un de plus ! Bien ramass\xE9.","One more! Nicely done."]],obstacle:[["Hi-han, \xE7a coince ! On recule un peu ?","Hee-haw, we\u2019re stuck! Shall we back up a little?"],[Dn.fr.obstacle,Dn.en.obstacle]],approach:[[Dn.fr.approach,Dn.en.approach],["Et si on s\u2019approchait un peu avant de cliquer ?","What if we got a little closer before clicking?"]]},ig=new I,sg=je.clamp;function rg({element:i,anchors:e,blocks:t,worldGlyphs:n}){let s=0,r="",o=!1,a="",c=0,l=0,u=new Set,h=-1/0,d=new Set,f=3200,g=500,x=0,m=new Map,p=new Map;function y(_e,Be,Ge){let Ve=wb[_e];if(!Ve)return Dn[Be]?.[_e]||Dn.fr[_e];let K=_e+":"+(_e==="near"?x:Ge);if(!m.has(K)){let j=p.get(_e)||0;m.set(K,j),p.set(_e,j+1),m.size>100&&m.delete(m.keys().next().value)}return Ve[m.get(K)%Ve.length][Be==="en"?1:0]}function v(){a="",c=0,l=0,u.clear(),d.clear(),h=-1/0,x=0,m.clear(),p.clear()}let _=null,w=null,A=0,E=-1/0,R=0,b=480,S=1600,L=document.documentElement,N=document.createElement("span");N.className="donkey-copy",i.replaceChildren(N);let U="",O=0;function q(){clearTimeout(O),i.classList.remove("donkey-enter")}function W(_e){U!==_e&&(U=_e,q(),!matchMedia("(prefers-reduced-motion: reduce)").matches&&(i.offsetWidth,i.classList.add("donkey-enter"),O=setTimeout(()=>i.classList.remove("donkey-enter"),465)))}function ee(){U="",q()}let V=_e=>{let Be=typeof _e=="string"?document.querySelector(_e):_e;if(!Be||Be.hidden||getComputedStyle(Be).display==="none"||getComputedStyle(Be).visibility==="hidden")return null;let Ge=Be.getBoundingClientRect();return Ge.width>0&&Ge.height>0?Ge:null};function ne(_e=!1){i.hidden=!0,L.classList.remove("donkey-speaking"),L.classList.toggle("donkey-dust",_e),o=!1}function ce({mode:_e,locked:Be,coach:Ge,notice:Ve,nearIds:K=[],now:j}){if(_e!=="ride")return"";if(Be)return a="locked","locked";a!==Ge&&(a=Ge,c=j);for(let we of u)K.includes(we)||u.delete(we);for(let we of d)K.includes(we)||d.delete(we);if(u.size||(l=0),Ve==="approach")return"approach";if(Ge==="open")return j-c<3200?"open":"";if(Ve==="stored")return Ge==="assemble"?"assemble":"stored";if(Ve)return Ve;if(Ge==="assemble"&&j-c<3200)return"assemble";if(Ge==="hunt"&&j-c<3e3)return"hunt";if(l>j&&u.size)return"near";if(j-h<g)return"";let de=K.filter(we=>!d.has(we));if(!de.length)return"";u=new Set(de);for(let we of de)d.add(we);return l=j+f,h=j,x++,"near"}function ge({mode:_e,language:Be,camera:Ge,locked:Ve,coach:K,notice:j,noticeToken:de,nearIds:we,now:xe,dust:$e}){if(_e!=="ride"||$e){A=0,ee(),ne($e&&_e==="ride");return}let It=ce({mode:_e,locked:Ve,coach:K,notice:j,nearIds:we,now:xe});if(!It){A=0,ee(),ne();return}L.classList.remove("donkey-dust");i.dataset.kind=It;let P=It==="locked"?$("grassTitle").textContent+" "+$("grassBody").textContent:gs(y(It,Be,de),Be);if(!P){ne();return}const fallback=()=>{ne();if(It!=="locked"&&(!j||It==="touchDrive")&&U!==P){_f(P,3200);if(It==="near")DonkeySound.play("treasure");U=P}};let at=e.map(H=>{H.getWorldPosition(ig);let te=ig.clone().project(Ge);return{x:(te.x+1)*innerWidth*.5,y:(1-te.y)*innerHeight*.5,z:te.z}}),be=at[0];if(!be||be.z<-1||be.z>1||be.x<10||be.x>innerWidth-10||be.y<10||be.y>innerHeight-10){A=0,fallback();return}if(P!==r){_=null;w=null;A=0;if(It==="locked")N.innerHTML='<strong class="starterLabel">'+$("grassTitle").textContent+'</strong><span class="starterBody">'+$("grassBody").innerHTML+'</span>';else N.textContent=P;r=P;s=0}if(xe-s<34&&o)return;let Ue=R?Math.min(100,Math.max(1,xe-R)):16;R=xe,s=xe,i.hidden=!1;let z=i.getBoundingClientRect(),De=z.width,oe=z.height,Re=window.visualViewport,rt=(Re?.offsetLeft||0)+7,Ze=(Re?.offsetTop||0)+7,C=(Re?.offsetLeft||0)+(Re?.width||innerWidth)-7,M=(Re?.offsetTop||0)+(Re?.height||innerHeight)-7,k=t().map(V).filter(Boolean),Z=Math.min(...at.map(H=>H.x)),J=Math.max(...at.map(H=>H.x)),Y=Math.min(...at.map(H=>H.y)),ye=Math.max(...at.map(H=>H.y)),le={left:Z-12,right:J+12,top:Y-10,bottom:ye+10},Se=[le];for(let H of n(Ge))Se.push(H);let Ae=(H,te,pe=4)=>H.x+De+pe>te.left&&H.x-pe<te.right&&H.y+oe+pe>te.top&&H.y-pe<te.bottom,faceOK=H=>{const tipX=H.side==="right"?H.x:H.x+De,tipY=H.y+oe*.5,dy=Math.abs(tipY-be.y),dx=Math.abs(tipX-be.x);return dy<=Math.max(28,Math.min(64,(ye-Y)*.48+12))&&dx<=Math.max(100,Math.min(190,innerWidth*.28))},re=H=>H.x>=rt&&H.x+De<=C&&H.y>=Ze&&H.y+oe<=M&&faceOK(H)&&!k.some(te=>Ae(H,te,5))&&!Se.some(te=>Ae(H,te,4)),fe=[];for(let H of["left","right"]){let te=H==="right"?J+16:Z-De-16,pe=H==="right"?C-De:rt;for(let se of[te,pe])if(!(H==="right"&&se<=be.x+9||H==="left"&&se+De>=be.x-9))for(let Q of[be.y-oe*.5,be.y-oe*.62,be.y-oe*.95,be.y-oe-12,be.y-oe*.25,be.y+10,Ze,M-oe,...(It==="locked"?k.flatMap(r=>[r.bottom+8,r.top-oe-8]):[])])fe.push({x:se,y:sg(Q,Ze,Math.max(Ze,M-oe)),side:H})}let Ie={left:[],right:[]};for(let H of fe){if(!re(H))continue;let te=H.side==="right"?H.x:H.x+De,pe=be.y-(H.y+oe*.5),se=Math.hypot(be.x-te,pe)+Math.abs(pe)*.9;H.score=se+(w?.side===H.side?Math.min(240,Math.hypot(H.x-w.x,H.y-w.y))*.34:0),Ie[H.side].push(H)}for(let H of Object.values(Ie))H.sort((te,pe)=>te.score-pe.score);if(!_){let H=Ie.left[0],te=Ie.right[0];if(_=H&&(!te||H.score<=te.score)?"left":te?"right":null,!_){fallback();return}}let ve=Ie[_][0],ue=_==="left"?"right":"left";if(ve)A=0;else if(Ie[ue].length){if(A||(A=xe),xe-A<b||xe-E<S){fallback();return}_=ue,ve=Ie[_][0],w=null,A=0,E=xe}else{A=0,fallback();return}if(w?.side===_&&re(w)){let H=1-Math.exp(-Ue/130),te={x:w.x+(ve.x-w.x)*H,y:w.y+(ve.y-w.y)*H,side:_};re(te)?w=te:Math.hypot(ve.x-w.x,ve.y-w.y)<12&&(w=ve)}else w=ve;let He=Math.round(w.x),D=Math.round(w.y);if(re({x:He,y:D,side:_})||(He=w.x,D=w.y),!re({x:He,y:D,side:_})){fallback();return}if(It==="locked"&&Math.hypot(be.x-(_==="right"?He:He+De),be.y-(D+oe*.5))>Math.max(145,innerHeight*.23)){ne();return}i.dataset.side=_,i.style.left=He+"px",i.style.top=D+"px",U!==P&&It==="near"&&DonkeySound.play("treasure"),W(P),L.classList.add("donkey-speaking"),o=!0}return{update:ge,hide:ne,reset:v,line:ce}}var Ki=je.clamp,Ab=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ji=(i,e)=>e.map(t=>i.getObjectByName(t)).find(Boolean);function passengerVolume(mesh,shader){
 if(!mesh.isSkinnedMesh||!mesh.geometry.attributes.skinIndex||!mesh.geometry.attributes.skinWeight)return;
 const geom=mesh.geometry,si=geom.attributes.skinIndex,sw=geom.attributes.skinWeight;
 if(!geom.attributes.armVolumeWeight){
  const values=new Float32Array(si.count),bones=mesh.skeleton.bones;
  const smooth=(x,a,b)=>{let t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
  for(let i=0;i<si.count;i++){
   let arm=0,fingers=0;const indices=[si.getX(i),si.getY(i),si.getZ(i),si.getW(i)],weights=[sw.getX(i),sw.getY(i),sw.getZ(i),sw.getW(i)];
   for(let j=0;j<4;j++){const name=bones[indices[j]]?.name||'',weight=weights[j];if(/_(Shoulder|UpperArm|LowerArm|Hand)$/.test(name))arm+=weight;else if(/_(Thumb|Index|Middle|Ring|Pinky)/.test(name))fingers+=weight;}
   values[i]=smooth(arm,.18,.65)*(1-smooth(fingers,.06,.24));
  }
  geom.setAttribute('armVolumeWeight',new st(values,1));
 }
 if(!shader)return;
 const pars=`
#ifdef USE_SKINNING
attribute float armVolumeWeight;
vec4 avMul(vec4 a,vec4 b){return vec4(a.w*b.xyz+b.w*a.xyz+cross(a.xyz,b.xyz),a.w*b.w-dot(a.xyz,b.xyz));}
vec3 avRotate(vec4 q,vec3 p){return p+2.0*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
vec4 avQuat(mat3 m){
  float t=m[0][0]+m[1][1]+m[2][2];vec4 q;
  if(t>0.0){float s=2.0*sqrt(t+1.0);q=vec4((m[1][2]-m[2][1])/s,(m[2][0]-m[0][2])/s,(m[0][1]-m[1][0])/s,.25*s);}
  else if(m[0][0]>m[1][1]&&m[0][0]>m[2][2]){float s=2.0*sqrt(max(.000001,1.0+m[0][0]-m[1][1]-m[2][2]));q=vec4(.25*s,(m[1][0]+m[0][1])/s,(m[2][0]+m[0][2])/s,(m[1][2]-m[2][1])/s);}
  else if(m[1][1]>m[2][2]){float s=2.0*sqrt(max(.000001,1.0+m[1][1]-m[0][0]-m[2][2]));q=vec4((m[1][0]+m[0][1])/s,.25*s,(m[2][1]+m[1][2])/s,(m[2][0]-m[0][2])/s);}
  else{float s=2.0*sqrt(max(.000001,1.0+m[2][2]-m[0][0]-m[1][1]));q=vec4((m[2][0]+m[0][2])/s,(m[2][1]+m[1][2])/s,.25*s,(m[0][1]-m[1][0])/s);}
  return normalize(q);
}
void avBone(mat4 m,out vec4 q,out vec4 d,out float scale,out float valid){
 vec3 l=vec3(length(m[0].xyz),length(m[1].xyz),length(m[2].xyz));scale=(l.x+l.y+l.z)/3.0;
 mat3 rot=mat3(m[0].xyz/max(l.x,.000001),m[1].xyz/max(l.y,.000001),m[2].xyz/max(l.z,.000001));
 valid=step(abs(l.x-l.y)+abs(l.y-l.z),.015)*step(.5,scale)*step(scale,2.0);
 q=avQuat(rot);d=.5*avMul(vec4(m[3].xyz,0.0),q);
}
#endif
`;
 const blend=`
#ifdef USE_SKINNING
vec4 arq=vec4(0.,0.,0.,1.);vec3 art=vec3(0.);float ars=1.;float armBlend=armVolumeWeight;
if(armBlend>.001){
 vec4 qx,qy,qz,qw,dx,dy,dz,dw;float sx,sy,sz,ss,vx,vy,vz,vw;
 avBone(boneMatX,qx,dx,sx,vx);avBone(boneMatY,qy,dy,sy,vy);avBone(boneMatZ,qz,dz,sz,vz);avBone(boneMatW,qw,dw,ss,vw);
 if(dot(qx,qy)<0.){qy=-qy;dy=-dy;}if(dot(qx,qz)<0.){qz=-qz;dz=-dz;}if(dot(qx,qw)<0.){qw=-qw;dw=-dw;}
 vec4 real=qx*skinWeight.x+qy*skinWeight.y+qz*skinWeight.z+qw*skinWeight.w;
 vec4 dual=dx*skinWeight.x+dy*skinWeight.y+dz*skinWeight.z+dw*skinWeight.w;
 float len=max(.00001,length(real));arq=real/len;dual/=len;dual-=arq*dot(arq,dual);
 art=2.*avMul(dual,vec4(-arq.xyz,arq.w)).xyz;ars=dot(vec4(sx,sy,sz,ss),skinWeight);
 armBlend*=step(.995,dot(vec4(vx,vy,vz,vw),skinWeight));
}
#endif
`;
 const norm=`
#ifdef USE_SKINNING
 mat4 skinMatrix=skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW;
 mat4 normalMatrixSkin=bindMatrixInverse*skinMatrix*bindMatrix;
 vec3 linearNormal=(normalMatrixSkin*vec4(objectNormal,0.)).xyz;
 vec3 correctedNormal=(bindMatrixInverse*vec4(avRotate(arq,(bindMatrix*vec4(objectNormal,0.)).xyz),0.)).xyz;
 objectNormal=mix(linearNormal,correctedNormal,armBlend);
 #ifdef USE_TANGENT
 vec3 linearTangent=(normalMatrixSkin*vec4(objectTangent,0.)).xyz;
 vec3 correctedTangent=(bindMatrixInverse*vec4(avRotate(arq,(bindMatrix*vec4(objectTangent,0.)).xyz),0.)).xyz;
 objectTangent=mix(linearTangent,correctedTangent,armBlend);
 #endif
#endif
`;
 const pos=`
#ifdef USE_SKINNING
 vec4 skinVertex=bindMatrix*vec4(transformed,1.);
 vec4 linearSkin=skinWeight.x*boneMatX*skinVertex+skinWeight.y*boneMatY*skinVertex+skinWeight.z*boneMatZ*skinVertex+skinWeight.w*boneMatW*skinVertex;
 vec4 corrected=vec4(avRotate(arq,skinVertex.xyz*ars)+art,1.);
 transformed=(bindMatrixInverse*mix(linearSkin,corrected,armBlend)).xyz;
#endif
`;
 shader.vertexShader=shader.vertexShader.replace('#include <skinning_pars_vertex>','#include <skinning_pars_vertex>\n'+pars).replace('#include <skinbase_vertex>','#include <skinbase_vertex>\n'+blend).replace('#include <skinnormal_vertex>',norm).replace('#include <skinning_vertex>',pos);
}
function og(i,e){let t=Ji(e,["Head","RIDER_Head","TURPAN_HEAD","head","mixamorigHead"]),n=Ji(e,["Neck","RIDER_Neck","TURPAN_NECK","neck","mixamorigNeck"]),s=Ji(e,["RIDER_EyeCenter","TURPAN_EYE","TURPAN_EYE_CENTER","TURPAN_EyeCenter","EyeCenter"]),r=Ji(e,["RIDER_EyeForward","TURPAN_EYE_FORWARD","TURPAN_EyeForward","EyeForward"]);if(!t||!n||!s||!r)throw Error("Missing seated passenger anatomical eye anchors");let o=[];e.traverse(z=>{z.isMesh&&o.push(z)});let a=o.filter(z=>/(?:RIDER|TURPAN).*(?:ConnectedFP|ArmsFP|LegsFP|BodyFP|TorsoFP|WaistFP|HandsFP|FeetFP|FirstPerson)/i.test(z.name)),c=o.filter(z=>/(?:RIDER|TURPAN).*(?:FullBody|HeadFPHidden|HiddenHead|HeadHidden|FaceHidden|HeadExterior|HeadMesh|FaceMesh|HairMesh|HatMesh|HeadOnly)|^(?:Head|Face|Hair|Hat|Helmet|Cap)$/i.test(z.name)),l=a.length?a:o.filter(z=>!c.includes(z));if(!l.length||!c.length&&!a.length)throw Error("Passenger GLB lacks distinct head or first-person body meshes");let u=new Set(l),h={value:.035};for(let z of o){if(z.castShadow=!1,z.receiveShadow=!0,z.frustumCulled=!1,!u.has(z)){z.layers.set(1);continue}z.layers.set(0);passengerVolume(z,null);let oe=(Array.isArray(z.material)?z.material:[z.material]).map(Re=>{if(!Re)return Re;let rt=Re.clone();rt.side=0;return/FP collar cap/i.test(rt.name)?(rt.visible=!1,rt):(rt.isMeshStandardMaterial&&(rt.onBeforeCompile=Ze=>{passengerVolume(z,Ze);Ze.uniforms.passengerEyeClip=h,Ze.fragmentShader=`uniform float passengerEyeClip;
`+Ze.fragmentShader,Ze.fragmentShader=Ze.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
       if(length(vViewPosition) < passengerEyeClip) discard;
     `)},rt.customProgramCacheKey=()=>"turpan-passenger-arm-volume-clip-v2"),rt)});z.material=Array.isArray(z.material)?oe:oe[0]}let d=["Spine","Chest","UpperChest"].map(z=>Ji(e,[z])).filter(Boolean),f=d.map(z=>z.quaternion.clone()),g=["Left","Right"].map(z=>({shoulder:Ji(e,[z+"_Shoulder"]),upper:Ji(e,[z+"_UpperArm"]),lower:Ji(e,[z+"_LowerArm"]),hand:Ji(e,[z+"_Hand"])})).filter(z=>z.shoulder&&z.upper&&z.lower&&z.hand),x=t.quaternion.clone(),m=n.quaternion.clone(),p=g.map(z=>({wrist:new I,elbow:new I,wristQ:new ot,upperBase:z.upper.quaternion.clone(),lowerBase:z.lower.quaternion.clone(),handBase:z.hand.quaternion.clone(),shoulderBase:z.shoulder.quaternion.clone()})),y=new I,v=new I,_=new I,w=new I,A=new I,E=new I,R=new ot,b=0,S=0,L=0,N=.25,U=new ot,O=new ot,q=new ot,W=new ot,ee=new ot,V=new ot,ne=new I,ce=new I,ge=new I,_e=new I,Be=new I,Ge=new I,Ve=0,K=.25,j=0,de=.25;function we(){e.updateWorldMatrix(!0,!0)}function xe(z,De){z.parent.getWorldQuaternion(O),z.quaternion.copy(O.invert().multiply(De)),z.updateWorldMatrix(!0,!0)}function $e(z,De,oe){z.getWorldQuaternion(q),W.setFromAxisAngle(De,oe),xe(z,W.multiply(q))}function It(){for(let z=0;z<g.length;z++){let De=g[z],oe=p[z];De.upper.quaternion.copy(oe.upperBase),De.lower.quaternion.copy(oe.lowerBase),De.hand.quaternion.copy(oe.handBase),De.shoulder.quaternion.copy(oe.shoulderBase)}for(let z=0;z<d.length;z++)d[z].quaternion.copy(f[z]);n.quaternion.copy(m),t.quaternion.copy(x)}function P(z,De,oe){z.getWorldPosition(y),De.getWorldPosition(v),v.sub(y).normalize(),_.copy(oe).sub(y).normalize(),R.setFromUnitVectors(v,_),z.getWorldQuaternion(q),xe(z,R.multiply(q))}function at(z,De){z.upper.getWorldPosition(y),z.lower.getWorldPosition(v),z.hand.getWorldPosition(_);let oe=y.distanceTo(v),Re=v.distanceTo(_);w.copy(De.wrist).sub(y);let rt=w.length(),Ze=Ki(rt,Math.abs(oe-Re)+1e-4,oe+Re-1e-4);w.normalize(),A.copy(De.elbow).sub(y),A.addScaledVector(w,-A.dot(w)),A.lengthSq()<1e-8?A.set(0,-1,0):A.normalize();let C=(oe*oe-Re*Re+Ze*Ze)/(2*Ze),M=Math.sqrt(Math.max(0,oe*oe-C*C));E.copy(y).addScaledVector(w,C).addScaledVector(A,M),P(z.upper,z.lower,E),P(z.lower,z.hand,De.wrist),xe(z.hand,De.wristQ),z.hand.getWorldPosition(y),S=Math.max(S,y.distanceTo(De.wrist))}function be(z,De){we(),Ve=Ki(z,-2.05,2.05),K=De;let oe=Math.abs(Ve),Re=Math.sign(Ve),rt=J=>J*J*(3-2*J);b=Re*.47*rt(Ki((oe-.74)/1.2,0,1)),S=0;for(let J=0;J<g.length;J++){let Y=g[J],ye=p[J];ye.upperBase.copy(Y.upper.quaternion),ye.lowerBase.copy(Y.lower.quaternion),ye.handBase.copy(Y.hand.quaternion),ye.shoulderBase.copy(Y.shoulder.quaternion),Y.hand.getWorldPosition(ye.wrist),Y.lower.getWorldPosition(ye.elbow),Y.hand.getWorldQuaternion(ye.wristQ)}i.getWorldQuaternion(U),Be.set(0,1,0).applyQuaternion(U);for(let J=0;J<d.length;J++)$e(d[J],Be,-b*[.16,.3,.54][J]),we();if(Math.abs(b)>1e-4)for(let J=0;J<g.length;J++)at(g[J],p[J]);we(),j=Re*Math.min(oe,1.36+Math.abs(b)),de=Ki(De,-.2,.69),s.getWorldPosition(ne),r.getWorldPosition(ce),i.getWorldQuaternion(U),ge.copy(ce).sub(ne).normalize().applyQuaternion(O.copy(U).invert());let Ze=Math.atan2(ge.x,-ge.z),C=Math.asin(Ki(-ge.y,-1,1)),M=Ki(Ab(j-Ze)*.3,-.32,.32),k=Ki((de-C)*.25,-.17,.17);Be.set(0,1,0).applyQuaternion(U),$e(n,Be,-M),Be.set(Math.cos(Ze+M),0,Math.sin(Ze+M)).applyQuaternion(U),$e(n,Be,-k),we(),s.getWorldPosition(ne),r.getWorldPosition(ce),ge.copy(ce).sub(ne).normalize(),_e.set(Math.sin(j)*Math.cos(de),-Math.sin(de),-Math.cos(j)*Math.cos(de)).applyQuaternion(U).normalize(),ee.setFromUnitVectors(ge,_e);let Z=2*Math.acos(Ki(ee.w,-1,1));return Z>1&&ee.slerp(V,1-1/Z),t.getWorldQuaternion(q),xe(t,ee.multiply(q)),we(),s.getWorldPosition(Ge),r.getWorldPosition(ce),ge.copy(ce).sub(Ge).normalize().applyQuaternion(O.copy(U).invert()),L=Math.atan2(ge.x,-ge.z),N=Math.asin(Ki(-ge.y,-1,1)),h.value=.035,Ge}function Ue(z){return u.has(z.object)&&z.distance>=h.value+.006}return{pose:be,restoreTorso:It,view:()=>({yaw:L,pitch:N}),blocksRay:Ue,selfMeshes:u,snapshot:()=>({torsoYaw:b,armError:S,actualYaw:L,actualPitch:N,eye:Ge.toArray(),yaw:Ve,boneYaw:j,pitch:K,bonePitch:de,clip:h.value,anchor:s.name,headParent:s.parent?.name,visibleMeshes:l.map(z=>z.name),hiddenMeshes:o.filter(z=>!u.has(z)).map(z=>z.name)})}}var Eb="M741 406 495 393 491 -78Q491 -102 472 -102Q461 -102 448 -96Q422 -84 422 -63Q422 -56 425.0 -39.0Q428 -22 428 6L430 390L255 380Q248 379 243 379H221Q206 379 197 387Q171 413 171 431Q171 438 180 438Q184 438 193.5 435.5Q203 433 220 433L749 464Q755 465 760 465H768Q784 465 796.5 455.5Q809 446 809 430L805 407Q800 291 783 166Q779 133 776.0 117.0Q773 101 763 91Q749 79 741.0 73.5Q733 68 724 68Q710 68 671.0 96.5Q632 125 597.5 158.0Q563 191 563 202Q563 210 573 210Q584 210 600 201Q652 169 706 147Q707 146 711 146Q720 146 730 238Q739 328 741 406Z",Cb="M148 -51Q139 -51 139 -45Q139 -34 169.5 -12.0Q200 10 236 44Q318 122 332 163Q337 174 342.0 174.0Q347 174 359.0 164.0Q371 154 381.0 140.5Q391 127 391 118Q391 108 372 88Q331 48 254.5 -1.5Q178 -51 148 -51ZM484 -97Q464 -97 398.0 -53.5Q332 -10 332 8Q332 15 342.0 15.0Q352 15 382.5 1.5Q413 -12 466 -23V212L287 205Q245 205 233 257Q232 259 232.0 263.0Q232 267 237 267Q255 261 287 261Q301 261 468 268V350Q468 375 461.0 391.0Q454 407 454 411Q454 418 464 418Q473 418 488 414Q529 402 529 383V270L661 276Q686 277 702.0 282.0Q718 287 727 287Q735 287 751.5 272.5Q768 258 768 242Q768 225 749 224L529 215V-19L531 -51Q531 -77 502 -92Q491 -97 484 -97ZM34 210Q34 223 63 238Q316 370 457 567Q464 574 466.0 592.5Q468 611 477.0 611.0Q486 611 500 602Q537 576 537 560Q537 553 533 549L520 534Q650 424 792 364Q866 333 957 303Q976 296 976.0 289.0Q976 282 966 271Q942 243 925 243Q921 243 918.5 244.0Q916 245 874 261Q668 340 484 494Q328 312 106 223Q56 203 45.0 203.0Q34 203 34 210ZM797 -25Q718 48 621 117Q609 126 609 136Q609 145 617.5 156.5Q626 168 639.0 168.0Q652 168 714 123Q850 24 850 3Q850 -10 839.5 -23.5Q829 -37 820.0 -37.0Q811 -37 797 -25Z",pa={jieLower:{path:Eb,view:"108 -511 764 668",cx:490,cy:181.5,scale:.218,zh:"\u5369",fr:"〈forme de \u5369 dans \u8282〉",en:"shape of \u5369 inside \u8282"},chaLower:{path:Cb,view:"-20 -661 1050 810",cx:505,cy:257,scale:.187,zh:"\u8336\u7684\u4E0B\u90E8",fr:"partie inf\xE9rieure de \u8336",en:"lower part of \u8336"}};var qg=Object.fromEntries(Object.entries(pa).map(([i,e])=>[i,new Path2D(e.path)])),$=i=>document.getElementById(i),Oe=(i,e)=>gs(An==="en"?e:i,An),of=()=>An==="en"?3:2;function af(i){try{return localStorage.getItem("visdar-tulufan-gold-field-v1:"+i)??(i==="language"||i==="map"?localStorage.getItem("visdar-tulufan-v1:"+i):null)}catch{return null}}function cf(i,e){try{localStorage.setItem("visdar-tulufan-gold-field-v1:"+i,e)}catch{}}var An=af("language")||(/^fr\b/i.test(navigator.language)?"fr":"en"),ie=null;try{
 let i=JSON.parse(af("game"));
 if(i)ie=eg(i);
 else{
  // Preserve the previous public application's save rather than overwriting it.
  const legacy=JSON.parse(localStorage.getItem("visdar-tulufan-v1:game"));
  if(legacy&&typeof legacy==="object"){
   ie=eg(legacy);ie.hsk??={level:1,page:0};
   const built=new Set(ie.hskBuilt);
   if(!legacy.hsk)for(let k=0;k<Dd.length;k++)if(ie.composed&(1<<k)){const n=ua.findIndex(row=>row[0]===Dd[k][0]);if(n>=0)built.add(Ul+n)}
   ie.hskBuilt=[...built];ie.hskPicked=[...built];ie.goldLearned=[];
   for(const id of built){
    const lv=oo.find(l=>so(l).includes(id)),index=lv===undefined?-1:so(lv).indexOf(id),pos=index<0?null:tg(lv,index,ie.trailSeed);
    if(!pos)continue;
    let x=pos[1],z=pos[3];const open=(a,b)=>jm(a,b)&&ie.goldLearned.every(r=>Math.hypot(a-r.x,b-r.z)>=1.35);
    if(!open(x,z)){
     let found=null;
     for(const d of [1.5,2,2.5,3.2])for(const a of [0,Math.PI,Math.PI/2,-Math.PI/2,Math.PI/4,-Math.PI/4,3*Math.PI/4,-3*Math.PI/4])if(!found&&open(x+Math.cos(a)*d,z+Math.sin(a)*d))found=[x+Math.cos(a)*d,z+Math.sin(a)*d];
     if(found)[x,z]=found;
    }
    const scale=pos[4]==="grass"?.72:pos[4]==="jar"?.73:.83;
    ie.goldLearned.push({id,level:lv,x,z,y:pos[2],scale});
   }
   cf("game",JSON.stringify(ie));
  }
 }
}catch{}var Ce="menu",ur=!1,ag,lf="",uf=0,Yg=0,cu=null,$g=[],zn=0,Ci=0,Zt=0,Ea=0,cg=0,St=[-1,-1],Sn=-1,rr=0,Ca=!1,xs=!1,or=0,Ti=null,Zg=0,Xd=0,lu=new Set,wn={id:null,x:0,y:0},oi=new Set,_t=[],et,ar,nn,Wt,wt,bn,qd,va=!1;function Ra(i){return i.intersectObjects(fo,!1).filter(e=>!ys?.selfMeshes.has(e.object)||ys.blocksRay(e))}var Lt=new Gs,Ql=new We,Ww=new I,Ud=new I,Vl=new I,fo=[];var hf=[],lg=[],Kg=[],ug,Nn,Ma,hg,Jg=[],ao=0,Rb=new Nt({color:10123343,roughness:.92}),Yd=new Nt({color:6637360,roughness:.8}),lr=new Nt({color:12292180,roughness:.36,metalness:.78}),jg="/jeux/tulufan/assets/",df=jg+"perf/",Tn=af("map")!=="closed",_s=null,dg=0,Zl=[1/0,1/0,1/0],ni=1,wi=0,eu="menu",si=0,hr=!1,ff=0,$d,pf=!1,uu=Math.max(...oo.map(i=>so(i).length),ha.length),Kt=uu,sn=null,On=null,cr=null,Ai=null,Zd=null,Kd=[],ri=[],Ei=null,fg="",ba=new Map,Qg=new Nt({color:15313462,metalness:.75,roughness:.27,emissive:10116377,emissiveIntensity:.2}),e0=new Nt({color:10902038,metalness:.7,roughness:.38,emissive:6040580,emissiveIntensity:.19}),Nd=new Map,qt=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,mf=matchMedia("(max-width:849px), (any-pointer:coarse)"),Jt=matchMedia("(prefers-reduced-motion: reduce)").matches;function Ia(i){let e=typeof i!="string"?pa[i[4]]:null;if(e)return`<svg class="contextForm" data-context-form="${i[4]}" role="img" aria-label="${e.zh}" viewBox="${e.view}"><path d="${e.path}" transform="scale(1 -1)"/></svg>`;let t=typeof i=="string"?i:i[0],n=t.includes("/"),s=t.includes("|");return n||s?`<span class="component-shape ${n?"stacked":"inline"}">${t.split(/[\/|]/).map(r=>`<span>${r}</span>`).join("")}</span>`:`<span>${t}</span>`}var Ib=i=>GoldField.words(i).map(x=>`<span class="wordExample">${GoldField.wordVoice(x[0])}<span class="exampleHanzi">${GoldField.rubyWord(x[0],x[1],i[0])}</span> <span>${gs(x[of()],An)}</span></span>`).join(""),t0=i=>!i[1]||i[2]==="composant graphique",hu=i=>t0(i)?`〈${Oe("composant graphique","graphic component")}〉`:gs(i[of()],An),gf=(i,e=!1)=>`<span class="componentGroup">${Ia(i)}</span>${e?`<span class="componentCaption">〈${Oe("composant graphique, pas un sinogramme autonome","graphic component, not a standalone character")}〉</span>`:""}`,_a=i=>`<span class="glyph-reading">${i[1]?`<ruby>${Ia(i)}<rt>${Sa(i[1])}</rt></ruby>`:gf(i)}</span><small>${Ib(i)||hu(i)}</small>`,Pb={\u8279:"cao3",\u8349:"cao3",\u5316:"hua4",\u6728:"mu4",\u7530:"tian2",\u65E9:"zao3",\u91C7:"cai3",\u660E:"ming2",\u82B1:"hua1",\u82D7:"miao2",\u83DC:"cai4",\u840C:"meng2",\u6797:"lin2"},Lb='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9h4l5-4v14l-5-4H3z"/><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" d="M15 9a4.2 4.2 0 0 1 0 6m3.3-8.9a8 8 0 0 1 0 11.8"/></svg>',Db=new Set([...Object.values(Pb),...$m]),n0=i=>i[1].split(" / ").filter(Boolean),Sa=i=>i.replace(/\s*\/\s*/g,"\u3001"),Ub=i=>la(n0(i)[0]||""),ya=i=>n0(i).map((e,t)=>`<button type="button" class="sound-button${t?" altVoice":""}" data-voice="${la(e)}" aria-label="${Oe("\xC9couter","Listen to")} ${e}" title="${Oe("\xC9couter","Listen to")} ${e}">${Lb}</button>`).join(""),i0=()=>ie?.hsk?so(ie.hsk.level):null,xf=i=>i0()?.[i];function Pa(i){return i===Kt?kl:ie?.hsk?tg(ie.hsk.level,i,ie.trailSeed):ha[i]}var La=i=>i===Kt?0:xf(i)??ha[i]?.[0];function ai(i){return!!ie&&!!Pa(i.i)&&(i.i===Kt?!fr(0):ie.hsk?!ie.hskPicked.includes(xf(i.i)):!(ie.seen&1<<i.i))}function kn(i){return qi(i)?Ed(i):Ld[i]}function Kl(i){return qi(i)?wd(i):Dd[i]}function fr(i){return ie?qi(i)?ie.hskPicked.includes(i):Number.isInteger(i)&&i>=0&&i<7&&!!(ie.inventory&1<<i):!1}var gn=()=>Ce==="ride"&&!!ie&&!fr(0);function ho(){return fr(0)?[0]:[]}function tu(i,e){let t=i===0?e:e===0?i:-1;return qi(t)&&fr(t)?t:Qm(i,e)}var Fd=null,wordUtterance=null,mutedAll=af("muted")==="1";
function stopWordVoice(){if(wordUtterance){wordUtterance=null;window.speechSynthesis?.cancel();}}
function speakExample(word){
 if(mutedAll)return;
 DonkeySound.stop();Fd?.pause();Fd=null;stopWordVoice();
 const file=[...word].map(c=>c.codePointAt(0).toString(16)).join("-"),track=new Audio(df+"word-voice/"+file+".mp3");
 Fd=track;track.play().catch(()=>{if(Fd===track&&!mutedAll){Fd=null;deviceExampleVoice(word)}});
}
function deviceExampleVoice(word){
 if(mutedAll)return;
 const speech=window.speechSynthesis;
 if(!speech||!window.SpeechSynthesisUtterance){_f(Oe("Voix chinoise indisponible.","Chinese voice unavailable."));return;}
 const voices=speech.getVoices(),mandarin=voices.find(v=>/^(zh[-_]CN|cmn[-_]CN)$/i.test(v.lang)&&v.localService)||voices.find(v=>/^(zh[-_]CN|cmn[-_]CN)$/i.test(v.lang))||voices.find(v=>/^(zh[-_]TW|cmn)([-_]|$)/i.test(v.lang));
 const utterance=new SpeechSynthesisUtterance(word);utterance.lang="zh-CN";if(mandarin)utterance.voice=mandarin;utterance.rate=.86;utterance.volume=1;wordUtterance=utterance;
 utterance.onend=()=>{if(wordUtterance===utterance)wordUtterance=null};
 utterance.onerror=()=>{if(wordUtterance===utterance){wordUtterance=null;_f(Oe("Voix chinoise indisponible sur cet appareil.","Chinese voice unavailable on this device."));}};
 speech.speak(utterance);
}
window.speechSynthesis?.getVoices();
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopWordVoice()});
function updateMute(){document.documentElement.dataset.audioMuted=String(mutedAll);const control=$("muteAll");if(!control)return;const label=mutedAll?Oe("Activer le son","Unmute sound"):Oe("Couper le son","Mute sound");control.setAttribute("aria-pressed",String(mutedAll));control.setAttribute("aria-label",label);control.title=label}
$("muteAll").onclick=()=>{mutedAll=!mutedAll;cf("muted",mutedAll?"1":"0");if(mutedAll){DonkeySound.stop();Fd?.pause();Fd=null;stopWordVoice()}updateMute();p0();GoldField.refreshVoices()};
function s0(i){if(mutedAll||!Db.has(i))return;stopWordVoice();DonkeySound.stop();Fd?.pause();let e=new Audio(df+"pronunciation/"+i+".mp3");Fd=e,e.play().catch(()=>{Fd===e&&_f(Oe("Lecture audio indisponible.","Audio playback unavailable."))})}document.addEventListener("click",i=>{let w=i.target.closest?.("[data-word-voice]");if(w){i.preventDefault();i.stopPropagation();speakExample(w.dataset.wordVoice);return}let e=i.target.closest?.("[data-voice]");e&&(i.preventDefault(),i.stopPropagation(),s0(e.dataset.voice))});function Vn(){ie&&cf("game",JSON.stringify(ie))}function _f(i,e=2800){clearTimeout(ag),$("notice").textContent=gs(i,An),i||(lf="",uf=0),ag=setTimeout(()=>$("notice").textContent="",e)}function Da(i,e=2800){if(lf==="friendship"&&uf>performance.now()&&i==="rest")return;Yg++,lf=i,uf=performance.now()+e,_f(Dn[An][i],e);if(i==="obstacle")DonkeySound.play("bump");else if(i==="rest")DonkeySound.play("rest")}function Fn(i,e){i.hidden=!e}function Ct(i,e,t){$(i).textContent=Oe(e,t)}const controlPointer=matchMedia("(pointer: coarse)");
const fineControlPointer=matchMedia("(any-pointer: fine)");
const touchCapable=navigator.maxTouchPoints>0||matchMedia('(any-pointer:coarse)').matches;
let controlMethod=controlPointer.matches||(!fineControlPointer.matches&&touchCapable)?"touch":"keyboard";
let touchDriveMode=af('touchDriveMode')==='joystick'?'joystick':'direct',directCommand=null,directPoints=new Map(),directPan=null,directHadTwo=false,directGuideActive=false,directGuideOrigin=null;
function applyTouchMode(){
 const root=document.documentElement;root.toggleAttribute('data-touch-capable',touchCapable);root.dataset.touchDriveMode=touchDriveMode;
 const button=$('touchMode'),toStick=touchDriveMode==='direct';const label=Oe(toStick?'Utiliser le joystick':'Utiliser le glissement tactile',toStick?'Use joystick':'Use touch drag');button.title=label;button.setAttribute('aria-label',label);button.querySelector('.modeLabel').textContent=toStick?'Joystick':Oe('Tactile','Touch');
}
function startDirectGuide(){if(touchCapable&&touchDriveMode==='direct'&&Ce==='ride'&&fr(0)&&af('directDriveLearned')!=='1'&&!directGuideActive){directGuideActive=true;directGuideOrigin={x:ie.x,z:ie.z};}}
function finishDirectGuide(){if(!directGuideActive||!ie||!directGuideOrigin||Math.hypot(ie.x-directGuideOrigin.x,ie.z-directGuideOrigin.z)<.10)return;directGuideActive=false;directGuideOrigin=null;cf('directDriveLearned','1');if(lf==='touchDrive')_f('',0);cu?.hide();GoldField.hint();}
function cancelDirect(){directCommand=null;directPoints.clear();directPan=null;directHadTwo=false;if(Xt?.direct)Xt=null;}
function setTouchDriveMode(mode){Na();touchDriveMode=mode;cf('touchDriveMode',mode);if(mode!=='direct'){directGuideActive=false;directGuideOrigin=null;if(lf==='touchDrive')_f('',0);cu?.hide();}applyTouchMode();updateInputHelp();startDirectGuide();lastSideCenter=-1;syncSideDock(performance.now(),true);nu();}
$('touchMode').addEventListener('click',e=>{e.stopPropagation();if(Ce==='ride')setTouchDriveMode(touchDriveMode==='direct'?'joystick':'direct');});
function updateInputHelp(){
 const touch=controlMethod==="touch";
 if(!touch){Ct("controlsHelp","Clavier : flèches ou ZQSD pour conduire. Un clic sur un composant forme un sinogramme. O : bourse. M : carte. R : vue avant.","Keyboard: arrow keys or WASD for driving. A click on a component forms a character. O: pouch. M: map. R: forward view.");return;}
 if(touchDriveMode==='joystick'){Ct("controlsHelp","Joystick : haut pour avancer, bas pour reculer, gauche et droite pour tourner. Un glissement sur le décor permet de regarder autour de toi.","Joystick: up for forward, down for reverse, left and right for turning. A swipe turns the view.");return;}
 Ct("controlsHelp","Glisser un doigt pour avancer et tourner, le relâcher pour s’arrêter. Deux doigts pour regarder autour de soi. Toucher un composant pour former un sinogramme.","Drag one finger to move and turn, then lift it to stop. Use two fingers to look around. Tap a component to form a character.");
}
function setControlMethod(method){if(controlMethod!==method){controlMethod=method;updateInputHelp()}}
addEventListener("pointerdown",e=>{if(e.pointerType==="touch"||e.target.closest?.("#joystick"))setControlMethod("touch")},{capture:true,passive:true});
addEventListener("keydown",e=>{if(/^(Arrow(Up|Down|Left|Right)|Key[WZQASD])$/.test(e.code)&&!e.target.closest?.("select,input,textarea,[contenteditable=true]"))setControlMethod("keyboard")}, true);
function po(){updateMute();applyJoystickSide();applyTouchMode();document.documentElement.lang=An,$("fr").setAttribute("aria-pressed",An==="fr"),$("en").setAttribute("aria-pressed",An==="en");let i=Oe("Turpan - Jeu de la cl\xE9 de l'herbe","Turpan - The Grass Radical Game");$("brandName").textContent="Turpan",$("title").textContent=i,Ct("brandSubText","Jeu de la cl\xE9 de l\u2019herbe","The Grass Radical Game"),!ur&&/^(Chargement|Loading)/.test($("status").textContent)&&Ct("status","Chargement…","Loading…"),document.title=i+" | Visd AR",Ct("label","EXPLORATION 3D","3D EXPLORATION"),Ct("subtitle","Une balade en charrette tir\xE9e par un \xE2ne dans une cour \xE0 Turpan, \xE0 l\u2019ombre des treilles de vigne, au bord des ruisseaux et pr\xE8s des s\xE9choirs \xE0 raisin. Des composants dor\xE9s \xE0 recueillir permettent de composer des sinogrammes.","A donkey-cart ride through a courtyard in Turpan, in the shade of grapevine trellises, beside streams and traditional grape-drying houses. Along the way, collect golden components to build Chinese characters.");$("meaningNotice").innerHTML=Oe('<strong>Attention au sens des composants</strong><span>Les mots sous les composants indiquent un sens possible de ces éléments, et non une traduction directe en chinois. Un composant peut aussi servir d’indice phonétique.</span>','<strong>Component meanings are clues</strong><span>The words under components indicate possible meanings of those parts, not direct Chinese translations. A component may also provide a sound clue.</span>');Ct("centerLabel","Centrer","Center");updateInputHelp(),$("joystick").setAttribute("aria-label",Oe("Joystick de conduite","Cart steering joystick")),Ct("new","Nouvelle partie","New game"),Ct("resume","Continuer","Continue"),$("new").disabled=!ur,Fn($("resume"),ur&&!!ie),Ct("soundCredits","Crédits et licences","Credits & Licenses"),Ct("grassTitle",gs("Première étape :","fr"),"First step:"),$("grassBody").innerHTML=Oe('Cliquer sur <span class="grassKeyHighlight">la clé de l’herbe</span> pour débloquer le déplacement et composer tous les sinogrammes du jeu.','Collect the <span class="grassKeyHighlight">grass radical</span> to unlock movement and form every character in the game.');let t=gn();document.documentElement.toggleAttribute("data-starter-locked",t);if(t){Tn=true;directGuideActive=false;directGuideOrigin=null;}Fn($("grassCue"),false),$("touch").toggleAttribute("data-locked",t),$("joystick").setAttribute("aria-disabled",String(t));let n=Oe("Regarder vers l\u2019avant","Look forward");$("faceForward").setAttribute("aria-label",n),$("faceForward").title=n,xu(),$("bagBtn").innerHTML=`<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" d="M8 3h8l-1.6 5c1.9 1.4 5.6 4.9 5.6 8.6 0 3-2.6 4.4-8 4.4s-8-1.4-8-4.4c0-3.7 3.7-7.2 5.6-8.6L8 3zm1.6 5h4.8"/></svg><span>${Oe("Bourse","Pouch")}</span><b>${yf()}</b>`,Ct("menuBtn","Menu","Menu"),Ct("hskBtn","Objectifs","Objectives"),Fn($("hskBtn"),Ce==="ride"||Ce==="hsk"||Ce==="rank"),$("hskBtn").setAttribute("aria-expanded",String(Ce==="hsk")),Ct("hskRestart","Nouvelle partie","New game"),Ct("hskHome","Objectifs","Objectives"),r0(),Ct("bagTitle","Bourse \xE0 sinogrammes","Character pouch"),Ct("mapTitle","Carte","Map"),Ct("clear","Vider les cases","Clear slots"),$("clear").disabled=St.every(s=>s<0)&&Sn<0,$("bagClose").setAttribute("aria-label",Oe("Fermer","Close"));for(let s of["menu","bag","hsk","rankDialog"])Fn($(s),Ce===s||s==="rankDialog"&&Ce==="rank");Fn($("map"),Ce==="ride"),Jl(),Fn($("hud"),Ce==="ride"),Fn($("touch"),Ce==="ride"),Ce==="bag"&&GoldField.bag(),Ce==="hsk"&&pu(),Ce==="rank"&&Fb(),Ce==="ride"&&Tn&&su(),o0(),pr(),startDirectGuide()}function yf(){return ho().length}function Nb(i){let[e,t]=Yi[i-1];return[...e].map((n,s)=>`<ruby>${n}<rt>${t.split(" ")[s]}</rt></ruby>`).join("")}function vf(i){return`<span class="rankCaption"><span class="rankHanzi">${Nb(i)}</span><small class="rankTranslation">${Oe(Yi[i-1][2],Yi[i-1][3])}</small></span>`}function r0(){let i=$("rankSelect"),e=ie?.hsk?.level;Fn(i,Ce==="ride"||Ce==="rank"||Ce==="hsk"),i.setAttribute("aria-expanded",String(Ce==="rank")),i.dataset.stage=e??"",i.setAttribute("aria-label",e?`${Oe("Choix de l\u2019\xE9tape","Stage selection")} : ${Oe(Yi[e-1][2],Yi[e-1][3])}`:Oe("Choix de l\u2019\xE9tape","Stage selection")),i.innerHTML=`${e?vf(e):Oe("\xC9tape","Stage")}<span class="rankArrow" aria-hidden="true"></span>`}function Fb(){Ct("rankTitle","Choix de l\u2019\xE9tape","Stage selection"),$("rankClose").setAttribute("aria-label",Oe("Fermer","Close")),$("rankOptions").replaceChildren(...oo.map(i=>{let e=document.createElement("button");return e.type="button",e.className="tile stageTile",e.dataset.stage=String(i),e.setAttribute("aria-pressed",String(i===ie?.hsk?.level)),e.innerHTML=vf(i),e.onclick=()=>{i===ie?.hsk?.level?du():(l0(i,!0),$("rankSelect").focus({preventScroll:!0}))},e}))}function du(){rn("ride"),$("rankSelect").focus({preventScroll:!0})}$("rankSelect").onclick=()=>Ce==="rank"?du():rn("rank");$("rankClose").onclick=du;function o0(){let i=false,e=false,t=false,n=$("bagCoach"),s=i||e||t;if(Fn(n,s),$("bagBtn").toggleAttribute("data-coach",i||e),!s){n.textContent&&n.replaceChildren(),nu();return}n.dataset.phase=i?"open":e?"assemble":"hunt",n.innerHTML=i?`<strong>${Oe("Dans la bourse !","In your pouch!")}</strong> ${Oe("Un clic sur la bourse r\xE9v\xE8le ta cl\xE9. On pourra ensuite chercher d\u2019autres composants.","The radical stays in the pouch. A click on a component forms a character in place.")}`:e?Oe("Deux composants ! On peut maintenant ouvrir la bourse pour composer ton premier sinogramme.","Two components! We can now open the pouch to build your first character."):Oe("Y a-t-il d\u2019autres composants dor\xE9s autour de nous ?","Are there more golden components around us?"),nu()}function Ob(){Ce!=="bag"||!hr||(hr=!1,ff=performance.now()+3200,clearTimeout($d),$d=setTimeout(o0,3300))}function nu(){let i=document.documentElement,e=["touch","stickSide","touchMode","hud"].map(a=>$(a)).filter(a=>!a.hidden&&a.getBoundingClientRect().width>0),t=Math.max(0,innerHeight-(window.visualViewport?.height||innerHeight)-(window.visualViewport?.offsetTop||0)),n=e.length?Math.min(...e.map(a=>a.getBoundingClientRect().top)):innerHeight-t,s=Math.ceil(innerHeight-n+12);i.style.setProperty("--ride-popup-bottom",Math.max(0,s)+"px");let r=$("bagCoach"),o=!r.hidden&&r.getBoundingClientRect().width>0;i.style.setProperty("--ride-notice-bottom",Math.max(s,o?Math.ceil(innerHeight-r.getBoundingClientRect().top+8):0)+"px")}function pr(){for(let i of["menu","bag","hsk","rankDialog"]){let e=$(i);if(e.hidden||i==="hsk"||i==="bag")continue;let t=e.querySelector(".panelFit");if(!t)continue;let n=getComputedStyle(e),s=e.clientHeight-parseFloat(n.paddingTop)-parseFloat(n.paddingBottom)-2,r=e.clientWidth-parseFloat(n.paddingLeft)-parseFloat(n.paddingRight)-2,o=Math.min(1,s/Math.max(1,t.scrollHeight),r/Math.max(1,t.scrollWidth));t.style.setProperty("--fit-scale",Math.max(.1,o).toFixed(4))}}function rn(i){DonkeySound.stop(),GoldField.close(),go(),Ta(),mu(),or=0,xs=!1,Ce==="bag"&&i!=="bag"&&Ob(),i==="bag"&&yf()>=2&&(pf=!0),i==="bag"&&ie?.bagLesson===1&&(hr=!0,ie.bagLesson=2,si=0,Vn()),Ce=i,Zt=0,Ca=!1,Na(),_f("",0),cu?.hide(),po(),(i==="bag"||i==="hsk"||i==="rank")&&$(i==="bag"?"bagClose":i==="hsk"?"hskClose":"rankClose").focus({preventScroll:!0})}// Physical placement uses the same world location for picking, map, animation,
// collision and persisted discovered characters. Cache static solid triangles.
const glyphSolidGrid=new Map();let glyphGridBuilt=false;
function buildGlyphSolidGrid(){
 if(glyphGridBuilt||!ar)return;glyphGridBuilt=true;ar.updateWorldMatrix(true,true);
 const names=/^Oasis_(?:Clay|Mortar|Stone|Wood|Terracotta|BlueWood|TreeBark|Rope)|Friendship|trunks|supporting.twigs|irrigation/i;
 const p0=new I,p1=new I,p2=new I;
 ar.traverse(o=>{
  if(!o.isMesh||(!names.test(o.name)&&!names.test(o.parent?.name||""))||/leaf|leaves|grass|herb|vine/i.test(o.name))return;
  const g=o.geometry,pp=g.attributes.position,ii=g.index?.array;if(!pp)return;
  g.computeBoundingBox();const b=g.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.max.y<.10||b.min.y>2.65||b.max.x<-13||b.min.x>6||b.max.z<-54||b.min.z>5)return;
  const n=ii?.length||pp.count;
  for(let k=0;k+2<n;k+=3){
   p0.fromBufferAttribute(pp,ii?ii[k]:k).applyMatrix4(o.matrixWorld);
   p1.fromBufferAttribute(pp,ii?ii[k+1]:k+1).applyMatrix4(o.matrixWorld);
   p2.fromBufferAttribute(pp,ii?ii[k+2]:k+2).applyMatrix4(o.matrixWorld);
   const a=Math.min(p0.x,p1.x,p2.x),b=Math.max(p0.x,p1.x,p2.x),c=Math.min(p0.y,p1.y,p2.y),d=Math.max(p0.y,p1.y,p2.y),e=-Math.max(p0.z,p1.z,p2.z),f=-Math.min(p0.z,p1.z,p2.z);
   if(d<.10||c>2.65||b<-13||a>6||f<-5||e>54)continue;
   const box=[a,b,c,d,e,f];
   for(let x=Math.floor(Math.max(-13,a));x<=Math.floor(Math.min(6,b));x++)for(let z=Math.floor(Math.max(-5,e));z<=Math.floor(Math.min(54,f));z++){const key=x+":"+z;let list=glyphSolidGrid.get(key);if(!list)glyphSolidGrid.set(key,list=[]);list.push(box);}
  }
 });
}
function glyphSolidClear(x,z,y,scale){
 const r=.55*scale+.12,h=.41*scale+.10;
 if(y-h<.13||!jm(x,z))return false;
 // The billboard faces any direction; reserve its full swept width.
 for(let k=0;k<8;k++){const a=k*Math.PI/4;if(!jm(x+Math.cos(a)*r,z+Math.sin(a)*r))return false;}
 buildGlyphSolidGrid();
 for(let gx=Math.floor(x-r);gx<=Math.floor(x+r);gx++)for(let gz=Math.floor(z-r);gz<=Math.floor(z+r);gz++){
  for(const [a,b,c,d,e,f] of glyphSolidGrid.get(gx+":"+gz)||[]){
   if(y+h<c||y-h>d||x+r<a||x-r>b||z+r<e||z-r>f)continue;
   const dx=Math.max(a-x,0,x-b),dz=Math.max(e-z,0,z-f);
   if(dx*dx+dz*dz<r*r)return false;
  }
 }
 return true;
}
function glyphApproach(x,z){
 // At least one real cart pose has a direct open approach to every target.
 // The player can look sideways by using the existing camera yaw control.
 for(const deltas of [[Math.PI/2,-Math.PI/2,1.22,-1.22,.85,-.85],[.62,-.62,0]])for(const d of [2.4,3.2,4.2,1.8,5.0])for(let k=0;k<8;k++){
  const a=k*Math.PI/4,px=x+Math.sin(a)*d,pz=z+Math.cos(a)*d;if(!jm(px,pz)||!zl(px,pz,x,z))continue;
  const h=Math.atan2(x-px,z-pz);
  for(const delta of deltas)if(er(px,pz,h+delta))return {x:px,z:pz,h:h+delta};
 }
 return null;
}
function safeGlyphPlace(origin,scale,occupied){
 const gap=1.30;
 function tryAt(x,z,y){if(occupied.some(p=>Math.hypot(x-p[0],z-p[1])<gap))return null;if(!glyphSolidClear(x,z,y,scale))return null;const approach=glyphApproach(x,z);return approach?{x,z,y,approach}:null;}
 const pref=Math.max(.80,Math.min(1.64,origin.y)),ys=[pref,Math.min(1.65,pref+.30),Math.max(.80,pref-.24),1.25,1.62];
 const offsets=[[0,0]];
 for(const d of [.42,.75,1.05,1.45,1.9,2.4,3,3.7,4.5])for(let k=0;k<12;k++){const a=k*Math.PI/6;offsets.push([Math.cos(a)*d,Math.sin(a)*d]);}
 for(const [dx,dz] of offsets)for(const y of ys){const p=tryAt(origin.x+dx,origin.z+dz,y);if(p)return p;}
 // The continuous main avenue and side courtyard provide plenty of fallbacks
 // even when earlier completed glyphs still occupy their original locations.
 const reserve=[];
 for(const x of [-1.25,0,1.25,-4.1,-5.7,-7.3,-8.8])for(let z=6;z<52;z+=1.75)reserve.push([x,z]);
 reserve.sort((a,b)=>Math.hypot(a[0]-origin.x,a[1]-origin.z)-Math.hypot(b[0]-origin.x,b[1]-origin.z));
 for(const [x,z] of reserve)for(const y of [pref,1.38,.80]){const p=tryAt(x,z,y);if(p)return p;}
 return null;
}
function glyphHitAlpha(canvas,uv,pad=14){
 if(!uv||!canvas)return false;
 const x=Math.floor(uv.x*canvas.width),y=Math.floor((1-uv.y)*canvas.height);
 if(x<0||y<0||x>=canvas.width||y>=canvas.height)return false;
 const a=Math.max(0,x-pad),b=Math.max(0,y-pad),w=Math.min(canvas.width-a,2*pad+1),h=Math.min(canvas.height-b,2*pad+1);
 return canvas.getContext("2d").getImageData(a,b,w,h).data.some((v,i)=>i%4===3&&v>45);
}

function fu(){for(let i of _t){let e=Pa(i.i)||[0,0,1.12,2];i.x=e[1],i.z=e[3],i.baseY=e[2],i.kind=e[4],i.bump=0,i.contact=null;let t=e[4];i.scale=t==="grass"?.72:t==="jar"?.73:t==="wall"?.84:t==="vine"?.87:1,i.g.scale.setScalar(Math.min(i.i===Kt?.9:.83,i.scale));i.scale=Math.min(i.i===Kt?.9:.83,i.scale)}GoldField.relocate(),p0(),Bn&&(Bn.visible=!1,Bn.geometry.setDrawRange(0,0))}function a0(i){ur&&(hr=!1,pf=!1,ff=0,clearTimeout($d),(i||!ie)&&(cu?.reset(),ie=da(),ie.hsk={level:1,page:0},ba.clear(),ri.length=0),St=[-1,-1],Sn=-1,si=0,zn=Ci=Ea=0,sn=null,fu(),Vn(),rn("ride"))}function Bb(){if(Ce==="hsk"){c0();return}eu=Ce==="ride"||Ce==="rank"?"ride":"menu",ni=ie?.hsk?.level||1,wi=ie?.hsk?.page||0,rn("hsk")}function c0(){rn(eu==="ride"&&ie?"ride":"menu"),$(eu==="ride"?"hskBtn":"hskHome").focus({preventScroll:!0})}function pg(){let i=wt?.quaternion||new ot;return _t.filter(e=>e.i!==Kt&&!e.contact&&ai(e)).map(e=>{let t=Tt(e.x,e.baseY??Pa(e.i)[2],-e.z);return t.strokeSeeds=(e.strokeSeeds||[]).map(([n,s])=>Tt(n*e.scale,s*e.scale,0).applyQuaternion(i)),t})}function l0(i,e=!1){if(!ur||!oo.includes(i)||ie?.hsk?.level===i&&Ce==="ride")return;let t=e&&ie?pg():[];ie||(ie=da()),ie.hsk={level:i,page:0},fu();let n=pg();e&&uS(t,n),Vn(),rn("ride"),Da("rank")}function u0(i=!1){if(ur){if(!i){l0(ni,eu==="ride");return}ie||(ie=da()),ie.hsk=null,sn=null,fu(),Vn(),rn("ride"),Da("classic")}}function pu(){$("hskTitle").innerHTML=`<ruby>\u8349<rt>c\u01CEo</rt></ruby><ruby>\u5B57<rt>z\xEC</rt></ruby><ruby>\u5934<rt>t\xF3u</rt></ruby> <span>${Oe("Objectifs","Objectives")}</span>`,Ct("hskExplore","Explorer cette \xE9tape","Explore this stage"),Ct("hskClassic","Parcours classique","Classic trail"),$("hskClose").setAttribute("aria-label",Oe("Fermer","Close")),$("hskPrev").setAttribute("aria-label",Oe("Pr\xE9c\xE9dent","Previous")),$("hskNext").setAttribute("aria-label",Oe("Suivant","Next")),$("hskPrev").disabled=wi===0,$("hskNext").disabled=wi+1===ro(ni),$("hskExplore").disabled=$("hskClassic").disabled=!ur,$("hskInfo").textContent=`${Oe(Yi[ni-1][2],Yi[ni-1][3])}\u3000Page ${wi+1} ${Oe("sur","of")} ${ro(ni)}\u3000${so(ni).length} ${Oe("sinogrammes","characters")}`,$("hskLevels").replaceChildren(),$("hskList").replaceChildren();for(let i of oo){let e=document.createElement("button");e.type="button";{let[t,n,s,r]=Yi[i-1];e.innerHTML=vf(i),e.title=Oe(s,r),e.setAttribute("aria-label",`${t} ${Oe(s,r)}`)}e.setAttribute("aria-pressed",String(i===ni)),e.onclick=()=>{ni=i,wi=0,pu(),pr(),$("hskLevels").children[oo.indexOf(i)].focus({preventScroll:!0})},$("hskLevels").append(e)}for(let i of Ym(ni,wi))$("hskList").append(makeCatalogueCard(i));measureCatalogue()}function makeCatalogueCard(i){let e=document.createElement("article"),t=wd(i),n=Ed(i);e.className="hskCard"+(ie?.hskBuilt.includes(i)?" built":""),e.dataset.hanzi=t[0];let s=n[1]?`<ruby>${Ia(n)}<rt>${Sa(n[1])}</rt></ruby>${t0(n)?`<span class="componentCaption">${hu(n)}</span>`:""}`:gf(n)+`<span class="componentCaption">${hu(n)}</span>`;e.innerHTML=GoldField.catalogueGlyph(t)+`<span class="decomp"><span data-part-tip="0" tabindex="0"><ruby>\u8279<rt>c\u01CEo</rt></ruby></span> + <span data-part-tip="${i}" tabindex="0">${s}</span></span>`;return e}let catalogueMeasureKey="";
function measureCatalogue(){
 const panel=$("hsk"),list=$("hskList"),fit=panel.querySelector(".panelFit");if(panel.hidden)return;
 const first=list.querySelector(".hskCard");if(!first)return;
 const width=first.offsetWidth, key=[An,innerWidth,innerHeight,width.toFixed(1),document.fonts.status].join(":");
 if(key===catalogueMeasureKey)return;catalogueMeasureKey=key;
 const measure=document.createElement("div");measure.className="catalogMeasure";measure.style.width=width+"px";panel.append(measure);
 let glyph=0,gloss=0,decomp=0;
 for(const id of oo.flatMap(stage=>so(stage))){
  const item=makeCatalogueCard(id);measure.append(item);
  glyph=Math.max(glyph,item.querySelector(".glyph-reading").getBoundingClientRect().height);
  gloss=Math.max(gloss,item.querySelector("small")?.getBoundingClientRect().height||0);
  decomp=Math.max(decomp,item.querySelector(".decomp")?.getBoundingClientRect().height||0);
 }
 measure.remove();glyph=Math.ceil(glyph)+2;gloss=Math.ceil(gloss)+2;decomp=Math.ceil(decomp)+2;
 panel.style.setProperty("--catalog-glyph",glyph+"px");panel.style.setProperty("--catalog-gloss",gloss+"px");panel.style.setProperty("--catalog-decomp",decomp+"px");panel.style.setProperty("--catalog-card-height",(glyph+gloss+decomp+18)+"px");
 fit.style.setProperty("--catalog-scale","1");
}
addEventListener("resize",()=>{catalogueMeasureKey="";if(!$("hsk").hidden)measureCatalogue()});
document.fonts.ready.then(()=>{catalogueMeasureKey="";if(!$("hsk").hidden)measureCatalogue()});
$("hskBtn").onclick=$("hskHome").onclick=Bb;$("hskClose").onclick=c0;$("hskRestart").onclick=()=>{Vn(),rn("menu")};$("hskPrev").onclick=()=>{wi>0&&(wi--,pu(),pr())};$("hskNext").onclick=()=>{wi+1<ro(ni)&&(wi++,pu(),pr())};$("hskExplore").onclick=()=>u0();$("hskClassic").onclick=()=>u0(!0);$("new").onclick=()=>a0(!0);$("resume").onclick=()=>a0(!1);$("menuBtn").onclick=()=>{Vn(),rn("menu")};$("bagBtn").onclick=()=>rn("bag");$("mapBtn").onclick=h0;$("bagClose").onclick=()=>{rn("ride"),$("bagBtn").focus({preventScroll:!0})};function Jl(){$("mapBtn").setAttribute("aria-expanded",String(Tn)),$("mapBtn").setAttribute("aria-label",Tn?Oe("Replier la carte","Collapse map"):Oe("D\xE9plier la carte","Expand map")),$("mapGlyph").textContent=Tn?"\u2212":"+",_s||($("mapBody").hidden=!Tn,$("mapBody").style.clipPath="")}function h0(){if(Ce!=="ride")return;let i=$("mapBody"),e=Tn,t=!i.hidden;_s&&(_s.cancel(),_s=null);let n=t?getComputedStyle(i).clipPath:"inset(0 0 100% 0)";if(Tn=!Tn,cf("map",Tn?"open":"closed"),Jt){Jl(),Tn&&su();return}i.hidden=!1;let s=Tn?"inset(0 0% 0 0)":"inset(0 0 100% 0)",r=e?n==="none"?"inset(0 0% 0 0)":n:"inset(0 0 100% 0)";_s=i.animate([{clipPath:r},{clipPath:s}],{duration:240,easing:"cubic-bezier(.36,.03,.20,1)",fill:"forwards"}),Jl(),Tn&&su();let o=_s;o.onfinish=()=>{o===_s&&(o.cancel(),_s=null,Jl())}}function Mf(){let i=document.querySelector("header").getBoundingClientRect().bottom+7;document.documentElement.style.setProperty("--map-top",i+"px"),document.documentElement.style.setProperty("--catalog-top",i+"px")}new ResizeObserver(Mf).observe(document.querySelector("header"));addEventListener("resize",Mf);Mf();for(let i of["fr","en"])$(i).onclick=()=>{An=i,cf("language",i),p0(),GoldField.refresh(),po()};$("clear").onclick=()=>{St=[-1,-1],Sn=-1,dr()};$("bagPrev").onclick=()=>{si--,dr()};$("bagNext").onclick=()=>{si++,dr()};function Jd(i,e){if(Ce!=="bag"||!fr(i))return;let t=tu(...St);St[e]=i,Sn=-1,i===0&&(ie.drag=!0);let n=tu(...St);if(qi(n)?ie.hskBuilt.includes(n)||ie.hskBuilt.push(n):n>=0&&(ie.composed|=1<<n),Vn(),dr(),$(["slot0","slot1"][e]).focus({preventScroll:!0}),n>=0&&n!==t&&!Jt){let s=$("results").querySelector('[data-result="'+n+'"]').getBoundingClientRect(),r=$("output").getBoundingClientRect(),o=document.createElement("span");o.className="ghost",o.textContent=Kl(n)[0],o.style.left=s.left+s.width*.5-16+"px",o.style.top=s.top+s.height*.5-23+"px",document.body.append(o),$("output").firstElementChild?.animate([{opacity:0},{opacity:0,offset:.75},{opacity:1}],{duration:500}),o.animate([{transform:"none",opacity:1},{transform:`translate(${r.left+r.width*.5-s.left-s.width*.5}px,${r.top+r.height*.5-s.top-s.height*.5}px)`,opacity:.95}],{duration:470,easing:"cubic-bezier(.2,.72,.25,1)"}).onfinish=()=>o.remove()}}function mu(){cancelAnimationFrame(Xd),Xd=0,$("assemblyCoach").hidden=!0}function iu(){if(mu(),Ce!=="bag"||!ie||hr||ie.composed||ie.hskBuilt.length)return;let i=St[0]===0?ho().find(n=>n!==0&&tu(0,n)>=0):0;if(i===void 0||Sn>=0)return;let e=$("inventory").querySelector('[data-piece="'+i+'"]'),t=$("slot"+(i===0?0:1));!e||!t||St[i===0?0:1]>=0||(Xd=requestAnimationFrame(()=>{if(Ce!=="bag"||!e.isConnected||Ti)return;let n=e.getBoundingClientRect(),s=t.getBoundingClientRect(),r=$("assemblyCoach");r.style.setProperty("--from-x",n.x+n.width/2+"px"),r.style.setProperty("--from-y",n.y+n.height/2+"px"),r.style.setProperty("--to-x",s.x+s.width/2+"px"),r.style.setProperty("--to-y",s.y+s.height/2+"px"),r.hidden=!1}))}function Ta(){if(!Ti)return;let i=Ti;Ti=null,i.ghost?.remove(),i.el.removeAttribute("data-dragging");for(let e of["slot0","slot1"])$(e).removeAttribute("data-drop-hover");i.el.hasPointerCapture?.(i.id)&&i.el.releasePointerCapture(i.id)}function kb(i,e){i.addEventListener("pointerdown",t=>{t.pointerType==="mouse"||!t.isPrimary||t.button!==0||Ti||(mu(),Ti={id:t.pointerId,piece:e,el:i,x:t.clientX,y:t.clientY,moved:!1},i.setPointerCapture(t.pointerId))}),i.addEventListener("pointermove",t=>{let n=Ti;if(!(!n||n.id!==t.pointerId)&&!(!n.moved&&Math.hypot(t.clientX-n.x,t.clientY-n.y)<8)){n.moved||(n.moved=!0,n.ghost=document.createElement("div"),n.ghost.className="touchPieceGhost",n.ghost.innerHTML=Ia(kn(e)),document.body.append(n.ghost),i.dataset.dragging=""),t.preventDefault(),n.ghost.style.left=t.clientX+"px",n.ghost.style.top=t.clientY+"px";for(let s of["slot0","slot1"]){let r=$(s),o=r.getBoundingClientRect();r.toggleAttribute("data-drop-hover",t.clientX>=o.left&&t.clientX<=o.right&&t.clientY>=o.top&&t.clientY<=o.bottom)}}}),i.addEventListener("pointerup",t=>{let n=Ti;if(!n||n.id!==t.pointerId)return;if(!n.moved){Ta();return}t.preventDefault(),Zg=performance.now()+350;let s=["slot0","slot1"].findIndex(r=>{let o=$(r).getBoundingClientRect();return t.clientX>=o.left&&t.clientX<=o.right&&t.clientY>=o.top&&t.clientY<=o.bottom});Ta(),s>=0?Jd(n.piece,s):iu()});for(let t of["pointercancel","lostpointercapture"])i.addEventListener(t,n=>{Ti?.id===n.pointerId&&(Ta(),iu())})}function dr(){mu();let i=tu(...St),e=hr&&St.every(r=>r<0)?Oe("Voici la cl\xE9 de l\u2019herbe \u8279. On reprend la recherche une fois la bourse referm\xE9e ?","Here is the grass radical \u8279. Shall we look for more once the pouch is closed?"):i>=0?Oe("Sinogramme compos\xE9. Tes composants restent disponibles.","Character built. You can reuse your components."):St.every(r=>r>=0)?Oe("Ces deux composants ne forment pas un sinogramme ici.","These two components do not form a character here."):!ie.drag&&ie.inventory&1?Oe("La cl\xE9 de l\u2019herbe se glisse dans la premi\xE8re case \u2192. Deux touchers (cl\xE9, puis case) conviennent aussi.","The grass radical fits in the first slot \u2192 by dragging it, or tapping it and then the slot."):Oe("Chaque composant se glisse dans une case, ou se place en touchant le composant puis la case.","Each component can be dragged to a slot, or placed by tapping the component and then its slot.");$("hint").textContent=e,Ct("examplesLabel","Sinogrammes \xE0 former","Characters to build"),Ct("inventoryLabel","Composants disponibles","Available components"),!hr&&i<0&&ho().length>0&&(Sn>=0?$("hint").textContent=Oe("Un toucher sur une case vide y place le composant choisi.","A tap on an empty slot places the selected component."):St[0]===0&&St[1]<0&&($("hint").textContent=ho().length>1?Oe("Un deuxi\xE8me composant peut se glisser dans la case restante.","A second component can go into the remaining slot."):Oe("Un autre composant dor\xE9 nous attend dans l\u2019oasis. On pourra ensuite rouvrir la bourse.","Another golden component awaits in the oasis. Then we can reopen the pouch."))),$("inventory").replaceChildren(),$("results").replaceChildren();let t=(i0()||Dd.map((r,o)=>o)).slice(0,6);i>=0&&!t.includes(i)&&(t.length===6&&t.pop(),t.push(i));for(let r of t){let o=Kl(r),a=document.createElement("div");a.dataset.result=r,a.setAttribute("draggable","false"),a.className="tile"+((qi(r)?ie.hskBuilt.includes(r):ie.composed&1<<r)?" match":""),a.innerHTML=_a(o)+ya(o),$("results").append(a)}let n=ho(),s=Math.max(0,Math.ceil(n.length/7)-1);si=Math.min(s,Math.max(0,si)),Fn($("bagPager"),s>0),$("bagPageInfo").textContent=`Page ${si+1} ${Oe("sur","of")} ${s+1}\u3000${n.length} ${Oe("composants","components")}`,$("bagPrev").disabled=si===0,$("bagNext").disabled=si>=s;for(let r of n.slice(si*7,si*7+7)){if(!fr(r))continue;let o=kn(r),a=document.createElement("div"),c=document.createElement("button");a.className="tile inventoryTile",c.className="tilePick",c.draggable=!0,c.dataset.piece=r,c.dataset.partTip=r,c.setAttribute("aria-pressed",r===Sn),c.innerHTML=_a(o),c.onclick=()=>{performance.now()<Zg||(Sn=Sn===r?-1:r,dr(),$("inventory").querySelector('[data-piece="'+r+'"]')?.focus({preventScroll:!0}))},c.ondragstart=l=>{if(Ti){l.preventDefault();return}l.dataTransfer.effectAllowed="copy",l.dataTransfer.setData("text/plain",String(r))},kb(c,r),a.append(c),a.insertAdjacentHTML("beforeend",ya(o)),$("inventory").append(a)}for(let r=0;r<2;r++){let o=$("slot"+r);$("slot"+r+"Voice").innerHTML=St[r]<0?"":ya(kn(St[r])),o.innerHTML=St[r]<0?r===0&&!ie.drag&&ie.inventory&1?"\u21B3":"\uFF0B":_a(kn(St[r])),St[r]>=0?o.dataset.partTip=St[r]:delete o.dataset.partTip,o.setAttribute("aria-label",Oe("Case ","Slot ")+(r+1)+(St[r]>=0?" "+kn(St[r])[0]:"")),o.classList.toggle("active",Sn>=0&&St[r]<0),o.onclick=()=>{Sn>=0?Jd(Sn,r):St[r]>=0&&(St[r]=-1,dr())},o.ondragover=a=>{a.preventDefault(),a.dataTransfer.dropEffect="copy"},o.ondrop=a=>{a.preventDefault();let c=a.dataTransfer.getData("text/plain");/^\d{1,3}$/.test(c)&&Jd(Number(c),r)}}$("output").innerHTML=i>=0?_a(Kl(i))+ya(Kl(i)):"?",$("clear").disabled=St.every(r=>r<0)&&Sn<0,pr(),iu()}function mapLegendCount(count){
 const el=$("mapLegend"),lang=An==="fr"?"fr":"en";
 if(el.dataset.lang!==lang){el.dataset.lang=lang;el.innerHTML=lang==="fr"?'<span class="mapGoldLine">Or : <span class="mapCount"></span> composants à trouver</span><span class="mapWhiteLine">Blanc : toi</span>':'<span class="mapGoldLine">Gold: <span class="mapCount"></span> components to find</span><span class="mapWhiteLine">White: you</span>';}
 const n=el.querySelector(".mapCount");if(n.textContent!==String(count))n.textContent=count;
}
function su(){let i=$("mapCanvas"),e=i.getContext("2d"),t=a=>27+(a+4)*8,n=a=>38+(a+12)*11;Zl=[ie.x,ie.z,ie.h],e.clearRect(0,0,i.width,i.height),e.fillStyle="#426049",e.fillRect(7,7,i.width-14,i.height-14),e.fillStyle="#a78861";for(let[a,c,l,u]of Rd)e.fillRect(t(c),n(a),t(u)-t(c),n(l)-n(a));e.fillStyle="#71543c";for(let[a,c,l,u]of[...Id,...Ol])e.fillRect(t(c),n(a),t(u)-t(c),n(l)-n(a));e.fillStyle="#65a19a",e.fillRect(t(-4),n(2.8),t(53)-t(-4),8);let s=(a,c,l,u)=>{e.beginPath(),e.arc(t(c),n(a),l,0,Math.PI*2),e.fillStyle=u,e.fill()};for(let[a,c]of Bl)s(a,c,3,"#254535");let r=_t.filter(ai),o=_t[Kt];for(const marker of r){if(marker.i===Kt)continue;const x=t(marker.z),y=n(marker.x),g=e.createRadialGradient(x-1.6,y-2,0,x,y,8);g.addColorStop(0,"#fff6b8");g.addColorStop(.40,"#ffc52b");g.addColorStop(1,"#b97913");e.save();e.beginPath();e.arc(x,y,7.5,0,Math.PI*2);e.fillStyle=g;e.fill();e.lineWidth=1.2;e.strokeStyle="#ffdf68";e.stroke();e.restore()}o&&ai(o)&&GoldField.map(e,t(o.z),n(o.x)),mapLegendCount(r.length),s(ie.x,ie.z,6,"#fff6dc"),e.strokeStyle="#fff6dc",e.lineWidth=3,e.beginPath(),e.moveTo(t(ie.z),n(ie.x)),e.lineTo(t(ie.z)+Math.cos(ie.h)*15,n(ie.x)+Math.sin(ie.h)*15),e.stroke(),e.fillStyle="#ffe9c3",e.font="20px \"Visd Oasis Characters\",system-ui",e.fillText(Oe("Entr\xE9e","Entrance"),24,190),e.fillText(Oe("S\xE9choir","Drying house"),t(19),28)}var d0=`
float hash(vec3 p){p=fract(p*0.3183099+vec3(.11,.37,.73));p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float grain(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+1.),f.x),f.y),f.z);}
`,mg={Earth:10451285,Dust:11044707,Clay:11763540,ClayLight:12684898,ClayDark:9988164,Mortar:7952962,Wood:6242858,WoodLight:9004094,TreeBark:7491900,LeafDeep:4216873,LeafOlive:6322741,LeafSun:8754491,VineLeafDeep:3759146,VineLeafJade:5470768,VineLeafSun:8229945},vs={value:0},f0={};async function zb(){let i=new Bs;await Promise.all(["soil","adobe","timber","bark"].map(async e=>{let t=await i.loadAsync(df+e+".jpg");t.wrapS=t.wrapT=fi,t.anisotropy=Math.min(qt?2:6,nn.capabilities.getMaxAnisotropy()),f0[e]=t}))}var Hl={leaves:0,stems:0,minRaised:1/0};function removeCourtyardShelter(root){
  // The bare reed canopy over the two courtyard trees is not the main grape
  // trellis or raisin drying rack. Remove its six supports, three beams and
  // narrow roof slats as complete connected meshes, never the natural trees.
  root.updateWorldMatrix(true,true);
  const omit=[],stats={posts:0,beams:0,slats:0};root.traverse(mesh=>{
    if(!mesh.isMesh||!/^Oasis_(?:Wood|WoodLight|Vine___-2_[12])$/.test(mesh.name))return;
    const geo=mesh.geometry,positions=geo.attributes.position,indices=geo.index?.array;if(!indices)return;
    const n=positions.count,parents=Int32Array.from({length:n},(_,i)=>i),weld=new Map,boxes=new Map,v=new I;
    function find(i){while(parents[i]!==i){parents[i]=parents[parents[i]];i=parents[i]}return i}
    function join(i,j){i=find(i);j=find(j);if(i!==j)parents[j]=i}
    for(let i=0;i<n;i++){v.fromBufferAttribute(positions,i);const k=[v.x,v.y,v.z].map(x=>Math.round(x*1e5)).join(':');if(weld.has(k))join(i,weld.get(k));else weld.set(k,i)}
    for(let i=0;i<indices.length;i+=3){join(indices[i],indices[i+1]);join(indices[i],indices[i+2])}
    for(let i=0;i<n;i++){const id=find(i);let box=boxes.get(id);if(!box){box=new en;boxes.set(id,box)}box.expandByPoint(v.fromBufferAttribute(positions,i).applyMatrix4(mesh.matrixWorld))}
    const remove=new Set();
    for(const [id,box] of boxes){
      const c=box.getCenter(new I),sz=box.getSize(new I),station=[13.2,17.1,21].some(z=>Math.abs(c.z+z)<.12);
      if(mesh.name==="Oasis_Wood"&&station&&[-9.6,-11.3].some(x=>Math.abs(c.x-x)<.12)&&sz.y>2.2&&sz.y<2.6){remove.add(id);stats.posts++}
      else if(mesh.name==="Oasis_WoodLight"&&station&&Math.abs(c.x+10.45)<.12&&c.y>2.3&&sz.x>1.8&&sz.x<2.2){remove.add(id);stats.beams++}
      else if(mesh.name.startsWith("Oasis_Vine___-2_")&&Math.abs(c.x+10.45)<.18&&c.z>-21.5&&c.z<-12.5&&c.y>2.25&&sz.x>1.8&&sz.x<2.25&&sz.z<.15){remove.add(id);stats.slats++}
    }
    if(!remove.size)return;
    const kept=[];for(let i=0;i<indices.length;i+=3){if(!remove.has(find(indices[i])))kept.push(indices[i],indices[i+1],indices[i+2])}
    if(!kept.length){omit.push(mesh);return}
    const filtered=geo.clone();filtered.setIndex(kept);filtered.computeBoundingBox();filtered.computeBoundingSphere();mesh.geometry=filtered;
  });for(const mesh of omit)mesh.removeFromParent();root.userData.courtyardShelterRemoved=stats;
}
function installFriendshipTrees(root,model){
  if(!model)return;
  // Only the two old trees under the removed bare reed canopy are replaced.
  // Keep the remaining oasis trees, herbs, grape trellises and irrigation.
  const remove=[];
  root.traverse(mesh=>{
    if(!mesh.isMesh)return;
    const name=mesh.name;
    if(/^Oasis_(?:TreeBark|VineLeafDeep|VineLeafJade|VineLeafSun)___-2_[12]$/.test(name)){remove.push(mesh);return;}
    if(!/^Oasis_HerbStem___-2_[12]$/.test(name))return;
    const geo=mesh.geometry,p=geo.attributes.position,idx=geo.index?.array;if(!idx)return;
    const keep=[],v=new I;
    for(let i=0;i<idx.length;i+=3){
      const high=[idx[i],idx[i+1],idx[i+2]].every(k=>v.fromBufferAttribute(p,k).applyMatrix4(mesh.matrixWorld).y>.86);
      if(!high)keep.push(idx[i],idx[i+1],idx[i+2]);
    }
    if(!keep.length){remove.push(mesh);return;}
    const filtered=geo.clone();filtered.setIndex(keep);filtered.computeBoundingSphere();mesh.geometry=filtered;
  });
  const group=new Vt;group.name="Poplar and willow friendship garden";
  // A single rigid placement preserves the original two-tree spacing, roots and cord.
  model.name="Friendship poplar and willow";model.scale.setScalar(4.8);model.rotation.y=1.25+Math.PI/3;model.position.set(-9.65,-.105,-13.50);group.add(model);
  root.add(group);group.updateWorldMatrix(true,true);
  const a=model.getObjectByName("PoplarTrunk"),b=model.getObjectByName("WillowTrunk");
  if(!a||!b){group.removeFromParent();return;}
  for(const old of remove){old.removeFromParent();const ix=fo.indexOf(old);if(ix>=0)fo.splice(ix,1);const j=hf.findIndex(entry=>entry[0]===old);if(j>=0)hf.splice(j,1);old.geometry.dispose();}
  const pa=a.getWorldPosition(new I),pb=b.getWorldPosition(new I);
  const soilMeshes=[];root.traverse(o=>{if(o.isMesh&&/^Oasis_(Earth|Dust)/.test(o.name))soilMeshes.push(o);});
  const groundRay=new Gs(),down=new I(0,-1,0),groundOrigin=new I;
  function groundY(x,z){groundOrigin.set(x,1.3,z);groundRay.set(groundOrigin,down);groundRay.far=2;const hit=groundRay.intersectObjects(soilMeshes,false)[0];return hit?hit.point.y:.015;}
  // Small soft contact shadows are projected onto the actual ground rather than
  // a hovering flat plane; dark soil fades narrowly around visible root flares.
  const cc=document.createElement("canvas");cc.width=cc.height=96;const cx=cc.getContext("2d");const grad=cx.createRadialGradient(48,48,3,48,48,48);grad.addColorStop(0,"rgba(56,36,19,.62)");grad.addColorStop(.31,"rgba(60,40,22,.39)");grad.addColorStop(.67,"rgba(72,49,26,.14)");grad.addColorStop(1,"rgba(72,49,26,0)");cx.fillStyle=grad;cx.fillRect(0,0,96,96);
  const ctex=new Fs(cc);ctex.colorSpace=vt;
  const cm=new cn({map:ctex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  function contactPatch(x,z,r){
    const v=[],uv=[],ix=[],N=7;for(let j=0;j<=N;j++)for(let k=0;k<=N;k++){const u=k/N,w=j/N,xx=x+(u-.5)*2*r,zz=z+(w-.5)*2*r;v.push(xx,groundY(xx,zz)+.008,zz);uv.push(u,1-w);}
    for(let j=0;j<N;j++)for(let k=0;k<N;k++){const i=j*(N+1)+k;ix.push(i,i+N+1,i+1,i+1,i+N+1,i+N+2);}
    const geo=new ht;geo.setAttribute("position",new tt(v,3));geo.setAttribute("uv",new tt(uv,2));geo.setIndex(ix);geo.computeVertexNormals();const mesh=new ut(geo,cm);mesh.name="Root contact soil shading";mesh.renderOrder=3;group.add(mesh);
  }
  contactPatch(pa.x,pa.z,.91);contactPatch(pb.x,pb.z,.91);
  for(let i=1;i<5;i++){const f=i/5;contactPatch(je.lerp(pa.x,pb.x,f),je.lerp(pa.z,pb.z,f),.23);}

  Bl.splice(0,2,[pa.x,-pa.z,.62],[pb.x,-pb.z,1.28]);
  // Low connecting roots and cord must not be crossed by the cart.
  for(let k=1;k<7;k++){const f=k/7;Sb.push([je.lerp(pa.x,pb.x,f),-je.lerp(pa.z,pb.z,f)])}
  model.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;
    const mats=Array.isArray(o.material)?o.material:[o.material];
    for(const m of mats){if(m.map)m.map.anisotropy=Math.min(qt?2:6,nn.capabilities.getMaxAnisotropy());if(/leaf tissue/.test(m.name)){m.emissive.setHex(/Willow/.test(m.name)?0x6a873e:0x739743);m.emissiveIntensity=.20;}}
    if(/trunks/i.test(o.name+" "+(o.parent?.name||"")))fo.push(o);
  });
  // A small earthen irrigation run along the courtyard wall, not a trunk in water.
  const strip=new Vt;strip.name="Shallow garden irrigation run";strip.position.set(-11.30,0,-12.55);
  const stone=new Nt({color:0x9b8061,roughness:.92}),wet=new Nt({color:0x5d4931,roughness:.96}),water=new Nt({color:0x7daba0,roughness:.38,metalness:.08,transparent:true,opacity:.88});
  function channelPart(w,h,d,x,y,z,mat,n){const o=new ut(new Kn(w,h,d),mat);o.position.set(x,y,z);o.name=n;o.receiveShadow=true;strip.add(o);}
  channelPart(.43,.055,2.38,0,.022,0,wet,"Moist clay irrigation bed");
  channelPart(.25,.023,2.14,0,.052,0,water,"Shallow irrigation water");
  for(const x of [-.175,.175])channelPart(.075,.075,2.29,x,.050,0,stone,"Low irrigation bank");
  for(const z of [-1.12,1.12])channelPart(.43,.075,.08,0,.05,z,stone,"Irrigation end stone");
  group.add(strip);group.updateWorldMatrix(true,true);
  root.userData.friendshipGarden={originalTreesRemoved:remove.length,anchors:[pa.toArray(),pb.toArray()],distance:pa.distanceTo(pb),preservedModelSpacing:true};
}

function Vb(i){i.updateWorldMatrix(!0,!0);let e=/^Oasis_VineLeaf(?:Deep|Jade|Sun)___-2_[1-6]$/,t=/^Oasis_(?:Vine|VineStem)___-2_[1-6]$/,n=[],s=[],r=[],o=new I,a=new I,c=new ze;i.traverse(u=>{u.isMesh&&(e.test(u.name)?n.push(u):t.test(u.name)&&s.push(u))});function l(u,h){for(let[d,f]of[[0,0],[-.2,0],[.2,0],[0,-.2],[0,.2],[-.18,-.18],[.18,.18]])for(let g of[0,Math.PI/2,Math.PI,-Math.PI/2])if(er(u+d,-h+f,g))return!0;return!1}for(let u of n){let h=u.geometry.clone(),d=h.attributes.position,f=d.count,g=h.index?.array;if(!g)continue;let x=Int32Array.from({length:f},(_,w)=>w),m=_=>{for(;x[_]!==_;)x[_]=x[x[_]],_=x[_];return _},p=(_,w)=>{_=m(_),w=m(w),_!==w&&(x[w]=_)};for(let _=0;_<g.length;_+=3)p(g[_],g[_+1]),p(g[_+1],g[_+2]);let y=new Map;for(let _=0;_<f;_++){let w=m(_),A=y.get(w)||[];A.push(_),y.set(w,A)}c.copy(u.matrixWorld).invert();let v=!1;for(let _ of y.values()){let w=1/0,A=-1/0,E=1/0,R=-1/0,b=1/0,S=-1/0;for(let O of _)o.fromBufferAttribute(d,O).applyMatrix4(u.matrixWorld),w=Math.min(w,o.y),A=Math.max(A,o.y),E=Math.min(E,o.x),R=Math.max(R,o.x),b=Math.min(b,o.z),S=Math.max(S,o.z);if(w>=2.06||A<1.3)continue;let L=(E+R)*.5,N=(b+S)*.5;if(L>-3||!l(L,N))continue;let U=2.06-w;r.push({x:L,z:N,dy:U,y:w,r:Math.max(.14,(R-E+S-b)*.28)});for(let O of _)o.fromBufferAttribute(d,O).applyMatrix4(u.matrixWorld),o.y+=U,a.copy(o).applyMatrix4(c),d.setXYZ(O,a.x,a.y,a.z);Hl.leaves++,Hl.minRaised=Math.min(Hl.minRaised,w+U),v=!0}v?(d.needsUpdate=!0,h.computeBoundingBox(),h.computeBoundingSphere(),u.geometry=h):h.dispose()}for(let u of s){let h=u.geometry.clone(),d=h.attributes.position;c.copy(u.matrixWorld).invert();let f=!1;for(let g=0;g<d.count;g++){if(o.fromBufferAttribute(d,g).applyMatrix4(u.matrixWorld),o.y<.64||o.y>2.65)continue;let x=0;for(let m of r){let p=Math.hypot(o.x-m.x,o.z-m.z);if(p>m.r+.24)continue;let y=1-je.smoothstep(p,m.r*.72,m.r+.24),v=je.smoothstep(o.y,.64,Math.max(1.02,m.y-.05));x=Math.max(x,m.dy*y*v)}x<.001||(o.y+=x,a.copy(o).applyMatrix4(c),d.setXYZ(g,a.x,a.y,a.z),Hl.stems++,f=!0)}f?(d.needsUpdate=!0,h.computeVertexNormals(),h.computeBoundingBox(),h.computeBoundingSphere(),u.geometry=h):h.dispose()}}function gg(i,e){if(!i.isMesh)return;if(!e&&/^Oasis_Mtn/.test(i.name)){i.visible=!1;return}let t=i.name.split("___")[0].split("_").at(-1).replace(/\.\d+$/,""),n=/Leaf|Herb|Grass/.test(t),s=/Earth|Dust|Clay|Mortar|TreeBark|Wood|Stone|Terracotta/.test(t),r=t==="TreeBark",o=/Wood/.test(t),a=n&&i.geometry.hasAttribute("uv"),c=r?"bark":o?"timber":/Earth|Dust/.test(t)?"soil":"adobe",l=!e&&t==="BlueWood",u=o&&e&&i.geometry.hasAttribute("uv"),h=!e&&/^(Clay|ClayLight|ClayDark|Mortar)$/.test(t);if(i.castShadow=!e&&!/Earth|Dust|Grass|Water|Fur|Berry|Raisin|Wild|Herb|VineStem/.test(t),i.receiveShadow=!0,!e&&/Leaf|Herb|Wild|Berry|Raisin|VineStem/.test(t)&&(i.geometry.computeBoundingSphere(),hf.push([i,i.geometry.boundingSphere.center.clone().applyMatrix4(i.matrixWorld),/Raisin|Herb|Wild/.test(t)?qt?18:22:qt?26:32])),(n||/Fur/.test(t))&&(i.material.side=Ft),mg[t]&&i.material.color.setHex(mg[t]),n&&(i.material.emissive.copy(i.material.color),i.material.emissiveIntensity=.14,i.material.roughness=.74),/Berry/.test(t)&&(i.material.roughness=.46),!e&&!/Mtn|Water|Leaf|Grass|Herb|Wild|Berry|Raisin|VineStem|Earth|Dust/.test(t)&&fo.push(i),e&&!/Fur/.test(t)&&fo.push(i),a||s){let d=i.material.clone();s&&(d.roughness=c==="soil"?.97:c==="adobe"?.92:l?.75:.83,d.metalness=0),i.material=d,d.customProgramCacheKey=()=>[a,s,c,u,h,l].join("-"),d.onBeforeCompile=f=>{f.uniforms.timeOasis=vs,s&&(f.uniforms.surfaceDetail={value:f0[c]}),f.vertexShader=`varying vec3 vMesh; varying vec3 vFace; varying vec2 vWeave; uniform float timeOasis;
`+f.vertexShader,f.vertexShader=f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       vMesh=position;vFace=normal;vWeave=uv;
       ${a?"float weight=clamp(uv.y,0.0,1.0);transformed.x += weight*weight*(sin(timeOasis*1.35+position.z*.48+position.x*.9)*.020+sin(timeOasis*3.0+position.y*4.)*.009);transformed.z+=weight*.010*sin(timeOasis*1.21+position.z*.73);":""}`);let g=l?"vMesh.zy*vec2(2.42,.84)+vec2(.24,vMesh.z*.12)":u?"vec2(vWeave.y*.8,vWeave.x*.62)":r?"vec2(vMesh.x+vMesh.z, vMesh.y*.37)*1.5":c==="soil"?"vMesh.xz*.87":o?"(uFace.y>.70? vMesh.xz : (uFace.x>uFace.z?vMesh.zy:vMesh.xy))*vec2(.80,.65)":"(uFace.y>.70? vMesh.xz : (uFace.x>uFace.z?vMesh.zy:vMesh.xy))*1.12";f.fragmentShader=`varying vec3 vMesh; varying vec3 vFace; varying vec2 vWeave;${s?" uniform sampler2D surfaceDetail;":""}
`+f.fragmentShader,f.fragmentShader=f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
         ${s?`vec3 uFace=abs(normalize(vFace));vec2 uvFine=${g};
          float baseGrain=texture2D(surfaceDetail,uvFine).r;
          float microGrain=${qt?"baseGrain":"texture2D(surfaceDetail,uvFine*3.48+vec2(.13,.41)).r"};
          float landTone=texture2D(surfaceDetail,uvFine*.34+vec2(.21,.56)).r;
          float surfaceHeight=mix(baseGrain,microGrain,.37);
          diffuseColor.rgb *= (.64+.58*surfaceHeight+.18*landTone);
          diffuseColor.rgb *= mix(vec3(.94,.97,1.02),vec3(1.055,1.01,.935),smoothstep(.2,.8,landTone));
          ${l?`float board = floor((vMesh.z+72.10)/.17);
          float uneven = .5+.5*sin(board*2.39+.6);
          float floorWear=1.-smoothstep(.06,.42,vMesh.y);
          float chipSignal=landTone*.51+baseGrain*.49-floorWear*.17;
          float woodShowing=1.-smoothstep(.24,.38,chipSignal);
          vec3 wornTurquoise=mix(vec3(.021,.079,.077),vec3(.061,.155,.137),uneven);
          wornTurquoise *= .61+.81*surfaceHeight;
          diffuseColor.rgb=mix(wornTurquoise,vec3(.142,.088,.048)*(.50+surfaceHeight),woodShowing*.74);
          `:""}
          float surfaceBump = (surfaceHeight-.5)*${r?".020":c==="soil"?".017":o?".011":".018"}${h?"*(1.0-smoothstep(0.010,0.038,length(fwidth(uvFine))))":""};`:""}
         ${a?`float offset=vWeave.x-.5;
          float midrib=exp(-abs(offset)*34.);
          float lateral=pow(.5+.5*cos((vWeave.y-abs(offset)*.78)*46.),12.);
          float lobes=.92+.11*sin(vWeave.y*6.4+vMesh.x*.60+vMesh.z*1.03);
          diffuseColor.rgb *= lobes*(.96+.12*midrib+.13*lateral);
          diffuseColor.rgb+=vec3(.034,.042,.005)*smoothstep(.28,.92,vWeave.y);`:""}`),s&&(f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
       vec3 detailDX=dFdx(-vViewPosition);vec3 detailDY=dFdy(-vViewPosition);
       vec3 detailRX=cross(detailDY,normal);vec3 detailRY=cross(normal,detailDX);
       float detailDet=dot(detailDX,detailRX)*faceDirection;
       vec3 grad=sign(detailDet)*(dFdx(surfaceBump)*detailRX+dFdy(surfaceBump)*detailRY);
       if(abs(detailDet)>0.00000005)normal=normalize(normal-clamp(grad/abs(detailDet),vec3(-.25),vec3(.25)));
     `))}}}var Hb=new Gt({transparent:!0,depthWrite:!1,blending:ea,vertexShader:"void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(11./max(.7,-p.z),1.2,5.);}",fragmentShader:"void main(){float a=1.-smoothstep(.0,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(1.,.69,.27,a*.67);}"});function Gb(i,e,t,n,s){let r=i.geometry.attributes.position,o=n<20?.69:.52;for(let a=0;a<r.count;a++){let c=(a/r.count+vs.value*.55)%1,l=a*2.39+s+vs.value*.7,u=.025+c*.075;r.setXYZ(a,e+Math.cos(l)*u,o+c*Math.max(.09,t-o-.07),-n+Math.sin(l)*u)}r.needsUpdate=!0}function Wb(i){let e=new Vt,t=document.createElement("canvas");t.width=512,t.height=380;let n=new Fs(t);n.colorSpace=vt,n.anisotropy=4;let s=new cn({map:n,alphaTest:.16,side:Ft}),r=new ut(new Bi(1.08,.8),s);e.add(r),Wt.add(e);let o=i===Kt?null:new Jn(new ht().setAttribute("position",new st(new Float32Array(24),3)),Hb);o&&(o.visible=!1,o.frustumCulled=!1,Wt.add(o)),_t.push({g:e,c:t,tex:n,plane:r,jarTrail:o,i,x:0,z:0,bump:0})}function worldGloss(c,text,size=43){
 const chunks=String(text).match(/\p{Script=Han}+|[^\p{Script=Han}]+/gu)||[];
 const font=(part,scale)=>"600 "+Math.round(size*scale*(/\p{Script=Han}/u.test(part)?1.25:1))+"px \"Visd Oasis Characters\",system-ui";
 const measure=scale=>chunks.map(part=>{c.font=font(part,scale);return c.measureText(part).width});let scale=1,widths=measure(scale),total=widths.reduce((a,b)=>a+b,0);
 if(total>480){scale=480/total;widths=measure(scale);total=widths.reduce((a,b)=>a+b,0)}
 let x=256-total/2;c.save();c.textAlign="left";c.textBaseline="middle";c.lineJoin="round";c.fillStyle="#fff6de";c.strokeStyle="#392a19";
 for(let i=0;i<chunks.length;i++){let part=chunks[i],han=/\p{Script=Han}/u.test(part);c.font=font(part,scale);c.lineWidth=han?2.1:3.2;c.strokeText(part,x,321);c.fillText(part,x,321);x+=widths[i];}
 c.restore();
}
function p0(){for(let i of _t){let{i:e,c:t,tex:n}=i,s=La(e);if(s===void 0)continue;let r=kn(s),o=t.getContext("2d",{willReadFrequently:!0});o.clearRect(0,0,t.width,t.height),o.textAlign="center",o.textBaseline="middle";let a=r[0].includes("/")||r[0].includes("|"),c=r[0].includes("/"),l=a?r[0].split(/[\/|]/):[r[0]];o.font=`${a?116:214}px "Visd Oasis Characters","Visd Oasis Kai","PingFang SC",sans-serif`;let u=o.createLinearGradient(0,89,0,278);u.addColorStop(0,"#ffecb3"),u.addColorStop(.31,"#ebac55"),u.addColorStop(.48,"#ffe5ac"),u.addColorStop(.55,"#c78a42"),u.addColorStop(.93,"#f1bd76"),o.lineWidth=7,o.strokeStyle="#55351c",o.fillStyle=u;for(let[y,v]of l.entries()){let _=a&&!c?256+(y-.5)*122:256,w=c?189+(y-.5)*103:188,A=pa[r[4]];if(A){let{cx:E,cy:R,scale:b}=A,S=qg[r[4]];o.save(),o.translate(_,w),o.scale(b,-b),o.translate(-E,-R),o.lineJoin="round",o.lineWidth=7/b,o.stroke(S),o.fill(S),o.restore()}else o.strokeText(v,_,w),o.fillText(v,_,w)}if(o.lineWidth=4,o.fillStyle="#ffedcc",o.font="bold 57px \"Visd Oasis Characters\",system-ui",o.strokeText(Sa(r[1]),256,48),o.fillText(Sa(r[1]),256,48),r[1]&&!mutedAll){let y=256+o.measureText(Sa(r[1])).width/2+20,v=27;o.save(),o.translate(y,v),o.scale(1.7,1.7),o.lineCap="round",o.lineJoin="round",o.fillStyle="#7ed9ff",o.strokeStyle="#17374e",o.lineWidth=2.9,o.beginPath(),o.moveTo(3,9),o.lineTo(3,15),o.lineTo(7,15),o.lineTo(12,19),o.lineTo(12,5),o.lineTo(7,9),o.closePath(),o.stroke(),o.fill(),o.beginPath(),o.moveTo(15,9),o.quadraticCurveTo(20,12,15,15),o.moveTo(18,6.6),o.quadraticCurveTo(25,12,18,17.4),o.lineWidth=3.7,o.stroke(),o.strokeStyle="#7ed9ff",o.lineWidth=1.95,o.stroke(),o.restore(),i.voice=[(y-8)/512,(y+51)/512,(v-13)/380,(v+49)/380]}else i.voice=null;let h=hu(r);worldGloss(o,h,46),n.needsUpdate=!0;let d=106,f=84,g=300,x=220,m=o.getImageData(d,f,g,x).data,p=[];for(let y=2;y<x;y+=7)for(let v=2;v<g;v+=7)m[(y*g+v)*4+3]>175&&p.push([((v+d)/t.width-.5)*1.08,(.5-(y+f)/t.height)*.8]);i.strokeSeeds=Array.from({length:36},(y,v)=>p.length?p[Math.floor(Ye((v+1)*32+e*173)*p.length)]:[0,0])}}function Xb(){ug=new Gt({uniforms:{timeOasis:vs},side:Ft,vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vP;uniform float timeOasis;${d0}
 void main(){float b=grain(vec3(vP.x*31.,vP.y*3.7-timeOasis*.40,1.));float w=sin(vP.y*9.+b*1.9+timeOasis*2.5);
 float glow=smoothstep(.85,1.,w)*(.08+.27*b);float shore=smoothstep(.17,.33,abs(vP.x));
 vec3 c=mix(vec3(.135,.315,.29),vec3(.32,.54,.50),b)+glow*vec3(.70,1.0,.95);
 c=mix(c,vec3(.238,.287,.222),shore);gl_FragColor=vec4(c,1.0);}
 `});let i=new ut(new Bi(.63,88),ug);i.rotation.x=-Math.PI*.5,i.position.set(3.075,-.09,-21),Wt.add(i)}var qb=new I(0,2.04,0),xg=-.25,ys=null,tr=null,Od=null,wa=null,ji="rest",Un=0,_g=0,jd=0,yg=90+60*Math.random(),vg=45+45*Math.random(),Aa=null,Qi="rest",ti=0,Bd=0,Qd=0;function refineSeatedKnees(root,clip){
  // Turn both thighs slightly inward around the cart's vertical axis.
  // Modify the authored pose keys once, preserving all long rest/bend timing
  // and seated height, rather than applying a cumulative per-frame rotation.
  for(const [side,angle] of [["Left",-.035],["Right",.035]]){
    const bone=root.getObjectByName(side+"_UpperLeg"),track=clip.tracks.find(t=>t.name===side+"_UpperLeg.quaternion");
    if(!bone?.parent||!track)continue;
    const axis=new I(0,1,0).applyQuaternion(et.getWorldQuaternion(new ot())).applyQuaternion(bone.parent.getWorldQuaternion(new ot()).invert()).normalize();
    const inward=new ot().setFromAxisAngle(axis,angle),q=new ot();
    for(let k=0;k<track.values.length;k+=4){q.fromArray(track.values,k).premultiply(inward).normalize().toArray(track.values,k);}
  }
}
function Yb(i,e){let t=e.find(o=>o.name==="Turpan_Seat_Relax_And_Bend");if(!t)throw Error("Missing seated passenger base pose");Od=new hs(i),Od.clipAction(t).play(),Od.setTime(0),i.updateWorldMatrix(!0,!0);Od.setTime(0),i.updateWorldMatrix(!0,!0);let n=t.tracks.filter(o=>/^(Left|Right)_(?!Eye)/.test(o.name));if(!n.length)return;let s=new yi("Turpan seated limb movement",t.duration,n);jd=s.duration,wa=new hs(i),wa.clipAction(s).play(),wa.setTime(0);let r=e.find(o=>o.name==="Turpan_Seat_Rest_Hand");if(r){let o=r.tracks.filter(a=>/^(Left|Right)_(?:Shoulder|UpperArm|LowerArm|Hand|Thumb|Index|Middle|Ring|Pinky)/.test(a.name));if(o.length){let a=new yi("Turpan seated hand support",r.duration,o);Qd=a.duration,Aa=new hs(i),Aa.clipAction(a).play(),Aa.setTime(0)}}}function $b(i){if(!wa||Jt||Ce!=="ride")return;if(Aa&&ji==="rest"){ti+=i;let t=Bd;if(Qi==="rest"&&ti>=32&&Un<90&&(ti=0,Qi="supporting"),Qi==="supporting"&&(t=Qd*.5*Math.min(1,ti/5),ti>=5&&(Qi="supported",ti=0)),Qi==="supported"&&ti>=19&&(Qi="returning",ti=0),Qi==="returning"&&(t=Qd*(.5+.5*Math.min(1,ti/5)),ti>=5&&(t=0,Qi="rest",ti=-38)),Qi!=="rest"||Math.abs(t-Bd)>1e-4){Bd=t,Aa.setTime(t);return}}Un+=i;let e=_g;ji==="rest"&&Un>=yg&&(ji="bending",Un=0),ji==="bending"&&(e=jd*.5*Math.min(1,Un/4.5),Un>=4.5&&(ji="bent",Un=0)),ji==="bent"&&Un>=vg&&(ji="extending",Un=0),ji==="extending"&&(e=jd*(.5+.5*Math.min(1,Un/4.8)),Un>=4.8&&(e=0,ji="rest",Un=0,yg=90+60*Math.random(),vg=45+45*Math.random())),_g=e,wa.setTime(e)}function Mg(){nn.setSize(innerWidth,innerHeight,!1),wt.aspect=innerWidth/innerHeight,wt.fov=innerWidth<600?88:78,wt.updateProjectionMatrix()}var Tt=(i,e,t)=>new I(i,e,t),bg=new ze,Zb=new I,kd=new I,nr=new I,Gl=new I,Sg=Tt(0,1,0);function Tg(i,e,t,n=null){let o=new ht,a=new Float32Array(306),c=new Float32Array(a.length),l=[];for(let g=0;g<16;g++)for(let x=0;x<6;x++){let m=g*6+x,p=g*6+(x+1)%6;l.push(m,p,m+6,p,p+6,m+6)}o.setIndex(l),o.setAttribute("position",new st(a,3).setUsage(Mi)),o.setAttribute("normal",new st(c,3).setUsage(Mi));let u=new ut(o,t);u.frustumCulled=!1,et.add(u);let h=new Wr(i),d=Array.from({length:17},()=>new I),f={mesh:u,curve:h,samples:d,pos:a,norm:c,radius:e,movingEnd:n,n:16,row:6};return Kg.push(f),f}var wg={nose:[[.0711,1.169,-3.175],[.0701,1.1922,-3.175],[.0695,1.2169,-3.175],[.0695,1.2462,-3.175],[.067,1.2805,-3.175],[.0619,1.3231,-3.175],[.0456,1.3519,-3.175],[.0234,1.3648,-3.175],[0,1.3683,-3.175],[-.0235,1.3651,-3.175],[-.0459,1.3532,-3.175],[-.0619,1.3231,-3.175],[-.0671,1.2807,-3.175],[-.0695,1.2462,-3.175],[-.0695,1.2168,-3.175],[-.0701,1.1922,-3.175],[-.0711,1.169,-3.175],[-.0715,1.1453,-3.175],[-.0715,1.1197,-3.175],[-.07,1.0912,-3.175],[-.0702,1.0523,-3.175],[-.0603,1.019,-3.175],[-.0483,.9752,-3.175],[-.0254,.9564,-3.175],[-0,.9538,-3.175],[.0254,.9565,-3.175],[.0483,.9752,-3.175],[.06,1.0196,-3.175],[.0702,1.0523,-3.175],[.0695,1.0918,-3.175],[.0715,1.1197,-3.175],[.0715,1.1453,-3.175]],chest:[[.1876,1.07,-2.54],[.1796,1.1031,-2.54],[.1695,1.135,-2.54],[.1569,1.1671,-2.54],[.141,1.2006,-2.54],[.1208,1.2374,-2.54],[.0966,1.286,-2.54],[.0563,1.3321,-2.54],[0,1.3863,-2.54],[-.0569,1.3346,-2.54],[-.0968,1.2864,-2.54],[-.1205,1.237,-2.54],[-.1408,1.2003,-2.54],[-.1568,1.167,-2.54],[-.1689,1.1348,-2.54],[-.1785,1.1029,-2.54],[-.1864,1.07,-2.54],[-.1936,1.0343,-2.54],[-.1991,.9936,-2.54],[-.2065,.9422,-2.54],[-.2092,.8763,-2.54],[-.1868,.8111,-2.54],[-.1627,.7064,-2.54],[-.0854,.6726,-2.54],[-0,.6766,-2.54],[.0845,.6766,-2.54],[.1626,.7064,-2.54],[.1881,.8094,-2.54],[.2097,.8758,-2.54],[.2075,.9416,-2.54],[.2004,.9931,-2.54],[.1953,1.034,-2.54]]};function bf(i,e){return i.worldToLocal(e.clone().applyMatrix4(et.matrixWorld))}function uo(i,e,t,n=lr,s="y"){let r=i===et?1:2.060668853968802,o=new ut(new Xr(t/r,.0045/r,7,15),n);o.position.copy(bf(i,e));let a=s==="x"?Tt(1,0,0):s==="y"?Tt(0,1,0):Tt(0,0,1);return a.applyQuaternion(et.getWorldQuaternion(new ot)).applyQuaternion(i.getWorldQuaternion(new ot).invert()),o.quaternion.setFromUnitVectors(Tt(0,0,1),a),i.add(o),o}function zd(i,e){let t=new ft;return t.position.copy(bf(i,e)),i.add(t),t}function Ag(i,e,t,n){let s=new Wr(e,!0,"centripetal"),r=[],o=[],a=64,c=Tt(0,0,1),l=new I,u=new I,h=new I;for(let x=0;x<a;x++){let m=x/a;s.getPoint(m,l),s.getTangent(m,u),h.crossVectors(u,c).normalize();for(let[p,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let v=l.clone().addScaledVector(h,p*t).addScaledVector(c,y*n*.5),_=bf(i,v);r.push(_.x,_.y,_.z)}for(let p=0;p<4;p++){let y=x*4+p,v=x*4+(p+1)%4,_=(x+1)%a*4+p,w=(x+1)%a*4+(p+1)%4;o.push(y,_,v,v,_,w)}}let d=new ht;d.setAttribute("position",new tt(r,3)),d.setIndex(o),d.computeVertexNormals();let f=Yd.clone();f.side=Ft;let g=new ut(d,f);return g.name="Fitted leather band",i.add(g),g}function m0(){bg.copy(et.matrixWorld).invert();for(let i of Kg){let{curve:e,samples:t,pos:n,norm:s,radius:r,movingEnd:o,n:a,row:c}=i;o&&e.points.at(-1).copy(o.getWorldPosition(Zb)).applyMatrix4(bg);for(let l=0;l<=a;l++)e.getPoint(l/a,t[l]);for(let l=0;l<=a;l++){kd.subVectors(t[Math.min(a,l+1)],t[Math.max(0,l-1)]).normalize(),nr.crossVectors(Sg,kd).normalize(),nr.lengthSq()<.5&&nr.set(1,0,0),Sg.set(0,1,0),Gl.crossVectors(kd,nr).normalize();for(let u=0;u<c;u++){let h=u*Math.PI*2/c,d=Math.cos(h),f=Math.sin(h),g=(l*c+u)*3,x=d*nr.x+f*Gl.x,m=d*nr.y+f*Gl.y,p=d*nr.z+f*Gl.z;s[g]=x,s[g+1]=m,s[g+2]=p,n[g]=t[l].x+r*x,n[g+1]=t[l].y+r*m,n[g+2]=t[l].z+r*p}}i.mesh.geometry.attributes.position.needsUpdate=!0,i.mesh.geometry.attributes.normal.needsUpdate=!0}}var Eg=-10,g0=1.33,co=null,lo=null,Wl=null,Xl=null,ir=0,Cg=6.5,Vd=-1,ql=-1/0,Rg=0,ma=0,Ig=new I,Pg=new ot,Lg=new ot,Dg=new ot;function Ug(i,e){!i||Math.abs(e)<1e-5||(i.parent.getWorldQuaternion(Lg),et.getWorldQuaternion(Dg),Ig.set(0,1,0).applyQuaternion(Dg).applyQuaternion(Lg.invert()).normalize(),Pg.setFromAxisAngle(Ig,e),i.quaternion.premultiply(Pg))}function Kb(i){Ce==="ride"&&!Jt&&!gn()?(ir+=i,ir>=Cg&&ir-ql>3.1&&(ql=ir,Vd=-Vd,Cg=ir+9.5+2.7*Ye(Math.round(ir*19)))):Ce!=="ride"&&(ql=-1/0);let e=ir-ql,t=Ce==="ride"&&!Jt&&e>=0&&e<2.8?je.smoothstep(e,0,.92)*(1-je.smoothstep(e,1.58,2.8)):0,n=Vd*t*(.13-.097*je.smoothstep(Math.abs(Zt),.12,.72));return ma+=(n-ma)*(1-Math.exp(-i*7)),Math.abs(ma)<8e-5&&n===0&&(ma=0),ma}function Jb(i){if(!Ma)return;let e=je.smoothstep(Math.abs(Zt),0,.63);ao+=Math.sign(e-ao)*Math.min(Math.abs(e-ao),i*4);let t=Ea/g0%1*1.2,n=Kb(i),s=Rg;if(Rg=n,!(ao<1e-4&&Math.abs(Zt)<1e-4&&Eg===0&&!n&&!s)){Eg=ao===0?0:t+.01,Wl&&co&&co.quaternion.copy(Wl),Xl&&lo&&lo.quaternion.copy(Xl),Ma.setTime(t);for(let[r,o]of Jg)r.quaternion.slerp(o,1-ao);co&&(Wl??=new ot,Wl.copy(co.quaternion)),lo&&(Xl??=new ot,Xl.copy(lo.quaternion)),Ug(lo,n*.15),Ug(co,n*.85),et.updateMatrixWorld(!0),m0()}}var gu=new Nt({color:5720890,roughness:.4,metalness:.76}),jb=new Os(.01,8,6);function jl(i,e,t,n){i.updateWorldMatrix(!0,!0);let s=et.localToWorld(Tt(e,1.55,t)),r=Tt(0,-1,0).transformDirection(et.matrixWorld),o=new Gs(s,r,0,1.35).intersectObject(i,!0)[0];return o?et.worldToLocal(o.point):Tt(e,n,t)}function x0(i){let e=new ut(jb,gu);e.position.copy(i),e.scale.y=.52,e.name="Bolt head",e.receiveShadow=!0,et.add(e)}function Qb(i,e){let t=e*.55,n=-1.145,s=jl(i,t,n,e>0?1.08:1.1),r=jl(i,t,n-.042,s.y),o=jl(i,t,n+.042,s.y),a=new ut(new Kn(.033,.014,.112),gu);a.name="Bolted rein plate",a.position.copy(s),a.position.y+=.001,a.rotation.x=-Math.atan2(o.y-r.y,.084),a.receiveShadow=!0,et.add(a);for(let l of[r,o])x0(l.add(Tt(0,.009,0)));let c=s.clone().add(Tt(0,.028,0));return uo(et,c,.021,lr,"x").name="Rein eye on bolted plate",c.clone().add(Tt(0,.006,-.018))}function eS(i,e){let n;for(let o of[.322,.34,.36,.38,.3].map(a=>a*e)){let a=jl(i,o,-2.395,0);if(a.y>.38&&a.y<.85){n=a;break}}if(!n)return Tt(e*.355,.728,-2.624);let s=new ut(new Kn(.047,.011,.061),gu);s.name="Shaft strap mounting plate",s.position.copy(n),s.receiveShadow=!0,et.add(s),x0(n.clone().add(Tt(0,.011,.02)));let r=n.clone().add(Tt(0,.025,0));return uo(et,r,.019,lr,"z").name="Shaft eye on wood",r.clone().add(Tt(0,.016,0))}function tS(){let i=et.getObjectByName("Wooden cart"),e=i?.userData.donkeyForward??0,t=([o,a,c])=>Tt(o,a,c-e),n=Nn.getObjectByName("bone_11"),s;if(Nn.traverse(o=>{o.isBone&&o.name.endsWith("Spine_2")&&(s=o)}),!n||!s)throw new Error("Donkey rig missing halter anchors");et.updateMatrixWorld(!0),$g=[[0,1.43,-3.16],[0,1.78,-3.1],[0,1.1,-3.18],[-.13,1.46,-3.1],[.13,1.46,-3.1]].map(([o,a,c])=>zd(n,Tt(o,a,c-e))),Ag(n,wg.nose.map(t),.007,.036);let r=wg.chest.map(([o,a,c])=>{let l=je.smoothstep(a,1.1,1.3863);return t([o*(1+.035*l),a+.044*l,c+.115*l])});Ag(s,r,.009,.045);for(let o of[-1,1]){let a=(p,y,v)=>Tt(o*p,y,v),c=(p,y,v)=>a(p,y,v-e),l=c(.088,1.169,-3.175);uo(n,l,.018,lr,"x");let u=zd(n,c(.088,1.168,-3.157)),h=c(.201,1.069,-2.54);uo(s,h,.017,lr,"x");let d=zd(s,c(.202,1.066,-2.556)),f=i?Qb(i,o):a(.5,1.102,-1.091),g=i?eS(i,o):a(.355,.728,-2.624);i||(uo(et,a(.5,1.103,-1.066),.025,lr,"x"),uo(et,a(.355,.698,-2.624),.03,Yd,"z"));let x=Tg([f,a(.462,1.02,-1.68-e*.22),a(.355,1.007,-2.36-e*.67),c(.265,1.05,-2.86),c(.182,1.113,-3.023),c(.088,1.168,-3.157)],.0085,Rb,u);x.mesh.name="Fitted rein";let m=Tg([g,g.clone().lerp(c(.202,1.066,-2.556),.44).add(Tt(o*.044,-.035,0)),c(.202,1.066,-2.556)],.011,Yd,d);m.mesh.name="Shaft strap"}m0()}var _0=36,nS=910;function iS(){let i=new ht,e=uu*_0*2;i.setAttribute("position",new st(new Float32Array(e*3),3).setUsage(Mi)),i.setAttribute("fade",new st(new Float32Array(e),1).setUsage(Mi)),i.setAttribute("spark",new st(Float32Array.from({length:e},(n,s)=>Ye(s*11+23)),1)),i.setDrawRange(0,0);let t=new Gt({transparent:!0,depthWrite:!1,blending:di,toneMapped:!1,vertexShader:"attribute float fade;attribute float spark;varying float vA;varying float vS;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp((20.+spark*21.)/max(.86,-p.z),1.3,7.);vA=fade;vS=spark;}",fragmentShader:"varying float vA;varying float vS;void main(){float r=length(gl_PointCoord-.5);if(r>=.48||vA<=.005)discard;float a=(1.-smoothstep(.06,.48,r))*vA;vec3 gold=mix(vec3(.81,.39,.045),vec3(1.,.67+vS*.10,.18+vS*.08),1.-smoothstep(.10,.48,r));gl_FragColor=vec4(gold,a*.96);}"});On=new Jn(i,t),On.frustumCulled=!1,On.visible=!1,Wt.add(On)}var Bn=null,y0=64,v0=680,M0=700,sS=.23;function rS(){let i=new ht,e=(uu+1+64)*y0;i.setAttribute("position",new st(new Float32Array(e*3),3).setUsage(Mi)),i.setAttribute("fade",new st(new Float32Array(e),1).setUsage(Mi)),i.setAttribute("spark",new st(Float32Array.from({length:e},(t,n)=>Ye(n*11+23)),1)),i.setDrawRange(0,0),Bn=new Jn(i,On.material),Bn.name="Component and learned character contact dust",Bn.frustumCulled=!1,Bn.visible=!1,Wt.add(Bn)}var oS=[[0,.49,.91,.76,.8,.23],[0,.65,.36,.63,.085,.075],[-.35,1.93,.67,.085,.68,.095],[.35,1.93,.67,.085,.68,.095]],aS=[[-.65,.66,.35,.13,.34,.34],[.65,.66,.35,.13,.34,.34],[0,2.48,1.08,.29,.68,.42],[0,3.18,1.3,.23,.47,.42],[0,3.55,1.46,.17,.27,.25],[-.15,1.97,.41,.105,.17,.41],[.15,1.97,.41,.105,.17,.41],[-.15,2.91,.42,.105,.17,.42],[.15,2.91,.42,.105,.17,.42]];function Ng(i,e=0){if(!ie||i.i===Kt||!ai(i)||gn())return!1;return vehicleGlyphContact(i.x,i.z,i.g.position.y,i.scale,e)}
function vehicleGlyphContact(x,z,y,scale,e=0){if(!ie||gn())return false;let n=x-ie.x,s=z-ie.z;if(n*n+s*s>20)return!1;let r=Math.sin(ie.h),o=Math.cos(ie.h),a=n*o-s*r,c=n*r+s*o,l=y,u=.2*scale+.025+e,h=.23*scale+.025+e;for(let[d,f,g,x,m,p]of oS)if(Math.abs(a-d)<=x+u&&Math.abs(c-f)<=m+u&&Math.abs(l-g)<=p+h)return!0;for(let[d,f,g,x,m,p]of aS)if(((a-d)/(x+u))**2+((c-f)/(m+u))**2+((l-g)/(p+h))**2<=1)return!0;return!1}function cS(i,e){if(Ce!=="ride"||sn||gn()||!ai(i)||i.i===Kt)return;let t=i.contact,n=Ng(i);if(!t){n&&(i.contact={phase:Jt?"hidden":"scatter",time:e,salt:Ye(i.i*139+Math.floor(e))*1e4,origin:i.g.position.clone(),orientation:i.g.quaternion.clone()});return}if(t.phase==="scatter"&&e-t.time>=v0&&(t.phase="hidden"),t.phase==="hidden"&&!Ng(i,sS)){if(Jt){i.contact=null;return}t.phase="reform",t.time=e}if(t.phase==="reform"){if(n){t.phase="hidden";return}e-t.time>=M0&&(i.contact=null)}}var sr=new I,Fg=new I;function lS(i){if(!Bn)return;let e=0,{position:t,fade:n}=Bn.geometry.attributes;if(Ce==="ride"&&!Jt&&!sn)for(let s of [..._t,...GoldField.contactParticles()]){let r=s.contact;if(!r||r.phase==="hidden"||(!s.learned&&!ai(s)))continue;let o=r.phase==="reform",a=je.clamp((i-r.time)/(o?M0:v0),0,1),c=o?Math.pow(1-a,1.55):Math.pow(a,.69),l=o?Math.min(1,a*4):1-je.smoothstep(a,.48,1);for(let u=0;u<y0;u++){let h=r.salt+u*27,d=Ye(h)*Math.PI*2,f=.15+Ye(h+11)*.57,g=s.strokeSeeds?.[u%s.strokeSeeds.length]||[0,0];Fg.set(g[0]*s.scale,g[1]*s.scale,0).applyQuaternion(o?s.g.quaternion:r.orientation),sr.copy(o?s.g.position:r.origin).add(Fg),sr.x+=Math.cos(d)*f*c,sr.y+=(.38+Ye(h+43)*.67)*c,sr.z+=(Ye(h+7)-.5)*.8*c,t.setXYZ(e,sr.x,sr.y,sr.z),n.setX(e++,l*(.55+.45*Ye(h+17)))}}t.needsUpdate=n.needsUpdate=!0,Bn.geometry.setDrawRange(0,e),Bn.visible=e>0}function Ye(i){let e=Math.sin(i*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function uS(i,e){if(!On||Jt){sn=null;return}sn={from:i,to:e,started:null},On.visible=!0}function hS(i){if(!sn){On&&(On.visible=!1);return}sn.started===null&&(sn.started=i);let e=(i-sn.started)/nS;if(e>=1){sn=null,On.visible=!1;return}let{position:t,fade:n}=On.geometry.attributes,s=0;for(let[r,o]of[sn.from,sn.to].entries()){let a=je.clamp((e-(r?.12:0))/(r?.87:.68),0,1),c=r?Math.pow(1-a,1.55):Math.pow(a,.65),l=r?e<.12?0:Math.min(1,a*4)*(.55+.45*a):(1-a)*(1-a);for(let[u,h]of o.entries())for(let d=0;d<_0;d++){let f=d+u*dS+r*517,g=Ye(f+8)*Math.PI*2,x=.2+Ye(f+111)*.68,m=Math.cos(g)*x,p=Math.sin(g)*x*.55,y=(Ye(f+17)-.5)*.81,v=h.strokeSeeds?.[d];t.setXYZ(s,h.x+(v?.x||0)+m*c+.12*a*(r?1-a:1),h.y+(v?.y||0)+p*c+.35*c,h.z+(v?.z||0)+y*c),n.setX(s,l*(.55+.45*Ye(f+83))),s++}}t.needsUpdate=n.needsUpdate=!0,On.geometry.setDrawRange(0,s)}var dS=171,ru=null;function fS(){let i=qt?128:256,e=i/2,t=new Uint16Array(i*e*4),n=new I(-33,61,39).normalize();for(let a=0;a<e;a++){let c=(1-(a+.5)/e)*Math.PI,l=Math.cos(c),u=Math.sin(c);for(let h=0;h<i;h++){let d=(h+.5)*2*Math.PI/i-Math.PI,f=Math.cos(d)*u,g=Math.sin(d)*u,x=Math.exp(-Math.abs(l)*7.2),m=Math.max(0,l),p=Math.pow(m,.45),y=Math.max(0,f*n.x+l*n.y+g*n.z),v=l>0?Math.pow(y,70)*2.5+Math.pow(y,750)*13:0,_=.52-.28*p+.35*x,w=.72-.27*p+.22*x,A=.91-.18*p+.06*x,E=.32+.27*x,R=.22+.2*x,b=.14+.15*x,S=je.smoothstep(l,-.07,.08),L=(a*i+h)*4;t[L]=ls.toHalfFloat(je.lerp(E,_,S)+v),t[L+1]=ls.toHalfFloat(je.lerp(R,w,S)+v*.84),t[L+2]=ls.toHalfFloat(je.lerp(b,A,S)+v*.62),t[L+3]=ls.toHalfFloat(1)}}let s=new Us(t,i,e,ln,fs);s.mapping=qr,s.colorSpace=Pt,s.magFilter=Ht,s.minFilter=Ht,s.needsUpdate=!0;let r=new to(nn),o=r.fromEquirectangular(s);return s.dispose(),r.dispose(),o}function pS(){try{ru=fS();for(let i of[lr,gu,Qg,e0])i.envMap=ru.texture,i.envMapIntensity=.88,i.needsUpdate=!0}catch(i){console.warn("Procedural reflection unavailable",i)}}function mS(i){if(!i.map?.image)return null;try{let e=document.createElement("canvas");e.width=e.height=qt?256:512;let t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(i.map.image,0,0,e.width,e.height);let n=t.getImageData(0,0,e.width,e.height);for(let r=0;r<n.data.length;r+=4){let o=n.data[r]/255,a=n.data[r+2]/255,c=n.data[r+1]/255,l=(o+c+a)/3,u=je.smoothstep(c-o,.025,.13)*je.smoothstep(a-o,.012,.09),h=.045*Math.sin(l*45),d=je.clamp(je.lerp(.73,.4,u)+h+(1-je.smoothstep(l,.12,.25))*.09,.36,.91);n.data[r]=n.data[r+1]=n.data[r+2]=Math.round(d*255),n.data[r+3]=255}t.putImageData(n,0,0);let s=new Fs(e);return s.colorSpace=ei,s.flipY=i.map.flipY,s.wrapS=i.map.wrapS,s.wrapT=i.map.wrapT,s.offset.copy(i.map.offset),s.repeat.copy(i.map.repeat),s.center.copy(i.map.center),s.rotation=i.map.rotation,s.anisotropy=Math.min(qt?2:4,nn.capabilities.getMaxAnisotropy()),s}catch{return null}}function gS(){let i=new Gt({side:$t,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 vDir;
 float cirrus(vec3 view,vec3 aim,vec2 slant,float seed){
  vec3 right=normalize(cross(vec3(0.,1.,0.),aim));
  vec3 high=cross(aim,right);
  vec2 q=vec2(dot(view,right),dot(view,high));
  float facing=smoothstep(.21,.76,dot(aim,view));
  float x=q.x*slant.x+q.y*slant.y;
  float y=q.y*slant.x-q.x*slant.y;
  float bend=.040*sin(4.0*x+seed)+.025*sin(9.0*x+2.0*seed)+.037*x*x;
  float core=(y-bend)/(.031+.020*(.5+.5*cos(x*8.0+seed)));
  float gauze=(y-bend-.023*sin(x*11.+seed))/.082;
  float fibers=.57+.23*sin(x*19.+seed)+.16*sin(x*37.+y*61.+seed);
  float veil=exp(-x*x*10.0)*(exp(-core*core)*(.34+.19*fibers)+exp(-gauze*gauze)*.30);
  return veil*facing;
 }
 void main(){
  vec3 d=normalize(vDir);float up=max(0.,d.y);
  vec3 c=mix(vec3(.53,.73,.92),vec3(.083,.322,.68),pow(smoothstep(-.04,.48,d.y),.72));
  c=mix(c,vec3(.041,.185,.45),smoothstep(.48,1.,up)*.83);
  c=mix(c,vec3(.81,.698,.59),exp(-up*23.)*.36);
  float cloud=cirrus(d,normalize(vec3(-.57,.49,-.80)),vec2(.95,.31),.9);
  cloud+=cirrus(d,normalize(vec3(.60,.54,-.74)),vec2(.91,-.41),2.1)*.86;
  cloud+=cirrus(d,normalize(vec3(.82,.43,.58)),vec2(.97,.24),3.7)*.78;
  cloud+=cirrus(d,normalize(vec3(-.65,.42,.76)),vec2(.87,-.49),5.2)*.74;
  cloud*=smoothstep(.04,.16,up)*(1.-smoothstep(.78,.97,up));
  c=mix(c,vec3(.87,.92,.99),min(cloud*.28,.29));
  float sun=max(dot(d,normalize(vec3(-33.,61.,39.))),0.);
  c=mix(c,vec3(.92,.93,.92),pow(sun,60.)*.23+smoothstep(.99965,.99991,sun)*.76);
  gl_FragColor=vec4(c,1.);
 }`}),e=new ut(new Os(119,34,22),i);return e.name="Clear Turpan basin sky",e.renderOrder=999,e.frustumCulled=!1,e}function xS(){let i=[],e=[],t=[],n=qt?340:500,s=qt?52:70,r=h=>h*h*(3-2*h),o=(h,d)=>{let f=Math.floor(h),g=Math.floor(d),x=r(h-f),m=r(d-g),p=je.lerp(Ye(f+g*251),Ye(f+1+g*251),x),y=je.lerp(Ye(f+(g+1)*251),Ye(f+1+(g+1)*251),x);return je.lerp(p,y,m)},a=h=>(12.5+(1.1*Math.sin(h*.038)+.88*Math.sin(h*.073+.85))*2.35+6.6*o(h*.057,.21)+2.4*o(h*.13,2.1)+1.4*o(h*.39,-5.7))*(.55+.45*je.smoothstep(h,-88,15));for(let h=0;h<=s;h++)for(let d=0;d<=n;d++){let f=h/s,g=(d/n-.5)*259,x=-86.5+o(g*.055,8)*5.8,m=-119+o(g*.031,18)*10,p=g+2.6*(o(g*.16,f*2.3)-.5)*f,y=g+(1-f)*(6.1+3.1*o(g*.059,f*1.6))*Math.sin(g*.057+.8)+1.3*(o(g*.14,f*3.1)-.5),v=Math.pow(1-Math.abs(2*o(y*.52,f*.79)-1),5.5),_=Math.pow(1-Math.abs(2*o((y+f*.6)*1.45,f*2.4+.22)-1),6.5),w=o(y*.36,f*3.2)-.5,A=Math.pow(f,.83)*(.75+.25*r(f)),E=Math.sin(f*Math.PI*.92)*Math.pow(f,.42),R=(o(g*1.53,f*34)-.5)*.51+(o(g*2.8,f*56)-.5)*.26,b=-.38+a(g)*A+(w*4.25-v*3.55-_*1.21)*E+R*E;if(i.push(p,b,je.lerp(x,m,f)),t.push(g,f),h<s&&d<n){let S=h*(n+1)+d;e.push(S,S+1,S+n+1,S+1,S+n+2,S+n+1)}}let c=new ht;c.setAttribute("position",new tt(i,3)),c.setAttribute("mesaCoord",new tt(t,2)),c.setIndex(e),c.computeVertexNormals();let l=new Nt({color:16777215,roughness:.97,side:Ft});l.onBeforeCompile=h=>{h.uniforms.basinTime=vs,h.vertexShader=`attribute vec2 mesaCoord; varying vec2 vSlope; varying vec3 vMesa; uniform float basinTime;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vMesa=position;vSlope=mesaCoord;
   // An almost still mirage only over the exposed foothills, not the playable route.
   transformed.y+=.015*sin(position.x*1.15+basinTime*2.0)*exp(-position.y*.25);
  `),h.fragmentShader=`varying vec2 vSlope; varying vec3 vMesa;
`+d0+h.fragmentShader,h.fragmentShader=h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float fault=grain(vMesa*.19);
    float tilt=1.1+grain(vec3(vMesa.x*.056,vMesa.z*.063,3.8))*2.1;
    float layer=vMesa.y*.99+vMesa.x*.23+vMesa.z*.125+fault*tilt;
    float sediment=grain(vec3(layer*.39,1.3,1.7));
    float seams=pow(max(0.,sin(layer*2.3+grain(vMesa*.54)*.6)),9.);
    float cleft=grain(vec3(vSlope.x*.91+vSlope.y*6.8+1.6*fault,vSlope.y*6.1,3.));
    float grit=grain(vMesa*1.92);
    vec3 rock=mix(vec3(.29,.067,.028),vec3(.59,.199,.063),smoothstep(.19,.83,sediment));
    rock=mix(rock,vec3(.59,.305,.126),smoothstep(.19,.70,vSlope.y)*(1.-cleft)*.29);
    rock*=(.73+.30*cleft+.10*grit)*(1.-seams*.15);
    diffuseColor.rgb*=rock;
    float grainHeight=(cleft-.5)*.11+(grit-.5)*.018-seams*.016;
  `),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
   vec3 rx=cross(dy,normal),ry=cross(normal,dx);
   float a=dot(dx,rx)*faceDirection;
   if(abs(a)>1e-6)normal=normalize(normal-clamp(sign(a)*(dFdx(grainHeight)*rx+dFdy(grainHeight)*ry)/abs(a),vec3(-.25),vec3(.25)));
  `),h.fragmentShader=h.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
   #ifdef USE_FOG
   float dust=exp(-max(0.,vMesa.y)*.175)*smoothstep(27.,102.,vFogDepth)*(.23+.13*(1.-vSlope.y));
   gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.79,.65,.51),dust);
   #endif
  `)};let u=new ut(c,l);return u.name="Layered Flaming Mountains",u}function _S(){let i=new Vt,e=[],t=[],n=140,s=12;for(let x=0;x<=s;x++)for(let m=0;m<=n;m++){let p=x/s,y=m/n*244-153,v=7.8+3.1*Math.sin(y*.068)+1.9*Math.sin(y*.13+.5)+.73*Math.sin(y*.46);if(e.push(y,-.35+Math.pow(p,.83)*v+Math.sin(y*.71+p*7)*Math.sin(p*Math.PI)*.51,-108-p*37+3*Math.sin(y*.059)),m<n&&x<s){let _=x*(n+1)+m;t.push(_,_+1,_+n+1,_+1,_+n+2,_+n+1)}}let r=new ht;r.setIndex(t),r.setAttribute("position",new tt(e,3)),r.computeVertexNormals();let o=new ut(r,new Nt({color:7828873,roughness:1,side:Ft}));o.name="Distant blue-violet ridge",i.add(o);let a=qt?43:67,c=new qo(.047,.075,1,6),l=new Yo(1,1),u=new Mn(c,new Nt({color:6968373,roughness:1}),a),h=l.getAttribute("position");for(let x=0;x<h.count;x++){let m=h.getX(x),p=h.getY(x),y=h.getZ(x),v=.87+.21*Ye(Math.round(m*193+p*73+y*821));h.setXYZ(x,m*v,p*v,y*v)}l.computeVertexNormals();let d=new Mn(l,new Nt({color:10266735,roughness:1}),a*3),f=new ft,g=new Pe;for(let x=0;x<a;x++){let m=260+x*13,p=-55+x*(112/a)+(Ye(m+3)-.5)*1.6,y=-.12,v=-73-Ye(m+1)*6.8-Math.sin(x*.196)*2.1,_=1.45+Ye(m+2)*2.45,w=.28+Ye(m+5)*.23;f.position.set(p,y+_*.38,v),f.rotation.set(0,0,(Ye(m+6)-.5)*.13),f.scale.set(1,_*.67,1),f.updateMatrix(),u.setMatrixAt(x,f.matrix);for(let A=0;A<3;A++){f.position.set(p+(Ye(m+A+7)-.5)*w*.67,y+_*(.51+A*.16),v+(Ye(m+A+10)-.5)*w*.7),f.rotation.set((Ye(m+A)-.5)*.17,Ye(m+A+3)*6,.1),f.scale.set(w*(1-A*.17),_*(.27-A*.026),w*(.76+A%2*.2)),f.updateMatrix();let E=x*3+A;d.setMatrixAt(E,f.matrix),g.setHSL(.2+Ye(m+A+2)*.066,.36+Ye(m+4)*.16,.12+A*.027+Ye(m+5)*.065),d.setColorAt(E,g)}}for(let x of[d,u])x.computeBoundingSphere(),i.add(x);return i.name="Oasis windbreak and distant ridge",i}function yS(){if(Jt)return;let i=[],e=[];for(let r=0;r<(qt?35:68);r++){let o=104+r*7,a=r%5===0;i.push(a?-10.6+Ye(o)*3:1.04+Ye(o)*2.12,.67+Ye(o+1)*1.37,-(4+Ye(o+2)*46)),e.push(Ye(o+3))}let t=new ht;t.setAttribute("position",new tt(i,3)),t.setAttribute("seed",new tt(e,1));let n=new Gt({transparent:!0,depthWrite:!1,uniforms:{timeOasis:vs},vertexShader:`attribute float seed;uniform float timeOasis;varying float vFade;
 void main(){vec3 p=position;
  float t=timeOasis*(.32+.25*seed);
  p+=vec3(sin(t+seed*32.)*.48,sin(t*.65+seed*23.)*.21,cos(t*.55+seed*14.)*.47);
  vec4 v=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*v;float d=-v.z;
  gl_PointSize=clamp(7.5/max(1.,d),1.,4.);
  vFade=smoothstep(.8,2.7,d)*(1.-smoothstep(12.,18.,d))*(.5+.45*sin(t+seed*31.));
 }`,fragmentShader:"varying float vFade;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(.98,.89,.67,(1.-smoothstep(.1,.5,r))*vFade*.31);}"}),s=new Jn(t,n);s.name="Oasis air",s.frustumCulled=!1,Wt.add(s)}function vS(){bn.target.position.set(-4.4,0,-25),bn.position.copy(bn.target.position).add(Tt(-33,61,39)),Wt.updateMatrixWorld(!0);let i=bn.shadow.camera;i.near=.5,i.far=150,bn.shadow.updateMatrices(bn);let e=new en;for(let t of[-16,8])for(let n of[-.5,6.2])for(let s of[-59,7])e.expandByPoint(Tt(t,n,s).applyMatrix4(i.matrixWorldInverse));i.left=e.min.x-3,i.right=e.max.x+3,i.bottom=e.min.y-3,i.top=e.max.y+3,i.updateProjectionMatrix(),bn.shadow.mapSize.setScalar(qt?1536:2304),bn.shadow.bias=-11e-5,bn.shadow.normalBias=qt?.024:.02,$("world").addEventListener("webglcontextrestored",()=>{va=!1})}function MS(){let i=document.createElement("canvas");i.width=128,i.height=256;let e=i.getContext("2d");function t(o,a,c,l,u){e.save(),e.translate(o,a),e.scale(c,l);let h=e.createRadialGradient(0,0,.24,0,0,1);h.addColorStop(0,"rgba(24,18,13,"+u+")"),h.addColorStop(.58,"rgba(24,18,13,"+u*.48+")"),h.addColorStop(1,"rgba(24,18,13,0)"),e.fillStyle=h,e.fillRect(-1,-1,2,2),e.restore()}t(68,92,42,62,.44),t(66,62,31,45,.36),t(65,180,59,48,.25);for(let[o,a]of[[53,82],[78,88],[56,135],[75,143]])t(o,a,13,18,.2);let n=new Fs(i);n.colorSpace=vt;let s=new cn({map:n,transparent:!0,opacity:.91,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),r=new ut(new Bi(2,4),s);r.name="Cart soft contact shadow",r.position.set(.13,-.003,-1.62),r.rotation.x=-Math.PI*.5,r.position.y=.045,et.add(r)}function ef(i,e,t,n,s=0){let r=new Vt;i.rotation.y=s,r.add(i),r.updateMatrixWorld(!0);let o=new en().setFromObject(r),a=o.getSize(new I);if(Math.min(a.x,a.y,a.z)<1e-4)throw new Error("Empty Tulufan prop");i.scale.set(e?e/a.x:t/a.y,t/a.y,n?n/a.z:t/a.y),r.updateMatrixWorld(!0),o.setFromObject(r);let c=o.getCenter(new I);return i.position.set(-c.x,-o.min.y,-c.z),r}function bS(i,e){let t=ef(i,1.56,1.12,2.88,Math.PI);t.name="Wooden cart",t.position.set(0,.01,-1.16),t.userData.donkeyForward=.47;let n=ef(e,.32,.37,0,Math.PI-.23);cr=new ft,cr.position.set(.007,.328,.017),n.add(cr);let s=new ut(new Xo(1,32),new cn({side:Ft,visible:!1}));s.name="Pouch opening interaction surface",s.rotation.x=-Math.PI/2,s.scale.set(.102,.07,1),cr.add(s),Zd=s,Ei=new Vt,Ei.name="Collected gold components inside cloth pouch",n.add(Ei),n.name="Patterned cloth pouch",n.position.set(.395,.755,-1.16),et.add(t,n),et.updateMatrixWorld(!0);let r=new Set;for(let o of[t,n])o.traverse(a=>{if(a.isMesh){a.castShadow=!1,a.receiveShadow=!0,fo.push(a),o===n&&Kd.push(a);for(let c of Array.isArray(a.material)?a.material:[a.material])if(!(!c||r.has(c)))if(r.add(c),o===t){let l=c.roughnessMap||mS(c);l?(c.roughnessMap=l,c.roughness=1):c.roughness=.64,c.metalness=0;for(const image of [c.map,c.normalMap,c.roughnessMap])if(image)image.anisotropy=Math.min(qt?4:8,nn.capabilities.getMaxAnisotropy());ru&&(c.envMap=ru.texture,c.envMapIntensity=.58),c.needsUpdate=!0}else c.roughness=.84}})}function SS(){let i=new Kn(.016,.054,.205),e=new Os(.014,6,4),t=new Mn(i,new Nt({color:3549985,roughness:.64,metalness:.72}),8),n=new Mn(e,new Nt({color:5718834,roughness:.52,metalness:.72}),24),s=new ft,r=0,o=0,a=new Xr(.046,.0085,7,18);a.rotateY(Math.PI/2);let c=new Mn(a,t.material,2),l=new Mn(new Kn(.023,.132,.068),t.material,2);for(let[u,h]of Pd.entries()){for(let d of[.35,1.34])for(let f of[-.47,.47]){s.position.set(-2.482,d,-h+f),s.updateMatrix(),t.setMatrixAt(r++,s.matrix);for(let g of[-.068,0,.068])s.position.set(-2.465,d,-h+f+g),s.updateMatrix(),n.setMatrixAt(o++,s.matrix)}s.position.set(-2.522,1.02,-h+.37),s.updateMatrix(),l.setMatrixAt(u,s.matrix),s.position.set(-2.484,.982,-h+.37),s.updateMatrix(),c.setMatrixAt(u,s.matrix)}for(let u of[t,n,l,c])u.castShadow=!1,u.receiveShadow=!0,ar.add(u)}function TS(i){let e=[[1.64,5.7],[2.15,8.35],[-1.8,10.36],[2.16,14.4],[2.1,21.8],[-1.92,28.2],[2.09,32.15],[-8.1,34.8],[-10.04,43.65],[2.09,47]],t=[];ar.traverse(r=>{r.isMesh&&/Earth|Dust/.test(r.name)&&t.push(r)});let n=new Gs(new I,new I(0,-1,0),0,1.5),s=[[],[]];e.forEach(([r,o],a)=>{[[-.14,0,37,1],[.14,.24,83,.81],[.01,-.22,161,.72]].forEach(([c,l,u,h],d)=>{n.ray.origin.set(r+c,1,-o-l);let f=n.intersectObjects(t,!1)[0]?.point.y??0;s[(a+(d===1?1:0))%2].push(new ft);let g=s[(a+(d===1?1:0))%2].at(-1);g.position.set(r+c,f+.007,-o-l),g.rotation.y=-(u*a)*Math.PI/180,g.scale.setScalar(h),g.updateMatrix()})}),i.forEach((r,o)=>{let a=ef(r,0,o===0?.43:.35,0);a.updateMatrixWorld(!0),a.traverse(c=>{if(!c.isMesh)return;let l=new Mn(c.geometry,c.material,s[o].length);l.name=o===0?"Orange cosmos":"Pink zinnia",l.receiveShadow=!0;let u=new ze;s[o].forEach((h,d)=>l.setMatrixAt(d,u.multiplyMatrices(h.matrix,c.matrixWorld))),l.instanceMatrix.needsUpdate=!0,l.computeBoundingSphere(),ar.add(l)})})}async function wS(){po();try{nn=new Cl({canvas:$("world"),antialias:!qt,powerPreference:"high-performance"}),b0(Math.min(devicePixelRatio,qt?1.02:1.22)),nn.outputColorSpace=vt,nn.toneMapping=zc,nn.toneMappingExposure=1.06,nn.shadowMap.enabled=!0,nn.shadowMap.autoUpdate=!1,nn.shadowMap.needsUpdate=!0,nn.shadowMap.type=Lc,Wt=new Bo,Wt.background=new Pe(10140116),Wt.fog=new Oo(11648965,.0067),qd=gS(),Wt.add(qd,_S(),xS()),wt=new Ut(65,1,.025,166),wt.rotation.order="YXZ",Mg(),addEventListener("resize",Mg),Wt.add(new Ko(13033215,12820859,1.49)),pS(),bn=new Hs(16771793,2.62),bn.castShadow=!0,Wt.add(bn,bn.target),vS();let i=new zs(16767900,11,5);i.position.set(-9.9,1.95,-25.5),Wt.add(i);let e=new Il().setDecoderPath(jg+"draco/").setWorkerLimit(2),t=new Pl().setDRACOLoader(e),n=x=>t.loadAsync(df+x),s=Promise.allSettled(["wooden-cart","fabric-pouch","orange-cosmos","pink-zinnia"].map(x=>n(x==="wooden-cart"?"wooden-cart-v84.glb":x+"-v24.glb"))),r=t.loadAsync("/jeux/tulufan/passenger.glb?v=69-seated-wrist").catch(x=>(console.warn("Seated passenger unavailable",x),null)),[o,a,c,l,friendship]=await Promise.all([n("oasis.glb?v=17"),n("donkey.glb?v=15"),s,r,n("friendship-trees-v3.glb").catch(err=>(console.warn("Friendship trees unavailable",err),null)),document.fonts.load('24px "Visd Oasis Characters"',"\u5410\u9C81\u756A\u8279\u5316\u6728\u7530\u65E9\u91C7\u660E\u82B1\u82D7\u8349\u83DC\u840C\u6797\u840C\u82BD\u5C55\u53F6\u6500\u85E4\u5F00\u82B1\u7ED3\u4E32\u667E\u679C"+Zm),zb()]),[u,h,d,f]=c.map(x=>x.status==="fulfilled"?x.value.scene:null);ar=o.scene,et=u&&h?new Vt:(await n("cart.glb")).scene,e.dispose(),Wt.add(ar,et),Wt.updateMatrixWorld(!0),removeCourtyardShelter(ar),Vb(ar),ar.traverse(x=>gg(x,!1)),installFriendshipTrees(ar,friendship?.scene),SS(),u&&h?bS(u,h):et.traverse(x=>gg(x,!0)),d&&f&&TS([d,f]),Nn=new Vt,Nn.position.z=-2.27-(et.getObjectByName("Wooden cart")?.userData.donkeyForward??0),Nn.rotation.y=Math.PI,Nn.scale.setScalar(1.79/.86865),Nn.add(a.scene),et.add(Nn),Nn.traverse(x=>{x.isSkinnedMesh&&(x.castShadow=!1,x.receiveShadow=!0,x.frustumCulled=!1,lg.push(x),fo.push(x))}),Ma=new hs(a.scene);let g=a.animations.find(x=>x.name.includes("Four Beat"))||a.animations[0];if(!g||!lg.length)throw new Error("Donkey mesh or walk not found");if(hg=Ma.clipAction(g),hg.play(),Ma.setTime(g.duration-.001),Nn.traverse(x=>{x.isBone&&Jg.push([x,x.quaternion.clone()])}),co=Nn.getObjectByName("bone_11"),lo=Nn.getObjectByName("bone_10"),et.updateMatrixWorld(!0),tS(),MS(),l&&u&&h){tr=l.scene,tr.name="Seated Turpan passenger",et.add(tr);try{Yb(tr,l.animations),ys=og(et,tr);for(let x of ys.selfMeshes)fo.push(x)}catch(x){console.warn("Passenger anatomical rig unavailable",x),et.remove(tr),tr=null}}cu=rg({element:$("donkeyBubble"),anchors:$g,blocks:()=>["header .headerStack","header .topControls","#map","#hud","#touch","#stickSide","#touchMode","#faceForward","#grassCue","#partTip","#realPouchHint"],worldGlyphs:x=>{let m=[];for(let p of oi){let y=_t[p];if(!y?.g.visible)continue;let v=y.g.position.clone().project(x);if(v.z<0||v.z>1||Math.abs(v.x)>1||Math.abs(v.y)>1)continue;let _=(v.x+1)*innerWidth/2,w=(1-v.y)*innerHeight/2;m.push({left:_-25,right:_+25,top:w-30,bottom:w+30})}return m}});for(let x=0;x<=uu;x++)Wb(x);iS(),rS(),fu(),Xb(),yS(),ur=!0,$("status").hidden=!0,po(),nn.setAnimationLoop(IS)}catch(i){console.error(i),$("status").hidden=!0,$("loadError").hidden=!1,Ct("loadError","Impossible de charger la sc\xE8ne. Une actualisation ou un autre navigateur compatible WebGL 2 peut aider.","Could not load the scene. Refreshing or using another browser compatible with WebGL 2 may help.")}}var tf=1/0,nf=1/0,sf=1,Hd=16,Og=0,Gd=0;function b0(i){sf=i,nn.setPixelRatio(i)}function AS(i,e){if(Gd||(Gd=i),e>0&&e<1800&&(Hd=Hd*.93+Math.min(e,120)*.07),Ce==="ride"&&i-Gd>1800&&i>Og&&Hd>29){let t=Math.max(qt?.68:.74,sf*.86);t<sf-.025&&(b0(t),Og=i+2400)}}function ES(i,e,t,n,s){let r=Math.abs(n)/1.7,o=Ea/g0*2*Math.PI,a=Math.sin(o*2),c=Math.sin(o);et.position.set(i,r*a*.005,-e),et.rotation.y=-t,et.rotation.z=r*c*.0024,et.updateWorldMatrix(!0,!1),ys?(ys.restoreTorso(),$b(s),wt.position.copy(ys.pose(zn,-(xg+Ci)))):wt.position.copy(qb).applyMatrix4(et.matrixWorld),qd.position.copy(wt.position);let l=ys?.view();if(wt.rotation.set(l?-l.pitch:xg+Ci,-t-(l?l.yaw:zn),0),Jb(s),va&&Math.hypot(i-tf,e-nf)>2){tf=i,nf=e;for(let[u,h,d]of hf)u.visible=(h.x-i)**2+(h.z+e)**2<d*d}}function xu(){let i=Ce==="ride"&&(Math.abs(fa(zn))>.24||Math.abs(Ci)>.16);Fn($("faceForward"),i)}function S0(){Ce==="ride"&&(zn=fa(zn),Jt?(zn=Ci=0,xu()):Ca=!0)}$("faceForward").onclick=S0;function CS(i){if(gn()){Zt=0,rr=0;return}let e=(...o)=>o.some(a=>lu.has(a)),direct=touchDriveMode==='direct'?directCommand:null,t=wn.id!==null||!!direct,n=Number(e("ArrowUp","KeyW","KeyZ"))-Number(e("ArrowDown","KeyS")),s=Number(e("ArrowRight","KeyD"))-Number(e("ArrowLeft","KeyA","KeyQ")),r=Math.max(1,Math.ceil(i/.018));i/=r;for(let o=0;o<r;o++){let{x:a,z:c,h:l}=ie,{throttle:u,steer:h}=direct?directInputs(direct,l):t?ng(wn.x,wn.y):{throttle:n,steer:s},d=h*(.8-.17*Math.min(1,Math.abs(Zt)/1.7));(!t||h===0||Math.sign(h)!==Math.sign(rr))&&(rr=0),t&&(rr+=(d-rr)*Math.min(1,i*11));let f=t?h===0?0:rr:h*1.29,g=t?fa(l+f*i):l+f*i;if(f&&er(a,c,g)&&(l=ie.h=g),u<=.04&&(xs=!1),u<-.04&&(or=0,xs=!1),or>0){Zt=0;let y=Math.min(or,.74*i),v=a-Math.sin(l)*y,_=c-Math.cos(l)*y;er(v,_,l)?(ie.x=v,ie.z=_,Ea+=y,or-=y):or=0;continue}xs&&f&&l===g&&er(a+Math.sin(l)*.16,c+Math.cos(l)*.16,l)&&(xs=!1);let x=(xs&&u>0?0:u)*(u<0?.92:1.7);if(Zt+=Math.min(i*5.2,Math.abs(x-Zt))*Math.sign(x-Zt),Math.abs(Zt)<1e-5)continue;let m=a+Math.sin(l)*Zt*i,p=c+Math.cos(l)*Zt*i;er(m,p,l)?(ie.x=m,ie.z=p,Ea+=Math.abs(Zt)*i):(Zt>0&&!xs&&(xs=!0,or=.34,Da("obstacle",3300)),Zt=0)}}var Wd=-1/0,ga=[];function RS(i){return Ce!=="ride"||gn()?(ga=[],Wd=-1/0,[]):(ga=ga.filter(e=>oi.has(e)&&ai(_t[e])),i-Wd>=240&&(Wd=i,ga=[...oi].filter(e=>e!==Kt&&Sf(e))),ga.map(La))}// Visible, actionable first-radical beacon. The real world root remains the
// collection target; this is only an accessible, enlarged target while locked.
let starterMarker=null,starterVisibleAt=-Infinity,starterVisible=false,starterLang='';
const starterPoint=new I(),starterEdge=new I(),starterRight=new I();
function starterCueFrame(time){
 if(!gn()||!_t[Kt]?.g.visible){if(starterMarker)starterMarker.hidden=true;starterVisibleAt=-Infinity;return;}
 const root=_t[Kt];
 if(time-starterVisibleAt>=85){starterVisibleAt=time;starterVisible=Sf(Kt);}
 if(!starterVisible){if(starterMarker)starterMarker.hidden=true;return;}
 starterPoint.copy(root.g.position).project(wt);
 const x=(starterPoint.x+1)*innerWidth/2,y=(1-starterPoint.y)*innerHeight/2;
 if(starterPoint.z<0||starterPoint.z>1||x<10||x>innerWidth-10||y<10||y>innerHeight-10){if(starterMarker)starterMarker.hidden=true;return;}
 if(!starterMarker){
   starterMarker=document.createElement('button');starterMarker.id='starterBeacon';starterMarker.type='button';starterMarker.hidden=true;
   starterMarker.innerHTML='<span class="starterHalo" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="starterAction"></span>';
   document.body.append(starterMarker);
   starterMarker.addEventListener('click',()=>{if(gn()&&Sf(Kt)&&ou(Kt))starterMarker.hidden=true;});
 }
 const lang=An==='fr'?'fr':'en',touch=matchMedia('(any-pointer:coarse)').matches,labelKey=lang+String(touch);
 if(starterLang!==labelKey){starterLang=labelKey;const label=lang==='fr'?'Cliquer ici':touch?'Tap to begin':'Click to begin';starterMarker.querySelector('.starterAction').textContent=label;starterMarker.setAttribute('aria-label',lang==='fr'?'Ramasser la clé de l’herbe pour commencer':'Collect the grass radical to begin');}
 starterRight.setFromMatrixColumn(wt.matrixWorld,0);starterEdge.copy(root.g.position).addScaledVector(starterRight,.54*root.scale).project(wt);
 const size=je.clamp(Math.abs(starterEdge.x-starterPoint.x)*innerWidth+14,66,94);
 const labelWidth=Math.min(116,innerWidth-20),labelX=je.clamp(x,10+labelWidth/2,innerWidth-10-labelWidth/2);
 const style=starterMarker.style;style.left=Math.round(x)+'px';style.top=Math.round(y)+'px';style.setProperty('--starter-size',Math.round(size)+'px');style.setProperty('--starter-label-shift',Math.round(labelX-x)+'px');
 starterMarker.hidden=false;
}

var Bg=0;function IS(i){let e=i-Bg,t=Math.min(.12,Math.max(0,e/1e3));if(Bg=i,vs.value=Jt?0:i/1e3,AS(i,e),Ce==="ride"){if(CS(t),directCommand&&finishDirectGuide(),Ca){let o=Math.exp(-t*12);zn*=o,Ci*=o,Math.abs(zn)+Math.abs(Ci)<.012&&(zn=Ci=0,Ca=!1),xu()}cg<i&&(cg=i+2200,Vn()),Tn&&dg<i&&(Math.hypot(ie.x-Zl[0],ie.z-Zl[1])>.1||Math.abs(ie.h-Zl[2])>.028)&&(dg=i+95,su())}let n=Ce==="menu"||!ie?{x:0,z:2,h:0}:ie;ES(n.x,n.z,n.h,Ce==="ride"?Zt:0,t),oi.clear(),hS(i);let s=!!sn;for(let{i:o,g:a,x:c,z:l,bump:u}of _t){let h=Pa(o);if(!h){a.visible=!1;continue}let d=_t[o].baseY??h[2],f=_t[o].kind??h[4],g=Math.sin(vs.value*(f==="jar"?.95:1.55)+o*1.83),x=f==="jar"?.055:f==="wall"?.035:f==="grass"?.045:f==="vine"?.05:.07;a.position.set(c,d+g*x+(Jt?0:u*.2),-l),a.quaternion.copy(wt.quaternion),f&&a.rotateZ((f==="wall"?-.12:f==="grass"?.14:f==="vine"?-.08:.1)+g*.065);let m=_t[o];cS(m,i);let p=m.jarTrail;p&&(p.visible=f==="jar"&&!s&&!m.contact&&Ce==="ride"&&ai(m),p.visible&&Gb(p,c,a.position.y,l,o)),a.visible=(!s||o===Kt)&&!m.contact&&Ce!=="menu"&&ai(m),a.visible&&(ie.x-c)**2+(ie.z-l)**2<=38&&oi.add(o)}if(!va){for(let[o]of hf)o.visible=!0;nn.shadowMap.needsUpdate=!0}wt.updateMatrixWorld(),et.updateMatrixWorld(),DS(i),NS(i),friendshipGuideTick(performance.now());$("grassCue").hidden=true;let r=$("bagCoach");cu?.update({mode:Ce,language:An,camera:wt,locked:gn(),coach:r.hidden?"":r.dataset.phase,notice:directGuideActive&&touchDriveMode==='direct'&&!gn()?"touchDrive":uf>performance.now()?lf:"",noticeToken:Yg,nearIds:RS(i),dust:!!sn||ri.length>0||GoldField.busy,now:performance.now()}),gn()&&$("donkeyBubble").hidden&&($("grassCue").hidden=false,PS()),starterCueFrame(i),syncSideDock(i),GoldField.frame(i),lS(i),DonkeySound.tick(i),nn.render(Wt,wt),va||(document.documentElement.classList.add("scene-ready"),va=!0,tf=1/0,nf=1/0)}function Sf(i){if(Ce!=="ride"||!oi.has(i)||!ai(_t[i]))return!1;let{g:e,x:t,z:n}=_t[i];let s=!1;for(let r of[0,.16,-.16]){Vl.copy(e.position),Vl.y+=r;let o=Vl.clone().project(wt);if(o.z<0||o.z>1||Math.abs(o.x)>1||Math.abs(o.y)>1)continue;Ud.subVectors(Vl,wt.position);let a=Ud.length();if(Lt.set(wt.position,Ud.normalize()),Lt.far=a-.025,!Ra(Lt).length){s=!0;break}}return s}var Yl=new I,kg=new I,zg=new I;function PS(){if(!gn())return;let i=$("grassCue"),e=_t[Kt],t=window.visualViewport,n=(t?.offsetLeft||0)+10,s=(t?.width||innerWidth)+n-20,r=Math.max((t?.offsetTop||0)+10,$("en").getBoundingClientRect().bottom+12),o=(t?.offsetTop||0)+(t?.height||innerHeight)-12,a=i.offsetWidth,c=i.offsetHeight,l=je.clamp,u=["map","hud","touch","stickSide","touchMode"].map(E=>$(E).getBoundingClientRect()).concat([...document.querySelectorAll("header .headerStack,header .langs")].map(E=>E.getBoundingClientRect())).filter(E=>E.width>0),h=(E,R)=>E>=n&&R>=r&&E+a<=s+1&&R+c<=o+1&&u.every(b=>E+a+4<=b.left||E>=b.right+4||R+c+4<=b.top||R>=b.bottom+4),d=e?.g.visible&&Sf(Kt),f=(n+s)/2,g=(r+o)/2,x=[];if(d){Yl.copy(e.g.position).setY(kl[2]).project(wt),f=(Yl.x+1)*innerWidth/2,g=(1-Yl.y)*innerHeight/2,zg.setFromMatrixColumn(wt.matrixWorld,0),kg.copy(e.g.position).setY(kl[2]).addScaledVector(zg,.53).project(wt);let E=Math.max(28,Math.abs((kg.x-Yl.x)*innerWidth/2)+11),R=l(f-a/2,n,Math.max(n,s-a));x=[[f+E,g-c/2,"right"],[f-E-a,g-c/2,"left"],[R,g+E,"below"],[R,g-E-c,"above"]]}let m=l((n+s-a)/2,n,Math.max(n,s-a));x.push([m,(r+o-c)/2,"none"],[s-a,r,"none"]);for(let E of u)x.push([m,E.bottom+8,"none"],[m,E.top-c-8,"none"]);let p=["touch","stickSide","touchMode","hud"].map(E=>$(E).getBoundingClientRect()).filter(E=>E.width>0),y=Math.min(o,...p.map(E=>E.top-8)),v=(E,R)=>E>=n&&R>=r&&E+a<=s+1&&R+c<=o+1&&p.every(b=>E+a+4<=b.left||E>=b.right+4||R+c+4<=b.top||R>=b.bottom+4);x.push([m,Math.min(y-c,o-c),"none"],[s-a,r,"none"]);let[_,w,A]=x.find(([E,R])=>h(E,R))||x.find(([E,R])=>v(E,R))||[m,l(y-c,r,Math.max(r,o-c)),"none"];i.dataset.side=A,i.style.left=Math.round(_)+"px",i.style.top=Math.round(w)+"px",i.style.setProperty("--tip-x",Math.max(14,Math.min(f-_,a-14))+"px")}var Vg=30,Hg=4,xa=new I,Gg=new I,Wg=new I;function LS(i){if(Jt||!cr||!i)return;if(!Ai){let n=Vg*Hg,s=new ht;s.setAttribute("position",new st(new Float32Array(n*3),3).setUsage(Mi)),s.setAttribute("pollen",new st(new Float32Array(n),1).setUsage(Mi)),s.setAttribute("seed",new st(Float32Array.from({length:n},(o,a)=>Ye(a*11+23)),1));let r=new Gt({transparent:!0,depthWrite:!1,blending:di,toneMapped:!1,uniforms:{pixel:{value:Math.min(devicePixelRatio,1.4)}},vertexShader:"attribute float pollen;attribute float seed;uniform float pixel;varying float vP;varying float vS;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=pixel*clamp((8.+seed*9.)/max(.48,-p.z),1.45,5.);vP=pollen;vS=seed;}",fragmentShader:"varying float vP;varying float vS;void main(){float r=length(gl_PointCoord-.5);if(r>=.48||vP<=.005)discard;float a=(1.-smoothstep(.04,.48,r))*vP;vec3 gold=mix(vec3(.81,.39,.045),vec3(1.,.69+vS*.10,.17+vS*.08),1.-smoothstep(.10,.48,r));gl_FragColor=vec4(gold,a);}"});Ai=new Jn(s,r),Ai.name="Gold dust into the cloth pouch",Ai.frustumCulled=!1,Wt.add(Ai)}let e=i.g.position.clone(),t=Array.from({length:Vg},(n,s)=>{let[r,o]=i.strokeSeeds?.[s]||[0,0];return Tt(r*i.scale,o*i.scale,0).applyQuaternion(i.g.quaternion).add(e)});ri.length>=Hg&&ri.shift(),ri.push({marks:t,time:performance.now(),salt:Math.random()*1e4})}function DS(i){if(!Ai)return;if(Ai.visible=Ce==="ride"&&ri.length>0,!Ai.visible){ri.length=0;Ai.geometry.setDrawRange(0,0);return}cr.getWorldPosition(Gg),Wg.setFromMatrixColumn(et.matrixWorld,0).normalize();let{position:e,pollen:t}=Ai.geometry.attributes,n=0;for(let s=ri.length-1;s>=0;s--)i-ri[s].time>1470&&ri.splice(s,1);for(let s of ri)for(let[r,o]of s.marks.entries()){let a=s.salt+r*19,c=Ye(a)*95,l=1170+Ye(a+1)*120,u=je.clamp((i-s.time-c)/l,0,1),h=je.smoothstep(u,0,.84),d=Math.sin(Math.PI*h),f=(Ye(a+5)-.5)*.34*d,g=Math.min(1,Math.max(0,(i-s.time)/80)),x=g*(1-je.smoothstep(u,.95,1));xa.copy(o).lerp(Gg,h).addScaledVector(Wg,f);xa.y+=d*(.08+Ye(a+8)*.14)+.13*h*(1-je.smoothstep(u,.84,1))-.055*je.smoothstep(u,.84,1);e.setXYZ(n,xa.x,xa.y,xa.z);t.setX(n++,x*(.65+.35*Ye(a+3)))}e.needsUpdate=t.needsUpdate=!0,Ai.geometry.setDrawRange(0,n)}function US(i){let e=kn(i),t=JSON.stringify([e[0],e[4]]);if(Nd.has(t))return Nd.get(t);let n=document.createElement("canvas");n.width=n.height=160;let s=n.getContext("2d",{willReadFrequently:!0});s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff";let r=e[0].includes("/")||e[0].includes("|"),o=e[0].includes("/"),a=e[0].split(o?"/":"|");s.font=(r?67:128)+'px "Visd Oasis Characters","Visd Oasis Kai","PingFang SC",sans-serif';for(let[U,O]of a.entries()){let q=r&&!o?80+(U-.5)*68:80,W=o?80+(U-.5)*65:80,ee=pa[e[4]];if(ee){let{cx:V,cy:ne,scale:ce}=ee;s.save(),s.translate(q,W),s.scale(ce*.57,-ce*.57),s.translate(-V,-ne),s.fill(qg[e[4]]),s.restore()}else s.fillText(O,q,W)}let c=s.getImageData(0,0,160,160).data,l=160,u=160,h=0,d=0;for(let U=0;U<160;U++)for(let O=0;O<160;O++)c[(U*160+O)*4+3]>128&&(l=Math.min(l,O),u=Math.min(u,U),h=Math.max(h,O),d=Math.max(d,U));if(l>h)return null;let f=48,g=h-l+1,x=d-u+1,m=Math.max(g,x)/f,p=Math.max(1,Math.ceil(g/m)),y=Math.max(1,Math.ceil(x/m)),v=new Uint8Array(p*y);for(let U=0;U<y;U++)for(let O=0;O<p;O++){let q=0;for(let W=0;W<3;W++)for(let ee=0;ee<3;ee++){let V=Math.min(159,Math.floor(l+(O+(ee+.5)/3)*m)),ne=Math.min(159,Math.floor(u+(U+(W+.5)/3)*m));q+=c[(ne*160+V)*4+3]}v[U*p+O]=q>1035?1:0}let _=[],w=[],A=[],E=[],R=(U,O,q,W,ee,V,ne)=>{U.push(...q,...W,...ee,...q,...ee,...V);for(let ce=0;ce<6;ce++)O.push(...ne)},b=(U,O,q)=>[(U-p*.5)/f,(y*.5-O)/f,q],S=.052,L=(U,O)=>U>=0&&U<p&&O>=0&&O<y&&v[O*p+U];for(let U=0;U<y;U++)for(let O=0;O<p;O++)if(L(O,U)){let q=b(O,U,S),W=b(O,U+1,S),ee=b(O+1,U+1,S),V=b(O+1,U,S),ne=b(O,U,-S),ce=b(O,U+1,-S),ge=b(O+1,U+1,-S),_e=b(O+1,U,-S);R(_,A,q,W,ee,V,[0,0,1]),R(_,A,_e,ge,ce,ne,[0,0,-1]),L(O-1,U)||R(w,E,ne,ce,W,q,[-1,0,0]),L(O+1,U)||R(w,E,V,ee,ge,_e,[1,0,0]),L(O,U-1)||R(w,E,ne,q,V,_e,[0,1,0]),L(O,U+1)||R(w,E,W,ce,ge,ee,[0,-1,0])}let N=new ht;return N.setAttribute("position",new tt([..._,...w],3)),N.setAttribute("normal",new tt([...A,...E],3)),N.addGroup(0,_.length/3,0),N.addGroup(_.length/3,w.length/3,1),Nd.set(t,N),N}function NS(i){if(!Ei)return;let e=Ce==="menu"?[]:ho();for(let[r,o]of ba)(i>=o||!e.includes(r))&&ba.delete(r);let n=[...new Map(e.filter(r=>!ba.has(r)).map(r=>[JSON.stringify([kn(r)[0],kn(r)[4]]),r])).values()].slice(-7),s=n.join(",");if(s!==fg){let r=new Set(Ei.children.map(o=>o.userData.id));Ei.clear();for(let o=0;o<n.length;o++){let a=n[o],c=US(a);if(!c)continue;let l=new ut(c,[Qg,e0]);l.name="Pouch gold component "+kn(a)[0],l.userData.id=a;let u=n.length-1-o,h=u%3-1,d=.13*(u%2?1:-1)+.08*h;l.position.set(h*.022,.287-u*.022,.006+u*.002),l.rotation.set(-.94+u%2*.08,.09*h,d);let f=n.length===1?.108:u===0?.092:.074;l.userData.size=f,l.scale.setScalar(f),l.userData.arrival=r.has(a)||Jt?0:i,Ei.add(l)}fg=s}for(let r of Ei.children)if(r.userData.arrival){let o=je.smoothstep(i-r.userData.arrival,0,210);r.scale.setScalar(r.userData.size*(.18+.82*o)),o===1&&(r.userData.arrival=0)}}function ou(i,e=!1){if(!ie||!_t[i]||_t[i].contact||!ai(_t[i])||gn()&&i!==Kt||!e&&!Sf(i))return!1;if(i!==Kt)return GoldField.collect(i);if(i===Kt){if(fr(0))return!1;ie.inventory|=1,ie.intro=!0,ie.bagLesson=2,Na(),GoldField.hint()}else if(ie.hsk)ie.hskPicked.push(xf(i));else{let t=ha[i][0];ie.seen|=1<<i,ie.inventory|=1<<t}return!Jt&&cr&&ba.set(La(i),performance.now()+1400),LS(_t[i]),Vn(),po(),i!==Kt&&Da("stored",Jt?3200:4e3),!0}var Xt=null,_u=null,au=null,mo=null,rf=null,ii={i:-1,time:0,count:0,saidAt:-1/0},Tf="[data-part-tip]";function Ua(){clearTimeout(au),au=null}function go(){clearTimeout(_u),Ua(),mo=null,rf=null,Fn($("partTip"),!1)}function xo(){clearTimeout(_u),mo&&au===null&&(au=setTimeout(go,6e3))}$("partTip").addEventListener("pointerenter",Ua);$("partTip").addEventListener("pointerleave",xo);function wf(i,e,t,n=null){let s=kn(i);if(!s)return;Ua();let r=$("partTip"),o=Ad[s[0]],a=Oe("Un composant peut donner un indice sur le sens ou le son du sinogramme. La traduction porte sur le mot chinois complet, et non sur le composant seul.","A component can hint at the character\u2019s meaning or sound. Translation concerns the full Chinese word, not the component alone."),c=o?`<span class="partTipExample">${Oe("Exemple : ","Example: ")}${[...o[2]].map((R,b)=>`<ruby>${R}<rt>${o[3].split(" ")[b]}</rt></ruby>`).join("")} <span>\u2009=\u2009${gs(o[of()+2],An)}</span></span>`:"",l=s[4]==="chaLower"?Oe("Ce sont les traits de \u8336 sans la cl\xE9 de l\u2019herbe. Ce composant n\u2019a pas de prononciation ni de traduction propre. Le mot \u8336 se lit ch\xE1 et signifie \xAB th\xE9 \xBB.","These are the strokes of \u8336 without the grass radical. This component has no pronunciation or translation of its own. The word \u8336 is pronounced ch\xE1 and means \u201Ctea\u201D."):s[4]==="jieLower"?Oe("On voit ici le trac\xE9 du composant dans le sinogramme, et non le glyphe isol\xE9.","This is the shape the component takes inside the character, not its standalone glyph."):a;r.innerHTML=`<strong>${s[1]?Ia(s):gf(s)} <span>${hu(s)}</span></strong><span>${l}</span>${c}`,mo=n,Fn(r,!0);let u=r.offsetWidth,h=r.offsetHeight,d=window.visualViewport,f=(d?.offsetLeft||0)+8,g=(d?.offsetTop||0)+8,x=(d?.offsetLeft||0)+(d?.width||innerWidth)-8,m=(d?.offsetTop||0)+(d?.height||innerHeight)-8,p=R=>Math.max(f,Math.min(R,x-u)),y=R=>Math.max(g,Math.min(R,m-h)),v=Ce==="ride"?["touch","stickSide","touchMode","hud"].map(R=>$(R)).filter(R=>!R.hidden&&R.getBoundingClientRect().width).map(R=>R.getBoundingClientRect()):[],_=(R,b)=>v.every(S=>R+u+5<=S.left||R>=S.right+5||b+h+5<=S.top||b>=S.bottom+5),w=[p(e+12),y(t+h+13>m?t-h-13:t+13)],E=[w,[p(e-u-12),w[1]],[w[0],y(t-h-13)],[p(x-u),g],[f,g],...v.flatMap(R=>[[w[0],y(R.top-h-8)],[p(R.right+8),w[1]]])].find(([R,b])=>_(R,b))||[p(x-u),g];r.style.left=E[0]+"px",r.style.top=E[1]+"px"}document.addEventListener("pointerover",i=>{if(i.pointerType==="touch")return;let e=i.target.closest?.(Tf);if(!(!e||e.contains(i.relatedTarget))){if(mo===e){Ua();return}xo(),_u=setTimeout(()=>{e.isConnected&&wf(Number(e.dataset.partTip),i.clientX,i.clientY,e)},165)}});document.addEventListener("pointerout",i=>{let e=i.target.closest?.(Tf);e&&!e.contains(i.relatedTarget)&&xo()});var Af=!1;addEventListener("keydown",i=>{i.key==="Tab"?Af=!0:i.key==="Escape"&&go()},!0);addEventListener("pointerdown",i=>{Af=!1,i.target.closest?.("#partTip")||go()},!0);document.addEventListener("focusin",i=>{let e=i.target.closest?.(Tf);if(!e||!Af)return;let t=e.getBoundingClientRect();wf(Number(e.dataset.partTip),t.x+t.width*.5,t.bottom,e)});document.addEventListener("focusout",i=>{mo===i.target&&xo()});function Xg(i,e){if(Ce!=="ride"||Xt||!oi.size)return null;Ql.set(i/innerWidth*2-1,-e/innerHeight*2+1),Lt.setFromCamera(Ql,wt),Lt.far=8;for(let t of Lt.intersectObjects([...oi].map(n=>_t[n].plane),!1)){let n=_t.find(a=>a.plane===t.object),s=n.c,r=t.uv.x,o=1-t.uv.y;if(!(r<.04||r>.96||o<.04||o>.92)&&(Lt.far=t.distance-.019,!Ra(Lt).length))return n.i}return null}$("world").addEventListener("pointermove",i=>{if(i.pointerType!=="mouse"||Xt)return;let e=i.clientX,t=i.clientY;if(mo===$("world")&&rf===Xg(e,t)){Ua();return}xo(),_u=setTimeout(()=>{let n=Xg(e,t);n!==null&&(rf=n,wf(La(n),e,t,$("world")))},180)});$("world").addEventListener("pointerleave",xo);function FS(i){if(gn()||sn||i)return!1;Lt.far=45;for(let e of Lt.intersectObjects(_t.filter(t=>t.g.visible).map(t=>t.plane),!1)){let t=_t.find(d=>d.plane===e.object);if(!t||!e.uv)continue;let n=Math.floor(e.uv.x*t.c.width),s=Math.floor((1-e.uv.y)*t.c.height);if(n<0||n>=t.c.width||s<0||s>=t.c.height)continue;let r=Math.max(0,n-6),o=Math.max(0,s-6),a=Math.min(13,t.c.width-r),c=Math.min(13,t.c.height-o);if(!t.c.getContext("2d").getImageData(r,o,a,c).data.some((d,f)=>f%4===3&&d>45))continue;if(Lt.far=Math.max(0,e.distance-.018),Ra(Lt).length||oi.has(t.i)&&e.distance<=8)break;let u=performance.now(),h=ii.i===t.i&&u-ii.time<3e3;return ii={...ii,i:t.i,time:u,count:h?ii.count+1:1},ii.count>=2&&u-ii.saidAt>5e3&&(ii.saidAt=u,Da("approach",4200)),!0}return!1}function $l(){ii.i=-1,ii.time=0,ii.count=0}function OS(i=4){Lt.far=i;let e=[...Kd];Zd&&e.push(Zd),Ei&&e.push(...Ei.children);let t=Lt.intersectObjects(e,!1)[0];if(!t)return null;Lt.far=Math.max(0,t.distance-.008);let n=Ra(Lt)[0];return n&&!Kd.includes(n.object)?null:t}function directInputs(command,heading){
 const delta=fa(command.heading-heading),turn=je.clamp(delta/.62,-1,1);
 return {throttle:(command.reverse?-1:1)*command.strength*(.22+.78*Math.max(0,Math.cos(delta))),steer:turn};
}
function updateDirectCommand(event){
 const dx=event.clientX-Xt.x,dy=event.clientY-Xt.y,dist=Math.hypot(dx,dy);
 if(dist>9)Xt.moved=true;
 if(!Xt.moved||dist<7||gn()){directCommand=null;return;}
 const angle=Math.atan2(dx,-dy),reverse=dy>0&&Math.abs(dx)<dy*.62;
 directCommand={heading:fa(Xt.base+angle+(reverse?Math.PI:0)),reverse,strength:je.clamp((dist-7)/56,.08,1)};Ca=true;
}
function pointerLook(dx,dy){Ca=false;zn=je.clamp(fa(zn)-.0042*dx,-2.05,2.05);Ci=je.clamp(Ci+.004*dy,-.45,.47);xu();}
function meanTouch(){const a=[...directPoints.values()];return {x:a.reduce((n,p)=>n+p.x,0)/a.length,y:a.reduce((n,p)=>n+p.y,0)/a.length};}
const world=$('world');
world.addEventListener('pointerdown',i=>{
 if(Ce!=='ride')return;
 if(i.pointerType==='touch'&&touchDriveMode==='direct'){
   world.setPointerCapture(i.pointerId);directPoints.set(i.pointerId,{x:i.clientX,y:i.clientY});
   if(directPoints.size===1){directHadTwo=false;directPan=null;Xt={id:i.pointerId,x:i.clientX,y:i.clientY,moved:false,direct:true,base:ie.h+zn};}
   else{directHadTwo=true;directCommand=null;or=0;Zt=0;rr=0;if(Xt)Xt.moved=true;directPan=meanTouch();}
   return;
 }
 if(Xt)return;Xt={id:i.pointerId,x:i.clientX,y:i.clientY,lastX:i.clientX,lastY:i.clientY,moved:false};world.setPointerCapture(i.pointerId);
});
world.addEventListener('pointermove',i=>{
 if(directPoints.has(i.pointerId)){
   directPoints.set(i.pointerId,{x:i.clientX,y:i.clientY});
   if(directPoints.size>=2){const current=meanTouch();if(directPan)pointerLook(current.x-directPan.x,current.y-directPan.y);directPan=current;directCommand=null;return;}
   if(!directHadTwo&&Xt?.direct&&Xt.id===i.pointerId)updateDirectCommand(i);return;
 }
 if(Xt?.id!==i.pointerId||Xt.direct)return;
 if(Math.hypot(i.clientX-Xt.x,i.clientY-Xt.y)>6)Xt.moved=true;
 if(Xt.moved)pointerLook(i.clientX-Xt.lastX,i.clientY-Xt.lastY);Xt.lastX=i.clientX;Xt.lastY=i.clientY;
});
function pickWorld(i){Ql.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),Lt.setFromCamera(Ql,wt),Lt.far=8;if(GoldField.click())return;Lt.far=8;let t=[...oi].map(o=>_t[o].plane),n=Lt.intersectObjects(t,!1),s=OS();if(s&&!n.find(a=>a.distance<s.distance-.018)){$l(),rn("bag");return}let r=n.some(o=>{if(s&&o.distance>=s.distance-.018)return!1;let a=_t.findIndex(d=>d.plane===o.object),c=_t[a].voice,l=o.uv?.x,u=1-o.uv?.y,h=_t[a];return(Lt.far=o.distance-.018,Ra(Lt).length)?!1:c&&l>=c[0]&&l<=c[1]&&u>=c[2]&&u<=c[3]?(s0(Ub(kn(La(a)))),!0):ou(a,!0)});!r&&s?($l(),rn("bag")):(r||!FS(s))&&$l()}
world.addEventListener('pointerup',i=>{
 if(directPoints.has(i.pointerId)){
   const tap=!directHadTwo&&directPoints.size===1&&Xt?.id===i.pointerId&&!Xt.moved&&Math.hypot(i.clientX-Xt.x,i.clientY-Xt.y)<=9;
   directPoints.delete(i.pointerId);if(directCommand){Zt*=.35;rr=0;}directCommand=null;or=0;
   if(!directPoints.size){Xt=null;directPan=null;directHadTwo=false;}
   if(tap&&Ce==='ride')pickWorld(i);else $l();return;
 }
 if(Xt?.id!==i.pointerId||Xt.direct)return;
 const tap=!Xt.moved&&Math.hypot(i.clientX-Xt.x,i.clientY-Xt.y)<=6;Xt=null;
 if(tap&&Ce==='ride')pickWorld(i);else $l();
});
world.addEventListener('pointercancel',i=>{if(directPoints.has(i.pointerId)){cancelDirect();or=0;}else Xt=null;});
world.addEventListener('lostpointercapture',i=>{if(directPoints.has(i.pointerId)){cancelDirect();or=0;}else if(Xt?.id===i.pointerId)Xt=null;});
function BS(i){if(Ce===i){rn("ride");return}Ce==="ride"&&rn(i)}var kS=/^(Arrow(Up|Down|Left|Right)|Key[WZQASD])$/;addEventListener("keydown",i=>{if(!i.target.closest?.("select,input,textarea,[contenteditable=true]")){if(Ce==="ride"&&kS.test(i.code)){go(),gn()||lu.add(i.code),i.preventDefault();return}if(!i.repeat){if(i.code==="KeyO"&&BS("bag"),i.code==="KeyM"&&h0(),i.code==="KeyR"&&Ce==="ride"&&S0(),Ce==="rank"&&i.key==="Tab"){let e=[...$("rankDialog").querySelectorAll("button")],t=e.indexOf(document.activeElement);e[(t+(i.shiftKey?e.length-1:1))%e.length].focus({preventScroll:!0}),i.preventDefault();return}i.code==="Escape"&&(Ce==="rank"?du():Ce==="ride"?(Vn(),rn("menu")):Ce==="bag"?rn("ride"):Ce==="hsk"&&c0()),i.code==="KeyE"&&Ce==="ride"&&!ou(Kt,gn())&&[...oi].sort((e,t)=>wt.position.distanceTo(_t[e].g.position)-wt.position.distanceTo(_t[t].g.position)).some(e=>ou(e))}}});// First-use default stays left, with a persistent, immediately reversible switch.
var joystickSide=af('joystickSide')==='right'?'right':'left',lastSideDock=-Infinity,lastSideCenter=-1;
function applyJoystickSide(){
 const root=document.documentElement;joystickSide=joystickSide|| (af('joystickSide')==='right'?'right':'left');root.dataset.joystickSide=joystickSide;
 const button=$('stickSide'),toRight=joystickSide==='left';
 const label=An==='fr'?(toRight?'Déplacer le joystick à droite':'Déplacer le joystick à gauche'):(toRight?'Move joystick to the right':'Move joystick to the left');
 button.title=label;button.setAttribute('aria-label',label);
}
function syncSideDock(now,force=false){
 if(touchDriveMode==='direct'||joystickSide!=='right'||Ce!=='ride'||$('touch').hidden)return;
 if(!force&&now-lastSideDock<100)return;lastSideDock=now;
 const root=document.documentElement,v=window.visualViewport,t=v?.offsetTop||0,h=v?.height||innerHeight,rect=$('touch').getBoundingClientRect(),radius=rect.width/2;
 const map=$('map'),mapRect=map.getBoundingClientRect();let floor=map.hidden?0:mapRect.bottom+5;
 if(gn()&&starterMarker&&!starterMarker.hidden){const label=starterMarker.querySelector('.starterAction').getBoundingClientRect();floor=Math.max(floor,label.bottom+5);}
 // A narrow portrait phone needs its right-hand control below the actual
 // pouch's reachable center. Keep this stable instead of chasing camera sway.
 const narrowPortrait=(v?.width||innerWidth)<=375&&innerHeight>innerWidth;
 const preferred=t+h*(!gn()&&narrowPortrait?.82:.5);
 const center=Math.round(Math.min(t+h-radius-12,Math.max(preferred,floor+49+radius)));
 if(center!==lastSideCenter||force){lastSideCenter=center;root.style.setProperty('--right-stick-center',center+'px');nu();}
}
$('stickSide').addEventListener('click',e=>{
 e.stopPropagation();if(Ce!=='ride')return;Na();joystickSide=joystickSide==='left'?'right':'left';cf('joystickSide',joystickSide);applyJoystickSide();lastSideCenter=-1;syncSideDock(performance.now(),true);nu();
});
var mn=$("joystick");function T0(){let i=wn.id;wn.id=null,wn.x=wn.y=rr=0,delete mn.dataset.active,mn.style.removeProperty("--stick-x"),mn.style.removeProperty("--stick-y"),i!==null&&mn.hasPointerCapture(i)&&mn.releasePointerCapture(i)}function Na(){lu.clear(),T0(),cancelDirect()}addEventListener("keyup",i=>lu.delete(i.code));addEventListener("blur",()=>{Na(),Vn()});addEventListener("pagehide",()=>{Na(),Vn()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Na(),Vn())});function w0(i){let e=mn.getBoundingClientRect(),t=i.clientX-e.left-e.width/2,n=i.clientY-e.top-e.height/2,s=Math.hypot(t,n),r=e.width*.265,o=Math.min(1,r/(s||1)),a=je.clamp((s-r*.14)/(r*.86),0,1);wn.x=s?t/s*a:0,wn.y=s?n/s*a:0,mn.style.setProperty("--stick-x",Math.round(t*o)+"px"),mn.style.setProperty("--stick-y",Math.round(n*o)+"px")}mn.addEventListener("contextmenu",i=>i.preventDefault());mn.addEventListener("pointerdown",i=>{Ce!=="ride"||gn()||wn.id!==null||i.button!==0||(i.preventDefault(),go(),wn.id=i.pointerId,mn.setPointerCapture(i.pointerId),mn.dataset.active="",w0(i))});mn.addEventListener("pointermove",i=>{i.pointerId===wn.id&&w0(i)});for(let i of["pointerup","pointercancel","lostpointercapture"])mn.addEventListener(i,e=>{e.pointerId===wn.id&&T0()});function yu(){let i=window.visualViewport,e=document.documentElement,t=i?.width||e.clientWidth,n=i?.height||e.clientHeight,s=Math.max(0,i?.offsetLeft||0),r=Math.max(0,i?.offsetTop||0),o={"--visible-width":t,"--view-left":s,"--view-top":r,"--view-right":Math.max(0,e.clientWidth-t-s),"--view-bottom":Math.max(0,e.clientHeight-n-r)};for(let[a,c]of Object.entries(o))e.style.setProperty(a,c+"px");e.style.setProperty("--visible-height",n+"px"),e.toggleAttribute("data-tight-ride",(qt||mf.matches)&&t<300),nu()}yu();window.visualViewport?.addEventListener("resize",yu);window.visualViewport?.addEventListener("scroll",yu);addEventListener("resize",yu);mf.addEventListener("change",po);addEventListener("resize",()=>{Ta(),pr(),r0(),iu()});document.fonts.ready.then(()=>{pr(),nu()});// Field-learning candidate for the existing Turpan engine. All geometry and input
// remain the original game's; only the learning loop is changed.
// Local, original OpenAI Sound effects; no remote API or runtime synthesis.
// The pronunciation channel always has priority over the donkey effects.
Dn.fr.touchDrive="Hi-han ! On peut glisser le doigt dans la direction souhaitée pour avancer.";
Dn.en.touchDrive="Hee-haw! Drag your finger in the direction you want us to go.";
Dn.fr.rest="Une petite pause, ça fait du bien.";
Dn.en.rest="A little rest feels good.";
Dn.fr.friendship="Le peuplier et le saule ont des racines entrelacées. Un joli symbole d’amitié !";
Dn.en.friendship="The poplar and willow have intertwined roots. A lovely symbol of friendship!";
let friendshipVisit={run:null,shown:false,last:-Infinity};
function friendshipGuideTick(now){
 if(Ce!=="ride"||!ie)return false;
 if(friendshipVisit.run!==ie)friendshipVisit={run:ie,shown:false,last:-Infinity};
 const a=ar?.userData.friendshipGarden?.anchors;if(!a?.length)return false;
 const d=Math.min(...a.map(v=>Math.hypot(ie.x-v[0],ie.z+v[2])));
 if(d>10){friendshipVisit.shown=false;return false;}
 if(d>7.5||friendshipVisit.shown||now-friendshipVisit.last<30000||gn()||sn||GoldField.busy||ri.length||!$("goldKnowledge")?.hidden)return false;
 const coach=$("bagCoach");if(!coach.hidden&&(coach.dataset.phase==="open"||coach.dataset.phase==="assemble"))return false;
 if(uf>now&&!["approach","obstacle","rest"].includes(lf))return false;
 friendshipVisit.shown=true;friendshipVisit.last=now;ie.friendshipSeen=true;Da("friendship",7000);Vn();return true;
}

const DonkeySound=(()=>{
 const files={treasure:"Donkey_Treasure.mp3",bump:"Donkey_Bump.mp3",rest:"Donkey_Rest.mp3"},volume={treasure:1.35,bump:1.45,rest:2.65};
 const cooldown={treasure:5500,bump:1800,rest:30000};
 const raw=Promise.all(Object.entries(files).map(async([k,name])=>[k,await fetch(df+"sound/"+name).then(r=>{if(!r.ok)throw Error("Sound asset not found "+name);return r.arrayBuffer()})])).catch(e=>{console.warn("Donkey sounds unavailable",e);return []});
 let ctx=null,ready=null,buffers={},source=null,pan=null,playing=null,generation=0,last={},idleStart=0,idleDone=false;
 function unlock(){
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   try{if(!ctx){ctx=new AC();ready=raw.then(async entries=>{for(const [k,b] of entries)buffers[k]=await ctx.decodeAudioData(b.slice(0));return buffers}).catch(e=>{console.warn("Donkey sound decode failed",e);return {}})}
   if(ctx.state==="suspended")ctx.resume().catch(()=>{});
   }catch(e){console.warn("Donkey sound unavailable",e)}
 }
 document.addEventListener("pointerdown",unlock,{passive:true,capture:true});document.addEventListener("keydown",unlock,{passive:true,capture:true});
 function stop(){generation++;if(source){try{source.stop()}catch{}source=null}if(pan){try{pan.disconnect()}catch{}pan=null}playing=null}
 function speaking(){return !!wordUtterance||!!Fd&&!Fd.paused&&!Fd.ended;}
 function play(kind){
   const now=performance.now();if(mutedAll||Ce!=="ride"||document.hidden||speaking()||GoldField.busy||!ctx||!files[kind]||now-(last[kind]??-Infinity)<cooldown[kind])return false;
   if(playing&&kind!=="bump")return false;
   stop();const token=generation;last[kind]=now;
   ready?.then(()=>{
     if(mutedAll||token!==generation||Ce!=="ride"||document.hidden||speaking()||GoldField.busy||performance.now()-now>1800||ctx.state!=="running"||!buffers[kind])return;
     const src=ctx.createBufferSource(),gain=ctx.createGain();src.buffer=buffers[kind];gain.gain.value=volume[kind];src.connect(gain);
     if(ctx.createStereoPanner){pan=ctx.createStereoPanner();gain.connect(pan);pan.connect(ctx.destination)}else gain.connect(ctx.destination);
     source=src;playing=kind;src.onended=()=>{try{src.disconnect();gain.disconnect()}catch{}if(source===src){source=null;pan?.disconnect();pan=null;playing=null}};src.start();
   });return true;
 }
 function tick(time){
   if(Ce!=="ride"||gn()||document.hidden){idleStart=0;idleDone=false;return}
   if(pan&&$g?.[0]&&wt){const pt=$g[0].getWorldPosition(new I()).project(wt);if(Number.isFinite(pt.x))pan.pan.value=Math.max(-.62,Math.min(.62,pt.x*.6))}
   if(Math.abs(Zt)>.025||wn.id!==null||lu.size){idleStart=0;idleDone=false;return}
   if(!idleStart)idleStart=time;
   if(!idleDone&&time-idleStart>26000&&!speaking()&&!GoldField.busy&&!playing){idleDone=true;Da("rest",3500);}
 }
 document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()});
 return {play,stop,tick};
})();
const GoldField = (() => {
  const examples = {
  "花": [
    [
      "鲜花",
      "xiān huā",
      "fleurs fraîches",
      "fresh flowers"
    ],
    [
      "开花",
      "kāi huā",
      "fleurir",
      "to bloom"
    ]
  ],
  "草": [
    [
      "青草",
      "qīng cǎo",
      "herbe verte",
      "green grass"
    ],
    [
      "草地",
      "cǎo dì",
      "pelouse",
      "grassy area"
    ]
  ],
  "菜": [
    [
      "蔬菜",
      "shū cài",
      "légumes",
      "vegetables"
    ],
    [
      "做菜",
      "zuò cài",
      "préparer des plats",
      "to cook a dish"
    ]
  ],
  "茶": [
    [
      "喝茶",
      "hē chá",
      "boire du thé",
      "to drink tea"
    ],
    [
      "茶叶",
      "chá yè",
      "feuilles de thé",
      "tea leaves"
    ]
  ],
  "苹": [
    [
      "苹果",
      "píng guǒ",
      "pomme",
      "apple"
    ]
  ],
  "蕉": [
    [
      "香蕉",
      "xiāng jiāo",
      "banane",
      "banana"
    ]
  ],
  "药": [
    [
      "吃药",
      "chī yào",
      "prendre un médicament",
      "to take medicine"
    ],
    [
      "药店",
      "yào diàn",
      "pharmacie",
      "pharmacy"
    ]
  ],
  "节": [
    [
      "节日",
      "jié rì",
      "fête",
      "festival"
    ],
    [
      "季节",
      "jì jié",
      "saison",
      "season"
    ]
  ],
  "蓝": [
    [
      "蓝色",
      "lán sè",
      "couleur bleue",
      "blue color"
    ]
  ],
  "获": [
    [
      "获得",
      "huò dé",
      "obtenir",
      "to obtain"
    ]
  ],
  "苦": [
    [
      "苦瓜",
      "kǔ guā",
      "melon amer",
      "bitter melon"
    ],
    [
      "辛苦",
      "xīn kǔ",
      "pénible",
      "arduous"
    ]
  ],
  "落": [
    [
      "落叶",
      "luò yè",
      "feuilles tombées",
      "fallen leaves"
    ],
    [
      "落下",
      "luò xià",
      "tomber",
      "to fall"
    ]
  ],
  "葡": [
    [
      "葡萄",
      "pú táo",
      "raisin",
      "grapes"
    ]
  ],
  "萄": [
    [
      "葡萄",
      "pú táo",
      "raisin",
      "grapes"
    ]
  ],
  "艺": [
    [
      "艺术",
      "yì shù",
      "art",
      "art"
    ]
  ],
  "著": [
    [
      "著名",
      "zhù míng",
      "célèbre",
      "famous"
    ],
    [
      "著作",
      "zhù zuò",
      "ouvrage",
      "written work"
    ]
  ],
  "薄": [
    [
      "薄片",
      "báo piàn",
      "tranche fine",
      "thin slice"
    ],
    [
      "薄弱",
      "bó ruò",
      "faible",
      "weak"
    ]
  ],
  "藏": [
    [
      "躲藏",
      "duǒ cáng",
      "se cacher",
      "to hide"
    ],
    [
      "西藏",
      "xī zàng",
      "Tibet",
      "Tibet"
    ]
  ],
  "范": [
    [
      "模范",
      "mó fàn",
      "modèle à suivre",
      "role model"
    ]
  ],
  "荐": [
    [
      "推荐",
      "tuī jiàn",
      "recommander",
      "to recommend"
    ]
  ],
  "劳": [
    [
      "劳动",
      "láo dòng",
      "travail",
      "labor"
    ]
  ],
  "茄": [
    [
      "茄子",
      "qié zi",
      "aubergine",
      "eggplant"
    ],
    [
      "雪茄",
      "xuě jiā",
      "cigare",
      "cigar"
    ]
  ],
  "荣": [
    [
      "光荣",
      "guāng róng",
      "gloire",
      "glory"
    ]
  ],
  "蔬": [
    [
      "蔬菜",
      "shū cài",
      "légumes",
      "vegetables"
    ]
  ],
  "营": [
    [
      "营地",
      "yíng dì",
      "campement",
      "camp"
    ],
    [
      "经营",
      "jīng yíng",
      "exploiter une entreprise",
      "to run a business"
    ]
  ],
  "菊": [
    [
      "菊花",
      "jú huā",
      "chrysanthème",
      "chrysanthemum"
    ]
  ],
  "菌": [
    [
      "细菌",
      "xì jūn",
      "bactéries",
      "bacteria"
    ]
  ],
  "薯": [
    [
      "红薯",
      "hóng shǔ",
      "patate douce",
      "sweet potato"
    ]
  ],
  "薪": [
    [
      "薪水",
      "xīn shuǐ",
      "salaire",
      "salary"
    ]
  ],
  "蓄": [
    [
      "蓄水",
      "xù shuǐ",
      "stocker l’eau",
      "to store water"
    ]
  ],
  "英": [
    [
      "英语",
      "yīng yǔ",
      "anglais (langue)",
      "English (language)"
    ],
    [
      "英雄",
      "yīng xióng",
      "héros",
      "hero"
    ]
  ]
};
  const notes={
  "花": [
    "艹 évoque les plantes. 化 (huà) est le composant phonétique de 花 (huā) : même consonne initiale et même finale, mais des tons différents. 花 désigne « fleur ».",
    "艹 indicates plants. 化 (huà) is the phonetic component of 花 (huā): they share the initial and final but differ in tone. 花 means flower."
  ],
  "草": [
    "艹 évoque les plantes. 早 (zǎo) est le composant phonétique de 草 (cǎo) : même finale ao et même troisième ton.",
    "艹 indicates plants. 早 (zǎo) is the phonetic component of 草 (cǎo): the same final ao and third tone."
  ],
  "菜": [
    "艹 indique les végétaux comestibles. 采 (cǎi) est le composant phonétique de 菜 (cài) : mêmes consonne initiale et finale, tons différents.",
    "艹 indicates edible plants. 采 (cǎi) is the phonetic component of 菜 (cài): the same initial and final, but different tones."
  ],
  "茶": [
    "艹 évoque le théier. La forme inférieure dérive de 余 dans l’ancienne graphie 荼. Ce composant graphique n’est pas un sinogramme autonome dans 茶.",
    "艹 refers to the tea plant. The lower shape derives from 余 in the older form 荼. It is not a standalone character in 茶."
  ],
  "苹": [
    "Dans la graphie simplifiée 苹 de 苹果, 艹 évoque les plantes et 平 (píng) donne la même prononciation que 苹 (píng).",
    "In simplified 苹 as in 苹果, 艹 indicates plants and 平 (píng) gives the same pronunciation as 苹 (píng)."
  ],
  "蕉": [
    "艹 évoque les plantes. 焦 (jiāo) est le composant phonétique de 蕉 (jiāo) : même prononciation. 蕉 s’emploie notamment dans 香蕉.",
    "艹 indicates plants. 焦 (jiāo) is the phonetic component of 蕉 (jiāo): identical pronunciation. 蕉 occurs in 香蕉."
  ],
  "药": [
    "艹 évoque les plantes médicinales. Dans la graphie simplifiée 药, 约 forme le bas. Sa lecture yāo peut aider à mémoriser yào, qui diffère par le ton.",
    "艹 indicates medicinal plants. In simplified 药, 约 forms the lower part. Its reading yāo is a useful memory cue for yào, which differs in tone."
  ],
  "葡": [
    "艹 indique la vigne. 匍 (pú) est le composant phonétique de 葡 (pú) : même prononciation. 葡萄 désigne « raisin ».",
    "艹 indicates the grapevine. 匍 (pú) is the phonetic component of 葡 (pú): identical pronunciation. 葡萄 means grapes."
  ],
  "萄": [
    "艹 indique une plante. 匋 (táo) est le composant phonétique de 萄 (táo) : même prononciation. 葡萄 désigne « raisin ».",
    "艹 indicates a plant. 匋 (táo) is the phonetic component of 萄 (táo): identical pronunciation. 葡萄 means grapes."
  ],
  "节": [
    "La graphie simplifiée 节 combine 艹 et la forme 卩. Le sinogramme désignait à l’origine un nœud de bambou. 卩 n’est pas le composant phonétique historique.",
    "Simplified 节 combines 艹 and the shape 卩. It originally meant a bamboo joint. 卩 is not the historical phonetic component."
  ],
  "蓝": [
    "艹 rappelle la plante qui fournissait une teinture bleue. 监 est le composant phonétique historique de 蓝, malgré des prononciations modernes différentes.",
    "艹 recalls the plant used to make blue dye. 监 is the historical phonetic component of 蓝 despite their different modern pronunciations."
  ],
  "获": [
    "Dans 获, 艹, 犭 et 犬 forment la graphie simplifiée. Le sens « obtenir » vient notamment de la capture d’animaux. 艹 n’est pas ici un indice de sens végétal.",
    "In 获, 艹, 犭 and 犬 make up the simplified form. The meaning obtain is related to capturing animals. 艹 does not indicate plant meaning here."
  ],
  "苦": [
    "艹 renvoie au sens originel de plante amère. 古 (gǔ) est le composant phonétique de 苦 (kǔ) : même finale u et même troisième ton, consonnes initiales g et k différentes.",
    "艹 reflects the original meaning of a bitter plant. 古 (gǔ) is the phonetic component of 苦 (kǔ): same final u and same third tone, but different initials g and k."
  ],
  "落": [
    "艹 évoque les plantes et la chute des feuilles. 洛 (luò) est le composant phonétique de 落 (luò) : même prononciation pour ce sens.",
    "艹 indicates plants and the falling of leaves. 洛 (luò) is the phonetic component of 落 (luò): identical pronunciation in this sense."
  ],
  "艺": [
    "艺 signifiait à l’origine « cultiver », d’où les sens de savoir-faire et d’art. Dans la graphie simplifiée, 乙 est un composant graphique, pas le composant phonétique historique.",
    "艺 originally meant cultivating plants, later skill and art. In the simplified form, 乙 is a graphic component, not the historical phonetic component."
  ],
  "著": [
    "者 (zhě) est le composant phonétique historique de 著 (zhù). Le sinogramme signifiait d’abord « manifeste » ; 著名 désigne ce qui est célèbre.",
    "者 (zhě) is the historical phonetic component of 著 (zhù). The character originally meant conspicuous; 著名 means famous."
  ],
  "薄": [
    "艹 évoquait à l’origine des végétaux serrés. 溥 est le composant phonétique historique de 薄 ; les prononciations actuelles diffèrent.",
    "艹 originally referred to dense vegetation. 溥 is the historical phonetic component of 薄; their modern pronunciations differ."
  ],
  "藏": [
    "藏 comporte 艹 et le composant phonétique 臧 (zāng). 藏 (cáng, zàng) conserve la finale ang mais ses tons et ses consonnes initiales peuvent différer.",
    "藏 contains 艹 and the phonetic component 臧 (zāng). 藏 (cáng, zàng) shares the final ang, but its tones and initials can differ."
  ],
  "范": [
    "氾 (fàn) est le composant phonétique de 范 (fàn) : même prononciation. La forme simplifiée 范 sert aussi pour le sens « modèle ».",
    "氾 (fàn) is the phonetic component of 范 (fàn): identical pronunciation. The simplified form 范 also means model."
  ],
  "荐": [
    "荐 comporte 艹 et 存, son composant phonétique historique. Il désignait autrefois une natte d’herbes ; la graphie simplifiée sert aussi au sens « recommander ».",
    "荐 contains 艹 and 存, its historical phonetic component. It once meant a grass mat; the simplified form is also used for recommend."
  ],
  "劳": [
    "力 évoque l’effort. Dans 劳, 艹 et 冖 résultent de la simplification graphique ; le haut ne signifie pas « herbe » dans ce sinogramme.",
    "力 indicates effort. In 劳, 艹 and 冖 result from graphic simplification; the top does not mean grass in this character."
  ],
  "茄": [
    "艹 évoque les plantes. 加 (jiā) est le composant phonétique de 茄, lu jiā dans 雪茄 et qié dans 茄子.",
    "艹 indicates plants. 加 (jiā) is the phonetic component of 茄, pronounced jiā in 雪茄 and qié in 茄子."
  ],
  "荣": [
    "木 rappelle le sens originel d’un arbre. Dans 荣, 艹 et 冖 résultent d’une simplification graphique ; le sens s’est étendu à la prospérité et à l’honneur.",
    "木 recalls the original meaning of a tree. In 荣, 艹 and 冖 result from graphic simplification; the meaning extended to prosperity and honor."
  ],
  "蔬": [
    "艹 indique les plantes comestibles. 疏 (shū) est le composant phonétique de 蔬 (shū) : même prononciation.",
    "艹 indicates edible plants. 疏 (shū) is the phonetic component of 蔬 (shū): identical pronunciation."
  ],
  "营": [
    "营 désignait à l’origine un lieu d’habitation entouré, puis un camp. Les formes 艹, 冖 et 吕 correspondent à la graphie simplifiée, non à une combinaison de leurs sens.",
    "营 originally referred to an enclosed dwelling, later a camp. 艹, 冖 and 吕 are shapes in the simplified form, not a combination of their individual meanings."
  ],
  "菊": [
    "艹 évoque la plante. 匊 (jū) est le composant phonétique de 菊 (jú) : même syllabe ju, mais des tons différents.",
    "艹 indicates the plant. 匊 (jū) is the phonetic component of 菊 (jú): the same syllable ju, but different tones."
  ],
  "菌": [
    "艹 évoquait à l’origine les champignons. 囷 (qūn) est le composant phonétique de 菌 (jūn) : même finale ün (notée un après j et q) et même premier ton.",
    "艹 originally referred to fungi. 囷 (qūn) is the phonetic component of 菌 (jūn): the same final ün (written un after j and q) and first tone."
  ],
  "薯": [
    "艹 évoque les plantes à tubercules. 署 (shǔ) est le composant phonétique de 薯 (shǔ) : même prononciation.",
    "艹 indicates tuber plants. 署 (shǔ) is the phonetic component of 薯 (shǔ): identical pronunciation."
  ],
  "薪": [
    "艹 précise le sens de bois de chauffe porté autrefois par 新, auquel il a été ajouté. 新 (xīn) et 薪 (xīn) ont la même prononciation. Le sens s’est étendu au salaire.",
    "艹 clarifies the old firewood meaning of 新, to which it was added. 新 (xīn) and 薪 (xīn) have identical pronunciation. The meaning later extended to salary."
  ],
  "蓄": [
    "畜 est le composant phonétique de 蓄. Il se lit aussi xù, exactement comme 蓄 (xù), qui signifie « accumuler, conserver ».",
    "畜 is the phonetic component of 蓄. It can also be pronounced xù, identical to 蓄 (xù), meaning accumulate or store."
  ],
  "英": [
    "艹 rappelle le sens ancien de fleur. 央 (yāng) est le composant phonétique historique de 英 (yīng) : même premier ton, finales différentes.",
    "艹 recalls the old meaning flower. 央 (yāng) is the historical phonetic component of 英 (yīng): same first tone, different finals."
  ],
  "苗": [
    "艹 et 田 évoquent ensemble des jeunes plantes poussant dans un champ. 苗 est formé par le sens de ces deux composants.",
    "艹 and 田 together depict young plants growing in a field. 苗 combines the meanings of these two components."
  ],
  "萌": [
    "艹 évoque les plantes. 明 (míng) est le composant phonétique de 萌 (méng) : même consonne initiale et même deuxième ton, finales différentes.",
    "艹 indicates plants. 明 (míng) is the phonetic component of 萌 (méng): same initial and second tone, different finals."
  ]
};
  let meshes=new Map(), active=null, latest=null, dust=null, sprite=null, lastMap=0;
  let hintUntil=0, hintEl=document.createElement('div');hintEl.id='realPouchHint';hintEl.setAttribute('role','status');hintEl.hidden=true;document.body.append(hintEl);
  function hint(){hintUntil=performance.now()+9000;}
  function hintFrame(time){
    hintEl.hidden=true;if(Ce!=='ride'||time>hintUntil||!cr||!fr(0)||latest||directGuideActive)return;
    const v=cr.getWorldPosition(new I()).project(wt);
    if(v.z<0||v.z>1||Math.abs(v.x)>.95||Math.abs(v.y)>.93)return;
    const x=(v.x+1)*innerWidth/2,y=(1-v.y)*innerHeight/2;
    hintEl.textContent=Oe('Un clic sur la bourse montre ta clé.','A click on the pouch shows your radical.');
    hintEl.hidden=false;const w=hintEl.offsetWidth,h=hintEl.offsetHeight;
    const joystick=$("touch").getBoundingClientRect(), left=x+w+20<innerWidth?x+16:x-w-16;
    let top=Math.max(8,Math.min(innerHeight-h-8,y-h*.5));
    if(!($("touch").hidden)&&left+w>joystick.left&&left<joystick.right&&top+h>joystick.top)top=joystick.top-h-12;
    hintEl.style.left=Math.max(8,Math.min(innerWidth-w-8,left))+'px';hintEl.style.top=Math.max(8,top)+'px';
    hintEl.dataset.side=left>x?'right':'left';
  }
  let card=document.createElement('aside');card.id='goldKnowledge';card.hidden=true;card.setAttribute('role','region');card.setAttribute('aria-live','polite');document.body.append(card);
  const close=()=>{latest=null;card.hidden=true;card.classList.remove('goldOpen');if(sprite)sprite.visible=false;};
  card.addEventListener('click',e=>{if(e.target.closest('[data-gold-close]'))close();});
  const rec=()=>ie?(ie.goldLearned??=[]):[];
  function data(id){return qi(id)?Kl(id):Dd[[1,3,4,5,6].indexOf(id)];}
  function draw(canvas,row,finished=true){
    const c=canvas.getContext('2d');c.clearRect(0,0,512,380);c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
    c.font='214px "Visd Oasis Characters","Visd Oasis Kai","PingFang SC",sans-serif';
    const gr=c.createLinearGradient(0,70,0,295);gr.addColorStop(0,'#fff2b6');gr.addColorStop(.33,'#f1bd62');gr.addColorStop(.51,'#fff1c8');gr.addColorStop(.95,'#cf8b36');
    c.strokeStyle='#55351c';c.lineWidth=7;c.fillStyle=gr;c.strokeText(row[0],256,188,430);c.fillText(row[0],256,188,430);
    const pronunciations=n0(row);
    let fs=56;
    const setFont=()=>c.font='bold '+fs+'px "Visd Oasis Characters",system-ui';
    setFont();const width=()=>pronunciations.reduce((w,py,k)=>w+c.measureText(py).width+(Db.has(la(py))?fs*.5+39:0)+(k<pronunciations.length-1?c.measureText('、').width:0),0);
    while(width()>482&&fs>38){fs-=2;setFont()}
    const multi=pronunciations.length>1,total=width(),start=multi?256-total/2:256-(pronunciations.length?c.measureText(pronunciations[0]).width:0)/2;let cursor=start;
    c.fillStyle='#ffedcc';c.lineWidth=4;canvas._goldVoice=[];
    for(const [k,py] of pronunciations.entries()){
      const w=c.measureText(py).width;c.strokeText(py,cursor+w/2,48);c.fillText(py,cursor+w/2,48);cursor+=w;
      if(Db.has(la(py))){
        const x=cursor+fs*.5,y=30;
        if(!mutedAll){c.save();c.translate(x,y);c.scale(1.45,1.45);c.lineJoin='round';c.lineCap='round';c.strokeStyle='#17374e';c.fillStyle='#7ed9ff';c.lineWidth=2.8;
        c.beginPath();c.moveTo(3,9);c.lineTo(3,15);c.lineTo(7,15);c.lineTo(12,19);c.lineTo(12,5);c.lineTo(7,9);c.closePath();c.stroke();c.fill();
        c.beginPath();c.moveTo(15,9);c.quadraticCurveTo(20,12,15,15);c.moveTo(18,6.6);c.quadraticCurveTo(25,12,18,17.4);c.lineWidth=3.7;c.stroke();c.strokeStyle='#7ed9ff';c.lineWidth=1.95;c.stroke();c.restore();
        canvas._goldVoice.push({voice:la(py),box:[(x-5)/512,(x+39)/512,(y-10)/380,(y+35)/380]});}cursor=x+39;
      }
      if(k<pronunciations.length-1){const sep=c.measureText('、').width;c.strokeText('、',cursor+sep/2,48);c.fillText('、',cursor+sep/2,48);cursor+=sep}
    }
    const text=String(row[of()]||'').replace(/\s*;\s*/g,'　');worldGloss(c,text,43);
  }
  function obj(r,part){
    const canvas=document.createElement('canvas');canvas.width=512;canvas.height=380;
    const texture=new Fs(canvas);texture.colorSpace=vt;texture.anisotropy=4;
    if(part)canvas.getContext('2d').drawImage(part.c,0,0);else draw(canvas,data(r.id));
    texture.needsUpdate=true;const m=new ut(new Bi(1.08,.8),new cn({map:texture,alphaTest:.16,side:Ft}));m.name='Learned '+data(r.id)[0];m.position.set(r.x,r.y,-r.z);m.scale.setScalar(r.scale);Wt.add(m);return {r,m,canvas,texture};
  }
  function sync(){
    if(!Wt)return;
    const current=new Set(rec().map(r=>r.id));
    for(const [id,b] of meshes)if(!current.has(id)){Wt.remove(b.m);b.m.geometry.dispose();b.m.material.dispose();b.texture.dispose();meshes.delete(id);}
    for(const r of rec())if(!meshes.has(r.id)&&data(r.id))meshes.set(r.id,obj(r));
  }
  function finishFormation(){
    if(!active)return;
    const b=active.b;draw(b.canvas,data(b.r.id));b.texture.needsUpdate=true;active=null;if(dust)dust.visible=false;
  }
  function relocate(){
    finishFormation();close();buildGlyphSolidGrid();const occupied=[];let moved=false;
    // Keep every safe discovered character in its existing position; migrate
    // only old saved positions that overlapped a physical prop or blocked path.
    for(const r of rec()){
      if(!glyphSolidClear(r.x,r.z,r.y,r.scale)||!glyphApproach(r.x,r.z)||occupied.some(p=>Math.hypot(r.x-p[0],r.z-p[1])<1.10)){
        const p=safeGlyphPlace({x:r.x,z:r.z,y:r.y},r.scale,occupied);
        if(p){r.x=p.x;r.z=p.z;r.y=p.y;moved=true;const m=meshes.get(r.id);if(m)m.m.position.set(r.x,r.y,-r.z);}
      }
      occupied.push([r.x,r.z]);
    }
    for(const m of _t){
      if(m.i===Kt||!ai(m))continue;
      const p=safeGlyphPlace({x:m.x,z:m.z,y:m.baseY},m.scale,occupied);
      if(p){m.x=p.x;m.z=p.z;m.baseY=p.y;m.approach=p.approach;m.kind=m.kind==="jar"?"trail":m.kind;}
      else {console.warn("No safe glyph position",m.i);m.approach=null;}
      occupied.push([m.x,m.z]);
    }
    sync();if(moved)Vn();
  }
  function wordVoice(word){return '<button type="button" class="sound-button exampleVoice" data-word-voice="'+word+'" aria-label="'+Oe('Écouter','Listen to')+' '+word+'" title="'+Oe('Écouter','Listen to')+' '+word+'">'+Lb+'</button>';}
  function rubyWord(word,pinyin,target=''){let py=pinyin.split(' ');return [...word].map((c,i)=>'<ruby><span'+(c===target?' class="learnedHanzi"':'')+'>'+c+'</span><rt>'+(py[i]||'')+'</rt></ruby>').join('');}
  function voiceReading(row){
    const readings=n0(row),multi=readings.length>1;
    if(!readings.length)return '<span class="voiceReadings empty">&nbsp;</span>';
    return '<span class="voiceReadings '+(multi?'multi':'single')+'">'+readings.map((py,i)=>{
      const sound=Db.has(la(py)),audio=sound?ya([row[0],py]):'';
      return '<span class="voiceSyllable'+(sound?' hasVoice':'')+'"><span class="voiceText">'+py+'</span>'+audio+(i<readings.length-1?'<span class="voiceSeparator">、</span>':'')+'</span>';
    }).join('')+'</span>';
  }
  function catalogueGlyph(row){
    return '<span class="glyph-reading voiceGlyph">'+voiceReading(row)+'<span class="catalogHanzi">'+Ia(row)+'</span></span><small>'+(Ib(row)||hu(row))+'</small>';
  }
  function inlineHan(text){return String(text).replace(/〈([^〉]+)〉/g,(_m,body)=>'<span class="glossMeta">〈'+body+'〉</span>').replace(/\p{Script=Han}+/gu,m=>'<span class="glossHanzi">'+m+'</span>');}
  function cardMarkup(r){
    const row=data(r.id), part=kn(r.id), key=Ld[0], cy=An==='fr'?2:3;
    const cell=(x,gloss,role)=>'<div class="goldCell"><span class="goldReading">'+voiceReading(x)+'</span><div class="goldGlyphLine"><span class="goldGlyph">'+Ia(x)+'</span></div><span class="goldGloss">'+inlineHan(gloss)+'</span></div>';
    const ex=examples[row[0]]||((Km[row[0]]||[]).map(([word,py],i)=>[word,py,row[2].split(/\s*;\s*/)[i]||row[2],row[3].split(/\s*;\s*/)[i]||row[3]]));
    const explanation=(notes[row[0]]||['艹 est la clé de ce sinogramme. La forme du bas est le composant restant. Selon le sinogramme, un composant peut donner un indice de sens ou de son.','艹 is the radical of this character. The lower shape is its remaining component. Depending on the character, a component can give a clue to meaning or sound.'])[An==='fr'?0:1];
    card.innerHTML='<div class="goldCardTop"><span>'+Oe('Sinogramme découvert','Discovered Character')+'</span><button type="button" data-gold-close aria-label="'+Oe('Fermer','Close')+'">×</button></div><div class="goldFormula'+([key,part,row].some(x=>n0(x).length>1)?' multiRead':'')+'">'+cell(key,hu(key),'part')+'<span class="goldOperator">+</span>'+cell(part,hu(part),'part')+'<span class="goldOperator">=</span>'+cell(row,String(row[cy]).replace(/\s*;\s*/g,'　'),'result')+'</div><p>'+inlineHan(gs(explanation,An))+'</p><div class="goldExamples">'+ex.slice(0,2).map(x=>"<div>"+wordVoice(x[0])+'<span class="exampleHanzi">'+rubyWord(x[0],x[1],row[0])+'</span><span>'+gs(x[cy],An)+'</span></div>').join('')+'</div>';
  }
  function show(r,read=true){latest=r;cardMarkup(r);card.hidden=false;card.classList.remove('goldOpen');requestAnimationFrame(()=>card.classList.add('goldOpen'));if(read)s0(Ub(data(r.id)));}
  function particles(){
    if(dust)return;
    const geo=new ht;geo.setAttribute('position',new st(new Float32Array(126*3),3).setUsage(Mi));geo.setAttribute('fade',new st(new Float32Array(126),1).setUsage(Mi));
    const mat=new Gt({transparent:true,depthWrite:false,blending:di,toneMapped:false,vertexShader:'attribute float fade; varying float f; void main(){vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=clamp(16./max(.7,-p.z),2.,6.);f=fade;}',fragmentShader:'varying float f; void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(1.,.72,.22,(1.-smoothstep(.06,.5,r))*f);}'});
    dust=new Jn(geo,mat);dust.frustumCulled=false;dust.visible=false;Wt.add(dust);
  }
  function collect(i){
    const p=_t[i],id=La(i);if(!p||!data(id)||!fr(0)||!ai(p))return false;
    finishFormation();const row=data(id),r={id,level:ie.hsk?.level||1,x:p.x,z:p.z,y:p.baseY??Pa(i)[2],scale:Math.min(.83,p.scale)};
    rec().push(r);
    if(ie.hsk){if(!ie.hskPicked.includes(id))ie.hskPicked.push(id);if(!ie.hskBuilt.includes(id))ie.hskBuilt.push(id);}else{ie.seen|=1<<i;ie.composed|=1<<Math.max(0,[1,3,4,5,6].indexOf(id));}
    close();const b=obj(r,p);meshes.set(id,b);
    const original=document.createElement('canvas'),final=document.createElement('canvas');original.width=final.width=512;original.height=final.height=380;original.getContext('2d').drawImage(b.canvas,0,0);draw(final,row);
    active={b,source:i,original,final,start:performance.now(),from:cr?cr.getWorldPosition(new I):wt.position.clone().add(new I(0,-.6,0)),lastTexture:-1};
    particles();if(Jt){draw(b.canvas,row);b.texture.needsUpdate=true;active=null;show(r);}
    Vn();po();return true;
  }
  function click(){if(!wt||gn())return false;let hit=Lt.intersectObjects([...meshes.values()].filter(b=>b.m.visible).map(b=>b.m),false).find(h=>h.distance<8&&glyphHitAlpha([...meshes.values()].find(x=>x.m===h.object)?.canvas,h.uv,16));
    if(!hit)return false;const b=[...meshes.values()].find(x=>x.m===hit.object);Lt.far=hit.distance-.02;if(Ra(Lt).length)return false;if(active?.b===b)return true;const u=hit.uv?.x,y=1-hit.uv?.y;const v=b.canvas._goldVoice?.find(({box:z})=>u>=z[0]&&u<=z[1]&&y>=z[2]&&y<=z[3]);if(v){s0(v.voice);return true;}show(b.r);return true;}
  function map(ctx,x,y){
    const g=ctx.createRadialGradient(x,y,0,x,y,25);g.addColorStop(0,'#fff1ed');g.addColorStop(.17,'#ff334d');g.addColorStop(.45,'#ff0039df');g.addColorStop(1,'#ff003900');ctx.save();ctx.globalAlpha=.76+.24*Math.sin(performance.now()/400);ctx.fillStyle=g;ctx.fillRect(x-26,y-26,52,52);ctx.globalAlpha=1;ctx.beginPath();ctx.arc(x,y,8.5,0,Math.PI*2);ctx.strokeStyle='#fff4ef';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();
  }
  // Distinct visual mnemonic for each taught word, drawn natively on the
  // 128-pixel sprite. No texture downloads or third-party art.
  function vocabularyPixel(code,t,prog,ctx,px,ellipse,blade){
    const green=['#294c30','#519251','#bad977','#80b85c'],gold=['#805b26','#c88e38','#ffe4a0','#ecba59'],purple=['#42264e','#794988','#e8a9e3','#ad6aa8'],red=['#8b3540','#c64b47','#ffd5a1','#ef7463'],blue=['#254464','#3677a1','#b2e8ef','#5cb6da'];
    const E=(x,y,rx,ry,c,a=0)=>ellipse(x,y,rx,ry,a,c);
    const line=(x,y,x2,y2,c,w=2)=>{let n=Math.max(Math.abs(x2-x),Math.abs(y2-y),1);for(let i=0;i<=n;i++)px(x+(x2-x)*i/n-w/2,y+(y2-y)*i/n-w/2,c,w,w)};
    const rect=(x,y,w,h,c)=>px(x,y,c,w,h);
    const star=(x,y,c='#ffe8a6')=>{line(x-4,y,x+4,y,c,1);line(x,y-4,x,y+4,c,1);px(x,y,'#fff9d8',2,2)};
    const leaf=(x,y,rx=15,ry=7,a=-.45)=>{E(x,y,rx,ry,green,a);line(x-rx*.63,y+ry*.58,x+rx*.68,y-ry*.55,'#d0dca0',1)};
    const fruit=(x,y,c=red)=>{E(x-6,y,18,23,c,-.15);E(x+6,y,18,23,c,.15);line(x,y-23,x+3,y-31,'#69502f',3);leaf(x+13,y-26,12,5,-.4);E(x-11,y-8,3,7,['#e8ac8b','#e8ac8b','#ffe7ba','#ffe7ba'],-.15)};
    const book=(x=26,y=37,col='#45846d')=>{rect(x+3,y+3,72,61,'#382e2b');rect(x,y,72,61,col);rect(x+6,y+5,62,48,'#ede3be');rect(x+35,y+5,2,48,'#a79c75');for(let i=0;i<5;i++){rect(x+10,y+12+i*7,20,2,'#b7b28d');rect(x+41,y+12+i*7,19-i%3*3,2,'#b7b28d')}rect(x,y+54,72,5,'#c7af86')};
    const cup=(x=37,y=55,c=blue,liquid=['#6a4d36','#95672e','#f2d189','#c18b3b'],rim=gold)=>{E(x+27,y+37,40,7,['#70583c','#b2a57a','#f7efce','#d3c4a0']);E(x+27,y+4,25,9,rim);for(let yy=0;yy<33;yy++){const w=46-yy*.47;rect(x+27-w/2,y+5+yy,w,1,c[3]);px(x+27-w/2,y+5+yy,c[0],3,1);px(x+27-w/2+5,y+5+yy,c[2],4,1)}E(x+27,y+4,22,6,liquid);for(let k=0;k<3;k++)for(let y0=0;y0<17;y0++){const yy=y-6-y0,x0=x+15+k*10+Math.sin(y0/4+t/350)*3;ctx.globalAlpha=(1-y0/19)*.8;px(x0,yy,'#f9f2dd',2,2)}ctx.globalAlpha=1};
    const coin=(x,y,r=12)=>{E(x,y,r,r,gold);E(x,y,r-3,r-3,['#bf8c40','#d5a74c','#ffe8a6','#efc96a']);rect(x-1,y-5,2,10,'#b48236');rect(x-3,y-2,6,2,'#b48236')};
    const phase=Math.sin(t/500)*1.6;
    ctx.save();ctx.beginPath();ctx.rect(0,128*(1-prog),128,128*prog);ctx.clip();
    switch(code){
      case '葡':case '萄':{
        line(64,22,69,37,'#775438',4);leaf(49,25,18,8,.35);leaf(83,27,17,8,-.52);
        let grapes=[[43,42],[61,40],[78,43],[91,51],[35,57],[53,57],[71,57],[83,66],[44,73],[64,75],[72,88],[55,90],[62,102]];
        for(let i=0;i<grapes.length;i++){let [x,y]=grapes[i],dy=Math.sin(t/800+i*.6)*.8;E(x+phase*.6,y+dy,10,10,purple);px(x-4+phase*.6,y-4+dy,'#f1c7ed',2,2)}
        break;
      }
      case '苹': fruit(63,68+phase);break;
      case '蕉':{
        for(let b=0;b<3;b++){for(let i=0;i<30;i++){const a=.06+i/29*1.6,x=40+b*8+37*Math.sin(a),y=45+b*1+36*(1-Math.cos(a));E(x,y,8-b,8-b,gold,.3)}line(40+b*8,43,43+b*8,31,'#7c693e',3);px(77+b*8,80,'#8e6530',3,4)}leaf(61,30,17,6,-.08);break;
      }
      case '菜':case '蔬':{
        for(let i=0;i<7;i++){const x=37+i*8,y=49+Math.abs(i-3)*7;E(x,y,14,28,green,(i-3)*.17);line(x,y-20,x,y+24,'#c6e2aa',2)}
        E(63,91,24,11,['#50663c','#b4c982','#f3e7c7','#cfdca5']);line(35,90,91,90,'#6b8f55',2);break;
      }
      case '茶': cup(36,59,['#42271e','#79503a','#b78a5c','#68432e'],['#687d3a','#9bbd63','#e9edab','#bdd58b'],['#3e251b','#76503a','#c49869','#9b6b46']);break;
      case '药':{
        rect(36,44,55,51,'#80533e');rect(38,42,49,49,'#b36d43');rect(44,34,38,10,'#d9b786');rect(40,56,45,24,'#eae2bc');rect(57,61,7,15,'#af5a4a');rect(53,65,15,7,'#af5a4a');leaf(27,30,13,7,.6);leaf(91,26,13,6,-.6);E(25,92,11,5,gold,.3);E(101,96,11,5,blue,-.5);break;
      }
      case '节':{
        for(let k=0;k<2;k++){let x=44+k*36,y=56+k*12;line(x,19,x,y-23,'#936d42');E(x,y,21,24,red);for(let j=-2;j<=2;j++)line(x+j*6,y-19,x+j*6,y+19,'#efa56e',1);rect(x-13,y-25,26,5,'#d1a256');rect(x-13,y+20,26,5,'#d1a256');for(let j=0;j<5;j++)line(x-8+j*4,y+25,x-8+j*4+phase,y+38,'#f2ba6a',1)}break;
      }
      case '蓝':{
        for(let y=34;y<93;y++)for(let x=28;x<100;x++){const wave=Math.sin(x/11+t/650)*4;let c=y<50+wave?'#81d6ed':y<65+wave?'#55a9d8':y<79+wave?'#356fa9':'#245078';px(x,y,c)}
        rect(25,29,78,5,'#a48b56');rect(25,94,78,5,'#a48b56');star(84,46,'#edfaff');break;
      }
      case '获':case '荣':{
        E(64,50,27,27,gold);E(64,50,22,22,['#aa7832','#d8a64d','#fff0bc','#eec66b']);line(50,72,40,105,'#b9634d',11);line(78,72,88,105,'#b9634d',11);line(54,50,61,57,'#fff3be',4);line(61,57,76,40,'#fff3be',4);star(92,35+phase);break;
      }
      case '苦':{
        // Bitter melon: elongated green fruit with the characteristic ridges.
        for(let i=0;i<24;i++){let x=31+i*2.7,y=69-Math.sin(i/23*Math.PI)*14;E(x,y,10,13,green,.35);px(x-4,y-8,'#cfdfa1',2,2);px(x+3,y+3,'#315a37',2,2)}leaf(27,53,12,6,-.55);break;
      }
      case '落':{
        line(24,22,90,25,'#806446',5);leaf(42,22,16,6,.45);leaf(83,29,13,5,-.3);let cycle=t%7600,f=Math.min(1,cycle/6300),y=30+75*f,x=66+Math.sin(f*5.2)*10;ctx.save();ctx.globalAlpha*=Math.min(1,cycle/350,(7600-cycle)/550);E(x,y,17,7,['#8c4c26','#c88640','#f3c55f','#db943c'],f*1.65);line(x-10,y,x+10,y,'#eacf7c',1);ctx.restore();break;
      }
      case '艺':{
        E(60,67,37,29,['#735b44','#ad855a','#efd6a4','#d8b27b'],-.2);E(81,74,7,7,['#795d42','#8a6c4a','#c9ab7f','#a78b63']);for(let [x,y,c] of [[37,58,red],[53,45,blue],[70,48,green],[37,75,gold]])E(x,y,7,7,c);
        line(77,82,102,28,'#986342',6);line(79,78,86,63,'#e4d3ab',5);line(86,62,93,50,'#344e71',5);break;
      }
      case '著': book(26,38,'#557a62');rect(68,37,12,29,'#c46e49');star(99,28+phase);break;
      case '薄':{
        for(let i=0;i<4;i++){let x=25+i*3,y=48-i*4;rect(x,y,76,44,'#99876e');rect(x+1,y+1,74,42,'#ede5ca');line(x+8,y+12,x+55,y+12,'#b7a989',1);line(x+8,y+20,x+45,y+20,'#b7a989',1)}line(26,93,99,93,'#fff2c9',1);break;
      }
      case '藏':{
        rect(32,58,64,43,'#704e38');rect(35,61,58,36,'#aa7446');for(let y=64;y<95;y+=8)line(37,y,92,y,'#805432',1);E(64,58,32,12,gold);rect(58,62,12,14,'#e2bf68');rect(63,66,2,6,'#80643c');for(let i=0;i<4;i++){let x=23+i*26;leaf(x,40+Math.sin(i)*5,16,9,phase*.05)}break;
      }
      case '范':case '荐':{
        book(23,36,code==='范'?'#557d74':'#6a86a1');if(code==='范'){line(62,77,70,83,'#417e4c',3);line(70,83,86,65,'#417e4c',3)}else{star(95,25+phase);E(87,22,8,8,gold)}break;
      }
      case '劳':{
        E(62,91,34,12,['#796142','#967348','#d3ad73','#ae8b56']);line(38,94,89,34,'#80583c',5);line(89,34,104,43,'#a8b6b5',8);line(88,35,102,53,'#d5e0dc',3);blade(46,86,30,8,5,'#548848');blade(58,86,37,-7,4,'#649a50');break;
      }
      case '茄':{
        E(65,70,20,35,purple,.55);E(53,53,16,11,green,-.5);line(52,49,43,31,'#5f8244',4);leaf(43,38,14,6,-.6);E(56,60,3,12,['#bd96cb','#bd96cb','#f1c9ea','#d8afe1'],.5);break;
      }
      case '营':{
        line(18,96,110,96,'#6b8a52',2);for(let y=39;y<96;y++){let f=(y-39)/57;rect(64-40*f,y,80*f,1,'#e6bd67');rect(64-40*f,y,39*f,1,'#b98743')}line(64,39,24,96,'#f7d58a',3);line(64,39,104,96,'#725437',3);for(let y=63;y<96;y++){let f=(y-63)/33;rect(65-13*f,y,26*f,1,'#6b6248')}line(64,39,64,27,'#856748',2);rect(64,26,17,9,'#b45b49');break;
      }
      case '菌':{
        let spin=t/900;for(let i=0;i<5;i++){let a=i*2.4+spin*.1,x=64+32*Math.cos(a),y=66+26*Math.sin(a);E(x,y,13,7,green,a);for(let k=0;k<5;k++){let u=k*1.3;line(x+9*Math.cos(u),y+5*Math.sin(u),x+14*Math.cos(u),y+10*Math.sin(u),'#b2d49b',1)}}E(63,64,21,11,blue,spin*.1);break;
      }
      case '薯':{
        E(56,68,31,20,['#7d463a','#b4614a','#f4bd86','#cc825c'],-.52);E(81,89,18,16,['#91513d','#d17d4b','#ffce83','#efa653']);E(81,89,12,11,gold);leaf(35,38,15,6,.3);break;
      }
      case '薪':{
        rect(32,64,63,38,'#865644');rect(36,61,58,39,'#bb7c51');rect(41,63,45,11,'#e5b57b');for(let i=0;i<5;i++)coin(40+i*12,56-Math.abs(i-2)*3,9);coin(92,84,12);star(97,37+phase);break;
      }
      case '蓄':{
        E(62,60,25,15,blue);for(let y=58;y<98;y++){let w=49-(y-58)*.28;rect(62-w/2,y,w,1,'#75a8bd');px(62-w/2,y,'#375f78',3,1)}E(62,58,23,8,blue);for(let i=0;i<3;i++){let x=39+i*23,y=32+(t/18+i*19)%18;E(x,y,3,6,blue)}E(62,99,19,4,['#31536a','#5083a0','#b6dce5','#6494a8']);break;
      }
      case '英':{
        book(26,37,'#487399');ctx.save();ctx.fillStyle='#417d9a';ctx.font='bold 22px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('A',45,62);ctx.fillText('B',83,62);ctx.restore();star(94,30+phase);break;
      }
    }
    ctx.restore();
  }

  // Render the illustrations on a reusable 64 x 64 virtual display. Keep the
  // canvas transparent between silhouettes so the 3D world remains visible.
  function lightPixels(ctx, t) {
    const cache=sprite.userData;
    if(!cache.led){
      const layer=size=>{
        const c=document.createElement('canvas');
        c.width=c.height=size;
        return c.getContext('2d');
      };
      cache.led={grid:layer(64),ink:layer(128),mask:layer(128),
        still:matchMedia('(prefers-reduced-motion: reduce)')};
    }
    const {grid,ink,mask,still}=cache.led;
    const time=still.matches?0:t;
    grid.clearRect(0,0,64,64);
    grid.drawImage(ctx.canvas,0,0,64,64);
    ink.clearRect(0,0,128,128);
    ink.save();
    ink.imageSmoothingEnabled=false;
    ink.filter='saturate(170%) contrast(115%) brightness(111%)';
    ink.drawImage(grid.canvas,0,0,128,128);
    ink.filter='none';
    ink.globalCompositeOperation='source-atop';
    // Subtle phosphor rows and one slow scanning highlight.
    ink.fillStyle='rgba(2,17,50,.29)';
    for(let y=3;y<128;y+=4) ink.fillRect(0,y,128,1);
    const y=2*Math.floor((time%3800)/3800*86)-20;
    ink.fillStyle='rgba(92,255,255,.22)';ink.fillRect(0,y-6,128,6);
    ink.fillStyle='rgba(213,255,255,.75)';ink.fillRect(0,y,128,2);
    ink.restore();

    mask.clearRect(0,0,128,128);
    mask.drawImage(ink.canvas,0,0);
    mask.globalCompositeOperation='source-in';
    mask.fillStyle='#061d34';mask.fillRect(0,0,128,128);
    mask.globalCompositeOperation='source-over';
    ctx.save();
    ctx.clearRect(0,0,128,128);
    ctx.shadowColor='#15f9ff';ctx.shadowBlur=8;
    ctx.drawImage(mask.canvas,0,0);
    ctx.shadowBlur=0;
    ctx.drawImage(mask.canvas,0,3);
    ctx.drawImage(mask.canvas,0,-2);
    ctx.drawImage(mask.canvas,-2,0);
    ctx.drawImage(mask.canvas,2,0);
    mask.globalCompositeOperation='source-in';
    mask.fillStyle='#73fff9';mask.fillRect(0,0,128,128);
    mask.globalCompositeOperation='source-over';
    ctx.globalCompositeOperation='destination-over';
    ctx.drawImage(mask.canvas,4,0);ctx.drawImage(mask.canvas,-4,0);
    ctx.drawImage(mask.canvas,0,-4);ctx.drawImage(mask.canvas,0,5);
    ctx.globalCompositeOperation='source-over';
    ctx.drawImage(ink.canvas,0,0);
    // Detached LED corner marks stay clear of the drawing.
    ctx.shadowColor='#00f6ff';ctx.shadowBlur=5;
    for(const x of [6,122])for(const y of [6,122]){
      const dx=x<64?1:-1,dy=y<64?1:-1;
      ctx.fillStyle='#073146';
      ctx.fillRect(x-2*dx,y-2*dy,16*dx,7*dy);
      ctx.fillRect(x-2*dx,y-2*dy,7*dx,16*dy);
      ctx.fillStyle='#79fffc';
      ctx.fillRect(x,y,12*dx,3*dy);ctx.fillRect(x,y,3*dx,12*dy);
    }
    ctx.restore();
  }

  // Procedural pixel illustration: the flower unfolds layer by layer and the
  // grass sways. The sprite is located in the actual 3D scene, not an overlay.
  function illustration(b,t,side){
    const code=data(b.r.id)[0];if(!examples[code])return;
    if(!sprite){const c=document.createElement('canvas');c.width=c.height=128;const tex=new Fs(c);tex.colorSpace=vt;tex.magFilter=1003;tex.minFilter=1003;const m=new ut(new Bi(.66,.66),new cn({map:tex,transparent:true,depthWrite:false,depthTest:false,side:Ft}));m.renderOrder=12;sprite=m;sprite.userData={c,tex,last:-1};Wt.add(sprite);}
    const {c,tex}=sprite.userData,ctx=c.getContext('2d'),prog=Math.min(1,t/1650),flower=code!=='草';
    const tick=Math.floor(t/65);
    if(sprite.userData.last!==tick||sprite.userData.code!==code){
      sprite.userData.last=tick;sprite.userData.code=code;ctx.clearRect(0,0,128,128);
      const px=(x,y,color,w=1,h=w)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),w,h);};
      // Pixel-native curves, with quantized contours rather than blurry vector edges.
      const blade=(x,y,h,bend,wide,shade)=>{let top=y-h*prog;for(let yy=y;yy>=top;yy--){let f=(y-yy)/Math.max(h,1),xx=x+bend*f*f,ww=Math.max(1,Math.round(wide*Math.sin(Math.PI*Math.min(.99,f+.05))));px(xx-ww/2,yy,shade,ww,1);if(ww>3){px(xx-ww/2+1,yy,'#7fa85a',1,1);px(xx+ww/2-1,yy,'#355d39',1,1);}}};
      const ellipse=(cx,cy,rx,ry,angle,colors)=>{let cs=Math.cos(angle),sn=Math.sin(angle),r=Math.ceil(Math.max(rx,ry)+2);for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){let u=(x*cs+y*sn)/Math.max(.5,rx),v=(-x*sn+y*cs)/Math.max(.5,ry),d=u*u+v*v;if(d>1)continue;let col=d>.83?colors[0]:v<-.24?colors[2]:u>.28?colors[1]:colors[3];px(cx+x,cy+y,col);}};
      if(!['花','草','菊'].includes(code)){vocabularyPixel(code,t,prog,ctx,px,ellipse,blade);}
      else if(!flower){
        // Dozens of slender leaves, varied heights and wind-driven flex.
        for(let i=0;i<19;i++){let x=25+(i*29%79),h=29+(i*37%57),bend=Math.sin(t/680+i*.74)*(7+i%5)+((i%3)-1)*13;blade(x,112-(i%4)*2,h,bend,3+i%4,['#47733e','#568d46','#628f51','#3a643b'][i%4]);}
        for(let i=0;i<17;i++){let x=27+(i*17%74),h=18+(i*11%34),bend=Math.sin(t/600+i)*9+((i%3)-1)*16;blade(x,115,h,bend,3,'#87a85b');}
      }else{
        const sway=Math.sin(t/740)*3.2;
        for(let i=0;i<3;i++){let base=49+i*15,h=58+i%2*13,bend=(i-1)*11+sway;blade(base,112,h,bend,5,'#4e8045');
          for(let l=0;l<2;l++){let yy=94-l*16,xx=base+bend*((112-yy)/h)**2,dir=(i+l)%2?1:-1;if(prog>(112-yy)/h){ellipse(xx+dir*11,yy-5,15,5,dir*-.55,['#355a38','#507b41','#8bbb59','#6b9b4b']);for(let k=0;k<12;k++)px(xx+dir*k,yy-k*.38,'#a4c26d');}}}
        let amount=Math.max(0,Math.min(1,(prog-.32)/.68));
        if(amount>0){const cx=64+sway,cy=39,petals=code==='菊'?18:7,rad=(code==='菊'?22:25)*amount;
          const pink=['#a94e71','#d87fa0','#ffe3e8','#efb2c5'],yellow=['#a47124','#dfa43a','#fff2a1','#f5d166'];
          const colors=code==='菊'?yellow:pink;
          for(let layer=0;layer<(code==='菊'?3:2);layer++){const n=petals+layer*(code==='菊'?3:0),rr=rad*(1-layer*.31);for(let j=0;j<n;j++){let a=j*Math.PI*2/n+layer*.09;ellipse(cx+Math.cos(a)*rr*.68,cy+Math.sin(a)*rr*.68,Math.max(1,rr*(code==='菊'?.57:.62)),Math.max(1,rr*(code==='菊'?.17:.38)),a,colors);}}
          ellipse(cx,cy,8*amount,7*amount,0,['#936224','#b8883a','#fff09b','#e4ba51']);for(let i=0;i<18;i++){let a=i*2.4,r=Math.sqrt(i/18)*6*amount;px(cx+Math.cos(a)*r,cy+Math.sin(a)*r,i%2?'#fff5b4':'#9c681e',2);}
        }
      }
      lightPixels(ctx,t);
      tex.needsUpdate=true;
    }
    sprite.visible=true;sprite.quaternion.copy(wt.quaternion);
    const right=new I().setFromMatrixColumn(wt.matrixWorld,0),up=new I().setFromMatrixColumn(wt.matrixWorld,1),base=b.m.position.clone(),proj=base.clone().project(wt);
    const width=Math.abs(base.clone().addScaledVector(right,.33).project(wt).x-proj.x)*innerWidth/2;
    const scale=Math.min(1.25,Math.max(.55,52/Math.max(1,width)));sprite.scale.setScalar(scale);
    const cardRect=card.getBoundingClientRect(),ui=['header .headerStack','header .topControls','#map','#touch','#stickSide','#touchMode'].map(s=>document.querySelector(s)).filter(e=>e&&!e.hidden).map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
    const safe=(p)=>{const v=p.clone().project(wt),x=(v.x+1)*innerWidth/2,y=(1-v.y)*innerHeight/2,h=Math.abs(p.clone().addScaledVector(up,.33*sprite.scale.x).project(wt).y-v.y)*innerHeight/2,w=Math.abs(p.clone().addScaledVector(right,.33*sprite.scale.x).project(wt).x-v.x)*innerWidth/2;return v.z>-1&&v.z<1&&x-w>=5&&x+w<=innerWidth-5&&y-h>=5&&y+h<=innerHeight-5&&[cardRect,...ui].every(r=>!r.width||x+w<r.left-3||x-w>r.right+3||y+h<r.top-3||y-h>r.bottom+3)};
    const offsets=[[side,0],[-side,0],[side,-.30],[-side,-.30],[side,.35],[-side,.35]];
    const choices=offsets.map(([direction,dy])=>base.clone().addScaledVector(right,(b.r.scale*.71+.34*scale)*direction).addScaledVector(up,dy));
    let selected=choices.find(safe);if(!selected){sprite.scale.multiplyScalar(.75);selected=choices.find(safe);}
    if(!selected){
      const vx=(proj.x+1)*innerWidth/2,vy=(1-proj.y)*innerHeight/2,candidates=[];
      for(const x of [45,innerWidth*.25,innerWidth*.5,innerWidth*.75,innerWidth-45])for(const y of [55,innerHeight*.28,innerHeight*.5,innerHeight*.72,innerHeight-55]){if(Math.hypot(x-vx,y-vy)<65)continue;candidates.push({score:Math.hypot(x-vx,y-vy)+(Math.sign(x-vx)===side?0:60),p:new I(x/innerWidth*2-1,1-y/innerHeight*2,proj.z).unproject(wt)});}
      candidates.sort((a,b)=>a.score-b.score);selected=candidates.map(a=>a.p).find(safe);
    }
    sprite.position.copy(selected||choices[0]);
  }
  function contactSeeds(b){
    const c=b.canvas,im=c.getContext('2d').getImageData(0,0,c.width,c.height).data,candidates=[];
    for(let y=10;y<c.height-10;y+=5)for(let x=10;x<c.width-10;x+=5){
      const p=4*(y*c.width+x);if(im[p+3]>150&&im[p]>110)candidates.push([(x/c.width-.5)*1.08,(.5-y/c.height)*.8]);
    }
    return Array.from({length:y0},(_,i)=>candidates[Math.floor(Ye(b.r.id*159+i*27)*candidates.length)]||[0,0]);
  }
  function updateContact(b,time){
    if(Ce!=='ride'||gn()||active?.b===b){b.contact=null;return;}
    if(sn)return;
    const r=b.r,hit=vehicleGlyphContact(r.x,r.z,r.y,r.scale);
    if(!b.contact){
      if(hit){b.contact={phase:Jt?'hidden':'scatter',time,salt:Ye(r.id*139+Math.floor(time))*1e4,origin:b.m.position.clone(),orientation:b.m.quaternion.clone()};b.strokeSeeds??=contactSeeds(b);if(latest?.id===r.id)close();}
      return;
    }
    const c=b.contact;
    if(c.phase==='scatter'&&time-c.time>=v0)c.phase='hidden';
    if(c.phase==='hidden'&&!vehicleGlyphContact(r.x,r.z,r.y,r.scale,sS)){if(Jt){b.contact=null;return;}c.phase='reform';c.time=time;}
    if(c.phase==='reform'){if(hit){c.phase='hidden';return;}if(time-c.time>=M0)b.contact=null;}
  }
  function contactParticles(){return [...meshes.values()].filter(b=>b.contact).map(b=>({learned:true,g:b.m,scale:b.r.scale,contact:b.contact,strokeSeeds:b.strokeSeeds}));}
  let shownAt=0,lastLatest=null,lastLang=null;
  function frame(time){
    hintFrame(time);sync();for(const b of meshes.values()){b.m.quaternion.copy(wt.quaternion);updateContact(b,time);b.m.visible=Ce==='ride'&&!b.contact;}
    if(active){
      const {b,start,from,original,final}=active,p=Math.max(0,Math.min(1,(time-start)/1750));
      const pos=dust.geometry.attributes.position,f=dust.geometry.attributes.fade,right=new I().setFromMatrixColumn(wt.matrixWorld,0);right.y=0;right.normalize();
      const depth=new I(-right.z,0,right.x),up=new I(0,1,0),v=new I(),base=b.m.position.clone().addScaledVector(up,-.24*b.r.scale),cap=b.m.position.clone().addScaledVector(up,.19*b.r.scale);
      // A rising helix in world space: its depth is real, rather than a loop
      // drawn on the billboard. Particle stream passes behind and in front.
      dust.visible=Ce==='ride';
      for(let j=0;j<126;j++){
        const stagger=(j/126)*.20, q=Math.max(0,Math.min(1,(p-stagger)/.80)), seed=j*2.39996323;
        if(q<.32){
          const h=q/.32,e=h*h*(3-2*h),entry=base.clone().addScaledVector(right,.44*b.r.scale).addScaledVector(depth,.04);
          v.lerpVectors(from,entry,e).addScaledVector(up,.25*Math.sin(h*Math.PI)).addScaledVector(depth,.055*Math.sin(seed)*Math.sin(h*Math.PI));
        }else if(q<.86){
          const h=(q-.32)/.54,a=h*Math.PI*2.7+seed*.035,rad=(.44-.12*h)*b.r.scale;
          v.lerpVectors(base,cap,h).addScaledVector(right,(rad+.018*Math.sin(seed))*Math.cos(a)).addScaledVector(depth,(rad*.82+.018*Math.cos(seed))*Math.sin(a)).addScaledVector(up,.026*Math.sin(seed));
        }else{
          const h=(q-.86)/.14,a=Math.PI*2.7+seed*.035,rad=.32*b.r.scale*(1-h);
          const x=.19*b.r.scale*Math.sin(seed)*(h*h),y=.04*b.r.scale*Math.cos(seed*2)*(h*h);
          v.copy(cap).addScaledVector(right,rad*Math.cos(a)+x).addScaledVector(depth,rad*.82*Math.sin(a)).addScaledVector(up,y);
        }
        pos.setXYZ(j,v.x,v.y,v.z);
        f.setX(j,Math.min(1,q*25)*(1-Math.max(0,(q-.91)/.09)));
      }
      pos.needsUpdate=f.needsUpdate=true;
      // Preserve the component until the spiral climbs; align the lower
      // shape to the final glyph, then reveal the top radical bottom-to-top.
      let phase=Math.floor(p*45);
      if(phase!==active.lastTexture&&p>.42&&p<1){
        active.lastTexture=phase;const c=b.canvas.getContext('2d'),settle=Math.min(1,(p-.42)/.24),reveal=Math.max(0,Math.min(1,(p-.67)/.23));
        c.clearRect(0,0,512,380);
        c.globalAlpha=1-settle;c.drawImage(original,0,0);
        c.globalAlpha=settle;c.drawImage(final,0,150,512,154,0,150,512,154);
        // Keep the original reading until the upper radical is assembled.
        c.globalAlpha=1;c.drawImage(original,0,0,512,80,0,0,512,80);c.drawImage(original,0,304,512,76,0,304,512,76);
        if(reveal>0){const y=Math.floor(150-reveal*77);c.drawImage(final,0,y,512,150-y,0,y,512,150-y);}
        c.globalAlpha=1;b.texture.needsUpdate=true;
      }
      if(p>=1){draw(b.canvas,data(b.r.id));b.texture.needsUpdate=true;dust.visible=false;active=null;show(b.r);}
    }
    if(Ce==='ride'&&Tn&&gn()&&time-lastMap>85){lastMap=time;su();}
    if(sprite)sprite.visible=false;
    if(!latest||Ce!=='ride'){card.hidden=true;return;}const b=meshes.get(latest.id);if(!b){close();return;}
    if(wt.position.distanceTo(b.m.position)>9){close();return;}const v=b.m.position.clone().project(wt);if(v.z<0||v.z>1||Math.abs(v.x)>.95||Math.abs(v.y)>.95){card.hidden=true;return;}
    if(lastLatest!==latest){shownAt=time;lastLatest=latest;}if(lastLang!==An){cardMarkup(latest);lastLang=An;}
    card.hidden=false;const x=(v.x+1)*innerWidth/2,y=(1-v.y)*innerHeight/2,w=card.offsetWidth,h=card.offsetHeight;
    const obstacles=['header .headerStack','header .topControls','#map','#hud','#touch','#stickSide','#touchMode'].map(s=>document.querySelector(s)).filter(e=>e&&!e.hidden).map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
    const lo=8,hi=innerWidth-w-8,top=8,bot=innerHeight-h-8,clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),ok=(a,c)=>obstacles.every(r=>a+w+4<r.left||a>r.right+4||c+h+4<r.top||c>r.bottom+4);
    const edge=b.m.position.clone().addScaledVector(new I().setFromMatrixColumn(wt.matrixWorld,0),b.r.scale*.35).project(wt),vertical=b.m.position.clone().addScaledVector(new I().setFromMatrixColumn(wt.matrixWorld,1),b.r.scale*.36).project(wt),gapX=Math.max(38,Math.abs(edge.x-v.x)*innerWidth/2+12),gapY=Math.max(44,Math.abs(vertical.y-v.y)*innerHeight/2+12);
    const candidates=[[x+gapX,y-h/2],[x-w-gapX,y-h/2],[x-w/2,y+gapY],[x-w/2,y-h-gapY],[x-w/2,Math.min(...obstacles.filter(o=>o.top>innerHeight*.45).map(o=>o.top-h-8),bot)]].map(([a,c])=>[clamp(a,lo,hi),clamp(c,top,bot)]);
    const [a,c]=candidates.find(([a,c])=>ok(a,c))||candidates[2];card.style.left=a+'px';card.style.top=c+'px';card.style.transformOrigin=a>x?'left center':'right center';
    illustration(b,time-shownAt,a>x?-1:1);
  }
  function bag(){
    hintUntil=0;hintEl.hidden=true;for(const id of ['examplesLabel','results','bagPager','clear'])$(id).hidden=true;document.querySelector('#bag .equation').style.display='none';
    Ct('hint','La clé reste disponible pour former plusieurs sinogrammes.','The radical remains available to form many characters.');
    $('inventoryLabel').hidden=true;$('inventory').innerHTML=fr(0)?'<div class="goldBagRadical">'+voiceReading(Ld[0])+'<span class="pouchHanzi">艹</span><small>'+hu(Ld[0])+'</small></div>':'';
    $('results').innerHTML='';$('bagTitle').textContent=ho().length>1?Oe('Clés disponibles','Available radicals'):Oe('Clé disponible','Available radical');$('inventory').setAttribute('aria-labelledby','bagTitle');pr();
  }
  function refreshVoices(){
    for(const b of meshes.values()){
      if(active?.b===b){
        const source=_t[active.source]?.c;if(source){
          const c=active.original.getContext('2d');c.clearRect(0,0,512,80);c.drawImage(source,0,0,512,80,0,0,512,80);
          const bc=b.canvas.getContext('2d');bc.clearRect(0,0,512,80);bc.drawImage(source,0,0,512,80,0,0,512,80);b.texture.needsUpdate=true;
        }
        draw(active.final,data(b.r.id));
      }else{draw(b.canvas,data(b.r.id));b.texture.needsUpdate=true;}
    }
  }
  return {refreshVoices,contactParticles,catalogueGlyph,words:row=>examples[row[0]]||[],rubyWord,wordVoice,collect,frame,map,click,relocate,close,bag,hint,refresh:()=>{for(const b of meshes.values()){draw(b.canvas,data(b.r.id));b.texture.needsUpdate=true;}if(latest)cardMarkup(latest);},get busy(){return !!active||!!latest&&!card.hidden;},get records(){return rec();}};
})();

wS();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
