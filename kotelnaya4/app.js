var Gu=0,Hc=1,Wu=2;var Vc=1,qu=2,ii=3,xi=0,cn=1,tn=2,Ti=0,hs=1,la=2,Gc=3,Wc=4,Xu=5,Gi=100,Yu=101,$u=102,Zu=103,Ku=104,Ju=200,ju=201,Qu=202,ed=203,ho=204,uo=205,td=206,nd=207,id=208,sd=209,rd=210,ad=211,od=212,ld=213,cd=214,Fo=0,No=1,Bo=2,us=3,Oo=4,zo=5,ko=6,Ho=7,qc=0,hd=1,ud=2,wi=0,dd=1,fd=2,pd=3,md=4,Vo=5,gd=6,vd=7;var Xc=300,ms=301,gs=302,Go=303,Wo=304,ca=306,Zs=1e3,Vi=1001,fo=1002,fn=1003,_d=1004;var ha=1005;var pn=1006,qo=1007;var si=1008;var An=1009,Yc=1010,$c=1011,ar=1012,Xo=1013,Yi=1014,hn=1015,$i=1016,Yo=1017,$o=1018,or=1020,Zc=35902,Kc=35899,Jc=1021,jc=1022,Kt=1023,Ks=1026,lr=1027,cr=1028,Zo=1029,Qc=1030,Ko=1031;var Jo=1033,ua=33776,da=33777,fa=33778,pa=33779,jo=35840,Qo=35841,el=35842,tl=35843,nl=36196,il=37492,sl=37496,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,vl=37820,_l=37821,xl=36492,yl=36494,Ml=36495,bl=36283,Sl=36284,El=36285,Tl=36286;var Vr=2300,po=2301,lo=2302,Fc=2400,Nc=2401,Bc=2402;var xd=3200,yd=3201;var eh=0,Md=1,Zn="",zt="srgb",ds="srgb-linear",Gr="linear",vt="srgb";var cs=7680;var Oc=519,bd=512,Sd=513,Ed=514,th=515,Td=516,wd=517,Ad=518,Rd=519,mo=35044,hr=35048;var nh="300 es",qn=2e3,Wr=2001;var yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mu=1234567,kr=Math.PI/180,Js=180/Math.PI;function vi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function ih(n,e){return(n%e+e)%e}function kp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Hp(n,e,t){return n!==e?(t-n)/(e-n):0}function Hr(n,e,t){return(1-t)*n+t*e}function Vp(n,e,t,i){return Hr(n,e,1-Math.exp(-t*i))}function Gp(n,e=1){return e-Math.abs(ih(n,e*2)-e)}function Wp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function qp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Xp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Yp(n,e){return n+Math.random()*(e-n)}function $p(n){return n*(.5-Math.random())}function Zp(n){n!==void 0&&(Mu=n);let e=Mu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kp(n){return n*kr}function Jp(n){return n*Js}function jp(n){return(n&n-1)===0&&n!==0}function Qp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function em(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),p=o((e-i)/2),m=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*p,a*l);break;case"YZY":n.set(c*p,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*p,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*m,a*l);break;case"YXY":n.set(c*m,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var sh={DEG2RAD:kr,RAD2DEG:Js,generateUUID:vi,clamp:nt,euclideanModulo:ih,mapLinear:kp,inverseLerp:Hp,lerp:Hr,damp:Vp,pingpong:Gp,smoothstep:Wp,smootherstep:qp,randInt:Xp,randFloat:Yp,randFloatSpread:$p,seededRandom:Zp,degToRad:Kp,radToDeg:Jp,isPowerOfTwo:jp,ceilPowerOfTwo:Qp,floorPowerOfTwo:em,setQuaternionFromProperEuler:tm,normalize:gt,denormalize:Wn},ke=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],p=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==p||l!==m||u!==g){let d=1-a,f=c*p+l*m+u*g+h*v,w=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let T=Math.sqrt(S),E=Math.atan2(T,f*w);d=Math.sin(d*E)/T,a=Math.sin(a*E)/T}let x=a*w;if(c=c*d+p*x,l=l*d+m*x,u=u*d+g*x,h=h*d+v*x,d===1-a){let T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],p=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*m-l*p,e[t+1]=c*g+u*p+l*h-a*m,e[t+2]=l*g+u*m+a*p-c*h,e[t+3]=u*g-a*h-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),p=c(i/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=p*u*h+l*m*g,this._y=l*m*h-p*u*g,this._z=l*u*g+p*m*h,this._w=l*u*h-p*m*g;break;case"YXZ":this._x=p*u*h+l*m*g,this._y=l*m*h-p*u*g,this._z=l*u*g-p*m*h,this._w=l*u*h+p*m*g;break;case"ZXY":this._x=p*u*h-l*m*g,this._y=l*m*h+p*u*g,this._z=l*u*g+p*m*h,this._w=l*u*h-p*m*g;break;case"ZYX":this._x=p*u*h-l*m*g,this._y=l*m*h+p*u*g,this._z=l*u*g-p*m*h,this._w=l*u*h+p*m*g;break;case"YZX":this._x=p*u*h+l*m*g,this._y=l*m*h+p*u*g,this._z=l*u*g-p*m*h,this._w=l*u*h-p*m*g;break;case"XZY":this._x=p*u*h-l*m*g,this._y=l*m*h-p*u*g,this._z=l*u*g+p*m*h,this._w=l*u*h+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],p=i+a+h;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=o*h+this._w*p,this._x=i*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fc=new V,bu=new Nn,qe=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],p=i[2],m=i[5],g=i[8],v=s[0],d=s[3],f=s[6],w=s[1],S=s[4],x=s[7],T=s[2],E=s[5],R=s[8];return r[0]=o*v+a*w+c*T,r[3]=o*d+a*S+c*E,r[6]=o*f+a*x+c*R,r[1]=l*v+u*w+h*T,r[4]=l*d+u*S+h*E,r[7]=l*f+u*x+h*R,r[2]=p*v+m*w+g*T,r[5]=p*d+m*S+g*E,r[8]=p*f+m*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,p=a*c-u*r,m=l*r-o*c,g=t*h+i*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*l-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=p*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=m*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pc.makeScale(e,t)),this}rotate(e){return this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pc=new qe;function rh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function js(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cd(){let n=js("canvas");return n.style.display="block",n}var Su={};function Qs(n){n in Su||(Su[n]=!0,console.warn(n))}function Id(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Eu=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nm(){let n={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ds]:{primaries:e,whitePoint:i,transfer:Gr,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}var lt=nm();function _i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $s(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ps,go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ps===void 0&&(Ps=js("canvas")),Ps.width=e.width,Ps.height=e.height;let s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_i(t[i]/255)*255):t[i]=_i(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},im=0,er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mc(s[o].image)):r.push(mc(s[o]))}else r=mc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sm=0,gc=new V,en=class n extends yi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Vi,s=Vi,r=pn,o=si,a=Kt,c=An,l=n.DEFAULT_ANISOTROPY,u=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=vi(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zs:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zs:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Xc;en.DEFAULT_ANISOTROPY=1;var At=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],p=c[1],m=c[5],g=c[9],v=c[2],d=c[6],f=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+v)<.1&&Math.abs(g+d)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,x=(m+1)/2,T=(f+1)/2,E=(u+p)/4,R=(h+v)/4,I=(g+d)/4;return S>x&&S>T?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=E/i,r=R/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=E/s,r=I/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=R/r,s=I/r),this.set(i,s,r,t),this}let w=Math.sqrt((d-g)*(d-g)+(h-v)*(h-v)+(p-u)*(p-u));return Math.abs(w)<.001&&(w=1),this.x=(d-g)/w,this.y=(h-v)/w,this.z=(p-u)/w,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vo=class extends yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new en(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new er(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends vo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qr=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ha.copy(i.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Va.subVectors(this.max,Dr),Ls.subVectors(e.a,Dr),Ds.subVectors(e.b,Dr),Us.subVectors(e.c,Dr),Ni.subVectors(Ds,Ls),Bi.subVectors(Us,Ds),rs.subVectors(Ls,Us);let t=[0,-Ni.z,Ni.y,0,-Bi.z,Bi.y,0,-rs.z,rs.y,Ni.z,0,-Ni.x,Bi.z,0,-Bi.x,rs.z,0,-rs.x,-Ni.y,Ni.x,0,-Bi.y,Bi.x,0,-rs.y,rs.x,0];return!vc(t,Ls,Ds,Us,Va)||(t=[1,0,0,0,1,0,0,0,1],!vc(t,Ls,Ds,Us,Va))?!1:(Ga.crossVectors(Ni,Bi),t=[Ga.x,Ga.y,Ga.z],vc(t,Ls,Ds,Us,Va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new V,new V,new V,new V,new V,new V,new V,new V],Hn=new V,Ha=new Xn,Ls=new V,Ds=new V,Us=new V,Ni=new V,Bi=new V,rs=new V,Dr=new V,Va=new V,Ga=new V,as=new V;function vc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){as.fromArray(n,r);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),c=e.dot(as),l=t.dot(as),u=i.dot(as);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var rm=new Xn,Ur=new V,_c=new V,ti=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):rm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);let t=Ur.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ur,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(_c)),this.expandByPoint(Ur.copy(e.center).sub(_c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},di=new V,xc=new V,Wa=new V,Oi=new V,yc=new V,qa=new V,Mc=new V,Xr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xc.copy(e).add(t).multiplyScalar(.5),Wa.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(xc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wa),a=Oi.dot(this.direction),c=-Oi.dot(Wa),l=Oi.lengthSq(),u=Math.abs(1-o*o),h,p,m,g;if(u>0)if(h=o*c-a,p=o*a-c,g=r*u,h>=0)if(p>=-g)if(p<=g){let v=1/u;h*=v,p*=v,m=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*c)+l;else p<=-g?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+p*(p+2*c)+l):p<=g?(h=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(xc).addScaledVector(Wa,p),m}intersectSphere(e,t){di.subVectors(e.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,s,r){yc.subVectors(t,e),qa.subVectors(i,e),Mc.crossVectors(yc,qa);let o=this.direction.dot(Mc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,e);let c=a*this.direction.dot(qa.crossVectors(Oi,qa));if(c<0)return null;let l=a*this.direction.dot(yc.cross(Oi));if(l<0||c+l>o)return null;let u=-a*Oi.dot(Mc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,p,m,g,v,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,p,m,g,v,d)}set(e,t,i,s,r,o,a,c,l,u,h,p,m,g,v,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=p,f[3]=m,f[7]=g,f[11]=v,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),o=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*u,m=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+g*l,t[5]=p-v*l,t[9]=-a*c,t[2]=v-p*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,m=c*h,g=l*u,v=l*h;t[0]=p+v*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=v+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,m=c*h,g=l*u,v=l*h;t[0]=p-v*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=v-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,m=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-m,t[8]=p*l+v,t[1]=c*h,t[5]=v*l+p,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,m=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-p*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*h+g,t[10]=p-v*h}else if(e.order==="XZY"){let p=o*c,m=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=p*h+v,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=v*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(am,e,om)}lookAt(e,t,i){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),zi.crossVectors(i,bn),zi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),zi.crossVectors(i,bn)),zi.normalize(),Xa.crossVectors(bn,zi),s[0]=zi.x,s[4]=Xa.x,s[8]=bn.x,s[1]=zi.y,s[5]=Xa.y,s[9]=bn.y,s[2]=zi.z,s[6]=Xa.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],p=i[9],m=i[13],g=i[2],v=i[6],d=i[10],f=i[14],w=i[3],S=i[7],x=i[11],T=i[15],E=s[0],R=s[4],I=s[8],_=s[12],M=s[1],C=s[5],U=s[9],N=s[13],k=s[2],P=s[6],B=s[10],W=s[14],D=s[3],Y=s[7],re=s[11],fe=s[15];return r[0]=o*E+a*M+c*k+l*D,r[4]=o*R+a*C+c*P+l*Y,r[8]=o*I+a*U+c*B+l*re,r[12]=o*_+a*N+c*W+l*fe,r[1]=u*E+h*M+p*k+m*D,r[5]=u*R+h*C+p*P+m*Y,r[9]=u*I+h*U+p*B+m*re,r[13]=u*_+h*N+p*W+m*fe,r[2]=g*E+v*M+d*k+f*D,r[6]=g*R+v*C+d*P+f*Y,r[10]=g*I+v*U+d*B+f*re,r[14]=g*_+v*N+d*W+f*fe,r[3]=w*E+S*M+x*k+T*D,r[7]=w*R+S*C+x*P+T*Y,r[11]=w*I+S*U+x*B+T*re,r[15]=w*_+S*N+x*W+T*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],p=e[10],m=e[14],g=e[3],v=e[7],d=e[11],f=e[15];return g*(+r*c*h-s*l*h-r*a*p+i*l*p+s*a*m-i*c*m)+v*(+t*c*m-t*l*p+r*o*p-s*o*m+s*l*u-r*c*u)+d*(+t*l*h-t*a*m-r*o*h+i*o*m+r*a*u-i*l*u)+f*(-s*a*u-t*c*h+t*a*p+s*o*h-i*o*p+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],p=e[10],m=e[11],g=e[12],v=e[13],d=e[14],f=e[15],w=h*d*l-v*p*l+v*c*m-a*d*m-h*c*f+a*p*f,S=g*p*l-u*d*l-g*c*m+o*d*m+u*c*f-o*p*f,x=u*v*l-g*h*l+g*a*m-o*v*m-u*a*f+o*h*f,T=g*h*c-u*v*c-g*a*p+o*v*p+u*a*d-o*h*d,E=t*w+i*S+s*x+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=w*R,e[1]=(v*p*r-h*d*r-v*s*m+i*d*m+h*s*f-i*p*f)*R,e[2]=(a*d*r-v*c*r+v*s*l-i*d*l-a*s*f+i*c*f)*R,e[3]=(h*c*r-a*p*r-h*s*l+i*p*l+a*s*m-i*c*m)*R,e[4]=S*R,e[5]=(u*d*r-g*p*r+g*s*m-t*d*m-u*s*f+t*p*f)*R,e[6]=(g*c*r-o*d*r-g*s*l+t*d*l+o*s*f-t*c*f)*R,e[7]=(o*p*r-u*c*r+u*s*l-t*p*l-o*s*m+t*c*m)*R,e[8]=x*R,e[9]=(g*h*r-u*v*r-g*i*m+t*v*m+u*i*f-t*h*f)*R,e[10]=(o*v*r-g*a*r+g*i*l-t*v*l-o*i*f+t*a*f)*R,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*m-t*a*m)*R,e[12]=T*R,e[13]=(u*v*s-g*h*s+g*i*p-t*v*p-u*i*d+t*h*d)*R,e[14]=(g*a*s-o*v*s-g*i*c+t*v*c+o*i*d-t*a*d)*R,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*p+t*a*p)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,p=r*l,m=r*u,g=r*h,v=o*u,d=o*h,f=a*h,w=c*l,S=c*u,x=c*h,T=i.x,E=i.y,R=i.z;return s[0]=(1-(v+f))*T,s[1]=(m+x)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(m-x)*E,s[5]=(1-(p+f))*E,s[6]=(d+w)*E,s[7]=0,s[8]=(g+S)*R,s[9]=(d-w)*R,s[10]=(1-(p+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);let l=1/r,u=1/o,h=1/a;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,t.setFromRotationMatrix(Vn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=qn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),p=(t+e)/(t-e),m=(i+s)/(i-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===qn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Wr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=qn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),p=-(t+e)/(t-e),m=-(i+s)/(i-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===qn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Wr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Fs=new V,Vn=new It,am=new V(0,0,0),om=new V(1,1,1),zi=new V,Xa=new V,bn=new V,wu=new It,Au=new Nn,Yn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Au.setFromEuler(this),this.setFromQuaternion(Au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lm=0,Ru=new V,Ns=new Nn,fi=new It,Ya=new V,Fr=new V,cm=new V,hm=new Nn,Cu=new V(1,0,0),Iu=new V(0,1,0),Pu=new V(0,0,1),Lu={type:"added"},um={type:"removed"},Bs={type:"childadded",child:null},bc={type:"childremoved",child:null},Tn=class n extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Yn,i=new Nn,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new qe}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Pu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Pu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ya.copy(e):Ya.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Fr,Ya,this.up):fi.lookAt(Ya,Fr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(fi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lu),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(um),bc.child=e,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lu),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,hm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Tn.DEFAULT_UP=new V(0,1,0);Tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new V,pi=new V,Sc=new V,mi=new V,Os=new V,zs=new V,Du=new V,Ec=new V,Tc=new V,wc=new V,Ac=new At,Rc=new At,Cc=new At,gi=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Gn.subVectors(s,t),pi.subVectors(i,t),Sc.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(pi),c=Gn.dot(Sc),l=pi.dot(pi),u=pi.dot(Sc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let p=1/h,m=(l*c-a*u)*p,g=(o*u-a*c)*p;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ac.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,i),Cc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ac,r.x),o.addScaledVector(Rc,r.y),o.addScaledVector(Cc,r.z),o}static isFrontFacing(e,t,i,s){return Gn.subVectors(i,t),pi.subVectors(e,t),Gn.cross(pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Gn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,i),zs.subVectors(r,i),Ec.subVectors(e,i);let c=Os.dot(Ec),l=zs.dot(Ec);if(c<=0&&l<=0)return t.copy(i);Tc.subVectors(e,s);let u=Os.dot(Tc),h=zs.dot(Tc);if(u>=0&&h<=u)return t.copy(s);let p=c*h-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Os,o);wc.subVectors(e,r);let m=Os.dot(wc),g=zs.dot(wc);if(g>=0&&m<=g)return t.copy(r);let v=m*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(zs,a);let d=u*g-m*h;if(d<=0&&h-u>=0&&m-g>=0)return Du.subVectors(r,s),a=(h-u)/(h-u+(m-g)),t.copy(s).addScaledVector(Du,a);let f=1/(d+v+p);return o=v*f,a=p*f,t.copy(i).addScaledVector(Os,o).addScaledVector(zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Ic(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=ih(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ic(o,r,e+1/3),this.g=Ic(o,r,e),this.b=Ic(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=Pd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return lt.workingToColorSpace(Qt.copy(this),e),Math.round(nt(Qt.r*255,0,255))*65536+Math.round(nt(Qt.g*255,0,255))*256+Math.round(nt(Qt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Qt.copy(this),t);let i=Qt.r,s=Qt.g,r=Qt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=zt){lt.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,s=Qt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL($a);let i=Hr(ki.h,$a.h,t),s=Hr(ki.s,$a.s,t),r=Hr(ki.l,$a.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new et;et.NAMES=Pd;var dm=0,Mi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=hs,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=uo,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(i.blending=this.blending),this.side!==xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ho&&(i.blendSrc=this.blendSrc),this.blendDst!==uo&&(i.blendDst=this.blendDst),this.blendEquation!==Gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ft=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new V,Za=new ke,fm=0,ft=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mo,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Za.fromBufferAttribute(this,t),Za.applyMatrix3(e),this.setXY(t,Za.x,Za.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mo&&(e.usage=this.usage),e}};var Yr=class extends ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $r=class extends ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var _t=class extends ft{constructor(e,t,i){super(new Float32Array(e),t,i)}},pm=0,Un=new It,Pc=new Tn,ks=new V,Sn=new Xn,Nr=new Xn,Yt=new V,Nt=class n extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rh(e)?$r:Yr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Sn.min,Nr.min),Sn.expandByPoint(Yt),Yt.addVectors(Sn.max,Nr.max),Sn.expandByPoint(Yt)):(Sn.expandByPoint(Nr.min),Sn.expandByPoint(Nr.max))}Sn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Yt.fromBufferAttribute(a,l),c&&(ks.fromBufferAttribute(e,l),Yt.add(ks)),s=Math.max(s,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new V,c[I]=new V;let l=new V,u=new V,h=new V,p=new ke,m=new ke,g=new ke,v=new V,d=new V;function f(I,_,M){l.fromBufferAttribute(i,I),u.fromBufferAttribute(i,_),h.fromBufferAttribute(i,M),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,_),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),m.sub(p),g.sub(p);let C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(C),d.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(C),a[I].add(v),a[_].add(v),a[M].add(v),c[I].add(d),c[_].add(d),c[M].add(d))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,_=w.length;I<_;++I){let M=w[I],C=M.start,U=M.count;for(let N=C,k=C+U;N<k;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new V,x=new V,T=new V,E=new V;function R(I){T.fromBufferAttribute(s,I),E.copy(T);let _=a[I];S.copy(_),S.sub(T.multiplyScalar(T.dot(_))).normalize(),x.crossVectors(E,_);let C=x.dot(c[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,C)}for(let I=0,_=w.length;I<_;++I){let M=w[I],C=M.start,U=M.count;for(let N=C,k=C+U;N<k;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,u=new V,h=new V;if(e)for(let p=0,m=e.count;p<m;p+=3){let g=e.getX(p+0),v=e.getX(p+1),d=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,d),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,d),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(d,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,p=new l.constructor(c.length*u),m=0,g=0;for(let v=0,d=c.length;v<d;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*u;for(let f=0;f<u;f++)p[g++]=l[m++]}return new ft(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let p=l[u],m=e(p,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,m=h.length;p<m;p++)u.push(h[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uu=new It,os=new Xr,Ka=new ti,Fu=new V,Ja=new V,ja=new V,Qa=new V,Lc=new V,eo=new V,Nu=new V,to=new V,Je=class extends Tn{constructor(e=new Nt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){eo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Lc.fromBufferAttribute(h,e),o?eo.addScaledVector(Lc,u):eo.addScaledVector(Lc.sub(t),u))}t.add(eo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(Ka.containsPoint(os.origin)===!1&&(os.intersectSphere(Ka,Fu)===null||os.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(Uu.copy(r).invert(),os.copy(e.ray).applyMatrix4(Uu),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let d=p[g],f=o[d.materialIndex],w=Math.max(d.start,m.start),S=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let x=w,T=S;x<T;x+=3){let E=a.getX(x),R=a.getX(x+1),I=a.getX(x+2);s=no(this,f,e,i,l,u,h,E,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let d=g,f=v;d<f;d+=3){let w=a.getX(d),S=a.getX(d+1),x=a.getX(d+2);s=no(this,o,e,i,l,u,h,w,S,x),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let d=p[g],f=o[d.materialIndex],w=Math.max(d.start,m.start),S=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let x=w,T=S;x<T;x+=3){let E=x,R=x+1,I=x+2;s=no(this,f,e,i,l,u,h,E,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let d=g,f=v;d<f;d+=3){let w=d,S=d+1,x=d+2;s=no(this,o,e,i,l,u,h,w,S,x),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function mm(n,e,t,i,s,r,o,a){let c;if(e.side===cn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===xi,a),c===null)return null;to.copy(a),to.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(to);return l<t.near||l>t.far?null:{distance:l,point:to.clone(),object:n}}function no(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ja),n.getVertexPosition(c,ja),n.getVertexPosition(l,Qa);let u=mm(n,e,t,i,Ja,ja,Qa,Nu);if(u){let h=new V;gi.getBarycoord(Nu,Ja,ja,Qa,h),s&&(u.uv=gi.getInterpolatedAttribute(s,a,c,l,h,new ke)),r&&(u.uv1=gi.getInterpolatedAttribute(r,a,c,l,h,new ke)),o&&(u.normal=gi.getInterpolatedAttribute(o,a,c,l,h,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new V,materialIndex:0};gi.getNormal(Ja,ja,Qa,p.normal),u.face=p,u.barycoord=h}return u}var bi=class n extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],p=0,m=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(h,2));function g(v,d,f,w,S,x,T,E,R,I,_){let M=x/R,C=T/I,U=x/2,N=T/2,k=E/2,P=R+1,B=I+1,W=0,D=0,Y=new V;for(let re=0;re<B;re++){let fe=re*C-N;for(let De=0;De<P;De++){let Ze=De*M-U;Y[v]=Ze*w,Y[d]=fe*S,Y[f]=k,l.push(Y.x,Y.y,Y.z),Y[v]=0,Y[d]=0,Y[f]=E>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(De/R),h.push(1-re/I),W+=1}}for(let re=0;re<I;re++)for(let fe=0;fe<R;fe++){let De=p+fe+P*re,Ze=p+fe+P*(re+1),ut=p+(fe+1)+P*(re+1),Qe=p+(fe+1)+P*re;c.push(De,Ze,Qe),c.push(Ze,ut,Qe),D+=6}a.addGroup(m,D,_),m+=D,p+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=vs(n[t]);for(let s in i)e[s]=i[s]}return e}function gm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ah(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Ld={clone:vs,merge:nn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Zr=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new V,Bu=new ke,Ou=new ke,Zt=class extends Zr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Bu,Ou),t.subVectors(Ou,Bu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,Vs=1,xo=class extends Tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Hs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Hs,Vs,e,t);r.layers=this.layers,this.add(r);let o=new Zt(Hs,Vs,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Hs,Vs,e,t);a.layers=this.layers,this.add(a);let c=new Zt(Hs,Vs,e,t);c.layers=this.layers,this.add(c);let l=new Zt(Hs,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,p,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Kr=class extends en{constructor(e=[],t=ms,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yo=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Ti});r.uniforms.tEquirect.value=t;let o=new Je(s,r),a=t.minFilter;return t.minFilter===si&&(t.minFilter=pn),new xo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ut=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xm={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,i),f=this._getHandJoint(l,v);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&p>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Jr=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mo,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new V,jr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ir=class extends Mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gs,Br=new V,Ws=new V,qs=new V,Xs=new ke,Or=new ke,Dd=new It,io=new V,zr=new V,so=new V,zu=new ke,Dc=new ke,ku=new ke,Qr=class extends Tn{constructor(e=new ir){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new Nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Mo(t,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new jr(i,3,0,!1)),Gs.setAttribute("uv",new jr(i,2,3,!1))}this.geometry=Gs,this.material=e,this.center=new ke(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Dd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-qs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ro(io.set(-.5,-.5,0),qs,o,Ws,s,r),ro(zr.set(.5,-.5,0),qs,o,Ws,s,r),ro(so.set(.5,.5,0),qs,o,Ws,s,r),zu.set(0,0),Dc.set(1,0),ku.set(1,1);let a=e.ray.intersectTriangle(io,zr,so,!1,Br);if(a===null&&(ro(zr.set(-.5,.5,0),qs,o,Ws,s,r),Dc.set(0,1),a=e.ray.intersectTriangle(io,so,zr,!1,Br),a===null))return;let c=e.ray.origin.distanceTo(Br);c<e.near||c>e.far||t.push({distance:c,point:Br.clone(),uv:gi.getInterpolation(Br,io,zr,so,zu,Dc,ku,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ro(n,e,t,i,s,r){Xs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Or.x=r*Xs.x-s*Xs.y,Or.y=s*Xs.x+r*Xs.y):Or.copy(Xs),n.copy(e),n.x+=Or.x,n.y+=Or.y,n.applyMatrix4(Dd)}var ea=class extends en{constructor(e=null,t=1,i=1,s,r,o,a,c,l=fn,u=fn,h,p){super(null,o,a,c,l,u,s,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class extends ft{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Uc=new V,ym=new V,Mm=new qe,Fn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Uc.subVectors(i,t).cross(ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Uc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mm.getNormalMatrix(e),s=this.coplanarPoint(Uc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new ti,bm=new ke(.5,.5),ao=new V,fs=class{constructor(e=new Fn,t=new Fn,i=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],p=r[6],m=r[7],g=r[8],v=r[9],d=r[10],f=r[11],w=r[12],S=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,m-u,f-g,T-w).normalize(),s[1].setComponents(l+o,m+u,f+g,T+w).normalize(),s[2].setComponents(l+a,m+h,f+v,T+S).normalize(),s[3].setComponents(l-a,m-h,f-v,T-S).normalize(),i)s[4].setComponents(c,p,d,x).normalize(),s[5].setComponents(l-c,m-p,f-d,T-x).normalize();else if(s[4].setComponents(l-c,m-p,f-d,T-x).normalize(),t===qn)s[5].setComponents(l+c,m+p,f+d,T+x).normalize();else if(t===Wr)s[5].setComponents(c,p,d,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=bm.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ao.x=s.normal.x>0?e.max.x:e.min.x,ao.y=s.normal.y>0?e.max.y:e.min.y,ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Si=class extends en{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ta=class extends en{constructor(e,t,i=Yi,s,r,o,a=fn,c=fn,l,u=Ks,h=1){if(u!==Ks&&u!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},na=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ei=class n extends Nt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new V,u=new ke;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){let m=i+h/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/e+1)/2,u.y=(o[p+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$n=class n extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],p=[],m=[],g=0,v=[],d=i/2,f=0;w(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(p,3)),this.setAttribute("uv",new _t(m,2));function w(){let x=new V,T=new V,E=0,R=(t-e)/i;for(let I=0;I<=r;I++){let _=[],M=I/r,C=M*(t-e)+e;for(let U=0;U<=s;U++){let N=U/s,k=N*c+a,P=Math.sin(k),B=Math.cos(k);T.x=C*P,T.y=-M*i+d,T.z=C*B,h.push(T.x,T.y,T.z),x.set(P,R,B).normalize(),p.push(x.x,x.y,x.z),m.push(N,1-M),_.push(g++)}v.push(_)}for(let I=0;I<s;I++)for(let _=0;_<r;_++){let M=v[_][I],C=v[_+1][I],U=v[_+1][I+1],N=v[_][I+1];(e>0||_!==0)&&(u.push(M,C,N),E+=3),(t>0||_!==r-1)&&(u.push(C,U,N),E+=3)}l.addGroup(f,E,0),f+=E}function S(x){let T=g,E=new ke,R=new V,I=0,_=x===!0?e:t,M=x===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,d*M,0),p.push(0,M,0),m.push(.5,.5),g++;let C=g;for(let U=0;U<=s;U++){let k=U/s*c+a,P=Math.cos(k),B=Math.sin(k);R.x=_*B,R.y=d*M,R.z=_*P,h.push(R.x,R.y,R.z),p.push(0,M,0),E.x=P*.5+.5,E.y=B*.5*M+.5,m.push(E.x,E.y),g++}for(let U=0;U<s;U++){let N=T+U,k=C+U;x===!0?u.push(k,k+1,N):u.push(k+1,k,N),I+=3}l.addGroup(f,I,x===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mn=class n extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,p=t/c,m=[],g=[],v=[],d=[];for(let f=0;f<u;f++){let w=f*p-o;for(let S=0;S<l;S++){let x=S*h-r;g.push(x,-w,0),v.push(0,0,1),d.push(S/a),d.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let S=w+l*f,x=w+l*(f+1),T=w+1+l*(f+1),E=w+1+l*f;m.push(S,x,E),m.push(x,T,E)}this.setIndex(m),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ia=class n extends Nt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,p=(t-e)/s,m=new V,g=new ke;for(let v=0;v<=s;v++){for(let d=0;d<=i;d++){let f=r+d/i*o;m.x=h*Math.cos(f),m.y=h*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,u.push(g.x,g.y)}h+=p}for(let v=0;v<s;v++){let d=v*(i+1);for(let f=0;f<i;f++){let w=f+d,S=w,x=w+i+1,T=w+i+2,E=w+1;a.push(S,x,E),a.push(x,T,E)}}this.setIndex(a),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var sa=class n extends Nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new V,p=new V,m=[],g=[],v=[],d=[];for(let f=0;f<=i;f++){let w=[],S=f/i,x=0;f===0&&o===0?x=.5/t:f===i&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let E=T/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+S*a),h.y=e*Math.cos(o+S*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+S*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),v.push(p.x,p.y,p.z),d.push(E+x,1-S),w.push(l++)}u.push(w)}for(let f=0;f<i;f++)for(let w=0;w<t;w++){let S=u[f][w+1],x=u[f][w],T=u[f+1][w],E=u[f+1][w+1];(f!==0||o>0)&&m.push(S,x,E),(f!==i-1||c<Math.PI)&&m.push(x,T,E)}this.setIndex(m),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(v,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wi=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var bo=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Sm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eo=class extends ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nc:r=e,a=2*t-i;break;case Bc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Nc:o=e,c=2*i-t;break;case Bc:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(i-t)/(s-t),v=g*g,d=v*g,f=-p*d+2*p*v-p*g,w=(1+p)*d+(-1.5-2*p)*v+(-.5+p)*g+1,S=(-1-m)*d+(1.5+m)*v+.5*g,x=m*d-m*v;for(let T=0;T!==a;++T)r[T]=f*o[u+T]+w*o[l+T]+S*o[c+T]+x*o[h+T];return r}},To=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[c+p]*u;return r}},wo=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oo(t,this.TimeBufferType),this.values=oo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:oo(e.times,Array),values:oo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case po:t=this.InterpolantFactoryMethodLinear;break;case lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Sm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===lo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,p=h-i,m=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[p+g]||v!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,p=o*i;for(let m=0;m!==i;++m)t[p+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=po;var qi=class extends wn{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Vr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};Ao.prototype.ValueTypeName="color";var Ro=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};Ro.prototype.ValueTypeName="number";var Co=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ra=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Co(this.times,this.values,this.getValueSize(),e)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends wn{constructor(e,t,i){super(e,t,i)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Vr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends wn{constructor(e,t,i,s){super(e,t,i,s)}};Io.prototype.ValueTypeName="vector";var co={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Po=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ud=new Po,sr=class{constructor(e){this.manager=e!==void 0?e:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new WeakMap,Lo=class extends sr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=co.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ys.get(o);h===void 0&&(h=[],Ys.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=js("img");function c(){u(),t&&t(this);let h=Ys.get(this)||[];for(let p=0;p<h.length;p++){let m=h[p];m.onLoad&&m.onLoad(this)}Ys.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),co.remove(`image:${e}`);let p=Ys.get(this)||[];for(let m=0;m<p.length;m++){let g=p[m];g.onError&&g.onError(h)}Ys.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),co.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var aa=class extends sr{constructor(e){super(e)}load(e,t,i,s){let r=new en,o=new Lo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var Do=class extends Zr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var rr=class extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Uo=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var oh="\\[\\]\\.:\\/",Em=new RegExp("["+oh+"]","g"),lh="[^"+oh+"]",Tm="[^"+oh.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",lh),Am=/(WCOD+)?/.source.replace("WCOD",Tm),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),Im=new RegExp("^"+wm+Am+Rm+Cm+"$"),Pm=["material","materials","bones","map"],zc=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Em,"")}static parseTrackName(e){let t=Im.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Pm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=zc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ty=new Float32Array(1);var Hu=new It,oa=class{constructor(e,t,i=0,s=1/0){this.ray=new Xr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(e,t=!0,i=[]){return kc(e,this,i,t),i.sort(Vu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)kc(e[s],this,i,t);return i.sort(Vu),i}};function Vu(n,e){return n.distance-e.distance}function kc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)kc(r[o],e,t,!0)}}function ch(n,e,t,i){let s=Lm(i);switch(t){case Jc:return n*e;case cr:return n*e/s.components*s.byteLength;case Zo:return n*e/s.components*s.byteLength;case Qc:return n*e*2/s.components*s.byteLength;case Ko:return n*e*2/s.components*s.byteLength;case jc:return n*e*3/s.components*s.byteLength;case Kt:return n*e*4/s.components*s.byteLength;case Jo:return n*e*4/s.components*s.byteLength;case ua:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fa:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qo:case tl:return Math.max(n,16)*Math.max(e,8)/4;case jo:case el:return Math.max(n,8)*Math.max(e,8)/2;case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xl:case yl:case Ml:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bl:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case El:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lm(n){switch(n){case An:case Yc:return{byteLength:1,components:1};case ar:case $c:case $i:return{byteLength:2,components:1};case Yo:case $o:return{byteLength:2,components:4};case Yi:case Xo:case hn:return{byteLength:4,components:1};case Zc:case Kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function rf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Um(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<h.length;m++){let g=h[p],v=h[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,h[p]=v)}h.length=p+1;for(let m=0,g=h.length;m<g;m++){let v=h[m];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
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
#endif`,Dg=`struct PhysicalMaterial {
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
}`,Ug=`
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#if defined( USE_POINTS_UV )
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
#endif`,qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,b0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,V0=`#define DISTANCE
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
}`,G0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,Z0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,j0=`#define MATCAP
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
}`,Q0=`#define MATCAP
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
}`,ev=`#define NORMAL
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
}`,tv=`#define NORMAL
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
}`,nv=`#define PHONG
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
}`,iv=`#define PHONG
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
}`,sv=`#define STANDARD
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
}`,rv=`#define STANDARD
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
}`,av=`#define TOON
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
}`,ov=`#define TOON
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
}`,lv=`uniform float size;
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
}`,cv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 color;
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
}`,dv=`uniform float rotation;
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
}`,fv=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Fm,alphahash_pars_fragment:Nm,alphamap_fragment:Bm,alphamap_pars_fragment:Om,alphatest_fragment:zm,alphatest_pars_fragment:km,aomap_fragment:Hm,aomap_pars_fragment:Vm,batching_pars_vertex:Gm,batching_vertex:Wm,begin_vertex:qm,beginnormal_vertex:Xm,bsdfs:Ym,iridescence_fragment:$m,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Qm,color_fragment:eg,color_pars_fragment:tg,color_pars_vertex:ng,color_vertex:ig,common:sg,cube_uv_reflection_fragment:rg,defaultnormal_vertex:ag,displacementmap_pars_vertex:og,displacementmap_vertex:lg,emissivemap_fragment:cg,emissivemap_pars_fragment:hg,colorspace_fragment:ug,colorspace_pars_fragment:dg,envmap_fragment:fg,envmap_common_pars_fragment:pg,envmap_pars_fragment:mg,envmap_pars_vertex:gg,envmap_physical_pars_fragment:Ag,envmap_vertex:vg,fog_vertex:_g,fog_pars_vertex:xg,fog_fragment:yg,fog_pars_fragment:Mg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:Sg,lights_lambert_fragment:Eg,lights_lambert_pars_fragment:Tg,lights_pars_begin:wg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Pg,lights_physical_fragment:Lg,lights_physical_pars_fragment:Dg,lights_fragment_begin:Ug,lights_fragment_maps:Fg,lights_fragment_end:Ng,logdepthbuf_fragment:Bg,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:kg,map_fragment:Hg,map_pars_fragment:Vg,map_particle_fragment:Gg,map_particle_pars_fragment:Wg,metalnessmap_fragment:qg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:Yg,morphcolor_vertex:$g,morphnormal_vertex:Zg,morphtarget_pars_vertex:Kg,morphtarget_vertex:Jg,normal_fragment_begin:jg,normal_fragment_maps:Qg,normal_pars_fragment:e0,normal_pars_vertex:t0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:o0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:d0,dithering_pars_fragment:f0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:v0,shadowmap_vertex:_0,shadowmask_pars_fragment:x0,skinbase_vertex:y0,skinning_pars_vertex:M0,skinning_vertex:b0,skinnormal_vertex:S0,specularmap_fragment:E0,specularmap_pars_fragment:T0,tonemapping_fragment:w0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:I0,uv_pars_vertex:P0,uv_vertex:L0,worldpos_vertex:D0,background_vert:U0,background_frag:F0,backgroundCube_vert:N0,backgroundCube_frag:B0,cube_vert:O0,cube_frag:z0,depth_vert:k0,depth_frag:H0,distanceRGBA_vert:V0,distanceRGBA_frag:G0,equirect_vert:W0,equirect_frag:q0,linedashed_vert:X0,linedashed_frag:Y0,meshbasic_vert:$0,meshbasic_frag:Z0,meshlambert_vert:K0,meshlambert_frag:J0,meshmatcap_vert:j0,meshmatcap_frag:Q0,meshnormal_vert:ev,meshnormal_frag:tv,meshphong_vert:nv,meshphong_frag:iv,meshphysical_vert:sv,meshphysical_frag:rv,meshtoon_vert:av,meshtoon_frag:ov,points_vert:lv,points_frag:cv,shadow_vert:hv,shadow_frag:uv,sprite_vert:dv,sprite_frag:fv},ce={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ri={basic:{uniforms:nn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:nn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new et(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:nn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:nn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:nn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new et(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:nn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:nn([ce.points,ce.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:nn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:nn([ce.common,ce.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:nn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:nn([ce.sprite,ce.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:nn([ce.common,ce.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:nn([ce.lights,ce.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};ri.physical={uniforms:nn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var wl={r:0,b:0,g:0},_s=new Yn,pv=new It;function mv(n,e,t,i,s,r,o){let a=new et(0),c=r===!0?0:1,l,u,h=null,p=0,m=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:e).get(x)),x}function v(S){let x=!1,T=g(S);T===null?f(a,c):T&&T.isColor&&(f(T,1),x=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(S,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===ca)?(u===void 0&&(u=new Je(new bi(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:vs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),_s.copy(x.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(pv.makeRotationFromEuler(_s)),u.material.toneMapped=lt.getTransfer(T.colorSpace)!==vt,(h!==T||p!==T.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,p=T.version,m=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Je(new mn(2,2),new ln({name:"BackgroundMaterial",uniforms:vs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=lt.getTransfer(T.colorSpace)!==vt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||p!==T.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=T,p=T.version,m=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,x){S.getRGB(wl,ah(n)),i.buffers.color.setClear(wl.r,wl.g,wl.b,x,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,f(a,c)},render:v,addToRenderList:d,dispose:w}}function gv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(M,C,U,N,k){let P=!1,B=h(N,U,C);r!==B&&(r=B,l(r.object)),P=m(M,N,U,k),P&&g(M,N,U,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,x(M,C,U,N),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,C,U){let N=U.wireframe===!0,k=i[M.id];k===void 0&&(k={},i[M.id]=k);let P=k[C.id];P===void 0&&(P={},k[C.id]=P);let B=P[N];return B===void 0&&(B=p(c()),P[N]=B),B}function p(M){let C=[],U=[],N=[];for(let k=0;k<t;k++)C[k]=0,U[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:N,object:M,attributes:{},index:null}}function m(M,C,U,N){let k=r.attributes,P=C.attributes,B=0,W=U.getAttributes();for(let D in W)if(W[D].location>=0){let re=k[D],fe=P[D];if(fe===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),re===void 0||re.attribute!==fe||fe&&re.data!==fe.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function g(M,C,U,N){let k={},P=C.attributes,B=0,W=U.getAttributes();for(let D in W)if(W[D].location>=0){let re=P[D];re===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(re=M.instanceColor));let fe={};fe.attribute=re,re&&re.data&&(fe.data=re.data),k[D]=fe,B++}r.attributes=k,r.attributesNum=B,r.index=N}function v(){let M=r.newAttributes;for(let C=0,U=M.length;C<U;C++)M[C]=0}function d(M){f(M,0)}function f(M,C){let U=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;U[M]=1,N[M]===0&&(n.enableVertexAttribArray(M),N[M]=1),k[M]!==C&&(n.vertexAttribDivisor(M,C),k[M]=C)}function w(){let M=r.newAttributes,C=r.enabledAttributes;for(let U=0,N=C.length;U<N;U++)C[U]!==M[U]&&(n.disableVertexAttribArray(U),C[U]=0)}function S(M,C,U,N,k,P,B){B===!0?n.vertexAttribIPointer(M,C,U,k,P):n.vertexAttribPointer(M,C,U,N,k,P)}function x(M,C,U,N){v();let k=N.attributes,P=U.getAttributes(),B=C.defaultAttributeValues;for(let W in P){let D=P[W];if(D.location>=0){let Y=k[W];if(Y===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){let re=Y.normalized,fe=Y.itemSize,De=e.get(Y);if(De===void 0)continue;let Ze=De.buffer,ut=De.type,Qe=De.bytesPerElement,K=ut===n.INT||ut===n.UNSIGNED_INT||Y.gpuType===Xo;if(Y.isInterleavedBufferAttribute){let Q=Y.data,xe=Q.stride,ze=Y.offset;if(Q.isInstancedInterleavedBuffer){for(let Ce=0;Ce<D.locationSize;Ce++)f(D.location+Ce,Q.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ce=0;Ce<D.locationSize;Ce++)d(D.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let Ce=0;Ce<D.locationSize;Ce++)S(D.location+Ce,fe/D.locationSize,ut,re,xe*Qe,(ze+fe/D.locationSize*Ce)*Qe,K)}else{if(Y.isInstancedBufferAttribute){for(let Q=0;Q<D.locationSize;Q++)f(D.location+Q,Y.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Q=0;Q<D.locationSize;Q++)d(D.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Ze);for(let Q=0;Q<D.locationSize;Q++)S(D.location+Q,fe/D.locationSize,ut,re,fe*Qe,fe/D.locationSize*Q*Qe,K)}}else if(B!==void 0){let re=B[W];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(D.location,re);break;case 3:n.vertexAttrib3fv(D.location,re);break;case 4:n.vertexAttrib4fv(D.location,re);break;default:n.vertexAttrib1fv(D.location,re)}}}}w()}function T(){I();for(let M in i){let C=i[M];for(let U in C){let N=C[U];for(let k in N)u(N[k].object),delete N[k];delete C[U]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let U in C){let N=C[U];for(let k in N)u(N[k].object),delete N[k];delete C[U]}delete i[M.id]}function R(M){for(let C in i){let U=i[C];if(U[M.id]===void 0)continue;let N=U[M.id];for(let k in N)u(N[k].object),delete N[k];delete U[M.id]}}function I(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:d,disableUnusedAttributes:w}}function vv(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,i,1)}function c(l,u,h,p){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],u[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,p,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*p[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _v(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Kt&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===$i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==An&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==hn&&!I)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:T,maxSamples:E}}function xv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Fn,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let m=h.length!==0||p||i!==0||s;return s=p,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,m){let g=h.clippingPlanes,v=h.clipIntersection,d=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!d)r?u(null):l();else{let w=r?0:i,S=w*4,x=f.clippingState||null;c.value=x,x=u(g,p,S,m);for(let T=0;T!==S;++T)x[T]=t[T];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,m,g){let v=h!==null?h.length:0,d=null;if(v!==0){if(d=c.value,g!==!0||d===null){let f=m+v*4,w=p.matrixWorldInverse;a.getNormalMatrix(w),(d===null||d.length<f)&&(d=new Float32Array(f));for(let S=0,x=m;S!==v;++S,x+=4)o.copy(h[S]).applyMatrix4(w,a),o.normal.toArray(d,x),d[x+3]=o.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function yv(n){let e=new WeakMap;function t(o,a){return a===Go?o.mapping=ms:a===Wo&&(o.mapping=gs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Go||a===Wo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new yo(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var dr=4,Fd=[.125,.215,.35,.446,.526,.582],Ms=20,hh=new Do,Nd=new et,uh=null,dh=0,fh=0,ph=!1,ys=(1+Math.sqrt(5))/2,ur=1/ys,Bd=[new V(-ys,ur,0),new V(ys,ur,0),new V(-ur,0,ys),new V(ur,0,ys),new V(0,ys,-ur),new V(0,ys,ur),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Mv=new V,pr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Mv}=r;uh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uh,dh,fh),this._renderer.xr.enabled=ph,e.scissorTest=!1,Al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ms||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:$i,format:Kt,colorSpace:ds,depthBuffer:!1},s=Od(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Od(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bv(r)),this._blurMaterial=Sv(r,e,t)}return s}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,hh)}_sceneToCubeUV(e,t,i,s,r){let c=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,m=h.toneMapping;h.getClearColor(Nd),h.toneMapping=wi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let v=new Ft({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),d=new Je(new bi,v),f=!1,w=e.background;w?w.isColor&&(v.color.copy(w),e.background=null,f=!0):(v.color.copy(Nd),f=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[S],r.y,r.z)):x===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[S]));let T=this._cubeSize;Al(s,x*T,S>2?T:0,T,T),h.setRenderTarget(s),f&&h.render(d,c),h.render(e,c)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=m,h.autoClear=p,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ms||e.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Al(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,hh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bd[(s-r-1)%Bd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Je(this._lodPlanes[s],l),p=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ms-1),v=r/g,d=isFinite(r)?1+Math.floor(u*v):Ms;d>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Ms}`);let f=[],w=0;for(let R=0;R<Ms;++R){let I=R/v,_=Math.exp(-I*I/2);f.push(_),R===0?w+=_:R<d&&(w+=2*_)}for(let R=0;R<f.length;R++)f[R]=f[R]/w;p.envMap.value=e.texture,p.samples.value=d,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-i;let x=this._sizeLods[s],T=3*x*(s>S-dr?s-S+dr:0),E=4*(this._cubeSize-x);Al(t,T,E,3*x,2*x),c.setRenderTarget(t),c.render(h,hh)}};function bv(n){let e=[],t=[],i=[],s=n,r=n-dr+1+Fd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-dr?c=Fd[o-n+dr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,p=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,v=3,d=2,f=1,w=new Float32Array(v*g*m),S=new Float32Array(d*g*m),x=new Float32Array(f*g*m);for(let E=0;E<m;E++){let R=E%3*2/3-1,I=E>2?0:-1,_=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];w.set(_,v*g*E),S.set(p,d*g*E);let M=[E,E,E,E,E,E];x.set(M,f*g*E)}let T=new Nt;T.setAttribute("position",new ft(w,v)),T.setAttribute("uv",new ft(S,d)),T.setAttribute("faceIndex",new ft(x,f)),e.push(T),s>dr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Od(n,e,t){let i=new En(n,e,t);return i.texture.mapping=ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Al(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Sv(n,e,t){let i=new Float32Array(Ms),s=new V(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function zd(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function kd(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Eh(){return`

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
	`}function Ev(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Go||c===Wo,u=c===ms||c===gs;if(l||u){let h=e.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new pr(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new pr(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Tv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Qs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function wv(n,e,t,i){let s={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(h){let p=h.attributes;for(let m in p)e.update(p[m],n.ARRAY_BUFFER)}function l(h){let p=[],m=h.index,g=h.attributes.position,v=0;if(m!==null){let w=m.array;v=m.version;for(let S=0,x=w.length;S<x;S+=3){let T=w[S+0],E=w[S+1],R=w[S+2];p.push(T,E,E,R,R,T)}}else if(g!==void 0){let w=g.array;v=g.version;for(let S=0,x=w.length/3-1;S<x;S+=3){let T=S+0,E=S+1,R=S+2;p.push(T,E,E,R,R,T)}}else return;let d=new(rh(p)?$r:Yr)(p,1);d.version=v;let f=r.get(h);f&&e.remove(f),r.set(h,d)}function u(h){let p=r.get(h);if(p){let m=h.index;m!==null&&p.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Av(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,m){n.drawElements(i,m,r,p*o),t.update(m,i,1)}function l(p,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,p*o,g),t.update(m,i,g))}function u(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,g);let d=0;for(let f=0;f<g;f++)d+=m[f];t.update(d,i,1)}function h(p,m,g,v){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<p.length;f++)l(p[f]/o,m[f],v[f]);else{d.multiDrawElementsInstancedWEBGL(i,m,0,r,p,0,v,0,g);let f=0;for(let w=0;w<g;w++)f+=m[w]*v[w];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Rv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Cv(n,e,t){let i=new WeakMap,s=new At;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==h){let _=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let x=a.attributes.position.count*S,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*T*4*h),R=new qr(E,x,T,h);R.type=hn,R.needsUpdate=!0;let I=S*4;for(let M=0;M<h;M++){let C=d[M],U=f[M],N=w[M],k=x*T*4*M;for(let P=0;P<C.count;P++){let B=P*I;m===!0&&(s.fromBufferAttribute(C,P),E[k+B+0]=s.x,E[k+B+1]=s.y,E[k+B+2]=s.z,E[k+B+3]=0),g===!0&&(s.fromBufferAttribute(U,P),E[k+B+4]=s.x,E[k+B+5]=s.y,E[k+B+6]=s.z,E[k+B+7]=0),v===!0&&(s.fromBufferAttribute(N,P),E[k+B+8]=s.x,E[k+B+9]=s.y,E[k+B+10]=s.z,E[k+B+11]=N.itemSize===4?s.w:1)}}p={count:h,texture:R,size:new ke(x,T)},i.set(a,p),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Iv(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var af=new en,Hd=new ta(1,1),of=new qr,lf=new _o,cf=new Kr,Vd=[],Gd=[],Wd=new Float32Array(16),qd=new Float32Array(9),Xd=new Float32Array(4);function mr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Il(n,e){let t=Gd[e];t===void 0&&(t=new Int32Array(e),Gd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Pv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Gt(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Gt(t,e)}}function Uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Gt(t,e)}}function Fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;Xd.set(i),n.uniformMatrix2fv(this.addr,!1,Xd),Gt(t,i)}}function Nv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;qd.set(i),n.uniformMatrix3fv(this.addr,!1,qd),Gt(t,i)}}function Bv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,i))return;Wd.set(i),n.uniformMatrix4fv(this.addr,!1,Wd),Gt(t,i)}}function Ov(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Gt(t,e)}}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Gt(t,e)}}function Hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Gt(t,e)}}function Vv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Gt(t,e)}}function Wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Gt(t,e)}}function qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Gt(t,e)}}function Xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hd.compareFunction=th,r=Hd):r=af,t.setTexture2D(e||r,s)}function Yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||lf,s)}function $v(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||cf,s)}function Zv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||of,s)}function Kv(n){switch(n){case 5126:return Pv;case 35664:return Lv;case 35665:return Dv;case 35666:return Uv;case 35674:return Fv;case 35675:return Nv;case 35676:return Bv;case 5124:case 35670:return Ov;case 35667:case 35671:return zv;case 35668:case 35672:return kv;case 35669:case 35673:return Hv;case 5125:return Vv;case 36294:return Gv;case 36295:return Wv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Zv}}function Jv(n,e){n.uniform1fv(this.addr,e)}function jv(n,e){let t=mr(e,this.size,2);n.uniform2fv(this.addr,t)}function Qv(n,e){let t=mr(e,this.size,3);n.uniform3fv(this.addr,t)}function e_(n,e){let t=mr(e,this.size,4);n.uniform4fv(this.addr,t)}function t_(n,e){let t=mr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function n_(n,e){let t=mr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function i_(n,e){let t=mr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function s_(n,e){n.uniform1iv(this.addr,e)}function r_(n,e){n.uniform2iv(this.addr,e)}function a_(n,e){n.uniform3iv(this.addr,e)}function o_(n,e){n.uniform4iv(this.addr,e)}function l_(n,e){n.uniform1uiv(this.addr,e)}function c_(n,e){n.uniform2uiv(this.addr,e)}function h_(n,e){n.uniform3uiv(this.addr,e)}function u_(n,e){n.uniform4uiv(this.addr,e)}function d_(n,e,t){let i=this.cache,s=e.length,r=Il(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||af,r[o])}function f_(n,e,t){let i=this.cache,s=e.length,r=Il(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||lf,r[o])}function p_(n,e,t){let i=this.cache,s=e.length,r=Il(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||cf,r[o])}function m_(n,e,t){let i=this.cache,s=e.length,r=Il(t,s);Vt(i,r)||(n.uniform1iv(this.addr,r),Gt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||of,r[o])}function g_(n){switch(n){case 5126:return Jv;case 35664:return jv;case 35665:return Qv;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Kv(t.type)}},vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g_(t.type)}},_h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},mh=/(\w+)(\])?(\[|\.)?/g;function Yd(n,e){n.seq.push(e),n.map[e.id]=e}function v_(n,e,t){let i=n.name,s=i.length;for(mh.lastIndex=0;;){let r=mh.exec(i),o=mh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Yd(t,l===void 0?new gh(a,n,e):new vh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new _h(a),Yd(t,h)),t=h}}}var fr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);v_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function $d(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var __=37297,x_=0;function y_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Zd=new qe;function M_(n){lt._getMatrix(Zd,lt.workingColorSpace,n);let e=`mat3( ${Zd.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Gr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+y_(n.getShaderSource(e),a)}else return r}function b_(n,e){let t=M_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function S_(n,e){let t;switch(e){case dd:t="Linear";break;case fd:t="Reinhard";break;case pd:t="Cineon";break;case md:t="ACESFilmic";break;case gd:t="AgX";break;case vd:t="Neutral";break;case Vo:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rl=new V;function E_(){lt.getLuminanceCoefficients(Rl);let n=Rl.x.toFixed(4),e=Rl.y.toFixed(4),t=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function w_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function A_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ma(n){return n!==""}function Jd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(n){return n.replace(R_,I_)}var C_=new Map;function I_(n,e){let t=Ge[e];if(t===void 0){let i=C_.get(e);if(i!==void 0)t=Ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return xh(t)}var P_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(n){return n.replace(P_,L_)}function L_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function D_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===qu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ii&&(e="SHADOWMAP_TYPE_VSM"),e}function U_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ms:case gs:e="ENVMAP_TYPE_CUBE";break;case ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function F_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===gs&&(e="ENVMAP_MODE_REFRACTION"),e}function N_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qc:e="ENVMAP_BLENDING_MULTIPLY";break;case hd:e="ENVMAP_BLENDING_MIX";break;case ud:e="ENVMAP_BLENDING_ADD";break}return e}function B_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function O_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=D_(t),l=U_(t),u=F_(t),h=N_(t),p=B_(t),m=T_(t),g=w_(r),v=s.createProgram(),d,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ma).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ma).join(`
`),f.length>0&&(f+=`
`)):(d=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),f=[ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?Ge.tonemapping_pars_fragment:"",t.toneMapping!==wi?S_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,b_("linearToOutputTexel",t.outputColorSpace),E_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),o=xh(o),o=Jd(o,t),o=jd(o,t),a=xh(a),a=Jd(a,t),a=jd(a,t),o=Qd(o),a=Qd(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",t.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=w+d+o,x=w+f+a,T=$d(s,s.VERTEX_SHADER,S),E=$d(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(T)||"",k=s.getShaderInfoLog(E)||"",P=U.trim(),B=N.trim(),W=k.trim(),D=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,E);else{let re=Kd(s,T,"vertex"),fe=Kd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+re+`
`+fe)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(B===""||W==="")&&(Y=!1);Y&&(C.diagnostics={runnable:D,programLog:P,vertexShader:{log:B,prefix:d},fragmentShader:{log:W,prefix:f}})}s.deleteShader(T),s.deleteShader(E),I=new fr(s,v),_=A_(s,v)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,__)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}var z_=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mh(e),t.set(e,i)),i}},Mh=class{constructor(e){this.id=z_++,this.code=e,this.usedTimes=0}};function k_(n,e,t,i,s,r,o){let a=new tr,c=new yh,l=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,M,C,U,N){let k=U.fog,P=N.geometry,B=_.isMeshStandardMaterial?U.environment:null,W=(_.isMeshStandardMaterial?t:e).get(_.envMap||B),D=W&&W.mapping===ca?W.image.height:null,Y=g[_.type];_.precision!==null&&(m=s.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));let re=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,fe=re!==void 0?re.length:0,De=0;P.morphAttributes.position!==void 0&&(De=1),P.morphAttributes.normal!==void 0&&(De=2),P.morphAttributes.color!==void 0&&(De=3);let Ze,ut,Qe,K;if(Y){let dt=ri[Y];Ze=dt.vertexShader,ut=dt.fragmentShader}else Ze=_.vertexShader,ut=_.fragmentShader,c.update(_),Qe=c.getVertexShaderID(_),K=c.getFragmentShaderID(_);let Q=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),ze=N.isInstancedMesh===!0,Ce=N.isBatchedMesh===!0,at=!!_.map,Jt=!!_.matcap,L=!!W,Rt=!!_.aoMap,We=!!_.lightMap,Ne=!!_.bumpMap,be=!!_.normalMap,Ct=!!_.displacementMap,Se=!!_.emissiveMap,Ke=!!_.metalnessMap,Xt=!!_.roughnessMap,Bt=_.anisotropy>0,A=_.clearcoat>0,y=_.dispersion>0,G=_.iridescence>0,Z=_.sheen>0,j=_.transmission>0,$=Bt&&!!_.anisotropyMap,Re=A&&!!_.clearcoatMap,oe=A&&!!_.clearcoatNormalMap,Te=A&&!!_.clearcoatRoughnessMap,we=G&&!!_.iridescenceMap,ie=G&&!!_.iridescenceThicknessMap,de=Z&&!!_.sheenColorMap,Fe=Z&&!!_.sheenRoughnessMap,Ae=!!_.specularMap,he=!!_.specularColorMap,Xe=!!_.specularIntensityMap,F=j&&!!_.transmissionMap,se=j&&!!_.thicknessMap,le=!!_.gradientMap,ve=!!_.alphaMap,te=_.alphaTest>0,J=!!_.alphaHash,Me=!!_.extensions,Ve=wi;_.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let Et={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:Ze,fragmentShader:ut,defines:_.defines,customVertexShaderID:Qe,customFragmentShaderID:K,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:Ce,batchingColor:Ce&&N._colorsTexture!==null,instancing:ze,instancingColor:ze&&N.instanceColor!==null,instancingMorph:ze&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ds,alphaToCoverage:!!_.alphaToCoverage,map:at,matcap:Jt,envMap:L,envMapMode:L&&W.mapping,envMapCubeUVHeight:D,aoMap:Rt,lightMap:We,bumpMap:Ne,normalMap:be,displacementMap:p&&Ct,emissiveMap:Se,normalMapObjectSpace:be&&_.normalMapType===Md,normalMapTangentSpace:be&&_.normalMapType===eh,metalnessMap:Ke,roughnessMap:Xt,anisotropy:Bt,anisotropyMap:$,clearcoat:A,clearcoatMap:Re,clearcoatNormalMap:oe,clearcoatRoughnessMap:Te,dispersion:y,iridescence:G,iridescenceMap:we,iridescenceThicknessMap:ie,sheen:Z,sheenColorMap:de,sheenRoughnessMap:Fe,specularMap:Ae,specularColorMap:he,specularIntensityMap:Xe,transmission:j,transmissionMap:F,thicknessMap:se,gradientMap:le,opaque:_.transparent===!1&&_.blending===hs&&_.alphaToCoverage===!1,alphaMap:ve,alphaTest:te,alphaHash:J,combine:_.combine,mapUv:at&&v(_.map.channel),aoMapUv:Rt&&v(_.aoMap.channel),lightMapUv:We&&v(_.lightMap.channel),bumpMapUv:Ne&&v(_.bumpMap.channel),normalMapUv:be&&v(_.normalMap.channel),displacementMapUv:Ct&&v(_.displacementMap.channel),emissiveMapUv:Se&&v(_.emissiveMap.channel),metalnessMapUv:Ke&&v(_.metalnessMap.channel),roughnessMapUv:Xt&&v(_.roughnessMap.channel),anisotropyMapUv:$&&v(_.anisotropyMap.channel),clearcoatMapUv:Re&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:de&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&v(_.sheenRoughnessMap.channel),specularMapUv:Ae&&v(_.specularMap.channel),specularColorMapUv:he&&v(_.specularColorMap.channel),specularIntensityMapUv:Xe&&v(_.specularIntensityMap.channel),transmissionMapUv:F&&v(_.transmissionMap.channel),thicknessMapUv:se&&v(_.thicknessMap.channel),alphaMapUv:ve&&v(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(be||Bt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(at||ve),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:N.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:De,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:at&&_.map.isVideoTexture===!0&&lt.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:Se&&_.emissiveMap.isVideoTexture===!0&&lt.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===tn,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Me&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&_.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function f(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)M.push(C),M.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(w(M,_),S(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function w(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function S(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){let M=g[_.type],C;if(M){let U=ri[M];C=Ld.clone(U.uniforms)}else C=_.uniforms;return C}function T(_,M){let C;for(let U=0,N=u.length;U<N;U++){let k=u[U];if(k.cacheKey===M){C=k,++C.usedTimes;break}}return C===void 0&&(C=new O_(n,M,_,r),u.push(C)),C}function E(_){if(--_.usedTimes===0){let M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),_.destroy()}}function R(_){c.remove(_)}function I(){c.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:u,dispose:I}}function H_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function V_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function tf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,p,m,g,v,d){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:m,groupOrder:g,renderOrder:h.renderOrder,z:v,group:d},n[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=m,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=v,f.group=d),e++,f}function a(h,p,m,g,v,d){let f=o(h,p,m,g,v,d);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):t.push(f)}function c(h,p,m,g,v,d){let f=o(h,p,m,g,v,d);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,p){t.length>1&&t.sort(h||V_),i.length>1&&i.sort(p||tf),s.length>1&&s.sort(p||tf)}function u(){for(let h=e,p=n.length;h<p;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function G_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new nf,n.set(i,[o])):s>=r.length?(o=new nf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function W_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new et};break;case"SpotLight":t={position:new V,direction:new V,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function q_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var X_=0;function Y_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $_(n){let e=new W_,t=q_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let s=new V,r=new It,o=new It;function a(l){let u=0,h=0,p=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let m=0,g=0,v=0,d=0,f=0,w=0,S=0,x=0,T=0,E=0,R=0;l.sort(Y_);for(let _=0,M=l.length;_<M;_++){let C=l[_],U=C.color,N=C.intensity,k=C.distance,P=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=U.r*N,h+=U.g*N,p+=U.b*N;else if(C.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(C.sh.coefficients[B],N);R++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,D=t.get(C);D.shadowIntensity=W.intensity,D.shadowBias=W.bias,D.shadowNormalBias=W.normalBias,D.shadowRadius=W.radius,D.shadowMapSize=W.mapSize,i.directionalShadow[m]=D,i.directionalShadowMap[m]=P,i.directionalShadowMatrix[m]=C.shadow.matrix,w++}i.directional[m]=B,m++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(U).multiplyScalar(N),B.distance=k,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[v]=B;let W=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,W.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[v]=W.matrix,C.castShadow){let D=t.get(C);D.shadowIntensity=W.intensity,D.shadowBias=W.bias,D.shadowNormalBias=W.normalBias,D.shadowRadius=W.radius,D.shadowMapSize=W.mapSize,i.spotShadow[v]=D,i.spotShadowMap[v]=P,x++}v++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(U).multiplyScalar(N),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[d]=B,d++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let W=C.shadow,D=t.get(C);D.shadowIntensity=W.intensity,D.shadowBias=W.bias,D.shadowNormalBias=W.normalBias,D.shadowRadius=W.radius,D.shadowMapSize=W.mapSize,D.shadowCameraNear=W.camera.near,D.shadowCameraFar=W.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=P,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=B,g++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(N),B.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[f]=B,f++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;let I=i.hash;(I.directionalLength!==m||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==d||I.hemiLength!==f||I.numDirectionalShadows!==w||I.numPointShadows!==S||I.numSpotShadows!==x||I.numSpotMaps!==T||I.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=d,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=x+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,I.directionalLength=m,I.pointLength=g,I.spotLength=v,I.rectAreaLength=d,I.hemiLength=f,I.numDirectionalShadows=w,I.numPointShadows=S,I.numSpotShadows=x,I.numSpotMaps=T,I.numLightProbes=R,i.version=X_++)}function c(l,u){let h=0,p=0,m=0,g=0,v=0,d=u.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let S=l[f];if(S.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),h++}else if(S.isSpotLight){let x=i.spot[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),m++}else if(S.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(d),o.identity(),r.copy(S.matrixWorld),r.premultiply(d),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(d),v++}}}return{setup:a,setupView:c,state:i}}function sf(n){let e=new $_(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Z_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new sf(n),e.set(s,[a])):r>=o.length?(a=new sf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`;function j_(n,e,t){let i=new fs,s=new ke,r=new ke,o=new At,a=new bo({depthPacking:yd}),c=new So,l={},u=t.maxTextureSize,h={[xi]:cn,[cn]:xi,[tn]:tn},p=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:K_,fragmentShader:J_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Je(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vc;let f=this.type;this.render=function(E,R,I){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;let _=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ti),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=f!==ii&&this.type===ii,k=f===ii&&this.type!==ii;for(let P=0,B=E.length;P<B;P++){let W=E[P],D=W.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let Y=D.getFrameExtents();if(s.multiply(Y),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,D.mapSize.y=r.y)),D.map===null||N===!0||k===!0){let fe=this.type!==ii?{minFilter:fn,magFilter:fn}:{};D.map!==null&&D.map.dispose(),D.map=new En(s.x,s.y,fe),D.map.texture.name=W.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let re=D.getViewportCount();for(let fe=0;fe<re;fe++){let De=D.getViewport(fe);o.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),U.viewport(o),D.updateMatrices(W,fe),i=D.getFrustum(),x(R,I,D.camera,W,this.type)}D.isPointLightShadow!==!0&&this.type===ii&&w(D,I),D.needsUpdate=!1}f=this.type,d.needsUpdate=!1,n.setRenderTarget(_,M,C)};function w(E,R){let I=e.update(v);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new En(s.x,s.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,I,p,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,I,m,v,null)}function S(E,R,I,_){let M=null,C=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=I.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let U=M.uuid,N=R.uuid,k=l[U];k===void 0&&(k={},l[U]=k);let P=k[N];P===void 0&&(P=M.clone(),k[N]=P,R.addEventListener("dispose",T)),M=P}if(M.visible=R.visible,M.wireframe=R.wireframe,_===ii?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=n.properties.get(M);U.light=I}return M}function x(E,R,I,_,M){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===ii)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let N=e.update(E),k=E.material;if(Array.isArray(k)){let P=N.groups;for(let B=0,W=P.length;B<W;B++){let D=P[B],Y=k[D.materialIndex];if(Y&&Y.visible){let re=S(E,Y,_,M);E.onBeforeShadow(n,E,R,I,N,re,D),n.renderBufferDirect(I,null,N,re,E,D),E.onAfterShadow(n,E,R,I,N,re,D)}}}else if(k.visible){let P=S(E,k,_,M);E.onBeforeShadow(n,E,R,I,N,P,null),n.renderBufferDirect(I,null,N,P,E,null),E.onAfterShadow(n,E,R,I,N,P,null)}}let U=E.children;for(let N=0,k=U.length;N<k;N++)x(U[N],R,I,_,M)}function T(E){E.target.removeEventListener("dispose",T);for(let I in l){let _=l[I],M=E.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var Q_={[Fo]:No,[Bo]:ko,[Oo]:Ho,[us]:zo,[No]:Fo,[ko]:Bo,[Ho]:Oo,[zo]:us};function ex(n,e){function t(){let F=!1,se=new At,le=null,ve=new At(0,0,0,0);return{setMask:function(te){le!==te&&!F&&(n.colorMask(te,te,te,te),le=te)},setLocked:function(te){F=te},setClear:function(te,J,Me,Ve,Et){Et===!0&&(te*=Ve,J*=Ve,Me*=Ve),se.set(te,J,Me,Ve),ve.equals(se)===!1&&(n.clearColor(te,J,Me,Ve),ve.copy(se))},reset:function(){F=!1,le=null,ve.set(-1,0,0,0)}}}function i(){let F=!1,se=!1,le=null,ve=null,te=null;return{setReversed:function(J){if(se!==J){let Me=e.get("EXT_clip_control");J?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),se=J;let Ve=te;te=null,this.setClear(Ve)}},getReversed:function(){return se},setTest:function(J){J?Q(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(J){le!==J&&!F&&(n.depthMask(J),le=J)},setFunc:function(J){if(se&&(J=Q_[J]),ve!==J){switch(J){case Fo:n.depthFunc(n.NEVER);break;case No:n.depthFunc(n.ALWAYS);break;case Bo:n.depthFunc(n.LESS);break;case us:n.depthFunc(n.LEQUAL);break;case Oo:n.depthFunc(n.EQUAL);break;case zo:n.depthFunc(n.GEQUAL);break;case ko:n.depthFunc(n.GREATER);break;case Ho:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=J}},setLocked:function(J){F=J},setClear:function(J){te!==J&&(se&&(J=1-J),n.clearDepth(J),te=J)},reset:function(){F=!1,le=null,ve=null,te=null,se=!1}}}function s(){let F=!1,se=null,le=null,ve=null,te=null,J=null,Me=null,Ve=null,Et=null;return{setTest:function(dt){F||(dt?Q(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(dt){se!==dt&&!F&&(n.stencilMask(dt),se=dt)},setFunc:function(dt,hi,ei){(le!==dt||ve!==hi||te!==ei)&&(n.stencilFunc(dt,hi,ei),le=dt,ve=hi,te=ei)},setOp:function(dt,hi,ei){(J!==dt||Me!==hi||Ve!==ei)&&(n.stencilOp(dt,hi,ei),J=dt,Me=hi,Ve=ei)},setLocked:function(dt){F=dt},setClear:function(dt){Et!==dt&&(n.clearStencil(dt),Et=dt)},reset:function(){F=!1,se=null,le=null,ve=null,te=null,J=null,Me=null,Ve=null,Et=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},p=new WeakMap,m=[],g=null,v=!1,d=null,f=null,w=null,S=null,x=null,T=null,E=null,R=new et(0,0,0),I=0,_=!1,M=null,C=null,U=null,N=null,k=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,W=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(D)[1]),B=W>=1):D.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),B=W>=2);let Y=null,re={},fe=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),Ze=new At().fromArray(fe),ut=new At().fromArray(De);function Qe(F,se,le,ve){let te=new Uint8Array(4),J=n.createTexture();n.bindTexture(F,J),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Me=0;Me<le;Me++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(se+Me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return J}let K={};K[n.TEXTURE_2D]=Qe(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=Qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=Qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=Qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(us),Ne(!1),be(Hc),Q(n.CULL_FACE),Rt(Ti);function Q(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function xe(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function ze(F,se){return h[F]!==se?(n.bindFramebuffer(F,se),h[F]=se,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=se),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Ce(F,se){let le=m,ve=!1;if(F){le=p.get(se),le===void 0&&(le=[],p.set(se,le));let te=F.textures;if(le.length!==te.length||le[0]!==n.COLOR_ATTACHMENT0){for(let J=0,Me=te.length;J<Me;J++)le[J]=n.COLOR_ATTACHMENT0+J;le.length=te.length,ve=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,ve=!0);ve&&n.drawBuffers(le)}function at(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let Jt={[Gi]:n.FUNC_ADD,[Yu]:n.FUNC_SUBTRACT,[$u]:n.FUNC_REVERSE_SUBTRACT};Jt[Zu]=n.MIN,Jt[Ku]=n.MAX;let L={[Ju]:n.ZERO,[ju]:n.ONE,[Qu]:n.SRC_COLOR,[ho]:n.SRC_ALPHA,[rd]:n.SRC_ALPHA_SATURATE,[id]:n.DST_COLOR,[td]:n.DST_ALPHA,[ed]:n.ONE_MINUS_SRC_COLOR,[uo]:n.ONE_MINUS_SRC_ALPHA,[sd]:n.ONE_MINUS_DST_COLOR,[nd]:n.ONE_MINUS_DST_ALPHA,[ad]:n.CONSTANT_COLOR,[od]:n.ONE_MINUS_CONSTANT_COLOR,[ld]:n.CONSTANT_ALPHA,[cd]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(F,se,le,ve,te,J,Me,Ve,Et,dt){if(F===Ti){v===!0&&(xe(n.BLEND),v=!1);return}if(v===!1&&(Q(n.BLEND),v=!0),F!==Xu){if(F!==d||dt!==_){if((f!==Gi||x!==Gi)&&(n.blendEquation(n.FUNC_ADD),f=Gi,x=Gi),dt)switch(F){case hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case la:n.blendFunc(n.ONE,n.ONE);break;case Gc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case la:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,S=null,T=null,E=null,R.set(0,0,0),I=0,d=F,_=dt}return}te=te||se,J=J||le,Me=Me||ve,(se!==f||te!==x)&&(n.blendEquationSeparate(Jt[se],Jt[te]),f=se,x=te),(le!==w||ve!==S||J!==T||Me!==E)&&(n.blendFuncSeparate(L[le],L[ve],L[J],L[Me]),w=le,S=ve,T=J,E=Me),(Ve.equals(R)===!1||Et!==I)&&(n.blendColor(Ve.r,Ve.g,Ve.b,Et),R.copy(Ve),I=Et),d=F,_=!1}function We(F,se){F.side===tn?xe(n.CULL_FACE):Q(n.CULL_FACE);let le=F.side===cn;se&&(le=!le),Ne(le),F.blending===hs&&F.transparent===!1?Rt(Ti):Rt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ve=F.stencilWrite;a.setTest(ve),ve&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Se(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(F){M!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),M=F)}function be(F){F!==Gu?(Q(n.CULL_FACE),F!==C&&(F===Hc?n.cullFace(n.BACK):F===Wu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),C=F}function Ct(F){F!==U&&(B&&n.lineWidth(F),U=F)}function Se(F,se,le){F?(Q(n.POLYGON_OFFSET_FILL),(N!==se||k!==le)&&(n.polygonOffset(se,le),N=se,k=le)):xe(n.POLYGON_OFFSET_FILL)}function Ke(F){F?Q(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function Xt(F){F===void 0&&(F=n.TEXTURE0+P-1),Y!==F&&(n.activeTexture(F),Y=F)}function Bt(F,se,le){le===void 0&&(Y===null?le=n.TEXTURE0+P-1:le=Y);let ve=re[le];ve===void 0&&(ve={type:void 0,texture:void 0},re[le]=ve),(ve.type!==F||ve.texture!==se)&&(Y!==le&&(n.activeTexture(le),Y=le),n.bindTexture(F,se||K[F]),ve.type=F,ve.texture=se)}function A(){let F=re[Y];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(F){Ze.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Ze.copy(F))}function Fe(F){ut.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ut.copy(F))}function Ae(F,se){let le=l.get(se);le===void 0&&(le=new WeakMap,l.set(se,le));let ve=le.get(F);ve===void 0&&(ve=n.getUniformBlockIndex(se,F.name),le.set(F,ve))}function he(F,se){let ve=l.get(se).get(F);c.get(se)!==ve&&(n.uniformBlockBinding(se,ve,F.__bindingPointIndex),c.set(se,ve))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Y=null,re={},h={},p=new WeakMap,m=[],g=null,v=!1,d=null,f=null,w=null,S=null,x=null,T=null,E=null,R=new et(0,0,0),I=0,_=!1,M=null,C=null,U=null,N=null,k=null,Ze.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:xe,bindFramebuffer:ze,drawBuffers:Ce,useProgram:at,setBlending:Rt,setMaterial:We,setFlipSided:Ne,setCullFace:be,setLineWidth:Ct,setPolygonOffset:Se,setScissorTest:Ke,activeTexture:Xt,bindTexture:Bt,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:G,texImage2D:we,texImage3D:ie,updateUBOMapping:Ae,uniformBlockBinding:he,texStorage2D:oe,texStorage3D:Te,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:$,compressedTexSubImage3D:Re,scissor:de,viewport:Fe,reset:Xe}}function tx(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,u=new WeakMap,h,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return m?new OffscreenCanvas(A,y):js("canvas")}function v(A,y,G){let Z=1,j=Bt(A);if((j.width>G||j.height>G)&&(Z=G/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let $=Math.floor(Z*j.width),Re=Math.floor(Z*j.height);h===void 0&&(h=g($,Re));let oe=y?g($,Re):h;return oe.width=$,oe.height=Re,oe.getContext("2d").drawImage(A,0,0,$,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+$+"x"+Re+")."),oe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function d(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,y,G,Z,j=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=y;if(y===n.RED&&(G===n.FLOAT&&($=n.R32F),G===n.HALF_FLOAT&&($=n.R16F),G===n.UNSIGNED_BYTE&&($=n.R8)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.R8UI),G===n.UNSIGNED_SHORT&&($=n.R16UI),G===n.UNSIGNED_INT&&($=n.R32UI),G===n.BYTE&&($=n.R8I),G===n.SHORT&&($=n.R16I),G===n.INT&&($=n.R32I)),y===n.RG&&(G===n.FLOAT&&($=n.RG32F),G===n.HALF_FLOAT&&($=n.RG16F),G===n.UNSIGNED_BYTE&&($=n.RG8)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RG8UI),G===n.UNSIGNED_SHORT&&($=n.RG16UI),G===n.UNSIGNED_INT&&($=n.RG32UI),G===n.BYTE&&($=n.RG8I),G===n.SHORT&&($=n.RG16I),G===n.INT&&($=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGB8UI),G===n.UNSIGNED_SHORT&&($=n.RGB16UI),G===n.UNSIGNED_INT&&($=n.RGB32UI),G===n.BYTE&&($=n.RGB8I),G===n.SHORT&&($=n.RGB16I),G===n.INT&&($=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&($=n.RGBA8UI),G===n.UNSIGNED_SHORT&&($=n.RGBA16UI),G===n.UNSIGNED_INT&&($=n.RGBA32UI),G===n.BYTE&&($=n.RGBA8I),G===n.SHORT&&($=n.RGBA16I),G===n.INT&&($=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),y===n.RGBA){let Re=j?Gr:lt.getTransfer(Z);G===n.FLOAT&&($=n.RGBA32F),G===n.HALF_FLOAT&&($=n.RGBA16F),G===n.UNSIGNED_BYTE&&($=Re===vt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(A,y){let G;return A?y===null||y===Yi||y===or?G=n.DEPTH24_STENCIL8:y===hn?G=n.DEPTH32F_STENCIL8:y===ar&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Yi||y===or?G=n.DEPTH_COMPONENT24:y===hn?G=n.DEPTH_COMPONENT32F:y===ar&&(G=n.DEPTH_COMPONENT16),G}function T(A,y){return d(A)===!0||A.isFramebufferTexture&&A.minFilter!==fn&&A.minFilter!==pn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function E(A){let y=A.target;y.removeEventListener("dispose",E),I(y),y.isVideoTexture&&u.delete(y)}function R(A){let y=A.target;y.removeEventListener("dispose",R),M(y)}function I(A){let y=i.get(A);if(y.__webglInit===void 0)return;let G=A.source,Z=p.get(G);if(Z){let j=Z[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&_(A),Object.keys(Z).length===0&&p.delete(G)}i.remove(A)}function _(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let G=A.source,Z=p.get(G);delete Z[y.__cacheKey],o.memory.textures--}function M(A){let y=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let j=0;j<y.__webglFramebuffer[Z].length;j++)n.deleteFramebuffer(y.__webglFramebuffer[Z][j]);else n.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)n.deleteFramebuffer(y.__webglFramebuffer[Z]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let G=A.textures;for(let Z=0,j=G.length;Z<j;Z++){let $=i.get(G[Z]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(G[Z])}i.remove(A)}let C=0;function U(){C=0}function N(){let A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function k(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function P(A,y){let G=i.get(A);if(A.isVideoTexture&&Ke(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,A,y);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function B(A,y){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){K(G,A,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function W(A,y){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){K(G,A,y);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function D(A,y){let G=i.get(A);if(A.version>0&&G.__version!==A.version){Q(G,A,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}let Y={[Zs]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[fo]:n.MIRRORED_REPEAT},re={[fn]:n.NEAREST,[_d]:n.NEAREST_MIPMAP_NEAREST,[ha]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[qo]:n.LINEAR_MIPMAP_NEAREST,[si]:n.LINEAR_MIPMAP_LINEAR},fe={[bd]:n.NEVER,[Rd]:n.ALWAYS,[Sd]:n.LESS,[th]:n.LEQUAL,[Ed]:n.EQUAL,[Ad]:n.GEQUAL,[Td]:n.GREATER,[wd]:n.NOTEQUAL};function De(A,y){if(y.type===hn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===pn||y.magFilter===qo||y.magFilter===ha||y.magFilter===si||y.minFilter===pn||y.minFilter===qo||y.minFilter===ha||y.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Y[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Y[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Y[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,re[y.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,re[y.minFilter]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,fe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===fn||y.minFilter!==ha&&y.minFilter!==si||y.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ze(A,y){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",E));let Z=y.source,j=p.get(Z);j===void 0&&(j={},p.set(Z,j));let $=k(y);if($!==A.__cacheKey){j[$]===void 0&&(j[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),j[$].usedTimes++;let Re=j[A.__cacheKey];Re!==void 0&&(j[A.__cacheKey].usedTimes--,Re.usedTimes===0&&_(y)),A.__cacheKey=$,A.__webglTexture=j[$].texture}return G}function ut(A,y,G){return Math.floor(Math.floor(A/G)/y)}function Qe(A,y,G,Z){let $=A.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,Z,y.data);else{$.sort((ie,de)=>ie.start-de.start);let Re=0;for(let ie=1;ie<$.length;ie++){let de=$[Re],Fe=$[ie],Ae=de.start+de.count,he=ut(Fe.start,y.width,4),Xe=ut(de.start,y.width,4);Fe.start<=Ae+1&&he===Xe&&ut(Fe.start+Fe.count-1,y.width,4)===he?de.count=Math.max(de.count,Fe.start+Fe.count-de.start):(++Re,$[Re]=Fe)}$.length=Re+1;let oe=n.getParameter(n.UNPACK_ROW_LENGTH),Te=n.getParameter(n.UNPACK_SKIP_PIXELS),we=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ie=0,de=$.length;ie<de;ie++){let Fe=$[ie],Ae=Math.floor(Fe.start/4),he=Math.ceil(Fe.count/4),Xe=Ae%y.width,F=Math.floor(Ae/y.width),se=he,le=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,Xe,F,se,le,G,Z,y.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,oe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function K(A,y,G){let Z=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Z=n.TEXTURE_3D);let j=Ze(A,y),$=y.source;t.bindTexture(Z,A.__webglTexture,n.TEXTURE0+G);let Re=i.get($);if($.version!==Re.__version||j===!0){t.activeTexture(n.TEXTURE0+G);let oe=lt.getPrimaries(lt.workingColorSpace),Te=y.colorSpace===Zn?null:lt.getPrimaries(y.colorSpace),we=y.colorSpace===Zn||oe===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ie=v(y.image,!1,s.maxTextureSize);ie=Xt(y,ie);let de=r.convert(y.format,y.colorSpace),Fe=r.convert(y.type),Ae=S(y.internalFormat,de,Fe,y.colorSpace,y.isVideoTexture);De(Z,y);let he,Xe=y.mipmaps,F=y.isVideoTexture!==!0,se=Re.__version===void 0||j===!0,le=$.dataReady,ve=T(y,ie);if(y.isDepthTexture)Ae=x(y.format===lr,y.type),se&&(F?t.texStorage2D(n.TEXTURE_2D,1,Ae,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Ae,ie.width,ie.height,0,de,Fe,null));else if(y.isDataTexture)if(Xe.length>0){F&&se&&t.texStorage2D(n.TEXTURE_2D,ve,Ae,Xe[0].width,Xe[0].height);for(let te=0,J=Xe.length;te<J;te++)he=Xe[te],F?le&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,he.width,he.height,de,Fe,he.data):t.texImage2D(n.TEXTURE_2D,te,Ae,he.width,he.height,0,de,Fe,he.data);y.generateMipmaps=!1}else F?(se&&t.texStorage2D(n.TEXTURE_2D,ve,Ae,ie.width,ie.height),le&&Qe(y,ie,de,Fe)):t.texImage2D(n.TEXTURE_2D,0,Ae,ie.width,ie.height,0,de,Fe,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){F&&se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ae,Xe[0].width,Xe[0].height,ie.depth);for(let te=0,J=Xe.length;te<J;te++)if(he=Xe[te],y.format!==Kt)if(de!==null)if(F){if(le)if(y.layerUpdates.size>0){let Me=ch(he.width,he.height,y.format,y.type);for(let Ve of y.layerUpdates){let Et=he.data.subarray(Ve*Me/he.data.BYTES_PER_ELEMENT,(Ve+1)*Me/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,Ve,he.width,he.height,1,de,Et)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,he.width,he.height,ie.depth,de,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Ae,he.width,he.height,ie.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,he.width,he.height,ie.depth,de,Fe,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Ae,he.width,he.height,ie.depth,0,de,Fe,he.data)}else{F&&se&&t.texStorage2D(n.TEXTURE_2D,ve,Ae,Xe[0].width,Xe[0].height);for(let te=0,J=Xe.length;te<J;te++)he=Xe[te],y.format!==Kt?de!==null?F?le&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,he.width,he.height,de,he.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Ae,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?le&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,he.width,he.height,de,Fe,he.data):t.texImage2D(n.TEXTURE_2D,te,Ae,he.width,he.height,0,de,Fe,he.data)}else if(y.isDataArrayTexture)if(F){if(se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Ae,ie.width,ie.height,ie.depth),le)if(y.layerUpdates.size>0){let te=ch(ie.width,ie.height,y.format,y.type);for(let J of y.layerUpdates){let Me=ie.data.subarray(J*te/ie.data.BYTES_PER_ELEMENT,(J+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,ie.width,ie.height,1,de,Fe,Me)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,de,Fe,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,ie.width,ie.height,ie.depth,0,de,Fe,ie.data);else if(y.isData3DTexture)F?(se&&t.texStorage3D(n.TEXTURE_3D,ve,Ae,ie.width,ie.height,ie.depth),le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,de,Fe,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,ie.width,ie.height,ie.depth,0,de,Fe,ie.data);else if(y.isFramebufferTexture){if(se)if(F)t.texStorage2D(n.TEXTURE_2D,ve,Ae,ie.width,ie.height);else{let te=ie.width,J=ie.height;for(let Me=0;Me<ve;Me++)t.texImage2D(n.TEXTURE_2D,Me,Ae,te,J,0,de,Fe,null),te>>=1,J>>=1}}else if(Xe.length>0){if(F&&se){let te=Bt(Xe[0]);t.texStorage2D(n.TEXTURE_2D,ve,Ae,te.width,te.height)}for(let te=0,J=Xe.length;te<J;te++)he=Xe[te],F?le&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,de,Fe,he):t.texImage2D(n.TEXTURE_2D,te,Ae,de,Fe,he);y.generateMipmaps=!1}else if(F){if(se){let te=Bt(ie);t.texStorage2D(n.TEXTURE_2D,ve,Ae,te.width,te.height)}le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Fe,ie)}else t.texImage2D(n.TEXTURE_2D,0,Ae,de,Fe,ie);d(y)&&f(Z),Re.__version=$.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Q(A,y,G){if(y.image.length!==6)return;let Z=Ze(A,y),j=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+G);let $=i.get(j);if(j.version!==$.__version||Z===!0){t.activeTexture(n.TEXTURE0+G);let Re=lt.getPrimaries(lt.workingColorSpace),oe=y.colorSpace===Zn?null:lt.getPrimaries(y.colorSpace),Te=y.colorSpace===Zn||Re===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let we=y.isCompressedTexture||y.image[0].isCompressedTexture,ie=y.image[0]&&y.image[0].isDataTexture,de=[];for(let J=0;J<6;J++)!we&&!ie?de[J]=v(y.image[J],!0,s.maxCubemapSize):de[J]=ie?y.image[J].image:y.image[J],de[J]=Xt(y,de[J]);let Fe=de[0],Ae=r.convert(y.format,y.colorSpace),he=r.convert(y.type),Xe=S(y.internalFormat,Ae,he,y.colorSpace),F=y.isVideoTexture!==!0,se=$.__version===void 0||Z===!0,le=j.dataReady,ve=T(y,Fe);De(n.TEXTURE_CUBE_MAP,y);let te;if(we){F&&se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Xe,Fe.width,Fe.height);for(let J=0;J<6;J++){te=de[J].mipmaps;for(let Me=0;Me<te.length;Me++){let Ve=te[Me];y.format!==Kt?Ae!==null?F?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me,0,0,Ve.width,Ve.height,Ae,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me,Xe,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me,0,0,Ve.width,Ve.height,Ae,he,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me,Xe,Ve.width,Ve.height,0,Ae,he,Ve.data)}}}else{if(te=y.mipmaps,F&&se){te.length>0&&ve++;let J=Bt(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,Xe,J.width,J.height)}for(let J=0;J<6;J++)if(ie){F?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,de[J].width,de[J].height,Ae,he,de[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xe,de[J].width,de[J].height,0,Ae,he,de[J].data);for(let Me=0;Me<te.length;Me++){let Et=te[Me].image[J].image;F?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me+1,0,0,Et.width,Et.height,Ae,he,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me+1,Xe,Et.width,Et.height,0,Ae,he,Et.data)}}else{F?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ae,he,de[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xe,Ae,he,de[J]);for(let Me=0;Me<te.length;Me++){let Ve=te[Me];F?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me+1,0,0,Ae,he,Ve.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Me+1,Xe,Ae,he,Ve.image[J])}}}d(y)&&f(n.TEXTURE_CUBE_MAP),$.__version=j.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function xe(A,y,G,Z,j,$){let Re=r.convert(G.format,G.colorSpace),oe=r.convert(G.type),Te=S(G.internalFormat,Re,oe,G.colorSpace),we=i.get(y),ie=i.get(G);if(ie.__renderTarget=y,!we.__hasExternalTextures){let de=Math.max(1,y.width>>$),Fe=Math.max(1,y.height>>$);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,$,Te,de,Fe,y.depth,0,Re,oe,null):t.texImage2D(j,$,Te,de,Fe,0,Re,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Se(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,j,ie.__webglTexture,0,Ct(y)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,j,ie.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(A,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let Z=y.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,$=x(y.stencilBuffer,j),Re=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=Ct(y);Se(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,$,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,$,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,$,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,A)}else{let Z=y.textures;for(let j=0;j<Z.length;j++){let $=Z[j],Re=r.convert($.format,$.colorSpace),oe=r.convert($.type),Te=S($.internalFormat,Re,oe,$.colorSpace),we=Ct(y);G&&Se(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,Te,y.width,y.height):Se(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,Te,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Te,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(y.depthTexture);Z.__renderTarget=y,(!Z.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),P(y.depthTexture,0);let j=Z.__webglTexture,$=Ct(y);if(y.depthTexture.format===Ks)Se(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(y.depthTexture.format===lr)Se(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function at(A){let y=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let Z=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Z){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=Z}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Z=A.texture.mipmaps;Z&&Z.length>0?Ce(y.__webglFramebuffer[0],A):Ce(y.__webglFramebuffer,A)}else if(G){y.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Z]),y.__webglDepthbuffer[Z]===void 0)y.__webglDepthbuffer[Z]=n.createRenderbuffer(),ze(y.__webglDepthbuffer[Z],A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,$)}}else{let Z=A.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),ze(y.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(A,y,G){let Z=i.get(A);y!==void 0&&xe(Z.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&at(A)}function L(A){let y=A.texture,G=i.get(A),Z=i.get(y);A.addEventListener("dispose",R);let j=A.textures,$=A.isWebGLCubeRenderTarget===!0,Re=j.length>1;if(Re||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=y.version,o.memory.textures++),$){G.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[oe]=[];for(let Te=0;Te<y.mipmaps.length;Te++)G.__webglFramebuffer[oe][Te]=n.createFramebuffer()}else G.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let oe=0;oe<y.mipmaps.length;oe++)G.__webglFramebuffer[oe]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Re)for(let oe=0,Te=j.length;oe<Te;oe++){let we=i.get(j[oe]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&Se(A)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let oe=0;oe<j.length;oe++){let Te=j[oe];G.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[oe]);let we=r.convert(Te.format,Te.colorSpace),ie=r.convert(Te.type),de=S(Te.internalFormat,we,ie,Te.colorSpace,A.isXRRenderTarget===!0),Fe=Ct(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,de,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,G.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ze(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),De(n.TEXTURE_CUBE_MAP,y);for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)xe(G.__webglFramebuffer[oe][Te],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te);else xe(G.__webglFramebuffer[oe],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);d(y)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let oe=0,Te=j.length;oe<Te;oe++){let we=j[oe],ie=i.get(we),de=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ie.__webglTexture),De(de,we),xe(G.__webglFramebuffer,A,we,n.COLOR_ATTACHMENT0+oe,de,0),d(we)&&f(de)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(oe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,Z.__webglTexture),De(oe,y),y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)xe(G.__webglFramebuffer[Te],A,y,n.COLOR_ATTACHMENT0,oe,Te);else xe(G.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,oe,0);d(y)&&f(oe),t.unbindTexture()}A.depthBuffer&&at(A)}function Rt(A){let y=A.textures;for(let G=0,Z=y.length;G<Z;G++){let j=y[G];if(d(j)){let $=w(A),Re=i.get(j).__webglTexture;t.bindTexture($,Re),f($),t.unbindTexture()}}}let We=[],Ne=[];function be(A){if(A.samples>0){if(Se(A)===!1){let y=A.textures,G=A.width,Z=A.height,j=n.COLOR_BUFFER_BIT,$=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(A),oe=y.length>1;if(oe)for(let we=0;we<y.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Te=A.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let we=0;we<y.length;we++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);let ie=i.get(y[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,G,Z,0,0,G,Z,j,n.NEAREST),c===!0&&(We.length=0,Ne.length=0,We.push(n.COLOR_ATTACHMENT0+we),A.depthBuffer&&A.resolveDepthBuffer===!1&&(We.push($),Ne.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ne)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let we=0;we<y.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);let ie=i.get(y[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ct(A){return Math.min(s.maxSamples,A.samples)}function Se(A){let y=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ke(A){let y=o.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function Xt(A,y){let G=A.colorSpace,Z=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==ds&&G!==Zn&&(lt.getTransfer(G)===vt?(Z!==Kt||j!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=P,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=D,this.rebindTextures=Jt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Se}function nx(n,e){function t(i,s=Zn){let r,o=lt.getTransfer(s);if(i===An)return n.UNSIGNED_BYTE;if(i===Yo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$o)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yc)return n.BYTE;if(i===$c)return n.SHORT;if(i===ar)return n.UNSIGNED_SHORT;if(i===Xo)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===hn)return n.FLOAT;if(i===$i)return n.HALF_FLOAT;if(i===Jc)return n.ALPHA;if(i===jc)return n.RGB;if(i===Kt)return n.RGBA;if(i===Ks)return n.DEPTH_COMPONENT;if(i===lr)return n.DEPTH_STENCIL;if(i===cr)return n.RED;if(i===Zo)return n.RED_INTEGER;if(i===Qc)return n.RG;if(i===Ko)return n.RG_INTEGER;if(i===Jo)return n.RGBA_INTEGER;if(i===ua||i===da||i===fa||i===pa)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jo||i===Qo||i===el||i===tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nl||i===il||i===sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nl||i===il)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===vl||i===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===al)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ol)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ll)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ul)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ml)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xl||i===yl||i===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===xl)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bl||i===Sl||i===El||i===Tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ln({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new mn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends yi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,p=null,m=null,g=null,v=typeof XRWebGLBinding<"u",d=new bh,f={},w=t.getContextAttributes(),S=null,x=null,T=[],E=[],R=new ke,I=null,_=new Zt;_.viewport=new At;let M=new Zt;M.viewport=new At;let C=[_,M],U=new Uo,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=T[K];return Q===void 0&&(Q=new nr,T[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=T[K];return Q===void 0&&(Q=new nr,T[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=T[K];return Q===void 0&&(Q=new nr,T[K]=Q),Q.getHandSpace()};function P(K){let Q=E.indexOf(K.inputSource);if(Q===-1)return;let xe=T[Q];xe!==void 0&&(xe.update(K.inputSource,K.frame,l||o),xe.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let K=0;K<T.length;K++){let Q=E[K];Q!==null&&(E[K]=null,T[K].disconnect(Q))}N=null,k=null,d.reset();for(let K in f)delete f[K];e.setRenderTarget(S),m=null,p=null,h=null,s=null,x=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),w.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ze=null,Ce=null;w.depth&&(Ce=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=w.stencil?lr:Ks,ze=w.stencil?or:Yi);let at={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(at),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new En(p.textureWidth,p.textureHeight,{format:Kt,type:An,depthTexture:new ta(p.textureWidth,p.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let xe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new En(m.framebufferWidth,m.framebufferHeight,{format:Kt,type:An,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function W(K){for(let Q=0;Q<K.removed.length;Q++){let xe=K.removed[Q],ze=E.indexOf(xe);ze>=0&&(E[ze]=null,T[ze].disconnect(xe))}for(let Q=0;Q<K.added.length;Q++){let xe=K.added[Q],ze=E.indexOf(xe);if(ze===-1){for(let at=0;at<T.length;at++)if(at>=E.length){E.push(xe),ze=at;break}else if(E[at]===null){E[at]=xe,ze=at;break}if(ze===-1)break}let Ce=T[ze];Ce&&Ce.connect(xe)}}let D=new V,Y=new V;function re(K,Q,xe){D.setFromMatrixPosition(Q.matrixWorld),Y.setFromMatrixPosition(xe.matrixWorld);let ze=D.distanceTo(Y),Ce=Q.projectionMatrix.elements,at=xe.projectionMatrix.elements,Jt=Ce[14]/(Ce[10]-1),L=Ce[14]/(Ce[10]+1),Rt=(Ce[9]+1)/Ce[5],We=(Ce[9]-1)/Ce[5],Ne=(Ce[8]-1)/Ce[0],be=(at[8]+1)/at[0],Ct=Jt*Ne,Se=Jt*be,Ke=ze/(-Ne+be),Xt=Ke*-Ne;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Xt),K.translateZ(Ke),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ce[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Bt=Jt+Ke,A=L+Ke,y=Ct-Xt,G=Se+(ze-Xt),Z=Rt*L/A*Bt,j=We*L/A*Bt;K.projectionMatrix.makePerspective(y,G,Z,j,Bt,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function fe(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Q=K.near,xe=K.far;d.texture!==null&&(d.depthNear>0&&(Q=d.depthNear),d.depthFar>0&&(xe=d.depthFar)),U.near=M.near=_.near=Q,U.far=M.far=_.far=xe,(N!==U.near||k!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,k=U.far),U.layers.mask=K.layers.mask|6,_.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;let ze=K.parent,Ce=U.cameras;fe(U,ze);for(let at=0;at<Ce.length;at++)fe(Ce[at],ze);Ce.length===2?re(U,_,M):U.projectionMatrix.copy(_.projectionMatrix),De(K,U,ze)};function De(K,Q,xe){xe===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(xe.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Js*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(K){return f[K]};let Ze=null;function ut(K,Q){if(u=Q.getViewerPose(l||o),g=Q,u!==null){let xe=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let ze=!1;xe.length!==U.cameras.length&&(U.cameras.length=0,ze=!0);for(let L=0;L<xe.length;L++){let Rt=xe[L],We=null;if(m!==null)We=m.getViewport(Rt);else{let be=h.getViewSubImage(p,Rt);We=be.viewport,L===0&&(e.setRenderTargetTextures(x,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(x))}let Ne=C[L];Ne===void 0&&(Ne=new Zt,Ne.layers.enable(L),Ne.viewport=new At,C[L]=Ne),Ne.matrix.fromArray(Rt.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Rt.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(We.x,We.y,We.width,We.height),L===0&&(U.matrix.copy(Ne.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ze===!0&&U.cameras.push(Ne)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let L=h.getDepthInformation(xe[0]);L&&L.isValid&&L.texture&&d.init(L,s.renderState)}if(Ce&&Ce.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let L=0;L<xe.length;L++){let Rt=xe[L].camera;if(Rt){let We=f[Rt];We||(We=new na,f[Rt]=We);let Ne=h.getCameraImage(Rt);We.sourceTexture=Ne}}}}for(let xe=0;xe<T.length;xe++){let ze=E[xe],Ce=T[xe];ze!==null&&Ce!==void 0&&Ce.update(ze,Q,l||o)}Ze&&Ze(K,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Qe=new rf;Qe.setAnimationLoop(ut),this.setAnimationLoop=function(K){Ze=K},this.dispose=function(){}}},xs=new Yn,rx=new It;function ax(n,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,ah(n)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,w,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(d,f):f.isMeshToonMaterial?(r(d,f),h(d,f)):f.isMeshPhongMaterial?(r(d,f),u(d,f)):f.isMeshStandardMaterial?(r(d,f),p(d,f),f.isMeshPhysicalMaterial&&m(d,f,x)):f.isMeshMatcapMaterial?(r(d,f),g(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),v(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&a(d,f)):f.isPointsMaterial?c(d,f,w,S):f.isSpriteMaterial?l(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===cn&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===cn&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let w=e.get(f),S=w.envMap,x=w.envMapRotation;S&&(d.envMap.value=S,xs.copy(x),xs.x*=-1,xs.y*=-1,xs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),d.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(xs)),d.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function a(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function c(d,f,w,S){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*w,d.scale.value=S*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function l(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function u(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function h(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function p(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function m(d,f,w){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=w.texture,d.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,f){f.matcap&&(d.matcap.value=f.matcap)}function v(d,f){let w=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(w.matrixWorld),d.nearDistance.value=w.shadow.camera.near,d.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ox(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){let x=S.program;i.uniformBlockBinding(w,x)}function l(w,S){let x=s[w.id];x===void 0&&(g(w),x=u(w),s[w.id]=x,w.addEventListener("dispose",d));let T=S.program;i.updateUBOMapping(w,T);let E=e.render.frame;r[w.id]!==E&&(p(w),r[w.id]=E)}function u(w){let S=h();w.__bindingPointIndex=S;let x=n.createBuffer(),T=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,x),x}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let S=s[w.id],x=w.uniforms,T=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let E=0,R=x.length;E<R;E++){let I=Array.isArray(x[E])?x[E]:[x[E]];for(let _=0,M=I.length;_<M;_++){let C=I[_];if(m(C,E,_,T)===!0){let U=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],k=0;for(let P=0;P<N.length;P++){let B=N[P],W=v(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,U+k,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,k),k+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,S,x,T){let E=w.value,R=S+"_"+x;if(T[R]===void 0)return typeof E=="number"||typeof E=="boolean"?T[R]=E:T[R]=E.clone(),!0;{let I=T[R];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return T[R]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(w){let S=w.uniforms,x=0,T=16;for(let R=0,I=S.length;R<I;R++){let _=Array.isArray(S[R])?S[R]:[S[R]];for(let M=0,C=_.length;M<C;M++){let U=_[M],N=Array.isArray(U.value)?U.value:[U.value];for(let k=0,P=N.length;k<P;k++){let B=N[k],W=v(B),D=x%T,Y=D%W.boundary,re=D+Y;x+=Y,re!==0&&T-re<W.storage&&(x+=T-re),U.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=W.storage}}}let E=x%T;return E>0&&(x+=T-E),w.__size=x,w.__cache={},this}function v(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function d(w){let S=w.target;S.removeEventListener("dispose",d);let x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Cl=class{constructor(e={}){let{canvas:t=Cd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),v=new Int32Array(4),d=null,f=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=zt;let E=0,R=0,I=null,_=-1,M=null,C=new At,U=new At,N=null,k=new et(0),P=0,B=t.width,W=t.height,D=1,Y=null,re=null,fe=new At(0,0,B,W),De=new At(0,0,B,W),Ze=!1,ut=new fs,Qe=!1,K=!1,Q=new It,xe=new V,ze=new At,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function Jt(){return I===null?D:1}let L=i;function Rt(b,O){return t.getContext(b,O)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",te,!1),L===null){let O="webgl2";if(L=Rt(O,b),L===null)throw Rt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let We,Ne,be,Ct,Se,Ke,Xt,Bt,A,y,G,Z,j,$,Re,oe,Te,we,ie,de,Fe,Ae,he,Xe;function F(){We=new Tv(L),We.init(),Ae=new nx(L,We),Ne=new _v(L,We,e,Ae),be=new ex(L,We),Ne.reversedDepthBuffer&&p&&be.buffers.depth.setReversed(!0),Ct=new Rv(L),Se=new H_,Ke=new tx(L,We,be,Se,Ne,Ae,Ct),Xt=new yv(x),Bt=new Ev(x),A=new Um(L),he=new gv(L,A),y=new wv(L,A,Ct,he),G=new Iv(L,y,A,Ct),ie=new Cv(L,Ne,Ke),oe=new xv(Se),Z=new k_(x,Xt,Bt,We,Ne,he,oe),j=new ax(x,Se),$=new G_,Re=new Z_(We),we=new mv(x,Xt,Bt,be,G,m,c),Te=new j_(x,G,Ne),Xe=new ox(L,Ct,Ne,be),de=new vv(L,We,Ct),Fe=new Av(L,We,Ct),Ct.programs=Z.programs,x.capabilities=Ne,x.extensions=We,x.properties=Se,x.renderLists=$,x.shadowMap=Te,x.state=be,x.info=Ct}F();let se=new Sh(x,L);this.xr=se,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let b=We.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=We.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(b){b!==void 0&&(D=b,this.setSize(B,W,!1))},this.getSize=function(b){return b.set(B,W)},this.setSize=function(b,O,q=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=b,W=O,t.width=Math.floor(b*D),t.height=Math.floor(O*D),q===!0&&(t.style.width=b+"px",t.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(B*D,W*D).floor()},this.setDrawingBufferSize=function(b,O,q){B=b,W=O,D=q,t.width=Math.floor(b*q),t.height=Math.floor(O*q),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(fe)},this.setViewport=function(b,O,q,X){b.isVector4?fe.set(b.x,b.y,b.z,b.w):fe.set(b,O,q,X),be.viewport(C.copy(fe).multiplyScalar(D).round())},this.getScissor=function(b){return b.copy(De)},this.setScissor=function(b,O,q,X){b.isVector4?De.set(b.x,b.y,b.z,b.w):De.set(b,O,q,X),be.scissor(U.copy(De).multiplyScalar(D).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(b){be.setScissorTest(Ze=b)},this.setOpaqueSort=function(b){Y=b},this.setTransparentSort=function(b){re=b},this.getClearColor=function(b){return b.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,q=!0){let X=0;if(b){let z=!1;if(I!==null){let ne=I.texture.format;z=ne===Jo||ne===Ko||ne===Zo}if(z){let ne=I.texture.type,ue=ne===An||ne===Yi||ne===ar||ne===or||ne===Yo||ne===$o,ye=we.getClearColor(),me=we.getClearAlpha(),Ue=ye.r,Be=ye.g,Pe=ye.b;ue?(g[0]=Ue,g[1]=Be,g[2]=Pe,g[3]=me,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Ue,v[1]=Be,v[2]=Pe,v[3]=me,L.clearBufferiv(L.COLOR,0,v))}else X|=L.COLOR_BUFFER_BIT}O&&(X|=L.DEPTH_BUFFER_BIT),q&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",te,!1),we.dispose(),$.dispose(),Re.dispose(),Se.dispose(),Xt.dispose(),Bt.dispose(),G.dispose(),he.dispose(),Xe.dispose(),Z.dispose(),se.dispose(),se.removeEventListener("sessionstart",ei),se.removeEventListener("sessionend",mu),is.stop()};function le(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=Ct.autoReset,O=Te.enabled,q=Te.autoUpdate,X=Te.needsUpdate,z=Te.type;F(),Ct.autoReset=b,Te.enabled=O,Te.autoUpdate=q,Te.needsUpdate=X,Te.type=z}function te(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function J(b){let O=b.target;O.removeEventListener("dispose",J),Me(O)}function Me(b){Ve(b),Se.remove(b)}function Ve(b){let O=Se.get(b).programs;O!==void 0&&(O.forEach(function(q){Z.releaseProgram(q)}),b.isShaderMaterial&&Z.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,q,X,z,ne){O===null&&(O=Ce);let ue=z.isMesh&&z.matrixWorld.determinant()<0,ye=Up(b,O,q,X,z);be.setMaterial(X,ue);let me=q.index,Ue=1;if(X.wireframe===!0){if(me=y.getWireframeAttribute(q),me===void 0)return;Ue=2}let Be=q.drawRange,Pe=q.attributes.position,tt=Be.start*Ue,yt=(Be.start+Be.count)*Ue;ne!==null&&(tt=Math.max(tt,ne.start*Ue),yt=Math.min(yt,(ne.start+ne.count)*Ue)),me!==null?(tt=Math.max(tt,0),yt=Math.min(yt,me.count)):Pe!=null&&(tt=Math.max(tt,0),yt=Math.min(yt,Pe.count));let Dt=yt-tt;if(Dt<0||Dt===1/0)return;he.setup(z,X,ye,q,me);let Tt,St=de;if(me!==null&&(Tt=A.get(me),St=Fe,St.setIndex(Tt)),z.isMesh)X.wireframe===!0?(be.setLineWidth(X.wireframeLinewidth*Jt()),St.setMode(L.LINES)):St.setMode(L.TRIANGLES);else if(z.isLine){let Le=X.linewidth;Le===void 0&&(Le=1),be.setLineWidth(Le*Jt()),z.isLineSegments?St.setMode(L.LINES):z.isLineLoop?St.setMode(L.LINE_LOOP):St.setMode(L.LINE_STRIP)}else z.isPoints?St.setMode(L.POINTS):z.isSprite&&St.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))St.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Le=z._multiDrawStarts,Pt=z._multiDrawCounts,ct=z._multiDrawCount,yn=me?A.get(me).bytesPerElement:1,Is=Se.get(X).currentProgram.getUniforms();for(let Mn=0;Mn<ct;Mn++)Is.setValue(L,"_gl_DrawID",Mn),St.render(Le[Mn]/yn,Pt[Mn])}else if(z.isInstancedMesh)St.renderInstances(tt,Dt,z.count);else if(q.isInstancedBufferGeometry){let Le=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pt=Math.min(q.instanceCount,Le);St.renderInstances(tt,Dt,Pt)}else St.render(tt,Dt)};function Et(b,O,q){b.transparent===!0&&b.side===tn&&b.forceSinglePass===!1?(b.side=cn,b.needsUpdate=!0,ka(b,O,q),b.side=xi,b.needsUpdate=!0,ka(b,O,q),b.side=tn):ka(b,O,q)}this.compile=function(b,O,q=null){q===null&&(q=b),f=Re.get(q),f.init(O),S.push(f),q.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),b!==q&&b.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();let X=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ne=z.material;if(ne)if(Array.isArray(ne))for(let ue=0;ue<ne.length;ue++){let ye=ne[ue];Et(ye,q,z),X.add(ye)}else Et(ne,q,z),X.add(ne)}),f=S.pop(),X},this.compileAsync=function(b,O,q=null){let X=this.compile(b,O,q);return new Promise(z=>{function ne(){if(X.forEach(function(ue){Se.get(ue).currentProgram.isReady()&&X.delete(ue)}),X.size===0){z(b);return}setTimeout(ne,10)}We.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let dt=null;function hi(b){dt&&dt(b)}function ei(){is.stop()}function mu(){is.start()}let is=new rf;is.setAnimationLoop(hi),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(b){dt=b,se.setAnimationLoop(b),b===null?is.stop():is.start()},se.addEventListener("sessionstart",ei),se.addEventListener("sessionend",mu),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,O,I),f=Re.get(b,S.length),f.init(O),S.push(f),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ut.setFromProjectionMatrix(Q,qn,O.reversedDepth),K=this.localClippingEnabled,Qe=oe.init(this.clippingPlanes,K),d=$.get(b,w.length),d.init(),w.push(d),se.enabled===!0&&se.isPresenting===!0){let ne=x.xr.getDepthSensingMesh();ne!==null&&uc(ne,O,-1/0,x.sortObjects)}uc(b,O,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort(Y,re),at=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,at&&we.addToRenderList(d,b),this.info.render.frame++,Qe===!0&&oe.beginShadows();let q=f.state.shadowsArray;Te.render(q,b,O),Qe===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=d.opaque,z=d.transmissive;if(f.setupLights(),O.isArrayCamera){let ne=O.cameras;if(z.length>0)for(let ue=0,ye=ne.length;ue<ye;ue++){let me=ne[ue];vu(X,z,b,me)}at&&we.render(b);for(let ue=0,ye=ne.length;ue<ye;ue++){let me=ne[ue];gu(d,b,me,me.viewport)}}else z.length>0&&vu(X,z,b,O),at&&we.render(b),gu(d,b,O);I!==null&&R===0&&(Ke.updateMultisampleRenderTarget(I),Ke.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(x,b,O),he.resetDefaultState(),_=-1,M=null,S.pop(),S.length>0?(f=S[S.length-1],Qe===!0&&oe.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?d=w[w.length-1]:d=null};function uc(b,O,q,X){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ut.intersectsSprite(b)){X&&ze.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Q);let ue=G.update(b),ye=b.material;ye.visible&&d.push(b,ue,ye,q,ze.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ut.intersectsObject(b))){let ue=G.update(b),ye=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ze.copy(b.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),ze.copy(ue.boundingSphere.center)),ze.applyMatrix4(b.matrixWorld).applyMatrix4(Q)),Array.isArray(ye)){let me=ue.groups;for(let Ue=0,Be=me.length;Ue<Be;Ue++){let Pe=me[Ue],tt=ye[Pe.materialIndex];tt&&tt.visible&&d.push(b,ue,tt,q,ze.z,Pe)}}else ye.visible&&d.push(b,ue,ye,q,ze.z,null)}}let ne=b.children;for(let ue=0,ye=ne.length;ue<ye;ue++)uc(ne[ue],O,q,X)}function gu(b,O,q,X){let z=b.opaque,ne=b.transmissive,ue=b.transparent;f.setupLightsView(q),Qe===!0&&oe.setGlobalState(x.clippingPlanes,q),X&&be.viewport(C.copy(X)),z.length>0&&za(z,O,q),ne.length>0&&za(ne,O,q),ue.length>0&&za(ue,O,q),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function vu(b,O,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new En(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?$i:An,minFilter:si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let ne=f.state.transmissionRenderTarget[X.id],ue=X.viewport||C;ne.setSize(ue.z*x.transmissionResolutionScale,ue.w*x.transmissionResolutionScale);let ye=x.getRenderTarget(),me=x.getActiveCubeFace(),Ue=x.getActiveMipmapLevel();x.setRenderTarget(ne),x.getClearColor(k),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear(),at&&we.render(q);let Be=x.toneMapping;x.toneMapping=wi;let Pe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),Qe===!0&&oe.setGlobalState(x.clippingPlanes,X),za(b,q,X),Ke.updateMultisampleRenderTarget(ne),Ke.updateRenderTargetMipmap(ne),We.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let yt=0,Dt=O.length;yt<Dt;yt++){let Tt=O[yt],St=Tt.object,Le=Tt.geometry,Pt=Tt.material,ct=Tt.group;if(Pt.side===tn&&St.layers.test(X.layers)){let yn=Pt.side;Pt.side=cn,Pt.needsUpdate=!0,_u(St,q,X,Le,Pt,ct),Pt.side=yn,Pt.needsUpdate=!0,tt=!0}}tt===!0&&(Ke.updateMultisampleRenderTarget(ne),Ke.updateRenderTargetMipmap(ne))}x.setRenderTarget(ye,me,Ue),x.setClearColor(k,P),Pe!==void 0&&(X.viewport=Pe),x.toneMapping=Be}function za(b,O,q){let X=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ne=b.length;z<ne;z++){let ue=b[z],ye=ue.object,me=ue.geometry,Ue=ue.group,Be=ue.material;Be.allowOverride===!0&&X!==null&&(Be=X),ye.layers.test(q.layers)&&_u(ye,O,q,me,Be,Ue)}}function _u(b,O,q,X,z,ne){b.onBeforeRender(x,O,q,X,z,ne),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(x,O,q,X,b,ne),z.transparent===!0&&z.side===tn&&z.forceSinglePass===!1?(z.side=cn,z.needsUpdate=!0,x.renderBufferDirect(q,O,X,z,b,ne),z.side=xi,z.needsUpdate=!0,x.renderBufferDirect(q,O,X,z,b,ne),z.side=tn):x.renderBufferDirect(q,O,X,z,b,ne),b.onAfterRender(x,O,q,X,z,ne)}function ka(b,O,q){O.isScene!==!0&&(O=Ce);let X=Se.get(b),z=f.state.lights,ne=f.state.shadowsArray,ue=z.state.version,ye=Z.getParameters(b,z.state,ne,O,q),me=Z.getProgramCacheKey(ye),Ue=X.programs;X.environment=b.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(b.isMeshStandardMaterial?Bt:Xt).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Ue===void 0&&(b.addEventListener("dispose",J),Ue=new Map,X.programs=Ue);let Be=Ue.get(me);if(Be!==void 0){if(X.currentProgram===Be&&X.lightsStateVersion===ue)return yu(b,ye),Be}else ye.uniforms=Z.getUniforms(b),b.onBeforeCompile(ye,x),Be=Z.acquireProgram(ye,me),Ue.set(me,Be),X.uniforms=ye.uniforms;let Pe=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pe.clippingPlanes=oe.uniform),yu(b,ye),X.needsLights=Np(b),X.lightsStateVersion=ue,X.needsLights&&(Pe.ambientLightColor.value=z.state.ambient,Pe.lightProbe.value=z.state.probe,Pe.directionalLights.value=z.state.directional,Pe.directionalLightShadows.value=z.state.directionalShadow,Pe.spotLights.value=z.state.spot,Pe.spotLightShadows.value=z.state.spotShadow,Pe.rectAreaLights.value=z.state.rectArea,Pe.ltc_1.value=z.state.rectAreaLTC1,Pe.ltc_2.value=z.state.rectAreaLTC2,Pe.pointLights.value=z.state.point,Pe.pointLightShadows.value=z.state.pointShadow,Pe.hemisphereLights.value=z.state.hemi,Pe.directionalShadowMap.value=z.state.directionalShadowMap,Pe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pe.spotShadowMap.value=z.state.spotShadowMap,Pe.spotLightMatrix.value=z.state.spotLightMatrix,Pe.spotLightMap.value=z.state.spotLightMap,Pe.pointShadowMap.value=z.state.pointShadowMap,Pe.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Be,X.uniformsList=null,Be}function xu(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=fr.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function yu(b,O){let q=Se.get(b);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Up(b,O,q,X,z){O.isScene!==!0&&(O=Ce),Ke.resetTextureUnits();let ne=O.fog,ue=X.isMeshStandardMaterial?O.environment:null,ye=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ds,me=(X.isMeshStandardMaterial?Bt:Xt).get(X.envMap||ue),Ue=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Be=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pe=!!q.morphAttributes.position,tt=!!q.morphAttributes.normal,yt=!!q.morphAttributes.color,Dt=wi;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Dt=x.toneMapping);let Tt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,St=Tt!==void 0?Tt.length:0,Le=Se.get(X),Pt=f.state.lights;if(Qe===!0&&(K===!0||b!==M)){let an=b===M&&X.id===_;oe.setState(X,b,an)}let ct=!1;X.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Pt.state.version||Le.outputColorSpace!==ye||z.isBatchedMesh&&Le.batching===!1||!z.isBatchedMesh&&Le.batching===!0||z.isBatchedMesh&&Le.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Le.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Le.instancing===!1||!z.isInstancedMesh&&Le.instancing===!0||z.isSkinnedMesh&&Le.skinning===!1||!z.isSkinnedMesh&&Le.skinning===!0||z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null||Le.envMap!==me||X.fog===!0&&Le.fog!==ne||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==oe.numPlanes||Le.numIntersection!==oe.numIntersection)||Le.vertexAlphas!==Ue||Le.vertexTangents!==Be||Le.morphTargets!==Pe||Le.morphNormals!==tt||Le.morphColors!==yt||Le.toneMapping!==Dt||Le.morphTargetsCount!==St)&&(ct=!0):(ct=!0,Le.__version=X.version);let yn=Le.currentProgram;ct===!0&&(yn=ka(X,O,z));let Is=!1,Mn=!1,Lr=!1,Lt=yn.getUniforms(),Ln=Le.uniforms;if(be.useProgram(yn.program)&&(Is=!0,Mn=!0,Lr=!0),X.id!==_&&(_=X.id,Mn=!0),Is||M!==b){be.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Lt.setValue(L,"projectionMatrix",b.projectionMatrix),Lt.setValue(L,"viewMatrix",b.matrixWorldInverse);let dn=Lt.map.cameraPosition;dn!==void 0&&dn.setValue(L,xe.setFromMatrixPosition(b.matrixWorld)),Ne.logarithmicDepthBuffer&&Lt.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Lt.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Mn=!0,Lr=!0)}if(z.isSkinnedMesh){Lt.setOptional(L,z,"bindMatrix"),Lt.setOptional(L,z,"bindMatrixInverse");let an=z.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Lt.setValue(L,"boneTexture",an.boneTexture,Ke))}z.isBatchedMesh&&(Lt.setOptional(L,z,"batchingTexture"),Lt.setValue(L,"batchingTexture",z._matricesTexture,Ke),Lt.setOptional(L,z,"batchingIdTexture"),Lt.setValue(L,"batchingIdTexture",z._indirectTexture,Ke),Lt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Lt.setValue(L,"batchingColorTexture",z._colorsTexture,Ke));let Dn=q.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&ie.update(z,q,yn),(Mn||Le.receiveShadow!==z.receiveShadow)&&(Le.receiveShadow=z.receiveShadow,Lt.setValue(L,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ln.envMap.value=me,Ln.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Ln.envMapIntensity.value=O.environmentIntensity),Mn&&(Lt.setValue(L,"toneMappingExposure",x.toneMappingExposure),Le.needsLights&&Fp(Ln,Lr),ne&&X.fog===!0&&j.refreshFogUniforms(Ln,ne),j.refreshMaterialUniforms(Ln,X,D,W,f.state.transmissionRenderTarget[b.id]),fr.upload(L,xu(Le),Ln,Ke)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(fr.upload(L,xu(Le),Ln,Ke),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Lt.setValue(L,"center",z.center),Lt.setValue(L,"modelViewMatrix",z.modelViewMatrix),Lt.setValue(L,"normalMatrix",z.normalMatrix),Lt.setValue(L,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let an=X.uniformsGroups;for(let dn=0,dc=an.length;dn<dc;dn++){let ss=an[dn];Xe.update(ss,yn),Xe.bind(ss,yn)}}return yn}function Fp(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Np(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,O,q){let X=Se.get(b);X.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Se.get(b.texture).__webglTexture=O,Se.get(b.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let q=Se.get(b);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};let Bp=L.createFramebuffer();this.setRenderTarget=function(b,O=0,q=0){I=b,E=O,R=q;let X=!0,z=null,ne=!1,ue=!1;if(b){let me=Se.get(b);if(me.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(me.__webglFramebuffer===void 0)Ke.setupRenderTarget(b);else if(me.__hasExternalTextures)Ke.rebindTextures(b,Se.get(b.texture).__webglTexture,Se.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Pe=b.depthTexture;if(me.__boundDepthTexture!==Pe){if(Pe!==null&&Se.has(Pe)&&(b.width!==Pe.image.width||b.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(b)}}let Ue=b.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ue=!0);let Be=Se.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Be[O])?z=Be[O][q]:z=Be[O],ne=!0):b.samples>0&&Ke.useMultisampledRTT(b)===!1?z=Se.get(b).__webglMultisampledFramebuffer:Array.isArray(Be)?z=Be[q]:z=Be,C.copy(b.viewport),U.copy(b.scissor),N=b.scissorTest}else C.copy(fe).multiplyScalar(D).floor(),U.copy(De).multiplyScalar(D).floor(),N=Ze;if(q!==0&&(z=Bp),be.bindFramebuffer(L.FRAMEBUFFER,z)&&X&&be.drawBuffers(b,z),be.viewport(C),be.scissor(U),be.setScissorTest(N),ne){let me=Se.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,me.__webglTexture,q)}else if(ue){let me=O;for(let Ue=0;Ue<b.textures.length;Ue++){let Be=Se.get(b.textures[Ue]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ue,Be.__webglTexture,q,me)}}else if(b!==null&&q!==0){let me=Se.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,me.__webglTexture,q)}_=-1},this.readRenderTargetPixels=function(b,O,q,X,z,ne,ue,ye=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ue!==void 0&&(me=me[ue]),me){be.bindFramebuffer(L.FRAMEBUFFER,me);try{let Ue=b.textures[ye],Be=Ue.format,Pe=Ue.type;if(!Ne.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-X&&q>=0&&q<=b.height-z&&(b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ye),L.readPixels(O,q,X,z,Ae.convert(Be),Ae.convert(Pe),ne))}finally{let Ue=I!==null?Se.get(I).__webglFramebuffer:null;be.bindFramebuffer(L.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(b,O,q,X,z,ne,ue,ye=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ue!==void 0&&(me=me[ue]),me)if(O>=0&&O<=b.width-X&&q>=0&&q<=b.height-z){be.bindFramebuffer(L.FRAMEBUFFER,me);let Ue=b.textures[ye],Be=Ue.format,Pe=Ue.type;if(!Ne.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,tt),L.bufferData(L.PIXEL_PACK_BUFFER,ne.byteLength,L.STREAM_READ),b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ye),L.readPixels(O,q,X,z,Ae.convert(Be),Ae.convert(Pe),0);let yt=I!==null?Se.get(I).__webglFramebuffer:null;be.bindFramebuffer(L.FRAMEBUFFER,yt);let Dt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Id(L,Dt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,tt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ne),L.deleteBuffer(tt),L.deleteSync(Dt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,q=0){let X=Math.pow(2,-q),z=Math.floor(b.image.width*X),ne=Math.floor(b.image.height*X),ue=O!==null?O.x:0,ye=O!==null?O.y:0;Ke.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,ue,ye,z,ne),be.unbindTexture()};let Op=L.createFramebuffer(),zp=L.createFramebuffer();this.copyTextureToTexture=function(b,O,q=null,X=null,z=0,ne=null){ne===null&&(z!==0?(Qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=z,z=0):ne=0);let ue,ye,me,Ue,Be,Pe,tt,yt,Dt,Tt=b.isCompressedTexture?b.mipmaps[ne]:b.image;if(q!==null)ue=q.max.x-q.min.x,ye=q.max.y-q.min.y,me=q.isBox3?q.max.z-q.min.z:1,Ue=q.min.x,Be=q.min.y,Pe=q.isBox3?q.min.z:0;else{let Dn=Math.pow(2,-z);ue=Math.floor(Tt.width*Dn),ye=Math.floor(Tt.height*Dn),b.isDataArrayTexture?me=Tt.depth:b.isData3DTexture?me=Math.floor(Tt.depth*Dn):me=1,Ue=0,Be=0,Pe=0}X!==null?(tt=X.x,yt=X.y,Dt=X.z):(tt=0,yt=0,Dt=0);let St=Ae.convert(O.format),Le=Ae.convert(O.type),Pt;O.isData3DTexture?(Ke.setTexture3D(O,0),Pt=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ke.setTexture2DArray(O,0),Pt=L.TEXTURE_2D_ARRAY):(Ke.setTexture2D(O,0),Pt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let ct=L.getParameter(L.UNPACK_ROW_LENGTH),yn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Is=L.getParameter(L.UNPACK_SKIP_PIXELS),Mn=L.getParameter(L.UNPACK_SKIP_ROWS),Lr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Tt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Tt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ue),L.pixelStorei(L.UNPACK_SKIP_ROWS,Be),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pe);let Lt=b.isDataArrayTexture||b.isData3DTexture,Ln=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let Dn=Se.get(b),an=Se.get(O),dn=Se.get(Dn.__renderTarget),dc=Se.get(an.__renderTarget);be.bindFramebuffer(L.READ_FRAMEBUFFER,dn.__webglFramebuffer),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,dc.__webglFramebuffer);for(let ss=0;ss<me;ss++)Lt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(b).__webglTexture,z,Pe+ss),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(O).__webglTexture,ne,Dt+ss)),L.blitFramebuffer(Ue,Be,ue,ye,tt,yt,ue,ye,L.DEPTH_BUFFER_BIT,L.NEAREST);be.bindFramebuffer(L.READ_FRAMEBUFFER,null),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||b.isRenderTargetTexture||Se.has(b)){let Dn=Se.get(b),an=Se.get(O);be.bindFramebuffer(L.READ_FRAMEBUFFER,Op),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,zp);for(let dn=0;dn<me;dn++)Lt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dn.__webglTexture,z,Pe+dn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Dn.__webglTexture,z),Ln?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,an.__webglTexture,ne,Dt+dn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,an.__webglTexture,ne),z!==0?L.blitFramebuffer(Ue,Be,ue,ye,tt,yt,ue,ye,L.COLOR_BUFFER_BIT,L.NEAREST):Ln?L.copyTexSubImage3D(Pt,ne,tt,yt,Dt+dn,Ue,Be,ue,ye):L.copyTexSubImage2D(Pt,ne,tt,yt,Ue,Be,ue,ye);be.bindFramebuffer(L.READ_FRAMEBUFFER,null),be.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ln?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Pt,ne,tt,yt,Dt,ue,ye,me,St,Le,Tt.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Pt,ne,tt,yt,Dt,ue,ye,me,St,Tt.data):L.texSubImage3D(Pt,ne,tt,yt,Dt,ue,ye,me,St,Le,Tt):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ne,tt,yt,ue,ye,St,Le,Tt.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ne,tt,yt,Tt.width,Tt.height,St,Tt.data):L.texSubImage2D(L.TEXTURE_2D,ne,tt,yt,ue,ye,St,Le,Tt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ct),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Is),L.pixelStorei(L.UNPACK_SKIP_ROWS,Mn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Lr),ne===0&&O.generateMipmaps&&L.generateMipmap(Pt),be.unbindTexture()},this.initRenderTarget=function(b){Se.get(b).__webglFramebuffer===void 0&&Ke.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ke.setTextureCube(b,0):b.isData3DTexture?Ke.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ke.setTexture2DArray(b,0):Ke.setTexture2D(b,0),be.unbindTexture()},this.resetState=function(){E=0,R=0,I=null,be.reset(),he.reset()}}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Ch=[null,{ru:"Т1 — подача",uz:"Т1 — podacha",c:"#ff4a3d"},{ru:"Т2 — обратка",uz:"Т2 — obratka",c:"#3d7bff"},{ru:"Т3 — горячая вода",uz:"Т3 — issiq suv",c:"#ff9420"},{ru:"Т4 — циркуляция",uz:"Т4 — resirkulyatsiya",c:"#ff5fa8"},{ru:"В1 — холодная вода",uz:"В1 — sovuq suv",c:"#27b6ff"},{ru:"Газ",uz:"Gaz",c:"#ffb01f"},{ru:"Канализация",uz:"Kanalizatsiya",c:"#a9b4bf"},{ru:"Электрика",uz:"Elektrika",c:"#ffffff"}],Ye={sch:2,plan:3,kot:4,kol:5,suv:6,dim:7,pol:8,gaz:7,lot:0,gid:14,el:15},gn=(n,e=["",""])=>["нерж. пресс "+n+e[0],"press nerjaveyka "+n+e[1]],$e=(n,e,t,i,...s)=>({p:n,sh:e,n:t,m:i,d:s}),cx=["в полу","polda"],Th=n=>$e(1,Ye.kot,[`Котёл К${n} газовый`,`К${n} gaz kotyoli`],"Viessmann Vitodens 100-W, 35 кВт",["При 80/60 °С","80/60 °C da","32,1 кВт"],["Каскад","Kaskad","3 × 32,1 = 96,3 кВт"],["Ещё греет","Yana isitadi",["бойлер 200 л","200 l boylerni"]],["Размер","O'lchami","350×400×700 мм"],["Низ котла","Kotyol osti","+1,35 м"]),wh=n=>$e(2,Ye.dim,[`Дымоход К${n}`,`К${n} dimoxodi`],["коаксиальный Ø60/100","koaksial Ø60/100"],["Куда","Qayerga",["наружу, между окнами","tashqariga, ikki deraza orasidan"]],["Уклон","Qiyaligi",["3° к котлу","kotyolga qarab 3°"]],["Ось в стене","Devordagi o'qi","+2,86 м"]),Ah=(n,e,t,i,s)=>$e(9,Ye.kol,[`Насос: ${s[0]}`,`${s[1]} nasosi`],"Grundfos ALPHA2 32-60 180",["Мощность","Quvvat",e],["Расход","Sarf",t],["Напор","Napor",i],["Напор насоса","Nasos napori",["до 6 м","6 m gacha"]],["Гайки","Gaykalari",'G 2" × 1 1/4"']),Rh=(n,e,...t)=>$e(null,Ye.kol,[`Контур: ${n[0]}`,`${n[1]} konturi`],[`радиаторы, ${gn("35×1,5")[0]}`,`radiatorlar, ${gn("35×1,5")[1]}`],["В дом","Uyga",`PPR ${e}`],...t),ga={boiler1:Th(1),boiler2:Th(2),boiler3:Th(3),flue1:wh(1),flue2:wh(2),flue3:wh(3),frame:$e(null,Ye.kot,["Стойки котлов","Kotyol profillari"],["профиль 41×62","profil 41×62"],["Зачем","Nima uchun",["за котлом проходят шланги и кабель","kotyol ortidan shlang va kabel o'tadi"]]),gas:$e(3,Ye.gaz,["Газовый узел: фильтр, редуктор, байпас","Gaz uzeli: filtr, reduktor, baypas"],'DN32 (1 1/4")',["По ходу газа","Gaz yo'li",["кран → фильтр → редуктор → кран → клапан","kran → filtr → reduktor → kran → klapan"]],["Байпас","Baypas",["закрыт, открывают при чистке фильтра","yopiq, filtr tozalanayotganda ochiladi"]],["Клапан","Klapan",["электромагнитный, закрывается при утечке газа","elektromagnit, gaz sizsa yopiladi"]],["После редуктора","Reduktordan keyin",["20 мбар","20 mbar"]]),gasg:$e(3,Ye.gaz,["Газовая гребёнка","Gaz grebyonkasi"],["труба 80×80×4, на оси газовых патрубков котлов","80×80×4 truba, kotyol gaz patrubkalari o'qida"],["К котлам","Kotyollarga",['резьба 3/4" → кран → шланг 400 мм','3/4" rezba → kran → shlang 400 mm']],["На конце","Uchida",['продувочный кран 1/2"','1/2" puflash krani']],["Манометр","Manometr",["0–60 мбар","0–60 mbar"]]),gasd:$e(3,Ye.gaz,["Сигнализатор метана","Metan signalizatori"],["под потолком","shift ostida"],["При утечке","Gaz sizsa",["закрывает клапан и гасит котлы","klapanni yopadi, kotyollarni o'chiradi"]]),bed:$e(null,Ye.lot,["Лоток с галькой, подсветка и трап","Toshli lotok, neon va trap"],["белая галька 20–40 мм, неон LED 24 В под ней","oq tosh 20–40 mm, tagida neon LED 24 V"],["Бортик","Bortik",["90 мм, плитка","90 mm, kafel"]],["Уклон дна","Tub nishabi",["1 % к трапу","trapga qarab 1 %"]],["Куда","Qayerga",["трап → Ø50 → канализация","trap → Ø50 → kanalizatsiya"]],["Чистка","Tozalash",["корзина трапа вынимается","trap savati olinadi"]]),conlift:$e(4,Ye.el,["Насос конденсата","Kondensat nasosi"],"Grundfos CONLIFT1",["Откуда","Qayerdan",["три котла и три дымохода","uchta kotyol va uchta dimoxod"]],["Куда","Qayerga",["шлангом под окном в воронку Ø50","shlang bilan deraza tagidan Ø50 voronkaga"]],["Поплавок","Po'kak",["при переполнении гасит котлы","to'lib ketsa kotyollarni o'chiradi"]]),cond:$e(4,Ye.el,["Шланги конденсата","Kondensat shlanglari"],"Ø16 мм",["Уклон","Qiyaligi",["3 % к насосу","nasosga qarab 3 %"]]),cyl:$e(5,Ye.kot,["Бойлер косвенного нагрева","Boyler"],["Rectam 200 л, 2 змеевика","Rectam 200 l, 2 zmeevik"],["Греют","Isitadi",["К1, К2 и К3","К1, К2 va К3"]],["Размер","O'lchami","Ø600, H 1230 мм"],["Змеевики","Zmeeviklari",["0,85 + 0,62 м², друг за другом","0,85 + 0,62 m², ketma-ket"]],["Подключение","Ulanishi",["из пола, с задней стороны","poldan, orqa tomonidan"]]),coll:$e(6,Ye.kol,["Гидрострелка и коллектор","Gidrokollektor"],["нерж. сталь, 3 контура","nerjaveyka, 3 falda"],["Контуры","Konturlar",["1 этаж, 2 этаж А, 2 этаж Б","1-etaj, 2-etaj A, 2-etaj B"]],["Трубы котлов","Kotyol trubalari",gn("54×1,5")],["Подача / обратка","Podacha / obratka","+1,05 / +0,75 м"],["Балки","Balkasi","100×100 мм"]),discal:$e(7,Ye.kol,["Сепаратор воздуха","Havo separatori"],'Caleffi DISCAL 2"',["Место","O'rni",["подача, перед гидрострелкой","podacha, gidrostrelkadan oldin"]]),dirtmag:$e(8,Ye.kol,["Сепаратор шлама с магнитом","Shlam separatori, magnitli"],'Caleffi DIRTMAG 2"',["Место","O'rni",["обратка, после гидрострелки","obratka, gidrostrelkadan keyin"]]),"pump:1":Ah("1","25,7 кВт","1,10 м³/ч","1,4 м",["1 этаж","1-etaj"]),"pump:2A":Ah("2A","19,8 кВт","0,85 м³/ч","1,2 м",["2 этаж А","2-etaj A"]),"pump:2B":Ah("2B","33,5 кВт","1,44 м³/ч","1,4 м",["2 этаж Б","2-etaj B"]),g1:Rh(["1 этаж","1-etaj"],"Ø40×6,7"),g2A:Rh(["2 этаж А","2-etaj A"],"Ø40×6,7"),g2B:Rh(["2 этаж Б","2-etaj B"],"Ø50×8,3"),circ:$e(10,Ye.kot,["Насос рециркуляции ГВС","Resirkulyatsiya nasosi"],"Grundfos UP 15-14 B",["Труба","Truba",gn("22×1,2")]),tank_r:$e(11,Ye.suv,["Расширительный бак отопления","Isitish baki"],["IMERA, 80 л","IMERA, 80 l"],["Подключён","Ulanishi",["через пол к общей обратке котлов","poldan kotyollarning umumiy obratkasiga"]],["Газ в баке","Bakdagi gaz",["1,2 бар до заполнения","to'ldirishdan oldin 1,2 bar"]]),exp8:$e(12,Ye.suv,["Расширительный бак ГВС","Issiq suv baki"],["IMERA, 50 л","IMERA, 50 l"],["Подключён","Ulanishi",["к холодной воде бойлера","boylerning sovuq suviga"]]),in:$e(13,Ye.suv,["Ввод воды В1","Suv kirishi В1"],["PPR Ø40, дальше нерж. 35","PPR Ø40, keyin nerjaveyka 35"],["Порядок","Ketma-ketligi",["кран, фильтр, счётчик, обратный клапан, кран","kran, filtr, schyotchik, obratniy klapan, kran"]]),meter:$e(13,Ye.suv,["Счётчик воды","Suv schyotchigi"],"DN25"),scala:$e(14,Ye.suv,["Насос повысительный","Bosim nasosi"],"Grundfos SCALA2 3-45",["Стоит","O'rni",["на полу, на резиновом коврике","polda, rezina ustida"]],["Байпас","Baypas",["есть, на общей трубе","bor, umumiy trubada"]]),sp:$e(14,Ye.suv,["Трубы насоса","Nasos trubalari"],gn("28×1,2"),["Прокладка","Yo'li",["от общей трубы вниз и вперёд к насосу","umumiy trubadan pastga, keyin nasosga"]]),byp:$e(14,Ye.suv,["Байпас насоса","Nasos baypasi"],gn("35×1,5"),["Когда","Qachon",["нет света или насос снят","svet yo'q yoki nasos yechilgan"]]),r1:$e(15,Ye.suv,["Фильтр с редуктором","Filtr, reduktorli"],'BWT R1 HWS 1 1/4"',["Промывка","Yuvish",["в воронку Ø50","Ø50 voronkaga"]]),hdr:$e(null,Ye.suv,["Общая труба водяного узла","Suv uzeli umumiy trubasi"],gn("35×1,5"),["Выходы","Chiqishlar",["котлы, запас, бойлер, дом","kotyolga, zapas, boylerga, uyga"]]),safety:$e(16,Ye.suv,["Предохранительный клапан","Xavfsizlik klapani"],"6 бар",["Защищает","Himoyasi",["бойлер","boyler"]],["Слив","Slivi",["шлангом в воронку","shlang bilan voronkaga"]]),el:$e(17,Ye.el,["Щит управления ЩУ","Boshqaruv shchiti ЩУ"],["котлы, насосы, вода","kotyollar, nasoslar, suv"],["Откройте дверцу","Eshigini oching",["автоматы переключаются","avtomatlar o'chib-yonadi"]]),el_t:$e(17,Ye.el,["Кабель-канал","Kabel-kanal"],"40×20 мм"),drain:$e(18,Ye.pol,["Трап, воронки, канализация","Trap, voronkalar, kanalizatsiya"],"Ø50",["Уклон","Qiyaligi","0,02"],["Что сливается","Nima quyiladi",["три лотка с галькой, R1, клапан 6 бар, конденсат","uchta toshli lotok, R1, 6 bar klapan, kondensat"]]),hc:$e(null,Ye.kot,["Общие трубы котлов","Kotyollarning umumiy trubalari"],gn("54×1,5"),["Расход","Sarf","4,13 м³/ч"],["Прокладка","Yo'li",["в полу, у коллектора вверх","polda, gidrokollektor oldida tepaga"]],["Котлы соединены","Kotyollar ulanishi",["в полу, тройниками","polda, troyniklar bilan"]]),lc:$e(null,Ye.kot,["Т1 и Т2 бойлера","Boylerning Т1 va Т2 si"],gn("28×1,2"),["Прокладка","Yo'li",["в полу, у бойлера вверх","polda, boyler oldida tepaga"]],["Краны","Kranlari",['1" на каждой трубе, у бойлера','har trubada 1", boyler oldida']]),t3:$e(null,Ye.kot,["Горячая вода Т3","Issiq suv Т3"],["нерж. 28, в полу PPR Ø32","nerjaveyka 28, polda PPR Ø32"]),t4:$e(null,Ye.kot,["Рециркуляция Т4","Resirkulyatsiya Т4"],["нерж. 22, в полу PPR Ø25","nerjaveyka 22, polda PPR Ø25"]),cylW:$e(null,Ye.suv,["Холодная вода бойлера","Boylerga sovuq suv"],gn("28×1,2"),["Порядок","Ketma-ketligi",["кран, обратный клапан, 6 бар, манометр, бак","kran, obratniy klapan, 6 bar, manometr, bak"]],["К бойлеру","Boylerga",cx]),dom:$e(null,Ye.suv,["Холодная вода на дом","Uyga sovuq suv"],["нерж. 28, в полу PPR Ø32","nerjaveyka 28, polda PPR Ø32"]),mk:$e(null,Ye.suv,["Подпитка отопления","Kotyolga suv (podpitka)"],gn("22×1,2"),["Прокладка","Yo'li",["через пол, в общую обратку котлов","poldan, kotyollarning umumiy obratkasiga"]],["Заполнение","To'ldirish",["вручную до 1,5 бар","qo'lda, 1,5 bargacha"]]),exp:$e(null,Ye.suv,["Труба бака и подпитки","Bak va podpitka trubasi"],gn("28×1,2"),["Прокладка","Yo'li",["через пол, в общую обратку котлов","poldan, kotyollarning umumiy obratkasiga"]],["Кран","Krani",["не ставится: бак всегда открыт к котлам","qo'yilmaydi: bak doim kotyolga ochiq"]]),ck:$e(null,Ye.kot,["Обратные клапаны, 13 шт","Obratniy klapanlar, 13 ta"],"HERZ 1 2622",["На котлах","Kotyollarda",'3 × 1", 3 × 3/4"'],["После насосов","Nasoslardan keyin",'3 × 1 1/4"'],["На воде","Suv uzelida",'1 1/4", 1", 3/4", 1/2"'],["Открывается от","Ochilish bosimi","0,02 бар"]),spare:$e(null,Ye.suv,["Запасной выход","Zapas chiqish"],['кран 1" и заглушка','kran 1" va zaglushka'])};for(let n of[1,2,3])ga["h"+n]=$e(null,Ye.kot,[`К${n}: подача и обратка`,`К${n}: podacha va obratka`],gn("28×1,2"),["Подача","Podacha",["кран, обратный клапан HERZ","kran, HERZ obratniy klapani"]],["Куда","Qayerga",["в пол, там соединяются в 54","polga, u yerda 54 ga ulanadi"]]),ga["l"+n]=$e(null,Ye.kot,[`К${n}: трубы бойлера`,`К${n}: boyler trubalari`],gn("22×1,2"),["Расход","Sarf","1,38 м³/ч"],["Куда","Qayerga",["в пол, там соединяются в 28","polga, u yerda 28 ga ulanadi"]]);for(let n of["el_c","el_w","el_n"])ga[n]=ga.el_t;var Pl=n=>ga[n]||null,Ih=(n,e)=>Array.isArray(n)?n[e?1:0]:e?n.replaceAll("кВт","kVt").replaceAll("м³/ч","m³/soat").replaceAll("мм","mm").replace(/ м²/g," m²").replace(/ м(?![а-я])/g," m").replace(/ л(?![а-я])/g," l").replaceAll(" шт"," ta").replaceAll(" бар"," bar"):n,Ph=["boiler1","boiler2","boiler3","flue1","gas","gasg","gasd","bed","conlift","cyl","coll","discal","dirtmag","pump:1","pump:2A","pump:2B","circ","tank_r","exp8","in","meter","scala","r1","safety","el","drain","ck","hc","lc","hdr","mk","exp","cylW","dom","spare","t3","t4"];var bs=["1","2A","2B"],Zi={1:1.1,"2A":.85,"2B":1.44},hf={1:25.7,"2A":19.8,"2B":33.5},Lh=1.163,Ll=79,Dh=32.1,hx=1.32,uf=(n,e,t)=>Math.min(t,Math.max(e,n)),df=(n,e)=>Math.max(0,n)**e;function ff(n,e){let t={},i={};for(let a of n)t[a.k]=i[a.k]=!!a.o;let s=a=>e[0].on&&(a==="all"||(e.find(c=>c.k===a)?.on??!0)),r={open:t,first:i,on:s,tout:-15,p:1.5,k2:!1,dhw:!1,Tw:60,mud:.12,flush:!1,lift:.25,n:3,f:{1:1,"2A":1,"2B":1},r:{1:60,"2A":60,"2B":60},gb:[1,1,1],gl:[0,0,0],run:[!0,!0,!0],load:-1,gas:[1,1,1],Q:Ll,Qb:Ll,Tb:80,Tk:60,Ts:80,Tr:60,TL:60,Gb:3.96,Gs:3.39,e:-.5,pw:3.5,short:!1,over:!1,high:!1,w:{in:1,thr:1,byp:0,dom:1,cyl:.6,t3:.6,t4:1,mk:0,dr:0}},o=(a,c,l,u,h)=>{a[c]+=(l-a[c])*(1-Math.exp(-u/h))};return r.path=a=>t[`b${a}s`]&&t[`b${a}r`]&&t.cs&&t.cr,r.pathL=a=>t[`b${a}ls`]&&t[`b${a}lr`]&&t.ls&&t.lr,r.can=a=>s("")&&s("boiler"+a)&&(t.gas0&&t.gas9||t.gasb)&&t["gas"+a]&&r.p>=.8&&!r.high&&!(r.k2&&a===2),r.live=a=>s(a)&&t[`${a}:s1`]&&t[`${a}:s2`]&&t[`${a}:r1`],r.step=a=>{let c=uf((20-r.tout)/35,0,1.05);for(let D of bs)o(r.f,D,r.live(D)?1:0,a,.35);let l=r.Gs=bs.reduce((D,Y)=>D+Zi[Y]*r.f[Y],0),u=l/3.39;r.Q=Ll*c*bs.reduce((D,Y)=>D+(r.live(Y)?hf[Y]:0),0)/Ll;let h=r.dhw&&r.Tw<60;r.dhw&&!h&&(r.dhw=!1),r.load=h?[1,2,3].find(D=>r.can(D)&&r.pathL(D))??-1:-1;let p=r.Q>.4?Math.min(3,Math.ceil((r.Q-.01)/Dh)):0;(p>r.n||!p||r.Q<(r.n-1)*Dh-1.5)&&(r.n=p);let m=r.n,g=[!1,!1,!1];for(let D of[1,2,3])m>0&&r.load!==D&&r.can(D)&&r.path(D)&&(g[D-1]=!0,m--);r.short=m>0;let v=g.map((D,Y)=>D||r.load===Y+1);r.run=v;for(let D of[0,1,2])o(r.gb,D,g[D]?1:0,a,.4),o(r.gl,D,r.load===D+1?1:0,a,.4),o(r.gas,D,v[D]?1:0,a,.3);let d=r.Gb=hx*(r.gb[0]+r.gb[1]+r.gb[2]),f=g.filter(Boolean).length,w=f*Dh,S=20+50*df(c,1/1.3),x=S+10*c,T=0;for(let D of bs){let Y=hf[D]*df(((r.Ts+r.r[D])/2-20)/50,1.3);o(r.r,D,r.f[D]>.05?Math.max(20,r.Ts-Y/Lh/Zi[D]):r.r[D],a,1.2),T+=Zi[D]*r.f[D]*r.r[D]}l>.03&&o(r,"Tr",T/l,a,1);let E=r.e=l-d,R=r.Tr,I=r.Tr;d>.05&&(E>=0?R=l>.03?(d*r.Tb+E*r.Tr)/l:r.Tb:(R=r.Tb,I=(-E*r.Tb+l*r.Tr)/d)),o(r,"Ts",R,a,.7),o(r,"Tk",I,a,.7);let _=r.Tk+w/Lh/Math.max(d,.05),M=d>.05&&E>0?(l*x-E*r.Tr)/d:x;o(r,"Tb",d>.05?Math.min(M,_,82):Math.max(20,r.Tb-4),a,.9),r.Qb=Lh*d*Math.max(0,r.Tb-r.Tk),o(r,"TL",r.load>0?78:45,a,.8),r.load>0&&(r.Tw=Math.min(60,r.Tw+a*1.2));let C=r.w,U=t.w1&&t.w2,N=U&&t.ps&&t.pd&&s("scala"),k=N?1:U&&t.byp?.55:0,P=(D,Y)=>o(C,D,Y,a,.3),B=k>0&&t.mk;P("in",k),P("thr",N?1:0),P("byp",U&&t.byp?N?.35:.55:0),P("dom",t.dom?k:0),P("cyl",t.cylW?k*.6:0),P("t3",t.cylW&&t.t3h?k*.6:0),P("t4",s("circ")&&t.t4a&&t.t4b&&t.t3h?1:0),P("mk",B&&r.p<3?1:0),P("dr",t.cyldr?1:0),o(r,"pw",N?3.5:U&&t.byp?2:0,a,.8),B&&(r.p=Math.min(3,r.p+a*.14)),r.over=r.p>1.95,r.flush&&(r.mud=Math.max(.02,r.mud-a*.3));let W=v.filter(Boolean).length;s("conlift")?(r.lift=r.lift>.3?r.lift-a*.5:r.lift+a*.012*W,r.lift<.3&&(r.high=!1)):r.lift=Math.min(1,r.lift+a*.05*Math.max(W,.2)),r.lift>.92&&(r.high=!0)},r.pipes=a=>{let c=r.w,l=Math.min(r.TL,r.Tw*.55+14),u=Math.max(...r.gl),h=uf((r.gb[0]+r.gb[1]+r.gb[2])/2,0,1);for(let p of[1,2,3])a("h"+p,r.gb[p-1],r.Tb,r.Tk),a("l"+p,r.gl[p-1],r.TL,l);a("hc",h,r.Tb,r.Tk),a("lc",u,r.TL,l);for(let p of bs)a("g"+p,r.f[p],r.Ts,r.r[p]);a("exp",c.mk*.5,38,38),a("in",c.in,10),a("hdr",c.in,10),a("sp",c.thr,10),a("byp",c.thr>.5?-c.byp:c.byp,10),a("dom",c.dom,10),a("cylW",c.cyl,10),a("mk",c.mk,10),a("spare",0,10),a("t3",c.t3,r.Tw),a("t4",c.t4,r.Tw-6),a("gas",Math.max(...r.gas),0),a("gasg",Math.max(...r.gas),0),a("drain",.2,0)},r.changed=()=>r.tout!==-15||r.k2||r.dhw||r.high||Math.abs(r.p-1.5)>.12||e.some(a=>!a.on)||n.some(a=>t[a.k]!==i[a.k]),r.reset=()=>{for(let a in i)t[a]=i[a];e.forEach(a=>a.on=!0),Object.assign(r,{tout:-15,p:1.5,k2:!1,dhw:!1,Tw:60,mud:.12,flush:!1,lift:.25,high:!1})},r}var Uh="vec3 octD(vec2 e) { vec3 v = vec3(e.x, 1. - abs(e.x) - abs(e.y), e.y); if (v.y < 0.) v.xz = (1. - abs(v.zx)) * vec2(v.x >= 0. ? 1. : -1., v.z >= 0. ? 1. : -1.); return normalize(v); }",Fh="vec3 rotA(vec3 p, vec3 a, float w) { return p * cos(w) + cross(a, p) * sin(w) + a * dot(a, p) * (1. - cos(w)); }",pf=`
vec3 heat(float T) { float a = clamp((T - 30.) / 46., 0., 1.); vec3 c0 = vec3(.02, .17, 1.), c1 = vec3(.30, .10, 1.), c2 = vec3(.84, .06, .50), c3 = vec3(1., .07, .03); return a < .38 ? mix(c0, c1, a / .38) : a < .72 ? mix(c1, c2, (a - .38) / .34) : mix(c2, c3, (a - .72) / .28); }
vec3 dhw(float T) { return mix(vec3(.01, .42, 1.), vec3(1., .27, .02), smoothstep(14., 52., T)); }
float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ns(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float edg(vec3 q, vec3 a, vec3 b) { vec3 d = min(q - a, b - q); float m = min(d.x, min(d.y, d.z)), M = max(d.x, max(d.y, d.z)); return smoothstep(.002, .007, d.x + d.y + d.z - m - M); }`,mf=`
float wm = 0., gl = 0.; vec3 wem = vec3(0.); int pi = int(vI.x + .5); float sId = mod(vI.y, 16.), tube = step(31.5, vI.y);
if (uFl > 0.) {
  float nv = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), n1 = .5, n2 = .5, st = 0., sp = 0., on = 0., core = 1., ft = fwidth(vT), fa = length(fwidth(vNW)), wd = fwidth(nv); vec3 q = vWP, wc = vec3(0.);
  if (pi == GS) {
    if (q.x < 1.823 || q.x > 1.927) {}
    else if (q.z > -1.8565 && q.z < -1.7515 && q.y > .648 && q.y < 1.1515) { float y0 = q.y - uAc; n1 = ns(vec3(q.x * 26., y0 * 17., q.z * 26.)); n2 = ns(vec3(q.x * 58. + 5., y0 * 36., q.z * 58. + 3.)); float y = q.y + .069 + (n1 - .5) * .19 + (n2 - .5) * .10; wc = heat(mix(uTk, uTb, smoothstep(uIy - .06, uIy + .06, y)) + (n2 - .5) * 5.); float f = ns(vec3(q.x * 40. + n1 * 2., y0 * 12., q.z * 40. + 9.)); st = pow(1. - abs(2. * f - 1.), 7.); sp = smoothstep(.86, .95, ns(vec3(q.x * 120., y0 * 95., q.z * 120.))); core = edg(q, vec3(1.825, .65, -1.855), vec3(1.925, 1.15, -1.753)); on = uOn.x; }
    else if (q.z > -2.785 && q.z < -1.853 && (q.y > .998 && q.y < 1.102 || q.y > .698 && q.y < .802)) { bool up = q.y > .9; float x0 = up ? q.z + uAs : q.z - uAr, yl = up ? 1.0 : .7; n1 = ns(vec3(x0 * 9., q.y * 24., q.x * 24.)); n2 = ns(vec3(x0 * 21. + 4., q.y * 52., q.x * 52.)); float f = ns(vec3(x0 * 7. + n1, q.y * 44. + n1 * 1.6, q.x * 44.)); st = pow(1. - abs(2. * f - 1.), 7.); sp = smoothstep(.86, .95, ns(vec3(x0 * 80., q.y * 120., q.x * 120.))); wc = heat((up ? uTs : uTr) + (n1 - .5) * 5.); core = edg(q, vec3(1.825, yl, -2.783), vec3(1.925, yl + .10, -1.853)); on = uOn.y; }
    nv *= .35; float g = dot(wc, vec3(.3, .55, .15)); wc = mix(vec3(g * .6 + .07), wc, .20 + .80 * on);
  } else if (tube > .5 && sId > .5 && sId < 7.5 && vT > 0.) {
    vec4 w = texelFetch(tW, ivec2(pi, 0), 0), o = texelFetch(tW, ivec2(pi, 1), 0); float off = abs(sId - 2.) < .5 ? o.y : o.x, s = vT - off, s2 = vT - off * 1.4, Tm = sId < 1.5 ? (w.z > 0. && q.y > 1.42 ? w.z : w.x) : w.y; on = w.w; vec3 a = normalize(vNW);
    n1 = ns(vec3(s * 8., a.x * 1.3 + a.z * .9 + float(pi) * .73, a.y * 1.3 + 4.)); n2 = ns(vec3(s * 22., a.x * 2.3 + a.z * 1.2 + 7., a.y * 2.2 - a.z * 1.4)); float f = ns(vec3(s2 * 6.5 + n1, a.x * 2.6 - a.z * 1.5 + 9. + n1, a.y * 2.6 + a.z * 1.7)); st = pow(1. - abs(2. * f - 1.), 6.); sp = smoothstep(.85, .95, ns(vec3(s2 * 62., a.x * 5.2 + a.y * 3.4 + 9., a.z * 5.2 - a.y * 3.6)));
    sp *= smoothstep(.009, .003, ft); st *= smoothstep(.34, .12, fa); n2 = mix(.5, n2, smoothstep(.45, .18, fa)); n1 = mix(.5, n1, smoothstep(.05, .02, ft));
    wc = sId < 2.5 ? heat(Tm + (n1 - .5) * 5. * on) : sId < 4.5 ? dhw(w.x) : sId < 5.5 ? vec3(.01, .40, 1.) : sId < 6.5 ? vec3(1., .66, .02) : vec3(.30, .34, .24);
    float g = dot(wc, vec3(.3, .55, .15)); wc = mix(vec3(g * .6 + .07), wc, .20 + .80 * on); core = 1. - smoothstep(.46 - wd, .58 + wd, nv) * smoothstep(.55, .25, fa); if (sId > 5.5) { sp *= .25; st *= .5; on *= .8; }
  }
  if (pi == GS && dot(wc, wc) > 0. || (tube > .5 && sId > .5 && sId < 7.5 && vT > 0.)) {
    float k = .34 + .66 * on, b = smoothstep(.12, .88, n1 * .62 + n2 * .38), sh = 1. - nv * nv * 1.5; wm = uFl; gl = 1. - core; vec3 gc = vec3(.50, .60, .68);
    diffuseColor.rgb = mix(diffuseColor.rgb, mix(wc * .22, gc * .55, gl), wm);
    wem = (wc * (.13 + .95 * b * b) * k * max(sh, .25) + mix(wc, vec3(1., .97, .94), .42) * st * .62 * on + vec3(1., .98, .95) * sp * .75 * on) * core * wm + mix(gc, wc, .45) * gl * (.10 + .35 * nv) * wm;
  }
}`;var Nh={1:["1 этаж","1-etaj"],"2A":["2 этаж А","2-etaj A"],"2B":["2 этаж Б","2-etaj B"]},va={gas0:[["Газовый кран на вводе, перед фильтром","Gaz kirish krani, filtrdan oldin"],["газ всех трёх котлов","uchala kotyolning gazi"]],gas9:[["Газовый кран после редуктора","Reduktordan keyingi gaz krani"],["узел фильтра и редуктора: для чистки","filtr va reduktor uzeli: tozalash uchun"]],gasb:[["Байпас фильтра и редуктора (закрыт, опломбирован)","Filtr va reduktor baypasi (yopiq, plombalangan)"],["открывают на время чистки фильтра","filtr tozalanayotganda ochiladi"]],gasp:[["Продувочный кран газовой гребёнки","Gaz grebyonkasining puflash krani"],["выпуск воздуха при пуске, с заглушкой","ishga tushirishda havoni chiqarish, zaglushkali"]],cs:[['Подача котлов: общий кран 2"','Kotyollar podachasi: umumiy kran 2"'],["всё отопление","butun isitish"]],cr:[['Обратка котлов: общий кран 2"','Kotyollar obratkasi: umumiy kran 2"'],["всё отопление","butun isitish"]],cyldr:[["Слив бойлера","Boyler slivi"],["открывают только для слива","faqat bo'shatishda ochiladi"]],ls:[["Змеевик бойлера, подача","Boyler zmeyevigi, podacha"],["нагрев бойлера","boylerni isitish"]],lr:[["Змеевик бойлера, обратка","Boyler zmeyevigi, obratka"],["нагрев бойлера","boylerni isitish"]],t3h:[["Горячая вода на дом","Uyga issiq suv krani"],["горячую воду Т3","Т3 issiq suvni"]],t4a:[["Рециркуляция, кран до насоса","Resirkulyatsiya, nasosdan oldin"],["рециркуляцию Т4","Т4 resirkulyatsiya"]],t4b:[["Рециркуляция, кран после насоса","Resirkulyatsiya, nasosdan keyin"],["рециркуляцию Т4","Т4 resirkulyatsiya"]],w1:[["Ввод воды, первый кран","Suv kirishi, birinchi kran"],["всю воду","hamma suv"]],w2:[["Ввод воды, кран после счётчика","Suv kirishi, schyotchikdan keyin"],["всю воду","hamma suv"]],byp:[["Байпас насоса SCALA2","SCALA2 nasosining baypasi"],["путь мимо насоса","nasos yonidan yo'l"]],ps:[["SCALA2, кран на входе","SCALA2, kirish krani"],["насос SCALA2","SCALA2 nasosi"]],pd:[["SCALA2, кран на выходе","SCALA2, chiqish krani"],["насос SCALA2","SCALA2 nasosi"]],zap:[["Запасной выход","Zapas chiqish"],["за краном заглушка","kran ortida zaglushka"]],mk:[["Подпитка отопления","Kotyolga suv (podpitka)"],["доливают воду до 1,5 бар","1,5 bargacha suv qo'shiladi"]],dom:[["Холодная вода на дом","Uyga sovuq suv krani"],["В1 дома","uyning В1 si"]],cylW:[["Холодная вода бойлера","Boylerga sovuq suv krani"],["холодную и горячую воду бойлера","boylerning sovuq va issiq suvi"]]};function Bh(n){if(va[n])return va[n];let e=n.match(/^gas(\d)$/);if(e)return va[n]=[[`Газовый кран котла К${e[1]}`,`К${e[1]} kotyolining gaz krani`],[`котёл К${e[1]}`,`К${e[1]} kotyoli`]];if(e=n.match(/^b(\d)(l?)([sr])$/),e){let o=e[3]==="s";return va[n]=e[2]?[[`К${e[1]}: ${o?"подача":"обратка"} бойлера`,`К${e[1]}: boyler ${o?"podachasi":"obratkasi"} krani`],["нагрев бойлера от этого котла","shu kotyoldan boylerni isitish"]]:[[`К${e[1]}: кран ${o?"подачи":"обратки"}`,`К${e[1]}: ${o?"podacha":"obratka"} krani`],[`котёл К${e[1]}`,`К${e[1]} kotyoli`]]}let[t,i]=n.split(":"),s=Nh[t],r={s1:["кран под насосом","nasos ostidagi kran"],s2:["кран над насосом","nasos ustidagi kran"],r1:["кран обратки","obratka krani"]}[i];return va[n]=[[`${s[0]}: ${r[0]}`,`${s[1]}: ${r[1]}`],[`радиаторы, ${s[0]}`,`${s[1]} radiatorlari`]]}var Dl=(n,e)=>n.toFixed(e).replace(".",","),gf=n=>e=>[`${Nh[n][0]}: ${Dl(e.f[n]*{1:1.1,"2A":.85,"2B":1.44}[n],2)} м³/ч`,`${Nh[n][1]}: ${Dl(e.f[n]*{1:1.1,"2A":.85,"2B":1.44}[n],2)} m³/soat`],vf=[{k:"press",live:n=>[`Давление ${Dl(n.p,2)} бар`,`Bosim ${Dl(n.p,2)} bar`],n:["Упало давление отопления","Isitish bosimi tushdi"],c:["0,6 бар: котлы остановила защита","0,6 bar: himoya kotyollarni to'xtatdi"],start:n=>{n.p=.6},steps:[{t:["Откройте кран подпитки","«KOTYOLGA» kranini oching"],at:{v:"mk"},ok:n=>n.open.mk},{t:["Смотрите на давление: на 1,5 бар закройте кран","Bosimga qarang: 1,5 bar bo'lganda kranni yoping"],at:{v:"mk"},ok:n=>n.p>=1.35&&!n.open.mk,warn:n=>n.p>1.75&&["Много! Закройте кран","Ko'payib ketdi! Kranni yoping"]}],end:["Давление в норме, котлы включились сами","Bosim joyida, kotyollar o'zi yondi"]},{k:"pump",live:gf("1"),n:["Остановился насос 1 этажа","1-etaj nasosi to'xtadi"],c:["Выбило автомат: радиаторы 1 этажа остывают","Avtomati o'chib qolgan: 1-etaj radiatorlari soviydi"],start:(n,e)=>{e("1").on=!1},steps:[{t:["Откройте дверцу щита","Shchit eshigini oching"],at:{p:"el"},ok:(n,e,t)=>t.door()},{t:["Включите автомат «1 ЭТАЖ»","«1 ЭТАЖ» avtomatini yoqing"],at:{br:"1"},ok:(n,e)=>e("1").on}],end:["Насос пошёл, расход вернулся: 1,10 м³/ч","Nasos ishladi, sarf qaytdi: 1,10 m³/soat"]},{k:"swap",live:gf("2B"),n:["Замена насоса без слива системы","Nasosni suv bo'shatmasdan almashtirish"],c:["Для этого краны стоят с двух сторон","Ikki tomondagi kranlar shu uchun kerak"],start:()=>{},steps:[{t:["Выключите автомат «2 ЭТ. Б» в щите","Shchitda «2 ЭТ. Б» avtomatini o'chiring"],at:{br:"2B"},ok:(n,e)=>!e("2B").on},{t:["Закройте кран под насосом","Nasos ostidagi kranni yoping"],at:{v:"2B:s1"},ok:n=>!n.open["2B:s1"]},{t:["Закройте кран над насосом","Nasos ustidagi kranni yoping"],at:{v:"2B:s2"},ok:n=>!n.open["2B:s2"]},{t:["Насос снимают: вода осталась в трубах","Nasos yechiladi: suv trubada qoldi"],at:{p:"pump:2B"},move:"pump:2B",sec:5,ok:(n,e,t)=>t.time()>5},{t:["Откройте оба крана","Ikkala kranni oching"],at:{v:"2B:s1"},ok:n=>n.open["2B:s1"]&&n.open["2B:s2"],also:"2B:s2"},{t:["Включите автомат «2 ЭТ. Б»","«2 ЭТ. Б» avtomatini yoqing"],at:{br:"2B"},ok:(n,e)=>e("2B").on}],end:["Насос заменён, систему не сливали","Nasos almashdi, tizimdan suv bo'shatilmadi"]},{k:"k2",live:n=>[`В дом ${Math.round(n.Ts)}°, на улице ${n.tout} °C`,`Uyga ${Math.round(n.Ts)}°, tashqarida ${n.tout} °C`],n:["Остановился котёл К2","К2 kotyoli to'xtadi"],c:["Работают К1 и К3: 64 кВт. Дому в мороз нужно 62 кВт, тепла хватает","К1 va К3 ishlayapti: 64 kVt. Uyga sovuqda 62 kVt kerak, issiqlik yetadi"],start:n=>{n.k2=!0,n.k2off=!1},steps:[{t:["Перезапустите К2: выключите и включите его автомат","К2 ni qayta ishga tushiring: avtomatini o'chirib, yoqing"],at:{br:"boiler2"},ok:(n,e)=>(e("boiler2").on||(n.k2off=!0),n.k2off&&e("boiler2").on?(n.k2=!1,!0):!1)}],end:["Каскад снова полный","Kaskad yana to'liq"]},{k:"cond",live:n=>[`Бак насоса полон на ${Math.round(n.lift*100)} %`,`Nasos baki ${Math.round(n.lift*100)} % to'ldi`],n:["Остановился насос конденсата","Kondensat nasosi to'xtadi"],c:["Выбило автомат CONLIFT: бак наполнится, и поплавок погасит котлы","CONLIFT avtomati o'chib qolgan: bak to'lsa, po'kak kotyollarni o'chiradi"],start:(n,e)=>{e("conlift").on=!1,n.lift=.6},steps:[{t:["Включите автомат CONLIFT в щите","Shchitda CONLIFT avtomatini yoqing"],at:{br:"conlift"},ok:(n,e)=>e("conlift").on},{t:["Насос откачивает конденсат в воронку","Nasos kondensatni voronkaga haydayapti"],at:{p:"conlift"},ok:n=>n.lift<.3}],end:["Бак пустой, котлы работают","Bak bo'shadi, kotyollar ishlayapti"]},{k:"mud",live:n=>[`Шлам ${Math.round(n.mud*100)} %`,`Shlam ${Math.round(n.mud*100)} %`],n:["Накопился шлам","Shlam yig'ildi"],c:["Магнитный сепаратор полон. Его промывают без остановки котлов","Magnitli separator to'lgan. U kotyollarni to'xtatmasdan yuviladi"],start:n=>{n.mud=1,n.flush=!1},steps:[{t:["Нажмите на DIRTMAG: магнит снимается, нижний слив открывается","DIRTMAG ni bosing: magniti olinadi, pastki slivi ochiladi"],at:{p:"dirtmag"},ok:n=>n.flush},{t:["Грязная вода уходит","Loyqa suv chiqyapti"],at:{p:"dirtmag"},ok:n=>n.mud<.04}],end:["Вода чистая, слив закрыт","Suv toza, slivi yopildi"],done:n=>{n.flush=!1}},{k:"power",live:n=>n.pw>1?["Вода в доме есть","Uyda suv bor"]:["Воды в доме нет","Uyda suv yo'q"],n:["Отключили свет","Svet o'chdi"],c:["Котлы и насосы стоят. Вода пойдёт давлением города","Kotyol va nasoslar to'xtadi. Suv shahar bosimi bilan keladi"],start:(n,e)=>{e("all").on=!1},steps:[{t:["Откройте байпас SCALA2: вода пойдёт мимо насоса","SCALA2 baypasini oching: suv nasos yonidan o'tadi"],at:{v:"byp"},ok:n=>n.open.byp},{t:["Свет дали: закройте байпас","Svet keldi: baypasni yoping"],at:{v:"byp"},ok:n=>!n.open.byp},{t:["Включите ВВОД в щите","Shchitda ВВОД ni yoqing"],at:{br:"all"},ok:(n,e)=>e("all").on}],end:["Всё снова работает","Hammasi yana ishlayapti"]}];function _f(){let n=null,e,t={},i,s=(a,c,l=.25)=>a.setTargetAtTime(c,n.currentTime,l),r=(a,c,l)=>{let u=n.createBufferSource();u.buffer=i,u.loop=!0;let h=n.createBiquadFilter();h.type=l,h.frequency.value=a,h.Q.value=c;let p=n.createGain();return p.gain.value=0,u.connect(h).connect(p).connect(e),u.start(),p},o=()=>{n=new(window.AudioContext||window.webkitAudioContext),e=n.createGain(),e.gain.value=0,e.connect(n.destination),i=n.createBuffer(1,n.sampleRate*3,n.sampleRate);let a=i.getChannelData(0),c=0;for(let u=0;u<a.length;u++)c=.97*c+.03*(Math.random()*2-1),a[u]=c*3+(Math.random()*2-1)*.25;let l=u=>{let h=n.createGain();return h.gain.value=0,h.connect(e),u.forEach(([p,m])=>{let g=n.createOscillator(),v=n.createGain();g.frequency.value=p,v.gain.value=m,g.connect(v).connect(h),g.start()}),h};t={pump:l([[98,.5],[196,.22],[294,.1],[592,.035]]),big:l([[147,.45],[294,.25],[441,.12]]),fire:r(300,.6,"lowpass"),water:r(1500,.7,"bandpass")}};return{on:!1,set(a){if(this.on=a,a&&!n)try{o()}catch{this.on=!1;return}n&&(a&&n.resume(),s(e.gain,a?.55:0,.12))},mix(a){if(n&&this.on)for(let c in a)s(t[c].gain,a[c])},click(a){if(!n||!this.on)return;let c=n.currentTime,l=n.createBufferSource(),u=n.createBiquadFilter(),h=n.createGain();l.buffer=i,u.type="bandpass",u.frequency.setValueAtTime(a?900:1500,c),u.frequency.linearRampToValueAtTime(a?1700:700,c+.22),u.Q.value=7,h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(1.5,c+.04),h.gain.linearRampToValueAtTime(.7,c+.2),h.gain.exponentialRampToValueAtTime(.001,c+.3),l.connect(u).connect(h).connect(e),l.start(c,Math.random()),l.stop(c+.32);let p=n.createOscillator(),m=n.createGain();p.frequency.setValueAtTime(190,c+.2),p.frequency.exponentialRampToValueAtTime(70,c+.28),m.gain.setValueAtTime(0,c),m.gain.setValueAtTime(.8,c+.2),m.gain.exponentialRampToValueAtTime(.001,c+.34),p.connect(m).connect(e),p.start(c),p.stop(c+.36)},beep(a=2){if(!(!n||!this.on))for(let c=0;c<a;c++){let l=n.currentTime+c*.24,u=n.createOscillator(),h=n.createGain();u.type="square",u.frequency.value=880,h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(.12,l+.01),h.gain.setValueAtTime(.12,l+.12),h.gain.linearRampToValueAtTime(0,l+.15),u.connect(h).connect(e),u.start(l),u.stop(l+.16)}}}}var ae=(n,e=document)=>e.querySelector(n),_n=2.1,Bn=5.85,_a=3,ux=5628390,qt=matchMedia("(pointer:coarse)").matches,$l=matchMedia("(prefers-reduced-motion:reduce)").matches,bt=sh.clamp,Ki=n=>new et(n),ht=(n,e,t)=>new V(n,e,t),qh={eq:["Оборудование","Jihozlar"],sys:["Системы и оборудование","Tizimlar va jihozlar"],sheet:["Лист альбома","Albom listi"],go:["Подойти","Yaqinlashish"],reset:["Сбросить","Asl holat"],ok:["Готово","Tayyor"],flow:["Вода","Suv"],iso:["Снаружи","Tashqaridan"],floor:["Под полом","Pol ichi"],look:["Отделка","Bezak"],more:["Ещё","Yana"],alarm:["Если авария","Avariya bo'lsa"],alarmD:["7 случаев и что делать","7 ta holat va nima qilish"],tout:["Мороз на улице","Tashqi harorat"],toutD:["Когда хватает одного котла","Qachon bitta kotyol yetadi"],meas:["Размер","Razmer"],measD:["Все размеры проекта и свой замер","Loyihadagi hamma razmer va o'lchash"],measX:["Убрать размеры","Razmerlarni yopish"],snd:["Звук","Ovoz"],sndD:["Насосы, горелки, вода","Nasos, gorelka, suv"],photo:["Фото","Foto"],photoD:["Снимок с логотипом","Logotipli surat"],skip:["Нажмите, чтобы пропустить","O'tkazib yuborish uchun bosing"],full:["На весь экран","To'liq ekran"],fullD:["Для показа на большом экране","Katta ekranda ko'rsatish uchun"],q0:["Качество: авто","Sifat: avto"],q1:["Качество: высокое","Sifat: yuqori"],q2:["Качество: лёгкое","Sifat: yengil"],qualD:["Если тормозит, выберите лёгкое","Sekin ishlasa, yengilga o'tkazing"],num:["Показать номера на приборах","Jihozlarda raqamlarni ko'rsatish"],tileT:["Плитка","Plitka"],rst:["Вернуть как было","Asl holatga qaytarish"],close:["Закрыть","Yopish"],valves:["Краны","Kranlar"],open:["открыт","ochiq"],use:["Назначение","Vazifasi"],savF:["Сохранить","Saqlash"],shut:["закрыт","yopiq"],doOpen:["Открыть","Ochish"],doShut:["Закрыть","Yopish"],cuts:["Перекрывает","Nimani yopadi"],now:["Сейчас","Hozir"],run:["работает","ishlayapti"],stop:["стоит","to'xtagan"],doOff:["Выключить","O'chirish"],doOn:["Включить","Yoqish"],flows:["идёт","oqyapti"],still:["не идёт","to'xtagan"],top:["Сверху","Tepasi"],bot:["Снизу","Pasti"],sid:["Сбоку","Yoni"],sid1:["С одной стороны","Bir yoni"],sid2:["С другой стороны","Ikkinchi yoni"],det:["Деталь","Detal"],wher:["Где стоит","Qayerda"],boil:["Котёл","Kotyol"],s:["От котлов","Kotyoldan"],r:["К котлам","Kotyolga"],hotw:["Горячая вода","Issiq suv"],pr:["Давление","Bosim"],mud:["Шлам","Shlam"],m3:["м³/ч","m³/soat"],bar:["бар","bar"],kw:["кВт","kVt"],КВ:["Конвекторы","Konvektorlar"],"ТП-1":["Пол 1 этажа","1-qavat poli"],"ТП-2":["Пол 2 этажа","2-qavat poli"],"ТП-3":["Пол 3 этажа","3-qavat poli"],"ТП-П":["Пол подвала","Podval poli"],heatW:["Нагреть бойлер","Boylerni isitish"],heating:["греется","isiyapti"],wash:["Промыть","Yuvish"],toutT:["Наружная температура","Tashqi harorat"],tout1:["работает котлов","kotyol ishlayapti"],short:["Не все котлы могут работать: вода холоднее графика","Hamma kotyol ishlay olmayapti: suv grafikdan sovuq"],enough:["Тепла хватает","Issiqlik yetarli"],fT:["Аварии и обслуживание","Avariyalar va xizmat"],step:["шаг","qadam"],where:["Показать место","Joyini ko'rsatish"],quit:["Закончить","Tugatish"],done:["Готово","Tayyor"],over:["Давление растёт: закройте кран подпитки","Bosim oshyapti: podpitka kranini yoping"],m1:["Размеры в мм. Подойдите ближе — их станет больше. Чтобы измерить самому, нажмите две точки.","Razmerlar mm da. Yaqinroq borsangiz, ko'proq chiqadi. O'zingiz o'lchash uchun ikki nuqtani bosing."],m2:["Нажмите вторую точку","Ikkinchi nuqtani bosing"],hor:["по горизонтали","gorizontal"],ver:["по вертикали","vertikal"],saveP:["Если файл не сохранился, удерживайте картинку пальцем","Fayl saqlanmasa, rasmni barmoq bilan bosib turing"],isotip:["Тяните — поворот, колесо — ближе. Вернуться внутрь: ещё раз «Снаружи».","Torting — aylanadi, g'ildirak — yaqinlashadi. Ichkariga qaytish: «Tashqaridan»ni yana bosing."],isotipm:["Палец — поворот, два пальца — ближе. Вернуться внутрь: ещё раз «Снаружи».","Barmoq — aylanadi, ikki barmoq — yaqinlashadi. Ichkariga qaytish: «Tashqaridan»ni yana bosing."],Al:["Свет","Chiroq"],Bl:["Неон под галькой","Tosh ostidagi neon"],Cl:["Вывеска","Yozuv"],own:["Свой цвет","O'z rangingiz"],tip:["Нажмите на кран, фитинг или прибор: появятся название и размер. Мышь — осмотр, W A S D — ходьба.","Kran, fiting yoki jihozni bosing: nomi va o'lchami chiqadi. Sichqoncha — atrofga qarash, W A S D — yurish."],tipm:["Нажмите на кран, фитинг или прибор: появятся название и размер. Палец — осмотр, джойстик — ходьба.","Kran, fiting yoki jihozni bosing: nomi va o'lchami chiqadi. Barmoq — atrofga qarash, joystik — yurish."],home:["Дом","Uy"],homeA:["Вернуться в дом","Uyga qaytish"],watp:["Вода в доме","Uyda suv"],g1:["1 этаж","1-etaj"],g2A:["2 этаж А","2-etaj A"],g2B:["2 этаж Б","2-etaj B"],cnd:["Конденсат","Kondensat"],full_:["бак полон","bak to'ldi"],tiles:[["Графит","Бетон","Мрамор"],["Grafit","Beton","Marmar"]]},dx=!1,st=0,ee=n=>qh[n][st],Jn=(n,e=2)=>n.toFixed(e).replace(".",","),xr={L:0,tile:1,q:0,A:{on:1,v:100,c:"#fffaf3"},B:{on:1,v:100,c:"#ffe3bf"},C:{on:1,v:100,c:"#c8ee33"}},su="zp-kot4b",fx=()=>{try{return!!localStorage.getItem(su)}catch{return!1}},it=structuredClone(xr);try{let n=JSON.parse(localStorage.getItem(su)||"null");if(n)for(let e in xr)typeof n[e]==typeof xr[e]&&(it[e]=typeof xr[e]=="object"?{...xr[e],...n[e]}:n[e])}catch{}fx()||(it.L=/^(uz|uzb)/i.test(navigator.language||"")?1:0);st=it.L?1:0;var Zl=/^#(ru|uz),(r|w)(?:,(-?[\d.]+),(-?[\d.]+),(-?[\d.]+))?$/.exec(location.hash);Zl&&(it.L=st=Zl[1]==="uz"?1:0);var Rr=()=>{try{localStorage.setItem(su,JSON.stringify(it))}catch{}},rt=ae("#c"),pt=new Cl({canvas:rt,antialias:!0,powerPreference:"high-performance"});Ge.tonemapping_pars_fragment=Ge.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
  color *= toneMappingExposure; float m = max(color.r, max(color.g, color.b)); if (m < 1e-5) return color; float t = m * (1. + m / 30.) / (1. + m), l = dot(color, vec3(.2126, .7152, .0722)) / m; vec3 o = color * (t / m); o = mix(vec3(l * t), o, 1.12);
  o = pow(max(o, 0.), vec3(1.22)) * 1.07; return clamp(mix(o, vec3(t), 1. - 1. / (.07 * max(0., m - 1.) + 1.)), 0., 1.); }`);pt.toneMapping=Vo;pt.toneMappingExposure=1;pt.info.autoReset=!0;var xt=new Jr;xt.background=Ki("#05080d");var Ie=new Zt(64,1,.03,30);Ie.rotation.order="YXZ";var Ta=Math.min(devicePixelRatio||1,qt?1.75:2),Kl=!qt,ot=!0,Ir=(n,e,t,i,s)=>{let r=new ea(s,n,e,t,i);return r.needsUpdate=!0,r},kl=new Uint8Array(256).fill(255),Vf=Ir(256,1,cr,An,kl),Ai=new Float32Array(256*8),Gf=Ir(256,2,Kt,hn,Ai),Sr=new Float32Array(512),ru=Ir(64,2,Kt,hn,Sr),Li=!1,Oe=n=>({value:n}),Ee={tPal:Oe(null),tLM:Oe(null),uA:Oe(Ki("#000")),uB:Oe(Ki("#000")),uC:Oe(Ki("#000")),uRef:Oe(1),uTy:Oe(ht(.33,.05,.1)),uHi:Oe(-1),uSys:Oe(0),uPulse:Oe(Ki("#000")),uT:Oe(0),uFl:Oe(0),uAny:Oe(0),tVis:Oe(Vf),tW:Oe(Gf),tV:Oe(ru),uMn:Oe(ht()),uSc:Oe(1),uIy:Oe(1),uOn:{value:new ke(1,1)},uAc:Oe(0),uAs:Oe(0),uAr:Oe(0),uTk:Oe(59),uTb:Oe(77),uTs:Oe(75),uTr:Oe(59),uMv:Oe(-1),uMvD:Oe(ht()),tObj:Oe(null),uDet:Oe(0),uHoP:Oe(.3),uAmb:Oe(ht()),tDL:Oe(null),uLz:Oe(.07),uSysC:Oe(Ch.map(n=>Ki(n?n.c:"#000"))),uGlass:Oe(0),tMir:Oe(null),uMir:Oe(new It),uMirK:Oe(0),uEnv:Oe(0),uFr:Oe(1)},oc="vec3 bk = @.r * uA + @.g * uB + @.b * uC + uAmb; irradiance += bk * PI; iblIrradiance = vec3(0.); radiance *= clamp((bk.r + bk.g + bk.b) / uRef, .22, 1.35) * uFr;",_r=(()=>{let n="uniform vec4 uGl[3]; uniform vec3 uGc; vec3 glow(vec3 p, vec3 n) { vec3 s = vec3(0.); for (int i = 0; i < 3; i++) { vec3 l = uGl[i].xyz - p; float d = dot(l, l); s += uGc * (uGl[i].w * max(dot(n, l) / sqrt(d + 1e-5), 0.) / (d + .10)); } return s; }",e="float fb = vT > 0. && f1.y > 0. ? (vT - f1.x) / f1.y : (vWP.y - f0.y) / f0.z, fm = vT > 0. && f1.y > 0. ? f1.z : f0.w, fe = f0.x * (1. + fm) - fb - fm * h3(floor(vWP * 95.) + 3.);";return{lightH:n,at:e,gearV:" { vec4 f0 = texelFetch(tFm, ivec2(int(aX.y + .5), 0), 0); if (f0.x <= 0.) gl_Position = vec4(0., 0., -2., 1.); }",head:`uniform sampler2D tFm; uniform float uWf, uWg, uWh; ${n}`,gear0:`vec4 f0 = texelFetch(tFm, ivec2(int(vI.x + .5), 0), 0), f1 = texelFetch(tFm, ivec2(int(vI.x + .5), 1), 0); float fedge = 0.; if (f0.x < 1.) { ${e.replaceAll("vT","FT")} if (fe < 0.) discard; fedge = smoothstep(max(fm, .02) * 1.1, 0., fe) * (1. - f1.w); }`,gear1:"if (uWf < 90.) { vec4 f2 = texelFetch(tFm, ivec2(pi, 2), 0); float wq = pi == GS ? (vWP.y > .97 ? uWg - (vWP.x - 1.02) / 1.7 : uWh - (2.72 - vWP.x) / 1.7) : (uWf - vT - (abs(sId - 2.) < .5 ? f2.y : f2.x)) * .5, wk = smoothstep(0., .08, wq), wh = smoothstep(.35, 0., wq) * wk; diffuseColor.rgb = mix(dif0, diffuseColor.rgb, wk); wem = wem * wk * (1. + 1.6 * wh); wm *= wk; gl *= wk; } diffuseColor.rgb *= 1. - f1.w;",gear2:"totalEmissiveRadiance += vec3(.56, .84, .07) * (fedge * fedge * 4.2);"}})(),Wf=`attribute vec2 aN; attribute vec4 aX; uniform sampler2D tV, tVis; uniform vec3 uMn, uMvD; uniform float uSc, uMv, uAny; ${Uh} ${Fh}`,px=n=>`if (uAny > .5 && ${n}) gl_Position = vec4(0., 0., -2., 1.);`,Xh="texelFetch(tVis, ivec2(int(aX.y + .5), 0), 0).r",qf="vec3 objectNormal = octD(aN); float hn = step(127.5, aX.w), vId = aX.w - 128. * hn; vec4 va = vec4(0.), vb = vec4(0.); if (vId > .5) { va = texelFetch(tV, ivec2(int(vId + .5), 0), 0); vb = texelFetch(tV, ivec2(int(vId + .5), 1), 0); if (hn > .5) objectNormal = rotA(objectNormal, vb.xyz, va.w); }",Xf="if (hn > .5) { vec3 w0 = position * uSc + uMn - va.xyz; transformed = (rotA(w0, vb.xyz, va.w) + va.xyz - uMn) / uSc; } if (abs(aX.y - uMv) < .5) transformed += uMvD / uSc;",mx=`attribute vec2 aN; attribute vec4 aV, iR0, iR1, iR2, iA; uniform sampler2D tV, tVis, tDL; uniform vec3 uMvD; uniform float uMv, uAny; ${Uh} ${Fh}`,gx="vec3 p0 = vec3(dot(iR0.xyz, position) + iR0.w, dot(iR1.xyz, position) + iR1.w, dot(iR2.xyz, position) + iR2.w), n0 = octD(aN), nL = normalize(vec3(dot(iR0.xyz, n0), dot(iR1.xyz, n0), dot(iR2.xyz, n0))), objectNormal = nL; float hn = iA.z > .5 ? mod(aV.y, 2.) : 0., vId = iA.z; vec4 va = vec4(0.), vb = vec4(0.); if (vId > .5) { va = texelFetch(tV, ivec2(int(vId + .5), 0), 0); vb = texelFetch(tV, ivec2(int(vId + .5), 1), 0); if (hn > .5) objectNormal = rotA(objectNormal, vb.xyz, va.w); }",vx="vec3 transformed = p0; if (hn > .5) transformed = rotA(p0 - va.xyz, vb.xyz, va.w) + va.xyz; if (abs(iA.x - uMv) < .5) transformed += uMvD;",_x="int ri = int(iA.w + .5); vec4 q7 = texelFetch(tDL, ivec2(7, ri), 0), q8 = texelFetch(tDL, ivec2(8, ri), 0); vec3 dq = clamp((p0 - q7.xyz) / q7.w, -1.3, 1.3); vB = max(vec3(0.), texelFetch(tDL, ivec2(0, ri), 0).rgb + texelFetch(tDL, ivec2(1, ri), 0).rgb * nL.x + texelFetch(tDL, ivec2(2, ri), 0).rgb * nL.y + texelFetch(tDL, ivec2(3, ri), 0).rgb * nL.z + texelFetch(tDL, ivec2(4, ri), 0).rgb * dq.x + texelFetch(tDL, ivec2(5, ri), 0).rgb * dq.y + texelFetch(tDL, ivec2(6, ri), 0).rgb * dq.z) * (aV.z / 200.); vT = aV.y > 1.5 ? 0. : max(0., q8.x + dot(q8.yzw, dq)); int mi = int(aV.x + .5); vC = texelFetch(tPal, ivec2(mi, 0), 0); vD = texelFetch(tPal, ivec2(mi, 1), 0); vI = vec3(iA.x, aV.y > 1.5 ? 0. : iA.y, vb.w); int oi = int(texelFetch(tDL, ivec2(0, ri), 0).a + .5); float ob = texelFetch(tObj, ivec2(oi & 63, oi >> 6), 0).r * 255.; ",Yf="vI.z += uHoP * step(50., ob) * (1. - step(150., ob) + step(230., ob));",xx="int oi = int(aT.y * 65535. + .5); float ob = texelFetch(tObj, ivec2(oi & 63, oi >> 6), 0).r * 255.; "+Yf+" if (uDet > .5 && ob > 150.) gl_Position = vec4(0., 0., -2., 1.);";function Yh(n,e,t){let i=new Wi({side:tn,map:n||null});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,Ee),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      ${t?mx:Wf+" attribute vec3 aB; attribute vec2 aT; uniform float uDet;"} uniform sampler2D tObj; uniform float uHoP; uniform sampler2D tPal; varying vec3 vB, vWP, vNW; varying float vT; flat varying vec4 vC; flat varying vec4 vD; flat varying vec3 vI;`).replace("#include <beginnormal_vertex>",t?gx:qf).replace("#include <begin_vertex>",t?`${vx} vWP = transformed; vNW = objectNormal; ${_x} ${Yf}`:`#include <begin_vertex>
      ${Xf} vWP = transformed * uSc + uMn; vNW = objectNormal; vB = aB * aB; vT = aT.x * 65.535; int mi = int(aX.x + .5); vC = texelFetch(tPal, ivec2(mi, 0), 0); vD = texelFetch(tPal, ivec2(mi, 1), 0); vI = vec3(aX.y, aX.z, vb.w);`).replace("#include <project_vertex>",`#include <project_vertex>
`+px((t?Xh.replace("aX.y","iA.x"):Xh)+" < .7")+(t||n?"":xx)+(e?_r.gearV:"")),e&&(s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform sampler2D tFm;`)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      #define GS ${kn.coll??250}
      uniform vec3 uAmb, uA, uB, uC, uPulse; uniform vec3 uSysC[9]; uniform float uRef, uFr, uHi, uSys, uT, uEnv, uFl, uIy, uAc, uAs, uAr, uTk, uTb, uTs, uTr; uniform vec2 uOn; uniform sampler2D tVis, tW; varying vec3 vB, vWP, vNW; varying float vT; flat varying vec4 vC; flat varying vec4 vD; flat varying vec3 vI; ${pf} ${e?_r.head:""}`).replace("#include <color_fragment>",`${e?_r.gear0.replaceAll("FT",n?"0.":"vT"):""} ${n?"":"diffuseColor.rgb = vC.rgb;"} ${e?"vec3 dif0 = diffuseColor.rgb;":""}
      ${n?"float wm = 0., gl = 0., sId = 0.; vec3 wem = vec3(0.); int pi = int(vI.x + .5);":mf}
      ${e&&!n?_r.gear1:""}
      float hit = uSys > .5 ? step(abs(sId - uSys), .5) : 0., gy = dot(diffuseColor.rgb, vec3(.3, .59, .11));
      if (uSys > .5 && hit < .5) { diffuseColor.rgb = mix(diffuseColor.rgb, vec3(gy), .8) * .4; wem *= .06; }
      if (uEnv > .5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(gy), .8);`).replace("#include <roughnessmap_fragment>",`float roughnessFactor = ${n?".3":"mix(vC.a * (1. - .2 * vD.x), .09, wm)"};`).replace("#include <metalnessmap_fragment>",`float metalnessFactor = ${n?"0.":"vD.x * (1. - wm)"};`).replace("#include <emissivemap_fragment>",`${n?"":"totalEmissiveRadiance = vD.yzw * .6 + wem;"}
      totalEmissiveRadiance += hit * uSysC[int(sId + .5)] * .2 * (1. - wm); if (abs(vI.x - uHi) < .5) { float rim = 1. - abs(dot(normal, normalize(vViewPosition))); totalEmissiveRadiance += uPulse * (.16 + 2.4 * rim * rim); }
      if (vI.z > 0.) totalEmissiveRadiance += vec3(.50, .74, .05) * vI.z; ${e?_r.gear2:""}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
`+oc.replaceAll("@","vB")+(n?"":" radiance *= 1. + .75 * metalnessFactor;")+(e?" irradiance += glow(vWP, normalize(vNW)) * PI;":""))},i.customProgramCacheKey=()=>"gear"+(n?1:0)+(e?"f":"")+(t?"i":""),i}function lc(n,e,t,i){let s=new Wi({map:n,roughness:e,metalness:0});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,Ee),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aL; varying vec2 vL; varying vec4 vM; uniform mat4 uMir;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL = aL; vM = uMir * vec4(position, 1.);`+(i?" vFp = position; vFn = normal;":"")),i&&(r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vFp, vFn;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFp, vFn; `+_r.lightH)),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uAmb, uA, uB, uC; uniform float uRef, uFr, uGlass, uMirK; uniform sampler2D tLM, tMir; varying vec2 vL; varying vec4 vM;`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
vec3 lm = texture2D(tLM, vL).rgb; lm *= lm;`+oc.replaceAll("@","lm")+(i?" irradiance += glow(vFp, vFn) * PI;":"")+(t?" if (uMirK > 0.) { vec2 mu = vM.xy / vM.w; float ca = clamp(dot(geometryNormal, geometryViewDir), 0., 1.), st = smoothstep(.34, .74, ca); vec3 mr = texture2D(tMir, mu, 1.6 + st * 1.4).rgb * .6 + texture2D(tMir, mu, 3.2 + st * 1.6).rgb * .4; radiance = mix(radiance, mr, uMirK * mix(1., .22, st)); }":"")).replace("#include <opaque_fragment>",t?`diffuseColor.a = mix(1., .3, uGlass);
#include <opaque_fragment>`:"#include <opaque_fragment>")},s.customProgramCacheKey=()=>"shell"+(t?1:0)+(i?"f":""),s}var $f=n=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(n);let e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t},Jl=async n=>new Uint8Array(await new Response(new Blob([typeof n=="string"?$f(n):n]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());function yx(n,e,t){let i=e.nv,s=0,r=new Nt,o=(g,v,d,f)=>{for(let w=0;w<v;w++){let S=0,x=s,T=s+i;for(let E=0;E<i;E++){let R=n[x+E]|n[T+E]<<8;S+=R>>>1^-(R&1),g[E*d+w]=f(S)}s+=2*i}},a=new Uint16Array(i*4),c=new Int16Array(i*2),l=new Uint8Array(i*4),u=new Uint8Array(i*4);o(a,3,4,g=>g&65535),o(c,2,2,g=>(g=g<<16>>16,bt(g*32,-32767,32767)));for(let g=0;g<3;g++,s+=i)for(let v=0;v<i;v++)l[v*4+g]=n[s+v];for(let g=0;g<3;g++,s+=i){let v=0;for(let d=0;d<i;d++)v=v+n[s+d]&255,u[d*4+g]=v}if(t){let g=new Uint16Array(i*2);o(g,2,2,d=>d&65535),r.setAttribute("uv",new ft(g,2,!0));let v=new Uint16Array(i*2);o(v,1,2,d=>d&65535);for(let d=0;d<i;d++)v[d*2+1]=v[d*2],v[d*2]=0;r.setAttribute("aT",new ft(v,2,!0))}else{let g=new Uint16Array(i*2);o(g,2,2,v=>v&65535),r.setAttribute("aT",new ft(g,2,!0));for(let v=0;v<i;v++)l[v*4+3]=n[s+v];s+=i}let h=e.nt*3,p=new Uint32Array(h),m=0;for(let g=0;g<h;g++){let v=n[s++],d=v&127,f=7;for(;v&128;)v=n[s++],d|=(v&127)<<f,f+=7;p[g]=m-d,d===0&&m++}return r.setAttribute("position",new ft(a,4,!0)),r.setAttribute("aN",new ft(c,2,!0)),r.setAttribute("aX",new ft(l,4,!1)),r.setAttribute("aB",new ft(u,4,!0)),r.setIndex(new ft(p,1)),{g:r,P:a,I:p}}var Di=new Ut,Zf=new Ut,ts=new Ut,zn=new Ut;xt.add(Zf,Di,ts,zn);var pe,kn={},Mx=n=>{let e=new Nt;for(let t in n.attributes)e.setAttribute(t,n.attributes[t]);return e.setIndex(n.index),e};function xf(n,e,t,i){let{g:s,P:r,I:o}=yx(n,e,i),a=(c,l,u)=>{let h=new Je(c,l);return h.scale.setScalar(pe.sc),h.position.set(...pe.mn),h.updateMatrixWorld(),h.matrixAutoUpdate=!1,u.add(h),h};for(let[c,l,u]of e.g){let h=Mx(s);h.setDrawRange(l,u);let p=new Xn,m=ht();for(let g=l;g<l+u;g+=5){let v=o[g]*4;m.set(r[v]/65535,r[v+1]/65535,r[v+2]/65535),p.expandByPoint(m)}h.boundingBox=p,h.boundingSphere=p.getBoundingSphere(new ti),h.boundingSphere.radius+=.06,a(h,t,c===0?Di:Zf)}}var jl=(n,e)=>new Promise((t,i)=>new aa().load(n,s=>{e&&e(s),t(s)},void 0,i)),H;async function bx(){let n=ae("#load i"),e=await fetch("./m.bin?v=7db873bd39"),t=e.body.getReader(),i=[],s=0,r=Math.max(+e.headers.get("content-length")||0,ux);for(;;){let{done:f,value:w}=await t.read();if(f)break;i.push(w),s+=w.length,n.style.width=Math.min(90,s/r*90)+"%"}let[o,a,c]=await Ey(new Uint8Array(await new Blob(i).arrayBuffer()));pe=o,pe.parts.forEach((f,w)=>kn[f]=w),Ee.uMn.value.set(...pe.mn),Ee.uSc.value=pe.sc,H=ff(pe.valves,jn);let l=pe.pal.length,u=new Float32Array(l*8);pe.pal.forEach((f,w)=>{u.set([f[0],f[1],f[2],f[3]],w*4),u.set([f[4],f[5],f[6],f[7]],(l+w)*4)}),Ee.tPal.value=Ir(l,2,Kt,hn,u);let h=f=>{f.colorSpace=zt,f.anisotropy=8},[p,m]=await Promise.all([jl("./atlas.jpg?v=7db873bd39",h),jl("./lm.png?v=7db873bd39",f=>{f.flipY=!1,f.generateMipmaps=!1,f.minFilter=pn,f.colorSpace=Zn})]);Ee.tLM.value=m;let[g,v]=await Promise.all([Jl(a),Jl(c)]);n.style.width="95%",xf(g,pe.A,Yh(),!1),xf(v,pe.T,Yh(p),!0),pe.A.z=pe.T.z=null;let d=$f(pe.free.b);au=f=>d[f>>3]>>7-(f&7)&1}var au=()=>1,Oh=(n,e)=>{let t=Math.floor((n-pe.free.x0)/.05),i=Math.floor((-e-pe.free.y0)/.05);return t>=0&&i>=0&&t<pe.free.w&&i<pe.free.h&&au(i*pe.free.w+t)},yf=2.4,Qi=lc(null,.34),Er=lc(null,.3,1),Ql=lc(null,.9);Ql.color.set("#16181b");Er.transparent=!0;var Mf=[];function gr(n,e,t,i,s,r,o,a=[]){let c=[...new Set([0,s,...a.flatMap(I=>[I[0],I[1]])])].sort((I,_)=>I-_),l=[...new Set([0,r,...a.flatMap(I=>[I[2],I[3]])])].sort((I,_)=>I-_),u=[],h=[],p=[],m=[],g=[],[v,d,f,w]=pe.lm[n],[S,x]=pe.lm.size,T=ht(...t).cross(ht(...i));for(let I=0;I+1<c.length;I++)for(let _=0;_+1<l.length;_++){let M=c[I],C=c[I+1],U=l[_],N=l[_+1];if(a.some(P=>M>=P[0]-1e-6&&C<=P[1]+1e-6&&U>=P[2]-1e-6&&N<=P[3]+1e-6))continue;let k=u.length/3;for(let[P,B]of[[M,U],[C,U],[C,N],[M,N]])u.push(e[0]+t[0]*P+i[0]*B,e[1]+t[1]*P+i[1]*B,e[2]+t[2]*P+i[2]*B),h.push(P/yf,B/yf),p.push((v+.5+P/s*(f-1))/S,(d+.5+(1-B/r)*(w-1))/x),g.push(T.x,T.y,T.z);m.push(k,k+1,k+2,k,k+2,k+3)}let E=new Nt;E.setAttribute("position",new _t(u,3)),E.setAttribute("normal",new _t(g,3)),E.setAttribute("uv",new _t(h,2)),E.setAttribute("aL",new _t(p,2)),E.setIndex(m);let R=new Je(E,o);return xt.add(R),R}var Ht=(n,e=.6,t=0,i=null)=>{let s=new Wi({color:n,roughness:e,metalness:t,map:i});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,Ee),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uAmb, uA, uB, uC, uTy; uniform float uRef, uFr;`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
vec3 wn = inverseTransformDirection(normal, viewMatrix), fl = uTy * (.84 + .3 * wn.y + .1 * abs(wn.z) - .06 * abs(wn.x));`+oc.replaceAll("@","fl"))},s.customProgramCacheKey=()=>"flat",s},On=(n,e,t,i,s,r,o,a=xt)=>{let c=new Je(new bi(n,e,t),i);return c.position.set(s,r,o),a.add(c),c},Aa,ec={visible:!0},Sx=lc(null,.85);Sx.color.set("#dcdad4");var Kf=new Ft,$h=Ht("#101214",.42,.2),jb=new Ft,Ra=new Ft({transparent:!0,depthWrite:!1}),Ca=new Ft({transparent:!0,blending:la,depthWrite:!1});function Ex(){let n=[4.35,5.35,0,2.1],e=[[2.25,3.4,1.73,2.58],[.44,1.59,1.73,2.58]];Aa=gr("floor",[0,0,0],[1,0,0],[0,0,-1],_n,Bn,Er),zn.add(gr("ceil",[0,_a,-Bn],[1,0,0],[0,0,1],_n,Bn,Ql)),gr("W",[0,0,0],[0,0,-1],[0,1,0],Bn,_a,Qi,[n,...e]),gr("E",[_n,0,-Bn],[0,0,1],[0,1,0],Bn,_a,Qi),gr("S",[_n,0,0],[-1,0,0],[0,1,0],_n,_a,Qi),gr("N",[0,0,-Bn],[1,0,0],[0,1,0],_n,_a,Qi);let t=Ht("#cfccc5",.8),i=Ht("#8b8984",.5),s=Ht("#eceeef",.38),r=Ht("#2c3136",.45),o=Ht("#3f464e",.5),a=Ht("#c9ced3",.25,1),c=Ht("#9da2a6",.35,1),l=(_,M,C,U,N,k,P,B=ts)=>On(U-C,k-N,M-_,P,(C+U)/2,(N+k)/2,-(_+M)/2,B);{let[_,M,,C]=n;l(_-.004,_,-.19,0,0,C,i),l(M,M+.004,-.19,0,0,C,i),l(_,M,-.19,0,C,C+.004,i),l(_,M,-.3,0,-.012,-.001,i),l(_,_+.05,-.29,-.19,0,C,r),l(M-.05,M,-.29,-.19,0,C,r),l(_+.05,M-.05,-.29,-.19,C-.05,C,r),l(_+.038,M-.038,-.262,-.205,.014,C-.038,o);for(let U of[.56,1.54])l(_+.13,M-.13,-.205,-.2035,U,U+.008,r);l(_+.09,_+.13,-.205,-.197,.9,1.13,a),l(_+.101,_+.119,-.197,-.15,1.031,1.049,a),l(_+.101,_+.233,-.162,-.146,1.031,1.049,a);for(let U of[.28,1,1.72])l(M-.056,M-.042,-.205,-.186,U,U+.11,a);l(_+.05,M-.05,-.29,-.19,0,.012,c)}let u=new Ft({map:Pa(320,224,_=>{let M=_.createImageData(320,224),C=(N,k)=>{let P=Math.sin(N*127.1+k*311.7)*43758.5453;return P-Math.floor(P)},U=(N,k)=>{let P=Math.floor(N),B=Math.floor(k),W=(N-P)**2*(3-2*(N-P)),D=(k-B)**2*(3-2*(k-B));return(C(P,B)*(1-W)+C(P+1,B)*W)*(1-D)+(C(P,B+1)*(1-W)+C(P+1,B+1)*W)*D};for(let N=0;N<224;N++)for(let k=0;k<320;k++){let P=0,B=.5,W=1;for(let Ze=0;Ze<5;Ze++)P+=B*U(k/78*W+3.1,N/40*W+7.7),B*=.5,W*=2.07;let D=N/224,Y=bt((P-.47)/.24,0,1),re=Y*Y*(3-2*Y)*.86,fe=(N*320+k)*4,De=1-.1*bt((P-.62)*4,0,1);[[104,196],[152,219],[205,238]].forEach(([Ze,ut],Qe)=>{M.data[fe+Qe]=(Ze+(ut-Ze)*D)*(1-re)+(250-Qe*-2)*De*re}),M.data[fe+3]=255}_.putImageData(M,0,0)}),toneMapped:!1});for(let[_,M,C,U]of e){l(_-.004,_,-.13,0,C,U,t),l(M,M+.004,-.13,0,C,U,t),l(_,M,-.13,0,U,U+.004,t),l(_-.03,M+.03,-.13,.025,C-.02,C,s);let N=.06,k=-.2,P=-.13;for(let[Ze,ut,Qe,K]of[[_,_+N,C,U],[M-N,M,C,U],[_+N,M-N,C,C+N],[_+N,M-N,U-N,U]])l(Ze,ut,k,P,Qe,K,s);let B=_+N-.014,W=M-N+.014,D=C+N-.014,Y=U-N+.014,re=.058;for(let[Ze,ut,Qe,K]of[[B,B+re,D,Y],[W-re,W,D,Y],[B+re,W-re,D,D+re],[B+re,W-re,Y-re,Y]])l(Ze,ut,-.188,-.116,Qe,K,s);let fe=(D+Y)/2;l(B+.014,B+.044,-.116,-.107,fe-.035,fe+.035,s),l(B+.02,B+.038,-.107,-.082,fe-.012,fe+.012,s),l(B+.02,B+.038,-.094,-.08,fe-.118,fe+.01,s);let De=new Je(new mn(M-_,U-C),u);De.rotation.y=Math.PI/2,De.position.set(-.19,(C+U)/2,-(_+M)/2),ts.add(De)}Bx();let h=ae("#load path").getAttribute("d"),[p,m,g,v]=ae("#load svg").getAttribute("viewBox").split(" ").map(Number),d=document.createElement("canvas");d.width=2048,d.height=448;let f=d.getContext("2d"),w=1640/g;f.translate(204,224-v*w/2),f.scale(w,w),f.translate(-p,-m);let S=new Path2D(h),x=document.createElement("canvas");x.width=1024,x.height=448;let T=x.getContext("2d");f.fillStyle="#fff",f.fill(S,"evenodd"),Hl=d,T.filter="blur(26px)",T.drawImage(d,102,112,820,224),T.filter="blur(9px)",T.globalAlpha=.6,T.drawImage(d,102,112,820,224);let E=_=>{let M=new Si(_);return M.colorSpace=zt,M.anisotropy=8,M};Ra.map=E(d),Ca.map=E(x);let R=new Je(new mn(1.5,.328),Ra),I=new Je(new mn(1.87,.657),Ca);for(let[_,M]of[[R,_n-.035],[I,_n-.02]])_.rotation.y=-Math.PI/2,_.position.set(M,1.83,-4.85),zn.add(_);R.renderOrder=3,I.renderOrder=2,yr=new Je(new mn(_n+1.8,Bn+1.6),new Ft({color:"#0a1018"})),yr.rotation.x=-Math.PI/2,yr.position.set(_n/2,-.42,-Bn/2),Di.add(yr),Di.visible=!1}var Jf=[];function Tx(){for(let n of[.25,.7,1.15]){let e=document.createElement("canvas");e.width=384,e.height=112;let t=new Si(e);t.colorSpace=zt,t.anisotropy=8;let i=new Je(new mn(.108,.0315),new Ft({map:t,transparent:!0,depthWrite:!1,toneMapped:!1}));i.rotation.y=Math.PI,i.position.set(n,1.4155,-.4265),i.renderOrder=4,xt.add(i),Jf.push({c:e,x:t,m:i,s:""})}}function wx(){Jf.forEach((n,e)=>{let t=H.on("")&&H.on("boiler"+(e+1)),i=H.run[e],s=t&&(H.p<.8||H.high||H.k2&&e===1),r=Math.round(H.load===e+1?H.TL:H.Tb),o=t?s?"E":r+(i?"f":"-"):"";if(o===n.s)return;n.s=o;let a=n.c.getContext("2d");a.clearRect(0,0,384,112),a.textBaseline="middle",a.fillStyle=s?"#ff5a4a":"#f4f8ff",a.font="600 84px Inter,Arial",a.textAlign="center",t&&a.fillText(s?"F"+(H.p<.8?"05":H.high?"29":"4"):r+"°",192,60),i&&!s&&(a.fillStyle="#ff9a3d",a.beginPath(),a.moveTo(318,92),a.bezierCurveTo(284,92,286,58,306,42),a.bezierCurveTo(306,56,316,54,316,40),a.bezierCurveTo(316,28,312,22,308,16),a.bezierCurveTo(338,28,352,56,346,72),a.bezierCurveTo(342,86,332,92,318,92),a.fill()),n.x.needsUpdate=!0,Li=!0})}var Hl=null,yr=null;var ou=new Ut;ou.visible=!1;xt.add(ou);async function jf(n){it.tile=n,Rr(),document.querySelectorAll("#look .tl button").forEach((t,i)=>t.setAttribute("aria-pressed",i===n));let e=t=>{t.colorSpace=zt,t.wrapS=t.wrapT=Zs,t.anisotropy=8};Mf[n]||=await jl(`./tile${n}.jpg`,e),it.tile===n&&(Qi.map=Mf[n],Qi.color.setScalar([1,.5,.8][n]),Qi.roughness=[.34,.55,.16][n],Er.map||(Er.map=await jl("./floor.jpg",e)),Qi.needsUpdate=Er.needsUpdate=!0,cu())}var vn=new Ut,Es=new Ut,Zh=[],Ma=0,Ia=0,jn=[["ВВОД","all"],["КОТЁЛ 1","boiler1"],["КОТЁЛ 2","boiler2"],["КОТЁЛ 3","boiler3"],["1 ЭТАЖ","1"],["2 ЭТ. А","2A"],["2 ЭТ. Б","2B"],["ГВС ЦИРК.","circ"],["SCALA2","scala"],["CONLIFT","conlift"],["АВТОМ.",""],["РОЗЕТКИ","sock"],["РЕЗЕРВ","res"],["СВЕТ","A"]].map(([n,e])=>({n,k:e,on:!0})),Vl=[],Pa=(n,e,t)=>{let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));let s=new Si(i);return s.colorSpace=zt,s.anisotropy=8,s};function Ax(){vn.position.set(0,1.6,-3.98),vn.rotation.y=Math.PI/2,xt.add(vn);let n=.3,e=.4,t=.12,i=Ht("#eef0ef",.4),s=Ht("#c9cdd0",.5);On(n,e,.006,s,0,0,.004,vn);for(let g of[-1,1])On(.006,e,t,i,g*(n/2-.003),0,t/2,vn),On(n,.006,t,i,0,g*(e/2-.003),t/2,vn);let r=Ht("#aab1b7",.35,1),o=Ht("#f3f4f2",.35),a=Ht("#22272c",.45),c=Ht("#c8372d",.4),l=()=>Ht("#fff",.6,0,Pa(1024,256,g=>{g.fillStyle="#fff",g.fillRect(0,0,1024,256),g.fillStyle="#1b2433",g.font="600 25px Inter,Arial",g.textAlign="center",jn.forEach((v,d)=>{let f=73+d%7*146,w=d<7?72:200;v.n.split(" ").forEach((S,x,T)=>g.fillText(S,f,w+x*30-(T.length-1)*12))})}));for(let g=0;g<2;g++){let v=g?-.085:.085;On(.27,.035,.008,r,0,v,.03,vn);let d=new Je(new mn(.262,.03),l());d.material.map.repeat.set(1,.5),d.material.map.offset.set(0,g?0:.5),d.position.set(0,v-.06,.083),vn.add(d);for(let f=0;f<7;f++){let w=jn[g*7+f],S=-.1123+f*.03743;On(.034,.085,.05,o,S,v,.055,vn),On(.026,.032,.004,s,S,v,.081,vn);let x=new Ut;x.position.set(S,v,.08);let T=On(.018,.014,.022,g*7+f?a:c,0,0,.01,x);x.rotation.x=-.5,vn.add(x),w.lever=x;let E=On(.036,.1,.045,new Ft({visible:!1}),S,v,.08,vn);E.userData={br:g*7+f},Zh.push(E)}}Es.position.set(-n/2,0,t),vn.add(Es);let u=Ht("#fff",.38,0,Pa(600,760,g=>{g.fillStyle="#eef0ef",g.fillRect(0,0,600,760),g.strokeStyle="#b9bfc4",g.lineWidth=5,g.strokeRect(24,24,552,712),g.fillStyle="#1b2433",g.font="700 76px Inter,Arial",g.textAlign="center",g.fillText("ЩУ",300,190),g.font="500 26px Inter,Arial",g.fillStyle="#6b7685",g.fillText("котлы · насосы · вода",300,246)})),h=On(n,e,.006,i,n/2,0,.003,Es),p=new Je(new mn(n-.004,e-.004),u);p.position.set(n/2,0,.0065),Es.add(p);let m=new Je(new $n(.009,.009,.006,24),Ht("#33383d",.4));m.rotation.x=Math.PI/2,m.position.set(n-.03,0,.009),Es.add(m),["#2fe36b","#ff3b30","#ffc02e"].forEach((g,v)=>{let d=new Ft({color:g}),f=new Je(new $n(.008,.008,.006,24),d);f.rotation.x=Math.PI/2,f.position.set(n/2-.04+v*.04,-.01,.009),Es.add(f),Vl.push(d)}),h.userData=p.userData={door:1},Zh.push(h)}var bf={},Qf=[];function Rx(){let n=Ht("#040506",.1,0);for(let[e,t]of[["1",1.969],["2A",2.269],["2B",2.569]]){let i=document.createElement("canvas");i.width=i.height=512;let s=new Si(i);s.colorSpace=zt,s.anisotropy=8;let r=new Je(new Ei(.0402,56),n),o=new Je(new Ei(.0398,56),new Ft({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}));for(let[a,c]of[[r,1.7816],[o,1.7813]])a.rotation.y=-Math.PI/2,a.position.set(c,1.51,-t),xt.add(a);o.renderOrder=4,Qf.push({g:e,c:i,x:s,m:o,s:null})}}function Cx(){for(let n of Qf){let e=H.on(n.g),t=H.f[n.g]*Zi[n.g],i=e?t.toFixed(1):"";if(i===n.s)continue;n.s=i;let s=n.c.getContext("2d"),r=(o,a,c,l,u,h=600,p="center")=>{s.font=`${h} ${l}px Inter,Arial`,s.textAlign=p,s.fillStyle=u,s.fillText(o,a,c)};s.clearRect(0,0,512,512),s.textBaseline="middle",r("ALPHA2",256,104,40,"#d5d8db"),r("32-60 180",256,142,22,"#8d9297",500),r(e?i:"",300,232,104,"#8fe06a",700,"right"),r("m³/h",322,262,30,e?"#8fe06a":"#2b2f32",600,"left"),r("W",322,212,30,"#2b2f32",600,"left"),r("AUTO",256,318,30,e?"#8fe06a":"#2b2f32",700);for(let o=0;o<5;o++)s.fillStyle=e&&o<1+Math.round(t*2.4)?"#d5d8db":"#33383c",s.fillRect(346+o*16,320-o*6,11,8+o*6);for(let[o,a]of[[170,0],[256,1],[342,2]]){if(s.strokeStyle="#5c6166",s.lineWidth=3,s.fillStyle="#1b1d1f",s.beginPath(),s.arc(o,394,33,0,7),s.fill(),s.stroke(),s.strokeStyle="#c9cdd0",s.lineWidth=5,s.beginPath(),a===0){s.arc(o,394,9,0,7);for(let c=0;c<8;c++){let l=c*Math.PI/4;s.moveTo(o+14*Math.cos(l),394+14*Math.sin(l)),s.lineTo(o+20*Math.cos(l),394+20*Math.sin(l))}}else a===1?(s.moveTo(o-7,378),s.lineTo(o+9,394),s.lineTo(o-7,410)):(s.moveTo(o-15,394),s.lineTo(o+15,394));s.stroke()}r("W",342,380,17,"#c9cdd0"),r("m³/h",342,410,15,"#c9cdd0"),n.x.needsUpdate=!0,Li=!0}}var Tr=new Ut;xt.add(Tr);var ba=new Uint8Array(2048),Kh=new Set,Jh=new Set,ep=Ir(64,32,cr,An,ba);Ee.tObj.value=ep;var Mt=null,Mr=1;async function Ix(){let[n,e]=await Sy(new Uint8Array(await(await fetch("./d.bin?v=7db873bd39")).arrayBuffer())),t=await Jl(e),i=n.t.map(g=>({nv:g[0],nt:g[1]})),s=0,r=performance.now();n.z=null;let o=async()=>{performance.now()-r>9&&(await new Promise(g=>setTimeout(g)),r=performance.now())},a=(g,v,d,f,w)=>{let S=0,x=s,T=s+g;for(let E=0;E<g;E++){let R=t[x+E]|t[T+E]<<8;S+=R>>>1^-(R&1),v[E*d+f]=w(S)}s+=2*g};for(let g of i){g.P=new Uint16Array(g.nv*4);for(let v=0;v<3;v++)a(g.nv,g.P,4,v,d=>d&65535);await o()}for(let g of i){g.N=new Int16Array(g.nv*2);for(let v=0;v<2;v++)a(g.nv,g.N,2,v,d=>bt((d<<16>>16)*32,-32767,32767));await o()}for(let g of i){g.V=new Uint8Array(g.nv*4);for(let v=0;v<g.nv;v++)g.V[v*4]=t[s++]}for(let g of i)for(let v=0;v<g.nv;v++)g.V[v*4+1]=t[s++];for(let g of i){let v=0;for(let d=0;d<g.nv;d++)v=v+t[s++]&255,g.V[d*4+2]=v;await o()}for(let g of i){let v=g.nt*3,d=g.nv<65536?new Uint16Array(v):new Uint32Array(v),f=0;for(let w=0;w<v;w++){let S=t[s++],x=S&127,T=7;for(;S&128;)S=t[s++],x|=(S&127)<<T,T+=7;d[w]=f-x,x===0&&f++}g.I=d,await o()}let c=n.w,l=n.n,u=new Float32Array(t.slice(s,s+l*c*4).buffer),h=new Float32Array(9*l*4);if(s+l*c*4!==t.length)throw new Error("det");Mt={T:i,n:l,r:new Float32Array(l),c:new Float32Array(l*3),t:new Uint16Array(l),o:new Uint16Array(l),M:new Float32Array(l*12),A:new Float32Array(l*4),key:"",at:0,q:ht()};for(let g=0;g<l;g++){let v=g*c;Mt.t[g]=u[v];for(let d=0;d<3;d++){for(let f=0;f<3;f++)Mt.M[g*12+d*4+f]=u[v+1+d*3+f];Mt.M[g*12+d*4+3]=u[v+10+d],Mt.c[g*3+d]=u[v+13+d]}Mt.r[g]=u[v+16],Mt.A.set([u[v+17],u[v+18],u[v+19],g],g*4),Mt.o[g]=u[v+20];for(let d=0;d<7;d++)for(let f=0;f<3;f++)h[(g*9+d)*4+f]=u[v+21+d*3+f];h[g*36+3]=u[v+20],h.set([u[v+13],u[v+14],u[v+15],u[v+16]],(g*9+7)*4),h.set([u[v+42],u[v+43],u[v+44],u[v+45]],(g*9+8)*4)}Ee.tDL.value=Ir(9,l,Kt,hn,h);let p=new Uint16Array(i.length);for(let g of Mt.t)p[g]++;let m=Yh(null,!1,!0);i.forEach((g,v)=>{let d=new rr;d.setAttribute("position",new ft(g.P,4,!0)),d.setAttribute("aN",new ft(g.N,2,!0)),d.setAttribute("aV",new ft(g.V,4,!1)),d.setIndex(new ft(g.I,1)),g.R=[0,1,2].map(w=>{let S=new ni(new Float32Array(p[v]*4),4);return S.setUsage(hr),d.setAttribute("iR"+w,S),S}),g.A=new ni(new Float32Array(p[v]*4),4),g.A.setUsage(hr),d.setAttribute("iA",g.A),d.instanceCount=0;let f=new Je(d,m);f.frustumCulled=!1,f.visible=!1,f.matrixAutoUpdate=!1,Tr.add(f),g.m=f,g.P=g.N=g.V=g.I=null}),pt.extensions.has("KHR_parallel_shader_compile")&&await pt.compileAsync(Tr,Ie,xt),ot=!0}var Sf=new fs,Px=new It,zh=new ti;function Lx(n=performance.now(),e=!1){if(!Mt||!e&&n-Mt.at<120)return;Mt.at=n;let t=Math.tan(Ie.fov*Math.PI/360)/.6249,i=(qt?1.25:2.1)/t,s=ge.iso&&He.z<2?0:(it.q===2?1e5:qt?3e5:9e5)*Mr,r=Ie.position,o=[];if(Ie.updateMatrixWorld(),Sf.setFromProjectionMatrix(Px.multiplyMatrices(Ie.projectionMatrix,Ie.matrixWorldInverse)),s)for(let h=0;h<Mt.n;h++){let p=Mt.c[h*3],m=Mt.c[h*3+1],g=Mt.c[h*3+2],v=Mt.r[h],d=Math.hypot(p-r.x,m-r.y,g-r.z)-v;d>i||(zh.center.set(p,m,g),zh.radius=v*1.8,Sf.intersectsSphere(zh)&&o.push([d,h]))}o.sort((h,p)=>h[0]-p[0]);let a=0,c=0;for(;c<o.length&&(a+=Mt.T[Mt.t[o[c][1]]].nt,!(a>s));c++);let l=o.slice(0,c).map(h=>h[1]).sort((h,p)=>h-p),u=l.join();if(u!==Mt.key){Mt.key=u,Jh.clear();for(let h of Mt.T)h.n=0;for(let h of l){let p=Mt.T[Mt.t[h]],m=p.n++;for(let g=0;g<3;g++)p.R[g].array.set(Mt.M.subarray(h*12+g*4,h*12+g*4+4),m*4);p.A.array.set(Mt.A.subarray(h*4,h*4+4),m*4),Jh.add(Mt.o[h])}for(let h of Mt.T)h.m.visible=h.n>0,h.m.geometry.instanceCount=h.n,h.n&&(h.R.forEach(p=>{p.needsUpdate=!0}),h.A.needsUpdate=!0);Ee.uDet.value=l.length?1:0,tp()}}function tp(){ba.fill(0),Jh.forEach(n=>{ba[n]=200}),Kh.forEach(n=>{ba[n]=ba[n]?255:100}),ep.needsUpdate=!0,ot=!0}function Dx(n){Kh.clear(),n>=0&&pe.el.o.forEach((e,t)=>{e===n&&Kh.add(t)}),tp()}var lu=n=>{let e=Ee.uDet.value,t=Tr.visible,i=As.visible;Ee.uDet.value=0,Tr.visible=As.visible=!1,n(),Ee.uDet.value=e,Tr.visible=t,As.visible=i},As=new Ut;xt.add(As);var np=new Ft({toneMapped:!1}),ip=new Ft,jh=[];function Ef(n){let e=(1+Math.sqrt(5))/2,t=[[-1,e,0],[1,e,0],[-1,-e,0],[1,-e,0],[0,-1,e],[0,1,e],[0,-1,-e],[0,1,-e],[e,0,-1],[e,0,1],[-e,0,-1],[-e,0,1]],i=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<n;s++){let r=new Map,o=(a,c)=>{let l=a<c?a*1e4+c:c*1e4+a;return r.has(l)||(r.set(l,t.length),t.push(t[a].map((u,h)=>(u+t[c][h])/2))),r.get(l)};i=i.flatMap(([a,c,l])=>{let u=o(a,c),h=o(c,l),p=o(l,a);return[[a,u,p],[c,h,u],[l,p,h],[u,h,p]]}),t.forEach(a=>{let c=Math.hypot(...a);a[0]/=c,a[1]/=c,a[2]/=c})}return[t,i]}function Ux(){let n=new Wi({color:"#fff",roughness:.46,metalness:0});return n.onBeforeCompile=e=>{Object.assign(e.uniforms,Ee),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 iP, iX, iY; attribute vec3 iL; varying vec3 vB, vK; uniform float uLz;`).replace("#include <beginnormal_vertex>","vec3 ax = iX.xyz, az = iY.xyz, ay = normalize(cross(az, ax)); mat3 mr = mat3(ax, ay, az); vec3 objectNormal = mr * normal;").replace("#include <begin_vertex>",`vec3 transformed = iP.xyz + mr * position * iP.w;
      float dp = clamp((uLz - transformed.y) / .03, 0., 1.), up = objectNormal.y * .5 + .5, g = exp(-max(iL.z - .006, 0.) / .034), sky = (.22 + .78 * up * up) * mix(1., .16, dp);
      vB = vec3(iL.x * iL.x * sky, g * (1.5 - .75 * up) * (.45 + .85 * dp) + .05 * (1. - up * .5), iL.y * iL.y * sky); float h = iX.w; vK = mix(mix(vec3(.80, .785, .75), vec3(.90, .89, .87), h), vec3(.66, .65, .63), step(.93, h));`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uAmb, uA, uB, uC; uniform float uRef, uFr; varying vec3 vB, vK;`).replace("#include <color_fragment>","diffuseColor.rgb = vK;").replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
`+oc.replaceAll("@","vB"))},n.customProgramCacheKey=()=>"tosh",n}async function Fx(){let n=pe.tosh,e=await Jl(n.z),t=new Int16Array(e.buffer,e.byteOffset,n.n*n.w),i=new Uint16Array(t.buffer,t.byteOffset,t.length),s=n.n,r=(m,g)=>m<4?i[m*s+g]:t[m*s+g];Ee.uLz.value=n.lz/1e3-.004;let o=Ux(),a=Ef(qt?1:2),c=Ef(1),l=m=>r(0,m)>17e3&&r(1,m)>10500?1:r(1,m)>28e3?2:0,u=([m,g],v)=>{let d=new Nt,f=new Float32Array(m.length*3);return m.forEach((w,S)=>{let[x,T,E]=w,R=1+.13*Math.sin(x*2.1+v*1.7)*Math.sin(E*2.6+v*2.3)+.07*Math.sin(T*3.7+x*2.2+v)+.05*Math.cos(E*4.1-T*2+v*3.1);f[S*3]=x*1.22*R,f[S*3+1]=T*.72*R,f[S*3+2]=E*(.94+.05*(v%3))*R}),d.setAttribute("position",new ft(f,3)),d.setIndex(g.flat()),d.computeVertexNormals(),d},h=[0,1,2,3,4].map(m=>[u(a,m),u(c,m)]);for(let m=0;m<3;m++)for(let g=0;g<5;g++){let v=[];for(let R=0;R<s;R++)l(R)===m&&r(10,R)===g&&v.push(R);if(!v.length)continue;let d=new Float32Array(v.length*4),f=new Float32Array(v.length*4),w=new Float32Array(v.length*4),S=new Float32Array(v.length*3),x=new Xn;v.forEach((R,I)=>{let _=[r(0,R)/1e4,r(2,R)/1e4,-r(1,R)/1e4];d.set([..._,r(3,R)/1e4],I*4),f.set([r(4,R)/32e3,r(6,R)/32e3,-r(5,R)/32e3,R*7919%1e3/1e3],I*4),w.set([r(7,R)/32e3,r(9,R)/32e3,-r(8,R)/32e3,0],I*4),S.set([r(11,R)/255,r(12,R)/255,r(13,R)/1e4],I*3),x.expandByPoint(ht(..._))});let T=[new ni(d,4),new ni(f,4),new ni(w,4),new ni(S,3)],E=h[g].map(R=>{let I=new rr;I.setAttribute("position",R.attributes.position),I.setAttribute("normal",R.attributes.normal),I.setIndex(R.index),["iP","iX","iY","iL"].forEach((M,C)=>I.setAttribute(M,T[C])),I.instanceCount=v.length,I.boundingBox=x.clone().expandByScalar(.03),I.boundingSphere=I.boundingBox.getBoundingSphere(new ti);let _=new Je(I,o);return _.matrixAutoUpdate=!1,As.add(_),_});E[0].visible=!1,jh.push({ms:E,b:x})}let p=(m,g,v,d,f,w=np)=>{let S=Math.abs(g[0]-m[0]),x=Math.abs(g[1]-m[1]),T=new Je(new bi(S+Math.abs(f[0])*.006||.001,d-v,x+Math.abs(f[1])*.006||.001),w);T.position.set((m[0]+g[0])/2,(v+d)/2,-(m[1]+g[1])/2),T.matrixAutoUpdate=!1,T.updateMatrix(),As.add(T)};for(let[m,g,v]of pe.led.l)p(m,g,pe.led.z[0],pe.led.z[1],v),p(m,g,.001,pe.led.z[0],v,ip)}function Nx(){if(!jh.length)return;let n=!1;for(let e of jh){let t=!qt&&it.q!==2&&e.b.distanceToPoint(Ie.position)<.75;e.ms[0].visible!==t&&(e.ms[0].visible=t,e.ms[1].visible=!t,n=!0)}n&&(ot=!0)}function Bx(){let n=[],e=[],t=[],i=(x,T,E,R,I,_)=>{for(let[M,C,U,N,k]of[[[x,E,_],[T,E,_],[T,R,_],[x,R,_],[0,0,1]],[[T,E,I],[x,E,I],[x,R,I],[T,R,I],[0,0,-1]],[[x,E,I],[x,E,_],[x,R,_],[x,R,I],[-1,0,0]],[[T,E,_],[T,E,I],[T,R,I],[T,R,_],[1,0,0]],[[x,E,I],[T,E,I],[T,E,_],[x,E,_],[0,-1,0]]]){let P=n.length/3;n.push(...M,...C,...U,...N);for(let B=0;B<4;B++)e.push(...k);t.push(P,P+1,P+2,P,P+2,P+3)}},s=pe.zg[0],r=.1,o=.035,a=.004;for(let x=r/2;x<_n;x+=r)i(x-a,x+a,s,s+o,-Bn,0);for(let x=r/2;x<Bn;x+=r)i(0,_n,s+.002,s+o-.002,-x-a,-x+a);let c=new Nt;c.setAttribute("position",new _t(n,3)),c.setAttribute("normal",new _t(e,3)),c.setIndex(t),zn.add(new Je(c,$h));let l=Ht("#17191c",.4,.3),u=Ht("#1b1d21",.38,.35),h=-Bn+.25,p=-.55;for(let x of[...new Set(pe.spots.map(T=>T[0]))].filter(T=>pe.spots.filter(E=>E[0]===T).length>2))On(.034,.018,p-h,l,x,s-.009,(h+p)/2,zn);let m=new $n(.03,.03,.1,28,1,!0),g=new $n(.03,.027,.004,28,1,!0),v=new Ei(.0215,24),d=new ia(.0215,.03,28),f=new Ei(.03,24),w=ht(0,-1,0),S=ht(0,0,1);for(let[x,T,E,R,I]of pe.spots){let _=ht(x,pe.zg[1]+.012,-T),M=ht(E,I,-R).sub(_).normalize(),C=new Nn().setFromUnitVectors(w,M),U=new Nn().setFromUnitVectors(S,M),N=(P,B,W,D)=>{let Y=new Je(P,B);return Y.position.copy(_).addScaledVector(M,W),Y.quaternion.copy(D),zn.add(Y),Y};N(m,u,0,C),N(d,u,.05,U),N(v,Kf,.046,U),N(f,u,-.05,U).rotateX(Math.PI),On(.012,.05,.012,l,x,pe.zg[1]+.045,-T,zn)}}var cc=n=>jn.find(e=>e.k===n);function Ba(){let n=jn[0].on;jn.forEach(e=>{e.lever&&(e.lever.rotation.x=e.on?-.5:.5)});for(let e in bf)bf[e].material.color.set(H.on(e)?"#2fe36b":"#39424c");Vl[0]?.color.set(n?"#2fe36b":"#24402d"),Vl[1]?.color.set(jn.some(e=>!e.on)?"#ff3b30":"#4a201e"),Vl[2]?.color.set(H.on("")?"#ffc02e":"#4a3c18"),tc(),Da(),ot=!0}var sp=-1,rp=[["el_c",()=>!1],["el_w",n=>n.x>.15],["el_n",n=>n.z<0],["el_t",n=>n.x<_n]];function tc(){let n=0;kl.fill(255),ge.iso&&rp.forEach(([t,i],s)=>{kn[t]!==void 0&&!i(Ie.position)&&(kl[kn[t]]=0,n|=1<<s)});let e=ge.floor&&kn.bed!==void 0;e&&(kl[kn.bed]=0),sp=n,Vf.needsUpdate=!0,Ee.uAny.value=n||e?1:0,ot=!0}var Ox=()=>{let n=0;rp.forEach(([e,t],i)=>{kn[e]!==void 0&&!t(Ie.position)&&(n|=1<<i)}),n!==sp&&tc()},La=[],Qh=n=>pe.valves.findIndex(e=>e.k===n),ap=n=>(H.open[n.k]?1:0)===n.mo?0:n.d*Math.PI/2;function zx(){pe.valves.forEach((n,e)=>{La[e]={a:ap(n),g:0},Sr.set([...n.p,La[e].a],(e+1)*4),Sr.set([...n.a,0],(65+e)*4)}),ru.needsUpdate=!0}var Pi=-1,kx=0;function op(n,e){let t=pe.valves[n];H.open[t.k]=e??!H.open[t.k],Fi.click(H.open[t.k]),La[n].g=1,kx++,ot=!0}function Hx(n){let e=!1,t=!1;pe.valves.forEach((i,s)=>{let r=La[s],o=ap(i),a=s===Pi?.32+.28*Math.sin(performance.now()*.006):0;Math.abs(r.a-o)>.002&&(r.a+=(o-r.a)*Math.min(1,n*($l?60:9)),Math.abs(r.a-o)<=.002&&(r.a=o),e=t=!0),r.g>0&&(r.g=Math.max(0,r.g-n*1.4),e=!0);let c=Math.max(a,r.g*.5);Sr[(65+s)*4+3]!==c&&(Sr[(65+s)*4+3]=c,e=!0),Sr[(s+1)*4+3]=r.a}),e&&(ru.needsUpdate=!0,Li=!0,t&&(ot=!0))}var Vx=.4;function Gx(n){let e=Ee;H.pipes((r,o,a,c=a,l=0)=>{let u=kn[r];if(u===void 0)return;let h=u*4,p=1024+h;Ai[h]=a,Ai[h+1]=c,Ai[h+2]=l,Ai[h+3]=Math.min(1,Math.abs(o));let m=Math.sign(o)*Math.sqrt(Math.abs(o))*Vx*n;Ai[p]=(Ai[p]+m)%600,Ai[p+1]=(Ai[p+1]+m)%600}),Gf.needsUpdate=!0;let t=H.Gb-H.Gs,i=Math.sign(t)*Math.min(1,Math.abs(t)/.9);e.uAc.value=(e.uAc.value+n*(.05*Math.sign(t||1)+i*.16))%100,e.uAs.value=(e.uAs.value+n*Math.min(3.4,H.Gs)*.15)%100,e.uAr.value=(e.uAr.value+n*Math.min(3.4,H.Gs)*.15)%100;let s=t<0?1:1-.24*Math.min(1,t/1.2);e.uIy.value+=(s-e.uIy.value)*Math.min(1,n*1.4),e.uOn.value.set(bt((H.Gb+H.Gs)*3,0,1),bt(H.Gs*4,0,1)),e.uTb.value=H.Gb>.05?H.Tb:H.Ts,e.uTk.value=H.Tk,e.uTs.value=H.Ts,e.uTr.value=H.Tr}var ai={A:1,B:1,C:1};function Da(){let n=jn[0].on,e={A:it.A.on&&n&&jn[13].on,B:it.B.on&&n&&jn[13].on,C:it.C.on&&n};for(let o of"ABC")ai[o]=e[o]?it[o].v/100:0;let t=o=>Ki(it[o].c);Ee.uA.value.copy(t("A")).multiplyScalar(kh.A*pe.lx[0]*ai.A),Ee.uB.value.copy(t("B")).multiplyScalar(kh.B*pe.lx[1]*ai.B),Ee.uC.value.copy(t("C")).multiplyScalar(kh.C*pe.lx[2]*ai.C),Ee.uAmb.value.set(1,.985,.96).multiplyScalar((ge.iso?.34:.045)*ai.A);let i=n?.012:3.2;Ee.uA.value.addScalar(i*(n?.25:1));let s=Ee,r=(o,a)=>(o.value.r+o.value.g+o.value.b)*a;s.uTy.value.set(...pe.ty),s.uRef.value=Math.max(.02,r(s.uA,pe.ty[0])+r(s.uB,pe.ty[1])+r(s.uC,pe.ty[2])),Kf.color.copy(t("A")).multiplyScalar(ai.A*42+.02),np.color.copy(t("B")).multiplyScalar(ai.B*1.9+.03),ip.color.copy(t("B")).multiplyScalar(ai.B*.55+.01),Ra.color.copy(t("C")).multiplyScalar(ai.C*4+.06),Ca.color.copy(t("C")).multiplyScalar(ai.C*.3),cu()}var kh={A:2.1,B:2.2,C:1.7},nc=0,Tf=null,wf=null,cu=()=>{nc=performance.now()+60},lp=n=>{let e=["uFl","uHi","uSys","uMirK"],t=e.map(r=>Ee[r].value),i=[li,Ui,Pr],s=i.map(r=>r.visible);e.forEach(r=>{Ee[r].value=r==="uHi"?-1:0}),i.forEach(r=>{r.visible=!1}),n(),e.forEach((r,o)=>{Ee[r].value=t[o]}),i.forEach((r,o)=>{r.visible=s[o]})};function eu(){nc=0,wf||=new pr(pt);let n=[ts.visible,zn.visible,xt.background];ts.visible=zn.visible=!0;let e;Ee.uEnv.value=1,$h.color.set("#7c8084"),Ql.color.set("#7c8084"),lu(()=>lp(()=>{e=wf.fromScene(xt,0,.05,12,{size:256,position:ht(1,1.5,-2.3)})})),Ee.uEnv.value=0,$h.color.set("#101214"),Ql.color.set("#16181b"),[ts.visible,zn.visible,xt.background]=n,xt.environment=e.texture,Tf?.dispose(),Tf=e}var Ss=null,kt=new Zt,Ul=ht(),Af=ht();function cp(){if(!Kl||Di.visible){Ee.uMirK.value=0;return}let n=Math.min(1024,rt.width>>1),e=Math.max(2,Math.round(n*rt.height/rt.width));(!Ss||Ss.width!==n||Ss.height!==e)&&(Ss?.dispose(),Ss=new En(n,e,{type:$i,generateMipmaps:!0,minFilter:si,samples:0}),Ee.tMir.value=Ss.texture),Ie.getWorldDirection(Ul),kt.position.set(Ie.position.x,-Ie.position.y,Ie.position.z),kt.up.set(0,-1,0).applyQuaternion(Ie.quaternion),kt.up.set(0,1,0).applyQuaternion(Ie.quaternion),kt.up.y*=-1,Af.set(kt.position.x+Ul.x,kt.position.y-Ul.y,kt.position.z+Ul.z),kt.lookAt(Af),kt.far=Ie.far,kt.near=Ie.near,kt.updateMatrixWorld(),kt.projectionMatrix.copy(Ie.projectionMatrix),kt.matrixWorldInverse.copy(kt.matrixWorld).invert();let t=new Fn(ht(0,1,0),0).applyMatrix4(kt.matrixWorldInverse),i=new At(t.normal.x,t.normal.y,t.normal.z,t.constant),s=kt.projectionMatrix,r=new At((Math.sign(i.x)+s.elements[8])/s.elements[0],(Math.sign(i.y)+s.elements[9])/s.elements[5],-1,(1+s.elements[10])/s.elements[14]);i.multiplyScalar(2/i.dot(r)),Ee.uMir.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(kt.projectionMatrix).multiply(kt.matrixWorldInverse),s.elements[2]=i.x,s.elements[6]=i.y,s.elements[10]=i.z+1,s.elements[14]=i.w,kt.projectionMatrixInverse.copy(s).invert(),Aa.visible=ec.visible=!1,Ee.uMirK.value=0;let o=li.visible;li.visible=!1,pt.setRenderTarget(Ss),pt.clear(),lu(()=>pt.render(xt,kt)),pt.setRenderTarget(null),li.visible=o,Aa.visible=ec.visible=!0,Ee.uMirK.value=.85}var li=new Ut;li.visible=!1;xt.add(li);function Wx(){for(let n of Ph){let e=pe.box[n],t=Pl(n);if(!t||!t.p||!e)continue;let i=(e[0]+e[3])/2,s=Math.max(.05,(e[1]+e[4])/2),r=(e[2]+e[5])/2,o=r>-.6&&i>.3&&i<1.9?[i,s,e[2]-.05]:i>1.05?[e[0]-.05,s,r]:[e[3]+.05,s,r],a=new Qr(new ir({map:Pa(128,128,c=>{c.fillStyle="#c8ee33",c.beginPath(),c.arc(64,64,56,0,7),c.fill(),c.lineWidth=7,c.strokeStyle="#0b1626",c.stroke(),c.fillStyle="#0b1626",c.font="700 62px Inter,Arial",c.textAlign="center",c.textBaseline="middle",c.fillText(t.p,64,68)}),depthTest:!0,sizeAttenuation:!1,toneMapped:!1}));a.scale.setScalar(.042),a.position.set(...o),a.userData.k=n,li.add(a)}}var rn=25,hp=`${Wf} attribute vec2 aT; flat varying vec4 v; varying vec3 w; void main() { ${qf} vec3 transformed = position; ${Xf} float oi = floor(aT.y * 65535. + .5); v = vec4(aX.y, aX.y > .5 ? aX.w : 0., floor(oi / 256.), mod(oi, 256.)); vec4 q = modelMatrix * vec4(transformed, 1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; if (aX.y > .5 && ${Xh} < .3) gl_Position = vec4(0., 0., -2., 1.); }`,up={tVis:Ee.tVis,tV:Ee.tV,uMn:Ee.uMn,uSc:Ee.uSc,uMv:Ee.uMv,uMvD:Ee.uMvD,uAny:Ee.uAny},qx=new ln({side:tn,uniforms:up,vertexShader:hp,fragmentShader:"flat varying vec4 v; varying vec3 w; void main() { gl_FragColor = v / 255.; }"}),Xx=new ln({side:tn,uniforms:up,vertexShader:hp,fragmentShader:"flat varying vec4 v; varying vec3 w; void main() { float d = clamp(distance(w, cameraPosition) / 40., 0., .99999); vec3 e = fract(d * vec3(1., 255., 65025.)); e -= e.yzz * vec3(1. / 255., 1. / 255., 0.); gl_FragColor = vec4(e, 1.); }"}),Rf=new En(rn,rn),Ri=new Uint8Array(rn*rn*4),wr=new oa,dp=new ke;wr.far=60;function fp(n,e,t){let i=rt.clientWidth,s=rt.clientHeight,r=rn>>1,o=xt.background,a=pt.getClearColor(new et),c=pt.getClearAlpha(),l=zn.visible;lu(()=>lp(()=>{Ie.setViewOffset(i,s,n-r,e-r,rn,rn),xt.overrideMaterial=t,xt.background=null,Aa.visible=ec.visible=!Di.visible,Ca.visible=Ra.visible=!1,pt.setClearColor(0,0),pt.setRenderTarget(Rf),pt.clear(),pt.render(xt,Ie),pt.readRenderTargetPixels(Rf,0,0,rn,rn,Ri),pt.setRenderTarget(null),pt.setClearColor(a,c),xt.overrideMaterial=null,xt.background=o,Ie.clearViewOffset(),Aa.visible=ec.visible=!0,Ca.visible=Ra.visible=!0}))}function pp(n,e,t=qt?11:4){let i=rt.clientWidth,s=rt.clientHeight;if(wr.setFromCamera(dp.set(n/i*2-1,1-e/s*2),Ie),li.visible){let h=wr.intersectObjects(li.children)[0];if(h)return{k:h.object.userData.k}}let r=wr.intersectObjects(Zh.filter(h=>h.userData.exit?!ge.iso:Ma>.5?!0:h.userData.door))[0];if(r&&r.distance<(ge.iso?40:4))return r.object.userData.exit?{exit:1}:r.object.userData.door?{door:1}:{br:r.object.userData.br};fp(n,e,qx);let o=rn>>1,a=(h,p)=>(p*rn+h)*4,c=a(o,o),l=pe.parts[Ri[c]],u=Ri[c+1]&127;if(!u){let h=t*t+1;for(let p=0;p<rn;p++)for(let m=0;m<rn;m++){let g=Ri[a(m,p)+1];if(g<129)continue;let v=(m-o)**2+(p-o)**2;v<h&&(h=v,u=g&127)}}return u?{v:u-1,k:l,o:pe.valves[u-1].b}:l?{k:l,o:Ri[c+2]*256+Ri[c+3]}:null}var Yx=(n,e)=>(wr.setFromCamera(dp.set(n/rt.clientWidth*2-1,1-e/rt.clientHeight*2),Ie),wr.ray.direction.clone());function $x(n,e){fp(n,e,Xx);let t=((rn>>1)*rn+(rn>>1))*4,i=(Ri[t]/255+Ri[t+1]/65025+Ri[t+2]/16581375)*40;return i>.02&&i<39?Ie.position.clone().addScaledVector(Yx(n,e),i):null}var In=null,Ii=-1,tu=0,Ji=(n,e=2)=>`${Jn(n,e)} ${ee("m3")}`,xn=n=>Math.round(n)+"°",br=n=>ee(n?"flows":"still");function Zx(n){let e=H.w,t=+n[1]-1,i=a=>`${Jn(a,1)} ${ee("bar")}`,s=H.Tw*.55+14,r=/^(1|2A|2B):(s|r)/.exec(n);if(r){let a=Zi[r[1]]*H.f[r[1]];return a>.03?`${Ji(a)} · ${xn(r[2]==="s"?H.Ts:H.r[r[1]])}`:ee("still")}if(n==="gas0")return br(Math.max(...H.gas)>.05);if(/^gas\d/.test(n))return br(H.gas[+n[3]-1]>.05);if(/^b\d[sr]$/.test(n))return H.gb[t]>.05?`${Ji(1.32)} · ${xn(n[2]==="s"?H.Tb:H.Tk)}`:ee("still");if(/^b\dl/.test(n))return H.gl[t]>.05?`${Ji(1.38)} · ${xn(n[3]==="s"?H.TL:s)}`:ee("still");if(n==="cs"||n==="cr")return H.Gb>.05?`${Ji(H.Gb)} · ${xn(n==="cs"?H.Tb:H.Tk)}`:ee("still");if(n==="ls"||n==="lr")return Math.max(...H.gl)>.05?`${Ji(1.38)} · ${xn(n==="ls"?H.TL:s)}`:ee("still");if(n==="mk")return`${ee("pr")} ${Jn(H.p)} ${ee("bar")}`;if(n==="zap")return ee("still");let o={t4a:e.t4,t4b:e.t4,t3h:e.t3,w1:e.in,w2:e.in,byp:e.byp,ps:e.thr,pd:e.thr,dom:e.dom,cylW:e.cyl,cyldr:e.dr}[n];return o>.1&&["pd","dom","byp"].includes(n)?`${br(1)} · ${i(H.pw)}`:br(o>.1)}function ic(n){let e;if(e=n.match(/^boiler(\d)$/)){let t=e[1]-1,i=H.run.filter((s,r)=>s&&H.load!==r+1).length;return H.run[t]?H.load===t+1?ee("heatW").toLowerCase():`${Jn(Math.min(32.1,H.Qb/Math.max(1,i)),1)} ${ee("kw")} · ${xn(H.Tb)}`:ee("stop")}if(e=n.match(/^(pump:|g)(1|2A|2B)$/)){let t=Zi[e[2]]*H.f[e[2]];return t>.03?`${Ji(t)} · ${xn(H.Ts)} / ${xn(H.r[e[2]])}`:ee("stop")}return n==="hc"||n==="coll"?H.Gb>.05?`${Ji(H.Gb)} · ${xn(H.Tb)} / ${xn(H.Tk)}`:ee("stop"):n==="conlift"?H.on("conlift")?`${ee("run")} · ${Math.round(H.lift*100)} %`:`${ee("stop")} · ${Math.round(H.lift*100)} %`:n==="cyl"?`${xn(H.Tw)}${H.dhw?" · "+ee("heating"):""}`:n==="tank_r"||n==="exp"||n==="mk"?`${Jn(H.p)} ${ee("bar")}`:n==="dirtmag"?`${ee("mud")} ${Math.round(H.mud*100)} %`:n==="scala"?H.w.thr>.3?`${ee("run")} · ${Jn(H.pw,1)} ${ee("bar")}`:ee("stop"):n==="circ"?H.w.t4>.3?ee("run"):ee("stop"):["r1","meter","in","hdr"].includes(n)?br(H.w.in>.1):n==="gas"?br(Math.max(...H.gas)>.05):null}var Cf=n=>{let e=n.match(/^(?:boiler\d|circ|scala|conlift)$/)?n:(n.match(/^pump:(.+)$/)||[])[1];if(e){let t=cc(e);return{n:ee(t.on?"doOff":"doOn"),f:()=>{t.on=!t.on,Ba()}}}return n==="cyl"?{n:ee("heatW"),f:()=>{H.dhw=!H.dhw,H.dhw&&H.Tw>50&&(H.Tw=45)}}:n==="dirtmag"?{n:ee("wash"),f:()=>{H.flush=!0,H.mud<.1&&(H.mud=.3)}}:null},mp=n=>{let e=pe.el,t=n>=0?e.o[n]??-1:-1;return t<0?null:{i:t,e:e.e[t],n:i=>e.n[i][st],m:i=>e.n[i][2+st],s:i=>st?e.s[i].replace("мм","mm").replace("бар","bar").replace("В,","V,").replace("Вт","Vt"):e.s[i]}},gp=-1;function un(n,e=-1,t=-1){let i=mp(e>=0?pe.valves[e].b:t);gp=i?i.i:-1,Dx(i&&e<0?i.i:-1);let s=e>=0?pe.valves[e]:null,r=s?null:n&&Pl(n);In=r?n:null,Ii=s?e:-1,Ee.uHi.value=In&&!i&&kn[n]!==void 0?kn[n]:-1,tu=1,ot=!0;let o=ae("#card");if(o.hidden=!r&&!s,document.body.classList.toggle("card",!o.hidden),o.hidden)return;let a=ae("h2",o),c=ae("dl",o),l=(u,h,p)=>{let m=_e("dt",{textContent:u}),g=_e("dd",{textContent:h});p&&(g.id=p),c.append(m,g)};if(a.textContent="",c.textContent="",s){let[u,h]=Bh(s.k);a.append(u[st]),ae("p",o).textContent="",l(ee(s.o?"cuts":"use"),h[st]),l(ee("now"),"","liv"),i&&(l(ee("det"),`${i.n(i.e[0])} ${i.s(i.e[1])}`.trim()),If(i,l)),ae("footer span",o).textContent=""}else if(i)a.append(`${i.n(i.e[0])} ${i.s(i.e[1])}`.trim()),ae("p",o).textContent=i.m(i.e[0]),If(i,l),l(ee("wher"),r.n[st]),ic(n)&&l(ee("now"),"","liv"),ae("footer span",o).textContent=r.sh?`${ee("sheet")} ${r.sh}`:"";else{r.p&&a.append(_e("span",{className:"pos",textContent:r.p})),a.append(r.n[st]),ae("p",o).textContent=Ih(r.m,st);for(let u of r.d)l(u[st],Ih(u[2],st));ic(n)&&l(ee("now"),"","liv"),ae("footer span",o).textContent=r.sh?`${ee("sheet")} ${r.sh}`:""}c.hidden=!c.children.length,ae("#card .go").textContent=ee("go"),innerWidth<900&&mt("eq",!1),Ua(!0)}function If(n,e){let t=n.e[2]||[],i=t.filter(r=>r[0]===2).length,s=0;for(let r of[...t].sort((o,a)=>o[0]-a[0]))e(r[0]===2?i>1?ee(s++?"sid2":"sid1"):ee("sid"):ee(r[0]?"bot":"top"),`${n.n(r[1])} ${n.s(r[2])}`.trim())}function Ua(n){if(Ii<0&&!In)return;let e=ae("#liv"),t=ae("#card .act");if(Ii>=0){let i=pe.valves[Ii],s=H.open[i.k];ae("#card p").textContent="",ae("#card p").append(_e("b",{className:s?"st on":"st",textContent:ee(s?"open":"shut")})),e&&(e.textContent=Zx(i.k)),t.hidden=!1,t.textContent=ee(s?"doShut":"doOpen"),t.onclick=()=>{op(Ii),Ua(!0)}}else{e&&(e.textContent=ic(In));let i=Cf(In);t.hidden=!i,i&&(t.textContent=i.n,t.onclick=()=>{Cf(In).f(),ot=!0,Ua(!0)})}}var ns=[.95,1.6,-4.95,3.03,-.15,1.15],$t=ht(ns[0],ns[1],ns[2]),Cn={},es={x:0,y:0},Kn=ns[3],ws=ns[4],Ts=ns[5],Pn=ns[5],Wt=null,vp=()=>{let n=rt.clientWidth/rt.clientHeight;return n>=1.2?62:bt(2*Math.atan(Math.tan(.66)/n)*57.3,62,88)},Kx=(n,e)=>{let t=null,i=1e9;for(let s=0;s<pe.free.h;s++)for(let r=0;r<pe.free.w;r++)if(au(s*pe.free.w+r)){let o=pe.free.x0+(r+.5)*.05,a=-pe.free.y0-(s+.5)*.05,c=(o-n)**2+(a-e)**2;c<i&&(i=c,t=[o,a])}return t},Jx={hc:[1.25,-.04,-.75,1.05,.95,-2.4],lc:[1.15,-.04,-.35,.85,.95,-1.9],exp:[.22,.45,-1.7,.6,1.3,-2.3],tank_r:[.33,.5,-1.57,.5,1.25,-1.1],exp8:[.33,.5,-2.05,.5,1.25,-2.6],mk:[.07,1,-1.82,.42,1.2,-2.2],cyl:[1.725,.75,-.64,.72,1.25,-2.1],circ:[1.82,.62,-.12,.2,1,-.64,.72],t3:[1.945,.6,-.11,.4,1,-.64,.72],t4:[1.924,.5,-.16,.36,1,-.64,.66],cylW:[.07,.7,-2.22,.55,1.2,-2.5],dom:[.07,.7,-2.34,.55,1.2,-2.6],hdr:[.07,1.1,-2.6,.85,1.35,-2.7],sp:[.2,.5,-2.95,.5,1.1,-3.55],scala:[.31,.3,-2.53,.35,1.05,-3.26],in:[.07,.65,-3.344,.6,1.1,-3.55],meter:[.07,.6,-3.344,.22,.9,-3.5],gas:[.85,1.75,-.1,1,.95,-2],drain:[.45,-.1,-2.6,.7,1.2,-2.1],cond:[.3,1,-.55,.8,1.2,-1.75],conlift:[.11,.42,-1.15,.28,1.05,-1.35],safety:[.12,.75,-2.24,.22,.95,-2.4],coll:[1.875,.95,-2.2,.85,.7,-2.1],frame:[.7,1.7,-.06,.8,.8,-1.7],ck:[.7,1.15,-.19,.7,.8,-1.6],el_n:[.75,2.1,-.05,.9,.95,-2.2],el_t:[2.05,1.9,-3,1.1,.6,-3]},Hh={t3h:[1,-.64,.6],t4a:[1,-.64,.62],t4b:[1,-.64,1.35],cyldr:[1,-.64,.5],ls:[1,-.7,.75],lr:[1,-.7,.5]},He={yaw:-.9,pit:.5,d:9,t:ht(1.05,1.1,-2.6),z:1},_p=30,xp=()=>{let n=Math.tan(_p/114.6),e=rt.clientWidth/rt.clientHeight;return Math.max(2.5/n,(e<.8?2.75:3)/(n*e))+2};function Rs(n,e=-1,t=1){let i=pe.box[n],s=e>=0?pe.valves[e]:null;if(s&&(i=[s.p[0]-.13,s.p[1]-.13,s.p[2]-.13,s.p[0]+.13,s.p[1]+.13,s.p[2]+.13]),n==="el"&&(i=[0,1.4,-4.135,.12,1.8,-3.825]),!i)return;let r=s?null:Jx[n],o=r?ht(r[0],r[1],r[2]):ht((i[0]+i[3])/2,(i[1]+i[4])/2,(i[2]+i[5])/2),c=r?r[3]:Math.hypot(i[3]-i[0],i[4]-i[1],i[5]-i[2])/2;if(ge.iso){Wt={t:0,iso:1,a:[He.t.x,He.t.y,He.t.z,He.z],b:[o.x,o.y,o.z,bt(1.7/c,1.4,4)]};return}o.y<-.03&&!Di.visible&&mt("floor",!0);let l=bt(c*2.3,.95,2.2),u=o.x,h=o.z;s&&Hh[s.k]?[u,h]=Hh[s.k]:s?(u+=s.a[0]*1.15,h+=s.a[2]*1.15):r&&r[4]?(u=r[4],h=r[5]):n==="el"?(u=1.05,h=-4):/^flue/.test(n)?(u=1.35,h=o.z-1.5):o.z>-.6?h=o.z-l:o.x>1.05?u=o.x-l:u=o.x+l,c*=t;let[p,m]=Kx(u,h),g=s?Hh[s.k]?.[2]??bt(o.y+.04,.5,1.72):r&&r[6]?r[6]:o.y<.5?1.35:o.y>1.9?1.7:1.5,v=o.x-p,d=o.y-g,f=o.z-m,w=Math.hypot(v,d,f),S=Math.atan2(-v,-f),x=Math.atan2(d,Math.hypot(v,f));S=Kn+Math.atan2(Math.sin(S-Kn),Math.cos(S-Kn));let T=2*Math.atan(c*(s?2.1:1.35)/w),E=bt(Math.tan(vp()/114.6)/Math.tan(Math.min(T,2.4)/2),.55,3);Wt={t:0,a:[$t.x,$t.y,$t.z,Kn,ws,Pn],b:[p,g,m,S,x,E]}}var sc=0;function Pf(n,e,t){(Math.abs(Ie.fov-n)>.01||sc!==e)&&(Ie.fov=n,Ie.near=e,Ie.far=t,sc=e,Ie.updateProjectionMatrix())}function yp(n){if(Wt){Wt.t=Math.min(1,Wt.t+($l?1:n/1.1));let s=Wt.t<.5?4*Wt.t**3:1-(-2*Wt.t+2)**3/2,r=Wt.a.map((o,a)=>o+(Wt.b[a]-o)*s);Wt.iso?(He.t.set(r[0],r[1],r[2]),He.z=r[3]):($t.set(r[0],r[1],r[2]),Kn=r[3],ws=r[4],Ts=Pn=r[5]),Wt.t>=1&&(Wt=null),ot=!0}let e=(Cn.KeyW||Cn.ArrowUp?1:0)-(Cn.KeyS||Cn.ArrowDown?1:0)-es.y,t=(Cn.KeyD?1:0)-(Cn.KeyA?1:0)+es.x,i=(Cn.ArrowLeft?1:0)-(Cn.ArrowRight?1:0);if(ge.iso){(i||t||e)&&(He.yaw+=(i-t)*n*1.4,He.pit=bt(He.pit+e*n*.9,.04,1.5),ot=!0);let s=xp(),r=Math.cos(He.pit);Ie.position.set(He.t.x+s*r*Math.sin(He.yaw),He.t.y+s*Math.sin(He.pit),He.t.z+s*r*Math.cos(He.yaw)),Ie.rotation.set(-He.pit,He.yaw,0),ts.visible=Ie.position.x>.15,Ox(),Pf(2*Math.atan(Math.tan(_p/114.6)/He.z)*57.2958,.5,60)}else{if(i&&(Kn+=i*n*1.6,ot=!0),e||t){Wt=null;let s=Math.max(1,Math.hypot(e,t)),r=(Cn.ShiftLeft?2.6:1.35)*n/s,o=Math.sin(Kn),a=Math.cos(Kn),c=$t.x+(-o*e+a*t)*r,l=$t.z+(-a*e-o*t)*r;Oh(c,l)?($t.x=c,$t.z=l):Oh(c,$t.z)?$t.x=c:Oh($t.x,l)&&($t.z=l),$t.y+=(1.62-$t.y)*Math.min(1,n*5),ot=!0}Math.abs(Ts-Pn)>.001&&(Ts+=(Pn-Ts)*Math.min(1,n*12),ot=!0),ws=bt(ws,-1.45,1.45),Ie.position.copy($t),Ie.rotation.set(ws,Kn,0);{let s=Math.tan(vp()/114.6),r=rt.clientWidth/rt.clientHeight;Pf(2*Math.atan(Math.min(s/Ts,Math.max(s,1.664/Math.max(1,r))))*57.2958,.03,30)}}if(Math.abs(Ma-Ia)>.002&&(Ma+=(Ia-Ma)*Math.min(1,n*($l?60:5)),Es.rotation.y=-Ma*1.72,ot=!0),In){tu+=n;let s=.42+.2*Math.cos(tu*3.2);Ee.uPulse.value.setRGB(.58*s,.86*s,.06*s),Li=!0}ge.flow&&(Ee.uT.value=(Ee.uT.value+n)%1e3,Li=!0),Ie.updateMatrixWorld()}var Fl=n=>{let e=bt((n-30)/46,0,1),t=[[60,120,255],[140,90,255],[235,70,170],[255,82,62]],i=(s,r,o)=>s.map((a,c)=>Math.round(a+(r[c]-a)*o));return`rgb(${e<.38?i(t[0],t[1],e/.38):e<.72?i(t[1],t[2],(e-.38)/.34):i(t[2],t[3],(e-.72)/.28)})`},Gl=[],hu=ae("#labs");function jx(){let n=(e,t,i,s,r,o,a=()=>!0,c=3.3)=>{let l=_e("div",{className:"lb "+t},_e("s"),_e("b"));l.hidden=!0,hu.append(l),Gl.push({ps:(Array.isArray(e[0])?e:[e]).map(u=>ht(...u)),side:t,pr:i,cap:s,v:r,c:o,on:a,far:c,e:l,w:0,h:0})};[.25,.7,1.15].forEach((e,t)=>n([e,2.13,-.24],"up",1+t,()=>`${ee("boil")} ${t+1}`,()=>H.run[t]?xn(H.load===t+1?H.TL:H.Tb):ee("stop"),()=>H.run[t]?"#ff5240":"#7b8794",void 0,5)),n([[1.82,1.06,-1.36],[1.82,.85,-1.18]],"up",1,()=>ee("s"),()=>xn(H.Tb),()=>Fl(H.Tb),()=>H.Gb>.1,4.6),n([[1.82,.73,-1.4],[1.82,.3,-1.27]],"dn",2,()=>ee("r"),()=>xn(H.Tk),()=>Fl(H.Tk),()=>H.Gb>.1,4.6);for(let[e,t]of[["1",2.044],["2A",2.344],["2B",2.644]])n([1.84,1.98,-t],"up",3,()=>ee("g"+e),()=>H.f[e]>.05?Ji(Zi[e]*H.f[e]):ee("stop"),()=>H.f[e]>.05?Fl(H.Ts):"#7b8794",void 0,4.4);n([1.725,1.4,-.64],"up",4,()=>ee("hotw"),()=>ic("cyl"),()=>Fl(H.Tw),void 0,5),n([.12,1.02,-2.344],"up",5,()=>ee("watp"),()=>`${Jn(H.pw,1)} ${ee("bar")}`,()=>H.pw>1?"#27b6ff":"#7b8794",void 0,4.4),n([.33,.95,-1.57],"up",0,()=>ee("pr"),()=>`${Jn(H.p)} ${ee("bar")}`,()=>"#ffc02e",()=>H.p<.95||H.p>1.9||H.open.mk,5),n([1.82,.56,-1.64],"dn",0,()=>ee("mud"),()=>`${Math.round(H.mud*100)} %`,()=>"#b98a4a",()=>H.mud>.2||H.flush,4.6),n([.2,.52,-1.15],"up",0,()=>ee("cnd"),()=>H.high?ee("full_"):`${Math.round(H.lift*100)} %`,()=>"#ffc02e",()=>H.lift>.5,5)}var vr=ht(),Vh=[];function Qx(n){let e=ge.flow&&!ge.meas;if(hu.hidden=!e,!e)return;let t=rt.clientWidth,i=rt.clientHeight;if(Vh.length=0,n||!Gl[0].w)for(let s of Gl)s.e.hidden=!1,s.e.firstChild.textContent=s.cap(),s.e.lastChild.textContent=s.v(),s.e.style.setProperty("--c",s.c()),s.w=s.e.offsetWidth,s.h=s.e.offsetHeight;for(let s of[...Gl].sort((r,o)=>r.pr-o.pr)){let r=!1,o,a,c,l,u;if(s.on())for(let h=0;h<s.ps.length&&!r;h++){let p=s.ps[h],m=vr.copy(p).sub(Ie.position).length();if(!(!ge.iso&&m>s.far)&&(vr.copy(p).project(Ie),!(vr.z>=1||vr.z<=-1)&&(o=(vr.x+1)/2*t,a=(1-vr.y)/2*i,c=ge.iso?.9:bt(1.9/m,.86,1),l=s.w*c,u=s.h*c,s.side==="up"||s.side==="rt"&&h?(o-=l/2,a-=u+8):s.side==="dn"||s.side==="rd"&&h?(o-=l/2,a+=9):(o+=9,a-=u/2),r=o>=4&&a>=64&&o+l<=t-4&&a+u<=i-78,r))){for(let g of Vh)if(o<g[2]+4&&o+l>g[0]-4&&a<g[3]+3&&a+u>g[1]-3){r=!1;break}}}s.e.style.opacity=r?1:0,r&&(Vh.push([o,a,o+l,a+u]),s.e.style.transform=`translate(${o.toFixed(1)}px,${a.toFixed(1)}px) scale(${c.toFixed(3)})`)}}var Ui=new Ut;xt.add(Ui);Ui.visible=!1;var Mp=new Ft({color:"#c8ee33",depthTest:!1,toneMapped:!1,transparent:!0}),bp=[0,1].map(()=>{let n=new Je(new sa(1,20,14),Mp);return n.renderOrder=20,Ui.add(n),n}),oi=new Je(new $n(1,1,1,10),Mp);oi.renderOrder=20;Ui.add(oi);var sn=[];function ey(n,e){let t=$x(n,e);t&&(sn.length>1&&(sn=[]),sn.push(t),Fi.click(!0),uu())}function uu(){Ui.visible=ge.meas&&sn.length>0,bp.forEach((e,t)=>{e.visible=!!sn[t],sn[t]&&e.position.copy(sn[t])}),oi.visible=sn.length>1;let n=ae("#ml");if(n.hidden=!(ge.meas&&sn.length>1),ge.meas&&fu(ee(sn.length===1?"m2":"m1"),sn.length>1?0:sn.length?1e9:6e3),sn.length>1){let[e,t]=sn,i=t.clone().sub(e);oi.position.copy(e).addScaledVector(i,.5),oi.scale.set(1,i.length(),1),oi.quaternion.setFromUnitVectors(ht(0,1,0),i.clone().normalize()),ae("b",n).textContent=Jn(i.length())+(st?" m":" м"),ae("s",n).textContent=`${ee("hor")} ${Jn(Math.hypot(i.x,i.z))} · ${ee("ver")} ${Jn(Math.abs(i.y))}`}ot=!0}function ty(){if(Ui.visible){for(let n of bp)n.visible&&n.scale.setScalar(Math.tan(Ie.fov/114.6)*Ie.position.distanceTo(n.position)*.013);if(sn.length>1){let n=Math.tan(Ie.fov/114.6)*Ie.position.distanceTo(oi.position)*.0042;oi.scale.x=oi.scale.z=n;let e=oi.position.clone().project(Ie),t=ae("#ml");t.style.transform=`translate(${bt((e.x+1)/2*innerWidth,90,innerWidth-90)}px,${bt((1-e.y)/2*innerHeight,90,innerHeight-130)}px) translate(-50%,-135%)`,t.style.opacity=e.z<1?1:0}}}var je=null,ci=new Je(new mn(.046,.112),new Ft({map:Pa(128,312,n=>{n.strokeStyle="#c8ee33",n.lineWidth=16,n.beginPath(),n.roundRect(12,12,104,288,22),n.fillStyle="#c8ee3333",n.fill(),n.stroke()}),transparent:!0,depthWrite:!1,toneMapped:!1}));ci.visible=!1;ci.renderOrder=7;vn.add(ci);var ny={door:()=>Ia>.5,time:()=>je?je.t:0};function du(){H.reset(),H.k2off=!1;for(let n=0;n<260;n++)H.step(.1);Ee.uMv.value=-1,Pi=-1,Ba(),pe.valves.forEach((n,e)=>{La[e].g=0}),Cs(),ot=!0}function iy(n){du(),un(null),ge.door&&mt("door",!1),ge.meas&&mt("meas",!1),je={f:n,i:0,t:0,end:0},n.start(H,cc),Ba(),Fi.beep(3),ge.flow||mt("flow",!0),Oa(!0)}function nu(){let n=je;je=null,Pi=-1,ci.visible=!1,Ee.uMv.value=-1,n&&(n.f.done?.(H),du()),Oa()}function Lf(n){if(Pi=-1,ci.visible=!1,!je||je.end)return;let e=je.f.steps[je.i],t=e.at;if(t.v)Pi=Qh(t.v),n&&Rs(null,Pi);else if(t.br){let i=cc(t.br);ci.position.set(i.lever.position.x,i.lever.position.y,.1035),ci.visible=!0,n&&(je.i||je.f.k!=="pump")&&(ge.door=!1,mt("door",!0))}else t.p?(n&&Rs(t.p,-1,e.move?2.4:1.5),t.p!=="el"&&(un(null),In=t.p,Ee.uHi.value=e.move?-1:kn[t.p])):t.ui==="tout"&&n&&mt("tout",!0)}function Oa(n){let e=ae("#flt");e.hidden=!ge.alarm&&!je,document.body.classList.toggle("fault",!!je);let t=ae(".bd",e);if(t.replaceChildren(),ae("h3",e).textContent=je?je.f.n[st]:ee("fT"),!je){t.append(...vf.map(r=>_e("button",{className:"li",onclick:()=>iy(r)},_e("b",{textContent:r.n[st]}),_e("span",{textContent:r.c[st]}))));return}let i=je.f,s=i.steps.length;if(je.end){t.append(_e("p",{className:"good",textContent:i.end[st]}),_e("footer",{},_e("button",{className:"go",textContent:ee("done"),onclick:nu})));return}t.append(_e("p",{className:"why",textContent:i.c[st]}),_e("p",{className:"do"},_e("i",{textContent:`${je.i+1}/${s}`}),i.steps[je.i].t[st]),_e("p",{className:"lv",textContent:i.live(H)[st]}),_e("p",{className:"warn",hidden:!0}),_e("footer",{},_e("button",{textContent:ee("quit"),onclick:nu}),_e("button",{className:"go",textContent:ee("where"),onclick:()=>Lf(!0)}))),n&&Lf(!0)}function sy(n){if(!je||je.end)return;je.t+=n,ci.visible&&(ci.material.opacity=.7+.3*Math.sin(performance.now()*.006),Li=!0);let e=je.f.steps[je.i],t=e.warn?.(H),i=ae("#flt .warn");if(i){i.hidden=!t,t&&(i.textContent=t[st]);let s=ae("#flt .lv"),r=je.f.live(H)[st];s.textContent!==r&&(s.textContent=r)}if(e.also&&(Pi=H.open[e.at.v]?Qh(e.also):Qh(e.at.v)),e.move){let s=bt(je.t/e.sec,0,1),r=Math.sin(Math.PI*s)**.6;Ee.uMv.value=kn[e.move],Ee.uMvD.value.set(-.42*r,.02*r,0),ot=!0}e.ok(H,cc,ny)&&(e.move&&(Ee.uMv.value=-1),je.i++,je.t=0,Fi.beep(1),je.i>=je.f.steps.length&&(je.end=1,je.f.done?.(H),Pi=-1,ci.visible=!1),Oa(!0))}var Fa=new Ut;xt.add(Fa);Fa.visible=!1;{let n=new Ft({color:"#5a4327",transparent:!0,opacity:.86}),e=new Je(new $n(.005,.008,.4,14),n);e.position.set(1.875,.37,-1.642);let t=new Je(new $n(.125,.1,.24,32,1,!0),new Ft({color:"#2b333c",side:tn})),i=new Je(new Ei(.112,32),n);t.position.set(1.875,.12,-1.642),i.rotation.x=-Math.PI/2,i.position.set(1.875,.16,-1.642),Fa.add(e,t,i)}var Wl=null;(async()=>{try{Wl=await window.claude?.use?.("downloads")??null}catch{}})();function ry(){let n=innerWidth,e=innerHeight,t=bt(2400/Math.max(n,e),1,3),i=pt.getPixelRatio();pt.setPixelRatio(t),pt.setSize(n,e,!1),cp();let s=Ui.visible;pt.render(xt,Ie);let r=document.createElement("canvas");r.width=rt.width,r.height=rt.height;let o=r.getContext("2d");o.drawImage(rt,0,0),Ui.visible=s,pt.setPixelRatio(i),pt.setSize(n,e,!1),ot=!0;let a=Math.min(r.width,r.height)/1e3,c=250*a,l=c*448/2048;o.save(),o.globalAlpha=.55,o.fillStyle="#0b1626",o.beginPath(),o.roundRect(r.width-c-36*a,r.height-l-36*a,c+12*a,l+12*a,14*a),o.fill(),o.restore();let u=document.createElement("canvas");u.width=Hl.width,u.height=Hl.height;let h=u.getContext("2d");h.drawImage(Hl,0,0),h.globalCompositeOperation="source-in",h.fillStyle="#c8ee33",h.fillRect(0,0,u.width,u.height),o.drawImage(u,r.width-c-30*a,r.height-l-30*a,c,l),r.toBlob(p=>{let m=URL.createObjectURL(p),g=ae("#ph"),v="ZODPRO kotelnaya.jpg";URL.revokeObjectURL(g.dataset.u||""),g.dataset.u=m,ae("img",g).src=m;let d=ae("a",g);if(d.href=m,d.download=v,d.textContent=ee("savF"),ae("span",g).textContent=ee("saveP"),g.hidden=!1,d.onclick=Wl?f=>{f.preventDefault(),Wl.save({filename:v,data:p}).then(()=>{g.hidden=!0}).catch(()=>{})}:null,!Wl)try{d.click()}catch{}},"image/jpeg",.92)}var Pr=new Ut;Pr.visible=!1;xt.add(Pr);var Rn=null,rc="",Df=!1,wa={uRes:Oe(new ke(1,1)),uD:Oe(1),uK:Oe(new Float32Array(64)),uB:Oe(.07),tL:Oe(null)},Ci=18;async function ay(){if(Rn||Df||!pe.dims)return;Df=!0;try{await document.fonts.load("600 12px Inter","0123456789×Ø,−DN")}catch{}let{c:n,t:e}=pe.dims,t=devicePixelRatio>1?2:1,i=document.createElement("canvas"),s=i.getContext("2d"),r=`600 ${12*t}px Inter, "Segoe UI", Roboto, system-ui, sans-serif`,o=[],a=new Map;s.font=r,n.forEach((P,B)=>{P.O=ht(...P.o),P.D=ht(...P.d),P.U=ht(...P.u),P.v.slice(1).forEach((W,D)=>{let Y=P.v[D];o.push({k:B,p:P.p,m:P.O.clone().addScaledVector(P.D,(Y+W)/2),len:W-Y,s:String(Math.round((W-Y)*1e3)),kind:2})})});for(let[P,B,W,D,Y,re,fe,De]of e)o.push({k:-1,p:Y?4.5:6,m:ht(P,B,W),s:D,kind:Y,n:re,f:fe,side:De});let c=1,l=1,u=512*t,h=(Ci+2)*t;for(let P of o){let B=P.kind+P.s,W=a.get(B);if(!W){let D=Math.ceil(s.measureText(P.s).width/t)+11;c+D*t+1>u&&(c=1,l+=h),W={x:c,y:l,w:D,s:P.s,kind:P.kind},c+=D*t+2,a.set(B,W)}P.e=W,P.w=W.w}i.width=u,i.height=l+h,s.font=r,s.textAlign="center",s.textBaseline="middle";for(let P of a.values())s.fillStyle=P.kind===1?"#2a4a6cee":"#0b1626e6",s.beginPath(),s.roundRect(P.x,P.y,P.w*t,Ci*t,4.5*t),s.fill(),s.fillStyle=P.kind?"#fff":"#c8ee33",s.fillText(P.s,P.x+P.w*t/2,P.y+(Ci/2+.7)*t);let p=new Si(i);p.generateMipmaps=!1,p.minFilter=p.magFilter=pn,p.flipY=!1,wa.tL.value=p;let m=o.length,g=new Float32Array(m*12),v=new Float32Array(m*8),d=new Float32Array(m*8),f=new Float32Array(m*12),w=[];o.forEach((P,B)=>{for(let D=0;D<4;D++){let Y=D&1,re=D>>1;g.set([P.m.x,P.m.y,P.m.z],(B*4+D)*3),v.set([(Y-.5)*P.w,(.5-re)*Ci],(B*4+D)*2),d.set([(P.e.x+Y*P.w*t)/i.width,(P.e.y+re*Ci*t)/i.height],(B*4+D)*2)}let W=B*4;w.push(W,W+2,W+1,W+1,W+2,W+3)});let S=new Nt,x=(P,B,W,D)=>{let Y=new ft(W,D);return P.setAttribute(B,Y),Y};x(S,"position",g,3).setUsage(hr),x(S,"aC",v,2),x(S,"aU",d,2);let T=x(S,"aS",f,3);T.setUsage(hr),S.setIndex(w);let E=(P,B)=>new ln({uniforms:wa,vertexShader:P,fragmentShader:B,transparent:!0,depthWrite:!1,side:tn,toneMapped:!1}),R=new Je(S,E(`attribute vec2 aC, aU; attribute vec3 aS; uniform vec2 uRes; uniform float uD, uB; varying vec2 vU; void main() { vU = aU; vec3 a = (viewMatrix * vec4(position, 1.)).xyz; if (aS.z < .5 || a.z > -.05) { gl_Position = vec4(0., 0., -2., 1.); return; }
    vec4 c = projectionMatrix * vec4(a, 1.), q = projectionMatrix * vec4(a * (1. - min(uB * 2.4 / length(a), .5)), 1.); vec2 s = floor(((c.xy / c.w * .5 + .5) * uRes + aS.xy - abs(aC)) * uD + .5) / uD + abs(aC) + aC; gl_Position = vec4((s / uRes * 2. - 1.) * q.w, q.z, q.w); }`,"uniform sampler2D tL; varying vec2 vU; void main() { gl_FragColor = texture2D(tL, vU); if (gl_FragColor.a < .02) discard; }")),I=[],_=[],M=[],C=[],U=(P,B,W,D)=>{let Y=I.length/3;for(let re of[-1,1])for(let fe of[-1,1]){let[De,Ze]=re<0||W>1.5?[P,B]:[B,P];I.push(De.x,De.y,De.z),_.push(Ze.x,Ze.y,Ze.z),M.push(fe,re,W,D)}C.push(Y,Y+1,Y+2,Y+2,Y+1,Y+3)};n.forEach((P,B)=>{let W=D=>P.O.clone().addScaledVector(P.D,D);P.v.forEach((D,Y)=>{P.w[Y]&&U(W(D).addScaledVector(P.U,-.012),W(D).addScaledVector(P.U,P.w[Y]),1,B)}),U(W(0),W(P.v.at(-1)),0,B);for(let D of P.v)U(W(D),W(D).addScaledVector(P.D,.02),2,B)});let N=new Nt;x(N,"position",new Float32Array(I),3),x(N,"aO",new Float32Array(_),3),x(N,"aE",new Float32Array(M),4),N.setIndex(C);let k=new Je(N,E(`attribute vec3 aO; attribute vec4 aE; uniform float uK[64], uB; uniform vec2 uRes; varying vec2 vS; void main() { vec3 a = (viewMatrix * vec4(position, 1.)).xyz, b = (viewMatrix * vec4(aO, 1.)).xyz; const float n = -.05; if (uK[int(aE.w + .5)] < .5 || a.z > n && (b.z > n || aE.z > 1.5)) { gl_Position = vec4(0., 0., -2., 1.); return; }
    if (a.z > n) a = mix(a, b, (a.z - n) / (a.z - b.z)); else if (b.z > n) b = mix(b, a, (b.z - n) / (b.z - a.z)); vec4 ca = projectionMatrix * vec4(a, 1.), cb = projectionMatrix * vec4(b, 1.); vec2 pa = ca.xy / ca.w * .5 * uRes, s = cb.xy / cb.w * .5 * uRes - pa, o; float l = length(s), h; s = l > 1e-4 ? s / l : vec2(1., 0.);
    if (aE.z > 1.5) { vec2 t = normalize(s + vec2(-s.y, s.x)); h = 2.3; o = t * aE.y * 6. + vec2(-t.y, t.x) * aE.x * h; } else { h = aE.z > .5 ? 1.4 : 2.; o = vec2(-s.y, s.x) * aE.y * aE.x * h; } vS = vec2(aE.x * h, aE.z); vec4 q = projectionMatrix * vec4(a * (1. - min(uB / length(a), .5)), 1.); gl_Position = vec4((pa + o) * 2. / uRes * q.w, q.z, q.w); }`,"varying vec2 vS; void main() { float d = abs(vS.x), w = step(.5, vS.y) * step(vS.y, 1.5), t = step(1.5, vS.y), c = t > .5 ? 1.05 : w > .5 ? .4 : .7, h = t > .5 ? 2.3 : w > .5 ? 1.4 : 2., k = 1. - smoothstep(c - .4, c + .5, d); gl_FragColor = vec4(mix(vec3(.043, .086, .149), w > .5 ? vec3(.93) : vec3(.784, .933, .2), k), max(k, (1. - smoothstep(h - 1., h, d)) * .7)); }"));R.material.depthTest=!1,k.renderOrder=21,R.renderOrder=22,k.frustumCulled=R.frustumCulled=!1,Pr.add(k,R),Rn={C:n,L:o,S:T,P:S.attributes.position},rc="",ot=!0}var Nl=ht(),Bl=ht(),oy=ht(),xa=[];function Uf(n){if(!xa.length){for(let o of["boiler1","boiler2","boiler3","el","scala","conlift","r1"])xa.push([...pe.box[o],.025]);for(let o of["cyl","tank_r","exp8"])xa.push([...pe.box[o],.06]);xa.push([1.825,1,-2.783,1.925,1.1,-1.851,.012],[1.825,.7,-2.783,1.925,.8,-1.851,.012],[1.825,.7,-1.851,1.925,1.18,-1.753,.012])}let e=Ie.position,t=[e.x,e.y,e.z],i=[n.x-e.x,n.y-e.y,n.z-e.z],s=Math.hypot(...i),r=1-.05/s;for(let o of xa){let a=0,c=r;for(let l=0;l<3&&a<c;l++){let u=o[l]+o[6],h=o[l+3]-o[6];if(Math.abs(i[l])<1e-6){(t[l]<u||t[l]>h)&&(a=2);continue}let p=(u-t[l])/i[l],m=(h-t[l])/i[l];p>m&&([p,m]=[m,p]),a=Math.max(a,p),c=Math.min(c,m)}if(a<c)return!0}return!1}function ly(){if(!Rn||!Pr.visible)return;let n=rt.clientWidth,e=rt.clientHeight,t=Ie.position,i=[...Ie.matrixWorld.elements.map(d=>Math.round(d*2e3)),Math.round(Ie.fov*20),n,e,ge.floor].join();if(i===rc)return;rc=i,wa.uRes.value.set(n,e),wa.uD.value=pt.getPixelRatio();let s=e/(2*Math.tan(Ie.fov/114.592)),r=d=>d===1?t.x>.02:d===2?t.x<_n-.02:d===3?t.z<-.02:t.y>0,o=d=>(Nl.copy(d).project(Ie),[(Nl.x+1)/2*n,(1-Nl.y)/2*e,Nl.z]),a=new Set,c=qt?[[n-215,e-222,n,e],...ge.iso?[]:[[0,e-224,142,e]]]:[[n/2-92,e-146,n/2+92,e],[n-180,e-76,n,e]],l=62,u=e-(qt?92:84),h=Math.min(70,Math.round(n*e/(qt?12500:2e4)));for(let d of Rn.C){let f=bt(oy.copy(t).sub(d.O).dot(d.D),0,d.v.at(-1));d.q=s/Math.max(.2,Bl.copy(d.O).addScaledVector(d.D,f).distanceTo(t)),d.on=r(d.s)&&d.q>=(ge.iso?[0,.55,.8][d.p]??1:1)*d.n&&(!d.f||ge.floor)}let p=[];for(let d of Rn.L){if(d.see=0,d.k>=0?!Rn.C[d.k].on:!r(d.side)||d.f&&!ge.floor)continue;let f=d.m.distanceTo(t);d.q=s/Math.max(.2,f),!(d.k<0&&d.q<d.n)&&p.push(d)}p.sort((d,f)=>d.p-f.p||f.q-d.q);let m=(d,f,w,S,x)=>{if(c.length>=h+2)return!1;let T=f+S-d.w/2,E=w+x-Ci/2,R=T+d.w,I=E+Ci;if(T<4||R>n-4||E<l||I>u)return!1;for(let _ of c)if(T<_[2]+2&&R>_[0]-2&&E<_[3]+1&&I>_[1]-1)return!1;return c.push([T,E,R,I]),d.see=1,d.dx=S,d.dy=-x,d.k>=0&&a.add(d.k),!0};for(let d of p){let f=d.k>=0?Rn.C[d.k]:null;if(!f){let[S,x,T]=o(d.m);T<1&&T>-1&&!Uf(d.m)&&(d.kind?m(d,S,x,0,0)||m(d,S,x,0,24)||m(d,S,x,0,-24):m(d,S,x,0,0)||m(d,S,x,0,-22)||m(d,S,x,0,22));continue}d.at||=d.m.clone();let w=Math.min(.03,d.len/2);for(let S of d.len>.6?[0,-.14,.14,-.27,.27,-.38,.38]:[0]){d.at.copy(d.m).addScaledVector(f.D,S*d.len);let[x,T,E]=o(d.at);if(E>=1||E<=-1||x<0||x>n||T<0||T>e||Uf(d.at))continue;let R=o(Bl.copy(d.at).addScaledVector(f.D,-w)),I=o(Bl.copy(d.at).addScaledVector(f.D,w)),_=I[0]-R[0],M=I[1]-R[1],C=Math.hypot(_,M);if(C<.01)break;let U=C/(2*w)*d.len,N=-M/C,k=_/C,P=Math.abs(_/C)*d.w+Math.abs(M/C)*Ci+7;if(U>=P){if(m(d,x,T,0,0))break;continue}if(U<4||f.p>3.5)break;let B=o(Bl.copy(d.at).addScaledVector(f.U,.03)),W=(B[0]-x)*N+(B[1]-T)*k>0?-1:1,D=Math.abs(N)*d.w/2+Math.abs(k)*Ci/2+6;if(m(d,x,T,N*D*W,k*D*W)||m(d,x,T,-N*D*W,-k*D*W)||m(d,x,T,N*(D+20)*W,k*(D+20)*W))break;break}}let g=Rn.S.array,v=Rn.P.array;Rn.L.forEach((d,f)=>{for(let w=0;w<4;w++){let S=(f*4+w)*3;g[S]=d.dx||0,g[S+1]=d.dy||0,g[S+2]=d.see,d.at&&(v[S]=d.at.x,v[S+1]=d.at.y,v[S+2]=d.at.z)}}),Rn.S.needsUpdate=Rn.P.needsUpdate=!0,Rn.C.forEach((d,f)=>{wa.uK.value[f]=a.has(f)?1:0})}var ge={flow:!1,iso:!1,floor:!1,look:!1,more:!1,num:!1,door:!1,eq:!1,snd:!1,meas:!1,alarm:!1,tout:!1},Fi=_f(),_e=(n,e={},...t)=>{let i=Object.assign(document.createElement(n),e);return i.append(...t),i},cy=!!(document.fullscreenEnabled&&document.documentElement.requestFullscreen),hy=["flow","iso","floor","look","more"],uy=["meas","alarm","tout","snd","photo","qual","full"].filter(n=>n!=="full"||cy),ql=["look","more","tout"],dy={flow:'<path d="M12 3s6.5 7 6.5 11.4a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/>',iso:'<path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>',floor:'<path d="M3 8L12 3.5 21 8l-9 4.5z" stroke-dasharray="2.3 2.3"/><path d="M3 13l9 4.5 9-4.5M3 17l9 4.5 9-4.5"/>',look:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.6-2.2-.5-1.4.4-2.8 2-2.8H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10z"/><path d="M7.5 11.5v.01M10.5 7.6v.01M15.3 8.2v.01" stroke-width="2.6"/>',more:'<path d="M5.5 12v.01M12 12v.01M18.5 12v.01" stroke-width="3.2"/>',alarm:'<path d="M12 3.5L21.5 20h-19z"/><path d="M12 10v4.5M12 17.2v.01"/>',tout:'<path d="M10 4.5a2 2 0 0 1 4 0V14a4 4 0 1 1-4 0z"/><path d="M12 9v8.5"/>',meas:'<path d="M3 15.5L15.5 3 21 8.5 8.5 21z"/><path d="M7 11.5l2 2M10 8.5l2.8 2.8M13 5.5l2 2"/>',snd:'<path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',photo:'<path d="M4 7.5h3.5L9 5h6l1.5 2.5H20V19H4z"/><circle cx="12" cy="13" r="3.4"/>',qual:'<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5.5"/>',full:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'},Ff=n=>{let e=document.createElementNS("http://www.w3.org/2000/svg","svg");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),e.innerHTML=dy[n],e},Xl=(n,e)=>document.querySelectorAll(`button[data-k=${n}]`).forEach(t=>t.setAttribute("aria-pressed",e)),fy=n=>(n>0?"+":n<0?"−":"")+Math.abs(n)+" °C",Sp=n=>ee(n==="qual"?"q"+it.q:n);function mt(n,e=!ge[n]){if("ABC".includes(n)){it[n].on=it[n].on?0:1,Xl(n,!!it[n].on),Rr(),Da();return}if(n==="qual"){it.q=(it.q+1)%3,Rr(),Pp();let t=ae("#more [data-k=qual] b");t&&(t.textContent=Sp(n));return}if(e&&ge.more&&n!=="more"&&n!=="snd"&&mt("more",!1),n==="photo")return ry();if(n==="full"){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});return}if(ge[n]=e,Xl(n,e),n==="floor"&&(Di.visible=e,Ee.uGlass.value=e?1:0,Er.depthWrite=!e,As.visible=!e,tc(),cu()),n==="flow"&&(Ee.uFl.value=e?1:0,e||(hu.hidden=!0)),n==="num"&&(li.visible=e),n==="door"&&(Ia=e?1:0,e&&Rs("el")),n==="eq"){if(e){for(let t of ql)ge[t]&&mt(t,!1);Cs()}ae("#eq").hidden=!e,ae("#menu").setAttribute("aria-expanded",e),document.body.classList.toggle("menu",e)}if(ql.includes(n)){if(e){for(let t of ql)t!==n&&ge[t]&&mt(t,!1);ge.eq&&mt("eq",!1)}ae("#look").hidden=!ge.look,ae("#more").hidden=!ge.more,ae("#tp").hidden=!ge.tout,document.body.classList.toggle("pan",ge.look||ge.more||ge.tout),e&&Ar(),n==="tout"&&(Na(),e&&!ge.iso&&!je&&(Wt={t:0,a:[$t.x,$t.y,$t.z,Kn,ws,Pn],b:ns}))}if(n==="snd"&&(Fi.set(e),Fi.on!==e&&(ge[n]=!1,Xl(n,!1))),n==="alarm"&&(!e&&je&&nu(),e&&ge.eq&&mt("eq",!1),Oa()),n==="meas"&&(sn=[],e?(un(null),ay()):Ar(),Pr.visible=e,rc="",document.body.classList.toggle("meas",e),uu(),Na()),n==="iso"){if(Wt=null,ts.visible=zn.visible=!e,ou.visible=e,yr&&(yr.visible=!e),xt.background=Ki(e?"#101d2e":"#05080d"),document.body.classList.toggle("iso",e),e){He.t.set(1.05,1.1,-2.5),He.z=1;let t=innerWidth<innerHeight*.8;He.pit=t?.62:.5,He.yaw=t?-2.5:-2.25,Nf=ge.floor,ge.floor||mt("floor",!0),fu(ee(qt?"isotipm":"isotip"),6e3)}else Ar(),!Nf&&ge.floor&&mt("floor",!1);tc(),Da(),sc=0}ot=!0}var Nf=!1,ya=!1;function Ep(n){Ee.uSys.value=Ee.uSys.value===n?0:n,document.querySelectorAll("#eq .sys button").forEach((e,t)=>e.setAttribute("aria-pressed",Ee.uSys.value===t+1)),Ee.uSys.value&&(Di.visible||mt("floor",!0),ge.flow||mt("flow",!0)),ot=!0}var py=["#30343a","linear-gradient(135deg,#a4a6a7,#7d8184)","linear-gradient(118deg,#f3f2ee 38%,#a2a2a6 44%,#f3f2ee 50%,#f0efea 68%,#c3a779 71%,#f3f2ee 75%)"],my={A:["#ffd9a8","#fff1dc","#fffaf3","#dbe9ff"],B:["#ffe3bf","#cfe4ff","#5aa9ff","#c8ee33","#ff4f8b"],C:["#c8ee33","#ffffff","#3d8bff","#ff4a3d"]};function Cs(){document.documentElement.lang=st?"uz":"ru",ae("#menu").textContent=ee("eq"),ae("#lng").textContent=st?"RU":"UZ",ae("#home").hidden=!Zl,document.body.classList.toggle("sh",!!Zl),ae("#home u").textContent=ee("home"),ae("#home").setAttribute("aria-label",ee("homeA")),ae("#eq h3").textContent=ee("sys"),ae("#rst").textContent=ee("rst"),ae("#mx").textContent=ee("measX"),ae("#bar").replaceChildren(...hy.map(i=>{let s=_e("button",{onclick:()=>mt(i)},Ff(i),_e("u",{textContent:ee(i)}));return s.dataset.k=i,s.setAttribute("aria-pressed",ge[i]),s})),ae("#more").replaceChildren(...uy.map(i=>{let s=_e("button",{onclick:()=>mt(i)},Ff(i),_e("span",{},_e("b",{textContent:Sp(i)}),ee(i+"D")));return s.dataset.k=i,i==="snd"&&(s.append(_e("i",{className:"tg"})),s.setAttribute("aria-pressed",ge.snd)),s})),ae("#more").hidden=!ge.more,ae("#eq .sys").replaceChildren(...Ch.slice(1,8).map((i,s)=>{let r=_e("button",{onclick:()=>Ep(s+1)},_e("i"),st?i.uz:i.ru);return r.style.setProperty("--c",i.c),r.setAttribute("aria-pressed",Ee.uSys.value===s+1),r}));let n=ae("#eq .num");n.replaceChildren(ee("num"),_e("i",{className:"tg"})),n.setAttribute("aria-pressed",ge.num),n.onclick=()=>mt("num"),ae("#eq ul").replaceChildren(...Ph.map(i=>{let s=Pl(i);return _e("li",{},_e("button",{onclick:()=>{un(i),Rs(i)}},_e("span",{className:"pos",textContent:s.p}),s.n[st]))}),...pe?[_e("li",{className:"hd"},Object.assign(_e("button",{onclick:()=>{ya=!ya;let i=ae("#eq ul"),s=i.scrollTop;Cs(),i.scrollTop=s}},`${ee("valves")} · ${pe.valves.length}`,_e("u",{textContent:ya?"−":"+"})),{ariaExpanded:ya})),...ya?pe.valves.map((i,s)=>_e("li",{},_e("button",{onclick:()=>{un(null,s),Rs(null,s)}},_e("i",{className:H.open[i.k]?"vd on":"vd"}),Bh(i.k)[0][st]))):[]]:[]),ae("#look").replaceChildren(_e("section",{className:"tl"},_e("h3",{textContent:ee("tileT")}),...py.map((i,s)=>{let r=_e("button",{title:qh.tiles[st][s],onclick:()=>jf(s)},_e("i"));return r.firstChild.style.background=i,r.setAttribute("aria-pressed",it.tile===s),r.setAttribute("aria-label",qh.tiles[st][s]),r})),...[..."ABC"].map(i=>{let s=_e("button",{className:"on",onclick:()=>mt(i)},_e("i",{className:"tg"}),ee(i+"l")),r=_e("input",{type:"range",min:5,max:200,step:5,value:it[i].v,oninput:l=>{it[i].v=+l.target.value,a()}}),o=_e("div",{className:"sw"}),a=()=>{it[i].on=1,Xl(i,!0),Rr(),Da()},c=l=>{it[i].c=l,a(),[...o.querySelectorAll("button")].forEach(u=>u.setAttribute("aria-pressed",u.dataset.c===l))};return s.dataset.k=i,s.setAttribute("aria-pressed",!!it[i].on),r.setAttribute("aria-label",ee(i+"l")),o.append(...my[i].map(l=>{let u=_e("button",{onclick:()=>c(l),title:l});return u.dataset.c=l,u.style.setProperty("--s",l),u.setAttribute("aria-pressed",it[i].c===l),u}),_e("label",{title:ee("own")},_e("input",{type:"color",value:it[i].c,ariaLabel:ee("own"),oninput:l=>c(l.target.value)}))),_e("section",{},_e("h3",{},s,r),o)}),_e("footer",{},_e("button",{textContent:ee("reset"),onclick:()=>{for(let i of"ABC")it[i]={...xr[i]};Rr(),Da(),Cs()}}),_e("button",{textContent:ee("ok"),onclick:()=>mt("look",!1)}))),ae("#look").hidden=!ge.look,In&&un(In);let e=ae("#tp"),t=_e("input",{type:"range",min:-15,max:20,step:1,value:H?.tout??-15,oninput:i=>{H.tout=+i.target.value,Na(),ot=!0}});t.setAttribute("aria-label",ee("toutT")),e.replaceChildren(_e("h3",{},ee("toutT"),_e("output")),t,_e("p"),Object.assign(_e("button",{className:"x",textContent:"×",onclick:()=>mt("tout",!1)}),{ariaLabel:ee("close")})),e.hidden=!ge.tout,Na(),Oa(),Ii>=0&&un(null,Ii),uu()}function Na(){if(!H)return;let n=ae("#tp");if(!n.hidden){ae("output",n).textContent=fy(H.tout);let e=H.run[0]+H.run[1]+H.run[2];ae("input",n).value=H.tout,ae("p",n).textContent=`${st?`${e} ta ${ee("tout1")}`:`${ee("tout1")}: ${e}`}. ${ee(H.short&&H.n>0?"short":"enough")}`}ae("#mx").hidden=!ge.meas,ae("#rst").hidden=!!je||ge.meas||!H.changed(),ae("#over").hidden=!(H.over&&H.open.mk)||!!je,ae("#over").textContent=ee("over")}var Gh=[.5,1,2];function hc(){let n=ae("#lens");n.children.length||n.append(...Gh.map(t=>_e("button",{textContent:t+"x",onclick:()=>{Wt=null,Pn=t,hc(),ot=!0}})));let e=0;Gh.forEach((t,i)=>{Math.abs(Math.log(Pn/t))<Math.abs(Math.log(Pn/Gh[e]))&&(e=i)}),[...n.children].forEach((t,i)=>t.setAttribute("aria-pressed",i===e))}var Tp=()=>{};ae("#home").onclick=()=>Tp();ae("#menu").onclick=()=>mt("eq");ae("#eq .x").onclick=()=>{mt("eq",!1),Ee.uSys.value&&Ep(Ee.uSys.value)};ae("#card .x").onclick=()=>un(null);ae("#card .go").onclick=()=>Ii>=0?Rs(null,Ii):In&&Rs(In);ae("#lng").onclick=()=>{st=1-st,it.L=st,Rr(),Cs()};ae("#rst").onclick=()=>{du(),un(null)};ae("#mx").onclick=()=>mt("meas",!1);ae("#flt .x").onclick=()=>mt("alarm",!1);ae("#ph .x").onclick=()=>{ae("#ph").hidden=!0};addEventListener("keydown",n=>{if(!n.target.closest?.("input")){if(Cn[n.code]=1,n.code==="Escape"){un(null);for(let e of["eq",...ql,"meas"])ge[e]&&mt(e,!1);ae("#ph").hidden=!0}n.code==="KeyZ"&&(ge.iso?He.z=1:Pn=Pn>1.05?1:3,ot=!0),(n.code.startsWith("Arrow")||n.code==="Space")&&n.preventDefault()}});addEventListener("keyup",n=>{Cn[n.code]=0});addEventListener("blur",()=>{for(let n in Cn)Cn[n]=0});var Qn=new Map,wp=()=>{let[n,e]=[...Qn.values()];return[(n[0]+e[0])/2,(n[1]+e[1])/2,Math.hypot(n[0]-e[0],n[1]-e[1])]},ac=0,Sa=null;rt.addEventListener("pointerdown",n=>{rt.setPointerCapture(n.pointerId),Qn.set(n.pointerId,[n.clientX,n.clientY]),Qn.size===1&&(ac=0),Qn.size===2&&(Sa=wp()),rt.classList.add("drag"),ge.meas||Ar(),ge.more&&mt("more",!1)});var Bf=(n,e)=>{let t=2*Math.tan(Ie.fov/114.6)*xp()/rt.clientHeight,i=Math.sin(He.yaw),s=Math.cos(He.yaw),r=Math.sin(He.pit);He.t.x=bt(He.t.x-(s*n+i*r*e)*t,-1,3),He.t.z=bt(He.t.z-(-i*n+s*r*e)*t,-6.4,.8),He.t.y=bt(He.t.y+Math.cos(He.pit)*e*t,-.2,3)};rt.addEventListener("pointermove",n=>{let e=Qn.get(n.pointerId);if(!e){Yl=[n.clientX,n.clientY];return}let t=n.clientX-e[0],i=n.clientY-e[1];if(Qn.set(n.pointerId,[n.clientX,n.clientY]),ac+=Math.abs(t)+Math.abs(i),Qn.size===2){let s=wp(),r=s[2]/Math.max(20,Sa[2]);ge.iso?(Wt=null,He.z=bt(He.z*r,.7,6),Bf(s[0]-Sa[0],s[1]-Sa[1])):Pn=Ts=bt(Ts*r,.5,5),hc(),Sa=s,ot=!0;return}if(ac>4){if(Wt=null,ge.iso)n.buttons&2||n.shiftKey?Bf(t,i):(He.yaw-=t*.007/Math.sqrt(He.z),He.pit=bt(He.pit+i*.006/Math.sqrt(He.z),.04,1.5));else{let s=Ie.fov*.0175/rt.clientHeight*(qt?1.5:1.15);Kn+=t*s,ws+=i*s}ot=!0}});var Ap=n=>{Qn.delete(n.pointerId)&&(Qn.size||rt.classList.remove("drag"),n.type==="pointerup"&&ac<7&&!Qn.size&&gy(n.clientX,n.clientY))};rt.addEventListener("pointerup",Ap);rt.addEventListener("pointercancel",Ap);rt.addEventListener("wheel",n=>{n.preventDefault();let e=Math.exp(-n.deltaY*.0012);ge.iso?He.z=bt(He.z*e,.7,6):(Pn=bt(Pn*e,.5,5),hc()),ot=!0},{passive:!1});rt.addEventListener("contextmenu",n=>n.preventDefault());function gy(n,e){if(ge.meas)return ey(n,e);let t=pp(n,e);if(!t)return un(null);if(t.v!==void 0){op(t.v),un(null,t.v,t.o);return}if(t.exit)return Tp(1);if(t.door){Ia?mt("door",!1):(ge.door=!1,mt("door",!0),un("el"));return}if(t.br!==void 0){let s=jn[t.br];s.on=!s.on,Fi.click(s.on),Ba(),Ua(!0);return}t.k==="dirtmag"&&je?.f.k==="mud"&&je.i===0&&(H.flush=!0);let i=mp(t.o);In===t.k&&(i?i.i:-1)===gp?un(null):un(t.k,-1,t.o)}var Yl=null,Of=0,Cr=ae("#joy"),Rp=ae("#joy b");Cr.addEventListener("pointerdown",n=>{Cr.setPointerCapture(n.pointerId),Cp(n),Ar()});var Cp=n=>{let e=Cr.getBoundingClientRect(),t=(n.clientX-e.left-e.width/2)/44,i=(n.clientY-e.top-e.height/2)/44,s=Math.max(1,Math.hypot(t,i));es.x=t/s,es.y=i/s,Rp.style.transform=`translate(${es.x*34}px,${es.y*34}px)`};Cr.addEventListener("pointermove",n=>{Cr.hasPointerCapture(n.pointerId)&&Cp(n)});for(let n of["pointerup","pointercancel"])Cr.addEventListener(n,()=>{es.x=es.y=0,Rp.style.transform=""});var zf=0,Ar=()=>{ae("#tip").style.opacity=0},fu=(n,e)=>{clearTimeout(zf);let t=ae("#tip");t.textContent=n,t.style.opacity=e?1:0,e&&e<1e8&&(zf=setTimeout(Ar,e))},ji={on:!1,t:0,T:0},Ip=()=>{},vy=()=>{},_y=async()=>{},xy=async()=>{};function Pp(){let n=devicePixelRatio||1;Ta=it.q===1?Math.min(n,2):it.q===2?Math.min(n,1)*(qt?.9:.8):Math.min(n,qt?1.75:2),Kl=it.q===1||it.q===0&&!qt,Mr=1,Ea=0,pu()}function pu(){pt.setPixelRatio(Ta),pt.setSize(innerWidth,innerHeight,!1),Ie.aspect=innerWidth/innerHeight,sc=0,Ie.updateProjectionMatrix(),ot=!0}addEventListener("resize",pu);var kf=0,Ea=0,iu=0,Wh=0;function yy(n){let e=Math.min(n,.1);H.step(e),sy(e),Hx(e),Gx(e),Fa.visible!==H.flush&&(Fa.visible=H.flush,ot=!0),H.flush&&H.mud<.035&&je?.f.k!=="mud"&&(H.flush=!1),Pi>=0&&(Li=!0),Wh+=n;let t=Wh>.2;if(t&&(Wh=0,Ua(),Na()),t&&(wx(),Cx()),Fi.on){let i=ge.iso?.5:1,s=bs.reduce((r,o)=>r+H.f[o],0)/1.5+(H.w.t4>.5?.4:0);Fi.mix({pump:.055*Math.sqrt(s)*i,big:H.w.thr*.05*i,fire:(H.gas[0]+H.gas[1]+H.gas[2])/3*.32*i,water:(Math.min(1,H.Gb/3.4)*.06+H.w.in*.05+(H.flush?.1:0)+H.w.mk*.08)*i})}return t}var My=0;function by(n,e){(!e||My++%4===0)&&cp(),Lx(),Nx(),ty(),ly(),pt.render(xt,Ie),Qx(n)}var Ol=0,zl=!1;function Lp(n){requestAnimationFrame(Lp);let e=Math.min(.1,(n-kf)/1e3||.016);if(kf=n,ji.on){ji.t+=e;let s=n-Ol;if(Ol=n,ji.t>=ji.T)Ip();else{vy(ji.t,e),iu++,Hf(s,40);return}}if(yp(e),zl=yy(e)||zl,nc&&n>nc&&(eu(),ot=!0),Yl&&n>Of&&!qt&&!Qn.size){Of=n+160;let s=ge.meas?1:pp(...Yl);rt.classList.toggle("hit",!!s),Yl=null}let t=n-Ol,i=ot;!ot&&!(Li&&t>(qt?30:14))||(ot=Li=!1,by(zl,!i),zl=!1,Ol=n,iu++,Hf(t,i||!qt?34:50))}function Hf(n,e){it.q!==0||iu<21||n>250||(Ea=Math.max(0,Ea+(n>e?1:-.5)),Ea>24&&(Ea=0,Kl?Kl=!1:Mr>.5?Mr=.5:Ta>.9?(Ta=Math.max(.85,Ta*.8),pu()):Mr>.2&&(Mr=.2)))}addEventListener("pagehide",()=>{try{pt.forceContextLoss()}catch{}});addEventListener("pageshow",n=>{n.persisted&&location.reload()});(async()=>{try{Cs(),hc(),await bx(),Ex(),await Fx(),Ax(),Tx(),Rx(),Wx(),jx(),zx(),Ba(),await jf(it.tile),Pp(),Cs(),yp(.001),eu(),eu();let n=!$l&&dx;n&&(await _y(),await xy(),ji.t=0),ae("#load i").style.width="100%";let e=()=>fu(ee(qt?"tipm":"tip"),7e3);if(n){let t=_e("div",{id:"skp",textContent:ee("skip")}),i=s=>{ji.on&&(s.stopPropagation(),s.preventDefault(),Ip())};document.body.append(t),ji.done=()=>{t.remove(),removeEventListener("pointerdown",i,!0),removeEventListener("keydown",i,!0),setTimeout(e,500)},addEventListener("pointerdown",i,!0),addEventListener("keydown",i,!0)}requestAnimationFrame(Lp),setTimeout(()=>Ix().catch(t=>console.warn(t)),400),setTimeout(()=>{ae("#load").style.opacity=0,setTimeout(()=>ae("#load").remove(),650)},120),n||e()}catch(n){console.error(n),ae("#load span").textContent=n.lock?"Модель открывается только на сайте ZODPRO.":st?"Model yuklanmadi. Sahifani yangilang.":"Не удалось загрузить модель. Обновите страницу."}})();var Dp=null;async function Sy(n){let e=crypto.subtle,t=new Uint8Array(await e.decrypt({name:"AES-GCM",iv:n.slice(0,12)},Dp,n.subarray(12))),i=new DataView(t.buffer).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(t.subarray(4,4+i))),t.subarray(4+i)]}async function Ey(n){let e=crypto.subtle,t=()=>Object.assign(new Error("lock"),{lock:1}),i=new TextEncoder().encode("nMIL5UJ3u3ANyHY/Co97Mi4a"+location.hostname.toLowerCase()),s=new Uint8Array(16+i.length);s.set(n.subarray(0,16)),s.set(i,16);let r=(m,g,v)=>e.importKey("raw",m,"AES-GCM",!1,["decrypt"]).then(d=>e.decrypt({name:"AES-GCM",iv:n.slice(g,g+12)},d,n.subarray(g+12,v))),o=await e.digest("SHA-256",s),a=17,c=null;for(let m=0;m<n[16];m++,a+=60)c||(c=await r(o,a,a+60).catch(()=>null));if(!c)throw t();Dp=await e.importKey("raw",c,"AES-GCM",!1,["decrypt"]);let l=new Uint8Array(await r(c,a,n.length)),u=new DataView(l.buffer).getUint32(0,!0),h=JSON.parse(new TextDecoder().decode(l.subarray(4,4+u))),p=4+u;return[h,l.subarray(p,p+h.A.z),l.subarray(p+h.A.z,p+h.A.z+h.T.z)]}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
