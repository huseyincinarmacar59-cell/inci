(()=>{var qf=0,nh=1,Yf=2;var ih=1,za=2,Mi=3,Oi=0,tn=1,cn=2,fi=0,Cs=1,bi=2,sh=3,rh=4,Zf=5,ns=100,$f=101,Jf=102,Kf=103,Qf=104,jf=200,tu=201,eu=202,nu=203,ua=204,da=205,iu=206,su=207,ru=208,ou=209,au=210,lu=211,cu=212,hu=213,fu=214,Ba=0,ka=1,Va=2,Rs=3,Ha=4,Ga=5,Wa=6,Xa=7,qa=0,uu=1,du=2,Hi=0,Ya=1,Za=2,$a=3,Ja=4,Ka=5,Qa=6,Os=7,qc="attached",pu="detached",oh=300,zs=301,Bs=302,ja=303,tl=304,yo=306,pa=1e3,es=1001,ma=1002,In=1003,mu=1004;var Mo=1005;var oi=1006,el=1007;var as=1008;var ui=1009,ah=1010,lh=1011,Er=1012,nl=1013,ls=1014,jn=1015,Ln=1016,il=1017,sl=1018,Ar=1020,ch=35902,hh=35899,fh=1021,uh=1022,Bn=1023,xr=1026,Cr=1027,rl=1028,ol=1029,dh=1030,al=1031;var ll=1033,bo=33776,So=33777,wo=33778,To=33779,cl=35840,hl=35841,fl=35842,ul=35843,dl=36196,pl=37492,ml=37496,gl=37808,xl=37809,_l=37810,vl=37811,yl=37812,Ml=37813,bl=37814,Sl=37815,wl=37816,Tl=37817,El=37818,Al=37819,Cl=37820,Rl=37821,Il=36492,Pl=36494,Ll=36495,Dl=36283,Ul=36284,Nl=36285,Fl=36286;var to=2300,ga=2301,fa=2302,Yc=2400,Zc=2401,$c=2402;var gu=3200,xu=3201;var Ol=0,_u=1,Gi="",je="srgb",Is="srgb-linear",eo="linear",Ce="srgb";var As=7680;var Jc=519,vu=512,yu=513,Mu=514,ph=515,bu=516,Su=517,wu=518,Tu=519,Kc=35044;var mh="300 es",ri=2e3,no=2001;var zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gc=Math.PI/180,xa=180/Math.PI;function Rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function jd(i,t){return(i%t+t)%t}function xc(i,t,e){return(1-e)*i+e*t}function qr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],f=n[s+2],d=n[s+3],h=r[a+0],u=r[a+1],g=r[a+2],m=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=u,t[e+2]=g,t[e+3]=m;return}if(d!==m||c!==h||l!==u||f!==g){let x=1-o,p=c*h+l*u+f*g+d*m,w=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let P=Math.sqrt(T),M=Math.atan2(P,p*w);x=Math.sin(x*M)/P,o=Math.sin(o*M)/P}let b=o*w;if(c=c*x+h*b,l=l*x+u*b,f=f*x+g*b,d=d*x+m*b,x===1-o){let P=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=P,l*=P,f*=P,d*=P}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],f=n[s+3],d=r[a],h=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+f*d+c*u-l*h,t[e+1]=c*g+f*h+l*d-o*u,t[e+2]=l*g+f*u+o*h-c*d,t[e+3]=f*g-o*d-c*h-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),f=o(s/2),d=o(r/2),h=c(n/2),u=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*f*d+l*u*g,this._y=l*u*d-h*f*g,this._z=l*f*g+h*u*d,this._w=l*f*d-h*u*g;break;case"YXZ":this._x=h*f*d+l*u*g,this._y=l*u*d-h*f*g,this._z=l*f*g-h*u*d,this._w=l*f*d+h*u*g;break;case"ZXY":this._x=h*f*d-l*u*g,this._y=l*u*d+h*f*g,this._z=l*f*g+h*u*d,this._w=l*f*d-h*u*g;break;case"ZYX":this._x=h*f*d-l*u*g,this._y=l*u*d+h*f*g,this._z=l*f*g-h*u*d,this._w=l*f*d+h*u*g;break;case"YZX":this._x=h*f*d+l*u*g,this._y=l*u*d+h*f*g,this._z=l*f*g-h*u*d,this._w=l*f*d-h*u*g;break;case"XZY":this._x=h*f*d-l*u*g,this._y=l*u*d-h*f*g,this._z=l*f*g+h*u*d,this._w=l*f*d+h*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],d=e[10],h=n+o+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(f-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+f)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-n*l,this._z=r*f+a*l+n*c-s*o,this._w=a*f-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,o),d=Math.sin((1-e)*f)/l,h=Math.sin(e*f)/l;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),f=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*f,this.y=n+c*f+o*l-r*d,this.z=s+c*d+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new V,gf=new ai,oe=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],f=n[4],d=n[7],h=n[2],u=n[5],g=n[8],m=s[0],x=s[3],p=s[6],w=s[1],T=s[4],b=s[7],P=s[2],M=s[5],_=s[8];return r[0]=a*m+o*w+c*P,r[3]=a*x+o*T+c*M,r[6]=a*p+o*b+c*_,r[1]=l*m+f*w+d*P,r[4]=l*x+f*T+d*M,r[7]=l*p+f*b+d*_,r[2]=h*m+u*w+g*P,r[5]=h*x+u*T+g*M,r[8]=h*p+u*b+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-n*r*f+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],d=f*a-o*l,h=o*c-f*r,u=l*r-a*c,g=e*d+n*h+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return t[0]=d*m,t[1]=(s*l-f*n)*m,t[2]=(o*n-s*a)*m,t[3]=h*m,t[4]=(f*e-s*c)*m,t[5]=(s*r-o*e)*m,t[6]=u*m,t[7]=(n*c-l*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(vc.makeScale(t,e)),this}rotate(t){return this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vc=new oe;function gh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eu(){let i=io("canvas");return i.style.display="block",i}var xf={};function _r(i){i in xf||(xf[i]=!0,console.warn(i))}function Au(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _f=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vf=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){let i={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Is]:{primaries:t,whitePoint:n,transfer:eo,toXYZ:_f,fromXYZ:vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:_f,fromXYZ:vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var Me=tp();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,_a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ir===void 0&&(ir=io("canvas")),ir.width=t.width,ir.height=t.height;let s=ir.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ir}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ep=0,vr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yc(s[a].image)):r.push(yc(s[a]))}else r=yc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var np=0,Mc=new V,wn=class i extends zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=es,s=es,r=oi,a=as,o=Bn,c=ui,l=i.DEFAULT_ANISOTROPY,f=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Rr(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case es:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case es:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=oh;wn.DEFAULT_ANISOTROPY=1;var ge=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],d=c[8],h=c[1],u=c[5],g=c[9],m=c[2],x=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(d-m)<.01&&Math.abs(g-x)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+m)<.1&&Math.abs(g+x)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,b=(u+1)/2,P=(p+1)/2,M=(f+h)/4,_=(d+m)/4,E=(g+x)/4;return T>b&&T>P?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=_/n):b>P?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=E/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=_/r,s=E/r),this.set(n,s,r,e),this}let w=Math.sqrt((x-g)*(x-g)+(d-m)*(d-m)+(h-f)*(h-f));return Math.abs(w)<.001&&(w=1),this.x=(x-g)/w,this.y=(d-m)/w,this.z=(h-f)/w,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new wn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},so=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yr),Go.subVectors(this.max,Yr),sr.subVectors(t.a,Yr),rr.subVectors(t.b,Yr),or.subVectors(t.c,Yr),Zi.subVectors(rr,sr),$i.subVectors(or,rr),Ss.subVectors(sr,or);let e=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-Ss.z,Ss.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,Ss.z,0,-Ss.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-Ss.y,Ss.x,0];return!bc(e,sr,rr,or,Go)||(e=[1,0,0,0,1,0,0,0,1],!bc(e,sr,rr,or,Go))?!1:(Wo.crossVectors(Zi,$i),e=[Wo.x,Wo.y,Wo.z],bc(e,sr,rr,or,Go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new V,new V,new V,new V,new V,new V,new V,new V],ni=new V,Ho=new li,sr=new V,rr=new V,or=new V,Zi=new V,$i=new V,Ss=new V,Yr=new V,Go=new V,Wo=new V,ws=new V;function bc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ws.fromArray(i,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=t.dot(ws),l=e.dot(ws),f=n.dot(ws);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var ip=new li,Zr=new V,Sc=new V,ci=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ip.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(Sc)),this.expandByPoint(Zr.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Li=new V,wc=new V,Xo=new V,Ji=new V,Tc=new V,qo=new V,Ec=new V,yr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wc.copy(t).add(e).multiplyScalar(.5),Xo.copy(e).sub(t).normalize(),Ji.copy(this.origin).sub(wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xo),o=Ji.dot(this.direction),c=-Ji.dot(Xo),l=Ji.lengthSq(),f=Math.abs(1-a*a),d,h,u,g;if(f>0)if(d=a*c-o,h=a*o-c,g=r*f,d>=0)if(h>=-g)if(h<=g){let m=1/f;d*=m,h*=m,u=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),u=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(wc).addScaledVector(Xo,h),u}intersectSphere(t,e){Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){Tc.subVectors(e,t),qo.subVectors(n,t),Ec.crossVectors(Tc,qo);let a=this.direction.dot(Ec),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ji.subVectors(this.origin,t);let c=o*this.direction.dot(qo.crossVectors(Ji,qo));if(c<0)return null;let l=o*this.direction.dot(Tc.cross(Ji));if(l<0||c+l>a)return null;let f=-o*Ji.dot(Ec);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,a,o,c,l,f,d,h,u,g,m,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,f,d,h,u,g,m,x)}set(t,e,n,s,r,a,o,c,l,f,d,h,u,g,m,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=f,p[10]=d,p[14]=h,p[3]=u,p[7]=g,p[11]=m,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),a=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*f,u=a*d,g=o*f,m=o*d;e[0]=c*f,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=h-m*l,e[9]=-o*c,e[2]=m-h*l,e[6]=g+u*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*f,u=c*d,g=l*f,m=l*d;e[0]=h+m*o,e[4]=g*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*f,e[9]=-o,e[2]=u*o-g,e[6]=m+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*f,u=c*d,g=l*f,m=l*d;e[0]=h-m*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*f,e[9]=m-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*f,u=a*d,g=o*f,m=o*d;e[0]=c*f,e[4]=g*l-u,e[8]=h*l+m,e[1]=c*d,e[5]=m*l+h,e[9]=u*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,u=a*l,g=o*c,m=o*l;e[0]=c*f,e[4]=m-h*d,e[8]=g*d+u,e[1]=d,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=u*d+g,e[10]=h-m*d}else if(t.order==="XZY"){let h=a*c,u=a*l,g=o*c,m=o*l;e[0]=c*f,e[4]=-d,e[8]=l*f,e[1]=h*d+m,e[5]=a*f,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*f,e[10]=m*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Ki.crossVectors(n,Fn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Ki.crossVectors(n,Fn)),Ki.normalize(),Yo.crossVectors(Fn,Ki),s[0]=Ki.x,s[4]=Yo.x,s[8]=Fn.x,s[1]=Ki.y,s[5]=Yo.y,s[9]=Fn.y,s[2]=Ki.z,s[6]=Yo.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],f=n[1],d=n[5],h=n[9],u=n[13],g=n[2],m=n[6],x=n[10],p=n[14],w=n[3],T=n[7],b=n[11],P=n[15],M=s[0],_=s[4],E=s[8],v=s[12],y=s[1],C=s[5],U=s[9],F=s[13],X=s[2],k=s[6],G=s[10],Q=s[14],Z=s[3],Y=s[7],H=s[11],B=s[15];return r[0]=a*M+o*y+c*X+l*Z,r[4]=a*_+o*C+c*k+l*Y,r[8]=a*E+o*U+c*G+l*H,r[12]=a*v+o*F+c*Q+l*B,r[1]=f*M+d*y+h*X+u*Z,r[5]=f*_+d*C+h*k+u*Y,r[9]=f*E+d*U+h*G+u*H,r[13]=f*v+d*F+h*Q+u*B,r[2]=g*M+m*y+x*X+p*Z,r[6]=g*_+m*C+x*k+p*Y,r[10]=g*E+m*U+x*G+p*H,r[14]=g*v+m*F+x*Q+p*B,r[3]=w*M+T*y+b*X+P*Z,r[7]=w*_+T*C+b*k+P*Y,r[11]=w*E+T*U+b*G+P*H,r[15]=w*v+T*F+b*Q+P*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],d=t[6],h=t[10],u=t[14],g=t[3],m=t[7],x=t[11],p=t[15];return g*(+r*c*d-s*l*d-r*o*h+n*l*h+s*o*u-n*c*u)+m*(+e*c*u-e*l*h+r*a*h-s*a*u+s*l*f-r*c*f)+x*(+e*l*d-e*o*u-r*a*d+n*a*u+r*o*f-n*l*f)+p*(-s*o*f-e*c*d+e*o*h+s*a*d-n*a*h+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],d=t[9],h=t[10],u=t[11],g=t[12],m=t[13],x=t[14],p=t[15],w=d*x*l-m*h*l+m*c*u-o*x*u-d*c*p+o*h*p,T=g*h*l-f*x*l-g*c*u+a*x*u+f*c*p-a*h*p,b=f*m*l-g*d*l+g*o*u-a*m*u-f*o*p+a*d*p,P=g*d*c-f*m*c-g*o*h+a*m*h+f*o*x-a*d*x,M=e*w+n*T+s*b+r*P;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/M;return t[0]=w*_,t[1]=(m*h*r-d*x*r-m*s*u+n*x*u+d*s*p-n*h*p)*_,t[2]=(o*x*r-m*c*r+m*s*l-n*x*l-o*s*p+n*c*p)*_,t[3]=(d*c*r-o*h*r-d*s*l+n*h*l+o*s*u-n*c*u)*_,t[4]=T*_,t[5]=(f*x*r-g*h*r+g*s*u-e*x*u-f*s*p+e*h*p)*_,t[6]=(g*c*r-a*x*r-g*s*l+e*x*l+a*s*p-e*c*p)*_,t[7]=(a*h*r-f*c*r+f*s*l-e*h*l-a*s*u+e*c*u)*_,t[8]=b*_,t[9]=(g*d*r-f*m*r-g*n*u+e*m*u+f*n*p-e*d*p)*_,t[10]=(a*m*r-g*o*r+g*n*l-e*m*l-a*n*p+e*o*p)*_,t[11]=(f*o*r-a*d*r-f*n*l+e*d*l+a*n*u-e*o*u)*_,t[12]=P*_,t[13]=(f*m*s-g*d*s+g*n*h-e*m*h-f*n*x+e*d*x)*_,t[14]=(g*o*s-a*m*s-g*n*c+e*m*c+a*n*x-e*o*x)*_,t[15]=(a*d*s-f*o*s+f*n*c-e*d*c-a*n*h+e*o*h)*_,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+n,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,d=o+o,h=r*l,u=r*f,g=r*d,m=a*f,x=a*d,p=o*d,w=c*l,T=c*f,b=c*d,P=n.x,M=n.y,_=n.z;return s[0]=(1-(m+p))*P,s[1]=(u+b)*P,s[2]=(g-T)*P,s[3]=0,s[4]=(u-b)*M,s[5]=(1-(h+p))*M,s[6]=(x+w)*M,s[7]=0,s[8]=(g+T)*_,s[9]=(x-w)*_,s[10]=(1-(h+m))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ar.set(s[0],s[1],s[2]).length(),a=ar.set(s[4],s[5],s[6]).length(),o=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ii.copy(this);let l=1/r,f=1/a,d=1/o;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=f,ii.elements[5]*=f,ii.elements[6]*=f,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,e.setFromRotationMatrix(ii),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ri,c=!1){let l=this.elements,f=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),g,m;if(c)g=r/(a-r),m=a*r/(a-r);else if(o===ri)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===no)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ri,c=!1){let l=this.elements,f=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s),g,m;if(c)g=1/(a-r),m=a/(a-r);else if(o===ri)g=-2/(a-r),m=-(a+r)/(a-r);else if(o===no)g=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ar=new V,ii=new he,sp=new V(0,0,0),rp=new V(1,1,1),Ki=new V,Yo=new V,Fn=new V,yf=new he,Mf=new ai,Pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],d=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mf.setFromEuler(this),this.setFromQuaternion(Mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},op=0,bf=new V,lr=new ai,Di=new he,Zo=new V,$r=new V,ap=new V,lp=new ai,Sf=new V(1,0,0),wf=new V(0,1,0),Tf=new V(0,0,1),Ef={type:"added"},cp={type:"removed"},cr={type:"childadded",child:null},Ac={type:"childremoved",child:null},$e=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Pn,n=new ai,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new oe}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(Sf,t)}rotateY(t){return this.rotateOnAxis(wf,t)}rotateZ(t){return this.rotateOnAxis(Tf,t)}translateOnAxis(t,e){return bf.copy(t).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sf,t)}translateY(t){return this.translateOnAxis(wf,t)}translateZ(t){return this.translateOnAxis(Tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zo.copy(t):Zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt($r,Zo,this.up):Di.lookAt(Zo,$r,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Di),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ef),cr.child=t,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cp),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ef),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),d=a(t.shapes),h=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};$e.DEFAULT_UP=new V(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new V,Ui=new V,Cc=new V,Ni=new V,hr=new V,fr=new V,Af=new V,Rc=new V,Ic=new V,Pc=new V,Lc=new ge,Dc=new ge,Uc=new ge,ts=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Ui.subVectors(n,e),Cc.subVectors(t,e);let a=si.dot(si),o=si.dot(Ui),c=si.dot(Cc),l=Ui.dot(Ui),f=Ui.dot(Cc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(l*c-o*f)*h,g=(a*f-o*c)*h;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(a,Ni.y),c.addScaledVector(o,Ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Lc.setScalar(0),Dc.setScalar(0),Uc.setScalar(0),Lc.fromBufferAttribute(t,e),Dc.fromBufferAttribute(t,n),Uc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lc,r.x),a.addScaledVector(Dc,r.y),a.addScaledVector(Uc,r.z),a}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Ui.subVectors(t,e),si.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),si.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;hr.subVectors(s,n),fr.subVectors(r,n),Rc.subVectors(t,n);let c=hr.dot(Rc),l=fr.dot(Rc);if(c<=0&&l<=0)return e.copy(n);Ic.subVectors(t,s);let f=hr.dot(Ic),d=fr.dot(Ic);if(f>=0&&d<=f)return e.copy(s);let h=c*d-f*l;if(h<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(hr,a);Pc.subVectors(t,r);let u=hr.dot(Pc),g=fr.dot(Pc);if(g>=0&&u<=g)return e.copy(r);let m=u*l-c*g;if(m<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(fr,o);let x=f*g-u*d;if(x<=0&&d-f>=0&&u-g>=0)return Af.subVectors(r,s),o=(d-f)/(d-f+(u-g)),e.copy(s).addScaledVector(Af,o);let p=1/(x+m+h);return a=m*p,o=h*p,e.copy(n).addScaledVector(hr,a).addScaledVector(fr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},$o={h:0,s:0,l:0};function Nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=jd(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Nc(a,r,t+1/3),this.g=Nc(a,r,t),this.b=Nc(a,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=Cu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Me.workingToColorSpace(xn.copy(this),t),Math.round(me(xn.r*255,0,255))*65536+Math.round(me(xn.g*255,0,255))*256+Math.round(me(xn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=f<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=je){Me.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL($o);let n=xc(Qi.h,$o.h,e),s=xc(Qi.s,$o.s,e),r=xc(Qi.l,$o.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Vt;Vt.NAMES=Cu;var hp=0,_i=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=Cs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=da,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==da&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bi=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ze=new V,Jo=new Yt,fp=0,He=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jo.fromBufferAttribute(this,e),Jo.applyMatrix3(t),this.setXY(e,Jo.x,Jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),s=Rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Rn(e,this.array),n=Rn(n,this.array),s=Rn(s,this.array),r=Rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kc&&(t.usage=this.usage),t}};var is=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ps=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ue=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},up=0,Qn=new he,Fc=new $e,ur=new V,On=new li,Jr=new li,an=new V,Je=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gh(t)?Ps:is)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(On.min,Jr.min),On.expandByPoint(an),an.addVectors(On.max,Jr.max),On.expandByPoint(an)):(On.expandByPoint(Jr.min),On.expandByPoint(Jr.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)an.fromBufferAttribute(o,l),c&&(ur.fromBufferAttribute(t,l),an.add(ur)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new V,c[E]=new V;let l=new V,f=new V,d=new V,h=new Yt,u=new Yt,g=new Yt,m=new V,x=new V;function p(E,v,y){l.fromBufferAttribute(n,E),f.fromBufferAttribute(n,v),d.fromBufferAttribute(n,y),h.fromBufferAttribute(r,E),u.fromBufferAttribute(r,v),g.fromBufferAttribute(r,y),f.sub(l),d.sub(l),u.sub(h),g.sub(h);let C=1/(u.x*g.y-g.x*u.y);isFinite(C)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(C),x.copy(d).multiplyScalar(u.x).addScaledVector(f,-g.x).multiplyScalar(C),o[E].add(m),o[v].add(m),o[y].add(m),c[E].add(x),c[v].add(x),c[y].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let E=0,v=w.length;E<v;++E){let y=w[E],C=y.start,U=y.count;for(let F=C,X=C+U;F<X;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let T=new V,b=new V,P=new V,M=new V;function _(E){P.fromBufferAttribute(s,E),M.copy(P);let v=o[E];T.copy(v),T.sub(P.multiplyScalar(P.dot(v))).normalize(),b.crossVectors(M,v);let C=b.dot(c[E])<0?-1:1;a.setXYZW(E,T.x,T.y,T.z,C)}for(let E=0,v=w.length;E<v;++E){let y=w[E],C=y.start,U=y.count;for(let F=C,X=C+U;F<X;F+=3)_(t.getX(F+0)),_(t.getX(F+1)),_(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,f=new V,d=new V;if(t)for(let h=0,u=t.count;h<u;h+=3){let g=t.getX(h+0),m=t.getX(h+1),x=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),o.add(f),c.add(f),l.add(f),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(o,c){let l=o.array,f=o.itemSize,d=o.normalized,h=new l.constructor(c.length*f),u=0,g=0;for(let m=0,x=c.length;m<x;m++){o.isInterleavedBufferAttribute?u=c[m]*o.data.stride+o.offset:u=c[m]*f;for(let p=0;p<f;p++)h[g++]=l[u++]}return new He(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,d=l.length;f<d;f++){let h=l[f],u=t(h,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,h=l.length;d<h;d++){let u=l[d];f.push(u.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],d=r[l];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,f=a.length;l<f;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cf=new he,Ts=new yr,Ko=new ci,Rf=new V,Qo=new V,jo=new V,ta=new V,Oc=new V,ea=new V,If=new V,na=new V,Zt=class extends $e{constructor(t=new Je,e=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ea.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],d=r[c];f!==0&&(Oc.fromBufferAttribute(d,t),a?ea.addScaledVector(Oc,f):ea.addScaledVector(Oc.sub(e),f))}e.add(ea)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(Ko.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Ko,Rf)===null||Ts.origin.distanceToSquared(Rf)>(t.far-t.near)**2))&&(Cf.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(Cf),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=h.length;g<m;g++){let x=h[g],p=a[x.materialIndex],w=Math.max(x.start,u.start),T=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let b=w,P=T;b<P;b+=3){let M=o.getX(b),_=o.getX(b+1),E=o.getX(b+2);s=ia(this,p,t,n,l,f,d,M,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let x=g,p=m;x<p;x+=3){let w=o.getX(x),T=o.getX(x+1),b=o.getX(x+2);s=ia(this,a,t,n,l,f,d,w,T,b),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,m=h.length;g<m;g++){let x=h[g],p=a[x.materialIndex],w=Math.max(x.start,u.start),T=Math.min(c.count,Math.min(x.start+x.count,u.start+u.count));for(let b=w,P=T;b<P;b+=3){let M=b,_=b+1,E=b+2;s=ia(this,p,t,n,l,f,d,M,_,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let x=g,p=m;x<p;x+=3){let w=x,T=x+1,b=x+2;s=ia(this,a,t,n,l,f,d,w,T,b),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function dp(i,t,e,n,s,r,a,o){let c;if(t.side===tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Oi,o),c===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(na);return l<e.near||l>e.far?null:{distance:l,point:na.clone(),object:i}}function ia(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Qo),i.getVertexPosition(c,jo),i.getVertexPosition(l,ta);let f=dp(i,t,e,n,Qo,jo,ta,If);if(f){let d=new V;ts.getBarycoord(If,Qo,jo,ta,d),s&&(f.uv=ts.getInterpolatedAttribute(s,o,c,l,d,new Yt)),r&&(f.uv1=ts.getInterpolatedAttribute(r,o,c,l,d,new Yt)),a&&(f.normal=ts.getInterpolatedAttribute(a,o,c,l,d,new V),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new V,materialIndex:0};ts.getNormal(Qo,jo,ta,h.normal),f.face=h,f.barycoord=d}return f}var Tn=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],d=[],h=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(d,2));function g(m,x,p,w,T,b,P,M,_,E,v){let y=b/_,C=P/E,U=b/2,F=P/2,X=M/2,k=_+1,G=E+1,Q=0,Z=0,Y=new V;for(let H=0;H<G;H++){let B=H*C-F;for(let j=0;j<k;j++){let ot=j*y-U;Y[m]=ot*w,Y[x]=B*T,Y[p]=X,l.push(Y.x,Y.y,Y.z),Y[m]=0,Y[x]=0,Y[p]=M>0?1:-1,f.push(Y.x,Y.y,Y.z),d.push(j/_),d.push(1-H/E),Q+=1}}for(let H=0;H<E;H++)for(let B=0;B<_;B++){let j=h+B+k*H,ot=h+B+k*(H+1),pt=h+(B+1)+k*(H+1),mt=h+(B+1)+k*H;c.push(j,ot,mt),c.push(ot,pt,mt),Z+=6}o.addGroup(u,Z,v),u+=Z,h+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function pp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Wi={clone:ks,merge:vn},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},oo=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new V,Pf=new Yt,Lf=new Yt,fn=class extends oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Pf,Lf),e.subVectors(Lf,Pf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},dr=-90,pr=1,Ma=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(dr,pr,t,e);s.layers=this.layers,this.add(s);let r=new fn(dr,pr,t,e);r.layers=this.layers,this.add(r);let a=new fn(dr,pr,t,e);a.layers=this.layers,this.add(a);let o=new fn(dr,pr,t,e);o.layers=this.layers,this.add(o);let c=new fn(dr,pr,t,e);c.layers=this.layers,this.add(c);let l=new fn(dr,pr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ao=class extends wn{constructor(t=[],e=zs,n,s,r,a,o,c,l,f){super(t,e,n,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ba=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:fi});r.uniforms.tEquirect.value=e;let a=new Zt(s,r),o=e.minFilter;return e.minFilter===as&&(e.minFilter=oi),new Ma(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},_n=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},xp={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let m of t.hand.values()){let x=e.getJointPose(m,n),p=this._getHandJoint(l,m);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&h>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var hi=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Df=new V,Uf=new ge,Nf=new ge,_p=new V,Ff=new he,sa=new V,zc=new ci,Of=new he,Bc=new yr,co=class extends Zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qc,this.bindMatrix=new he,this.bindMatrixInverse=new he,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sa),this.boundingBox.expandByPoint(sa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ci),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,sa),this.boundingSphere.expandByPoint(sa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(s),t.ray.intersectsSphere(zc)!==!1&&(Of.copy(s).invert(),Bc.copy(t.ray).applyMatrix4(Of),!(this.boundingBox!==null&&Bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ge,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===qc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Uf.fromBufferAttribute(s.attributes.skinIndex,t),Nf.fromBufferAttribute(s.attributes.skinWeight,t),Df.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Nf.getComponent(r);if(a!==0){let o=Uf.getComponent(r);Ff.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(_p.copy(Df).applyMatrix4(Ff),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},br=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},ho=class extends wn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=In,f=In,d,h){super(null,a,o,c,l,f,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zf=new he,vp=new he,fo=class i{constructor(t=[],e=[]){this.uuid=Rr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new he;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:vp;zf.multiplyMatrices(o,e[r]),zf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ho(e,t,t,Bn,jn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new br),this.bones.push(a),this.boneInverses.push(new he().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},uo=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mr=new he,Bf=new he,ra=[],kf=new li,yp=new he,Kr=new Zt,Qr=new ci,Ls=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),kf.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(kf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),Qr.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),Bf.multiplyMatrices(n,mr),Kr.matrixWorld=Bf,Kr.raycast(t,ra);for(let a=0,o=ra.length;a<o;a++){let c=ra[a];c.instanceId=r,c.object=this,e.push(c)}ra.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ho(new Float32Array(s*this.count),s,this.count,rl,jn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kc=new V,Mp=new V,bp=new oe,xi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kc.subVectors(n,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(kc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bp.getNormalMatrix(t),s=this.coplanarPoint(kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new ci,Sp=new Yt(.5,.5),oa=new V,Sr=class{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],d=r[5],h=r[6],u=r[7],g=r[8],m=r[9],x=r[10],p=r[11],w=r[12],T=r[13],b=r[14],P=r[15];if(s[0].setComponents(l-a,u-f,p-g,P-w).normalize(),s[1].setComponents(l+a,u+f,p+g,P+w).normalize(),s[2].setComponents(l+o,u+d,p+m,P+T).normalize(),s[3].setComponents(l-o,u-d,p-m,P-T).normalize(),n)s[4].setComponents(c,h,x,b).normalize(),s[5].setComponents(l-c,u-h,p-x,P-b).normalize();else if(s[4].setComponents(l-c,u-h,p-x,P-b).normalize(),e===ri)s[5].setComponents(l+c,u+h,p+x,P+b).normalize();else if(e===no)s[5].setComponents(c,h,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=Sp.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Sa=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vf=new he,Qc=new yr,aa=new ci,la=new V,Ds=class extends $e{constructor(t=new Je,e=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;Vf.copy(s).invert(),Qc.copy(t.ray).applyMatrix4(Vf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let g=h,m=u;g<m;g++){let x=l.getX(g);la.fromBufferAttribute(d,x),Hf(la,x,c,s,t,e,this)}}else{let h=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=h,m=u;g<m;g++)la.fromBufferAttribute(d,g),Hf(la,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hf(i,t,e,n,s,r,a){let o=Qc.distanceSqToPoint(i);if(o<e){let c=new V;Qc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ki=class extends wn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},po=class extends wn{constructor(t,e,n=ls,s,r,a,o=In,c=In,l,f=xr,d=1){if(f!==xr&&f!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mo=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var we=class i extends Je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],h=[],u=[],g=0,m=[],x=n/2,p=0;w(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2));function w(){let b=new V,P=new V,M=0,_=(e-t)/n;for(let E=0;E<=r;E++){let v=[],y=E/r,C=y*(e-t)+t;for(let U=0;U<=s;U++){let F=U/s,X=F*c+o,k=Math.sin(X),G=Math.cos(X);P.x=C*k,P.y=-y*n+x,P.z=C*G,d.push(P.x,P.y,P.z),b.set(k,_,G).normalize(),h.push(b.x,b.y,b.z),u.push(F,1-y),v.push(g++)}m.push(v)}for(let E=0;E<s;E++)for(let v=0;v<r;v++){let y=m[v][E],C=m[v+1][E],U=m[v+1][E+1],F=m[v][E+1];(t>0||v!==0)&&(f.push(y,C,F),M+=3),(e>0||v!==r-1)&&(f.push(C,U,F),M+=3)}l.addGroup(p,M,0),p+=M}function T(b){let P=g,M=new Yt,_=new V,E=0,v=b===!0?t:e,y=b===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,x*y,0),h.push(0,y,0),u.push(.5,.5),g++;let C=g;for(let U=0;U<=s;U++){let X=U/s*c+o,k=Math.cos(X),G=Math.sin(X);_.x=v*G,_.y=x*y,_.z=v*k,d.push(_.x,_.y,_.z),h.push(0,y,0),M.x=k*.5+.5,M.y=G*.5*y+.5,u.push(M.x,M.y),g++}for(let U=0;U<s;U++){let F=P+U,X=C+U;b===!0?f.push(X,X+1,F):f.push(X+1,X,F),E+=3}l.addGroup(p,E,b===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},un=class i extends we{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],h=n[s+1]-f,u=(a-f)/h;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Yt:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],a=[],o=new V,c=new he;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new V)}r[0]=new V,a[0]=new V;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(me(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(me(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function _h(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,f,d){let h=(a-r)/l-(o-r)/(l+f)+(o-a)/f,u=(o-a)/f-(c-a)/(f+d)+(c-o)/d;h*=f,u*=f,s(a,o,h,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ca=new V,Vc=new _h,Hc=new _h,Gc=new _h,ss=class extends wa{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,f;this.closed||o>0?l=s[(o-1)%r]:(ca.subVectors(s[0],s[1]).add(s[0]),l=ca);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ca),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u),x=Math.pow(h.distanceToSquared(f),u);m<1e-4&&(m=1),g<1e-4&&(g=m),x<1e-4&&(x=m),Vc.initNonuniformCatmullRom(l.x,d.x,h.x,f.x,g,m,x),Hc.initNonuniformCatmullRom(l.y,d.y,h.y,f.y,g,m,x),Gc.initNonuniformCatmullRom(l.z,d.z,h.z,f.z,g,m,x)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(l.x,d.x,h.x,f.x,this.tension),Hc.initCatmullRom(l.y,d.y,h.y,f.y,this.tension),Gc.initCatmullRom(l.z,d.z,h.z,f.z,this.tension));return n.set(Vc.calc(c),Hc.calc(c),Gc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var vi=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,f=c+1,d=t/o,h=e/c,u=[],g=[],m=[],x=[];for(let p=0;p<f;p++){let w=p*h-a;for(let T=0;T<l;T++){let b=T*d-r;g.push(b,-w,0),m.push(0,0,1),x.push(T/o),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<o;w++){let T=w+l*p,b=w+l*(p+1),P=w+1+l*(p+1),M=w+1+l*p;u.push(T,b,M),u.push(b,P,M)}this.setIndex(u),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(m,3)),this.setAttribute("uv",new Ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var wr=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,f=[],d=new V,h=new V,u=[],g=[],m=[],x=[];for(let p=0;p<=n;p++){let w=[],T=p/n,b=0;p===0&&a===0?b=.5/e:p===n&&c===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){let M=P/e;d.x=-t*Math.cos(s+M*r)*Math.sin(a+T*o),d.y=t*Math.cos(a+T*o),d.z=t*Math.sin(s+M*r)*Math.sin(a+T*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),m.push(h.x,h.y,h.z),x.push(M+b,1-T),w.push(l++)}f.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let T=f[p][w+1],b=f[p][w],P=f[p+1][w],M=f[p+1][w+1];(p!==0||a>0)&&u.push(T,b,M),(p!==n-1||c<Math.PI)&&u.push(b,P,M)}this.setIndex(u),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(m,3)),this.setAttribute("uv",new Ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var dn=class i extends Je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],f=new V,d=new V,h=new V;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let m=g/s*r,x=u/n*Math.PI*2;d.x=(t+e*Math.cos(x))*Math.cos(m),d.y=(t+e*Math.cos(x))*Math.sin(m),d.z=e*Math.sin(x),o.push(d.x,d.y,d.z),f.x=t*Math.cos(m),f.y=t*Math.sin(m),h.subVectors(d,f).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let m=(s+1)*u+g-1,x=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,w=(s+1)*u+g;a.push(m,x,w),a.push(x,p,w)}this.setIndex(a),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var go=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xo=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ta=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ha(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Aa=class extends Us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zc:r=t,o=2*e-n;break;case $c:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zc:a=t,c=2*n-e;break;case $c:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),m=g*g,x=m*g,p=-h*x+2*h*m-h*g,w=(1+h)*x+(-1.5-2*h)*m+(-.5+h)*g+1,T=(-1-u)*x+(1.5+u)*m+.5*g,b=u*x-u*m;for(let P=0;P!==o;++P)r[P]=p*a[f+P]+w*a[l+P]+T*a[c+P]+b*a[d+P];return r}},Ca=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(n-e)/(s-e),d=1-f;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*f;return r}},Ra=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ha(e,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ha(t.times,Array),values:ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Aa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case to:e=this.InterpolantFactoryMethodDiscrete;break;case ga:e=this.InterpolantFactoryMethodLinear;break;case fa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return ga;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&wp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,h=d-n,u=d+n;for(let g=0;g!==n;++g){let m=e[d+g];if(m!==e[h+g]||m!==e[u+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let u=0;u!==n;++u)e[h+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=ga;var rs=class extends zn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=to;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Ia.prototype.ValueTypeName="color";var Pa=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Pa.prototype.ValueTypeName="number";var La=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let f=l+o;l!==f;l+=4)ai.slerpFlat(r,0,a,l-o,a,l,c);return r}},_o=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}};_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends zn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=to;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="vector";var Ua=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=l.length;d<h;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ru=new Ua,Na=class{constructor(t){this.manager=t!==void 0?t:Ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ns=class extends Tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Wc=new he,Gf=new V,Wf=new V,Fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gf),Wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wf),e.updateMatrixWorld(),Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Xf=new he,jr=new V,Xc=new V,jc=class extends Fa{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Yt(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),jr.setFromMatrixPosition(t.matrixWorld),n.position.copy(jr),Xc.copy(n.position),Xc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xc),n.updateMatrixWorld(),s.makeTranslation(-jr.x,-jr.y,-jr.z),Xf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xf,n.coordinateSystem,n.reversedDepth)}},Fs=class extends Tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Vi=class extends oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},th=class extends Fa{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yi=class extends Tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new th}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oa=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},vo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var vh="\\[\\]\\.:\\/",Tp=new RegExp("["+vh+"]","g"),yh="[^"+vh+"]",Ep="[^"+vh.replace("\\.","")+"]",Ap=/((?:WC+[\/:])*)/.source.replace("WC",yh),Cp=/(WCOD+)?/.source.replace("WCOD",Ep),Rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),Ip=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),Pp=new RegExp("^"+Ap+Cp+Rp+Ip+"$"),Lp=["material","materials","bones","map"],eh=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(t){let e=Pp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=eh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v_=new Float32Array(1);function Mh(i,t,e,n){let s=Dp(n);switch(e){case fh:return i*t;case rl:return i*t/s.components*s.byteLength;case ol:return i*t/s.components*s.byteLength;case dh:return i*t*2/s.components*s.byteLength;case al:return i*t*2/s.components*s.byteLength;case uh:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case ll:return i*t*4/s.components*s.byteLength;case bo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case ul:return Math.max(i,16)*Math.max(t,8)/4;case cl:case fl:return Math.max(i,8)*Math.max(t,8)/2;case dl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Il:case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nl:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dp(i){switch(i){case ui:case ah:return{byteLength:1,components:1};case Er:case lh:case Ln:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case ls:case nl:case jn:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ju(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Np(i){let t=new WeakMap;function e(o,c){let l=o.array,f=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let f=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,f);else{d.sort((u,g)=>u.start-g.start);let h=0;for(let u=1;u<d.length;u++){let g=d[h],m=d[u];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++h,d[h]=m)}d.length=h+1;for(let u=0,g=d.length;u<g;u++){let m=d[u];i.bufferSubData(l,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$p=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rm=`#define PI 3.141592653589793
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
} // validated`,om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,am=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Um=`struct PhysicalMaterial {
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
}`,Nm=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s0=`#ifdef USE_NORMALMAP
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
#endif`,r0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,l0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f0=`#ifdef PREMULTIPLIED_ALPHA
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
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y0=`float getShadowMask() {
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
}`,M0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,T0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
#endif`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`#include <common>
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
}`,G0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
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
}`,Y0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,tg=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,ng=`#define NORMAL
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
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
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
}`,rg=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,lg=`#define TOON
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
}`,cg=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,dg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:zp,alphamap_pars_fragment:Bp,alphatest_fragment:kp,alphatest_pars_fragment:Vp,aomap_fragment:Hp,aomap_pars_fragment:Gp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:Yp,bsdfs:Zp,iridescence_fragment:$p,bumpmap_pars_fragment:Jp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:tm,color_fragment:em,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:sm,common:rm,cube_uv_reflection_fragment:om,defaultnormal_vertex:am,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:fm,colorspace_fragment:um,colorspace_pars_fragment:dm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Cm,envmap_vertex:_m,fog_vertex:vm,fog_pars_vertex:ym,fog_fragment:Mm,fog_pars_fragment:bm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:wm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Em,lights_pars_begin:Am,lights_toon_fragment:Rm,lights_toon_pars_fragment:Im,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Um,lights_fragment_begin:Nm,lights_fragment_maps:Fm,lights_fragment_end:Om,logdepthbuf_fragment:zm,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Vm,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:qm,metalnessmap_pars_fragment:Ym,morphinstance_vertex:Zm,morphcolor_vertex:$m,morphnormal_vertex:Jm,morphtarget_pars_vertex:Km,morphtarget_vertex:Qm,normal_fragment_begin:jm,normal_fragment_maps:t0,normal_pars_fragment:e0,normal_pars_vertex:n0,normal_vertex:i0,normalmap_pars_fragment:s0,clearcoat_normal_fragment_begin:r0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:l0,opaque_fragment:c0,packing:h0,premultiplied_alpha_fragment:f0,project_vertex:u0,dithering_fragment:d0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:_0,shadowmap_vertex:v0,shadowmask_pars_fragment:y0,skinbase_vertex:M0,skinning_pars_vertex:b0,skinning_vertex:S0,skinnormal_vertex:w0,specularmap_fragment:T0,specularmap_pars_fragment:E0,tonemapping_fragment:A0,tonemapping_pars_fragment:C0,transmission_fragment:R0,transmission_pars_fragment:I0,uv_pars_fragment:P0,uv_pars_vertex:L0,uv_vertex:D0,worldpos_vertex:U0,background_vert:N0,background_frag:F0,backgroundCube_vert:O0,backgroundCube_frag:z0,cube_vert:B0,cube_frag:k0,depth_vert:V0,depth_frag:H0,distanceRGBA_vert:G0,distanceRGBA_frag:W0,equirect_vert:X0,equirect_frag:q0,linedashed_vert:Y0,linedashed_frag:Z0,meshbasic_vert:$0,meshbasic_frag:J0,meshlambert_vert:K0,meshlambert_frag:Q0,meshmatcap_vert:j0,meshmatcap_frag:tg,meshnormal_vert:eg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:rg,meshphysical_frag:og,meshtoon_vert:ag,meshtoon_frag:lg,points_vert:cg,points_frag:hg,shadow_vert:fg,shadow_frag:ug,sprite_vert:dg,sprite_frag:pg},St={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Si={basic:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Vt(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:vn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:vn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Vt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:vn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:vn([St.points,St.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:vn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:vn([St.common,St.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:vn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:vn([St.sprite,St.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:vn([St.common,St.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:vn([St.lights,St.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Si.physical={uniforms:vn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var zl={r:0,b:0,g:0},Vs=new Pn,mg=new he;function gg(i,t,e,n,s,r,a){let o=new Vt(0),c=r===!0?0:1,l,f,d=null,h=0,u=null;function g(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?e:t).get(b)),b}function m(T){let b=!1,P=g(T);P===null?p(o,c):P&&P.isColor&&(p(P,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,b){let P=g(b);P&&(P.isCubeTexture||P.mapping===yo)?(f===void 0&&(f=new Zt(new Tn(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:ks(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(M,_,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Vs.copy(b.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),f.material.uniforms.envMap.value=P,f.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(Vs)),f.material.toneMapped=Me.getTransfer(P.colorSpace)!==Ce,(d!==P||h!==P.version||u!==i.toneMapping)&&(f.material.needsUpdate=!0,d=P,h=P.version,u=i.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new Zt(new vi(2,2),new Ne({name:"BackgroundMaterial",uniforms:ks(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Me.getTransfer(P.colorSpace)!==Ce,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||h!==P.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=P,h=P.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,b){T.getRGB(zl,xh(i)),n.buffers.color.setClear(zl.r,zl.g,zl.b,b,a)}function w(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(o,c)},render:m,addToRenderList:x,dispose:w}}function xg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(y,C,U,F,X){let k=!1,G=d(F,U,C);r!==G&&(r=G,l(r.object)),k=u(y,F,U,X),k&&g(y,F,U,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,b(y,C,U,F),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function f(y){return i.deleteVertexArray(y)}function d(y,C,U){let F=U.wireframe===!0,X=n[y.id];X===void 0&&(X={},n[y.id]=X);let k=X[C.id];k===void 0&&(k={},X[C.id]=k);let G=k[F];return G===void 0&&(G=h(c()),k[F]=G),G}function h(y){let C=[],U=[],F=[];for(let X=0;X<e;X++)C[X]=0,U[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:F,object:y,attributes:{},index:null}}function u(y,C,U,F){let X=r.attributes,k=C.attributes,G=0,Q=U.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let H=X[Z],B=k[Z];if(B===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(B=y.instanceColor)),H===void 0||H.attribute!==B||B&&H.data!==B.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(y,C,U,F){let X={},k=C.attributes,G=0,Q=U.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let H=k[Z];H===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(H=y.instanceColor));let B={};B.attribute=H,H&&H.data&&(B.data=H.data),X[Z]=B,G++}r.attributes=X,r.attributesNum=G,r.index=F}function m(){let y=r.newAttributes;for(let C=0,U=y.length;C<U;C++)y[C]=0}function x(y){p(y,0)}function p(y,C){let U=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;U[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),X[y]!==C&&(i.vertexAttribDivisor(y,C),X[y]=C)}function w(){let y=r.newAttributes,C=r.enabledAttributes;for(let U=0,F=C.length;U<F;U++)C[U]!==y[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function T(y,C,U,F,X,k,G){G===!0?i.vertexAttribIPointer(y,C,U,X,k):i.vertexAttribPointer(y,C,U,F,X,k)}function b(y,C,U,F){m();let X=F.attributes,k=U.getAttributes(),G=C.defaultAttributeValues;for(let Q in k){let Z=k[Q];if(Z.location>=0){let Y=X[Q];if(Y===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),Y!==void 0){let H=Y.normalized,B=Y.itemSize,j=t.get(Y);if(j===void 0)continue;let ot=j.buffer,pt=j.type,mt=j.bytesPerElement,q=pt===i.INT||pt===i.UNSIGNED_INT||Y.gpuType===nl;if(Y.isInterleavedBufferAttribute){let it=Y.data,lt=it.stride,et=Y.offset;if(it.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Z.locationSize;Ct++)p(Z.location+Ct,it.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ct=0;Ct<Z.locationSize;Ct++)x(Z.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Ct=0;Ct<Z.locationSize;Ct++)T(Z.location+Ct,B/Z.locationSize,pt,H,lt*mt,(et+B/Z.locationSize*Ct)*mt,q)}else{if(Y.isInstancedBufferAttribute){for(let it=0;it<Z.locationSize;it++)p(Z.location+it,Y.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let it=0;it<Z.locationSize;it++)x(Z.location+it);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let it=0;it<Z.locationSize;it++)T(Z.location+it,B/Z.locationSize,pt,H,B*mt,B/Z.locationSize*it*mt,q)}}else if(G!==void 0){let H=G[Q];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(Z.location,H);break;case 3:i.vertexAttrib3fv(Z.location,H);break;case 4:i.vertexAttrib4fv(Z.location,H);break;default:i.vertexAttrib1fv(Z.location,H)}}}}w()}function P(){E();for(let y in n){let C=n[y];for(let U in C){let F=C[U];for(let X in F)f(F[X].object),delete F[X];delete C[U]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let U in C){let F=C[U];for(let X in F)f(F[X].object),delete F[X];delete C[U]}delete n[y.id]}function _(y){for(let C in n){let U=n[C];if(U[y.id]===void 0)continue;let F=U[y.id];for(let X in F)f(F[X].object),delete F[X];delete U[y.id]}}function E(){v(),a=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:v,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfProgram:_,initAttributes:m,enableAttribute:x,disableUnusedAttributes:w}}function _g(i,t,e){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function a(l,f,d){d!==0&&(i.drawArraysInstanced(n,l,f,d),e.update(f,n,d))}function o(l,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,d);let u=0;for(let g=0;g<d;g++)u+=f[g];e.update(u,n,1)}function c(l,f,d,h){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)a(l[g],f[g],h[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,f,0,h,0,d);let g=0;for(let m=0;m<d;m++)g+=f[m]*h[m];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function vg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Bn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ui&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==jn&&!E)}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:b,vertexTextures:P,maxSamples:M}}function yg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new xi,o=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||s;return s=h,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){let g=d.clippingPlanes,m=d.clipIntersection,x=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!x)r?f(null):l();else{let w=r?0:n,T=w*4,b=p.clippingState||null;c.value=b,b=f(g,h,T,u);for(let P=0;P!==T;++P)b[P]=e[P];p.clippingState=b,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,g){let m=d!==null?d.length:0,x=null;if(m!==0){if(x=c.value,g!==!0||x===null){let p=u+m*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(x===null||x.length<p)&&(x=new Float32Array(p));for(let T=0,b=u;T!==m;++T,b+=4)a.copy(d[T]).applyMatrix4(w,o),a.normal.toArray(x,b),x[b+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}function Mg(i){let t=new WeakMap;function e(a,o){return o===ja?a.mapping=zs:o===tl&&(a.mapping=Bs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ja||o===tl)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ba(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Pr=4,Iu=[.125,.215,.35,.446,.526,.582],Ws=20,bh=new Vi,Pu=new Vt,Sh=null,wh=0,Th=0,Eh=!1,Gs=(1+Math.sqrt(5))/2,Ir=1/Gs,Lu=[new V(-Gs,Ir,0),new V(Gs,Ir,0),new V(-Ir,0,Gs),new V(Ir,0,Gs),new V(0,Gs,-Ir),new V(0,Gs,Ir),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],bg=new V,Xs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=bg}=r;Sh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sh,wh,Th),this._renderer.xr.enabled=Eh,t.scissorTest=!1,Bl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sh=this._renderer.getRenderTarget(),wh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Ln,format:Bn,colorSpace:Is,depthBuffer:!1},s=Du(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sg(r)),this._blurMaterial=wg(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,bh)}_sceneToCubeUV(t,e,n,s,r){let c=new fn(90,1,e,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Pu),d.toneMapping=Hi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let m=new Bi({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),x=new Zt(new Tn,m),p=!1,w=t.background;w?w.isColor&&(m.color.copy(w),t.background=null,p=!0):(m.color.copy(Pu),p=!0);for(let T=0;T<6;T++){let b=T%3;b===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[T],r.y,r.z)):b===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[T]));let P=this._cubeSize;Bl(s,b*P,T>2?P:0,P,P),d.setRenderTarget(s),p&&d.render(x,c),d.render(t,c)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zs||t.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Bl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,bh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Lu[(s-r-1)%Lu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Zt(this._lodPlanes[s],l),h=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ws-1),m=r/g,x=isFinite(r)?1+Math.floor(f*m):Ws;x>Ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ws}`);let p=[],w=0;for(let _=0;_<Ws;++_){let E=_/m,v=Math.exp(-E*E/2);p.push(v),_===0?w+=v:_<x&&(w+=2*v)}for(let _=0;_<p.length;_++)p[_]=p[_]/w;h.envMap.value=t.texture,h.samples.value=x,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:T}=this;h.dTheta.value=g,h.mipInt.value=T-n;let b=this._sizeLods[s],P=3*b*(s>T-Pr?s-T+Pr:0),M=4*(this._cubeSize-b);Bl(e,P,M,3*b,2*b),c.setRenderTarget(e),c.render(d,bh)}};function Sg(i){let t=[],e=[],n=[],s=i,r=i-Pr+1+Iu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Pr?c=Iu[a-i+Pr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),f=-l,d=1+l,h=[f,f,d,f,d,d,f,f,d,d,f,d],u=6,g=6,m=3,x=2,p=1,w=new Float32Array(m*g*u),T=new Float32Array(x*g*u),b=new Float32Array(p*g*u);for(let M=0;M<u;M++){let _=M%3*2/3-1,E=M>2?0:-1,v=[_,E,0,_+2/3,E,0,_+2/3,E+1,0,_,E,0,_+2/3,E+1,0,_,E+1,0];w.set(v,m*g*M),T.set(h,x*g*M);let y=[M,M,M,M,M,M];b.set(y,p*g*M)}let P=new Je;P.setAttribute("position",new He(w,m)),P.setAttribute("uv",new He(T,x)),P.setAttribute("faceIndex",new He(b,p)),t.push(P),s>Pr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Du(i,t,e){let n=new ln(i,t,e);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wg(i,t,e){let n=new Float32Array(Ws),s=new V(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Uu(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Nu(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Fh(){return`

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
	`}function Tg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ja||c===tl,f=c===zs||c===Bs;if(l||f){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new Xs(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return l&&u&&u.height>0||f&&u&&s(u)?(e===null&&(e=new Xs(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Eg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ag(i,t,e,n){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let u=r.get(h);u&&(t.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function c(d){let h=d.attributes;for(let u in h)t.update(h[u],i.ARRAY_BUFFER)}function l(d){let h=[],u=d.index,g=d.attributes.position,m=0;if(u!==null){let w=u.array;m=u.version;for(let T=0,b=w.length;T<b;T+=3){let P=w[T+0],M=w[T+1],_=w[T+2];h.push(P,M,M,_,_,P)}}else if(g!==void 0){let w=g.array;m=g.version;for(let T=0,b=w.length/3-1;T<b;T+=3){let P=T+0,M=T+1,_=T+2;h.push(P,M,M,_,_,P)}}else return;let x=new(gh(h)?Ps:is)(h,1);x.version=m;let p=r.get(d);p&&t.remove(p),r.set(d,x)}function f(d){let h=r.get(d);if(h){let u=d.index;u!==null&&h.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:f}}function Cg(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function l(h,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,h*a,g),e.update(u,n,g))}function f(h,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,g);let x=0;for(let p=0;p<g;p++)x+=u[p];e.update(x,n,1)}function d(h,u,g,m){if(g===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<h.length;p++)l(h[p]/a,u[p],m[p]);else{x.multiDrawElementsInstancedWEBGL(n,u,0,r,h,0,m,0,g);let p=0;for(let w=0;w<g;w++)p+=u[w]*m[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function Rg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ig(i,t,e){let n=new WeakMap,s=new ge;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let v=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",v)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],T=0;u===!0&&(T=1),g===!0&&(T=2),m===!0&&(T=3);let b=o.attributes.position.count*T,P=1;b>t.maxTextureSize&&(P=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*P*4*d),_=new so(M,b,P,d);_.type=jn,_.needsUpdate=!0;let E=T*4;for(let y=0;y<d;y++){let C=x[y],U=p[y],F=w[y],X=b*P*4*y;for(let k=0;k<C.count;k++){let G=k*E;u===!0&&(s.fromBufferAttribute(C,k),M[X+G+0]=s.x,M[X+G+1]=s.y,M[X+G+2]=s.z,M[X+G+3]=0),g===!0&&(s.fromBufferAttribute(U,k),M[X+G+4]=s.x,M[X+G+5]=s.y,M[X+G+6]=s.z,M[X+G+7]=0),m===!0&&(s.fromBufferAttribute(F,k),M[X+G+8]=s.x,M[X+G+9]=s.y,M[X+G+10]=s.z,M[X+G+11]=F.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new Yt(b,P)},n.set(o,h),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Pg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,d=t.get(c,f);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var td=new wn,Fu=new po(1,1),ed=new so,nd=new ya,id=new ao,Ou=[],zu=[],Bu=new Float32Array(16),ku=new Float32Array(9),Vu=new Float32Array(4);function Dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ou[s];if(r===void 0&&(r=new Float32Array(s),Ou[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vl(i,t){let e=zu[t];e===void 0&&(e=new Int32Array(t),zu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function Fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Vu.set(n),i.uniformMatrix2fv(this.addr,!1,Vu),nn(e,n)}}function Og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;ku.set(n),i.uniformMatrix3fv(this.addr,!1,ku),nn(e,n)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Bu.set(n),i.uniformMatrix4fv(this.addr,!1,Bu),nn(e,n)}}function Bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function Gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fu.compareFunction=ph,r=Fu):r=td,e.setTexture2D(t||r,s)}function Zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nd,s)}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||id,s)}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ed,s)}function Kg(i){switch(i){case 5126:return Lg;case 35664:return Dg;case 35665:return Ug;case 35666:return Ng;case 35674:return Fg;case 35675:return Og;case 35676:return zg;case 5124:case 35670:return Bg;case 35667:case 35671:return kg;case 35668:case 35672:return Vg;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Jg}}function Qg(i,t){i.uniform1fv(this.addr,t)}function jg(i,t){let e=Dr(t,this.size,2);i.uniform2fv(this.addr,e)}function t1(i,t){let e=Dr(t,this.size,3);i.uniform3fv(this.addr,e)}function e1(i,t){let e=Dr(t,this.size,4);i.uniform4fv(this.addr,e)}function n1(i,t){let e=Dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function i1(i,t){let e=Dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function s1(i,t){let e=Dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function r1(i,t){i.uniform1iv(this.addr,t)}function o1(i,t){i.uniform2iv(this.addr,t)}function a1(i,t){i.uniform3iv(this.addr,t)}function l1(i,t){i.uniform4iv(this.addr,t)}function c1(i,t){i.uniform1uiv(this.addr,t)}function h1(i,t){i.uniform2uiv(this.addr,t)}function f1(i,t){i.uniform3uiv(this.addr,t)}function u1(i,t){i.uniform4uiv(this.addr,t)}function d1(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||td,r[a])}function p1(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||nd,r[a])}function m1(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||id,r[a])}function g1(i,t,e){let n=this.cache,s=t.length,r=Vl(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ed,r[a])}function x1(i){switch(i){case 5126:return Qg;case 35664:return jg;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return r1;case 35667:case 35671:return o1;case 35668:case 35672:return a1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return f1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}var Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kg(e.type)}},Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x1(e.type)}},Ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ah=/(\w+)(\])?(\[|\.)?/g;function Hu(i,t){i.seq.push(t),i.map[t.id]=t}function _1(i,t,e){let n=i.name,s=n.length;for(Ah.lastIndex=0;;){let r=Ah.exec(n),a=Ah.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Hu(e,l===void 0?new Ch(o,i,t):new Rh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Ih(o),Hu(e,d)),e=d}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);_1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Gu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var v1=37297,y1=0;function M1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Wu=new oe;function b1(i){Me._getMatrix(Wu,Me.workingColorSpace,i);let t=`mat3( ${Wu.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case eo:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+M1(i.getShaderSource(t),o)}else return r}function S1(i,t){let e=b1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function w1(i,t){let e;switch(t){case Ya:e="Linear";break;case Za:e="Reinhard";break;case $a:e="Cineon";break;case Ja:e="ACESFilmic";break;case Qa:e="AgX";break;case Os:e="Neutral";break;case Ka:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kl=new V;function T1(){Me.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),t=kl.y.toFixed(4),e=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function A1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Eo(i){return i!==""}function qu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(i){return i.replace(R1,P1)}var I1=new Map;function P1(i,t){let e=de[t];if(e===void 0){let n=I1.get(t);if(n!==void 0)e=de[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ph(e)}var L1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(i){return i.replace(L1,D1)}function D1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $u(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function U1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===za?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mi&&(t="SHADOWMAP_TYPE_VSM"),t}function N1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case Bs:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Bs&&(t="ENVMAP_MODE_REFRACTION"),t}function O1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qa:t="ENVMAP_BLENDING_MULTIPLY";break;case uu:t="ENVMAP_BLENDING_MIX";break;case du:t="ENVMAP_BLENDING_ADD";break}return t}function z1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function B1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=U1(e),l=N1(e),f=F1(e),d=O1(e),h=z1(e),u=E1(e),g=A1(r),m=s.createProgram(),x,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Eo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Eo).join(`
`),p.length>0&&(p+=`
`)):(x=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),p=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?de.tonemapping_pars_fragment:"",e.toneMapping!==Hi?w1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,S1("linearToOutputTexel",e.outputColorSpace),T1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),a=Ph(a),a=qu(a,e),a=Yu(a,e),o=Ph(o),o=qu(o,e),o=Yu(o,e),a=Zu(a),o=Zu(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=w+x+a,b=w+p+o,P=Gu(s,s.VERTEX_SHADER,T),M=Gu(s,s.FRAGMENT_SHADER,b);s.attachShader(m,P),s.attachShader(m,M),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(P)||"",X=s.getShaderInfoLog(M)||"",k=U.trim(),G=F.trim(),Q=X.trim(),Z=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,P,M);else{let H=Xu(s,P,"vertex"),B=Xu(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+H+`
`+B)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(G===""||Q==="")&&(Y=!1);Y&&(C.diagnostics={runnable:Z,programLog:k,vertexShader:{log:G,prefix:x},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(P),s.deleteShader(M),E=new Lr(s,m),v=C1(s,m)}let E;this.getUniforms=function(){return E===void 0&&_(this),E};let v;this.getAttributes=function(){return v===void 0&&_(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(m,v1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=M,this}var k1=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dh(t),e.set(t,n)),n}},Dh=class{constructor(t){this.id=k1++,this.code=t,this.usedTimes=0}};function V1(i,t,e,n,s,r,a){let o=new ro,c=new Lh,l=new Set,f=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,y,C,U,F){let X=U.fog,k=F.geometry,G=v.isMeshStandardMaterial?U.environment:null,Q=(v.isMeshStandardMaterial?e:t).get(v.envMap||G),Z=Q&&Q.mapping===yo?Q.image.height:null,Y=g[v.type];v.precision!==null&&(u=s.getMaxPrecision(v.precision),u!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let H=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,B=H!==void 0?H.length:0,j=0;k.morphAttributes.position!==void 0&&(j=1),k.morphAttributes.normal!==void 0&&(j=2),k.morphAttributes.color!==void 0&&(j=3);let ot,pt,mt,q;if(Y){let Ie=Si[Y];ot=Ie.vertexShader,pt=Ie.fragmentShader}else ot=v.vertexShader,pt=v.fragmentShader,c.update(v),mt=c.getVertexShaderID(v),q=c.getFragmentShaderID(v);let it=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),et=F.isInstancedMesh===!0,Ct=F.isBatchedMesh===!0,Jt=!!v.map,Fe=!!v.matcap,N=!!Q,ue=!!v.aoMap,Wt=!!v.lightMap,Ot=!!v.bumpMap,yt=!!v.normalMap,se=!!v.displacementMap,L=!!v.emissiveMap,O=!!v.metalnessMap,rt=!!v.roughnessMap,ct=v.anisotropy>0,R=v.clearcoat>0,A=v.dispersion>0,z=v.iridescence>0,K=v.sheen>0,at=v.transmission>0,tt=ct&&!!v.anisotropyMap,Mt=R&&!!v.clearcoatMap,ut=R&&!!v.clearcoatNormalMap,Lt=R&&!!v.clearcoatRoughnessMap,It=z&&!!v.iridescenceMap,dt=z&&!!v.iridescenceThicknessMap,bt=K&&!!v.sheenColorMap,Qt=K&&!!v.sheenRoughnessMap,Ht=!!v.specularMap,Tt=!!v.specularColorMap,ce=!!v.specularIntensityMap,W=at&&!!v.transmissionMap,_t=at&&!!v.thicknessMap,vt=!!v.gradientMap,Ft=!!v.alphaMap,gt=v.alphaTest>0,ht=!!v.alphaHash,kt=!!v.extensions,re=Hi;v.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(re=i.toneMapping);let ze={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:ot,fragmentShader:pt,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Ct,batchingColor:Ct&&F._colorsTexture!==null,instancing:et,instancingColor:et&&F.instanceColor!==null,instancingMorph:et&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Is,alphaToCoverage:!!v.alphaToCoverage,map:Jt,matcap:Fe,envMap:N,envMapMode:N&&Q.mapping,envMapCubeUVHeight:Z,aoMap:ue,lightMap:Wt,bumpMap:Ot,normalMap:yt,displacementMap:h&&se,emissiveMap:L,normalMapObjectSpace:yt&&v.normalMapType===_u,normalMapTangentSpace:yt&&v.normalMapType===Ol,metalnessMap:O,roughnessMap:rt,anisotropy:ct,anisotropyMap:tt,clearcoat:R,clearcoatMap:Mt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Lt,dispersion:A,iridescence:z,iridescenceMap:It,iridescenceThicknessMap:dt,sheen:K,sheenColorMap:bt,sheenRoughnessMap:Qt,specularMap:Ht,specularColorMap:Tt,specularIntensityMap:ce,transmission:at,transmissionMap:W,thicknessMap:_t,gradientMap:vt,opaque:v.transparent===!1&&v.blending===Cs&&v.alphaToCoverage===!1,alphaMap:Ft,alphaTest:gt,alphaHash:ht,combine:v.combine,mapUv:Jt&&m(v.map.channel),aoMapUv:ue&&m(v.aoMap.channel),lightMapUv:Wt&&m(v.lightMap.channel),bumpMapUv:Ot&&m(v.bumpMap.channel),normalMapUv:yt&&m(v.normalMap.channel),displacementMapUv:se&&m(v.displacementMap.channel),emissiveMapUv:L&&m(v.emissiveMap.channel),metalnessMapUv:O&&m(v.metalnessMap.channel),roughnessMapUv:rt&&m(v.roughnessMap.channel),anisotropyMapUv:tt&&m(v.anisotropyMap.channel),clearcoatMapUv:Mt&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:ut&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&m(v.sheenRoughnessMap.channel),specularMapUv:Ht&&m(v.specularMap.channel),specularColorMapUv:Tt&&m(v.specularColorMap.channel),specularIntensityMapUv:ce&&m(v.specularIntensityMap.channel),transmissionMapUv:W&&m(v.transmissionMap.channel),thicknessMapUv:_t&&m(v.thicknessMap.channel),alphaMapUv:Ft&&m(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(yt||ct),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Jt||Ft),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:lt,skinning:F.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:j,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Jt&&v.map.isVideoTexture===!0&&Me.getTransfer(v.map.colorSpace)===Ce,decodeVideoTextureEmissive:L&&v.emissiveMap.isVideoTexture===!0&&Me.getTransfer(v.emissiveMap.colorSpace)===Ce,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===cn,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:kt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&v.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)y.push(C),y.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(w(y,v),T(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function w(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function T(v,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),v.push(o.mask)}function b(v){let y=g[v.type],C;if(y){let U=Si[y];C=Wi.clone(U.uniforms)}else C=v.uniforms;return C}function P(v,y){let C;for(let U=0,F=f.length;U<F;U++){let X=f[U];if(X.cacheKey===y){C=X,++C.usedTimes;break}}return C===void 0&&(C=new B1(i,y,v,r),f.push(C)),C}function M(v){if(--v.usedTimes===0){let y=f.indexOf(v);f[y]=f[f.length-1],f.pop(),v.destroy()}}function _(v){c.remove(v)}function E(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:b,acquireProgram:P,releaseProgram:M,releaseShaderCache:_,programs:f,dispose:E}}function H1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function G1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ju(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ku(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,h,u,g,m,x){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:h,material:u,groupOrder:g,renderOrder:d.renderOrder,z:m,group:x},i[t]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=m,p.group=x),t++,p}function o(d,h,u,g,m,x){let p=a(d,h,u,g,m,x);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,h,u,g,m,x){let p=a(d,h,u,g,m,x);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,h){e.length>1&&e.sort(d||G1),n.length>1&&n.sort(h||Ju),s.length>1&&s.sort(h||Ju)}function f(){for(let d=t,h=i.length;d<h;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:l}}function W1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ku,i.set(n,[a])):s>=r.length?(a=new Ku,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function X1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Vt};break;case"SpotLight":e={position:new V,direction:new V,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function q1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y1=0;function Z1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $1(i){let t=new X1,e=q1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new he,a=new he;function o(l){let f=0,d=0,h=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let u=0,g=0,m=0,x=0,p=0,w=0,T=0,b=0,P=0,M=0,_=0;l.sort(Z1);for(let v=0,y=l.length;v<y;v++){let C=l[v],U=C.color,F=C.intensity,X=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=U.r*F,d+=U.g*F,h+=U.b*F;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],F);_++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,Z=e.get(C);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,n.directionalShadow[u]=Z,n.directionalShadowMap[u]=k,n.directionalShadowMatrix[u]=C.shadow.matrix,w++}n.directional[u]=G,u++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(U).multiplyScalar(F),G.distance=X,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[m]=G;let Q=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,Q.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[m]=Q.matrix,C.castShadow){let Z=e.get(C);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,n.spotShadow[m]=Z,n.spotShadowMap[m]=k,b++}m++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(U).multiplyScalar(F),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[x]=G,x++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let Q=C.shadow,Z=e.get(C);Z.shadowIntensity=Q.intensity,Z.shadowBias=Q.bias,Z.shadowNormalBias=Q.normalBias,Z.shadowRadius=Q.radius,Z.shadowMapSize=Q.mapSize,Z.shadowCameraNear=Q.camera.near,Z.shadowCameraFar=Q.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=C.shadow.matrix,T++}n.point[g]=G,g++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(F),G.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=G,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let E=n.hash;(E.directionalLength!==u||E.pointLength!==g||E.spotLength!==m||E.rectAreaLength!==x||E.hemiLength!==p||E.numDirectionalShadows!==w||E.numPointShadows!==T||E.numSpotShadows!==b||E.numSpotMaps!==P||E.numLightProbes!==_)&&(n.directional.length=u,n.spot.length=m,n.rectArea.length=x,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=b+P-M,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=_,E.directionalLength=u,E.pointLength=g,E.spotLength=m,E.rectAreaLength=x,E.hemiLength=p,E.numDirectionalShadows=w,E.numPointShadows=T,E.numSpotShadows=b,E.numSpotMaps=P,E.numLightProbes=_,n.version=Y1++)}function c(l,f){let d=0,h=0,u=0,g=0,m=0,x=f.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let T=l[p];if(T.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),d++}else if(T.isSpotLight){let b=n.spot[u];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),u++}else if(T.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(x),a.identity(),r.copy(T.matrixWorld),r.premultiply(x),a.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(x),h++}else if(T.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:n}}function Qu(i){let t=new $1(i),e=[],n=[];function s(f){l.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function J1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qu(i),t.set(s,[o])):r>=a.length?(o=new Qu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var K1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q1=`uniform sampler2D shadow_pass;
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
}`;function j1(i,t,e){let n=new Sr,s=new Yt,r=new Yt,a=new ge,o=new Ta({depthPacking:xu}),c=new Ea,l={},f=e.maxTextureSize,d={[Oi]:tn,[tn]:Oi,[cn]:cn},h=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:K1,fragmentShader:Q1}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Zt(g,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let p=this.type;this.render=function(M,_,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(fi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=p!==Mi&&this.type===Mi,X=p===Mi&&this.type!==Mi;for(let k=0,G=M.length;k<G;k++){let Q=M[k],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let Y=Z.getFrameExtents();if(s.multiply(Y),r.copy(Z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Y.x),s.x=r.x*Y.x,Z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Y.y),s.y=r.y*Y.y,Z.mapSize.y=r.y)),Z.map===null||F===!0||X===!0){let B=this.type!==Mi?{minFilter:In,magFilter:In}:{};Z.map!==null&&Z.map.dispose(),Z.map=new ln(s.x,s.y,B),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let H=Z.getViewportCount();for(let B=0;B<H;B++){let j=Z.getViewport(B);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(a),Z.updateMatrices(Q,B),n=Z.getFrustum(),b(_,E,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===Mi&&w(Z,E),Z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(v,y,C)};function w(M,_){let E=t.update(m);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ln(s.x,s.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,E,h,m,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,E,u,m,null)}function T(M,_,E,v){let y=null,C=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)y=C;else if(y=E.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=y.uuid,F=_.uuid,X=l[U];X===void 0&&(X={},l[U]=X);let k=X[F];k===void 0&&(k=y.clone(),X[F]=k,_.addEventListener("dispose",P)),y=k}if(y.visible=_.visible,y.wireframe=_.wireframe,v===Mi?y.side=_.shadowSide!==null?_.shadowSide:_.side:y.side=_.shadowSide!==null?_.shadowSide:d[_.side],y.alphaMap=_.alphaMap,y.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,y.map=_.map,y.clipShadows=_.clipShadows,y.clippingPlanes=_.clippingPlanes,y.clipIntersection=_.clipIntersection,y.displacementMap=_.displacementMap,y.displacementScale=_.displacementScale,y.displacementBias=_.displacementBias,y.wireframeLinewidth=_.wireframeLinewidth,y.linewidth=_.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let U=i.properties.get(y);U.light=E}return y}function b(M,_,E,v,y){if(M.visible===!1)return;if(M.layers.test(_.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===Mi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let F=t.update(M),X=M.material;if(Array.isArray(X)){let k=F.groups;for(let G=0,Q=k.length;G<Q;G++){let Z=k[G],Y=X[Z.materialIndex];if(Y&&Y.visible){let H=T(M,Y,v,y);M.onBeforeShadow(i,M,_,E,F,H,Z),i.renderBufferDirect(E,null,F,H,M,Z),M.onAfterShadow(i,M,_,E,F,H,Z)}}}else if(X.visible){let k=T(M,X,v,y);M.onBeforeShadow(i,M,_,E,F,k,null),i.renderBufferDirect(E,null,F,k,M,null),M.onAfterShadow(i,M,_,E,F,k,null)}}let U=M.children;for(let F=0,X=U.length;F<X;F++)b(U[F],_,E,v,y)}function P(M){M.target.removeEventListener("dispose",P);for(let E in l){let v=l[E],y=M.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var tx={[Ba]:ka,[Va]:Wa,[Ha]:Xa,[Rs]:Ga,[ka]:Ba,[Wa]:Va,[Xa]:Ha,[Ga]:Rs};function ex(i,t){function e(){let W=!1,_t=new ge,vt=null,Ft=new ge(0,0,0,0);return{setMask:function(gt){vt!==gt&&!W&&(i.colorMask(gt,gt,gt,gt),vt=gt)},setLocked:function(gt){W=gt},setClear:function(gt,ht,kt,re,ze){ze===!0&&(gt*=re,ht*=re,kt*=re),_t.set(gt,ht,kt,re),Ft.equals(_t)===!1&&(i.clearColor(gt,ht,kt,re),Ft.copy(_t))},reset:function(){W=!1,vt=null,Ft.set(-1,0,0,0)}}}function n(){let W=!1,_t=!1,vt=null,Ft=null,gt=null;return{setReversed:function(ht){if(_t!==ht){let kt=t.get("EXT_clip_control");ht?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),_t=ht;let re=gt;gt=null,this.setClear(re)}},getReversed:function(){return _t},setTest:function(ht){ht?it(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(ht){vt!==ht&&!W&&(i.depthMask(ht),vt=ht)},setFunc:function(ht){if(_t&&(ht=tx[ht]),Ft!==ht){switch(ht){case Ba:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=ht}},setLocked:function(ht){W=ht},setClear:function(ht){gt!==ht&&(_t&&(ht=1-ht),i.clearDepth(ht),gt=ht)},reset:function(){W=!1,vt=null,Ft=null,gt=null,_t=!1}}}function s(){let W=!1,_t=null,vt=null,Ft=null,gt=null,ht=null,kt=null,re=null,ze=null;return{setTest:function(Ie){W||(Ie?it(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(Ie){_t!==Ie&&!W&&(i.stencilMask(Ie),_t=Ie)},setFunc:function(Ie,Ii,gi){(vt!==Ie||Ft!==Ii||gt!==gi)&&(i.stencilFunc(Ie,Ii,gi),vt=Ie,Ft=Ii,gt=gi)},setOp:function(Ie,Ii,gi){(ht!==Ie||kt!==Ii||re!==gi)&&(i.stencilOp(Ie,Ii,gi),ht=Ie,kt=Ii,re=gi)},setLocked:function(Ie){W=Ie},setClear:function(Ie){ze!==Ie&&(i.clearStencil(Ie),ze=Ie)},reset:function(){W=!1,_t=null,vt=null,Ft=null,gt=null,ht=null,kt=null,re=null,ze=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,f={},d={},h=new WeakMap,u=[],g=null,m=!1,x=null,p=null,w=null,T=null,b=null,P=null,M=null,_=new Vt(0,0,0),E=0,v=!1,y=null,C=null,U=null,F=null,X=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=Q>=1):Z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=Q>=2);let Y=null,H={},B=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),ot=new ge().fromArray(B),pt=new ge().fromArray(j);function mt(W,_t,vt,Ft){let gt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(W,ht),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<vt;kt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(_t+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return ht}let q={};q[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(Rs),Ot(!1),yt(nh),it(i.CULL_FACE),ue(fi);function it(W){f[W]!==!0&&(i.enable(W),f[W]=!0)}function lt(W){f[W]!==!1&&(i.disable(W),f[W]=!1)}function et(W,_t){return d[W]!==_t?(i.bindFramebuffer(W,_t),d[W]=_t,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_t),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Ct(W,_t){let vt=u,Ft=!1;if(W){vt=h.get(_t),vt===void 0&&(vt=[],h.set(_t,vt));let gt=W.textures;if(vt.length!==gt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,kt=gt.length;ht<kt;ht++)vt[ht]=i.COLOR_ATTACHMENT0+ht;vt.length=gt.length,Ft=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(vt)}function Jt(W){return g!==W?(i.useProgram(W),g=W,!0):!1}let Fe={[ns]:i.FUNC_ADD,[$f]:i.FUNC_SUBTRACT,[Jf]:i.FUNC_REVERSE_SUBTRACT};Fe[Kf]=i.MIN,Fe[Qf]=i.MAX;let N={[jf]:i.ZERO,[tu]:i.ONE,[eu]:i.SRC_COLOR,[ua]:i.SRC_ALPHA,[au]:i.SRC_ALPHA_SATURATE,[ru]:i.DST_COLOR,[iu]:i.DST_ALPHA,[nu]:i.ONE_MINUS_SRC_COLOR,[da]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[su]:i.ONE_MINUS_DST_ALPHA,[lu]:i.CONSTANT_COLOR,[cu]:i.ONE_MINUS_CONSTANT_COLOR,[hu]:i.CONSTANT_ALPHA,[fu]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(W,_t,vt,Ft,gt,ht,kt,re,ze,Ie){if(W===fi){m===!0&&(lt(i.BLEND),m=!1);return}if(m===!1&&(it(i.BLEND),m=!0),W!==Zf){if(W!==x||Ie!==v){if((p!==ns||b!==ns)&&(i.blendEquation(i.FUNC_ADD),p=ns,b=ns),Ie)switch(W){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bi:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}w=null,T=null,P=null,M=null,_.set(0,0,0),E=0,x=W,v=Ie}return}gt=gt||_t,ht=ht||vt,kt=kt||Ft,(_t!==p||gt!==b)&&(i.blendEquationSeparate(Fe[_t],Fe[gt]),p=_t,b=gt),(vt!==w||Ft!==T||ht!==P||kt!==M)&&(i.blendFuncSeparate(N[vt],N[Ft],N[ht],N[kt]),w=vt,T=Ft,P=ht,M=kt),(re.equals(_)===!1||ze!==E)&&(i.blendColor(re.r,re.g,re.b,ze),_.copy(re),E=ze),x=W,v=!1}function Wt(W,_t){W.side===cn?lt(i.CULL_FACE):it(i.CULL_FACE);let vt=W.side===tn;_t&&(vt=!vt),Ot(vt),W.blending===Cs&&W.transparent===!1?ue(fi):ue(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Ft=W.stencilWrite;o.setTest(Ft),Ft&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),L(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(W){y!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),y=W)}function yt(W){W!==qf?(it(i.CULL_FACE),W!==C&&(W===nh?i.cullFace(i.BACK):W===Yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),C=W}function se(W){W!==U&&(G&&i.lineWidth(W),U=W)}function L(W,_t,vt){W?(it(i.POLYGON_OFFSET_FILL),(F!==_t||X!==vt)&&(i.polygonOffset(_t,vt),F=_t,X=vt)):lt(i.POLYGON_OFFSET_FILL)}function O(W){W?it(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function rt(W){W===void 0&&(W=i.TEXTURE0+k-1),Y!==W&&(i.activeTexture(W),Y=W)}function ct(W,_t,vt){vt===void 0&&(Y===null?vt=i.TEXTURE0+k-1:vt=Y);let Ft=H[vt];Ft===void 0&&(Ft={type:void 0,texture:void 0},H[vt]=Ft),(Ft.type!==W||Ft.texture!==_t)&&(Y!==vt&&(i.activeTexture(vt),Y=vt),i.bindTexture(W,_t||q[W]),Ft.type=W,Ft.texture=_t)}function R(){let W=H[Y];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function K(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ut(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Lt(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function It(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function dt(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(W){ot.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ot.copy(W))}function Qt(W){pt.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),pt.copy(W))}function Ht(W,_t){let vt=l.get(_t);vt===void 0&&(vt=new WeakMap,l.set(_t,vt));let Ft=vt.get(W);Ft===void 0&&(Ft=i.getUniformBlockIndex(_t,W.name),vt.set(W,Ft))}function Tt(W,_t){let Ft=l.get(_t).get(W);c.get(_t)!==Ft&&(i.uniformBlockBinding(_t,Ft,W.__bindingPointIndex),c.set(_t,Ft))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Y=null,H={},d={},h=new WeakMap,u=[],g=null,m=!1,x=null,p=null,w=null,T=null,b=null,P=null,M=null,_=new Vt(0,0,0),E=0,v=!1,y=null,C=null,U=null,F=null,X=null,ot.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:lt,bindFramebuffer:et,drawBuffers:Ct,useProgram:Jt,setBlending:ue,setMaterial:Wt,setFlipSided:Ot,setCullFace:yt,setLineWidth:se,setPolygonOffset:L,setScissorTest:O,activeTexture:rt,bindTexture:ct,unbindTexture:R,compressedTexImage2D:A,compressedTexImage3D:z,texImage2D:It,texImage3D:dt,updateUBOMapping:Ht,uniformBlockBinding:Tt,texStorage2D:ut,texStorage3D:Lt,texSubImage2D:K,texSubImage3D:at,compressedTexSubImage2D:tt,compressedTexSubImage3D:Mt,scissor:bt,viewport:Qt,reset:ce}}function nx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Yt,f=new WeakMap,d,h=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,A){return u?new OffscreenCanvas(R,A):io("canvas")}function m(R,A,z){let K=1,at=ct(R);if((at.width>z||at.height>z)&&(K=z/Math.max(at.width,at.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let tt=Math.floor(K*at.width),Mt=Math.floor(K*at.height);d===void 0&&(d=g(tt,Mt));let ut=A?g(tt,Mt):d;return ut.width=tt,ut.height=Mt,ut.getContext("2d").drawImage(R,0,0,tt,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+tt+"x"+Mt+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function x(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,A,z,K,at=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=A;if(A===i.RED&&(z===i.FLOAT&&(tt=i.R32F),z===i.HALF_FLOAT&&(tt=i.R16F),z===i.UNSIGNED_BYTE&&(tt=i.R8)),A===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(tt=i.R8UI),z===i.UNSIGNED_SHORT&&(tt=i.R16UI),z===i.UNSIGNED_INT&&(tt=i.R32UI),z===i.BYTE&&(tt=i.R8I),z===i.SHORT&&(tt=i.R16I),z===i.INT&&(tt=i.R32I)),A===i.RG&&(z===i.FLOAT&&(tt=i.RG32F),z===i.HALF_FLOAT&&(tt=i.RG16F),z===i.UNSIGNED_BYTE&&(tt=i.RG8)),A===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(tt=i.RG8UI),z===i.UNSIGNED_SHORT&&(tt=i.RG16UI),z===i.UNSIGNED_INT&&(tt=i.RG32UI),z===i.BYTE&&(tt=i.RG8I),z===i.SHORT&&(tt=i.RG16I),z===i.INT&&(tt=i.RG32I)),A===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),z===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),z===i.UNSIGNED_INT&&(tt=i.RGB32UI),z===i.BYTE&&(tt=i.RGB8I),z===i.SHORT&&(tt=i.RGB16I),z===i.INT&&(tt=i.RGB32I)),A===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),z===i.UNSIGNED_INT&&(tt=i.RGBA32UI),z===i.BYTE&&(tt=i.RGBA8I),z===i.SHORT&&(tt=i.RGBA16I),z===i.INT&&(tt=i.RGBA32I)),A===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),A===i.RGBA){let Mt=at?eo:Me.getTransfer(K);z===i.FLOAT&&(tt=i.RGBA32F),z===i.HALF_FLOAT&&(tt=i.RGBA16F),z===i.UNSIGNED_BYTE&&(tt=Mt===Ce?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function b(R,A){let z;return R?A===null||A===ls||A===Ar?z=i.DEPTH24_STENCIL8:A===jn?z=i.DEPTH32F_STENCIL8:A===Er&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ls||A===Ar?z=i.DEPTH_COMPONENT24:A===jn?z=i.DEPTH_COMPONENT32F:A===Er&&(z=i.DEPTH_COMPONENT16),z}function P(R,A){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==In&&R.minFilter!==oi?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function M(R){let A=R.target;A.removeEventListener("dispose",M),E(A),A.isVideoTexture&&f.delete(A)}function _(R){let A=R.target;A.removeEventListener("dispose",_),y(A)}function E(R){let A=n.get(R);if(A.__webglInit===void 0)return;let z=R.source,K=h.get(z);if(K){let at=K[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&v(R),Object.keys(K).length===0&&h.delete(z)}n.remove(R)}function v(R){let A=n.get(R);i.deleteTexture(A.__webglTexture);let z=R.source,K=h.get(z);delete K[A.__cacheKey],a.memory.textures--}function y(R){let A=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let at=0;at<A.__webglFramebuffer[K].length;at++)i.deleteFramebuffer(A.__webglFramebuffer[K][at]);else i.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)i.deleteFramebuffer(A.__webglFramebuffer[K]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let z=R.textures;for(let K=0,at=z.length;K<at;K++){let tt=n.get(z[K]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(z[K])}n.remove(R)}let C=0;function U(){C=0}function F(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function X(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function k(R,A){let z=n.get(R);if(R.isVideoTexture&&O(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,R,A);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+A)}function G(R,A){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){q(z,R,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+A)}function Q(R,A){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){q(z,R,A);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+A)}function Z(R,A){let z=n.get(R);if(R.version>0&&z.__version!==R.version){it(z,R,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+A)}let Y={[pa]:i.REPEAT,[es]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},H={[In]:i.NEAREST,[mu]:i.NEAREST_MIPMAP_NEAREST,[Mo]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[el]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},B={[vu]:i.NEVER,[Tu]:i.ALWAYS,[yu]:i.LESS,[ph]:i.LEQUAL,[Mu]:i.EQUAL,[wu]:i.GEQUAL,[bu]:i.GREATER,[Su]:i.NOTEQUAL};function j(R,A){if(A.type===jn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===oi||A.magFilter===el||A.magFilter===Mo||A.magFilter===as||A.minFilter===oi||A.minFilter===el||A.minFilter===Mo||A.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Y[A.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Y[A.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Y[A.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,H[A.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,H[A.minFilter]),A.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,B[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===In||A.minFilter!==Mo&&A.minFilter!==as||A.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ot(R,A){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",M));let K=A.source,at=h.get(K);at===void 0&&(at={},h.set(K,at));let tt=X(A);if(tt!==R.__cacheKey){at[tt]===void 0&&(at[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),at[tt].usedTimes++;let Mt=at[R.__cacheKey];Mt!==void 0&&(at[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&v(A)),R.__cacheKey=tt,R.__webglTexture=at[tt].texture}return z}function pt(R,A,z){return Math.floor(Math.floor(R/z)/A)}function mt(R,A,z,K){let tt=R.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,z,K,A.data);else{tt.sort((dt,bt)=>dt.start-bt.start);let Mt=0;for(let dt=1;dt<tt.length;dt++){let bt=tt[Mt],Qt=tt[dt],Ht=bt.start+bt.count,Tt=pt(Qt.start,A.width,4),ce=pt(bt.start,A.width,4);Qt.start<=Ht+1&&Tt===ce&&pt(Qt.start+Qt.count-1,A.width,4)===Tt?bt.count=Math.max(bt.count,Qt.start+Qt.count-bt.start):(++Mt,tt[Mt]=Qt)}tt.length=Mt+1;let ut=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),It=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let dt=0,bt=tt.length;dt<bt;dt++){let Qt=tt[dt],Ht=Math.floor(Qt.start/4),Tt=Math.ceil(Qt.count/4),ce=Ht%A.width,W=Math.floor(Ht/A.width),_t=Tt,vt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,ce,W,_t,vt,z,K,A.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function q(R,A,z){let K=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=i.TEXTURE_3D);let at=ot(R,A),tt=A.source;e.bindTexture(K,R.__webglTexture,i.TEXTURE0+z);let Mt=n.get(tt);if(tt.version!==Mt.__version||at===!0){e.activeTexture(i.TEXTURE0+z);let ut=Me.getPrimaries(Me.workingColorSpace),Lt=A.colorSpace===Gi?null:Me.getPrimaries(A.colorSpace),It=A.colorSpace===Gi||ut===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let dt=m(A.image,!1,s.maxTextureSize);dt=rt(A,dt);let bt=r.convert(A.format,A.colorSpace),Qt=r.convert(A.type),Ht=T(A.internalFormat,bt,Qt,A.colorSpace,A.isVideoTexture);j(K,A);let Tt,ce=A.mipmaps,W=A.isVideoTexture!==!0,_t=Mt.__version===void 0||at===!0,vt=tt.dataReady,Ft=P(A,dt);if(A.isDepthTexture)Ht=b(A.format===Cr,A.type),_t&&(W?e.texStorage2D(i.TEXTURE_2D,1,Ht,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Ht,dt.width,dt.height,0,bt,Qt,null));else if(A.isDataTexture)if(ce.length>0){W&&_t&&e.texStorage2D(i.TEXTURE_2D,Ft,Ht,ce[0].width,ce[0].height);for(let gt=0,ht=ce.length;gt<ht;gt++)Tt=ce[gt],W?vt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Tt.width,Tt.height,bt,Qt,Tt.data):e.texImage2D(i.TEXTURE_2D,gt,Ht,Tt.width,Tt.height,0,bt,Qt,Tt.data);A.generateMipmaps=!1}else W?(_t&&e.texStorage2D(i.TEXTURE_2D,Ft,Ht,dt.width,dt.height),vt&&mt(A,dt,bt,Qt)):e.texImage2D(i.TEXTURE_2D,0,Ht,dt.width,dt.height,0,bt,Qt,dt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){W&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Ht,ce[0].width,ce[0].height,dt.depth);for(let gt=0,ht=ce.length;gt<ht;gt++)if(Tt=ce[gt],A.format!==Bn)if(bt!==null)if(W){if(vt)if(A.layerUpdates.size>0){let kt=Mh(Tt.width,Tt.height,A.format,A.type);for(let re of A.layerUpdates){let ze=Tt.data.subarray(re*kt/Tt.data.BYTES_PER_ELEMENT,(re+1)*kt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,re,Tt.width,Tt.height,1,bt,ze)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Tt.width,Tt.height,dt.depth,bt,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,Ht,Tt.width,Tt.height,dt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Tt.width,Tt.height,dt.depth,bt,Qt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,Ht,Tt.width,Tt.height,dt.depth,0,bt,Qt,Tt.data)}else{W&&_t&&e.texStorage2D(i.TEXTURE_2D,Ft,Ht,ce[0].width,ce[0].height);for(let gt=0,ht=ce.length;gt<ht;gt++)Tt=ce[gt],A.format!==Bn?bt!==null?W?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,Tt.width,Tt.height,bt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,Ht,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?vt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Tt.width,Tt.height,bt,Qt,Tt.data):e.texImage2D(i.TEXTURE_2D,gt,Ht,Tt.width,Tt.height,0,bt,Qt,Tt.data)}else if(A.isDataArrayTexture)if(W){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Ht,dt.width,dt.height,dt.depth),vt)if(A.layerUpdates.size>0){let gt=Mh(dt.width,dt.height,A.format,A.type);for(let ht of A.layerUpdates){let kt=dt.data.subarray(ht*gt/dt.data.BYTES_PER_ELEMENT,(ht+1)*gt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,dt.width,dt.height,1,bt,Qt,kt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,bt,Qt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,dt.width,dt.height,dt.depth,0,bt,Qt,dt.data);else if(A.isData3DTexture)W?(_t&&e.texStorage3D(i.TEXTURE_3D,Ft,Ht,dt.width,dt.height,dt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,bt,Qt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,dt.width,dt.height,dt.depth,0,bt,Qt,dt.data);else if(A.isFramebufferTexture){if(_t)if(W)e.texStorage2D(i.TEXTURE_2D,Ft,Ht,dt.width,dt.height);else{let gt=dt.width,ht=dt.height;for(let kt=0;kt<Ft;kt++)e.texImage2D(i.TEXTURE_2D,kt,Ht,gt,ht,0,bt,Qt,null),gt>>=1,ht>>=1}}else if(ce.length>0){if(W&&_t){let gt=ct(ce[0]);e.texStorage2D(i.TEXTURE_2D,Ft,Ht,gt.width,gt.height)}for(let gt=0,ht=ce.length;gt<ht;gt++)Tt=ce[gt],W?vt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,bt,Qt,Tt):e.texImage2D(i.TEXTURE_2D,gt,Ht,bt,Qt,Tt);A.generateMipmaps=!1}else if(W){if(_t){let gt=ct(dt);e.texStorage2D(i.TEXTURE_2D,Ft,Ht,gt.width,gt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Qt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Ht,bt,Qt,dt);x(A)&&p(K),Mt.__version=tt.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function it(R,A,z){if(A.image.length!==6)return;let K=ot(R,A),at=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let tt=n.get(at);if(at.version!==tt.__version||K===!0){e.activeTexture(i.TEXTURE0+z);let Mt=Me.getPrimaries(Me.workingColorSpace),ut=A.colorSpace===Gi?null:Me.getPrimaries(A.colorSpace),Lt=A.colorSpace===Gi||Mt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let It=A.isCompressedTexture||A.image[0].isCompressedTexture,dt=A.image[0]&&A.image[0].isDataTexture,bt=[];for(let ht=0;ht<6;ht++)!It&&!dt?bt[ht]=m(A.image[ht],!0,s.maxCubemapSize):bt[ht]=dt?A.image[ht].image:A.image[ht],bt[ht]=rt(A,bt[ht]);let Qt=bt[0],Ht=r.convert(A.format,A.colorSpace),Tt=r.convert(A.type),ce=T(A.internalFormat,Ht,Tt,A.colorSpace),W=A.isVideoTexture!==!0,_t=tt.__version===void 0||K===!0,vt=at.dataReady,Ft=P(A,Qt);j(i.TEXTURE_CUBE_MAP,A);let gt;if(It){W&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ce,Qt.width,Qt.height);for(let ht=0;ht<6;ht++){gt=bt[ht].mipmaps;for(let kt=0;kt<gt.length;kt++){let re=gt[kt];A.format!==Bn?Ht!==null?W?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,kt,0,0,re.width,re.height,Ht,re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,kt,ce,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,kt,0,0,re.width,re.height,Ht,Tt,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,kt,ce,re.width,re.height,0,Ht,Tt,re.data)}}}else{if(gt=A.mipmaps,W&&_t){gt.length>0&&Ft++;let ht=ct(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ce,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(dt){W?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,bt[ht].width,bt[ht].height,Ht,Tt,bt[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ce,bt[ht].width,bt[ht].height,0,Ht,Tt,bt[ht].data);for(let kt=0;kt<gt.length;kt++){let ze=gt[kt].image[ht].image;W?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,kt+1,0,0,ze.width,ze.height,Ht,Tt,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,kt+1,ce,ze.width,ze.height,0,Ht,Tt,ze.data)}}else{W?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ht,Tt,bt[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ce,Ht,Tt,bt[ht]);for(let kt=0;kt<gt.length;kt++){let re=gt[kt];W?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,kt+1,0,0,Ht,Tt,re.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,kt+1,ce,Ht,Tt,re.image[ht])}}}x(A)&&p(i.TEXTURE_CUBE_MAP),tt.__version=at.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function lt(R,A,z,K,at,tt){let Mt=r.convert(z.format,z.colorSpace),ut=r.convert(z.type),Lt=T(z.internalFormat,Mt,ut,z.colorSpace),It=n.get(A),dt=n.get(z);if(dt.__renderTarget=A,!It.__hasExternalTextures){let bt=Math.max(1,A.width>>tt),Qt=Math.max(1,A.height>>tt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,tt,Lt,bt,Qt,A.depth,0,Mt,ut,null):e.texImage2D(at,tt,Lt,bt,Qt,0,Mt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),L(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,at,dt.__webglTexture,0,se(A)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,at,dt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(R,A,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),A.depthBuffer){let K=A.depthTexture,at=K&&K.isDepthTexture?K.type:null,tt=b(A.stencilBuffer,at),Mt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=se(A);L(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,tt,A.width,A.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,tt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,tt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,R)}else{let K=A.textures;for(let at=0;at<K.length;at++){let tt=K[at],Mt=r.convert(tt.format,tt.colorSpace),ut=r.convert(tt.type),Lt=T(tt.internalFormat,Mt,ut,tt.colorSpace),It=se(A);z&&L(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Lt,A.width,A.height):L(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,Lt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);let at=K.__webglTexture,tt=se(A);if(A.depthTexture.format===xr)L(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(A.depthTexture.format===Cr)L(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Jt(R){let A=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let at=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",at)};K.addEventListener("dispose",at),A.__depthDisposeCallback=at}A.__boundDepthTexture=K}if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let K=R.texture.mipmaps;K&&K.length>0?Ct(A.__webglFramebuffer[0],R):Ct(A.__webglFramebuffer,R)}else if(z){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=i.createRenderbuffer(),et(A.__webglDepthbuffer[K],R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,tt)}}else{let K=R.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),et(A.__webglDepthbuffer,R,!1);else{let at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(R,A,z){let K=n.get(R);A!==void 0&&lt(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Jt(R)}function N(R){let A=R.texture,z=n.get(R),K=n.get(A);R.addEventListener("dispose",_);let at=R.textures,tt=R.isWebGLCubeRenderTarget===!0,Mt=at.length>1;if(Mt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=A.version,a.memory.textures++),tt){z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer[ut]=[];for(let Lt=0;Lt<A.mipmaps.length;Lt++)z.__webglFramebuffer[ut][Lt]=i.createFramebuffer()}else z.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer=[];for(let ut=0;ut<A.mipmaps.length;ut++)z.__webglFramebuffer[ut]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ut=0,Lt=at.length;ut<Lt;ut++){let It=n.get(at[ut]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&L(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ut=0;ut<at.length;ut++){let Lt=at[ut];z.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ut]);let It=r.convert(Lt.format,Lt.colorSpace),dt=r.convert(Lt.type),bt=T(Lt.internalFormat,It,dt,Lt.colorSpace,R.isXRRenderTarget===!0),Qt=se(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,bt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,z.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),et(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),j(i.TEXTURE_CUBE_MAP,A);for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0)for(let Lt=0;Lt<A.mipmaps.length;Lt++)lt(z.__webglFramebuffer[ut][Lt],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Lt);else lt(z.__webglFramebuffer[ut],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);x(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ut=0,Lt=at.length;ut<Lt;ut++){let It=at[ut],dt=n.get(It),bt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(bt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,dt.__webglTexture),j(bt,It),lt(z.__webglFramebuffer,R,It,i.COLOR_ATTACHMENT0+ut,bt,0),x(It)&&p(bt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,K.__webglTexture),j(ut,A),A.mipmaps&&A.mipmaps.length>0)for(let Lt=0;Lt<A.mipmaps.length;Lt++)lt(z.__webglFramebuffer[Lt],R,A,i.COLOR_ATTACHMENT0,ut,Lt);else lt(z.__webglFramebuffer,R,A,i.COLOR_ATTACHMENT0,ut,0);x(A)&&p(ut),e.unbindTexture()}R.depthBuffer&&Jt(R)}function ue(R){let A=R.textures;for(let z=0,K=A.length;z<K;z++){let at=A[z];if(x(at)){let tt=w(R),Mt=n.get(at).__webglTexture;e.bindTexture(tt,Mt),p(tt),e.unbindTexture()}}}let Wt=[],Ot=[];function yt(R){if(R.samples>0){if(L(R)===!1){let A=R.textures,z=R.width,K=R.height,at=i.COLOR_BUFFER_BIT,tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(R),ut=A.length>1;if(ut)for(let It=0;It<A.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);let Lt=R.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let It=0;It<A.length;It++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[It]);let dt=n.get(A[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,at,i.NEAREST),c===!0&&(Wt.length=0,Ot.length=0,Wt.push(i.COLOR_ATTACHMENT0+It),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Wt.push(tt),Ot.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let It=0;It<A.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[It]);let dt=n.get(A[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let A=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function se(R){return Math.min(s.maxSamples,R.samples)}function L(R){let A=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function O(R){let A=a.render.frame;f.get(R)!==A&&(f.set(R,A),R.update())}function rt(R,A){let z=R.colorSpace,K=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Is&&z!==Gi&&(Me.getTransfer(z)===Ce?(K!==Bn||at!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),A}function ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=Z,this.rebindTextures=Fe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=L}function ix(i,t){function e(n,s=Gi){let r,a=Me.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===lh)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===ls)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===fh)return i.ALPHA;if(n===uh)return i.RGB;if(n===Bn)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===Cr)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===dh)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===bo||n===So||n===wo||n===To)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===fl||n===ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===pl)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===El||n===Al||n===Cl||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Pl||n===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Ul||n===Nl||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rx=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:sx,fragmentShader:rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends zi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,d=null,h=null,u=null,g=null,m=typeof XRWebGLBinding<"u",x=new Uh,p={},w=e.getContextAttributes(),T=null,b=null,P=[],M=[],_=new Yt,E=null,v=new fn;v.viewport=new ge;let y=new fn;y.viewport=new ge;let C=[v,y],U=new Oa,F=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let it=P[q];return it===void 0&&(it=new Mr,P[q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(q){let it=P[q];return it===void 0&&(it=new Mr,P[q]=it),it.getGripSpace()},this.getHand=function(q){let it=P[q];return it===void 0&&(it=new Mr,P[q]=it),it.getHandSpace()};function k(q){let it=M.indexOf(q.inputSource);if(it===-1)return;let lt=P[it];lt!==void 0&&(lt.update(q.inputSource,q.frame,l||a),lt.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let q=0;q<P.length;q++){let it=M[q];it!==null&&(M[q]=null,P[q].disconnect(it))}F=null,X=null,x.reset();for(let q in p)delete p[q];t.setRenderTarget(T),u=null,h=null,d=null,s=null,b=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&m&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),w.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,et=null,Ct=null;w.depth&&(Ct=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=w.stencil?Cr:xr,et=w.stencil?Ar:ls);let Jt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Jt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new ln(h.textureWidth,h.textureHeight,{format:Bn,type:ui,depthTexture:new po(h.textureWidth,h.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let lt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new ln(u.framebufferWidth,u.framebufferHeight,{format:Bn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(q){for(let it=0;it<q.removed.length;it++){let lt=q.removed[it],et=M.indexOf(lt);et>=0&&(M[et]=null,P[et].disconnect(lt))}for(let it=0;it<q.added.length;it++){let lt=q.added[it],et=M.indexOf(lt);if(et===-1){for(let Jt=0;Jt<P.length;Jt++)if(Jt>=M.length){M.push(lt),et=Jt;break}else if(M[Jt]===null){M[Jt]=lt,et=Jt;break}if(et===-1)break}let Ct=P[et];Ct&&Ct.connect(lt)}}let Z=new V,Y=new V;function H(q,it,lt){Z.setFromMatrixPosition(it.matrixWorld),Y.setFromMatrixPosition(lt.matrixWorld);let et=Z.distanceTo(Y),Ct=it.projectionMatrix.elements,Jt=lt.projectionMatrix.elements,Fe=Ct[14]/(Ct[10]-1),N=Ct[14]/(Ct[10]+1),ue=(Ct[9]+1)/Ct[5],Wt=(Ct[9]-1)/Ct[5],Ot=(Ct[8]-1)/Ct[0],yt=(Jt[8]+1)/Jt[0],se=Fe*Ot,L=Fe*yt,O=et/(-Ot+yt),rt=O*-Ot;if(it.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(rt),q.translateZ(O),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ct[10]===-1)q.projectionMatrix.copy(it.projectionMatrix),q.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let ct=Fe+O,R=N+O,A=se-rt,z=L+(et-rt),K=ue*N/R*ct,at=Wt*N/R*ct;q.projectionMatrix.makePerspective(A,z,K,at,ct,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function B(q,it){it===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(it.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let it=q.near,lt=q.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(lt=x.depthFar)),U.near=y.near=v.near=it,U.far=y.far=v.far=lt,(F!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,X=U.far),U.layers.mask=q.layers.mask|6,v.layers.mask=U.layers.mask&3,y.layers.mask=U.layers.mask&5;let et=q.parent,Ct=U.cameras;B(U,et);for(let Jt=0;Jt<Ct.length;Jt++)B(Ct[Jt],et);Ct.length===2?H(U,v,y):U.projectionMatrix.copy(v.projectionMatrix),j(q,U,et)};function j(q,it,lt){lt===null?q.matrix.copy(it.matrixWorld):(q.matrix.copy(lt.matrixWorld),q.matrix.invert(),q.matrix.multiply(it.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(it.projectionMatrix),q.projectionMatrixInverse.copy(it.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=xa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(U)},this.getCameraTexture=function(q){return p[q]};let ot=null;function pt(q,it){if(f=it.getViewerPose(l||a),g=it,f!==null){let lt=f.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let et=!1;lt.length!==U.cameras.length&&(U.cameras.length=0,et=!0);for(let N=0;N<lt.length;N++){let ue=lt[N],Wt=null;if(u!==null)Wt=u.getViewport(ue);else{let yt=d.getViewSubImage(h,ue);Wt=yt.viewport,N===0&&(t.setRenderTargetTextures(b,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(b))}let Ot=C[N];Ot===void 0&&(Ot=new fn,Ot.layers.enable(N),Ot.viewport=new ge,C[N]=Ot),Ot.matrix.fromArray(ue.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(ue.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),N===0&&(U.matrix.copy(Ot.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),et===!0&&U.cameras.push(Ot)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){d=n.getBinding();let N=d.getDepthInformation(lt[0]);N&&N.isValid&&N.texture&&x.init(N,s.renderState)}if(Ct&&Ct.includes("camera-access")&&m){t.state.unbindTexture(),d=n.getBinding();for(let N=0;N<lt.length;N++){let ue=lt[N].camera;if(ue){let Wt=p[ue];Wt||(Wt=new mo,p[ue]=Wt);let Ot=d.getCameraImage(ue);Wt.sourceTexture=Ot}}}}for(let lt=0;lt<P.length;lt++){let et=M[lt],Ct=P[lt];et!==null&&Ct!==void 0&&Ct.update(et,it,l||a)}ot&&ot(q,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}let mt=new ju;mt.setAnimationLoop(pt),this.setAnimationLoop=function(q){ot=q},this.dispose=function(){}}},Hs=new Pn,ox=new he;function ax(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,xh(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,w,T,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),d(x,p)):p.isMeshPhongMaterial?(r(x,p),f(x,p)):p.isMeshStandardMaterial?(r(x,p),h(x,p),p.isMeshPhysicalMaterial&&u(x,p,b)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),m(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?c(x,p,w,T):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===tn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===tn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let w=t.get(p),T=w.envMap,b=w.envMapRotation;T&&(x.envMap.value=T,Hs.copy(b),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),x.envMapRotation.value.setFromMatrix4(ox.makeRotationFromEuler(Hs)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,w,T){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*w,x.scale.value=T*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function f(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function d(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function h(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function u(x,p,w){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function m(x,p){let w=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,T){let b=T.program;n.uniformBlockBinding(w,b)}function l(w,T){let b=s[w.id];b===void 0&&(g(w),b=f(w),s[w.id]=b,w.addEventListener("dispose",x));let P=T.program;n.updateUBOMapping(w,P);let M=t.render.frame;r[w.id]!==M&&(h(w),r[w.id]=M)}function f(w){let T=d();w.__bindingPointIndex=T;let b=i.createBuffer(),P=w.__size,M=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,P,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,b),b}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){let T=s[w.id],b=w.uniforms,P=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,_=b.length;M<_;M++){let E=Array.isArray(b[M])?b[M]:[b[M]];for(let v=0,y=E.length;v<y;v++){let C=E[v];if(u(C,M,v,P)===!0){let U=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],X=0;for(let k=0;k<F.length;k++){let G=F[k],Q=m(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,U+X,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,T,b,P){let M=w.value,_=T+"_"+b;if(P[_]===void 0)return typeof M=="number"||typeof M=="boolean"?P[_]=M:P[_]=M.clone(),!0;{let E=P[_];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return P[_]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function g(w){let T=w.uniforms,b=0,P=16;for(let _=0,E=T.length;_<E;_++){let v=Array.isArray(T[_])?T[_]:[T[_]];for(let y=0,C=v.length;y<C;y++){let U=v[y],F=Array.isArray(U.value)?U.value:[U.value];for(let X=0,k=F.length;X<k;X++){let G=F[X],Q=m(G),Z=b%P,Y=Z%Q.boundary,H=Z+Y;b+=Y,H!==0&&P-H<Q.storage&&(b+=P-H),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=Q.storage}}}let M=b%P;return M>0&&(b+=P-M),w.__size=b,w.__cache={},this}function m(w){let T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function x(w){let T=w.target;T.removeEventListener("dispose",x);let b=a.indexOf(T.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ao=class{constructor(t={}){let{canvas:e=Eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),m=new Int32Array(4),x=null,p=null,w=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,P=!1;this._outputColorSpace=je;let M=0,_=0,E=null,v=-1,y=null,C=new ge,U=new ge,F=null,X=new Vt(0),k=0,G=e.width,Q=e.height,Z=1,Y=null,H=null,B=new ge(0,0,G,Q),j=new ge(0,0,G,Q),ot=!1,pt=new Sr,mt=!1,q=!1,it=new he,lt=new V,et=new ge,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function Fe(){return E===null?Z:1}let N=n;function ue(D,$){return e.getContext(D,$)}try{let D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",gt,!1),N===null){let $="webgl2";if(N=ue($,D),N===null)throw ue($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Wt,Ot,yt,se,L,O,rt,ct,R,A,z,K,at,tt,Mt,ut,Lt,It,dt,bt,Qt,Ht,Tt,ce;function W(){Wt=new Eg(N),Wt.init(),Ht=new ix(N,Wt),Ot=new vg(N,Wt,t,Ht),yt=new ex(N,Wt),Ot.reversedDepthBuffer&&h&&yt.buffers.depth.setReversed(!0),se=new Rg(N),L=new H1,O=new nx(N,Wt,yt,L,Ot,Ht,se),rt=new Mg(b),ct=new Tg(b),R=new Np(N),Tt=new xg(N,R),A=new Ag(N,R,se,Tt),z=new Pg(N,A,R,se),dt=new Ig(N,Ot,O),ut=new yg(L),K=new V1(b,rt,ct,Wt,Ot,Tt,ut),at=new ax(b,L),tt=new W1,Mt=new J1(Wt),It=new gg(b,rt,ct,yt,z,u,c),Lt=new j1(b,z,Ot),ce=new lx(N,se,Ot,yt),bt=new _g(N,Wt,se),Qt=new Cg(N,Wt,se),se.programs=K.programs,b.capabilities=Ot,b.extensions=Wt,b.properties=L,b.renderLists=tt,b.shadowMap=Lt,b.state=yt,b.info=se}W();let _t=new Nh(b,N);this.xr=_t,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let D=Wt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Wt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(D){D!==void 0&&(Z=D,this.setSize(G,Q,!1))},this.getSize=function(D){return D.set(G,Q)},this.setSize=function(D,$,nt=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=D,Q=$,e.width=Math.floor(D*Z),e.height=Math.floor($*Z),nt===!0&&(e.style.width=D+"px",e.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(G*Z,Q*Z).floor()},this.setDrawingBufferSize=function(D,$,nt){G=D,Q=$,Z=nt,e.width=Math.floor(D*nt),e.height=Math.floor($*nt),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(C)},this.getViewport=function(D){return D.copy(B)},this.setViewport=function(D,$,nt,st){D.isVector4?B.set(D.x,D.y,D.z,D.w):B.set(D,$,nt,st),yt.viewport(C.copy(B).multiplyScalar(Z).round())},this.getScissor=function(D){return D.copy(j)},this.setScissor=function(D,$,nt,st){D.isVector4?j.set(D.x,D.y,D.z,D.w):j.set(D,$,nt,st),yt.scissor(U.copy(j).multiplyScalar(Z).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(D){yt.setScissorTest(ot=D)},this.setOpaqueSort=function(D){Y=D},this.setTransparentSort=function(D){H=D},this.getClearColor=function(D){return D.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(D=!0,$=!0,nt=!0){let st=0;if(D){let J=!1;if(E!==null){let xt=E.texture.format;J=xt===ll||xt===al||xt===ol}if(J){let xt=E.texture.type,Et=xt===ui||xt===ls||xt===Er||xt===Ar||xt===il||xt===sl,zt=It.getClearColor(),Dt=It.getClearAlpha(),Kt=zt.r,jt=zt.g,Xt=zt.b;Et?(g[0]=Kt,g[1]=jt,g[2]=Xt,g[3]=Dt,N.clearBufferuiv(N.COLOR,0,g)):(m[0]=Kt,m[1]=jt,m[2]=Xt,m[3]=Dt,N.clearBufferiv(N.COLOR,0,m))}else st|=N.COLOR_BUFFER_BIT}$&&(st|=N.DEPTH_BUFFER_BIT),nt&&(st|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),It.dispose(),tt.dispose(),Mt.dispose(),L.dispose(),rt.dispose(),ct.dispose(),z.dispose(),Tt.dispose(),ce.dispose(),K.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",gi),_t.removeEventListener("sessionend",hf),Ms.stop()};function vt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let D=se.autoReset,$=Lt.enabled,nt=Lt.autoUpdate,st=Lt.needsUpdate,J=Lt.type;W(),se.autoReset=D,Lt.enabled=$,Lt.autoUpdate=nt,Lt.needsUpdate=st,Lt.type=J}function gt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ht(D){let $=D.target;$.removeEventListener("dispose",ht),kt($)}function kt(D){re(D),L.remove(D)}function re(D){let $=L.get(D).programs;$!==void 0&&($.forEach(function(nt){K.releaseProgram(nt)}),D.isShaderMaterial&&K.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,nt,st,J,xt){$===null&&($=Ct);let Et=J.isMesh&&J.matrixWorld.determinant()<0,zt=Yd(D,$,nt,st,J);yt.setMaterial(st,Et);let Dt=nt.index,Kt=1;if(st.wireframe===!0){if(Dt=A.getWireframeAttribute(nt),Dt===void 0)return;Kt=2}let jt=nt.drawRange,Xt=nt.attributes.position,ve=jt.start*Kt,De=(jt.start+jt.count)*Kt;xt!==null&&(ve=Math.max(ve,xt.start*Kt),De=Math.min(De,(xt.start+xt.count)*Kt)),Dt!==null?(ve=Math.max(ve,0),De=Math.min(De,Dt.count)):Xt!=null&&(ve=Math.max(ve,0),De=Math.min(De,Xt.count));let qe=De-ve;if(qe<0||qe===1/0)return;Tt.setup(J,st,zt,nt,Dt);let Be,Oe=bt;if(Dt!==null&&(Be=R.get(Dt),Oe=Qt,Oe.setIndex(Be)),J.isMesh)st.wireframe===!0?(yt.setLineWidth(st.wireframeLinewidth*Fe()),Oe.setMode(N.LINES)):Oe.setMode(N.TRIANGLES);else if(J.isLine){let qt=st.linewidth;qt===void 0&&(qt=1),yt.setLineWidth(qt*Fe()),J.isLineSegments?Oe.setMode(N.LINES):J.isLineLoop?Oe.setMode(N.LINE_LOOP):Oe.setMode(N.LINE_STRIP)}else J.isPoints?Oe.setMode(N.POINTS):J.isSprite&&Oe.setMode(N.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Oe.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))Oe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let qt=J._multiDrawStarts,We=J._multiDrawCounts,Ee=J._multiDrawCount,Un=Dt?R.get(Dt).bytesPerElement:1,nr=L.get(st).currentProgram.getUniforms();for(let Nn=0;Nn<Ee;Nn++)nr.setValue(N,"_gl_DrawID",Nn),Oe.render(qt[Nn]/Un,We[Nn])}else if(J.isInstancedMesh)Oe.renderInstances(ve,qe,J.count);else if(nt.isInstancedBufferGeometry){let qt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,We=Math.min(nt.instanceCount,qt);Oe.renderInstances(ve,qe,We)}else Oe.render(ve,qe)};function ze(D,$,nt){D.transparent===!0&&D.side===cn&&D.forceSinglePass===!1?(D.side=tn,D.needsUpdate=!0,Vo(D,$,nt),D.side=Oi,D.needsUpdate=!0,Vo(D,$,nt),D.side=cn):Vo(D,$,nt)}this.compile=function(D,$,nt=null){nt===null&&(nt=D),p=Mt.get(nt),p.init($),T.push(p),nt.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),D!==nt&&D.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let st=new Set;return D.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let xt=J.material;if(xt)if(Array.isArray(xt))for(let Et=0;Et<xt.length;Et++){let zt=xt[Et];ze(zt,nt,J),st.add(zt)}else ze(xt,nt,J),st.add(xt)}),p=T.pop(),st},this.compileAsync=function(D,$,nt=null){let st=this.compile(D,$,nt);return new Promise(J=>{function xt(){if(st.forEach(function(Et){L.get(Et).currentProgram.isReady()&&st.delete(Et)}),st.size===0){J(D);return}setTimeout(xt,10)}Wt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Ie=null;function Ii(D){Ie&&Ie(D)}function gi(){Ms.stop()}function hf(){Ms.start()}let Ms=new ju;Ms.setAnimationLoop(Ii),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(D){Ie=D,_t.setAnimationLoop(D),D===null?Ms.stop():Ms.start()},_t.addEventListener("sessionstart",gi),_t.addEventListener("sessionend",hf),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera($),$=_t.getCamera()),D.isScene===!0&&D.onBeforeRender(b,D,$,E),p=Mt.get(D,T.length),p.init($),T.push(p),it.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),pt.setFromProjectionMatrix(it,ri,$.reversedDepth),q=this.localClippingEnabled,mt=ut.init(this.clippingPlanes,q),x=tt.get(D,w.length),x.init(),w.push(x),_t.enabled===!0&&_t.isPresenting===!0){let xt=b.xr.getDepthSensingMesh();xt!==null&&pc(xt,$,-1/0,b.sortObjects)}pc(D,$,0,b.sortObjects),x.finish(),b.sortObjects===!0&&x.sort(Y,H),Jt=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Jt&&It.addToRenderList(x,D),this.info.render.frame++,mt===!0&&ut.beginShadows();let nt=p.state.shadowsArray;Lt.render(nt,D,$),mt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=x.opaque,J=x.transmissive;if(p.setupLights(),$.isArrayCamera){let xt=$.cameras;if(J.length>0)for(let Et=0,zt=xt.length;Et<zt;Et++){let Dt=xt[Et];uf(st,J,D,Dt)}Jt&&It.render(D);for(let Et=0,zt=xt.length;Et<zt;Et++){let Dt=xt[Et];ff(x,D,Dt,Dt.viewport)}}else J.length>0&&uf(st,J,D,$),Jt&&It.render(D),ff(x,D,$);E!==null&&_===0&&(O.updateMultisampleRenderTarget(E),O.updateRenderTargetMipmap(E)),D.isScene===!0&&D.onAfterRender(b,D,$),Tt.resetDefaultState(),v=-1,y=null,T.pop(),T.length>0?(p=T[T.length-1],mt===!0&&ut.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?x=w[w.length-1]:x=null};function pc(D,$,nt,st){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)nt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||pt.intersectsSprite(D)){st&&et.setFromMatrixPosition(D.matrixWorld).applyMatrix4(it);let Et=z.update(D),zt=D.material;zt.visible&&x.push(D,Et,zt,nt,et.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||pt.intersectsObject(D))){let Et=z.update(D),zt=D.material;if(st&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),et.copy(D.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),et.copy(Et.boundingSphere.center)),et.applyMatrix4(D.matrixWorld).applyMatrix4(it)),Array.isArray(zt)){let Dt=Et.groups;for(let Kt=0,jt=Dt.length;Kt<jt;Kt++){let Xt=Dt[Kt],ve=zt[Xt.materialIndex];ve&&ve.visible&&x.push(D,Et,ve,nt,et.z,Xt)}}else zt.visible&&x.push(D,Et,zt,nt,et.z,null)}}let xt=D.children;for(let Et=0,zt=xt.length;Et<zt;Et++)pc(xt[Et],$,nt,st)}function ff(D,$,nt,st){let J=D.opaque,xt=D.transmissive,Et=D.transparent;p.setupLightsView(nt),mt===!0&&ut.setGlobalState(b.clippingPlanes,nt),st&&yt.viewport(C.copy(st)),J.length>0&&ko(J,$,nt),xt.length>0&&ko(xt,$,nt),Et.length>0&&ko(Et,$,nt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function uf(D,$,nt,st){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[st.id]===void 0&&(p.state.transmissionRenderTarget[st.id]=new ln(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Ln:ui,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));let xt=p.state.transmissionRenderTarget[st.id],Et=st.viewport||C;xt.setSize(Et.z*b.transmissionResolutionScale,Et.w*b.transmissionResolutionScale);let zt=b.getRenderTarget(),Dt=b.getActiveCubeFace(),Kt=b.getActiveMipmapLevel();b.setRenderTarget(xt),b.getClearColor(X),k=b.getClearAlpha(),k<1&&b.setClearColor(16777215,.5),b.clear(),Jt&&It.render(nt);let jt=b.toneMapping;b.toneMapping=Hi;let Xt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),p.setupLightsView(st),mt===!0&&ut.setGlobalState(b.clippingPlanes,st),ko(D,nt,st),O.updateMultisampleRenderTarget(xt),O.updateRenderTargetMipmap(xt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let De=0,qe=$.length;De<qe;De++){let Be=$[De],Oe=Be.object,qt=Be.geometry,We=Be.material,Ee=Be.group;if(We.side===cn&&Oe.layers.test(st.layers)){let Un=We.side;We.side=tn,We.needsUpdate=!0,df(Oe,nt,st,qt,We,Ee),We.side=Un,We.needsUpdate=!0,ve=!0}}ve===!0&&(O.updateMultisampleRenderTarget(xt),O.updateRenderTargetMipmap(xt))}b.setRenderTarget(zt,Dt,Kt),b.setClearColor(X,k),Xt!==void 0&&(st.viewport=Xt),b.toneMapping=jt}function ko(D,$,nt){let st=$.isScene===!0?$.overrideMaterial:null;for(let J=0,xt=D.length;J<xt;J++){let Et=D[J],zt=Et.object,Dt=Et.geometry,Kt=Et.group,jt=Et.material;jt.allowOverride===!0&&st!==null&&(jt=st),zt.layers.test(nt.layers)&&df(zt,$,nt,Dt,jt,Kt)}}function df(D,$,nt,st,J,xt){D.onBeforeRender(b,$,nt,st,J,xt),D.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),J.onBeforeRender(b,$,nt,st,D,xt),J.transparent===!0&&J.side===cn&&J.forceSinglePass===!1?(J.side=tn,J.needsUpdate=!0,b.renderBufferDirect(nt,$,st,J,D,xt),J.side=Oi,J.needsUpdate=!0,b.renderBufferDirect(nt,$,st,J,D,xt),J.side=cn):b.renderBufferDirect(nt,$,st,J,D,xt),D.onAfterRender(b,$,nt,st,J,xt)}function Vo(D,$,nt){$.isScene!==!0&&($=Ct);let st=L.get(D),J=p.state.lights,xt=p.state.shadowsArray,Et=J.state.version,zt=K.getParameters(D,J.state,xt,$,nt),Dt=K.getProgramCacheKey(zt),Kt=st.programs;st.environment=D.isMeshStandardMaterial?$.environment:null,st.fog=$.fog,st.envMap=(D.isMeshStandardMaterial?ct:rt).get(D.envMap||st.environment),st.envMapRotation=st.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,Kt===void 0&&(D.addEventListener("dispose",ht),Kt=new Map,st.programs=Kt);let jt=Kt.get(Dt);if(jt!==void 0){if(st.currentProgram===jt&&st.lightsStateVersion===Et)return mf(D,zt),jt}else zt.uniforms=K.getUniforms(D),D.onBeforeCompile(zt,b),jt=K.acquireProgram(zt,Dt),Kt.set(Dt,jt),st.uniforms=zt.uniforms;let Xt=st.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Xt.clippingPlanes=ut.uniform),mf(D,zt),st.needsLights=$d(D),st.lightsStateVersion=Et,st.needsLights&&(Xt.ambientLightColor.value=J.state.ambient,Xt.lightProbe.value=J.state.probe,Xt.directionalLights.value=J.state.directional,Xt.directionalLightShadows.value=J.state.directionalShadow,Xt.spotLights.value=J.state.spot,Xt.spotLightShadows.value=J.state.spotShadow,Xt.rectAreaLights.value=J.state.rectArea,Xt.ltc_1.value=J.state.rectAreaLTC1,Xt.ltc_2.value=J.state.rectAreaLTC2,Xt.pointLights.value=J.state.point,Xt.pointLightShadows.value=J.state.pointShadow,Xt.hemisphereLights.value=J.state.hemi,Xt.directionalShadowMap.value=J.state.directionalShadowMap,Xt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xt.spotShadowMap.value=J.state.spotShadowMap,Xt.spotLightMatrix.value=J.state.spotLightMatrix,Xt.spotLightMap.value=J.state.spotLightMap,Xt.pointShadowMap.value=J.state.pointShadowMap,Xt.pointShadowMatrix.value=J.state.pointShadowMatrix),st.currentProgram=jt,st.uniformsList=null,jt}function pf(D){if(D.uniformsList===null){let $=D.currentProgram.getUniforms();D.uniformsList=Lr.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function mf(D,$){let nt=L.get(D);nt.outputColorSpace=$.outputColorSpace,nt.batching=$.batching,nt.batchingColor=$.batchingColor,nt.instancing=$.instancing,nt.instancingColor=$.instancingColor,nt.instancingMorph=$.instancingMorph,nt.skinning=$.skinning,nt.morphTargets=$.morphTargets,nt.morphNormals=$.morphNormals,nt.morphColors=$.morphColors,nt.morphTargetsCount=$.morphTargetsCount,nt.numClippingPlanes=$.numClippingPlanes,nt.numIntersection=$.numClipIntersection,nt.vertexAlphas=$.vertexAlphas,nt.vertexTangents=$.vertexTangents,nt.toneMapping=$.toneMapping}function Yd(D,$,nt,st,J){$.isScene!==!0&&($=Ct),O.resetTextureUnits();let xt=$.fog,Et=st.isMeshStandardMaterial?$.environment:null,zt=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Is,Dt=(st.isMeshStandardMaterial?ct:rt).get(st.envMap||Et),Kt=st.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,jt=!!nt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Xt=!!nt.morphAttributes.position,ve=!!nt.morphAttributes.normal,De=!!nt.morphAttributes.color,qe=Hi;st.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(qe=b.toneMapping);let Be=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Oe=Be!==void 0?Be.length:0,qt=L.get(st),We=p.state.lights;if(mt===!0&&(q===!0||D!==y)){let Sn=D===y&&st.id===v;ut.setState(st,D,Sn)}let Ee=!1;st.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==We.state.version||qt.outputColorSpace!==zt||J.isBatchedMesh&&qt.batching===!1||!J.isBatchedMesh&&qt.batching===!0||J.isBatchedMesh&&qt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&qt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&qt.instancing===!1||!J.isInstancedMesh&&qt.instancing===!0||J.isSkinnedMesh&&qt.skinning===!1||!J.isSkinnedMesh&&qt.skinning===!0||J.isInstancedMesh&&qt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&qt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&qt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&qt.instancingMorph===!1&&J.morphTexture!==null||qt.envMap!==Dt||st.fog===!0&&qt.fog!==xt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==ut.numPlanes||qt.numIntersection!==ut.numIntersection)||qt.vertexAlphas!==Kt||qt.vertexTangents!==jt||qt.morphTargets!==Xt||qt.morphNormals!==ve||qt.morphColors!==De||qt.toneMapping!==qe||qt.morphTargetsCount!==Oe)&&(Ee=!0):(Ee=!0,qt.__version=st.version);let Un=qt.currentProgram;Ee===!0&&(Un=Vo(st,$,J));let nr=!1,Nn=!1,Xr=!1,Xe=Un.getUniforms(),Jn=qt.uniforms;if(yt.useProgram(Un.program)&&(nr=!0,Nn=!0,Xr=!0),st.id!==v&&(v=st.id,Nn=!0),nr||y!==D){yt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Xe.setValue(N,"projectionMatrix",D.projectionMatrix),Xe.setValue(N,"viewMatrix",D.matrixWorldInverse);let Cn=Xe.map.cameraPosition;Cn!==void 0&&Cn.setValue(N,lt.setFromMatrixPosition(D.matrixWorld)),Ot.logarithmicDepthBuffer&&Xe.setValue(N,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Xe.setValue(N,"isOrthographic",D.isOrthographicCamera===!0),y!==D&&(y=D,Nn=!0,Xr=!0)}if(J.isSkinnedMesh){Xe.setOptional(N,J,"bindMatrix"),Xe.setOptional(N,J,"bindMatrixInverse");let Sn=J.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Xe.setValue(N,"boneTexture",Sn.boneTexture,O))}J.isBatchedMesh&&(Xe.setOptional(N,J,"batchingTexture"),Xe.setValue(N,"batchingTexture",J._matricesTexture,O),Xe.setOptional(N,J,"batchingIdTexture"),Xe.setValue(N,"batchingIdTexture",J._indirectTexture,O),Xe.setOptional(N,J,"batchingColorTexture"),J._colorsTexture!==null&&Xe.setValue(N,"batchingColorTexture",J._colorsTexture,O));let Kn=nt.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&dt.update(J,nt,Un),(Nn||qt.receiveShadow!==J.receiveShadow)&&(qt.receiveShadow=J.receiveShadow,Xe.setValue(N,"receiveShadow",J.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Jn.envMap.value=Dt,Jn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&$.environment!==null&&(Jn.envMapIntensity.value=$.environmentIntensity),Nn&&(Xe.setValue(N,"toneMappingExposure",b.toneMappingExposure),qt.needsLights&&Zd(Jn,Xr),xt&&st.fog===!0&&at.refreshFogUniforms(Jn,xt),at.refreshMaterialUniforms(Jn,st,Z,Q,p.state.transmissionRenderTarget[D.id]),Lr.upload(N,pf(qt),Jn,O)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Lr.upload(N,pf(qt),Jn,O),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Xe.setValue(N,"center",J.center),Xe.setValue(N,"modelViewMatrix",J.modelViewMatrix),Xe.setValue(N,"normalMatrix",J.normalMatrix),Xe.setValue(N,"modelMatrix",J.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let Sn=st.uniformsGroups;for(let Cn=0,mc=Sn.length;Cn<mc;Cn++){let bs=Sn[Cn];ce.update(bs,Un),ce.bind(bs,Un)}}return Un}function Zd(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function $d(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(D,$,nt){let st=L.get(D);st.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),L.get(D.texture).__webglTexture=$,L.get(D.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:nt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,$){let nt=L.get(D);nt.__webglFramebuffer=$,nt.__useDefaultFramebuffer=$===void 0};let Jd=N.createFramebuffer();this.setRenderTarget=function(D,$=0,nt=0){E=D,M=$,_=nt;let st=!0,J=null,xt=!1,Et=!1;if(D){let Dt=L.get(D);if(Dt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(N.FRAMEBUFFER,null),st=!1;else if(Dt.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(Dt.__hasExternalTextures)O.rebindTextures(D,L.get(D.texture).__webglTexture,L.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Xt=D.depthTexture;if(Dt.__boundDepthTexture!==Xt){if(Xt!==null&&L.has(Xt)&&(D.width!==Xt.image.width||D.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}let Kt=D.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Et=!0);let jt=L.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(jt[$])?J=jt[$][nt]:J=jt[$],xt=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?J=L.get(D).__webglMultisampledFramebuffer:Array.isArray(jt)?J=jt[nt]:J=jt,C.copy(D.viewport),U.copy(D.scissor),F=D.scissorTest}else C.copy(B).multiplyScalar(Z).floor(),U.copy(j).multiplyScalar(Z).floor(),F=ot;if(nt!==0&&(J=Jd),yt.bindFramebuffer(N.FRAMEBUFFER,J)&&st&&yt.drawBuffers(D,J),yt.viewport(C),yt.scissor(U),yt.setScissorTest(F),xt){let Dt=L.get(D.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+$,Dt.__webglTexture,nt)}else if(Et){let Dt=$;for(let Kt=0;Kt<D.textures.length;Kt++){let jt=L.get(D.textures[Kt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Kt,jt.__webglTexture,nt,Dt)}}else if(D!==null&&nt!==0){let Dt=L.get(D.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Dt.__webglTexture,nt)}v=-1},this.readRenderTargetPixels=function(D,$,nt,st,J,xt,Et,zt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=L.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Et!==void 0&&(Dt=Dt[Et]),Dt){yt.bindFramebuffer(N.FRAMEBUFFER,Dt);try{let Kt=D.textures[zt],jt=Kt.format,Xt=Kt.type;if(!Ot.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-st&&nt>=0&&nt<=D.height-J&&(D.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+zt),N.readPixels($,nt,st,J,Ht.convert(jt),Ht.convert(Xt),xt))}finally{let Kt=E!==null?L.get(E).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(D,$,nt,st,J,xt,Et,zt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=L.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Et!==void 0&&(Dt=Dt[Et]),Dt)if($>=0&&$<=D.width-st&&nt>=0&&nt<=D.height-J){yt.bindFramebuffer(N.FRAMEBUFFER,Dt);let Kt=D.textures[zt],jt=Kt.format,Xt=Kt.type;if(!Ot.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ve),N.bufferData(N.PIXEL_PACK_BUFFER,xt.byteLength,N.STREAM_READ),D.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+zt),N.readPixels($,nt,st,J,Ht.convert(jt),Ht.convert(Xt),0);let De=E!==null?L.get(E).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,De);let qe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Au(N,qe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ve),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,xt),N.deleteBuffer(ve),N.deleteSync(qe),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,$=null,nt=0){let st=Math.pow(2,-nt),J=Math.floor(D.image.width*st),xt=Math.floor(D.image.height*st),Et=$!==null?$.x:0,zt=$!==null?$.y:0;O.setTexture2D(D,0),N.copyTexSubImage2D(N.TEXTURE_2D,nt,0,0,Et,zt,J,xt),yt.unbindTexture()};let Kd=N.createFramebuffer(),Qd=N.createFramebuffer();this.copyTextureToTexture=function(D,$,nt=null,st=null,J=0,xt=null){xt===null&&(J!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=J,J=0):xt=0);let Et,zt,Dt,Kt,jt,Xt,ve,De,qe,Be=D.isCompressedTexture?D.mipmaps[xt]:D.image;if(nt!==null)Et=nt.max.x-nt.min.x,zt=nt.max.y-nt.min.y,Dt=nt.isBox3?nt.max.z-nt.min.z:1,Kt=nt.min.x,jt=nt.min.y,Xt=nt.isBox3?nt.min.z:0;else{let Kn=Math.pow(2,-J);Et=Math.floor(Be.width*Kn),zt=Math.floor(Be.height*Kn),D.isDataArrayTexture?Dt=Be.depth:D.isData3DTexture?Dt=Math.floor(Be.depth*Kn):Dt=1,Kt=0,jt=0,Xt=0}st!==null?(ve=st.x,De=st.y,qe=st.z):(ve=0,De=0,qe=0);let Oe=Ht.convert($.format),qt=Ht.convert($.type),We;$.isData3DTexture?(O.setTexture3D($,0),We=N.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(O.setTexture2DArray($,0),We=N.TEXTURE_2D_ARRAY):(O.setTexture2D($,0),We=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,$.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,$.unpackAlignment);let Ee=N.getParameter(N.UNPACK_ROW_LENGTH),Un=N.getParameter(N.UNPACK_IMAGE_HEIGHT),nr=N.getParameter(N.UNPACK_SKIP_PIXELS),Nn=N.getParameter(N.UNPACK_SKIP_ROWS),Xr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Be.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Be.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Kt),N.pixelStorei(N.UNPACK_SKIP_ROWS,jt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xt);let Xe=D.isDataArrayTexture||D.isData3DTexture,Jn=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){let Kn=L.get(D),Sn=L.get($),Cn=L.get(Kn.__renderTarget),mc=L.get(Sn.__renderTarget);yt.bindFramebuffer(N.READ_FRAMEBUFFER,Cn.__webglFramebuffer),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,mc.__webglFramebuffer);for(let bs=0;bs<Dt;bs++)Xe&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,L.get(D).__webglTexture,J,Xt+bs),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,L.get($).__webglTexture,xt,qe+bs)),N.blitFramebuffer(Kt,jt,Et,zt,ve,De,Et,zt,N.DEPTH_BUFFER_BIT,N.NEAREST);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(J!==0||D.isRenderTargetTexture||L.has(D)){let Kn=L.get(D),Sn=L.get($);yt.bindFramebuffer(N.READ_FRAMEBUFFER,Kd),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Qd);for(let Cn=0;Cn<Dt;Cn++)Xe?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Kn.__webglTexture,J,Xt+Cn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Kn.__webglTexture,J),Jn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Sn.__webglTexture,xt,qe+Cn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Sn.__webglTexture,xt),J!==0?N.blitFramebuffer(Kt,jt,Et,zt,ve,De,Et,zt,N.COLOR_BUFFER_BIT,N.NEAREST):Jn?N.copyTexSubImage3D(We,xt,ve,De,qe+Cn,Kt,jt,Et,zt):N.copyTexSubImage2D(We,xt,ve,De,Kt,jt,Et,zt);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Jn?D.isDataTexture||D.isData3DTexture?N.texSubImage3D(We,xt,ve,De,qe,Et,zt,Dt,Oe,qt,Be.data):$.isCompressedArrayTexture?N.compressedTexSubImage3D(We,xt,ve,De,qe,Et,zt,Dt,Oe,Be.data):N.texSubImage3D(We,xt,ve,De,qe,Et,zt,Dt,Oe,qt,Be):D.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,xt,ve,De,Et,zt,Oe,qt,Be.data):D.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,xt,ve,De,Be.width,Be.height,Oe,Be.data):N.texSubImage2D(N.TEXTURE_2D,xt,ve,De,Et,zt,Oe,qt,Be);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ee),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Un),N.pixelStorei(N.UNPACK_SKIP_PIXELS,nr),N.pixelStorei(N.UNPACK_SKIP_ROWS,Nn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xr),xt===0&&$.generateMipmaps&&N.generateMipmap(We),yt.unbindTexture()},this.initRenderTarget=function(D){L.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),yt.unbindTexture()},this.resetState=function(){M=0,_=0,E=null,yt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Ur={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cx=new Vi(-1,1,1,-1,0,1),Oh=class extends Je{constructor(){super(),this.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ue([0,2,0,0,2,0],2))}},hx=new Oh,cs=class{constructor(t){this._mesh=new Zt(hx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Gl=class extends kn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Wi.clone(t.uniforms),this.material=new Ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new cs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Co=class extends kn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Wl=class extends kn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Xl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Yt);this._width=n.width,this._height=n.height,e=new ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gl(Ur),this.copyPass.material.blending=fi,this.clock=new vo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Co!==void 0&&(a instanceof Co?n=!0:a instanceof Wl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ql=class extends kn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Vt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var sd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Vt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Nr=class i extends kn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Yt(t.x,t.y):new Yt(256,256),this.clearColor=new Vt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ln(r,a,{type:Ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new ln(r,a,{type:Ln});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new ln(r,a,{type:Ln});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=sd;this.highPassUniforms=Wi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ne({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Yt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wi.clone(Ur.uniforms),this.blendMaterial=new Ne({uniforms:this.copyUniforms,vertexShader:Ur.vertexShader,fragmentShader:Ur.fragmentShader,blending:bi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Vt,this._oldClearAlpha=1,this._basic=new Bi,this._fsQuad=new cs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Yt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ne({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Yt(.5,.5)},direction:{value:new Yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new Ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Nr.BlurDirectionX=new Yt(1,0);Nr.BlurDirectionY=new Yt(0,1);var Ro={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Yl=class extends kn{constructor(){super(),this.uniforms=Wi.clone(Ro.uniforms),this.material=new go({name:Ro.name,uniforms:this.uniforms,vertexShader:Ro.vertexShader,fragmentShader:Ro.fragmentShader}),this._fsQuad=new cs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Me.getTransfer(this._outputColorSpace)===Ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ya?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ja?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Os?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ka&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Io=class extends hi{constructor(){super();let t=new Tn;t.deleteAttribute("uv");let e=new En({side:tn}),n=new En,s=new Fs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Zt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ls(t,n,6),o=new $e;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Zt(t,Fr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Zt(t,Fr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let f=new Zt(t,Fr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let d=new Zt(t,Fr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new Zt(t,Fr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let u=new Zt(t,Fr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Fr(i){return new xo({color:0,emissive:16777215,emissiveIntensity:i})}var hs=1/300,rd=new Map,Zl=new Vt;function Or(i){if(Array.isArray(i))return i;let t=rd.get(i);return t||(Zl.set(i),t=[Zl.r,Zl.g,Zl.b],rd.set(i,t)),t}function Rt(i,t){let e=i.replace("#","");e.length===3&&(e=[...e].map(s=>s+s).join(""));let n=s=>{let r=parseInt(e.slice(s,s+2),16);return r=t<=1?r*t:r+(255-r)*(t-1),Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")};return"#"+n(0)+n(2)+n(4)}var ft=(i,t,e)=>i+(t-i)*e,Te=(i,t=0,e=1)=>i<t?t:i>e?e:i,At=(i,t,e)=>{let n=Te((e-i)/(t-i));return n*n*(3-2*n)},Vn=(i,t,e)=>(i=Or(i),t=Or(t),[ft(i[0],t[0],e),ft(i[1],t[1],e),ft(i[2],t[2],e)]);function pn(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var od=(i,t,e,n,s)=>{let r=s*s,a=r*s;return .5*(2*t+(-i+e)*s+(2*i-5*t+4*e-n)*r+(-i+3*t-3*e+n)*a)};function di(i,t){if(t<=i[0][0])return i[0].slice(1);let e=i.length;if(t>=i[e-1][0])return i[e-1].slice(1);let n=0;for(;t>i[n+1][0];)n++;let s=i[Math.max(0,n-1)],r=i[n],a=i[n+1],o=i[Math.min(e-1,n+2)],c=(t-r[0])/(a[0]-r[0]);return r.slice(1).map((l,f)=>od(s[f+1],r[f+1],a[f+1],o[f+1],c))}var pe=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.si=[],this.sw=[],this.i=[],this.mx=null}grid(t,e,n,s={}){let{col:r="#fff",mat:a=[.8,0,1],w:o=null,wrap:c=!1,hole:l=null,out:f=null,uv:d=[1,1]}=s,h=this.p.length/3,u=[],g=new Float32Array((t+1)*(e+1)*3),m=[];for(let T=0;T<=e;T++)for(let b=0;b<=t;b++)u.push(n(b/t,T/e,b,T));let x=(T,b)=>b*(t+1)+T,p=(T,b,P)=>{let M=u[T],_=u[b],E=u[P],v=_[0]-M[0],y=_[1]-M[1],C=_[2]-M[2],U=E[0]-M[0],F=E[1]-M[1],X=E[2]-M[2],k=y*X-C*F,G=C*U-v*X,Q=v*F-y*U;if(!(k*k+G*G+Q*Q<1e-14)){for(let Z of[T,b,P])g[Z*3]+=k,g[Z*3+1]+=G,g[Z*3+2]+=Q;m.push(T,b,P)}};for(let T=0;T<e;T++)for(let b=0;b<t;b++){if(l&&l((b+.5)/t,(T+.5)/e))continue;let P=x(b,T),M=x(b+1,T),_=x(b,T+1),E=x(b+1,T+1);p(P,M,E),p(P,E,_)}if(c)for(let T=0;T<=e;T++){let b=x(0,T)*3,P=x(t,T)*3;for(let M=0;M<3;M++){let _=g[b+M]+g[P+M];g[b+M]=g[P+M]=_}}for(let T of[0,e]){let b=u[x(0,T)],P=u[x(t>>1,T)];if(Math.hypot(b[0]-P[0],b[1]-P[1],b[2]-P[2])<.02){let M=[0,0,0];for(let _=0;_<=t;_++)for(let E=0;E<3;E++)M[E]+=g[x(_,T)*3+E];for(let _=0;_<=t;_++)for(let E=0;E<3;E++)g[x(_,T)*3+E]=M[E]}}let w=!1;if(f){let T=0;for(let b=0;b<u.length;b++){let P=f(u[b],Math.floor(b/(t+1))/e);T+=g[b*3]*(u[b][0]-P[0])+g[b*3+1]*(u[b][1]-P[1])+g[b*3+2]*(u[b][2]-P[2])}w=T<0}else w=!!s.flip;for(let T=0;T<u.length;T++){let b=g[T*3],P=g[T*3+1],M=g[T*3+2],_=Math.hypot(b,P,M)||1;w&&(_=-_);let E=T%(t+1)/t,v=Math.floor(T/(t+1))/e;this._v(u[T],[b/_,P/_,M/_],typeof r=="function"?r(E,v,u[T]):r,typeof a=="function"?a(E,v,u[T]):a,[E*d[0],v*d[1]],o)}for(let T=0;T<m.length;T+=3)w?this.i.push(h+m[T],h+m[T+2],h+m[T+1]):this.i.push(h+m[T],h+m[T+1],h+m[T+2]);return this}_v(t,e,n,s,r,a){let o=Or(n);if(this.p.push(t[0],t[1],t[2]),this.n.push(e[0],e[1],e[2]),this.c.push(o[0],o[1],o[2]),this.m.push(s[0],s[1],s[2]),this.u.push(r[0],r[1]),a){let c=typeof a=="function"?a(t[0],t[1],t[2]):[[a,1]];c=c.filter(f=>f[1]>.001).sort((f,d)=>d[1]-f[1]).slice(0,4);let l=0;for(let f of c)l+=f[1];for(let f=0;f<4;f++)this.si.push(c[f]?c[f][0]:0),this.sw.push(c[f]?c[f][1]/l:0)}}loft(t,e={}){let n=e.seg||24,s=e.sub||3,r=t.length,a=[],o=(h,u,g)=>{let m=t[Te(h,0,r-1)];return m[u]===void 0?g:m[u]};if(e.sub===1||r<3)a.push(...t.map(h=>({x:0,z:0,e:2,...h})));else for(let h=0;h<r-1;h++)for(let u=0;u<s+(h===r-2?1:0);u++){let g=u/s,m={};for(let[x,p]of[["x",0],["y",0],["z",0],["rx",1],["rz",1],["e",2]])m[x]=od(o(h-1,x,p),o(h,x,p),o(h+1,x,p),o(h+2,x,p),g);m.rx=Math.max(.01,m.rx),m.rz=Math.max(.01,m.rz),a.push(m)}let c=(h,u,g)=>{let m=[],x=Math.min(h.rx,h.rz)*(e.capH||.55)*g;for(let p of[.5,.8,.97])m.push({...h,y:h.y+x*Math.sin(p*1.5708),rx:h.rx*Math.cos(p*1.5708),rz:h.rz*Math.cos(p*1.5708)});return m.push({...h,y:h.y+x,rx:.01,rz:.01}),u?m:m.reverse()},l=a[a.length-1].y>a[0].y?1:-1;e.cap0&&a.unshift(...c(a[0],0,-l)),e.cap1&&a.push(...c(a[a.length-1],1,l));let f=a.length-1,d=e.mod;return this.grid(n,f,(h,u,g,m)=>{let x=a[m],p=(h-.5)*6.28318530718,w=Math.sin(p),T=Math.cos(p),b=2/x.e,P=Math.sign(w)*Math.pow(Math.abs(w),b)*x.rx,M=Math.sign(T)*Math.pow(Math.abs(T),b)*x.rz,_=[x.x+P,x.y,x.z+M];return d?d(_,p,u,x):_},{...e,wrap:!0,out:(h,u)=>{let g=a[Math.round(u*f)];return[g.x,h[1],g.z]}})}tube(t,e,n={}){let s=n.seg||8,r=t.map(g=>new V(...g)),a=new ss(r,!!n.closed,"centripetal"),o=n.n||Math.max(4,t.length*4),c=[],l=[],f=new V(...n.up||[0,0,1]),d=new V,h=new V,u=new V;for(let g=0;g<=o;g++){let m=a.getPoint(g/o);a.getTangent(g/o,u),d.crossVectors(f,u),d.lengthSq()<1e-4&&d.set(1,0,0),d.normalize(),h.crossVectors(u,d).normalize(),c.push(m),l.push([d.clone(),h.clone()])}return this.grid(s,o,(g,m,x,p)=>{let w=g*6.28318530718,T=typeof e=="function"?e(m,w):e;Array.isArray(T)||(T=[T,T]);let[b,P]=l[p],M=c[p],_=Math.cos(w)*T[0],E=Math.sin(w)*T[1];return[M.x+b.x*_+P.x*E,M.y+b.y*_+P.y*E,M.z+b.z*_+P.z*E]},{...n,wrap:!0,out:(g,m)=>{let x=c[Math.round(m*o)];return[x.x,x.y,x.z]}})}ell(t,e,n={}){let s=n.nu||14,r=n.nv||10;return this.grid(s,r,(a,o)=>{let c=(a-.5)*6.28318530718,l=o*Math.PI,f=[Math.sin(l)*Math.sin(c)*e[0],-Math.cos(l)*e[1],Math.sin(l)*Math.cos(c)*e[2]];return n.rot&&(f=zh(f,n.rot)),[t[0]+f[0],t[1]+f[1],t[2]+f[2]]},{...n,wrap:!0,out:()=>t})}add(t,e={}){let{col:n="#fff",mat:s=[.8,0,1],w:r=null,at:a=[0,0,0],rot:o=null,s:c=1,flat:l=!1}=e;l&&t.index&&(t=t.toNonIndexed(),t.computeVertexNormals());let f=t.attributes.position,d=t.attributes.normal,h=t.attributes.uv,u=this.p.length/3,g=Array.isArray(c)?c:[c,c,c];for(let m=0;m<f.count;m++){let x=[f.getX(m)*g[0],f.getY(m)*g[1],f.getZ(m)*g[2]],p=[d.getX(m)/g[0],d.getY(m)/g[1],d.getZ(m)/g[2]],w=Math.hypot(...p)||1;p=p.map(T=>T/w),o&&(x=zh(x,o),p=zh(p,o)),x=[x[0]+a[0],x[1]+a[1],x[2]+a[2]],this._v(x,p,typeof n=="function"?n(0,0,x):n,s,h?[h.getX(m),h.getY(m)]:[0,0],r)}if(t.index)for(let m=0;m<t.index.count;m++)this.i.push(u+t.index.getX(m));else for(let m=0;m<f.count;m++)this.i.push(u+m);return this}box(t,e,n,s,r,a,o={}){return this.add(fx,{...o,at:[t,e,n],s:[s,r,a]})}build(t=1){let e=new Je,n=new Float32Array(this.p);if(t!==1)for(let s=0;s<n.length;s++)n[s]*=t;return e.setAttribute("position",new He(n,3)),e.setAttribute("normal",new Ue(this.n,3)),e.setAttribute("color",new Ue(this.c,3)),e.setAttribute("aM",new Ue(this.m,3)),e.setAttribute("aU",new Ue(this.u,2)),this.si.length&&(e.setAttribute("skinIndex",new is(this.si,4)),e.setAttribute("skinWeight",new Ue(this.sw,4))),e.setIndex(n.length/3>65535?new Ps(this.i,1):new is(this.i,1)),e}},fx=new Tn(1,1,1);function zh(i,t){let[e,n,s]=i,[r,a,o]=t,c,l;return r&&(c=Math.sin(r),l=Math.cos(r),[n,s]=[n*l-s*c,n*c+s*l]),a&&(c=Math.sin(a),l=Math.cos(a),[e,s]=[e*l+s*c,-e*c+s*l]),o&&(c=Math.sin(o),l=Math.cos(o),[e,n]=[e*l-n*c,e*c+n*l]),[e,n,s]}var Pt=Math.PI,wt=445,Ql={"g:pembe":["#ff8fc8","#c78bff"],"g:okyanus":["#7ec8ff","#7be0b4"],"g:gokkusagi":["#ff6b6b","#ffa94d","#ffe066","#7be0b4","#7ec8ff","#c78bff"]},kh=(i,t)=>{t=Te(t)*(i.length-1);let e=Math.min(i.length-2,Math.floor(t));return Vn(i[e],i[e+1],t-e)},yn=[.52,0,0],Nt=[.82,0,1],sn=[.35,0,3],Xi=[.18,0,3],Se=[.22,1,3],ee=[.38,0,1],zr=[.9,0,5],Pe=[.95,0,6],Ke=[.34,0,7],fs=[.3,.35,4],qs=[.7,0,8],Le="#f2b740",wi="#e8ecf4",ad="#23202e";function ux(){let i=new En({vertexColors:!0,side:cn,envMapIntensity:.75});return i.onBeforeCompile=t=>{t.vertexShader=`attribute vec3 aM;attribute vec2 aU;varying vec3 vMt;varying vec2 vUq;varying vec3 vOP;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMt=aM;vUq=aU;vOP=position*300.;`),t.fragmentShader=`varying vec3 vMt;varying vec2 vUq;varying vec3 vOP;
float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float ty=floor(vMt.z+.5),strand=1.;vec3 base0=diffuseColor.rgb;float lod=clamp(1.-length(fwidth(vOP))*.9,0.,1.);
 if(ty==2.){strand=.72+.42*n2(vec2(vUq.x*46.,vUq.y*3.))*1.+.22*n2(vec2(vUq.x*120.,vUq.y*5.));diffuseColor.rgb*=strand;}
 else if(ty==1.){float w=sin(vOP.x*5.2+vOP.z*5.2)*sin(vOP.y*5.2);diffuseColor.rgb*=1.+.045*w*lod+.07*(n2(vOP.xy*.12+vOP.z*.1)-.5);}
 else if(ty==5.){float w=sin((vOP.x+vOP.z+vOP.y)*4.2);diffuseColor.rgb*=1.+.13*w*lod+.22*(n2(vOP.xy*vec2(.16,.05)+vOP.z*.1)-.45);}
 else if(ty==6.){vec2 k=vec2((vOP.x+vOP.z*.9)*.42,vOP.y*.34);float v=abs(fract(k.x)-.5)*2.;float c=abs(sin((k.y+v*.45)*3.14159*1.));diffuseColor.rgb*=mix(1.,.72+.36*c*(1.-.35*v),max(lod,.25));}
 else if(ty==7.){diffuseColor.rgb*=.86+.28*n2(vOP.xy*.35+vOP.z*.3);}
`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vMt.x;if(ty==4.){vec2 g=floor((vOP.xy+vOP.z*vec2(.7,.3))*.62);roughnessFactor=mix(.45,.12,h1(g));}").replace("#include <metalnessmap_fragment>","float metalnessFactor=vMt.y;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 if(ty==4.){vec2 g=floor((vOP.xy+vOP.z*vec2(.7,.3))*.62);normal=normalize(normal+.62*(vec3(h1(g),h1(g+7.1),h1(g+3.7))-.5));}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 vec3 Vw=normalize(vViewPosition);float ndv=clamp(dot(normal,Vw),0.,1.),rim=pow(1.-ndv,3.);
 float lum=.55*clamp(dot(ambientLightColor,vec3(.4)),0.,1.);
 if(ty==0.){diffuseColor.rgb*=mix(vec3(1.),vec3(1.06,.93,.9),rim);totalEmissiveRadiance+=base0*vec3(.34,.13,.09)*(.5+rim)*.62*lum;}
 else if(ty==1.||ty==6.||ty==8.||ty==5.){totalEmissiveRadiance+=(base0*.6+.12)*rim*.55*lum;}
 else if(ty==2.){vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);float h=dot(normal,normalize(Vw*.8+up));float ring=smoothstep(.86,.985,h)*(1.-smoothstep(.985,1.,h)*.4);totalEmissiveRadiance+=(base0*1.5+.05)*ring*strand*strand*.42*lum+base0*rim*.4*lum;}
 else if(ty==4.){vec2 g=floor((vOP.xy+vOP.z*vec2(.7,.3))*.62);float sp=pow(max(0.,dot(normal,Vw)),28.)*step(.8,h1(g+1.3));totalEmissiveRadiance+=(base0+.35)*sp*1.7*lum;}
`)},i.customProgramCacheKey=()=>"gmchar3",i}var ld=null,cd=()=>ld||(ld=ux()),ds={hips:0,spine:1,chest:2,neck:3,head:4,aL:5,fL:6,hL:7,aR:8,fR:9,hR:10,tL:11,sL:12,oL:13,tR:14,sR:15,oR:16},dx=i=>i?[[372,30,3,0],[366,36.5,11,0],[345,42,11.2,0],[306,48,8.6,-1],[280,51,8.2,1],[254,54,6,4]]:[[370,25,3,0],[363,30.5,9,0],[345,35.5,8.4,0],[306,42,6.5,-1],[280,46,6.2,1],[254,49.5,4.8,4]],hd=i=>({hips:[0,262,0],spine:[0,300,0],chest:[0,338,0],neck:[0,386,-1],head:[0,404,1],a:[i?37:31,362,0],f:[i?48:42,306,-1],h:[i?54:49.5,254,4],t:[14,258,0],s:[14.5,146,0],o:[14.5,18,-1]}),Gt=(i,t)=>{let e=[],n=At(286,316,t),s=At(316,346,t),r=At(379,392,t),a=At(394,406,t),o=(1-At(236,268,t))*.55,c=1-n;if(c>0){e.push([0,c*(1-o)]);let f=At(-10,10,i);e.push([ds.tL,c*o*f],[ds.tR,c*o*(1-f)])}e.push([1,n*(1-s)],[2,s*(1-r)],[3,r*(1-a)],[4,a]);let l=At(24,34,Math.abs(i))*At(340,362,t)*(1-At(372,382,t))*.45;if(l>0){for(let f of e)f[1]*=1-l;e.push([i>0?ds.aL:ds.aR,l])}return e},dd=i=>(t,e)=>{let n=i>0?5:8,s=At(350,370,e)*(1-At(28,37,Math.abs(t)))*.8,r=1-At(296,316,e),a=1-At(247,257,e);return[[2,s],[n,(1-s)*(1-r)],[n+1,(1-s)*r*(1-a)],[n+2,a]]},qi=i=>(t,e)=>{let n=i>0?11:14,s=At(244,272,e),r=1-At(134,160,e),a=1-At(12,28,e);return[[0,s],[n,(1-s)*(1-r)],[n+1,(1-s)*r*(1-a)],[n+2,a]]},us=(i=285)=>(t,e,n)=>{let s=At(i,170,e)*.72,r=At(-16,16,t),a=At(150,60,e)*.62;return[[0,1-s],[ds.tL,s*r*(1-a)],[ds.tR,s*(1-r)*(1-a)],[ds.sL,s*r*a],[ds.sR,s*(1-r)*a]]},pd=i=>[[i,1]],Mn=i=>()=>pd(i),px=[[246,24,12,-1],[256,30,18,-1.6],[262,31.6,21,-2],[276,32.5,23,-2.5],[294,28.5,20.5,-1],[312,22.8,17,0],[330,24.5,18.5,0],[346,27.8,20,0],[360,29,17.5,-.5],[370,24,14,-1],[377,14,11.5,-1.5],[383,10.2,10,-1],[392,9.4,9.4,0],[402,9.6,9.6,1]],mx=[[246,24,13,-1],[256,28.6,18.4,-1.3],[262,30,20.6,-1.5],[276,30,21.5,-1.5],[294,28.8,20,0],[312,28.5,19,0],[330,31.5,21,0],[346,35.5,22.5,0],[360,36.5,20,-.5],[370,30,15.5,-1],[377,18.5,13,-1.5],[383,13.4,12.4,-1],[392,12,12,0],[402,12,12,1]],gx=[[288,13,14],[274,15.6,18.6],[260,17,20.4],[244,16.8,19.4],[205,13.8,14.8],[170,10.8,11.4],[146,9.8,10.2],[125,9.4,10],[104,9.3,10.6],[70,7.2,8],[36,5.6,6.2],[16,5.6,7]],xx=[[288,13,14],[274,15.2,18.6],[260,16.2,20],[244,16.4,19],[205,14.4,15.6],[170,12,12.6],[146,11,11.4],[125,10.4,11],[104,10.4,11.8],[70,8.4,9.2],[36,6.6,7.2],[16,6.5,8]],Hn=(i,t,e)=>Array.from({length:e+1},(n,s)=>i+(t-i)*s/e),ti={oval:[46,51.5,.34],yuvarlak:[50,50,.2],kalp:[48,51,.46],uzun:[43.5,55,.32],kare:[47,52,.15]};function Jl(i,t,e){let[n,s,r]=ti[t]||ti.oval,[a,o,c]=i,l=a*n,f=o*s,d=c*46;if(o<0){let h=-o,u=1-r*Math.pow(h,1.5);l*=u,d*=c>0?1-.12*h*h:1-.3*h}if(c<0&&(d*=1.07),t==="kare"&&o<0&&(l*=1+.1*Math.exp(-Math.pow((o+.62)/.25,2))),c>0){let h=(g,m,x,p)=>Math.exp(-(((l-g)/x)**2)-((f-m)/p)**2),u=At(0,.4,c);d+=u*(2.4*(h(25,-15,12,11)+h(-25,-15,12,11))-3*(h(19,0,13,12)+h(-19,0,13,12))+1.6*h(0,-27,11,7)+(e?3.4:2.2)*h(0,-46,12,8)+(e?1.6:0)*(h(20,16,14,5)+h(-20,16,14,5)))}return[l,f,d]}var fd={kucuk:[5.4,5,6.4],nokta:[4,3.6,4.6],kalkik:[6.4,4.8,5.4],sivri:[7.4,4.1,7],genis:[6,7,6]},md=(i,t,e)=>{let[n,s,r]=fd[e]||fd.kucuk,a=e==="kalkik"?-9:-11;return n*Math.exp(-((i/s)**2)-((t-a)/r)**2)+n*.36*Math.exp(-((i/(s*.8))**2)-((t-a-11)/9)**2)},Ti=(i,t,e,n,s)=>{let[r,a]=ti[e]||ti.oval,o=i/r,c=t/a,l;for(let f=0;f<7;f++){let d=Math.min(.995,Math.hypot(o,c)),h=d/(Math.hypot(o,c)||1);o*=h,c*=h,l=Jl([o,c,Math.sqrt(Math.max(0,1-o*o-c*c))],e,n),o+=(i-l[0])/r,c+=(t-l[1])/a}return l[2]+(s?md(i,t,s):0)},ud=new Map;function _x(i,t,e,n){let s=ud.get(i);if(s)return s;let r=document.createElement("canvas");return r.width=t,r.height=e,n(r.getContext("2d"),t,e),s=new ki(r),s.colorSpace=je,s.anisotropy=4,i&&ud.set(i,s),s}var vx=i=>_x("eye"+i,256,256,(t,e)=>{let n=t.createRadialGradient(128,128,20,128,128,128);n.addColorStop(0,"#fff"),n.addColorStop(.75,"#fbfaff"),n.addColorStop(1,"#cfc4dd"),t.fillStyle=n,t.fillRect(0,0,e,e);let s=128,r=130,a=90;n=t.createRadialGradient(s,r+14,8,s,r,a),n.addColorStop(0,Rt(i,1.55)),n.addColorStop(.55,Rt(i,1.12)),n.addColorStop(.86,Rt(i,.7)),n.addColorStop(1,Rt(i,.32)),t.fillStyle=n,t.beginPath(),t.arc(s,r,a,0,7),t.fill(),t.globalAlpha=.35;for(let o=0;o<64;o++){let c=o/64*6.283;t.strokeStyle=o%2?Rt(i,1.7):Rt(i,.45),t.lineWidth=1.6,t.beginPath(),t.moveTo(s+Math.cos(c)*42,r+Math.sin(c)*42),t.lineTo(s+Math.cos(c)*(a-6),r+Math.sin(c)*(a-6)),t.stroke()}t.globalAlpha=1,t.fillStyle="#120c18",t.beginPath(),t.arc(s,r,42,0,7),t.fill(),n=t.createLinearGradient(0,40,0,120),n.addColorStop(0,"rgba(30,15,45,.62)"),n.addColorStop(1,"rgba(30,15,45,0)"),t.fillStyle=n,t.fillRect(0,0,e,120),t.fillStyle="#fff",t.beginPath(),t.ellipse(98,92,20,24,-.5,0,7),t.fill(),t.globalAlpha=.75,t.beginPath(),t.arc(162,168,11,0,7),t.fill()});function yx(i,t){let e=i.face,n=i.mk,s=i.g==="e",r=i.skin,a=t?256:512,o=t?1:2,c=document.createElement("canvas");c.width=c.height=a;let l=c.getContext("2d");l.scale(o*2.45,o*2.45),l.translate(52.2,52.2);let f=e.extra||[],d=Rt(r,.72),h="#e0506a",u=(M,_,E,v,y,C=1)=>{l.save(),l.translate(M,_),l.scale(1,C);let U=l.createRadialGradient(0,0,0,0,0,E),F=Mx(v);U.addColorStop(0,`rgba(${F},${y})`),U.addColorStop(1,`rgba(${F},0)`),l.fillStyle=U,l.beginPath(),l.arc(0,0,E,0,7),l.fill(),l.restore()};for(let M of[-1,1]){if(u(M*19,-1,19,d,.42,.95),n.shadow&&n.shadow!=="yok"&&u(M*19,-9,18,n.shadow,.95,.78),u(M*27,14,12,h,n.blush?.42:.13,.72),n.sim)for(let _=0;_<16;_++){let E=_*2.4,v=2+_*.55;l.fillStyle=_%2?"#fff6d8":"#ffc8ea",l.globalAlpha=.95,l.beginPath(),l.arc(M*27+Math.cos(E)*v,12+Math.sin(E)*v*.7,.55+_%3*.25,0,7),l.fill(),l.globalAlpha=1}if(f.includes("cil")){l.fillStyle=Rt(r,.62);for(let[_,E]of[[20,11],[25,14],[30,10],[24,8],[15,14],[29,15]])l.globalAlpha=.7,l.beginPath(),l.arc(M*_,E,.85,0,7),l.fill();l.globalAlpha=1}f.includes("gamze")&&(l.strokeStyle=Rt(r,.6),l.lineWidth=1.1,l.lineCap="round",l.beginPath(),l.arc(M*17,25,4,M>0?-.8:Pt-.6,M>0?.6:Pt+.8),l.stroke())}u(0,17,8,d,.45,.35),l.fillStyle=Rt(r,.5),l.globalAlpha=.5;for(let M of[-1,1])l.beginPath(),l.ellipse(M*2.4,15.2,1.1,.6,0,0,7),l.fill();l.globalAlpha=1,f.includes("ben")&&(l.fillStyle="#3a2018",l.beginPath(),l.arc(15,24,1.1,0,7),l.fill());let g=i.hair.c.startsWith("g:")?Ql[i.hair.c][0]:i.hair.c,m=Rt(g,.6);if(f.includes("kirli")||f.includes("sakal")){let M=f.includes("sakal")?.6:.3;l.save(),l.beginPath(),l.moveTo(-50,8),l.quadraticCurveTo(-34,16,-24,20),l.quadraticCurveTo(0,10,24,20),l.quadraticCurveTo(34,16,50,8),l.lineTo(50,60),l.lineTo(-50,60),l.closePath(),l.filter=t?"none":"blur(5px)",l.fillStyle=m,l.globalAlpha=M,l.fill(),l.restore()}let x=n.lip&&n.lip!=="yok"?n.lip:null,p=x||gd(r,"#c8506a",s?.3:.48),w=Rt(p,.62),T=e.mouth;l.lineCap="round",l.lineJoin="round",l.translate(0,27);let b=(M,_,E)=>{l.fillStyle=p,l.beginPath(),l.moveTo(-M,-1),l.quadraticCurveTo(-M*.45,-_*1.05,0,-_*.62),l.quadraticCurveTo(M*.45,-_*1.05,M,-1),l.quadraticCurveTo(M*.5,_*1.7+E,0,_*1.7+E),l.quadraticCurveTo(-M*.5,_*1.7+E,-M,-1),l.fill();let v=l.createLinearGradient(0,0,0,_*1.7+E);v.addColorStop(0,"rgba(255,255,255,0)"),v.addColorStop(.62,"rgba(255,255,255,.34)"),v.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=v,l.beginPath(),l.ellipse(0,_*.95+E,M*.5,_*.34,0,0,7),l.fill()};if(T==="gulumse")b(10.5,3,.4),l.strokeStyle=w,l.lineWidth=1.25,l.beginPath(),l.moveTo(-11.6,-2),l.quadraticCurveTo(0,4.6,11.6,-2),l.stroke();else if(T==="kucuk")b(6.2,2.8,0),l.strokeStyle=w,l.lineWidth=1.15,l.beginPath(),l.moveTo(-6.6,-.8),l.quadraticCurveTo(0,1.8,6.6,-.8),l.stroke();else if(T==="opucuk")b(5.2,4,1),l.fillStyle=w,l.beginPath(),l.ellipse(0,1,1.9,1.4,0,0,7),l.fill();else{let M=T==="sirit"?12.5:T==="dil"?9.5:11.5,_=T==="sirit"?6:9.5;l.fillStyle=p,l.beginPath(),l.moveTo(-M-1.6,-3.6),l.quadraticCurveTo(0,-5.6,M+1.6,-3.6),l.quadraticCurveTo(M*.8,_+2,0,_+2.2),l.quadraticCurveTo(-M*.8,_+2,-M-1.6,-3.6),l.fill(),l.save(),l.beginPath(),l.moveTo(-M,-2.4),l.quadraticCurveTo(0,-3,M,-2.4),l.quadraticCurveTo(M*.72,_,0,_),l.quadraticCurveTo(-M*.72,_,-M,-2.4),l.closePath(),l.fillStyle="#5a1428",l.fill(),l.clip(),l.fillStyle="#fff",T==="sirit"?l.fillRect(-M,-4,M*2,20):l.fillRect(-M,-4,M*2,5.6),T==="sirit"?(l.strokeStyle="rgba(120,90,120,.35)",l.lineWidth=.5,l.beginPath(),l.moveTo(-M,1.6),l.quadraticCurveTo(0,3,M,1.6),l.stroke()):(l.fillStyle="#ff7a8c",l.beginPath(),l.ellipse(0,_+1,M*.62,_*.6,0,0,7),l.fill()),l.restore(),T==="dil"&&(l.fillStyle="#ff7a8c",l.beginPath(),l.moveTo(-5,3),l.lineTo(-5,9),l.arc(0,9,5,Pt,0,!0),l.lineTo(5,3),l.closePath(),l.fill(),l.strokeStyle="#d84a64",l.lineWidth=.8,l.beginPath(),l.moveTo(0,4),l.lineTo(0,10),l.stroke())}let P=new ki(c);return P.colorSpace=je,P.anisotropy=8,P}var Mx=i=>(i=i.replace("#",""),[0,2,4].map(t=>parseInt(i.slice(t,t+2),16)).join(",")),gd=(i,t,e)=>"#"+[1,3,5].map(n=>Math.round(ft(parseInt(i.slice(n,n+2),16),parseInt(t.slice(n,n+2),16),e)).toString(16).padStart(2,"0")).join("");function bx(i,t=0){let e=new pe,n=i.g==="e",s=n?mx:px,r=dx(n),a=n?xx:gx,o=i.skin,c=t?.6:1,l=Y=>Math.max(6,Math.round(Y*c)),f=i.dress!=="yok"?i.dress:null,d=f?null:i.top,h=f?null:i.bottom,u=l(28),g=i.face.shape,m=(Y,H=0,B=0)=>{let[j,ot,pt]=di(s,Y);if(B&&Y<264){let mt=At(264,196,Y);j=ft(n?30.4:32,29.4,mt),ot=ft(21.4,17.4,mt),pt=-1.6}return{y:Y,rx:j+H,rz:ot+H,z:pt,e:2.15}},x=(Y=1)=>n?null:(H,B)=>{let j=Math.cos(B);if(j>0&&H[1]>326&&H[1]<368){let ot=5.6*Y*j*(Math.exp(-(((H[0]-11)/9)**2)-((H[1]-346)/11)**2)+Math.exp(-(((H[0]+11)/9)**2)-((H[1]-346)/11)**2));H[2]+=ot}return H},p=(Y,H,B,j={})=>{let ot=Math.max(5,Math.round(Math.abs(H-Y)/6)),pt=typeof B=="function"?B:()=>B,mt=x(j.bk===void 0?1:j.bk);e.loft(Hn(Y,H,ot).map(q=>m(q,pt(q),j.lo)),{seg:u,sub:1,w:Gt,mat:Nt,...j,mod:(q,it,lt,et)=>{if(mt&&(q=mt(q,it)),j.wr&&!t){let Ct=j.wr*Math.sin(it*5+q[1]*.16)*Math.sin(q[1]*.21+it*2);q[0]+=Math.sin(it)*Ct,q[2]+=Math.cos(it)*Ct}return j.mod?j.mod(q,it,lt,et):q}})},w=(Y,H,B,j={})=>{let ot=typeof B=="function"?B:()=>B,pt=j.y0||372,mt=[],q=Math.max(4,Math.round((pt-H)/8));for(let it of Hn(pt,H,q)){let[lt,et,Ct]=di([...r].reverse(),it),Jt=et+ot(it);mt.push({y:it,x:Y*lt,rx:Math.max(.5,Jt),rz:Math.max(.5,Jt*1.02),z:Ct})}e.loft(mt,{seg:l(16),sub:1,w:dd(Y),...j})},T=(Y,H,B,j,ot={})=>{let pt=typeof j=="function"?j:()=>j,mt=Math.max(4,Math.round((H-B)/11));e.loft(Hn(H,B,mt).map(q=>{let[it,lt]=di([...a].reverse(),q),et=pt(q);return{y:q,x:Y*(ot.lx?ot.lx(q):14.2),z:q<120&&q>70?-1.2:-.5,rx:it+et,rz:lt+et}}),{seg:l(18),sub:1,w:qi(Y),...ot,mod:ot.wr&&!t?(q,it)=>{let lt=ot.wr*(.4+At(60,20,q[1])+At(20,0,Math.abs(q[1]-146))*.7+At(215,262,q[1])*.6)*Math.sin(q[1]*.42+it*2+Math.sin(it*3));return q[0]+=Math.sin(it)*lt,q[2]+=Math.cos(it)*lt,q}:null})},b=Y=>{Y(1),Y(-1)},P=(Y,H,B,j,ot={})=>{let pt=ot.folds||0,mt=ot.amp||0,q=m(Y,B,ot.lo),it=j*(ot.zr||.92);e.grid(l(pt?Math.max(44,pt*4):36),ot.nv||l(12),(lt,et)=>{let Ct=ot.slit?.012+.5*At(.3,1,et)*ot.slit:0,Jt=ot.slit?.42+Ct+lt*(2*Pt-2*Ct):(lt-.5)*2*Pt,Fe=ft(Y,H,et),N=ot.curve?ot.curve(et):Math.pow(et,.75),ue=ft(q.rx,j,N),Wt=ft(q.rz,it,N);if(Fe>236&&!ot.lo){let se=m(Math.max(Fe,262),B+.6),L=At(236,258,Fe);ue=Math.max(ue,se.rx*L),Wt=Math.max(Wt,se.rz*L)}let Ot=1+mt*Math.pow(et,.8)*Math.cos(pt*Jt+(ot.ph||0))+(ot.wob||0)*et*Math.sin(3*Jt+1),yt=Fe;return ot.hem&&(yt+=ot.hem*et*Math.cos(pt*Jt)),ot.slope&&(yt+=et*ot.slope(Jt)),[Math.sin(Jt)*ue*Ot,yt,q.z+Math.cos(Jt)*Wt*Ot]},{wrap:!ot.slit,out:lt=>[0,lt[1]+4,0],w:us(Y),mat:Nt,...ot})},M=(Y,H,B,j=Ke,ot=2.6)=>{p(Y-H/2,Y+H/2,ot,{col:B,mat:j,bk:0})},_=(Y,H,B,j,ot,pt=sn,mt)=>e.ell([Y,H,B],[j,j,j*.55],{nu:8,nv:6,col:ot,mat:pt,w:mt||Gt}),E=(Y,H,B)=>{let j=m(H,B),ot=Te(Y/j.rx,-1,1),pt=j.z+j.rz*Math.sqrt(1-ot*ot);return!n&&H>326&&H<368&&(pt+=5.6*(Math.exp(-(((Y-11)/9)**2)-((H-346)/11)**2)+Math.exp(-(((Y+11)/9)**2)-((H-346)/11)**2))),pt},v=(Y,H,B,j,ot,pt={})=>{let mt=m(Y,H),q=[];for(let it=0;it<20;it++){let lt=it/20*2*Pt;q.push([Math.sin(lt)*mt.rx,Y+(pt.dy?pt.dy(lt):0),mt.z+Math.cos(lt)*mt.rz])}e.tube(q,B,{closed:!0,n:l(40),seg:8,col:j,mat:ot,w:pt.w||Gt})},y=["etek","maxi","tul","tutu"].includes(h),C=f||y?400:{tisort:268,m_tisort:262,kazak:266,m_kazak:262,gomlek:n?262:270,m_gomlek:262,ceket:284,bluz:274,kapusonlu:260,m_kapson:260,askili:280,m_polo:264,m_forma:262,m_kolej:264,m_deri:276}[d]||400,U={etek:192,maxi:26,tul:215,tutu:262,sort:206,m_sort:172,prenses:30,yazlik:176,denizkizi:18,gece:22,parti:204,kaban:150,bale:262,abiye:14,gelinlik:12,simli:196,gokkusagi:30}[f||h]||30,F=Y=>-3.4*At(U+6,U+22,Y)*(f==="abiye"?At(200,240,Y):1),X=["pantolon","kot","m_esofman","m_kargo","m_kot"].includes(h)||["tulum","salopet","m_takim","m_esofmant","m_smokin"].includes(f),k=["kazak","ceket","kapusonlu","m_kapson","m_kazak","m_kolej","m_deri","gomlek","m_gomlek"].includes(d)||["kaban","m_takim","m_esofmant","m_smokin"].includes(f);p(246,402,Y=>-1.6*(1-At(288,300,Y)),{col:o,mat:yn}),e.ell([0,250,-1],[12,11,15],{col:o,mat:yn,w:Gt}),b(Y=>{w(Y,248,0,{col:o,mat:yn,cap0:!0,cap1:!0});let H=n?1.16:1,B=Y*(n?54:49.5),j=Mn(Y>0?7:10);if(e.ell([B+Y*.6,242.5,5.4],[4.3*H,12*H,6.8*H],{col:o,mat:yn,w:j,nu:l(14),nv:l(10)}),t)e.ell([B-Y*.6,231,7],[3*H,9*H,6*H],{col:o,mat:yn,w:j,nu:8,nv:6});else{for(let ot=0;ot<4;ot++){let pt=10.4-ot*3.3,mt=[13,15,14.4,11][ot]*H;e.tube([[B+Y*.6,238,pt],[B+Y*.2,232,pt+.4],[B-Y*1.6,238-mt,pt+.9]],q=>2.05*H*(1-.28*q)*(q>.93?.55:1),{seg:7,n:6,col:o,mat:yn,w:j}),e.ell([B-Y*1.7,238-mt,pt+.9],[1.25*H,1.5*H,1.25*H],{nu:7,nv:5,col:n?o:Vn(o,"#ff6f9f",.5),mat:sn,w:j})}e.tube([[B-Y*.4,247,9.5],[B-Y*1.6,241,14],[B-Y*2.4,234.5,15]],ot=>2.4*H*(1-.25*ot),{seg:7,n:6,col:o,mat:yn,w:j}),e.ell([B-Y*2.4,234.3,15],[1.8*H,2*H,1.8*H],{nu:7,nv:5,col:o,mat:yn,w:j})}T(Y,286,X?30:12,ot=>X?-2.4*At(24,40,ot):F(ot),{col:o,mat:yn})});let G=(Y,H={})=>{let{off:B=0,len:j=1,col:ot=o,mat:pt=yn,y:mt=0,h:q=1,toe:it=1,lift:lt=0,zb:et=-9.5}=H,Ct=Mn(Y>0?13:16),Jt=[[et,.1,.1],[et+.8,5,8],[-5,6.4,13.5],[0,6.7,15],[6,7,12],[13,7.8,8.4],[20,7.8*it,6.6],[25.5,6.4*it,5.2],[28.6,3.6*it,3.4],[29.6,.1,.1]];e.grid(l(16),Jt.length-1,(Fe,N,ue,Wt)=>{let Ot=Fe*2*Pt,[yt,se,L]=Jt[Wt],O=se?se+B*(se>.5?1:0):0,rt=(L+B*.8*(L>.5?1:0))*q,ct=rt/2,R=lt*At(12,-6,yt);return[Y*14.5+Y*(yt>6?.8:0)+Math.cos(Ot)*O,mt+R+Math.max(0,ct+Math.sin(Ot)*rt*.5*(Math.sin(Ot)<0,1)),(yt-1)*j+(yt>0?B*.6:-B*.4)]},{wrap:!0,out:Fe=>[Y*14.5,mt+5,Fe[2]],col:ot,mat:pt,w:Ct})},Q={bust:x,skB:y,HEM:C,longLeg:X,G:e,N:l,s:i,M:n,sk:o,shell:p,arm:w,leg:T,both:b,skirt:P,belt:M,btn:_,fz:E,ringN:v,prof:m,footG:G,LOD:t,seg:u,AP:r,LG:a,TB:s};(!i.shoes||i.shoes==="yok"||["sandalet","topuklu","babet","kristal"].includes(i.shoes))&&b(Y=>{let H={topuklu:16,kristal:16,sandalet:2.5}[i.shoes]||0;if(G(Y,{lift:H*.9,y:H?1:0}),!i.shoes||i.shoes==="yok")for(let B=0;B<5;B++)e.ell([Y*(14.5+(-5+B*2.6)),2.6,28-Math.abs(B-1)*1.3-(B>2?1.4:0)],[1.6,1.7,2.2],{nu:7,nv:5,col:o,mat:yn,w:Mn(Y>0?13:16)})}),Sx(Q),wx(Q,f,d,h),Ax(Q),Cx(Q);let Z=e.p.length;if(Rx(Q),(i.acc||[]).some(Y=>["sapka","kep","m_kep","bere","m_fotr"].includes(Y))){let Y=(ti[g]||ti.oval)[0];for(let H=Z;H<e.p.length;H+=3){let B=e.p[H],j=e.p[H+1]-wt,ot=e.p[H+2]-2;if(j>6){let pt=Math.hypot(B/Y,j/51,ot/47),mt=ft(1.3,1.05,At(6,26,j));if(pt>mt){let q=mt/pt;e.p[H]=B*q,e.p[H+1]=wt+j*q,e.p[H+2]=2+ot*q}}}}for(let Y of i.acc||[])Ix(Q,Y);return e}function Sx({s:i,leg:t,both:e}){let n=i.socks;if(!n||n==="yok")return;let s=i.col.socks||"#ffffff",r={kisa:48,dizalti:128,dizustu:186,cizgili:118,kalpli:118,tayt:262}[n];r&&e(a=>t(a,r,8,1,{col:n==="cizgili"?(o,c)=>Math.floor(c*11)%2?Rt(s,s==="#ffffff"?.62:1.5):s:n==="kalpli"?(o,c)=>(Math.floor(o*8)+Math.floor(c*10))%3?s:"#ff5fa2":s,mat:n==="tayt"?ee:Pe}))}function wx(i,t,e,n){let{G:s,N:r,s:a,M:o,shell:c,arm:l,leg:f,both:d,skirt:h,belt:u,btn:g,fz:m,ringN:x,prof:p,LOD:w,AP:T,skB:b,HEM:P}=i,M=L=>b?Math.max(L,300):L,_=L=>1-At(P-15,P-5,L),E=a.col,v=L=>L.toLowerCase()==="#ffffff",y=(L,O=.72)=>Rt(L,v(L)?.86:O),C=L=>v(L)?"#ff9ccf":"#ffffff",U=(L,O)=>(rt,ct,R,A)=>0,F=(L,O,rt,ct=Nt,R={})=>x(L,R.off===void 0?2:R.off,O,rt,ct,{dy:R.v?A=>-R.v*Math.pow(Math.max(0,Math.cos(A)),3):null}),X=(L,O=0)=>(rt,ct)=>{let R=Math.max(0,Math.cos(ct)),A=L-O*Math.pow(R,2.2);return rt[1]>A&&(rt[1]=A),rt},k=(L,O,rt,ct,R,A={})=>c(M(L),O,rt,{col:ct,mat:R,wr:A.wr===void 0?.55:A.wr,mod:A.v?X(O,A.v):A.mod}),G=(L,O,rt,ct,R={})=>d(A=>{l(A,L,O,{col:rt,mat:ct,cap0:!0,mod:w||R.nw?null:(z,K)=>{let at=.6*Math.sin(z[1]*.33+K*2)*At(372,340,z[1]);return z[0]+=Math.sin(K)*at,z[2]+=Math.cos(K)*at,z}}),R.cuff&&l(A,L-(R.cl||5),z=>(typeof O=="function"?O(L):O)*.55+.6,{col:R.cuff,mat:R.cm||ct,y0:L+2}),R.hemr&&l(A,L-1,(typeof O=="function"?O(L):O)+.5,{col:R.hemr,mat:ct,y0:L+2.6})}),Q=(L,O=7,rt=1,ct=Nt)=>{for(let R of[-1,1])s.grid(8,3,(A,z)=>{let K=R*(.12+A*2.9),at=p(382,2+z*3.6*rt);return[Math.sin(K)*at.rx*(1+.05*z),384+(1-Math.cos(z*1.6))*0+O*.55*Math.sin(z*2.2)-z*O*.75-(A<.2?(1-A*5)*z*5:0),at.z+Math.cos(K)*at.rz]},{col:L,mat:ct,w:Gt,out:()=>[0,380,0]})},Z=(L,O,rt=322,ct=4.6)=>{for(let R of[-1,1]){let A=[[R*5,384],[R*15,372],[R*18,356],[R*10,338],[R*1.5,rt]],z=[[R*4,384],[R*6,368],[R*5,352],[R*3,338],[R*1,rt]];s.grid(4,14,(K,at)=>{let tt=Math.min(3.999,at*4),Mt=Math.floor(tt),ut=tt-Mt,Lt=[ft(A[Mt][0],A[Mt+1][0],ut),ft(A[Mt][1],A[Mt+1][1],ut)],It=[ft(z[Mt][0],z[Mt+1][0],ut),ft(z[Mt][1],z[Mt+1][1],ut)],dt=ft(It[0],Lt[0],K),bt=ft(It[1],Lt[1],K);return[dt,bt,m(dt,Math.min(bt,376),ct+K*.6)+(bt>376?-(bt-376)*.7:0)]},{col:L,mat:O,w:Gt,out:()=>[0,350,-20]})}},Y=(L,O,rt,ct,R,A=.2)=>{let z=i.bust(1);s.grid(r(34),Math.round((O-L)/6),(K,at)=>{let tt=ft(M(L),O,at),Mt=Pt*A*(.28+1.05*at),ut=Mt+K*(2*Pt-2*Mt),Lt=p(tt,rt),It=[Math.sin(ut)*Lt.rx,tt,Lt.z+Math.cos(ut)*Lt.rz];z&&(It=z(It,ut));let dt=.5*Math.sin(ut*5+tt*.16);return It[0]+=Math.sin(ut)*dt,It[2]+=Math.cos(ut)*dt,It},{col:ct,mat:R,w:Gt,out:K=>[0,K[1],0]})},H=(L,O,rt,ct,R,A=5)=>{s.grid(2,16,(z,K)=>{let at=(z-.5)*5,tt=ft(L,O,K);return[at,tt,m(at,tt,rt)+.35]},{col:ct,mat:Nt,w:Gt,out:()=>[0,330,-20]});for(let z=0;z<A;z++){let K=ft(L+6,O-5,z/(A-1));g(0,K,m(0,K,rt)+.7,1.35,R,Xi)}},B=(L,O,rt,ct,R,A,z=Nt)=>s.grid(5,4,(K,at)=>{let tt=L+(K-.5)*rt,Mt=O-at*ct+(at>.8?Math.abs(K-.5)*-2+1:0);return[tt,Mt,m(tt,Mt,R)+.7]},{col:A,mat:z,w:Gt,out:()=>[0,O,-20]}),j=(L,O,rt)=>{let ct=pn(7);for(let R=0;R<(w?L/3:L);R++)O(ct,R,rt)},ot=(L,O,rt,ct,R=ee)=>{for(let A of[-1,1])s.ell([L[0]+A*O*.75,L[1]+O*.05,L[2]],[O*.8,O*.5,O*.32],{nu:10,nv:8,col:rt,mat:R,w:ct,rot:[0,0,A*.25]}),s.tube([[L[0],L[1],L[2]],[L[0]+A*O*.5,L[1]-O*.7,L[2]+O*.1],[L[0]+A*O*.62,L[1]-O*1.5,L[2]]],z=>[O*.2*(1+z*.6),O*.07],{seg:6,n:6,col:rt,mat:R,w:ct});s.ell(L,[O*.24,O*.26,O*.3],{nu:8,nv:6,col:pt(rt,.86),mat:R,w:ct})},pt=(L,O)=>typeof L=="string"?Rt(L,O):L,mt=(L,O,rt={})=>{let{y1:ct=16,off:R=2.2,fl:A=0,cuff:z=null,wb:K=null,wr:at=.7}=rt;c(246,rt.rise||296,tt=>.3+(R-.3)*_(tt),{col:L,mat:O,bk:0}),s.ell([0,250,-1],[11,10+R*.6,15+R],{col:L,mat:O,w:Gt}),d(tt=>{f(tt,287,ct,Mt=>(.3+(R-.3)*_(Mt))*(1+.2*At(262,200,Mt))+A*At(170,20,Mt)+2.4*At(60,34,Mt),{col:L,mat:O,wr:at}),z&&f(tt,ct+4,ct-3,R+A+3.4,{col:z,mat:rt.cm||O})}),K&&P>300&&u((rt.rise||296)-3,6,K,rt.wm||O,R+.6)},q=t||["crop","askili","bluz"].includes(e),it=L=>{w||(d(O=>{s.tube(Hn(258,22,12).map(rt=>{let[ct]=di([...i.LG].reverse(),rt);return[O*(14.2+ct+2.7),rt,-.5]}),.45,{seg:5,n:24,col:L,mat:Nt,w:qi(O)}),q&&s.tube([[O*12,292,m(12,292,2.6)],[O*18,284,m(18,284,2.6)],[O*26,280,m(26,280,2.6)]],.45,{seg:5,n:10,col:L,mat:Nt,w:Gt})}),q&&(s.tube([[0,292,m(0,292,2.6)],[0,274,m(0,274,2.6)]],.45,{seg:5,n:6,col:L,mat:Nt,w:Gt}),g(0,293,m(0,293,3),1.6,Le,Se)))},lt=E.bottom;switch(n){case"etek":h(302,192,2.6,46,{folds:12,amp:.05,col:lt,mat:Nt}),u(300,7,y(lt),ee,3);break;case"pantolon":mt(lt,Nt,{off:2.6,fl:3,wb:y(lt)}),w||d(L=>s.tube(Hn(250,22,10).map(O=>[L*14.2,O,di([...i.LG].reverse(),O)[1]+3.4+At(170,20,O)*3]),.4,{seg:5,n:20,col:Rt(lt,v(lt)?.9:.86),w:qi(L)})),q&&g(0,292,m(0,292,3.2),1.5,Le,Se);break;case"sort":mt(lt,Nt,{off:3,y1:206,fl:4,wb:y(lt)});break;case"maxi":h(304,26,2.6,50,{folds:16,amp:.05,col:(L,O)=>Kl(lt,1-.12*O),nv:r(18),curve:L=>Math.pow(L,.9)}),u(302,6,y(lt),ee,3);break;case"kot":mt(lt,zr,{off:1.7,fl:.6,wb:y(lt,.82),cuff:Rt(lt,v(lt)?.93:1.35),wr:.6}),it("#f0b45a");break;case"tul":for(let L=0;L<3;L++)h(302-L*1.5,206+L*18,2.5+L*.6,48+L*4-0,{folds:20+L*3,amp:.09,ph:L,hem:3,col:L%2?Rt(lt,v(lt)?.94:1.25):Rt(lt,v(lt)?1:1.45),mat:qs});u(301,6,lt,ee,3.4);break;case"tutu":for(let L=0;L<4;L++)h(298-L*2.4,276-L*8,2+L*.4,62-L*5,{folds:24+L*4,amp:.07,ph:L*1.3,hem:5,col:Rt(lt,v(lt)?1-.03*L:1.5-.13*L),mat:qs,nv:r(8),zr:1,curve:O=>Math.pow(O,.62)});u(300,7,lt,ee,3);break;case"m_esofman":mt(lt,Nt,{off:3.2,fl:1.6,wb:y(lt),cuff:y(lt),y1:22}),d(L=>{for(let O of[0,2.6])s.tube(Hn(258,26,12).map(rt=>{let[ct]=di([...i.LG].reverse(),rt);return[L*(14.2+ct+3.8),rt,-1.8+O]}),[.5,1],{seg:5,n:22,col:C(lt),w:qi(L)});P>300&&s.tube([[L*2,294,m(2,294,4)],[L*3,284,m(3,284,4)+1.4],[L*3.6,276,m(3,276,4)+1]],.6,{seg:5,n:8,col:"#ffffff",w:Gt})});break;case"m_kargo":mt(lt,Nt,{off:3.8,fl:2.4,wb:y(lt),cuff:y(lt,.86),wr:1}),d(L=>{s.box(L*28.6,176,0,5,28,20,{col:Rt(lt,v(lt)?.95:.92),mat:Nt,w:qi(L)}),s.box(L*29.4,188,0,5,7,21.5,{col:y(lt,.84),mat:Nt,w:qi(L)}),g(L*32.2,186,0,1.4,Le,Se,qi(L))});break;case"m_kot":mt(lt,zr,{off:2.4,fl:1.2,wb:y(lt,.82),wr:.8}),it("#f0b45a");break;case"m_sort":mt(lt,Nt,{off:3.6,y1:172,fl:2.4,wb:y(lt)}),P>300&&d(L=>s.tube([[L*2,294,m(2,294,4)],[L*3,282,m(3,282,4)+1.4]],.6,{seg:5,n:6,col:"#ffffff",w:Gt}));break}let et=E.top,Ct=(L,O={})=>{let{y0:rt=268,off:ct=2.6,sl:R=332,so:A=3.4,mat:z=Nt,v:K=6,yN:at=381}=O;k(rt,at,tt=>ct+(tt<300&&!b?2.8*At(302,280,tt):0),L,z,{v:K}),R&&G(R,A,L,z,{hemr:O.nh?null:Rt(L,v(L)?.95:.9)}),F(at-.6,1.1,O.rib||Rt(L,v(L)?.92:.84),Pe,{v:K*.98,off:ct})},Jt=(L,O=Nt)=>{s.tube([[-17,379,8],[-24,376,-4],[-18,374,-20],[0,373,-26],[18,374,-20],[24,376,-4],[17,379,8]],rt=>[7.5*Math.sin(Pt*(.12+.76*rt)),5.5*Math.sin(Pt*(.12+.76*rt))],{n:r(28),seg:10,col:L,mat:O,w:()=>pd(2),up:[0,1,0]}),s.ell([0,366,-23],[17,14,8],{col:Rt(L,.95),mat:O,w:Mn(2)});for(let rt of[-1,1])s.tube([[rt*7,373,m(7,372,3)],[rt*8,360,m(8,360,5)],[rt*7.4,346,m(7,346,5)+1]],.75,{seg:6,n:10,col:"#ffffff",mat:Nt,w:Gt}),s.ell([rt*7.4,344.5,m(7,346,5)+1],[1,2.2,1],{nu:7,nv:5,col:wi,mat:Se,w:Gt})},Fe=(L,O)=>s.grid(12,5,(rt,ct)=>{let R=ft(12,19,ct),A=(rt-.5)*2*R,z=ft(312,288,ct);return[A,z,m(A,z,O)+1]},{col:L,mat:Nt,w:Gt,out:()=>[0,300,-20]});switch(e){case"tisort":Ct(et),w||Tx(s,0,346,m(0,346,3)+3.6,7,C(et),Gt);break;case"m_tisort":Ct(et,{off:3,y0:262,sl:324,so:4}),B(14,356,12,12,3.2,Rt(et,v(et)?.95:.92));break;case"crop":Ct(et,{y0:322,off:2.2,sl:338,so:2.6,rib:y(et,.86)}),c(319,324,2.8,{col:y(et,.88),mat:Pe,bk:.6});break;case"kazak":k(270,383,L=>4.8+1.4*At(300,280,L),et,Pe,{v:3}),G(256,L=>4.8+1.6*At(300,262,L),et,Pe,{cuff:y(et,.9),cm:Pe}),b||c(264,274,5,{col:y(et,.9),mat:Pe,bk:0}),F(384,3.2,y(et,.93),Pe,{off:1.6});break;case"m_kazak":k(266,383,4.4,et,Pe,{v:1}),G(256,L=>4+.8*At(300,262,L),et,Pe,{cuff:y(et,.92),cm:Pe}),b||c(260,269,4.2,{col:y(et,.92),mat:Pe}),s.loft([{y:379,rx:17,rz:15.5,z:-1},{y:386,rx:14.6,rz:14.6},{y:392,rx:15.6,rz:15.6},{y:387,rx:17.4,rz:17.4}],{seg:r(24),sub:3,col:Rt(et,v(et)?.97:1.06),mat:Pe,w:Gt});break;case"gomlek":case"m_gomlek":k(o?262:270,381,L=>2.6+(b?0:2.4)*At(302,280,L),et,Nt,{v:4}),G(256,3.2,et,Nt,{cuff:y(et,.93),cl:4}),Q(Rt(et,v(et)?.98:1.12)),H(b?306:300,376,2.8,Rt(et,v(et)?.96:.93),v(et)?"#8b5cff":"#ffffff",6),o?B(14,354,12,12,2.8,Rt(et,v(et)?.95:.92)):F(379,.4,et);break;case"ceket":k(284,381,1.6,"#ffffff",Nt,{v:7}),Y(272,379,4.6,et,Nt,.26),G(256,4.6,et,Nt,{cuff:y(et,.84),cl:3}),Z(y(et,.84),ee,318,5.2);for(let L of b?[318,306]:[306,292])g(12,L,m(12,L,5.6),1.8,Le,Se);B(-19,300,13,3.4,5,y(et,.8)),B(19,300,13,3.4,5,y(et,.8));break;case"bluz":k(284,378,2.6,et,ee,{v:9}),G(336,L=>5+5*Math.sin(Pt*At(372,336,L)),et,ee,{cuff:y(et,.9)});for(let L=0;L<3;L++){let O=374-L*9,rt=p(O,3);s.grid(r(60),3,(ct,R)=>{let A=(ct-.5)*3.1,z=1+.05*R*Math.cos(A*22+L),K=Math.sin(A)*(rt.rx+R*4)*z,at=O-R*9-3*Math.max(0,Math.cos(A))**3+R*1.4*Math.cos(A*22+L);return[K*.92,at,rt.z+Math.cos(A)*(rt.rz+R*4.4+(o?0:3))*z]},{col:Rt(et,v(et)?1-.025*L:1.28-.1*L),mat:qs,w:Gt,out:()=>[0,O,0]})}b||h(300,270,2.8,39,{folds:18,amp:.06,col:et,mat:ee,nv:4});break;case"kapusonlu":case"m_kapson":k(264,382,5,et,Nt,{v:2,wr:.9}),G(256,5,et,Nt,{cuff:y(et,.84),cm:Pe,cl:6}),b||c(258,268,4.6,{col:y(et,.84),mat:Pe,bk:0}),Jt(et),b||Fe(Rt(et,v(et)?.96:.93),5.4);break;case"askili":k(280,361,L=>2.2+(b?0:2.4)*At(302,284,L),et,Nt,{mod:(L,O)=>{let rt=Math.cos(O);return L[1]>350&&(L[1]=Math.min(L[1],354+7*Math.pow(Math.abs(rt),1.5)*(rt>0?1:.6)-(rt>0?4*Math.exp(-((L[0]/9)**2)):0))),L}});for(let L of[-1,1])s.tube([[L*15,357,m(15,357,2.4)],[L*17,371,11],[L*17.6,378.5,-1],[L*17,370,-14],[L*15,356,-17.5]],[1.7,.7],{seg:6,n:18,col:et,w:Gt});break;case"m_polo":Ct(et,{off:2.8,y0:264,sl:328,so:3.4}),Q(y(et,.86),7,1),H(356,377,3,Rt(et,v(et)?.95:.92),"#ffffff",2),d(L=>l(L,326,4,{y0:331,col:C(et),mat:Pe}));break;case"m_forma":Ct(et,{off:3.4,y0:262,sl:322,so:4.6,mat:ee,v:9,rib:C(et)}),d(L=>{l(L,321,5.2,{y0:327,col:C(et),mat:ee})}),Ex(s,0,338,L=>m(0,L,3.6)+.9,C(et),Gt);break;case"m_kolej":k(284,381,2,"#ffffff",Nt,{v:5}),Y(266,381,5,et,Nt,.1),G(260,5.6,v(et)?"#3b3b58":"#fbf6ee",Ke,{cuff:et,cm:Pe,cl:7}),b||c(258,269,5,{col:(L,O)=>Math.floor(O*5)===2?C(et):et,mat:Pe,hole:L=>Math.abs(L-.5)<.012}),F(382,2.6,et,Pe,{off:4,v:3});for(let L=0;L<5;L++)g(3.6,ft(M(274),352,L/4),m(3,ft(M(274),352,L/4),5.4),1.5,wi,Se);s.box(-15,350,m(-15,350,5.4)+.3,10,12,1,{col:C(et),mat:Pe,w:Gt});break;case"m_deri":k(280,381,2,"#ffffff",Nt,{v:5}),Y(270,380,5,et,Ke,.2),G(256,5.4,et,Ke,{cuff:y(et,.8),cl:4}),Z(y(et,.86),Ke,330,5.8),s.tube(Hn(274,330,6).map(L=>[4.5,L,m(4.5,L,5.6)]),.7,{seg:5,n:16,col:wi,mat:Se,w:Gt}),s.tube([[10,344,m(10,344,5.8)],[20,334,m(20,334,5.8)]],.7,{seg:5,n:5,col:wi,mat:Se,w:Gt}),b||u(272,5,y(et,.8),Ke,5.6);break}let N=E.dress,ue=(L,O,rt={})=>k(L,O,rt.off||2.3,rt.col||N,rt.mat||ee,{wr:.25,v:rt.v||0,mod:rt.mod}),Wt=(L,O=15,rt=1.7)=>{for(let ct of[-1,1])s.tube([[ct*O,356,m(O,356,2.6)],[ct*(O+2),371,11],[ct*(O+2.4),378.6,-1],[ct*(O+2),370,-14],[ct*O,356,-17.5]],[rt,.7],{seg:6,n:18,col:L,mat:ee,w:Gt})},Ot=(L,O)=>{let rt=Math.cos(O);return L[1]>348&&(L[1]=Math.min(L[1],352+9*Math.pow(Math.abs(rt),1.2)*(rt>0?1:.7)-(rt>0?7*Math.exp(-((L[0]/6)**2)):0))),L},yt=Rt(N,v(N)?.95:1.35),se=y(N,.78);switch(t){case"prenses":h(300,30,2.4,74,{folds:18,amp:.05,col:(L,O)=>Vn(N,yt,O*.6),mat:ee,nv:r(20),curve:L=>Math.pow(Math.sin(L*Pt/2),.72)});{let L=(O,rt)=>{let ct=(300-rt)/270,R=Math.pow(Math.sin(ct*Pt/2),.72),A=1+.05*Math.pow(ct,.8)*Math.cos(18*O),z=p(300,2.4);return[Math.sin(O)*ft(z.rx,74,R)*A*1.02,rt,z.z+Math.cos(O)*ft(z.rz,68,R)*A*1.02]};for(let O=0;O<8;O++){let rt=O/8*2*Pt;s.tube(Hn(-.5,.5,10).map(ct=>L(rt+ct*.785,104-20*Math.cos(ct*Pt))),2.1,{seg:7,n:26,col:"#ffffff",mat:ee,w:us(300)}),ot(L(rt+.3927,106),6,se,us(300))}}ue(296,364,{mod:Ot}),G(338,L=>5+7*Math.sin(Pt*At(374,336,L)),yt,ee,{cuff:N}),u(302,7,se,ee,3),ot([0,303,m(0,303,5)+1],7,se,Gt),s.ell([0,357,m(0,357,3)+.6],[2.4,2.9,1.6],{nu:8,nv:6,col:"#ff5fa2",mat:Xi,w:Gt});break;case"yazlik":h(304,176,2.4,52,{folds:10,amp:.06,col:N,mat:Nt}),ue(300,360,{mod:Ot,mat:Nt}),Wt(N),u(303,6,C(N),ee,2.8),j(46,(L,O)=>{let rt=L()*2*Pt,ct=.12+L()*.82,R=p(304,2.4),A=Math.pow(ct,.75),z=1+.06*Math.pow(ct,.8)*Math.cos(10*rt),K=Math.sin(rt)*ft(R.rx,52,A)*z,at=R.z+Math.cos(rt)*ft(R.rz,47.8,A)*z,tt=ft(304,176,ct);xd(s,[K*1.012,tt,at*1.012],3.1,rt,O%3?"#ffffff":"#ffe066",O%3?"#ffd23f":"#ff8a5c",us(304))});break;case"denizkizi":c(200,300,L=>2.4,{col:N,mat:fs,bk:0,lo:1}),h(214,120,2.4,24,{lo:1,col:N,mat:fs,curve:L=>L,nv:r(12)}),s.grid(r(64),r(12),(L,O)=>{let rt=(L-.5)*2*Pt,ct=ft(23.6,62,Math.pow(O,1.5))*(1+.13*O*Math.cos(11*rt));return[Math.sin(rt)*ct,ft(122,16,O)+4*O*Math.cos(11*rt),Math.cos(rt)*ct*.94]},{wrap:!0,out:L=>[0,L[1]+8,0],col:(L,O)=>Vn(N,yt,O),mat:ee,w:us(285)}),ue(296,362,{mod:Ot,mat:fs});break;case"gece":h(302,22,2.4,54,{folds:12,amp:.05,col:(L,O)=>Vn(N,Rt(N,.45),O*.85),mat:ee,nv:r(20)}),ue(298,364,{v:16,mat:ee}),Wt(N,14,2.4),u(303,5,Le,Se,2.8),j(70,(L,O)=>{let rt=L()*2*Pt,ct=.08+.88*L(),R=p(302,2.4),A=Math.pow(ct,.75),z=1+.05*Math.pow(ct,.8)*Math.cos(12*rt),K=Math.sin(rt)*ft(R.rx,54,A)*z,at=R.z+Math.cos(rt)*ft(R.rz,49.7,A)*z;Po(s,[K*1.012,ft(302,22,ct),at*1.012],1.4+L()*2,rt,"#ffe9a8",us(302))});break;case"parti":h(302,204,2.4,56,{folds:14,amp:.08,col:N,mat:ee,hem:2}),h(296,194,.6,54,{folds:20,amp:.1,col:"#ffffff",mat:qs,ph:1,hem:2}),ue(298,362,{mod:Ot,mat:fs}),Wt(N),u(303,8,se,ee,3),ot([0,303,-m(0,303,3)-2],11,se,Gt);break;case"tulum":mt(N,Nt,{off:3,fl:5,rise:304}),k(296,381,2.8,N,Nt,{v:13}),G(330,3.6,N,Nt,{hemr:se}),u(302,7,se,Ke,3.6),s.box(0,302,m(0,302,4.4),8,6,1.4,{col:Le,mat:Se,w:Gt}),Q(yt),H(308,364,3,yt,"#ffffff",4);break;case"kaban":h(304,150,6.4,48,{folds:6,amp:.03,col:N,mat:[.95,0,1],curve:L=>Math.pow(L,.9)}),k(298,381,6,N,[.95,0,1],{v:3}),G(256,6.4,N,[.95,0,1],{}),d(L=>{let[O]=di([...T].reverse(),256);$l(s,[[L*O-9,256,4],[L*O,256,15],[L*O+9,256,4],[L*O,256,-7]],4.6,"#fffaf2",Mn(L>0?6:9),!0)}),$l(s,[[-19,376,6],[-23,379,-6],[-12,381,-18],[0,382,-20],[12,381,-18],[23,379,-6],[19,376,6],[9,368,19],[0,365,22],[-9,368,19]],7,"#fffaf2",Mn(2),!0),$l(s,Hn(0,11,12).map(L=>{let O=L/12*2*Pt;return[Math.sin(O)*47,151,-1+Math.cos(O)*43]}),5,"#fffaf2",us(304),!0),u(304,8,se,Ke,7),s.box(0,304,m(0,304,8),9,8,1.6,{col:Le,mat:Se,w:Gt});for(let L of[340,322])for(let O of[-6,6])g(O,L,m(O,L,6.4)+.4,2.1,Le,Se);break;case"bale":for(let L=0;L<5;L++)h(294-L*2,274-L*7,2+L*.3,68-L*6,{folds:26+L*3,amp:.06,ph:L*1.7,hem:4,col:Rt(N,v(N)?1-.025*L:1.55-.13*L),mat:qs,nv:r(8),zr:1,curve:O=>Math.pow(O,.6)});ue(262,361,{mod:Ot}),Wt(N,14,1.2),s.ell([0,353,m(0,353,3)+1.2],[2.2,2.8,1.5],{nu:8,nv:6,col:wi,mat:Xi,w:Gt});break;case"salopet":k(312,381,1.6,"#ffffff",Nt,{v:6}),G(332,3,"#ffffff",Nt),F(380.4,1.1,"#ececf4",Pe,{v:6,off:1.6}),mt(N,zr,{off:3.2,fl:1.6,rise:308,cuff:yt}),s.grid(10,8,(L,O)=>{let rt=ft(19,14.5,O),ct=(L-.5)*2*rt,R=ft(304,350,O);return[ct,R,m(ct,R,4)]},{col:N,mat:zr,w:Gt,out:()=>[0,330,-20]}),B(0,340,15,16,5,y(N,.86),zr);for(let L of[-1,1])s.tube([[L*12.5,348,m(12.5,348,4.6)],[L*16,371,13],[L*16.4,380,-1],[L*11,368,-16.5],[L*5,340,-22],[L*3,308,-20]],[2.5,.8],{seg:6,n:24,col:N,mat:zr,w:Gt}),g(L*12.5,347,m(12.5,347,5)+.6,2.1,Le,Se);it("#f0b45a");break;case"abiye":h(304,14,2.4,46,{folds:9,amp:.05,col:N,mat:[.28,0,1],nv:r(20),curve:L=>Math.pow(L,1.05),slit:1}),ue(298,366,{mat:[.28,0,1],mod:(L,O)=>(L[1]>346&&(L[1]=Math.min(L[1],352+Te((L[0]+24)/48)*22)),L)}),s.tube([[20,370,10],[21,378,-1],[19,370,-13]],[4.5,1.2],{seg:8,n:10,col:N,mat:ee,w:Gt}),u(303,4,Le,Se,2.8),s.ell([17,368,m(17,366,3)+1],[3.4,3.4,2],{nu:8,nv:6,col:wi,mat:Xi,w:Gt});break;case"gelinlik":h(300,12,2.6,96,{folds:20,amp:.05,col:(L,O)=>Vn(N,yt,O*.5),mat:ee,nv:r(22),curve:L=>Math.pow(Math.sin(L*Pt/2),.7)}),h(299,60,3.4,88,{folds:24,amp:.05,col:yt,mat:qs,ph:1,nv:r(16),curve:L=>Math.pow(Math.sin(L*Pt/2),.7),hole:L=>Math.abs(L-.5)<.11});for(let[L,O]of[[14,95],[24,93.5]])s.tube(Hn(0,99,99).map(rt=>{let ct=rt/100*2*Pt,R=1+.05*Math.cos(20*ct);return[Math.sin(ct)*O*R*1.012,L,Math.cos(ct)*O*.92*R*1.012]}),1.5,{closed:!0,n:r(200),seg:6,col:Le,mat:Se,w:us(300)});ue(296,365,{mod:Ot,mat:ee}),G(258,L=>1.6+7*At(350,372,L),yt,qs,{cuff:Le,cm:Se,cl:3,nw:1});for(let L of[-1,1])s.tube([[0,304,m(0,304,3)],[L*6,326,m(6,326,3)],[L*10,348,m(10,348,3)],[L*4,356,m(4,356,3)]],.9,{seg:6,n:16,col:Le,mat:Se,w:Gt});u(303,5,Le,Se,3),s.ell([0,304,m(0,304,4)+1],[3.4,4,2],{nu:8,nv:6,col:"#e8406a",mat:Xi,w:Gt});break;case"simli":c(196,300,L=>2.6+2.4*At(250,196,L),{col:N,mat:fs,bk:0,lo:1}),ue(296,374,{v:12,mat:fs}),G(256,2.4,N,fs,{nw:1});break;case"gokkusagi":{let L=Ql["g:gokkusagi"];h(302,30,2.4,64,{folds:16,amp:.06,col:(O,rt)=>kh(L,rt),mat:ee,nv:r(24)}),ue(298,364,{mod:Ot,col:"#ffffff"}),G(340,O=>5+5*Math.sin(Pt*At(374,338,O)),"#ffffff",ee,{cuff:"#ff9ccf"}),u(303,7,"#ff8fc8",ee,3),ot([0,304,m(0,304,5)+1],6,"#ff8fc8",Gt);break}case"m_takim":case"m_smokin":{let L=t==="m_smokin",O=N;if(mt(O,ee,{off:3,fl:3,wr:.5}),k(286,382,2,"#ffffff",Nt,{v:2}),Y(264,380,5,O,[.7,0,1],.24),G(257,5,O,[.7,0,1],{cuff:"#ffffff",cl:3}),Q("#ffffff",6),Z(L?"#17151f":y(O,.8),ee,318,5.8),L){ot([0,378,14],5.4,"#17151f",Gt);for(let rt of[360,346,332])g(0,rt,m(0,rt,2.4)+.6,1.3,"#17151f",Xi);s.grid(4,3,(rt,ct)=>{let R=14+rt*7,A=352+ct*5+(rt%.5?2:0);return[R,A,m(R,A,6)+.4]},{col:"#ffffff",w:Gt,out:()=>[0,350,-20]}),g(1,312,m(1,312,5.4)+.6,1.8,"#17151f",Xi)}else{let rt=v(O)?"#8b5cff":"#e8406a";s.ell([0,377,14.4],[3.2,3.6,2.2],{nu:8,nv:6,col:rt,mat:ee,w:Gt}),s.tube([[0,374,m(0,372,3)],[0,352,m(0,352,3.4)],[0,322,m(0,322,3.8)]],ct=>[2+2.3*ct,.8],{seg:8,n:12,col:rt,mat:ee,w:Gt});for(let ct of[312,298])g(1.4,ct,m(1,ct,5.4)+.6,1.8,y(O,.6),Xi)}B(-19,298,13,3,5.4,y(O,.82)),B(19,298,13,3,5.4,y(O,.82));break}case"m_esofmant":{let L=C(N);mt(N,Nt,{off:3.4,fl:1.6,cuff:se,y1:22}),k(264,382,4.4,N,Nt,{v:2,wr:.8}),G(256,5,N,Nt,{cuff:se,cm:Pe}),c(258,267,3.6,{col:se,mat:Pe}),s.loft([{y:378,rx:17,rz:15.5,z:-1},{y:386,rx:15,rz:15},{y:391,rx:15.6,rz:15.6}],{seg:r(24),col:N,mat:Nt,w:Gt}),s.tube(Hn(270,384,9).map(O=>[0,O,(O>374?ft(m(0,374,4.6),16,(O-374)/10):m(0,O,4.6))+.4]),.8,{seg:5,n:26,col:wi,mat:Se,w:Gt}),d(O=>{for(let rt of[-1.8,1.8])s.tube(Hn(258,26,12).map(ct=>{let[R]=di([...i.LG].reverse(),ct);return[O*(14.2+R+4),ct,rt-1]}),[.5,1],{seg:5,n:22,col:L,w:qi(O)}),s.tube(Hn(364,262,9).map(ct=>{let[R,A,z]=di([...T].reverse(),ct);return[O*(R+A+5.2),ct,z+rt]}),[.5,1],{seg:5,n:20,col:L,w:dd(O)})});break}}}var Kl=(i,t)=>{let e=Or(i);return[e[0]*t,e[1]*t,e[2]*t]};function Tx(i,t,e,n,s,r,a){for(let o of[-1,1])i.ell([t+o*s*.36,e,n],[s*.42,s*.62,s*.2],{nu:10,nv:8,col:r,mat:ee,w:a,rot:[0,0,o*.6]})}function Ex(i,t,e,n,s,r){let a=(o,c,l,f)=>i.box(o,c,n(c),l,f,1,{col:s,mat:ee,w:r});a(-6,e,3.4,20),a(1,e,3.2,20),a(8.6,e,3.2,20),a(4.8,e+8.6,8,3.2),a(4.8,e-8.6,8,3.2)}function xd(i,t,e,n,s,r,a){for(let o=0;o<5;o++){let c=o*1.2566,l=Math.cos(c)*e*.62,f=Math.sin(c)*e*.62;i.ell([t[0]+l*Math.cos(n),t[1]+f,t[2]-l*Math.sin(n)],[e*.46,e*.46,e*.16],{nu:6,nv:4,col:s,mat:Nt,w:a,rot:[0,n,0]})}i.ell([t[0]+Math.sin(n)*.4,t[1],t[2]+Math.cos(n)*.4],[e*.34,e*.34,e*.26],{nu:6,nv:4,col:r,mat:Nt,w:a,rot:[0,n,0]})}function Po(i,t,e,n,s,r){i.grid(10,1,(a,o)=>{let c=a*2*Pt+Pt/2,l=Math.round(a*10),f=o*(l%2?e*.42:e),d=Math.cos(c)*f;return[t[0]+d*Math.cos(n)+Math.sin(n)*(1-o)*.6,t[1]+Math.sin(c)*f,t[2]-d*Math.sin(n)+Math.cos(n)*(1-o)*.6]},{col:s,mat:s==="#ffffff"?Nt:Se,w:r,out:()=>[0,t[1],0]})}function $l(i,t,e,n,s,r){let a=new ss(t.map(l=>new V(...l)),r),o=Math.round(a.getLength()/(e*.62)),c=pn(5);for(let l=0;l<o;l++){let f=a.getPoint(l/o);i.ell([f.x+(c()-.5)*e*.3,f.y+(c()-.5)*e*.4,f.z+(c()-.5)*e*.3],[e*(.8+c()*.3),e*(.8+c()*.3),e*(.8+c()*.3)],{nu:7,nv:5,col:Kl(n,.88+c()*.12),mat:[1,0,1],w:s})}}function Ax({G:i,N:t,s:e,both:n,footG:s,leg:r,LOD:a,longLeg:o}){let c=e.shoes,l=e.col.shoes;if(!c||c==="yok")return;let f=l.toLowerCase()==="#ffffff",d=Rt(l,f?.82:.68);n(h=>{let u=Mn(h>0?13:16),g=h*14.5,m=(p,w,T,b=sn,P=-10,M=30,_=0)=>i.grid(t(26),3,(E,v)=>{let y=E*2*Pt,C=(P+M)/2-1,U=(M-P)/2,F=Math.sin(y),X=Math.cos(y),k=(X>0?8.2:6.8)+T,G=[0,p*.12,p,p][Math.round(v*3)],Q=v>.9?.02:1;return[g+h*(X>0?.8:0)+Math.sign(F)*Math.pow(Math.abs(F),.8)*k*Q,_+G,C+X*(U+T*.5)*Q]},{wrap:!0,out:()=>[g,_+p/2,8],col:w,mat:b,w:u}),x=(p,w,T,b=Nt)=>{if(m(5.4,w,1.9),s(h,{off:2,col:p,mat:b,y:3,h:1.08}),r(h,30,15,2.4,{col:p,mat:b}),o||r(h,33,28,3,{col:T,mat:Nt}),i.ell([g+h*.8,6.5,24],[8,4.6,7.4],{col:w,mat:Nt,w:u,nu:12,nv:8}),!a)for(let P=0;P<4;P++)i.tube([[g-4.6,17.6-P*1.7,8+P*3.4],[g,18.8-P*1.7,8.6+P*3.4],[g+4.6,17.6-P*1.7,8+P*3.4]],.85,{seg:5,n:6,col:"#ffffff",w:u});for(let P of[-1,1])i.tube([[g+P*7.6,9,-3],[g+P*9.2,11,4],[g+P*8.4,8,12]],[1.3,.6],{seg:5,n:8,col:T,mat:sn,w:u})};switch(c){case"spor":x(l,"#ffffff",f?"#ff5fa2":"#ffffff");break;case"m_basket":x(l,"#ffffff",f?"#3b3b58":"#ffffff",Ke),o||(r(h,46,20,3,{col:l,mat:Ke}),r(h,49,44,3.4,{col:f?"#3b3b58":"#ffffff",mat:Nt}));break;case"m_altinspor":x(Le,"#ffffff","#fff3c4",[.28,.85,3]);break;case"bot":if(m(7,"#2c2430",2),s(h,{off:2.2,col:l,mat:Ke,y:4,h:1.12}),r(h,o?30:78,14,o?2.4:3.6,{col:l,mat:Ke}),o||r(h,82,73,4.4,{col:d,mat:Pe}),!a&&!o)for(let p=0;p<5;p++)i.tube([[g-4,24+p*8,9.4-p*.3],[g,25+p*8,11.4-p*.3],[g+4,24+p*8,9.4-p*.3]],.8,{seg:5,n:6,col:"#ffffff",w:qi(h)});break;case"babet":m(1.6,d,1.1),s(h,{off:1,col:l,mat:ee,h:.72}),i.ell([g+h*.8,8.6,20],[3.4,1.8,1.8],{col:d,mat:ee,w:u,nu:8,nv:6});break;case"topuklu":case"kristal":{let p=c==="kristal",w=p?"#bfe9ff":l,T=p?[.05,.1,3]:[.22,0,3];i.grid(t(14),8,(b,P)=>{let M=b*2*Pt,_=ft(-9,30,P),E=14.4*At(14,-7,_),v=ft(5.6,8.4,At(-9,14,_))*(_>25?Math.sqrt(Math.max(.02,1-((_-25)/5.4)**2)):1)+.9;return[g+h*(_>6?.8:0)+Math.cos(M)*v,Math.max(0,E+1.1+Math.sin(M)*1.3),_-1]},{wrap:!0,out:b=>[g,b[1],b[2]],col:w,mat:T,w:u}),s(h,{off:.9,lift:14.4,y:1,col:w,mat:T,h:.62}),i.tube([[g,15,-8.6],[g,8,-9.2],[g,0,-9.6]],b=>ft(3.6,1.3,Math.pow(b,.6)),{seg:8,n:8,col:w,mat:T,w:u}),p?i.ell([g+h*.8,8,22],[3,3,2.4],{col:"#ffffff",mat:[.02,0,3],w:u,nu:7,nv:5}):i.tube([[g-6,28,-1],[g,27,7.4],[g+6,28,-1],[g,29,-8]],.9,{closed:!0,seg:6,n:18,col:w,mat:T,w:u});break}case"sandalet":m(3.2,"#c79a6b",.8,Nt);for(let p of[9,19])i.tube([[g-8,3,p],[g-5,11-p*.12,p],[g+h*.6,13.6-p*.26,p],[g+6,11-p*.12,p],[g+9,3,p]],[1.9,.7],{seg:6,n:12,col:l,mat:Ke,w:u});i.tube([[g-6,17,-3],[g,17,6.4],[g+6,17,-3],[g,18,-8]],[1.6,.6],{closed:!0,seg:6,n:18,col:l,mat:Ke,w:u});break;case"m_klasik":m(3.6,"#1d1820",1.2,sn),i.box(g,2,-6,14,4,9,{col:"#1d1820",mat:sn,w:u}),s(h,{off:1.5,col:l,mat:[.2,0,7],y:2.4,h:1,len:1.05}),r(h,20,12,1.8,{col:l,mat:[.2,0,7]});break;case"paten":i.box(g,15,9,8,2.4,36,{col:"#ffffff",mat:sn,w:u});for(let p of[-4,6,14,24])for(let w of[0])i.add(new we(5.4,5.4,5,14),{at:[g,5.6,p],rot:[0,0,Pt/2],col:"#ff8fc8",mat:sn,w:u});s(h,{off:2.2,col:l,mat:Ke,y:16,h:1.05}),r(h,66,26,4,{col:l,mat:Ke}),r(h,70,62,4.6,{col:d,mat:Nt});break}})}function Cx({G:i,N:t,s:e,M:n,LOD:s}){let r=e.face,a=r.shape,o=r.extra||[],c=e.skin,l=Mn(4),f=s?28:64,d=s?20:46,h=w=>{let T=Jl(w,a,n);return w[2]>.3&&(T[2]+=md(T[0],T[1],r.nose)),[T[0],T[1]+wt,T[2]+2]};i.grid(f,d,(w,T)=>{let b=(w-.5)*2*Pt,P=Pt*T;return h([Math.sin(P)*Math.sin(b),-Math.cos(P),Math.sin(P)*Math.cos(b)])},{wrap:!0,out:()=>[0,wt,0],col:c,mat:yn,w:l});for(let w of[-1,1]){let T=w*(ti[a]||ti.oval)[0]*.97;o.includes("elf")?i.tube([[T*.96,wt-8,-2],[T+w*7,wt+2,-5],[T+w*20,wt+17,-11]],b=>[7.5*(1-b*.94),3*(1-b*.85)],{seg:8,n:10,col:c,mat:yn,w:l,up:[0,0,1]}):(i.ell([T,wt-5,-3],[4.2,10,6.6],{col:c,mat:yn,w:l,nu:12,nv:9,rot:[0,w*.35,0]}),i.ell([T+w*2.6,wt-4.6,-1.6],[2,6,3.6],{col:Rt(c,.8),mat:yn,w:l,nu:9,nv:7,rot:[0,w*.35,0]}))}let u=e.hair.c.startsWith("g:")?Ql[e.hair.c][0]:e.hair.c,g=["#f6e7a8","#e8c26a"].includes(u)?"#b98a3e":Rt(u,.8),m=r.brow,x=r.eyes,p={ince:1.15,kalin:2.5,kavisli:1.45,duz:1.6}[m]||1.4;for(let w of[-1,1]){let T=(m==="duz"?[[10,17.6],[20,18.6],[31,17]]:m==="kavisli"?[[10,16.5],[21,23],[32,15]]:[[10,17],[20,20.6],[31,16]]).map(([b,P])=>{let M=w*b,_=P+1.5;return[M,wt+_,Ti(M,_,a,n)+2.3]});i.tube(T,b=>{let P=Math.sin(Pt*Te(.14+b*.84));return[Math.max(.25,p*(1.1-.55*b)*P*(n?1.12:1)),.8]},{seg:7,n:12,col:g,mat:[.8,0,2],w:l,up:[0,0,1]})}if(o.includes("sakal")&&i.grid(t(72),t(26),(w,T)=>{let b=(w-.5)*2.9,P=ft(-10-9*Math.pow(Math.max(0,Math.cos(b)),2.2),-60,T),M=Te(P/52,-1,.3),_=Math.sqrt(1-Math.min(.985,M*M)),E=h([_*Math.sin(b),M,_*Math.cos(b)]),v=At(0,.09,w)*At(1,.91,w),y=1+.062*v*Math.sin(Pt*Math.min(1,T*1.5+.02))*(1+.12*Math.sin(b*30));return[E[0]*y,wt+(E[1]-wt)*(1+.05*T*v),(E[2]-2)*y+2]},{col:Rt(u,.8),mat:[.8,0,2],w:l,uv:[2,1],out:()=>[0,wt,0],hole:(w,T)=>{let b=(w-.5)*2.9*44,P=ft(-19,-60,T)+27;return(b/14)**2+(P/6.5)**2<1}}),o.includes("biyik"))for(let w of[-1,1])i.tube([[0,wt-20,Ti(0,-20,a,n,r.nose)+2.6],[w*6,wt-20.6,Ti(6,-20,a,n)+3.4],[w*13,wt-24,Ti(13,-24,a,n)+2.6]],T=>[2.7*(1-.7*T),1.8*(1-.6*T)],{seg:8,n:8,col:Rt(u,.8),mat:[.8,0,2],w:l,up:[0,0,1]})}function Rx({G:i,N:t,s:e,M:n,LOD:s}){let r=e.hair.k;if(!r||r==="yok")return;let a=e.hair.c.startsWith("g:")?Ql[e.hair.c]:null,o=a?a[0]:e.hair.c,c=e.face.shape,l=(_,E,v)=>{let y=1-At(330,396,E);return[[4,1-y*.75],[2,y*.75]]},f=_=>a?kh(a,(505-_)/230):null,d=(_=1)=>(E,v,y)=>{if(a){let F=kh(a,(500-y[1])/220);return[F[0]*_,F[1]*_,F[2]*_]}let C=Or(o),U=_*(1+.16*At(470,340,y[1]));return[C[0]*U,C[1]*U,C[2]*U]},h=[.42,0,2],u=(_={})=>{let{fr:E=50,sd:v=88,bk:y=122,vol:C=.12,part:U=0,ridge:F=.012,low:X=1,vf:k=null}=_;i.grid(t(72),t(26),(G,Q)=>{let Z=(G-.5)*2*Pt,Y=Math.pow(Te((1+Math.cos(Z))/2),2.6),H=Math.pow(Te((1-Math.cos(Z))/2),1.4),B=(v*(1-Y)*(1-H)+E*Y+y*H)/((1-Y)*(1-H)+Y+H);B+=U*18*Math.sin(Z)*Y;let j=Q*B*Pt/180,ot=[Math.sin(j)*Math.sin(Z),Math.cos(j),Math.sin(j)*Math.cos(Z)],pt=Jl(ot,c,n),mt=1-Math.pow(Q,7),q=(C+(k?k(Z,Q):0))*mt+.012;return q+=F*Math.sin(Z*19+Q*5)*Math.sin(Pt*Math.min(1,Q*1.3))*(s?0:1),[pt[0]*(1+q),wt+pt[1]*(1+q),2+pt[2]*(1+q)]},{wrap:!0,out:()=>[0,wt,0],col:d(_.k||1),mat:h,w:l,uv:[2.2,1]})},g=(_,E,v,y={})=>i.tube(_.map(([C,U,F])=>[C,wt+U,F+2]),C=>{let U=y.tip===0?1:Math.pow(Math.max(.02,1-Math.pow(C,y.pw||3.2)),.75)*(y.st===void 0?At(-.12,.14,C):ft(y.st,1,At(0,.3,C)));return[E*U,v*U]},{seg:y.seg||(s?6:9),n:y.n||(s?8:16),col:d(y.k||1),mat:h,w:y.w||l,up:y.up||[0,0,1],uv:[y.uv||.7,1]}),m=(ti[c]||ti.oval)[0]/46,x=(_=-10,E={})=>{let v=E.L||5,y=E.R||7,C=(U,F)=>{for(let X=0;X<F;X++){let k=(X+.5)/F,G=U>0?48*m:-48*m,Q=ft(_+U*8,G,Math.pow(k,.8)),Z=ft(E.y||20,-6,k),Y=ft(_,Q,.55);g([[_+U*2,52-k*1.5,14-k*8],[Y,49-k*8,35-k*13],[ft(Y,Q,.75),34-k*8,45-k*17],[Q*1.02,Z,ft(44,22,k)]],7.4,3.4,{k:.92+.12*(X*7%3)/2,st:.6})}};C(1,y),C(-1,v)},p=(_,E,v={})=>{let y=pn(11);for(let C=0;C<(s?1:2);C++)for(let U=0;U<_;U++){let F=(U+.5*(C%2)+.25)/_,X=ft(-2.02,2.02,F)+Pt,k=Math.sin(X),G=Math.cos(X),Q=(47-C*5)*m,Z=v.wave||0,Y=E+(y()-.5)*(v.jag||10)-(v.mid||0)*Math.pow(Math.abs(G),2),H=[[k*16,48,G*16],[k*Q*.74,39,G*Q*.76],[k*Q*.97,20,G*Q*1.02]],B=v.m||5;for(let j=1;j<=B;j++){let ot=j/B,pt=ft(8,Y,ot),mt=1+(v.fl||.05)*ot,q=Z*Math.sin(ot*Pt*(v.wn||2.4)+U*.9+C)*ot,it=G<-.2?-3*Math.sin(ot*Pt):0,lt=k*(Q+2)*mt+Math.cos(X)*q,et=G*(Q+2)*(1-.16*At(-20,-60,pt))+it+(v.zf||0)*ot;pt<-62&&(et=Math.min(et,G<0?-20:et)),H.push([lt,pt,et])}g(H,(v.w||11)*(1-C*.1),v.th||5,{pw:v.pw||4.5,k:.86+.2*y(),n:s?9:20})}},w=(_,E,v={})=>{i.grid(t(30),t(18),(y,C)=>{let U=y*2*Pt,F=C*Pt,X=1+.035*Math.sin(U*7+F*9)*(s?0:1);return[_[0]+Math.sin(F)*Math.sin(U)*E[0]*X,wt+_[1]-Math.cos(F)*E[1]*X,2+_[2]+Math.sin(F)*Math.cos(U)*E[2]*X]},{wrap:!0,out:()=>[_[0],wt+_[1],2+_[2]],col:d(v.k||1.02),mat:h,w:l,uv:[2,2]})},T=(_,E,v,y)=>{let C=[];for(let U=0;U<14;U++){let F=U/14*2*Pt;C.push(v==="y"?[_[0]+Math.cos(F)*E,wt+_[1],2+_[2]+Math.sin(F)*E]:[_[0]+Math.cos(F)*E,wt+_[1]+Math.sin(F)*E,2+_[2]])}i.tube(C,1.9,{closed:!0,n:24,seg:6,col:y||"#ff5fa2",mat:Nt,w:l})},b=(_,E={})=>{let v=pn(E.seed||3);for(let y=0;y<_;y++){let C=(y+.5)/_,U=1-C*(E.low||1.25),F=y*2.39996,X=Math.sqrt(Math.max(0,1-U*U)),k=[X*Math.sin(F),U,X*Math.cos(F)];if(k[2]>.25&&U<(E.fy||.52)+Math.abs(k[0])*-.18||k[2]>-.05&&U<(E.sy===void 0?-.1:E.sy))continue;let G=Jl(k,c,n),Q=(E.vol||1.18)+.05*v(),Z=(E.r||9)*(.8+v()*.4);i.ell([G[0]*Q,wt+G[1]*Q,2+G[2]*Q],[Z,Z,Z],{nu:s?6:9,nv:s?5:7,col:d(.84+v()*.28),mat:h,w:l,uv:[.5,.5]})}},P=(_,E,v)=>{let y=new ss(_.map(U=>new V(U[0],wt+U[1],U[2]+2)));for(let U=0;U<v;U++){let F=U/(v-1),X=y.getPoint(F),k=E*(1-.42*F),G=U%2?1:-1;i.ell([X.x+G*k*.34,X.y,X.z],[k*.78,k*.95,k*.74],{nu:10,nv:8,col:d(.92+.12*(U%2)),mat:h,w:l,rot:[0,0,G*.55],uv:[.6,.6]})}let C=y.getPoint(1);i.ell([C.x,C.y-2,C.z],[E*.5,2.4,E*.5],{nu:10,nv:6,col:"#ff5fa2",mat:Nt,w:l}),g([[C.x,C.y-wt-3,C.z-2],[C.x,C.y-wt-10,C.z-2],[C.x,C.y-wt-18,C.z-1]],E*.62,E*.5,{st:.5})},M=(_,E,v)=>{let y=Math.sqrt(Math.max(.03,1-(_/(48*m))**2-(E/49)**2)),C=Math.hypot(_/48,y,E/49)||1;return[_*(1+v/60),51*y+v,E*(1+v/60)]};switch(r){case"uzun":u({vol:.13}),p(15,-168,{w:12,jag:14,fl:.06,mid:14}),x(-8);break;case"dalgali":u({vol:.15}),p(14,-122,{wave:7,w:12.5,th:6,jag:14,fl:.18,wn:3}),x(-12);break;case"atkuyrugu":u({vol:.09,fr:46,sd:84}),x(-6,{L:3,R:4,y:26}),w([0,34,-46],[11,11,9]),T([0,34,-52],8,"z");{let _=pn(2);for(let E=0;E<9;E++){let v=E/9*2*Pt,y=Math.cos(v)*7,C=Math.sin(v)*5;g([[y*.6,34+C*.5,-52],[y*1.3,40+C,-70],[y*2,10,-82+C],[y*2.1,-50,-74+C],[y*1.2+(_()-.5)*8,-104-_()*14,-62]],8.5,6,{k:.88+.2*_(),pw:4})}}break;case"topuz":u({vol:.09,fr:46,sd:86}),x(-4,{L:3,R:3,y:28}),w([0,58,-10],[20,17,19]),T([0,46,-9],14,"y");break;case"ikitopuz":u({vol:.1,fr:48}),x(0,{L:5,R:5,y:24});for(let _ of[-1,1])w([_*32,46,-6],[16,15,15]),T([_*28,38,-5],10,"y",(_>0,"#ff5fa2"));break;case"kivircik":u({vol:.12,k:.8,bk:128}),b(s?110:230,{r:10.5,vol:1.24,low:1.5,sy:-.55,fy:.5});{let _=pn(9);for(let E=0;E<(s?26:64);E++){let v=Pt+ft(-1.9,1.9,_()),y=-12-_()*52;i.ell([Math.sin(v)*(56+_()*9),wt+y,2+Math.cos(v)*(50+_()*8)],[10.5,10.5,10.5],{nu:8,nv:6,col:d(.82+_()*.3),mat:h,w:l})}}break;case"kisa":u({vol:.14}),p(15,-44,{w:12.5,th:6,jag:3,fl:.12,m:4,pw:9}),x(-12,{y:16});break;case"orgu":u({vol:.1}),x(0,{L:5,R:5,y:22});for(let _ of[-1,1])P([[_*44,-14,-10],[_*49,-40,-2],[_*42,-70,14],[_*36,-122,22]],11.5,12);break;case"yanorgu":u({vol:.12}),x(14,{L:8,R:4,y:20}),P([[34,-18,-26],[46,-42,-8],[38,-72,16],[30,-134,24]],13.5,13);break;case"prenses":u({vol:.17}),x(-10,{y:22}),p(14,-150,{wave:9,w:13,th:7,fl:.24,wn:3.4,jag:12}),T([0,40,-8],42,"y",Le);break;case"m_kisa":u({vol:.075,fr:43,sd:76,bk:112,k:.9});for(let _=0;_<4;_++)for(let E=0;E<9;E++){let v=E/8-.5,y=v*72,C=30-_*17;g([M(y*.8,C-16,2.5),M(y*.92,C,6.5),M(y,C+13,_?4:2.4)],7.6,4.2,{st:.5,pw:2.6,k:.86+.2*((E*5+_*3)%4)/3})}break;case"m_yan":u({vol:.075,fr:43,sd:74,bk:110,k:.9});for(let _=0;_<9;_++){let E=ft(39,-26,_/8);g([M(-21,E*.92,2),M(-8,E,8.5-_*.4),M(12,E,9.5-_*.5),M(30,E*.94,6),M(41,E*.8,1.5)],7.8,5,{st:.55,pw:3,k:.86+.2*(_*5%4)/3})}for(let _=0;_<5;_++){let E=ft(34,-22,_/4);g([M(-21,E*.92,2),M(-31,E*.9,4),M(-41,E*.75,1)],7,3.6,{st:.55,k:.9+.1*(_%2)})}break;case"m_tepe":u({vol:.07,fr:44,sd:72,bk:108,k:.86});{let _=pn(4);for(let E=0;E<5;E++)for(let v=0;v<8;v++){let y=v/7-.5,C=y*54,U=29-E*12,F=(17-E*2.6)*(1-Math.abs(y)*.7);g([M(C,U,0),M(C*1.02,U+3,F*.7),M(C*.98+(_()-.5)*6,U-8,F+3)],7.4,5,{st:.75,pw:2.4,k:.84+.26*_()})}}break;case"m_kivircik":u({vol:.08,fr:44,sd:74,bk:110,k:.8}),b(s?70:150,{r:8,vol:1.15,low:1.02,fy:.56,sy:.16,seed:8});break;case"m_kazinmis":u({vol:.018,fr:43,sd:76,bk:112,ridge:0,k:.92});break;case"m_uzun":u({vol:.12,fr:46}),x(0,{L:4,R:4,y:4}),p(13,-72,{w:12,th:5.5,wave:3,jag:10,fl:.1});break;case"m_topuz":u({vol:.07,fr:44,sd:80}),w([0,48,-28],[14,13,13]),T([0,40,-24],10,"y","#3b3b58");for(let _=0;_<7;_++){let E=_/6-.5;g([[E*52,34-Math.abs(E)*20,38-Math.abs(E)*26],[E*46,52-Math.abs(E)*10,16],[E*18,48,-18]],6.4,3,{st:.7,tip:0})}break;default:u({vol:.13}),p(14,-110,{w:12}),x(-8)}}function Ix({G:i,N:t,s:e,M:n,AP:s,fz:r,prof:a,skirt:o,LOD:c},l){let f=Mn(4),d=e.face.shape,h=(ti[d]||ti.oval)[0],u=["kivircik","prenses","m_kivircik"].includes(e.hair.k)?1.1:1,g=(M,_,E,v,y)=>i.ell([M,wt+_,E],v,{w:f,...y}),m=(M,_,E,v,y,C=0,U=1)=>{let F=[];for(let k=0;k<=22;k++){let G=(k/22-.5)*Pt*2*U;F.push([Math.sin(G)*h*_,wt+M+C*Math.cos(G),2+Math.cos(G)*47*_])}i.tube(U===1?F.slice(0,-1):F,E,{closed:U===1,n:t(48),seg:8,col:v,mat:y,w:f,up:[0,1,0]})},x=(M,_,E,v,y=2)=>{let C=[];for(let U=0;U<=16;U++){let F=(U/16-.5)*Pt*1.02;C.push([Math.sin(F)*h*1.15*u,wt+Math.cos(F)*51*1.16*u+M,y])}i.tube(C,_,{n:t(36),seg:8,col:E,mat:v,w:f})},p=M=>M*(n?54:49.5),w=M=>Mn(M>0?7:10),T=(M,_,E,v)=>{for(let y of[-1,1]){let C=y*19,U=-1,F=Ti(20.5,2,d,n)+9,X=M(y).map(([G,Q])=>[C+G,wt+U+Q,F-Math.abs(C+G)*.09+(y*G>0?-y*G*.12:0)]);i.tube(X,1.4,{closed:!0,n:t(X.length*4),seg:7,col:E,mat:sn,w:f});let k=X.length;i.grid(k*2,2,(G,Q)=>{let Z=G*k,Y=Math.floor(Z)%k,H=X[Y],B=X[(Y+1)%k],j=Z-Math.floor(Z);return[ft(C,ft(H[0],B[0],j),Q),ft(wt+U,ft(H[1],B[1],j),Q),F-Math.abs(C)*.09+(1-Q)*1.2]},{col:_,mat:v,w:f,out:()=>[C,wt,0]}),i.tube([[C+y*14,wt+3,F-6],[y*h*1.04,wt+2,14],[y*h*1.05,wt-1,-6]],1.1,{seg:6,n:10,col:E,mat:sn,w:f})}i.tube([[-6,wt+2,Ti(0,2,d,n)+9.4],[0,wt+3.4,Ti(0,2,d,n)+10.2],[6,wt+2,Ti(0,2,d,n)+9.4]],1.2,{seg:6,n:8,col:E,mat:sn,w:f})},b=30*u,P=(M,_,E)=>{for(let v of[-1,1])i.ell([M[0]+v*_*.8,M[1],M[2]],[_*.85,_*.62,_*.4],{nu:12,nv:9,col:E,mat:ee,w:f,rot:[0,0,v*.3]});i.ell(M,[_*.28,_*.32,_*.36],{nu:8,nv:6,col:Rt(E,.8),mat:ee,w:f})};switch(l){case"tac":case"elmastac":{let M=l==="elmastac",_=M?wi:Le;for(let v=-3;v<=3;v++){let y=v*.29,C=15-Math.abs(v)*2.6+(M?3:0),U=Math.sin(y)*h*1,F=Math.cos(y)*34+4;i.add(new un(4.6,C,4),{at:[U,wt+46+C/2-Math.abs(v)*2.2,F-6],rot:[-.12,y,0],col:_,mat:Se,w:f}),g(U,47+C-Math.abs(v)*2.2,F-6,[1.9,1.9,1.9],{nu:7,nv:5,col:M?"#dff6ff":v%2?"#ff5fa2":"#7ec8ff",mat:[.05,.1,3]})}let E=[];for(let v=0;v<=12;v++){let y=(v/12-.5)*2.4;E.push([Math.sin(y)*h,wt+46-Math.abs(y)*5,Math.cos(y)*34-2])}i.tube(E,1.9,{n:26,seg:7,col:_,mat:Se,w:f});break}case"fiyonk":P([24,wt+50*u,12],14,"#ff5fa2");break;case"tokalar":for(let M of[-1,1])Po(i,[M*36,wt+30,34*u],6,M*.7,"#ffd23f",f),i.ell([M*39,wt+18,30*u],[2,5,2],{nu:8,nv:6,col:"#ff5fa2",mat:Xi,w:f,rot:[0,0,M*.5]});break;case"gozluk":T(M=>[[0,-12],[-9,-4],[-13,4],[-9,10],[-3,9],[0,6],[3,9],[9,10],[13,4],[9,-4]],"#ff5fa2","#ff2f86",[.08,.2,3]);break;case"yildizgozluk":T(M=>Array.from({length:10},(_,E)=>{let v=E*Pt/5+Pt/2,y=E%2?8:15;return[Math.cos(v)*y,Math.sin(v)*y]}),"#ffd23f","#ff9a3c",[.08,.3,3]);break;case"m_gozluk":T(M=>[[-13,7],[0,8.6],[13,7],[13,-3],[7,-10.5],[-7,-10.5],[-13,-3]],"#1b1824","#141019",[.04,.4,3]);break;case"kolye":case"m_zincir":case"m_altin":{let M=l==="kolye",_=M?21:34,E=M?1:1.2;for(let v=0;v<_;v++){let y=v/_*2*Pt,C=Math.cos(y),U=378-(C>0?(M?13:20)*C*C:-3*C),F=a(Math.min(376,U),M?1.8:3.4),X=Math.sin(y)*(M?13.5:15.5),k=C>0?Math.max(r(X,Math.min(372,U),M?3:4.4),12):-12;i.ell([X,U,k],M?[2,2,2]:[1.7*E,1.3,1.2],{nu:M?9:6,nv:M?7:5,col:M?"#fff6ee":l==="m_altin"?Le:wi,mat:M?[.12,.1,3]:Se,w:Gt})}l==="m_altin"&&i.add(new we(4.4,4.4,1.6,18),{at:[0,355,r(0,355,5)+1],rot:[Pt/2,0,0],col:Le,mat:Se,w:Gt}),M&&i.ell([0,361.5,r(0,361,3)+1.4],[2.8,3.4,2],{nu:9,nv:7,col:"#ff9ccf",mat:[.06,.1,3],w:Gt});break}case"kupe":for(let M of[-1,1])i.ell([M*(h+3),wt-17,-1],[1.6,1.6,1.6],{nu:7,nv:5,col:Le,mat:Se,w:f}),i.add(new dn(4.6,1,7,18),{at:[M*(h+3.4),wt-23,-1],rot:[0,.5*M,0],col:Le,mat:Se,w:f});break;case"canta":case"kalpcanta":{let M=l==="canta"?"#ff8a5c":"#ff3d78",_=p(1)+4,E=Mn(7);if(i.tube([[_,238,14],[_+3,246,5],[_,238,-4]],1.2,{seg:6,n:12,col:Le,mat:Se,w:E}),l==="canta")i.box(_+2,222,5,9,25,33,{col:M,mat:Ke,w:E}),i.box(_+2.6,230,5,10.4,10,34,{col:Rt(M,.84),mat:Ke,w:E}),i.box(_+8,226,5,1.4,4,6,{col:Le,mat:Se,w:E});else{for(let v of[-1,1])i.ell([_+2,226,5+v*7],[4.6,13,10],{nu:14,nv:10,col:M,mat:[.16,0,7],w:E,rot:[v*-.6,0,0]});i.ell([_+7,227,5],[1.4,2.4,2.4],{nu:7,nv:5,col:Le,mat:Se,w:E})}i.tube([[_+1,234,18],[_+1,251,14],[_+1,257,5],[_+1,251,-4],[_+1,234,-8]],1.3,{seg:6,n:18,col:Rt(M,.7),mat:Ke,w:E});break}case"sapka":case"m_fotr":{let M=l==="sapka",_=M?"#f3d9a0":"#4a4458",E=b+4,v=M?82:63;i.grid(t(44),5,(y,C)=>{let U=y*2*Pt,F=ft(46*u,v,C);return[Math.sin(U)*F,wt+E+(M?-7:4)*C*C+(M?3*C*Math.sin(3*U):7*C*C*Math.abs(Math.sin(U))),Math.cos(U)*F]},{wrap:!0,col:(y,C)=>M?Kl(_,.9+.1*Math.sin(C*40)):_,mat:M?Pe:Nt,w:f,out:()=>[0,wt-60,0],flip:!1}),i.loft([{y:wt+E-2,rx:50*u,rz:49*u},{y:wt+E+14,rx:48*u,rz:46*u},{y:wt+E+30,rx:41*u,rz:36*u},{y:wt+E+(M?37:35),rx:26,rz:22}],{seg:t(32),cap1:!0,capH:.12,col:_,mat:M?Pe:Nt,w:f,mod:M?null:(y,C)=>(y[1]>wt+E+24&&(y[1]-=6*Math.exp(-((y[0]/9)**2))),y)}),i.loft([{y:wt+E,rx:51*u,rz:50*u},{y:wt+E+9,rx:50*u,rz:48.4*u}],{seg:t(32),sub:1,col:M?"#ff5fa2":"#1d1828",mat:ee,w:f});break}case"kep":case"m_kep":{let M=l==="kep"?"#ff5fa2":"#3b3b58",_=b-4;i.grid(t(36),t(12),(E,v)=>{let y=(E-.5)*2*Pt,C=v*Pt/2;return[Math.sin(y)*Math.sin(C)*(h+7)*u,wt+_+Math.cos(C)*34*u+(1-Math.cos(C))*0,1+Math.cos(y)*Math.sin(C)*53*u]},{wrap:!0,out:()=>[0,wt,0],col:(E,v)=>Math.abs(E*6%1-.5)>.47?Kl(M,.7):M,mat:Nt,w:f}),i.grid(t(18),6,(E,v)=>{let y=(E-.5)*2.1;return[Math.sin(y)*(h+7)*(1+.06*v)*u,wt+_+1-7*v*v+4*Math.cos(y)*(1-v)*0-3*v*Math.abs(Math.sin(y))*2,1+Math.cos(y)*(53*u+v*30)]},{col:Rt(M,.84),mat:Nt,w:f,out:()=>[0,wt-40,30]}),g(0,_+34*u,1,[3,2,3],{nu:8,nv:6,col:Rt(M,.8),mat:Nt}),Po(i,[0,wt+_+16,52*u+.8],7,0,"#ffffff",f);break}case"bere":{let M="#8b5cff";i.grid(t(40),t(14),(_,E)=>{let v=(_-.5)*2*Pt,y=E*Pt/2;return[Math.sin(v)*Math.sin(y)*(h+9)*u,wt+20+Math.cos(y)*46*u,1+Math.cos(v)*Math.sin(y)*54*u]},{wrap:!0,out:()=>[0,wt,0],col:M,mat:Pe,w:f}),i.loft([{y:wt+13,rx:(h+10)*u,rz:55*u},{y:wt+20,rx:(h+12)*u,rz:57*u},{y:wt+28,rx:(h+10)*u,rz:55*u}],{seg:t(36),sub:3,col:Rt(M,1.25),mat:Pe,w:f}),$l(i,[[-4,wt+74*u,0],[4,wt+74*u,4],[4,wt+80*u,-3],[-3,wt+82*u,1]],9,"#ffffff",f,!0);break}case"cicektaci":{let M=pn(3),_=["#ff8fc8","#ffffff","#ffe066","#c78bff","#ff8a5c"];m(33,1.17*u,1.8,"#4c9a5a",Nt,4);for(let E=0;E<13;E++){let v=E/13*2*Pt;xd(i,[Math.sin(v)*h*1.2*u,wt+34+4*Math.cos(v),2+Math.cos(v)*56*u],7+M()*2,v,_[E%5],"#ffd23f",f)}break}case"kedikulak":x(0,1.9,ad,sn);for(let M of[-1,1])i.add(new un(12,22,4),{at:[M*28,wt+62*u,2],rot:[0,Pt/4,-M*.42],s:[1,1,.5],col:ad,mat:Nt,w:f}),i.add(new un(7.4,15,4),{at:[M*28,wt+60*u,5.4],rot:[0,Pt/4,-M*.42],s:[1,1,.4],col:"#ff9ccf",mat:Nt,w:f});break;case"kulaklik":case"m_kulakm":{let M=l==="kulaklik"?"#ff5fa2":"#1d1b28",_=l==="kulaklik"?"#ffffff":Le;x(3,3.2,M,sn,-3);for(let E of[-1,1])g(E*(h+8)*u,-4,-3,[8,15,14],{col:M,mat:[.25,0,3]}),g(E*(h+14.5)*u,-4,-3,[2.6,9,8.6],{col:_,mat:l==="kulaklik"?sn:Se});break}case"atki":{let M="#e8406a",_=[];for(let E=0;E<18;E++){let v=E/18*2*Pt;_.push([Math.sin(v)*19,381+2*Math.cos(v*2),Math.cos(v)*17-1])}i.tube(_,[7,6],{closed:!0,n:t(40),seg:10,col:M,mat:Pe,w:Mn(2)}),i.tube([[8,378,17],[12,362,r(12,362,7)+2],[13,336,r(13,336,7)+2],[13,300,r(13,300,7)+2]],[7.4,2],{seg:10,n:18,col:(E,v)=>v>.72&&Math.floor(v*22)%2?"#ffffff":M,mat:Pe,w:Gt});for(let E=0;E<5;E++)i.tube([[7.4+E*2.8,301,r(13,300,7)+2],[7.4+E*2.8,291,r(13,300,7)+2]],.9,{seg:5,n:3,col:M,mat:Nt,w:Gt});break}case"pelerin":i.grid(t(44),t(18),(M,_)=>{let E=Pt+(M-.5)*2.5,v=Math.pow(_,.7),y=ft(27,66,v)*(1+.07*_*Math.cos(E*9));return[Math.sin(E)*y,ft(376,60,_),Math.cos(E)*ft(17,46,v)*(1+.07*_*Math.cos(E*9))-3]},{col:(M,_)=>Vn("#e8406a","#a01d4d",_),mat:ee,w:(M,_,E)=>{let v=At(370,180,_);return[[2,1-v],[0,v*.7],[1,v*.3]]},out:M=>[0,M[1],0]}),i.ell([0,374,15],[4,4,2.4],{nu:10,nv:7,col:Le,mat:Se,w:Gt}),i.tube([[-24,372,6],[-12,375,14],[0,374,15],[12,375,14],[24,372,6]],1.2,{seg:6,n:16,col:Le,mat:Se,w:Gt});break;case"perikanat":for(let M of[-1,1])for(let[_,E,v,y]of[[92,40,.62,352],[64,30,-.5,338]])i.grid(12,14,(C,U)=>{let F=(C-.5)*2,X=E*Math.sin(Pt*Math.pow(U,.72))*.5,k=U*_,G=F*X;return[M*(5+k*Math.cos(v)-G*Math.sin(v)),y+k*Math.sin(v)+G*Math.cos(v),-24-10*U]},{col:(C,U)=>Vn("#e6d2ff","#9fe8ff",U),mat:[.08,.2,4],w:Mn(2)});break;case"mikrofon":{let M=p(-1),_=Mn(10);i.tube([[M,226,10],[M,240,12],[M,254,14]],E=>ft(1.8,2.6,E),{seg:9,n:8,col:"#22202c",mat:sn,w:_}),i.ell([M,260,15],[5.4,6,5.4],{nu:12,nv:9,col:wi,mat:[.4,.9,4],w:_});break}case"asa":{let M=p(-1),_=Mn(10);i.tube([[M,212,16],[M,240,8],[M,290,-4]],1.4,{seg:7,n:12,col:Le,mat:Se,w:_}),Po(i,[M,294,-3.4],13,0,"#ffe066",_),Po(i,[M,294,-5.6],13,Pt,"#ffe066",_);break}case"m_saat":{let[M]=di([...s].reverse(),258),_=Mn(6);i.loft([{y:255,x:M,rx:8,rz:8,z:4},{y:260,x:M,rx:8.2,rz:8.2,z:4}],{seg:16,sub:1,col:"#2a2433",mat:Ke,w:_}),i.add(new we(5,5,2,18),{at:[M+8.4,257.5,4],rot:[0,0,Pt/2],col:Le,mat:Se,w:_}),i.add(new we(4,4,2.3,18),{at:[M+8.5,257.5,4],rot:[0,0,Pt/2],col:"#ffffff",mat:sn,w:_});break}case"m_papyon":for(let M of[-1,1])i.ell([M*5.4,376,14.6],[5.4,3.8,2.2],{nu:10,nv:8,col:"#e8406a",mat:ee,w:Gt,rot:[0,0,M*.2]});i.ell([0,376,15.4],[1.8,2.3,2],{nu:8,nv:6,col:"#a82450",mat:ee,w:Gt});break}}var Px=new pe().ell([0,0,0],[1,1,1],{nu:22,nv:16}),Bh=(()=>{let i=Px.build(),t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++)e[n*2]=.5+t.getX(n)*.5,e[n*2+1]=.5+t.getY(n)*.5;return i.setAttribute("uv",new He(e,2)),i})(),ps=class{constructor(t,e=0){this.g=new _n,this.LOD=e,this.t=Math.random()*9,this.blink=1+Math.random()*3,this.k={},this.mode="idle",this.spd=0,this.phase=Math.random()*6,this.set(t)}set(t){let e=t.g==="e";(!this.bones||this.M!==e)&&(this.M=e,this._bones(e));let n=bx(t,this.LOD).build(hs);return this.mesh?(this.mesh.geometry.dispose(),this.mesh.geometry=n):(this.mesh=new co(n,cd()),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.g.add(this.mesh)),this.nb&&(this.mesh.bind(this.sk,new he),this.nb=!1),this._face(t),this.s=t,this}_bones(t){this.root&&this.g.remove(this.root);let e=hd(t),n=[],s=(c,l)=>{let f=new br;return f.position.set((c[0]-l[0])*hs,(c[1]-l[1])*hs,(c[2]-l[2])*hs),f},r=[0,0,0],a=(c,l,f,d)=>{n[c]=s(l,d||r),f!==null&&n[f].add(n[c])};a(0,e.hips,null),a(1,e.spine,0,e.hips),a(2,e.chest,1,e.spine),a(3,e.neck,2,e.chest),a(4,e.head,3,e.neck);for(let[c,l]of[[1,5],[-1,8]]){let f=d=>[d[0]*c,d[1],d[2]];a(l,f(e.a),2,e.chest),a(l+1,f(e.f),l,f(e.a)),a(l+2,f(e.h),l+1,f(e.f))}for(let[c,l]of[[1,11],[-1,14]]){let f=d=>[d[0]*c,d[1],d[2]];a(l,f(e.t),0,e.hips),a(l+1,f(e.s),l,f(e.t)),a(l+2,f(e.o),l+1,f(e.s))}this.b=n,this.bones=n,this.root=n[0],this.hy=n[0].position.y,this.g.add(n[0]),this.g.updateMatrixWorld(!0);let o=n.map(c=>{let l=new he,f=c;l.identity();let d=[];for(;f&&f!==this.g;)d.push(f),f=f.parent;for(let h of d.reverse())h.updateMatrix(),l.multiply(h.matrix);return l.invert()});this.sk=new fo(n,o),this.nb=!0,this.fg=null}_face(t){let e=this.b[4],n=hd(this.M).head,s=t.face,r=s.shape,a=this.M;this.fg&&(e.remove(this.fg),this.fg.traverse(_=>{_.isMesh&&_.geometry!==Bh&&_.geometry.dispose(),_.userData.own&&(_.material.map.dispose(),_.material.dispose())}));let o=this.fg=new _n;o.position.set(0,(wt-n[1])*hs,(2-n[2])*hs),o.scale.setScalar(hs),e.add(o);let c=new pe,l=this.LOD?22:44;c.grid(l,l,(_,E)=>{let v=(_-.5)*2*42,y=(E-.5)*2*47,C=Math.hypot(v/44,y/50),U=C>.97?.97/C:1;return[v*U,y*U,Ti(v*U,y*U,r,a,s.nose)+.35]},{out:()=>[0,0,-50]});let f=c.build(),d=f.attributes.position,h=new Float32Array(d.count*2);for(let _=0;_<d.count;_++)h[_*2]=.5+d.getX(_)/104.5,h[_*2+1]=.5+d.getY(_)/104.5;f.setAttribute("uv",new He(h,2));let u=new Zt(f,new En({map:yx(t,this.LOD),transparent:!0,roughness:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));u.userData.own=1,u.receiveShadow=!0,u.renderOrder=2,o.add(u),this.eyes=[];let g=s.eyes,m={yuvarlak:[11.8,12.2,0,.24],badem:[12.6,10.6,.1,.3],kocaman:[13.4,14.6,0,.14],kedi:[13,10.4,.24,.34],uykulu:[12,11.6,-.06,.52],gulen:[12,10,0,0]}[g]||[11.6,12.6,0,.24],x=(s.extra||[]).includes("kirpik"),p=t.mk.shadow&&t.mk.shadow!=="yok"?t.mk.shadow:null,w=p?gd(t.skin,p,.75):Rt(t.skin,.9),T=new pe,b="#1c1220",P=new En({map:vx(t.mk.eye),roughness:.06,envMapIntensity:1.1});for(let _ of[-1,1]){let E=_*19,v=-1,y=Ti(E,v,r,a),[C,U,F,X]=m,k=(H,B,j)=>{let ot=Math.cos(_*F),pt=Math.sin(_*F);return[E+H*ot-B*pt,v+H*pt+B*ot,y+j]};if(g==="gulen"){T.tube([k(-C*.9,-3,2.4),k(-C*.5,4,3.6),k(0,6.4,3.8),k(C*.5,4,3.2),k(C*.9,-3,1)],H=>1.7*Math.sin(Pt*Te(.12+H*.76)),{seg:7,n:18,col:b,mat:sn});continue}let G=new Zt(Bh,P);G.position.set(E,v,y-1.8),G.scale.set(C,U,6.6),G.rotation.set(0,_*.13,_*F),G.userData.h=U,o.add(G),this.eyes.push(G);let Q=(H,B,j)=>{let ot=1-(H/C/j)**2-(B/U/j)**2;return 6.6*j*Math.sqrt(Math.max(0,ot))-1.8-_*H*.13},Z=H=>U*(1-2*X*.72)*Math.sqrt(Math.max(0,1-(H/C)**2))*1+(X>.45?-2:0);T.grid(18,7,(H,B)=>{let j=(H-.5)*2*C*1.06,ot=1.075,pt=Z(Te(j,-C,C)),mt=U*1.1*Math.sqrt(Math.max(0,1-(j/C/1.07)**2)),q=ft(Math.min(pt,mt),mt,B);return k(j,q,Q(j*.99,q*.97,ot)+.25)},{out:()=>[E,v,y-20],col:(H,B)=>B<.12?Rt(w,.8):w,mat:p&&t.mk.sim?fs:yn});let Y=a&&!x?.95:1.75;if(T.tube([-1,-.7,-.35,0,.35,.7,1].map(H=>{let B=H*C*1.03,j=Z(Te(B,-C,C)*.995);return k(B,j,Q(B*.96,j*.96,1.09)+.7)}),H=>{let B=_>0?H:1-H;return[Y*(.45+.75*B),Y*.62]},{seg:7,n:20,col:b,mat:sn}),!a||x){let H=x?6:3;for(let B=0;B<H;B++){let j=x?ft(-.1,1,B/(H-1)):ft(.66,1,B/(H-1)),ot=_*j*C*1.02,pt=Z(Te(ot,-C,C)*.99),mt=(x?6.2:4.6)*(.65+.35*j),q=k(ot,pt,Q(ot*.96,pt*.96,1.09)+.8);T.tube([q,[q[0]+_*mt*(.25+j*.45),q[1]+mt*.45,q[2]+2.2],[q[0]+_*mt*(.4+j*.65),q[1]+mt*1.02,q[2]+2]],it=>.95*(1-it*.85),{seg:5,n:6,col:b,mat:sn})}}}let M=new Zt(T.build(),cd());M.castShadow=!1,o.add(M),this.lid=M}pose(t,e=0,n={}){let s=this.b,r=this.t+=t,a=this.a||(this.a={}),o=(B,j,ot=10)=>{let pt=a[B]===void 0?j:a[B];return a[B]=pt+(j-pt)*(1-Math.exp(-t*ot))};this.spd+=(e-this.spd)*(1-Math.exp(-t*9));let c=this.spd,l=At(2.2,4.6,c),f=At(.05,1,c);this.phase+=t*(c<.05?0:ft(5.2,10.6,l)*Math.min(1.25,Math.max(.35,c/ft(1.5,5,l))));let d=this.phase,h=Math.sin(d),u=Math.cos(d),g=ft(.52,.95,l)*f,m=n.mode||this.mode,x=Math.sin(r*1.7),p=-Math.abs(u)*.03*f*(1+l*1.3)+.012*f,w=.05*f+.17*l,T=(B,j,ot,pt)=>s[B].rotation.set(j,ot,pt),b=[h*g*.8,0,.07],P=[-h*g*.8,0,-.07],M=-.18-.95*l*f-.1*f-Math.max(0,-h)*.25*f,_=-.18-.95*l*f-.1*f-Math.max(0,h)*.25*f,E=h*g,v=-h*g,y=Math.max(0,-Math.sin(d-.95))*1.35*g+.04,C=Math.max(0,Math.sin(d-.95))*1.35*g+.04,U=0,F=h*.03*f,X=h*.12*f,k=0,G=0,Q=0,Z=[0,0];if(m==="idle"||m==="talk"){let B=1-f;F+=.045*B*Math.sin(r*.55),Z=[.035*B+.02*B*Math.sin(r*.55),-.035*B+.02*B*Math.sin(r*.55)],G=.16*B*Math.sin(r*.43)+.05*Math.sin(r*1.1)*B,Q=.05*B*Math.sin(r*.6+1),k=.02*x,b[2]+=.05*B+.012*x,P[2]-=.05*B+.012*x,m==="talk"&&(P[0]-=.7+.2*Math.sin(r*3.1),_=-1.5+.35*Math.sin(r*4.3))}else if(m==="poz"){let B=1-f,j=Math.floor(r/3.6)%3,ot=[[-.35,.95,-1.75,.08,-.12,-.2],[.05,.18,-.25,-.4,-.95,-1.8],[-.3,.85,-1.6,-.3,-.85,-1.6]][j];b=[o("a0",ot[0],6)*B,0,o("a1",ot[1],6)*B],M=o("a2",ot[2],6),P=[o("a3",ot[3],6)*B,0,o("a4",ot[4],6)*B],_=o("a5",ot[5],6),F=o("hz",[.09,-.09,.05][j],5),Z=[o("l0",[.02,.1,.06][j],5),o("l1",[-.1,-.02,-.06][j],5)],G=o("hy",[.28,-.28,0][j],4),Q=o("hz2",[.08,-.08,.1][j],4)}else if(m==="dans"){let B=r*5.6;p+=-.03+.025*Math.sin(B*2),F=.1*Math.sin(B),X=.25*Math.sin(B),b=[-1.1-.6*Math.sin(B),0,.5],P=[-1.1+.6*Math.sin(B),0,-.5],M=_=-1.25,E=.16*Math.sin(B),v=-.16*Math.sin(B),y=.15+.2*Math.max(0,Math.sin(B)),C=.15+.2*Math.max(0,-Math.sin(B)),Q=.1*Math.sin(B)}else if(m==="alkis"){let B=r*(5+this.blink*.2);p+=.03*Math.max(0,Math.sin(B)),b=[-2.7,0,.3+.16*Math.sin(B)],P=[-2.7,0,-.3-.16*Math.sin(B)],M=_=-.35-.2*Math.sin(B),k=-.12}else if(m==="sarki"){let B=r*3.2;F=.07*Math.sin(B),P=[-1.15,0,.35],_=-1.75,b=[-.9-.8*Math.max(0,Math.sin(B*.5)),0,.5+.4*Math.sin(B*.5)],M=-.5,k=-.08+.05*Math.sin(B),X=.18*Math.sin(B*.5),y=.1,C=.1}else m==="otur"?(E=v=1.5,y=C=1.45,b=[-.62,0,.1],P=[-.62,0,-.1],M=_=-.5,p-=0):m==="el"&&(P=[-2.75,0,-.35+.3*Math.sin(r*9)],_=-.35,Q=.08);let Y=n.peek||0;s[0].position.y=this.hy+p,T(0,w*.4+U,-X*.5,F),T(1,w*.3+.012*x,X*.55,-F*.7),T(2,w*.3+.012*x,X*.6,-F*.5),T(3,-w*.4,-X*.35+G*.4,0),T(4,-w*.5+k,-X*.3+G*.6+Y,Q),T(5,b[0],b[1],b[2]),T(6,M,0,0),T(7,0,0,-.05),T(8,P[0],P[1],P[2]),T(9,_,0,0),T(10,0,0,.05),T(11,-E,0,Z[0]-F),T(12,y,0,0),T(13,-y*.35+E*.3,0,0),T(14,-v,0,Z[1]-F),T(15,C,0,0),T(16,-C*.35+v*.3,0,0),(this.blink-=t)<0&&(this.blink=2+Math.random()*3.5);let H=this.blink<.13?Math.abs(this.blink-.065)/.065:1;for(let B of this.eyes)B.scale.y=B.userData.h*(.06+.94*H)}dispose(){this.mesh.geometry.dispose(),this.fg.traverse(t=>{t.isMesh&&t.geometry!==Bh&&t.geometry.dispose(),t.userData.own&&(t.material.map.dispose(),t.material.dispose())}),this.sk.dispose()}};var Ut=Math.PI,fe={night:{value:0},time:{value:0},sun:{value:new V(.5,.6,.3)},sunC:{value:new Vt("#fff")},top:{value:new Vt("#4d8fe0")},hor:{value:new Vt("#dfeaf6")},cloud:{value:new Vt("#ffffff")},fogC:{value:new Vt("#dfeaf6")},stars:{value:0}},Gh=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+17.1;a*=.5;}return s;}
`;function ec(i={}){let t=new En({vertexColors:!0,envMapIntensity:.8,...i});return t.onBeforeCompile=e=>{e.uniforms.uNight=fe.night,e.uniforms.uTime=fe.time,e.vertexShader=`attribute vec3 aM;attribute vec2 aU;varying vec3 vMt;varying vec2 vUq;varying vec3 vW;varying vec3 vWN;varying float vS;uniform float uTime;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMt=aM;vUq=aU;mat4 mm=modelMatrix;
 #ifdef USE_INSTANCING
 mm=modelMatrix*instanceMatrix;
 #endif
 vec3 io=(mm*vec4(0.,0.,0.,1.)).xyz;vS=fract(sin(dot(floor(io*3.1+.5),vec3(12.98,78.23,37.71)))*43758.54);vW=(mm*vec4(position,1.)).xyz;vWN=normalize(mat3(mm)*normal);
 if(aM.z>9.5&&aM.z<10.5){float a=uTime*1.3+vW.x*.35+vW.z*.28;transformed.x+=sin(a)*.05*aU.y;transformed.z+=cos(a*.83)*.045*aU.y;}`),e.fragmentShader=`varying vec3 vMt;varying vec2 vUq;varying vec3 vW;varying vec3 vWN;varying float vS;uniform float uNight;uniform float uTime;
`+Gh+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float ty=floor(vMt.z+.5),bump=0.;vec3 an=abs(vWN);vec2 q=an.y>.6?vW.xz:(an.x>an.z?vW.zy:vW.xy);float dz=length(fwidth(q));float near=clamp(1.-dz*7.,0.,1.),mid=clamp(1.-dz*1.6,0.,1.);
 if(ty==0.){float g=fbm(q*.55),st=n2(vec2(q.x*2.3,q.y*.22));diffuseColor.rgb*=.86+.2*g+.05*st;diffuseColor.rgb*=mix(1.,.94+.1*n2(q*9.),near);diffuseColor.rgb*=mix(.74,1.,smoothstep(0.,1.6,vW.y));}
 else if(ty==4.){vec2 k=q*vec2(1.25,2.5);k.x+=.5*mod(floor(k.y),2.);vec2 f=fract(k),c=floor(k);float j=min(min(f.x,1.-f.x)*1.6,min(f.y,1.-f.y));float ln=smoothstep(.02,.07,j);diffuseColor.rgb*=mix(.93,mix(.62,1.,ln)*(.88+.2*h1(c)),mid)*(.9+.16*fbm(q*.2));bump=ln*mid;}
 else if(ty==5.){diffuseColor.rgb*=.84+.24*fbm(q*.18)+mix(0.,.22*(n2(q*22.)-.5),near);float cr=abs(fbm(q*.32+3.)-.5);diffuseColor.rgb*=mix(1.,.8,(1.-smoothstep(0.,.006,cr))*near);}
 else if(ty==6.){vec2 k=q*vec2(1.1,2.1);k.x+=.5*mod(floor(k.y),2.);vec2 f=fract(k),c=floor(k);float ln=smoothstep(.015,.07,min(min(f.x,1.-f.x)*1.7,min(f.y,1.-f.y)));diffuseColor.rgb*=mix(.92,mix(.72,1.,ln)*(.82+.3*h1(c)),mid)*(.88+.22*fbm(q*.6));}
 else if(ty==7.){float k=q.y*5.;diffuseColor.rgb*=mix(.92,mix(.7,1.,smoothstep(.02,.12,fract(k)))*(.9+.16*h1(vec2(floor(k),3.))),mid)*(.92+.16*n2(vec2(q.x*.8,q.y*14.)));}
 else if(ty==8.){vec2 k=vec2((an.x>an.z?vW.z:vW.x)*3.2,vW.y*4.6);float r=abs(sin(k.x*3.14159));diffuseColor.rgb*=mix(.86,(.62+.46*r)*(.86+.26*h1(floor(k))),mid);}
 else if(ty==9.){diffuseColor.rgb*=.72+.5*fbm(q*.7)+mix(0.,.4*(n2(q*vec2(19.,17.))-.5),near);}
 else if(ty==10.){diffuseColor.rgb*=.7+.42*vUq.y+.25*(n2(vW.xz*2.2+vW.y)-.5);vec2 lq=an.y>.5?vW.xz:(an.x>an.z?vW.zy:vW.xy);diffuseColor.rgb*=mix(1.,.55+.95*n2(lq*7.)*(.6+.5*n2(lq*17.)),clamp(1.-dz*3.,0.,1.)*.85);}
 else if(ty==12.){vec2 k=q*vec2(.55,.4),f=fract(k),c=floor(k);float w=step(.12,f.x)*step(.2,f.y);diffuseColor.rgb*=mix(1.12,.72+.2*h1(c),w);}
 float lit=step(vS,.62)*uNight;if(ty==1.){diffuseColor.rgb*=mix(1.,.5,uNight);}
`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vMt.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vMt.y;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(ty==1.){float cur=smoothstep(.1,.5,abs(vUq.x-.5)*2.+.15*sin(vUq.y*20.));vec3 w=mix(vec3(1.,.72,.38),vec3(1.,.86,.66),fract(vS*7.3));if(fract(vS*13.7)>.93)w=vec3(.45,.65,1.);totalEmissiveRadiance+=w*lit*(.75+.5*fract(vS*31.))*mix(1.,.72,cur);}
 else if(ty==12.){vec2 k=q*vec2(.55,.4),f=fract(k),c=floor(k);totalEmissiveRadiance+=vec3(1.,.8,.5)*step(.12,f.x)*step(.2,f.y)*step(.62,h1(c+vS))*uNight*.8;}
 else if(ty==2.)totalEmissiveRadiance+=diffuseColor.rgb*(.12+3.4*uNight);
 else if(ty==3.)totalEmissiveRadiance+=diffuseColor.rgb*(.35+1.9*uNight);
 else if(ty==10.)totalEmissiveRadiance+=diffuseColor.rgb*.09*(1.-uNight);`)},t.customProgramCacheKey=()=>"gmw4"+(i.side||0),t}var Gn=[.86,0,0],hn=[.08,.3,1],Yi=[.4,0,2],Zs=[.4,0,3],jl=[.88,0,4],Lx=[.95,0,5],ne=[.9,0,6],Ge=[.7,0,7],Lo=[.82,0,8],Ys=[1,0,9],gs=[.8,0,10],Bt=[.6,0,11],Qe=[.32,.85,11],Ei=[.14,.1,11],Xn=[.24,1,11],Yn=[.9,0,11];function xe(i,t,e,n={}){let s=n.e||.32,r=f=>Math.sign(f)*Math.pow(Math.abs(f),s),a=n.nu||20,o=n.nv||10,c=n.taper||0,l=n.tz||0;return i.grid(a,o,(f,d)=>{let h=(f-.5)*2*Ut,u=(d-.5)*Ut,g=r(Math.cos(u))*r(Math.sin(h)),m=r(Math.sin(u)),x=r(Math.cos(u))*r(Math.cos(h)),p=1-c*(m+1)/2,w=[g*e[0]*p,m*e[1],x*e[2]*p+l*(m+1)/2];if(n.bend&&(w=n.bend(w,g,m,x)),n.ry){let T=Math.sin(n.ry),b=Math.cos(n.ry);w=[w[0]*b+w[2]*T,w[1],-w[0]*T+w[2]*b]}return[t[0]+w[0],t[1]+w[1],t[2]+w[2]]},{wrap:!0,out:()=>t,col:n.col||"#fff",mat:n.mat||Bt})}var ie=(i,t,e,n,s,r,a={})=>i.add(new we(a.r2===void 0?s:a.r2,s,r,a.n||16,1,!!a.open),{at:[t,e+r/2,n],col:a.col||"#fff",mat:a.mat||Bt,rot:a.rot||null}),Vh=(i,t,e,n,s,r={})=>i.add(new wr(s,r.n||28,14,0,2*Ut,0,Ut/2),{at:[t,e,n],s:[1,r.sy||1,1],col:r.col||"#8d9bb0",mat:r.mat||[.45,.5,11]});function Wh(){let i=new Ne({side:tn,depthWrite:!1,fog:!1,uniforms:{sun:fe.sun,sunC:fe.sunC,top:fe.top,hor:fe.hor,cl:fe.cloud,t:fe.time,st:fe.stars},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Gh+`varying vec3 d;uniform vec3 sun,sunC,top,hor,cl;uniform float t,st;void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.75,y),.62));float s=max(dot(v,normalize(sun)),0.);
 c+=sunC*(pow(s,6.)*.16+pow(s,48.)*.3)*(1.-st*.8);c+=sunC*smoothstep(.99955,.99985,s)*9.*step(-.06,sun.y);
 vec3 mo=normalize(vec3(-sun.x,max(.45,-sun.y),-sun.z));float mm=dot(v,mo);c+=vec3(.9,.94,1.)*st*(smoothstep(.99935,.9995,mm)*1.6+pow(max(mm,0.),220.)*.25);
 if(v.y>.015){vec2 p=v.xz/(v.y+.16)*1.25+vec2(t*.006,t*.002);float f=fbm(p*1.1+fbm(p*.7)*.9);float a=smoothstep(.47,.78,f)*smoothstep(.015,.2,v.y);float lt=smoothstep(.45,.95,fbm(p*1.1+normalize(sun).xz*.16+fbm(p*.7)*.9));vec3 cc=mix(cl*1.06,cl*.74+hor*.08,lt);c=mix(c,cc,a*.9);
 vec2 g=floor(v.xz/(v.y+.35)*150.);float h=h1(g);c+=vec3(.9,.95,1.)*st*step(.9965,h)*(1.-a)*(.55+.45*sin(t*2.+h*900.))*1.2;}
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),t=new Zt(new wr(900,32,20),i);return t.frustumCulled=!1,t.renderOrder=-10,t}var tc=[[0,"#0a1236","#26305e","#2b3568","#8fa8ff",.05],[5,"#121a48","#45406f","#4a4678","#9fb0ff",.08],[6.4,"#4a6fc0","#f7b38a","#f4c3a8","#ffb27a",1.3],[8,"#4a93e6","#d3e4f4","#ffffff","#fff0d8",2.5],[13,"#3f8ce4","#cfe4f6","#ffffff","#fff6e8",3.1],[16.5,"#4a8fe0","#f2e2cb","#fff4e6","#ffe2b4",2.9],[18.2,"#4f74c4","#ffb27c","#ffd0ae","#ffab66",2.3],[19.3,"#3a4796","#f28a7c","#c98aa8","#ff8458",.9],[20.4,"#141c50","#4d4580","#3d3c70","#93a6ff",.1],[24,"#0a1236","#26305e","#2b3568","#8fa8ff",.05]],Do=new Vt,Dx=new Vt;function nc(i,t){let e=0;for(;e<tc.length-2&&i>=tc[e+1][0];)e++;let n=tc[e],s=tc[e+1],r=Te((i-n[0])/(s[0]-n[0])),a=(f,d)=>d.copy(Do.set(n[f])).lerp(Dx.set(s[f]),r);a(1,fe.top.value),a(2,fe.hor.value),a(3,fe.cloud.value),a(4,fe.sunC.value);let o=ft(n[5],s[5],r),c=(i-6)/13.6*Ut;fe.sun.value.set(-Math.cos(c)*-.72,Math.sin(c)*.86,.5).normalize();let l=i<12?1-At(5.4,6.9,i):At(18.7,20.1,i);if(fe.night.value=l,fe.stars.value=l,fe.fogC.value.copy(fe.hor.value).lerp(Do.set("#8fb6e0"),.18*(1-l)),t){let f=fe.sun.value.clone();f.y<.13&&(l>.5?f.set(-f.x,.75,.42):f.y=.13),t.dir.copy(f.normalize()),t.sun.color.copy(fe.sunC.value),t.sun.intensity=ft(o,.62,l),t.hemi.color.copy(fe.top.value).lerp(Do.set("#ffffff"),.42),t.hemi.groundColor.copy(fe.hor.value).multiplyScalar(.62).lerp(Do.set("#6b5a62"),.35),t.hemi.intensity=ft(.95,.75,l),t.scene.fog.color.copy(fe.fogC.value),t.scene.environmentIntensity=ft(.62,.38,l)}}function Ux(i,t=760,e=1500){let n=new vi(t,e,110,150);n.rotateX(-Ut/2),n.translate(i+t/2,0,0);{let a=n.attributes.position;for(let o=0;o<a.count;o++){let c=(a.getX(o)-i)/t;a.setX(o,i+t*Math.pow(c,1.7));let l=a.getZ(o)/(e/2);a.setZ(o,Math.sign(l)*Math.pow(Math.abs(l),1.7)*e/2)}}let s=new Ne({uniforms:{t:fe.time,sun:fe.sun,sunC:fe.sunC,top:fe.top,hor:fe.hor,fogC:fe.fogC,night:fe.night,sx:{value:i},isl:{value:new ge(0,0,0,0)},boat:{value:[new ge(0,0,1,0),new ge(0,0,1,0),new ge(0,0,1,0)]}},vertexShader:`uniform float t;varying vec3 w;varying float hgt;vec3 wv(vec2 p,vec2 d,float L,float A,float s){float k=6.28318/L,f=k*(dot(d,p)-s*t);return vec3(d.x*A*.8*cos(f),A*sin(f),d.y*A*.8*cos(f));}
 void main(){vec3 p=position;vec3 o=wv(p.xz,normalize(vec2(.8,.6)),17.,.17,2.6)+wv(p.xz,normalize(vec2(-.5,.85)),9.,.09,2.1)+wv(p.xz,normalize(vec2(.95,-.3)),5.2,.05,1.7);float k=smoothstep(0.,14.,p.x-${i.toFixed(1)});p+=o*k;hgt=o.y*k;w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Gh+`uniform float t,night,sx;uniform vec3 sun,sunC,top,hor,fogC;uniform vec4 isl;uniform vec4 boat[3];varying vec3 w;varying float hgt;
 float hh(vec2 p){return fbm(p*.42+vec2(t*.22,t*.13))*.62+fbm(p*1.35-vec2(t*.3,-t*.21))*.3+n2(p*4.2+t*.9)*.07;}
 void main(){vec3 V=cameraPosition-w;float D=length(V);V/=D;float e=.12+D*.0022;vec2 p=w.xz;float h=hh(p),hx=hh(p+vec2(e,0.)),hz=hh(p+vec2(0.,e));float am=mix(1.05,.34,smoothstep(10.,240.,D));vec3 N=normalize(vec3(-(hx-h)/e*am,1.,-(hz-h)/e*am));
 vec3 R=reflect(-V,N);R.y=abs(R.y);vec3 sky=mix(hor,top,pow(smoothstep(0.,.75,R.y),.62));float F=.03+.97*pow(1.-max(dot(N,V),0.),5.);
 vec3 deep=mix(vec3(.012,.115,.19),vec3(.004,.014,.04),night),shal=mix(vec3(.05,.42,.44),vec3(.01,.05,.09),night);float sh=w.x-sx;float ss1=1.-smoothstep(0.,24.,sh);vec3 body=mix(deep,shal,clamp(ss1*.7+.32*smoothstep(-.1,.3,hgt)+.2*h,0.,1.));body+=shal*.22*pow(max(dot(V,-normalize(sun)),0.),3.);
 vec3 c=mix(body,sky*.94,clamp(F,0.,1.));vec3 H=normalize(normalize(sun)+V);float sp=pow(max(dot(N,H),0.),380.);c+=sunC*sp*3.6*step(0.,sun.y)*(1.-night*.8);c+=sunC*pow(max(dot(N,H),0.),40.)*.09*(1.-night);
 float fo=0.;float ed=sh+.7*sin(t*.8+w.z*.25)+1.6*(fbm(p*.9+t*.1)-.5);fo+=(1.-smoothstep(.2,1.7,ed))*.85;fo+=smoothstep(.1,.24,hgt)*smoothstep(.55,.75,fbm(p*1.7+t*.25))*.34*(1.-smoothstep(60.,220.,D));
 float di=length(p-isl.xy)-isl.z;fo+=(1.-smoothstep(0.,1.8,di+.8*sin(t+p.x)))*.75*step(.1,isl.z);
 for(int i=0;i<3;i++){vec4 b=boat[i];vec2 q=p-b.xy;float al=dot(q,vec2(b.z,b.w)),la=abs(dot(q,vec2(-b.w,b.z)));if(al<3.&&al>-95.){float wd=2.2+(-al)*.12;float k=(1.-smoothstep(wd*.55,wd,la))*smoothstep(-95.,-8.,al);fo+=k*smoothstep(.34,.72,fbm(p*vec2(1.1)+t*.35))*.95;float v=abs(la-(3.-al*.24));fo+=(1.-smoothstep(0.,1.1,v))*smoothstep(-70.,-6.,al)*.5;}}
 c=mix(c,mix(vec3(.95,.98,1.),vec3(.16,.2,.32),night),clamp(fo,0.,.92));
 if(night>.02){float gl=pow(n2(vec2(w.z*.16,w.x*.012+N.x*1.2)),9.)*smoothstep(26.,200.,w.x-sx);c+=vec3(1.,.7,.35)*gl*night*1.7;}
 float f=1.-exp(-pow(D*.00135,1.55));c=mix(c,fogC,clamp(f,0.,1.));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),r=new Zt(n,s);return r.frustumCulled=!1,r}var _d=new he,Nx=new ai,Fx=new V,Ox=new V,zx=new Pn,Wn=class{constructor(){this.L=[]}add(t,e,n,s=0,r=1,a=null){this.L.push([t,e,n,s,r,a])}mesh(t,e,n=!0){if(!this.L.length)return new _n;let s=new Ls(t,e,this.L.length);return this.L.forEach(([r,a,o,c,l,f],d)=>{let h=Array.isArray(l)?l:[l,l,l];_d.compose(Fx.set(r,a,o),Nx.setFromEuler(zx.set(0,c,0)),Ox.set(...h)),s.setMatrixAt(d,_d),f&&s.setColorAt(d,Do.set(f))}),s.castShadow=n,s.receiveShadow=!0,s.computeBoundingSphere(),s}},Xh=["#ffffff","#2f3b57","#d9374a","#9aa4b2","#2c2c34","#3f7fbf","#4c9a78","#e9dcc3"];function qh(i,t={}){let e=new pe,n="#1c2836",s=2.05,r=.86;if(xe(e,[0,.56,0],[r,.33,s],{e:.36,col:i,mat:Ei,nu:36,nv:14,bend:(a,o,c,l)=>(c>.2&&(a[1]-=.13*Math.pow(Math.max(0,l),3)+.07*Math.pow(Math.max(0,-l),4)),a)}),t.cab!==!1){xe(e,[0,1.02,-.22],[r*.86,.36,1.12],{e:.42,taper:.2,col:n,mat:[.05,.55,11],nu:28,nv:12}),xe(e,[0,1.36,-.24],[r*.68,.055,.78],{e:.5,col:i,mat:Ei});for(let a of[-1,1])for(let o of[-.86,.02,.66])e.box(a*r*.78,1.06,o-.1,.05,.56,.07,{col:i,mat:Ei,rot:[o>.5?-.6:o<-.5?.42:0,0,a*.22]})}else{e.grid(12,4,(a,o)=>[(a-.5)*1.5*(1-.1*o),.86+o*.4,.62-o*.26-Math.abs(a-.5)*.25],{col:"#9fc6dc",mat:[.03,.3,11],out:()=>[0,.8,-1]}),xe(e,[0,.86,-.2],[r*.74,.07,.85],{e:.3,col:"#5a2c3c",mat:Yn});for(let a of[-1,1])xe(e,[a*.36,.9,-.12],[.28,.13,.28],{e:.4,col:"#fff2e6",mat:Yn}),xe(e,[a*.36,1.12,-.42],[.28,.3,.08],{e:.4,col:"#fff2e6",mat:Yn});xe(e,[0,.95,-1.15],[r*.7,.1,.28],{e:.5,col:"#fff2e6",mat:Yn}),e.add(new dn(.17,.024,8,20),{at:[.36,1.05,.32],rot:[-.5,0,0],col:"#2a2230",mat:Yn})}for(let a of[-1,1]){for(let o of[1.28,-1.28])e.add(new we(.34,.34,.24,22),{at:[a*.78,.34,o],rot:[0,0,Ut/2],col:"#17161c",mat:Yn}),e.add(new we(.2,.2,.26,14),{at:[a*.785,.34,o],rot:[0,0,Ut/2],col:"#d5dbe4",mat:Qe}),e.add(new dn(.4,.05,6,16,Ut),{at:[a*.84,.36,o],rot:[0,Ut/2,0],col:Rt(i,.72),mat:Bt});e.ell([a*.56,.62,1.98],[.17,.12,.08],{col:"#fff6dc",mat:Yi}),e.box(a*.62,.66,-2.02,.26,.12,.06,{col:"#e0202c",mat:Yi}),e.box(a*.94,.98,.52,.14,.1,.07,{col:i,mat:Ei}),e.box(a*.872,.68,-.1,.02,.03,.18,{col:"#d5dbe4",mat:Qe})}if(e.box(0,.4,2.04,1.1,.1,.06,{col:"#23232b",mat:Yn}),e.box(0,.42,2.07,.42,.1,.02,{col:"#ffffff",mat:Bt}),e.box(0,.45,-2.06,.42,.1,.02,{col:"#ffffff",mat:Bt}),e.box(0,.27,0,1.6,.1,3.9,{col:"#202028",mat:Yn}),t.taxi){xe(e,[0,1.48,-.2],[.26,.09,.1],{e:.4,col:"#fff3b0",mat:Yi});for(let a=0;a<14;a++)for(let o of[-1,1])e.box(o*.872,.76+a%2*.05,-1+a*.15,.012,.05,.075,{col:"#16151a",mat:Bt})}return e.build()}function Yh(){let i=new pe,t=e=>4.3*Math.pow(Math.max(0,1-Math.pow(Math.abs(e)/21,3.2)),.55);i.grid(60,7,(e,n)=>{let s=e<.5?1:-1,r=e<.5?e*2:2-e*2,a=ft(-21,21,r),o=ft(-1.2,2.3+.9*Math.pow(Math.abs(a)/21,2.4),n);return[a*(.93+.07*n),o,s*t(a)*(.72+.28*Math.pow(n,.5))]},{wrap:!0,out:()=>[0,0,0],col:(e,n)=>n<.34?"#7a2030":n<.82?"#f6f4ee":"#f2b532",mat:Bt}),i.grid(40,2,(e,n)=>{let s=ft(-20,20,e);return[s,2.35+.8*Math.pow(Math.abs(s)/21,2.4),(n-.5)*2*t(s)]},{out:()=>[0,-9,0],col:"#b98d5a",mat:Ge}),xe(i,[0,3.75,0],[14,1.35,3.4],{e:.16,col:"#fbfaf4",mat:Bt,nu:32}),xe(i,[-.6,6.3,0],[11,1.15,3.1],{e:.16,col:"#fbfaf4",mat:Bt,nu:32});for(let e of[5.15,7.5])xe(i,[-.4,e,0],[e<6?14.6:11.7,.1,3.9],{e:.2,col:"#f2b532",mat:Bt});for(let e=0;e<17;e++)for(let n of[-1,1])i.box(-12.6+e*1.58,3.85,n*3.42,1.1,.95,.05,{col:"#4e7186",mat:hn});for(let e=0;e<13;e++)for(let n of[-1,1])i.box(-10.2+e*1.56,6.4,n*3.12,1.1,.85,.05,{col:"#4e7186",mat:hn});xe(i,[8.2,8.4,0],[1.7,.95,2],{e:.2,col:"#fbfaf4",mat:Bt}),i.box(9.5,8.55,0,.7,.7,3.2,{col:"#4e7186",mat:hn}),ie(i,-1.5,7.5,0,1.15,3.6,{r2:.98,n:22,col:"#f2b532"}),ie(i,-1.5,10.1,0,1.04,.8,{r2:1,n:22,col:"#1f2230"}),ie(i,-1.5,9.3,0,1.06,.5,{r2:1.04,n:22,col:"#d02a35"}),ie(i,10.4,7.5,0,.07,5.5,{col:"#ffffff"}),ie(i,-9.8,7.5,0,.07,4,{col:"#ffffff"}),i.grid(10,5,(e,n)=>[-9.8-e*2.2,10.2+n*1.3,.18*Math.sin(e*6)],{col:"#d8202c",mat:Bt});for(let e=0;e<22;e++)for(let n of[-1,1])ie(i,-11.4+e*1.04,7.6,n*3.7,.03,.9,{n:5,col:"#ffffff"});for(let e of[-1,1])for(let n of[8.05,8.5])i.box(-.4,n,e*3.7,22.6,.05,.05,{col:"#ffffff",mat:Bt});for(let e of[-1,1])for(let n of[-7,0,7])i.add(new dn(.36,.12,8,18),{at:[n,4.95,e*3.95],col:n?"#ff6a3a":"#ffffff",mat:Bt});return i.build()}function yd(i){let t=new pe;return t.grid(28,5,(e,n)=>{let s=e<.5?1:-1,r=e<.5?e*2:2-e*2,a=ft(-3,3,r);return[a,ft(-.35,.75+.35*Math.pow(Math.max(0,a/3),2),n),s*1.05*Math.pow(Math.max(0,1-Math.pow(Math.abs(a)/3,2.6)),.6)*(.6+.4*n)]},{wrap:!0,out:()=>[0,.2,0],col:(e,n)=>n>.75?"#ffffff":i,mat:Bt}),t.box(0,.45,0,4.6,.05,1.5,{col:"#b98d5a",mat:Ge}),xe(t,[-.7,1.15,0],[.8,.65,.6],{e:.25,col:"#ffffff",mat:Bt}),t.box(-.1,1.3,0,.45,.45,1,{col:"#4e7186",mat:hn}),ie(t,1,.5,0,.04,2.6,{col:"#e9e2d2"}),t.build()}function Md(){let i=new pe;xe(i,[0,.95,0],[1.1,.55,3.9],{e:.2,col:"#c5222f",mat:Ei,nu:28}),xe(i,[0,2.05,0],[1.06,.62,3.8],{e:.18,col:"#f7ecd2",mat:Ei,nu:28}),xe(i,[0,2.85,0],[1.12,.16,4],{e:.3,col:"#e9dfc6",mat:Bt}),xe(i,[0,3.08,0],[.7,.12,3],{e:.3,col:"#c5222f",mat:Bt});for(let t=0;t<6;t++)for(let e of[-1,1])i.box(e*1.07,2.1,-2.9+t*1.16,.05,.8,.92,{col:"#54788c",mat:hn});for(let t of[-1,1])i.box(0,2.1,t*3.8,1.6,.8,.08,{col:"#54788c",mat:hn}),i.ell([0,1.15,t*3.94],[.17,.17,.08],{col:"#fff1c4",mat:Yi}),i.box(0,2.68,t*3.96,1.3,.26,.06,{col:"#1c1c24",mat:Bt});i.box(0,.35,0,1.5,.35,5,{col:"#1d1d25",mat:Yn});for(let t=0;t<14;t++)for(let e of[-1,1])i.box(e*1.11,.95,-3.2+t*.49,.02,.06,.3,{col:qn,mat:Xn});return ie(i,0,3.2,0,.04,2.2,{col:"#22222a",rot:[.35,0,0]}),i.build()}var qn="#f2b740";function Bx(i,t){let e=new pe,n=pn(i*77+5);if(i===2)return ie(e,0,0,0,.16,1.2,{col:"#6a4c38",mat:Ge,n:7}),e.grid(12,14,(a,o)=>{let c=a*2*Ut,l=.92*Math.sin(Ut*Math.pow(o,.62))*(1+.12*Math.sin(c*5+o*17));return[Math.sin(c)*l,.7+o*7,Math.cos(c)*l]},{wrap:!0,out:a=>[0,a[1],0],col:(a,o)=>Vn("#1f4f38","#3f7d4c",o),mat:gs}),e.build();let s=i===0?["#3c7d3c","#7dbb52"]:i===1?["#d84a90","#ffa4cf"]:["#4d8a3a","#a9cf5c"];e.tube([[0,0,0],[.06,1.3,.03],[-.04,2.6,0]],a=>.21*(1.2-.6*a),{seg:8,n:6,col:"#77604c",mat:Ge});for(let a=0;a<4;a++){let o=a*1.7;e.tube([[0,2.1,0],[Math.sin(o)*.7,3,Math.cos(o)*.7],[Math.sin(o)*1.2,3.8,Math.cos(o)*1.2]],c=>.1*(1-.7*c),{seg:5,n:5,col:"#77604c",mat:Ge})}let r=t?9:16;for(let a=0;a<r;a++){let o=a*2.4,c=3.1+a/r*2.3+n()*.4,l=(a<r-3?1.35:.5)*(.55+n()*.6),f=(1.05+n()*.35)*(a>r-4?.86:1),d=Math.sin(o)*l,h=Math.cos(o)*l,u=e.u.length,g=n()*9;e.grid(t?8:11,t?6:8,(m,x)=>{let p=m*2*Ut,w=x*Ut,T=f*(1+.13*Math.sin(p*3+g)*Math.sin(w*4+g)+.09*Math.sin(p*7+w*5));return[d+Math.sin(w)*Math.sin(p)*T,c-Math.cos(w)*T*.82,h+Math.sin(w)*Math.cos(p)*T]},{wrap:!0,out:()=>[d,c,h],col:(m,x,p)=>Vn(s[0],s[1],Te((p[1]-2.6)/3.4)*.8+n()*.2),mat:gs});for(let m=u;m<e.u.length;m+=2)e.u[m+1]=Te((e.p[m/2*3+1]-2)/4)}return e.build()}function kx(){let i=new pe;ie(i,0,0,0,.16,.5,{r2:.11,n:10,col:"#23303a",mat:Qe}),ie(i,0,.5,0,.055,3.7,{n:8,col:"#23303a",mat:Qe});for(let t of[-1,1])i.tube([[0,3.7,0],[t*.35,4.15,0],[t*.68,3.95,0]],.032,{seg:6,n:9,col:"#23303a",mat:Qe}),ie(i,t*.68,3.46,0,.11,.4,{r2:.17,n:6,col:"#ffe2a6",mat:Yi}),i.add(new un(.24,.2,6),{at:[t*.68,3.96,0],col:"#23303a",mat:Qe});return i.ell([0,4.28,0],[.07,.12,.07],{nu:7,nv:5,col:"#23303a",mat:Qe}),i.build()}function Vx(){let i=new pe;for(let t=0;t<4;t++)i.box(0,.46,-.2+t*.13,1.7,.045,.1,{col:"#a8703f",mat:Ge});for(let t=0;t<3;t++)i.box(0,.62+t*.14,-.28-t*.03,1.7,.1,.04,{col:"#a8703f",mat:Ge});for(let t of[-1,1])i.box(t*.7,.23,0,.06,.46,.5,{col:"#23303a",mat:Qe}),i.box(t*.7,.7,-.29,.06,.55,.05,{col:"#23303a",mat:Qe});return i.build()}function bd(){let i=new pe;return i.ell([0,0,0],[.09,.08,.26],{nu:10,nv:7,col:"#ffffff"}),i.ell([0,.05,.25],[.06,.06,.08],{nu:8,nv:6,col:"#ffffff"}),i.add(new un(.022,.09,5),{at:[0,.04,.35],rot:[Ut/2,0,0],col:"#f5a623"}),[i.build(),(()=>{let t=new pe;return t.grid(8,3,(e,n)=>[e*.78,.1*Math.sin(e*2.6)-.02,(n-.5)*ft(.24,.05,e)-.12*e*e],{col:e=>e>.8?"#22242c":e>.3?"#c4ccd6":"#ffffff",mat:Bt}),t.build()})()]}var Hh=[24,-42,-102],Hx=[12,10,10],vd=[-110,-40,35,105],$s=[[-150,-107],[-97,-47],[-37,18]],ms=[[-165,-114.5],[-105.5,-44.5],[-35.5,30.5],[39.5,100.5],[109.5,165]],Uo=class{constructor(t,e){this.S=t,this.cfg=e,this.root=new _n,t.add(this.root),this.col=[],this.mat=ec(),this.mat2=ec({side:cn}),this.anim=[],this.lamps=[],this.map=[],this.V={},this.R=pn(e.seed||7),this.coast=e.coast!==!1,this.build()}wall(t,e,n,s,r=9){this.col.push([Math.min(t,n),Math.min(e,s),Math.max(t,n),Math.max(e,s),r])}mesh(t,e,n=!0){let s=new Zt(t.build?t.build():t,e||this.mat);return s.castShadow=n,s.receiveShadow=!0,this.root.add(s),s}build(){let t=this.cfg,e=new pe,n=this.R,s=42,r=t.pal,a=this.I={win:new Wn,win2:new Wn,tr0:new Wn,tr1:new Wn,tr2:new Wn,lamp:new Wn,bench:new Wn,pot:new Wn,far:new Wn};e.box(-59,-.5,0,202,1,360,{col:"#5b5e68",mat:Lx});let o=(f,d,h,u,g="#c9bda9",m=jl)=>{let x=h-f,p=u-d;e.box((f+h)/2,.07,(d+u)/2,x-.24,.18,p-.24,{col:g,mat:m});for(let[w,T,b,P]of[[(f+h)/2,d+.12,x,.24],[(f+h)/2,u-.12,x,.24],[f+.12,(d+u)/2,.24,p-.48],[h-.12,(d+u)/2,.24,p-.48]])e.box(w,.075,T,b,.19,P,{col:"#e2dccf",mat:ne})};this.slabY=.16,this.gr=[];for(let[f,d]of $s)for(let[h,u]of ms){let g=[f-2,h-2,d+(d===18?1.4:2),u+2];o(...g),this.gr.push(g),this.map.push(g)}this.gr.push([30,-172,42,172],[42,-3.7,58.5,3.7]),Hh.forEach((f,d)=>{for(let h=-172;h<172;h+=5.2)vd.some(u=>Math.abs(u-h)<9)||e.box(f,.012,h,.16,.02,2.4,{col:"#f4f1e6",mat:Bt})}),vd.forEach(f=>{for(let d=-104;d<17;d+=5.2)Hh.some((h,u)=>Math.abs(h-d)<10)||e.box(d,.012,f,2.4,.02,.16,{col:"#f4f1e6",mat:Bt});Hh.forEach((d,h)=>{let u=Hx[h];for(let g=0;g<7;g++){let m=(g-3)*1.18;for(let x of[-1,1])e.box(d+m*(u/14),.013,f+x*3.9,.45,.02,2.2,{col:"#fbf8ee",mat:Bt}),h===0&&x>0||e.box(d+x*(u/2-1),.013,f+(g-3)*.68,2.2,.02,.4,{col:"#fbf8ee",mat:Bt})}})}),this.promenade(e,a,o),this.square(e,a),this.shopsRow(e,a),this.southRow(e,a),this.quarter(e,a),this.fillers(e,a),this.ring(e,a),this.coast&&(this.sea(),t.bridge&&this.bridge(),t.islet&&this.islet()),this.far(),this.wall(-400,-400,-149,400),this.wall(-400,-400,400,-164),this.wall(-400,164,400,400),this.coast||this.wall(42,-400,400,400),this.mesh(e);let c=this.mat;{let f=new pe,d="#fbf7ee";f.box(0,0,.02,1.18,1.72,.1,{col:d,mat:Bt}),f.grid(1,1,(u,g)=>[(u-.5)*.96,(g-.5)*1.5,.085],{col:"#5f8197",mat:hn}),f.box(0,0,.095,.05,1.5,.03,{col:d,mat:Bt}),f.box(0,.22,.095,.96,.05,.03,{col:d,mat:Bt}),f.box(0,-.92,.1,1.36,.1,.24,{col:"#ece4d6",mat:ne}),f.box(0,.95,.07,1.34,.13,.18,{col:"#ece4d6",mat:ne}),this.root.add(a.win.mesh(f.build(),c,!1));let h=new pe;h.box(0,0,.02,1.3,2.1,.1,{col:"#54453c",mat:Ge}),h.grid(1,1,(u,g)=>[(u-.5)*1.08,(g-.5)*1.86,.085],{col:"#5f8197",mat:hn}),h.box(0,0,.095,.06,1.86,.03,{col:"#54453c",mat:Bt}),h.box(0,-1.12,.42,1.7,.09,.86,{col:"#e6ded0",mat:ne});for(let u=0;u<8;u++)h.box(-.77+u*.22,-.72,.82,.03,.72,.03,{col:"#23262e",mat:Qe});for(let u of[-1,1])for(let g=0;g<3;g++)h.box(u*.79,-.72,.22+g*.25,.03,.72,.03,{col:"#23262e",mat:Qe});h.box(0,-.35,.82,1.66,.05,.05,{col:"#23262e",mat:Qe});for(let u of[-1,1])h.box(u*.8,-.35,.45,.05,.05,.78,{col:"#23262e",mat:Qe});for(let u=0;u<4;u++)h.ell([-.55+u*.37,-.6,.95],[.17,.14,.14],{nu:6,nv:4,col:["#e8406a","#ff8fc8","#4c9a5a","#ffd23f"][u],mat:gs});this.root.add(a.win2.mesh(h.build(),c,!1))}let l=t.low;[["tr0",0],["tr1",1],["tr2",2]].forEach(([f,d])=>this.root.add(a[f].mesh(Bx(d,l),c))),this.root.add(a.lamp.mesh(kx(),c),a.bench.mesh(Vx(),c));{let f=new pe;f.grid(12,4,(d,h)=>{let u=d*2*Ut,g=[.24,.33,.36,.3,.01][Math.round(h*4)];return[Math.sin(u)*g,[0,.4,.5,.5,.44][Math.round(h*4)],Math.cos(u)*g]},{wrap:!0,out:()=>[0,.25,0],col:"#c06a45",mat:Gn});for(let d=0;d<9;d++){let h=d*2.4;f.ell([Math.sin(h)*.2,.62+d%3*.1,Math.cos(h)*.2],[.17,.16,.17],{nu:7,nv:5,col:d%3?"#4c8f4a":["#ff6fa8","#ffd23f","#ffffff"][d%9/3|0],mat:gs})}this.root.add(a.pot.mesh(f.build(),c))}{let f=new vi(1,1);f.rotateX(-Ut/2);let d=this.pool=new Ne({transparent:!0,depthWrite:!1,blending:bi,uniforms:{n:fe.night},vertexShader:"varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"uniform float n;varying vec2 u;void main(){float d=length(u)*2.;gl_FragColor=vec4(vec3(1.,.66,.32)*pow(max(0.,1.-d),1.7)*.55*n,1.);}"}),h=new Wn;for(let[g,,m]of this.lamps)h.add(g,.2,m,0,11);let u=h.mesh(f,d,!1);u.receiveShadow=!1,u.renderOrder=3,this.root.add(u)}this.root.updateMatrixWorld(!0)}ground(t,e){for(let n of this.gr)if(t>n[0]&&t<n[2]&&e>n[1]&&e<n[3])return .16;return 0}tree(t,e,n,s=1){this.I["tr"+t].add(e,this.slabY,n,this.R()*6,s*(.85+this.R()*.35)),this.col.push([e-.28,n-.28,e+.28,n+.28,3])}lamp(t,e,n=0){this.I.lamp.add(t,this.slabY,e,n),this.lamps.push([t,3.6,e]),this.col.push([t-.16,e-.16,t+.16,e+.16,3])}bench(t,e,n){this.I.bench.add(t,this.slabY,e,n);let s=Math.abs(Math.cos(n))>.7;this.col.push([t-(s?.8:.3),e-(s?.3:.8),t+(s?.8:.3),e+(s?.3:.8),.9])}house(t,e,n,s,r,a,o,c={}){let l=this.R,f=this.I,d=3.3,h=c.g0||4,u=h+(a-1)*d,g=s-e,m=r-n,x=(e+s)/2,p=(n+r)/2,w=this.slabY,T=c.wood,b=T?Ge:c.stone?ne:Gn,P="#efe7d8";t.box(x,w+u/2,p,g,u,m,{col:o,mat:b}),t.box(x,w+.35,p,g+.16,.7,m+.16,{col:Rt(o,.6),mat:ne}),t.box(x,w+h-.12,p,g+.26,.24,m+.26,{col:P,mat:ne}),t.box(x,w+u-.1,p,g+.5,.34,m+.5,{col:P,mat:ne}),t.box(x,w+u+.16,p,g+.8,.16,m+.8,{col:Rt(P,.92),mat:ne}),this.wall(e,n,s,r,u),this.map.push([e,n,s,r,1]);let M=c.faces||"nsew";for(let _ of M){let E=_==="n"||_==="s",v=E?g:m,y=Math.max(1,Math.floor((v-1)/2.35)),C=v/y,U={s:0,n:Ut,e:Ut/2,w:-Ut/2}[_],F=_==="e"?s:e,X=_==="s"?r:n,k=(H,B)=>E?[e+H,X+(_==="s"?B:-B)]:[F+(_==="e"?B:-B),n+H],G=!c.plain&&l()<.5,Q=c.cumba&&E&&v>6,Z=-1,Y=-1;if(Q){let H=Math.min(3.2,v*.42);Z=v/2-H/2,Y=v/2+H/2;let[B,j]=k(v/2,.5);t.box(B,w+h+(u-h)/2,j,H,u-h-.4,1,{col:Rt(o,1.12),mat:b});for(let mt of[-1,1]){let[q,it]=k(v/2+mt*(H/2-.3),.35);t.box(q,w+h-.3,it,.2,.5,.6,{col:P,mat:Bt})}let[ot,pt]=k(v/2,.6);t.box(ot,w+u-.3,pt,H+.3,.2,1.4,{col:P,mat:Bt})}for(let H=1;H<a;H++)for(let B=0;B<y;B++){let j=(B+.5)*C,ot=w+h+(H-.5)*d+.05,pt=j>Z&&j<Y,[mt,q]=k(j,pt?1:0);(G&&!pt&&(B+H)%2===0&&!T?f.win2:f.win).add(mt,ot,q,U)}if(c.shop&&M.indexOf(_)<(c.sf||1)){let H=Math.max(1,Math.round(v/4.6)),B=v/H;for(let j=0;j<H;j++){let ot=(j+.5)*B,pt=c.sc||["#e8406a","#2f8f7a","#f2a03d","#3f6fc0","#8b5cc7","#d9584a"][Math.floor(l()*6)];this.front(t,k,E,ot,B-.5,h,pt,w,_)}}else for(let H=0;H<y;H++){let B=(H+.5)*C,[j,ot]=k(B,0);if(H===y>>1&&!c.nodoor){let[pt,mt]=k(B,.05);t.box(pt,w+1.3,mt,E?1.3:.14,2.6,E?.14:1.3,{col:"#5c3b2c",mat:Ge});let[q,it]=k(B,.4);t.box(q,w+2.8,it,E?1.7:.8,.1,E?.8:1.7,{col:P,mat:Bt})}else f.win.add(j,w+1.95,ot,U)}}if(c.roof==="flat"){t.box(x,w+u+.5,p,g-.2,.5,m-.2,{col:Rt(o,.9),mat:Gn});for(let _=0;_<2;_++){let E=ft(e+1.4,s-1.4,l()),v=ft(n+1.4,r-1.4,l());ie(t,E,w+u+.7,v,.5,1.2,{n:12,col:"#dfe5ea",mat:Bt})}}else{let _=c.rh||Math.min(g,m)*.24,E=.62,v=e-E,y=s+E,C=n-E,U=r+E,F=w+u+.2,X=c.rc||"#c0593a",k=g>m,G=k?[v+(m+E*2)/2,p]:[x,C+(g+E*2)/2],Q=k?[y-(m+E*2)/2,p]:[x,U-(g+E*2)/2],Z=(B,j,ot,pt)=>t.grid(1,1,(mt,q)=>q<.5?mt<.5?B:j:mt<.5?pt:ot,{col:X,mat:Lo,out:()=>[x,F-3,p]}),Y=[G[0],F+_,G[1]],H=[Q[0],F+_,Q[1]];k?(Z([v,F,U],[y,F,U],H,Y),Z([y,F,C],[v,F,C],Y,H),Z([v,F,C],[v,F,U],Y,Y),Z([y,F,U],[y,F,C],H,H)):(Z([y,F,U],[y,F,C],Y,H),Z([v,F,C],[v,F,U],H,Y),Z([v,F,C],[y,F,C],Y,Y),Z([y,F,U],[v,F,U],H,H)),t.box(ft(e,s,.3),F+_*.8,ft(n,r,.5),.7,_+.9,.7,{col:"#a9573f",mat:ne})}}front(t,e,n,s,r,a,o,c,l){let f=(h,u,g,m,x,p,w)=>{let[T,b]=e(h,u);t.box(T,c+g,b,n?m:p,x,n?p:m,w)};f(s,.06,1.75,r,3,.12,{col:Rt(o,.7),mat:Ge}),f(s-r*.16,.13,1.7,r*.58,2.2,.06,{col:"#7fa3b5",mat:[.08,.3,1]}),f(s+r*.32,.13,1.3,r*.24,2.4,.06,{col:"#6d8fa2",mat:[.08,.3,1]}),f(s,.16,3.45,r,.62,.18,{col:o,mat:Bt}),f(s,.27,3.45,r*.62,.26,.04,{col:"#fff6e2",mat:Zs});let d=Math.round(r/.42);for(let h=0;h<d;h++){let u=s-r/2+(h+.5)*r/d,g=h%2?"#ffffff":o,[m,x]=e(u-r/d/2,.2),[p,w]=e(u+r/d/2,.2),[T,b]=e(u+r/d/2,1.45),[P,M]=e(u-r/d/2,1.45);t.grid(1,2,(_,E)=>{let v=E<.6?0:1,y=E===0?[[m,x],[p,w],3.1]:[[P,M],[T,b],E<.75?2.55:2.32],C=_<.5?y[0]:y[1];return[C[0],c+y[2],C[1]]},{col:g,mat:Bt,out:_=>{let E=e(u,.2);return[E[0],_[1]-2,E[1]]}}),t.grid(1,1,(_,E)=>{let v=E===0?[[m,x],[p,w],3.08]:[[P,M],[T,b],2.53],y=_<.5?v[0]:v[1];return[y[0],c+v[2],y[1]]},{col:Rt(g,.8),mat:Bt,out:_=>{let E=e(u,.8);return[E[0],_[1]+3,E[1]]}})}}promenade(t,e,n){let s=this.R,r=172;if(!this.coast){for(let[d,h]of ms)n(30,d,42,h);for(let d=-160;d<160;d+=11)this.tree(s()<.3?1:0,36,d);return}t.box(36,.07,0,11.7,.18,2*r,{col:"#d9cdb8",mat:jl}),t.box(30.12,.075,0,.24,.19,2*r,{col:"#e2dccf",mat:ne}),t.box(41.6,.2,0,.9,.6,2*r,{col:"#cfc5b2",mat:ne}),t.box(42,-1.6,0,.5,3.4,2*r,{col:"#9f9684",mat:ne}),this.map.push([30,-r,42,r]);let a=new pe;for(let d=-r;d<r;d+=2.4)Math.abs(d)<4||(ie(a,41.6,.5,d,.05,.85,{n:7,col:"#2b3a44",mat:Qe}),a.ell([41.6,1.38,d],[.08,.08,.08],{nu:7,nv:5,col:qn,mat:Xn}));for(let d of[-1,1])for(let h of[.8,1.1,1.32])a.box(41.6,h,d*88,.05,.045,168,{col:"#2b3a44",mat:Qe});this.mesh(a),this.wall(41.4,-400,41.9,-4,1.2),this.wall(41.4,4,41.9,400,1.2);for(let d=-158,h=0;d<160;d+=13,h++)Math.abs(d)<8||(this.tree(h%3===1?1:0,31.8,d,.95),this.lamp(39.8,d+6.5,Ut/2),h%2&&this.bench(39.6,d+2,-Ut/2),h%4===2&&e.pot.add(31.6,this.slabY,d+5));let o=new pe;o.box(50,.1,0,17,.24,7.4,{col:"#a97c4e",mat:Ge});for(let d=0;d<6;d++)for(let h of[-1,1])ie(o,43.5+d*3,-2.4,h*3.4,.18,3.5,{n:9,col:"#6a5240",mat:Ge});for(let d of[-1,1]){for(let h=0;h<8;h++)ie(o,43+h*2.1,.2,d*3.5,.05,1,{n:6,col:"#ffffff"});for(let h of[.75,1.2])o.box(50.4,h,d*3.5,15,.06,.06,{col:"#ffffff",mat:Bt})}xe(o,[50.5,2.9,0],[4.6,.16,3.6],{e:.2,col:"#f6f1e4"});for(let d of[-1,1])for(let h of[46.6,54.2])ie(o,h,.2,d*3,.1,2.7,{n:8,col:"#1f6fa8"});o.box(46.1,2.9,0,.12,.62,5.2,{col:"#1f6fa8",mat:Bt}),this.sign(46,3,0,"İSKELE",-Ut/2,5,"#ffffff","#1f6fa8"),this.mesh(o),this.wall(41.9,3.4,59,3.8,1.2),this.wall(41.9,-3.8,59,-3.4,1.2),this.wall(58.4,-3.8,58.8,3.8,1.2),this.map.push([42,-3.7,58.5,3.7]),this.V.seyahat={x:46,z:0,n:"İskele",ic:"plane"};let c=new pe,l=33.5,f=14;xe(c,[l,1,f],[.55,.4,.95],{e:.2,col:"#d8202c",mat:Ei}),c.box(l,1.75,f,1,.75,1.8,{col:"#bfe0ee",mat:[.05,.2,11]}),c.box(l,2.16,f,1.25,.08,2.1,{col:"#ffffff"});for(let d of[-1,1])c.add(new dn(.34,.05,8,18),{at:[l+.5*d,.52,f-.4],rot:[0,Ut/2,0],col:"#22222a",mat:Yn});for(let d=0;d<14;d++)c.add(new dn(.12,.045,7,12),{at:[l-.52,1.5+d%4*.14,f-.7+Math.floor(d/4)*.42],rot:[0,Ut/2,0],col:"#b8722e",mat:Gn});for(let d=0;d<8;d++)c.grid(1,2,(h,u)=>{let g=(d+h)/8*2*Ut,m=[0,.95,1.05][Math.round(u*2)];return[l+Math.sin(g)*m,2.95-[0,.32,.5][Math.round(u*2)],f+Math.cos(g)*m]},{col:d%2?"#ffffff":"#d8202c",out:()=>[l,1.5,f]});ie(c,l,2.1,f,.03,.9,{n:6}),this.mesh(c,this.mat2),this.wall(l-.7,f-1.1,l+.7,f+1.1,2),this.sign(l-.58,2.32,f,"SİMİT",-Ut/2,1.5,"#d8202c","#fff6e0")}sign(t,e,n,s,r,a,o="#ffffff",c="#c5222f",l=0){let f=l||a*.2,d=document.createElement("canvas");d.width=512,d.height=Math.round(512*f/a);let h=d.getContext("2d");h.fillStyle=c,h.fillRect(0,0,d.width,d.height),h.fillStyle=o,h.textAlign="center",h.textBaseline="middle";let u=d.height*.62;h.font=`800 ${u}px -apple-system,"Segoe UI",Roboto,sans-serif`;let g=h.measureText(s).width;g>470&&(u*=470/g,h.font=`800 ${u}px -apple-system,"Segoe UI",Roboto,sans-serif`),h.fillText(s,256,d.height/2+u*.04);let m=new ki(d);m.colorSpace=je,m.anisotropy=4;let x=new En({map:m,emissiveMap:m,emissive:"#ffffff",emissiveIntensity:.18,roughness:.6}),p=new Zt(new vi(a,f),x);return p.position.set(t+Math.sin(r)*.08,e,n+Math.cos(r)*.08),p.rotation.y=r,this.root.add(p),(this.signs||(this.signs=[])).push(x),p}square(t,e){let n=this.R,s=-9.5,r=-2.5;for(let h=0;h<3;h++)t.add(new we(17-h*4.4,17-h*4.4,.02,48),{at:[s,.175+h*.004,r+2],col:["#b9a88f","#d8ccb6","#a8927a"][h],mat:jl});let a=new pe;for(let[h,u,g]of[[4.2,.55,.16],[1.7,.4,1.2],[.9,.3,2.05]])a.grid(40,4,(m,x)=>{let p=m*2*Ut,w=[[h*.93,0],[h,u*.6],[h+.12,u],[h-.24,u],[h-.34,u*.5]][Math.round(x*4)];return[s+Math.sin(p)*w[0],g+w[1],r+2+Math.cos(p)*w[0]]},{wrap:!0,out:m=>[s,m[1]-.2,r+2],col:"#e9e2d4",mat:ne}),a.add(new we(h-.3,h-.3,.03,32),{at:[s,g+u*.72,r+2],col:"#4fb6c9",mat:[.04,.15,11]});ie(a,s,.2,r+2,.5,1.2,{r2:.32,n:14,col:"#e9e2d4",mat:ne}),ie(a,s,1.4,r+2,.26,.8,{r2:.18,n:12,col:"#e9e2d4",mat:ne}),a.ell([s,2.65,r+2],[.2,.34,.2],{col:qn,mat:Xn}),this.mesh(a,this.mat2),this.col.push([s-3.6,r-1.6,s+3.6,r+5.6,1]),this.col.push([s-4.3,r-.2,s+4.3,r+4.2,1]);{let u=new Je,g=new Float32Array(260*3),m=new Float32Array(260*2);for(let w=0;w<260;w++)m[w*2]=n(),m[w*2+1]=n();u.setAttribute("position",new He(g,3)),u.setAttribute("s",new He(m,2));let x=new Ne({transparent:!0,depthWrite:!1,uniforms:{t:fe.time,n:fe.night},vertexShader:"attribute vec2 s;uniform float t;varying float a;void main(){float k=fract(t*.75+s.x),b=s.y*6.283,v=.7+.5*fract(s.x*7.);vec3 p=vec3(sin(b)*v*k*1.9,2.5+3.1*k*(1.1-k)*v-2.*k*k,cos(b)*v*k*1.9);a=1.-k;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(26.,56./-q.z);}",fragmentShader:"uniform float n;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(.86,.96,1.),vec3(.5,.62,.9),n),smoothstep(.5,.1,d)*.55*a);}"}),p=new Ds(u,x);p.position.set(s,.1,r+2),p.frustumCulled=!1,this.root.add(p)}let o=new pe,c=-30,l=-2;xe(o,[c,.75,l],[5.2,.62,8.4],{e:.12,col:"#2a2338",mat:Bt}),o.box(c+.1,1.4,l,10,.06,16.4,{col:"#3c3150",mat:[.25,.1,11]});for(let h=0;h<24;h++)o.box(c+5.24,.95,l-8+h*.7,.06,.16,.5,{col:h%2?"#ff5fa8":"#8b5cff",mat:Zs});for(let h=0;h<3;h++)o.box(c+5.6+h*.35,.2+(2-h)*.3,l+9.4-1.2,.5,.3,1.8,{col:"#4a4060",mat:Bt});let f=(h,u)=>{let g=[u[0]-h[0],u[1]-h[1],u[2]-h[2]],m=Math.round(Math.hypot(...g)/.8);for(let[x,p]of[[-.16,-.16],[.16,-.16],[.16,.16],[-.16,.16]]){let w=Math.abs(g[1])>1?[x,0,p]:Math.abs(g[0])>1?[0,x,p]:[x,p,0];o.tube([[h[0]+w[0],h[1]+w[1],h[2]+w[2]],[u[0]+w[0],u[1]+w[1],u[2]+w[2]]],.035,{seg:5,n:1,col:"#c9ced8",mat:Qe})}for(let x=0;x<m;x++){let p=h.map((M,_)=>M+g[_]*x/m),w=h.map((M,_)=>M+g[_]*(x+1)/m),T=x%2?.16:-.16,b=Math.abs(g[1])>1?[T,0,.16]:Math.abs(g[0])>1?[0,T,.16]:[T,.16,0],P=b.map((M,_)=>_===2&&Math.abs(g[2])<=1?M:-M);o.tube([[p[0]+b[0],p[1]+b[1],p[2]+b[2]],[w[0]+P[0],w[1]+P[1],w[2]+P[2]]],.022,{seg:4,n:1,col:"#c9ced8",mat:Qe})}};for(let h of[-8,8])f([c-4.4,1.3,l+h],[c-4.4,8.4,l+h]),f([c+4.4,1.3,l+h],[c+4.4,8.4,l+h]),f([c-4.4,8.4,l+h],[c+4.4,8.4,l+h]);f([c+4.4,8.4,l-8],[c+4.4,8.4,l+8]),f([c-4.4,8.4,l-8],[c-4.4,8.4,l+8]),o.grid(10,16,(h,u)=>{let g=c-5.4+h*11.6,m=l-9.4+u*18.8;return[g,9.1+1.7*Math.cos((u-.5)*Ut)-.6*h,m]},{col:"#efeaf8",mat:Bt,out:()=>[c,0,l]});for(let h of[-9.4,9.4])for(let u=0;u<4;u++)xe(o,[c+3.6,1.4+u*.98+.5,l+h],[.62,.46,.7],{e:.18,col:"#17151f",mat:Yn}),o.add(new we(.3,.22,.08,18),{at:[c+4.24,1.9+u*.98,l+h],rot:[0,0,Ut/2],col:"#34303f",mat:Yn});this.mesh(o,this.mat2),this.wall(c-5.2,l-10.2,c+5.3,l+10.2,9);{let h=this.scr=document.createElement("canvas");h.width=512,h.height=288;let u=this.scrT=new ki(h);u.colorSpace=je;let g=new Zt(new vi(13.4,6),new Bi({map:u,toneMapped:!1}));g.position.set(c-4,4.9,l),g.rotation.y=Ut/2,this.root.add(g)}this.beams=[];let d=new un(1.5,13,20,1,!0);d.translate(0,-6.5,0);for(let h=0;h<6;h++){let u=new Zt(d,new Ne({transparent:!0,depthWrite:!1,blending:bi,side:cn,uniforms:{c:{value:new Vt(["#ff5fa8","#8b5cff","#4fc3f7","#ffd166","#ff5fa8","#7be0b4"][h])},k:{value:0}},vertexShader:"varying vec2 u;varying float f;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(n,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 c;uniform float k;varying vec2 u;varying float f;void main(){gl_FragColor=vec4(c,pow(u.y,1.6)*f*f*k);}"}));u.position.set(c+4.2,8.2,l-7+h*2.8),this.root.add(u),this.beams.push(u)}this.stage={x:c,z:l},this.V.konser={x:-19.5,z:l,n:"Konser Sahnesi",ic:"mic"};for(let[h,u]of[[14,-30],[14,-18],[14,14],[14,26],[-34,-31],[-34,26],[-20,27],[-2,27],[-20,-32],[0,-32]])this.tree(h===14?1:0,h,u);for(let[h,u]of[[8,-14],[8,10],[-20,-16],[-20,13],[-9,-20],[-9,19]])this.lamp(h,u);for(let[h,u,g]of[[2,-14,0],[-14,-14,0],[2,13,Ut],[-14,13,Ut],[10,-5,-Ut/2],[10,3,-Ut/2]])this.bench(h,u,g);for(let h=0;h<8;h++)e.pot.add(-36+h*7.4,this.slabY,29.6)}shopsRow(t,e){this.plots=[];let n=9.1;for(let o=0;o<6;o++){let c=-36.8+o*n+n/2;this.plots.push({x:c,z:-44.7,w:n-.4}),this.V["dukkan"+o]={x:c,z:-42.6,n:"Arsa "+(o+1),ic:"store",plot:o}}this.wall(-37,-52,18,-44.9,6),this.map.push([-37,-52,18,-45,1]);let s=-37,r=this.cfg.pal,a=0;for(;s<17;){let o=Math.min(18-s,7+this.R()*3.5);this.house(t,s,-66,s+o-.05,-53.2,4+Math.floor(this.R()*2),r[a++%r.length],{faces:"n"+(s<-36?"w":"")+(s+o>17?"e":""),cumba:1,wood:this.R()<.3,roof:this.R()<.3?"flat":""}),this.sideWin(s,s+o,-53.2,3),s+=o}}sideWin(t,e,n,s){let r=Math.floor((e-t-1)/2.4),a=(e-t)/r;for(let o=2;o<=s;o++)for(let c=0;c<r;c++)this.I.win.add(t+(c+.5)*a,this.slabY+4+(o-.5)*3.3,n,0)}southRow(t,e){{t.box((-36.8+-10)/2,11/2+.1,39.6+11.5,-10- -36.8,11,22,{col:"#f5eee6",mat:ne});for(let f=0;f<8;f++){let d=-35.199999999999996+f*3.371428571428571;ie(t,d,.16,39.6-1.4,.42,8.4,{r2:.36,n:18,col:"#fffaf2",mat:Bt}),t.box(d,8.7,39.6-1.4,1.1,.3,1.1,{col:"#fffaf2",mat:Bt}),t.box(d,.3,39.6-1.4,1.1,.3,1.1,{col:"#fffaf2",mat:Bt})}t.box((-36.8+-10)/2,9.4,39.6-.8,-10- -36.8+.6,1.1,3.2,{col:"#fbf4ea",mat:Bt}),t.add(new we(.01,1,1,3,1),{at:[(-36.8+-10)/2,11.5,39.6-.8],s:[12.4,3,2],rot:[0,0,0],col:"#f0e6da",mat:Bt});for(let f=0;f<7;f++){let d=-35.199999999999996+(f+.5)*3.371428571428571;t.box(d,3.6,39.6+.42,2.3,6.4,.14,{col:"#3a2a4c",mat:Bt}),t.box(d,3.6,39.6+.34,2,6.1,.06,{col:"#a98bd0",mat:[.08,.3,1]})}t.box((-36.8+-10)/2,.2,39.6-3.6,5,.04,4.6,{col:"#c5203f",mat:Yn}),this.sign((-36.8+-10)/2,9.45,39.6-2.42,"MODA EVİ",Ut,9,"#ffffff","#7a3fb0"),this.wall(-36.8,39.6,-10,39.6+23,11),this.map.push([-36.8,39.6,-10,39.6+22,1]),this.V.defile={x:(-36.8+-10)/2,z:39.6-3.4,n:"Moda Evi",ic:"dress"}}{let l=-2.9999999999999996;this.house(t,-9.2,39.6,3.2,39.6+13,4,"#ffd9e6",{faces:"n",plain:1,nodoor:1,g0:5}),t.box(l,2.6,39.6-.08,3.2- -9.2-.6,4.6,.2,{col:"#ff5fa8",mat:Ei}),t.box(l-3.4,2.3,39.6-.22,4,3.4,.06,{col:"#ffe4ef",mat:[.05,.2,1]}),t.box(l+3.4,2.3,39.6-.22,4,3.4,.06,{col:"#ffe4ef",mat:[.05,.2,1]}),t.box(l,1.6,39.6-.22,1.9,2.9,.06,{col:"#7a3f63",mat:[.08,.3,11]}),this.sign(l,4.6,39.6-.16,"GÜNÜN VİTRİNİ",Ut,8,"#ffffff","#e0407f"),this.V.vitrin={x:l,z:39.6-2.4,n:"Günün Vitrini",ic:"bag"},this.wall(-9.2,39.6-.4,3.2,39.6,4),this.shopW={x:l,z:39.6-.7}}{this.house(t,4,39.6+1.2,17.6,39.6+13,3,"#f6e6b8",{faces:"ne",cumba:1,wood:1,rc:"#a84a3a"}),t.box(10.8,1.6,39.6+1.05,1.7,2.9,.2,{col:"#3f8f84",mat:Ge});for(let f=0;f<3;f++)t.box(10.8,.22+f*0,39.6+.4-f*.36,2.6-f*.1,.16,.4,{col:"#e2dccf",mat:ne});for(let f of[-1,1])e.pot.add(10.8+f*1.7,this.slabY,39.6+.5);this.sign(10.8,3.35,39.6+1.02,"EVİN",Ut,1.8,"#3f8f84","#fff6e0"),this.V.ev={x:10.8,z:39.6-1.2,n:"Evin",ic:"home"},this.home={x:14,z:33.4}}let s=-37,r=2,a=this.cfg.pal;for(;s<17;){let o=Math.min(18-s,8+this.R()*3);this.house(t,s,82,s+o-.05,100,4+Math.floor(this.R()*2),a[r++%a.length],{faces:"s"+(s<-36?"w":"")+(s+o>17?"e":"")+"n",shop:1,cumba:1,wood:this.R()<.25,roof:this.R()<.35?"flat":""}),s+=o}for(let o=0;o<5;o++)this.tree(o%2,-32+o*11,72);t.box(-9.5,.17,72,52,.04,13,{col:"#6f9a4f",mat:Ys})}quarter(t,e){let n=this.cfg,s=n.pal,r=this.cfg.mark;this.landmark(r);let a=0,o=(c,l,f,d,h,u={})=>{let g=h==="n"||h==="s",m=g?c:f,x=g?l:d;for(;m<x-3;){let p=6.4+this.R()*4.2;x-m-p<5.2&&(p=x-m);let w=3+Math.floor(this.R()*3)+(u.h||0),T=(m<=(g?c:f)+.1?g?"w":"n":"")+(m+p>=x-.1?g?"e":"s":""),b={faces:h+(u.more||"")+T,shop:u.shop,cumba:this.R()<.6,wood:this.R()<.28,roof:this.R()<.28?"flat":"",plain:this.R()<.4};g?this.house(t,m,f,m+p-.04,d,w,s[a++%s.length],b):this.house(t,c,m,l,m+p-.04,w,s[a++%s.length],b),m+=p}};this.row=o,o(-96.5,-84,-35,30,"w",{shop:1}),this.eastWin(-84,-35,30),o(-83.5,-48,-35,-24,"n",{shop:1,more:"s"}),o(-83.5,-48,19,30,"s",{shop:1,more:"n"});for(let[c,l]of[[-80,-20],[-80,15],[-51,-20],[-51,15]])this.tree(0,c,l);for(let[c,l]of[[-56,-14],[-56,10],[-78,-2]])this.lamp(c,l);{t.box(-144/2,9/2+.1,-55,24,9,20,{col:"#2b2836",mat:Gn}),t.box(-144/2,9-.4,-55,24+.4,.7,20.4,{col:"#ff5fa8",mat:Bt});for(let h=0;h<5;h++)t.box(-84+2.6+h*4.7,5.9,-45+.02,3.7,2.8,.12,{col:"#86b6cc",mat:hn});t.box(-144/2,1.75,-45+.06,6,3.2,.16,{col:"#ffffff",mat:Zs}),t.box(-144/2,1.7,-45+.16,5.4,2.9,.06,{col:"#6d8fa2",mat:[.05,.3,1]}),t.tube(Array.from({length:22},(h,u)=>{let g=u/22*2*Ut;return[-80+Math.cos(g)*1.2,2.4+Math.sin(g)*1.2,-45+.2]}),.13,{closed:!0,seg:7,n:40,col:"#ff5fa8",mat:Zs}),t.box(-64,2.2,-45+.12,3.6,2.6,.1,{col:"#ffd166",mat:Zs}),this.sign(-144/2,4.05,-45+.1,"DERGİ STÜDYOSU",0,9,"#ffffff","#e0407f"),this.wall(-84,-65,-60,-45,9),this.map.push([-84,-65,-60,-45,1]),this.V.cekim={x:-144/2,z:-42.4,n:"Dergi Stüdyosu",ic:"camera"}}o(-96.5,-84.5,-66,-45,"s",{shop:1,more:"w"}),o(-59.5,-47.5,-66,-45,"s",{shop:1,more:"e"}),o(-96.5,-47.5,-105,-92,"n",{shop:1}),o(-96.5,-86,-91,-67,"w"),o(-58,-47.5,-91,-67,"e",{shop:1}),t.box(-72,.17,-79,26,.04,22,{col:"#6f9a4f",mat:Ys});for(let c=0;c<5;c++)this.tree(c%3===0?1:0,-82+c*5,-79+c%2*6);this.mosque(-72,70)}eastWin(t,e,n){let s=Math.floor((n-e)/2.6);for(let r=2;r<=3;r++)for(let a=0;a<s;a++)this.I.win.add(t+.02,this.slabY+4+(r-.5)*3.3,e+(a+.5)*(n-e)/s,Ut/2)}landmark(t){let e=new pe,n=-64,s=-2.5;if(this.lm=[n,s],t==="kule"){e.add(new we(9.5,9.5,.3,40),{at:[n,.2,s],col:"#cfc4b0",mat:jl}),e.loft([{y:.1,rx:5.6,rz:5.6,x:n,z:s},{y:2,rx:5.2,rz:5.2,x:n,z:s},{y:22,rx:4.75,rz:4.75,x:n,z:s}],{seg:40,sub:1,col:"#c9b393",mat:ne});for(let[r,a,o]of[[7,5.3,.35],[14.5,5.12,.35],[22,5.5,.6]])ie(e,n,r,s,a,o,{n:40,col:"#dccbb0",mat:ne});ie(e,n,22.6,s,4.6,3.6,{n:40,col:"#c9b393",mat:ne});for(let r=0;r<14;r++){let a=r/14*2*Ut,o=Math.sin(a),c=Math.cos(a);e.add(new Tn(1.1,2.2,.2),{at:[n+o*4.62,24.4,s+c*4.62],rot:[0,a,0],col:"#7e97a6",mat:hn}),e.add(new we(.55,.55,.2,14,1,!1,0,Ut),{at:[n+o*4.62,25.5,s+c*4.62],rot:[Ut/2,0,0],col:"#dccbb0",mat:ne});for(let l=0;l<3;l++){let f=a+l/3*(2*Ut/14);ie(e,n+Math.sin(f)*5.35,22.6,s+Math.cos(f)*5.35,.035,1,{n:5,col:"#2b2f38",mat:Qe})}if(r%2)for(let l of[4.5,10,17])e.add(new Tn(.7,1.5,.2),{at:[n+o*(5.18-l*.02),l+.6,s+c*(5.18-l*.02)],rot:[0,a,0],col:"#6b7f8c",mat:hn})}e.add(new dn(5.35,.05,6,48),{at:[n,23.6,s],rot:[Ut/2,0,0],col:"#2b2f38",mat:Qe}),ie(e,n,26.2,s,5.2,.5,{n:40,col:"#dccbb0",mat:ne}),e.add(new un(5.3,9.5,40),{at:[n,31.4,s],col:"#5c6f86",mat:[.5,.3,8]}),ie(e,n,36,s,.12,2,{n:8,col:qn,mat:Xn}),e.ell([n,38.2,s],[.22,.3,.22],{col:qn,mat:Xn}),e.box(n+5.3,1.7,s,.5,3.4,2,{col:"#5c3b2c",mat:Ge}),this.col.push([n-4,s-5.2,n+4,s+5.2,30],[n-5.2,s-4,n+5.2,s+4,30]),this.sign(n+5.6,4.2,s,"GALATA",Ut/2,3,"#ffe9b0","#5c3b2c")}else if(t==="cami")this.mosque(n,s,.62);else if(t==="saat"){e.box(n,1,s,9,2,9,{col:"#d9cbb2",mat:ne});for(let r=0;r<4;r++){let a=5-r*.9;e.box(n,4.5+r*5,s,a,5,a,{col:"#ece0c8",mat:ne}),e.box(n,7+r*5,s,a+.5,.4,a+.5,{col:"#cbb893",mat:ne})}for(let r=0;r<4;r++){let a=r*Ut/2;e.add(new we(1,1,.12,24),{at:[n+Math.sin(a)*1.2,19.5,s+Math.cos(a)*1.2],rot:[Ut/2,0,a],col:"#fff8e0",mat:Yi})}Vh(e,n,22,s,1.6,{col:"#6f8f9f"}),ie(e,n,23.4,s,.1,2,{n:8,col:qn,mat:Xn}),this.col.push([n-4.6,s-4.6,n+4.6,s+4.6,20])}else if(t==="kale"){for(let[r,a]of[[-7,-7],[7,-7],[7,7],[-7,7]]){ie(e,n+r,0,s+a,2.5,11,{r2:2.3,n:20,col:"#c2ab85",mat:ne});for(let o=0;o<10;o++){let c=o/10*2*Ut;e.box(n+r+Math.sin(c)*2.2,11.5,s+a+Math.cos(c)*2.2,.7,1,.7,{col:"#c2ab85",mat:ne})}}for(let[r,a,o,c]of[[0,-7,12,1.6],[0,7,12,1.6],[-7,0,1.6,12],[7,0,1.6,12]]){e.box(n+r,4,s+a,o,8,c,{col:"#b89f78",mat:ne});for(let l=0;l<7;l++)e.box(n+r+(o>2?-5+l*1.7:0),8.4,s+a+(c>2?-5+l*1.7:0),.8,.9,.8,{col:"#b89f78",mat:ne})}e.box(n,8,s,6,16,6,{col:"#cdb68f",mat:ne}),ie(e,n,16,s,.08,5,{n:6}),e.box(n+1.2,20,s,2.4,1.5,.04,{col:"#d8202c"}),this.col.push([n-9.4,s-9.4,n+9.4,s+9.4,12])}else if(t==="anit"){e.box(n,.6,s,14,1.2,14,{col:"#d6cab4",mat:ne}),e.box(n,1.7,s,11,1.2,11,{col:"#e2d7c2",mat:ne});for(let r=0;r<6;r++)for(let a=0;a<6;a++)(r%5===0||a%5===0)&&e.box(n-4+r*1.6,6,s-4+a*1.6,.7,7.6,.7,{col:"#efe5d2",mat:ne});e.box(n,10.2,s,9.6,1,9.6,{col:"#e2d7c2",mat:ne}),this.col.push([n-7,s-7,n+7,s+7,10])}else if(t==="balon"){for(let r=0;r<9;r++){let a=r*2.4,o=3+r%3*3,c=4+r*37%5;e.loft([{y:0,rx:1.8,rz:1.8,x:n+Math.sin(a)*o,z:s+Math.cos(a)*o},{y:c*.7,rx:1.2,rz:1.2,x:n+Math.sin(a)*o,z:s+Math.cos(a)*o},{y:c,rx:1.5,rz:1.5,x:n+Math.sin(a)*o,z:s+Math.cos(a)*o},{y:c+1.6,rx:.2,rz:.2,x:n+Math.sin(a)*o,z:s+Math.cos(a)*o}],{seg:16,sub:3,col:(l,f)=>f>.62?"#8a6a52":"#e2c7a2",mat:Gn})}this.col.push([n-10,s-10,n+10,s+10,8]),this.balloons()}else if(t==="palmiye"||t==="dag"||t==="aycicek")if(e.add(new we(9,9,.3,40),{at:[n,.2,s],col:"#7fae58",mat:Ys}),t==="palmiye")for(let r=0;r<6;r++){let a=r/6*2*Ut,o=n+Math.sin(a)*5.6,c=s+Math.cos(a)*5.6;e.tube([[o,0,c],[o+.3,3,c],[o+.9,6.4,c]],l=>.26*(1-.4*l),{seg:8,n:10,col:"#9a7650",mat:Ge});for(let l=0;l<9;l++){let f=l/9*2*Ut;e.tube([[o+.9,6.4,c],[o+.9+Math.sin(f)*1.5,7.1,c+Math.cos(f)*1.5],[o+.9+Math.sin(f)*2.9,5.7,c+Math.cos(f)*2.9]],d=>[.34*Math.sin(Ut*Math.min(1,d+.12)),.03],{seg:6,n:9,up:[0,1,0],col:"#3f8f4a",mat:gs})}this.col.push([o-.3,c-.3,o+.3,c+.3,6])}else if(t==="aycicek"){for(let r=0;r<60;r++){let a=r*2.4,o=1+Math.sqrt(r)*1.02,c=n+Math.sin(a)*o,l=s+Math.cos(a)*o;e.tube([[c,0,l],[c,1.7,l],[c+.12,2,l]],.035,{seg:5,n:4,col:"#4c8f3c",mat:gs}),e.add(new we(.2,.2,.06,12),{at:[c+.2,2,l],rot:[0,0,-1.2],col:"#5a3a1e",mat:Gn});for(let f=0;f<10;f++){let d=f/10*2*Ut;e.ell([c+.22,2+Math.cos(d)*.3,l+Math.sin(d)*.3],[.03,.13,.08],{nu:5,nv:4,col:"#ffc61a",mat:Bt})}}this.col.push([n-8,s-8,n+8,s+8,1.4])}else ie(e,n,.2,s,2.6,1.4,{n:28,col:"#d9cbb2",mat:ne}),e.loft([{y:1.6,rx:1.2,rz:1.2,x:n,z:s},{y:5,rx:.9,rz:.9,x:n,z:s},{y:9,rx:.3,rz:.3,x:n,z:s}],{seg:4,sub:1,col:"#e9e2d4",mat:ne}),this.col.push([n-2.6,s-2.6,n+2.6,s+2.6,6]);e.i.length&&this.mesh(e,this.mat2)}mosque(t,e,n=1){let s=new pe,r=.16,a="#ebe4d6",o="#8d9db2",c=(d,h,u,g,m,x,p=a,w=ne)=>s.box(t+d*n,r+h*n,e+u*n,g*n,m*n,x*n,{col:p,mat:w}),l=(d,h,u,g,m={})=>Vh(s,t+d*n,r+h*n,e+u*n,g*n,{col:o,sy:.86,...m}),f=(d,h,u,g,m,x={})=>ie(s,t+d*n,r+h*n,e+u*n,g*n,m*n,{col:a,mat:ne,...x,r2:x.r2===void 0?void 0:x.r2*n});c(0,.4,0,44,.8,40,"#d8cfbd"),c(0,6,-4,28,11,26),c(0,12.4,-4,24,2.6,22),f(0,13,-4,9.4,4,{n:36}),l(0,17,-4,9.6);for(let[d,h]of[[-1,0],[1,0],[0,-1],[0,1]])f(d*9.4,9.6,-4+h*9,6,2.6,{n:28}),l(d*9.4,12.2,-4+h*9,6.2);for(let[d,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])f(d*11,11,-4+h*10,2.7,2,{n:20}),l(d*11,13,-4+h*10,2.8);for(let d=0;d<20;d++){let h=d/20*2*Ut;s.add(new Tn(1.1*n,2.2*n,.2),{at:[t+Math.sin(h)*9.4*n,r+15.2*n,e+(-4+Math.cos(h)*9.4)*n],rot:[0,h,0],col:"#6d8798",mat:hn})}for(let d of[-17.05,9.05])for(let h=0;h<7;h++)for(let u of[4,8.4])c(-10.8+h*3.6,u,d,1.5,2.6,.14,"#6d8798",hn);for(let d of[-14.05,14.05])for(let h=0;h<6;h++)for(let u of[4,8.4])c(d,u,-14+h*4,.14,2.6,1.5,"#6d8798",hn);for(let d=0;d<8;d++){let h=-15.4+d*4.4;f(h,.8,17.4,.32,4,{n:12,col:"#f3ede1"}),d<7&&(l(h+2.2,5.5,15.6,1.9),c(h+2.2,5.1,17.4,4.2,.9,.7),c(h+2.2,5.1,15.6,4.3,.5,4))}for(let[d,h]of[[-17,-17],[17,-17],[-17,12.5],[17,12.5]]){f(d,0,h,1.7,8,{n:16}),f(d,8,h,1.15,22,{n:16,r2:1});for(let u of[16,23]){f(d,u,h,1.75,.9,{n:18,r2:1.9});for(let g=0;g<14;g++){let m=g/14*2*Ut;s.box(t+(d+Math.sin(m)*1.78)*n,r+(u+1.3)*n,e+(h+Math.cos(m)*1.78)*n,.1*n,.9*n,.1*n,{col:a,mat:ne})}f(d,u+1.7,h,1.9,.1,{n:18})}s.add(new un(1.35*n,6.4*n,16),{at:[t+d*n,r+33.2*n,e+h*n],col:o,mat:[.45,.5,11]}),f(d,36,h,.08,1.8,{n:6,col:qn,mat:Xn})}if(f(0,25,-4,.12,2.6,{n:8,col:qn,mat:Xn}),s.add(new dn(.6*n,.1*n,7,20,5),{at:[t,r+28.2*n,e-4*n],rot:[0,0,.7],col:qn,mat:Xn}),this.mesh(s),this.col.push([t-22*n,e-20*n,t+22*n,e+20*n,20]),this.map.push([t-14*n,e-17*n,t+14*n,e+9*n,2]),n===1)for(let[d,h]of[[-23.6,-24],[23.6,-24],[-23.6,24],[23.6,24],[-23.6,0],[23.6,0]])this.tree(2,t+d,e+h,1.2)}fillers(t,e){let n=this.row;n(-36.5,17.5,-105,-93,"n",{shop:1,h:1}),n(-36.5,-26,-92,-67,"w",{shop:1}),n(7,17.5,-92,-67,"e",{shop:1,h:1}),t.box(-9.5,.17,-80,30,.04,22,{col:"#6f9a4f",mat:Ys});for(let s=0;s<6;s++)this.tree(s%2,-22+s*5,-80+s%2*7);for(let[s,r]of[$s[1],$s[2]])n(s+.5,r-.5,-164,-152,"s",{h:1}),n(s+.5,r-.5,-127,-115,"n",{shop:1}),n(s+.5,r-.5,110,122,"s",{}),n(s+.5,r-.5,110,110.2,"s",{});for(let[s,r]of ms)n(-119,-107.5,s+.5,r-.5,"e",{shop:1,h:1});for(let[s,r]of[$s[1],$s[2]])for(let[a,o]of[ms[0],ms[4]])for(let c=0;c<4;c++)this.tree(c%3===1?1:0,ft(s+6,r-6,c/3),(a+o)/2);for(let s=-150;s<160;s+=17)for(let[r,a]of[[-35.2,1],[-48.6,-1],[16.6,1],[-105.6,-1],[-98.4,1]])ms.some(([o,c])=>s>o+3&&s<c-3)&&!(r>10&&s>-34&&s<33)&&!(r===-35.2&&s>-20&&s<15)&&this.lamp(r<-40&&r>-60?-47.8:r===-35.2?-36.2:r===16.6?17.2:r===-105.6?-107:-97,s,Ut/2)}ring(t,e){let n=this.R,s=this.cfg.pal,r=new pe,a=(o,c,l,f,d)=>{r.box(o,f/2,c,l,f,d,{col:Rt(s[Math.floor(n()*s.length)],.92),mat:Gn}),r.box(o,f+.7,c,l*.98,1.4,d*.98,{col:"#b85b3e",mat:Lo});for(let h=3;h<f-1;h+=3.3)for(let u=0;u<Math.floor(l/2.6);u++)c<0?this.I.win.add(o-l/2+1.3+u*2.6,h,c+d/2,0):this.I.win.add(o-l/2+1.3+u*2.6,h,c-d/2,Ut)};for(let o=-150;o<30;o+=11)a(o,-176,10.4,12+n()*9,14),a(o,177,10.4,12+n()*9,14);for(let o=-170;o<172;o+=11){let c=13+n()*12;r.box(-160,c/2,o,16,c,10.6,{col:Rt(s[Math.floor(n()*s.length)],.9),mat:Gn}),r.box(-160,c+.7,o,15.6,1.4,10.4,{col:"#b85b3e",mat:Lo})}this.mesh(r,null,!1)}sea(){this.water=Ux(42.2),this.root.add(this.water)}bridge(){let t=new pe,e=-150,n=20,s=262,r=25,a=78,o=206,c=62,l="#aab4c2",f=e-46;t.box((n+s)/2,r,f,s-n+80,1.5,13,{col:l,mat:Bt});for(let h of[-1,1])t.box((n+s)/2,r+1.2,f+h*6.2,s-n+80,.9,.16,{col:"#e8ecf2",mat:Bt});for(let h of[a,o]){for(let u of[-1,1])t.box(h,c/2-3,f+u*6.6,3,c,2.2,{col:l,mat:Bt});for(let u of[r-4,c-22,c-5])t.box(h,u,f,2.4,2.6,13,{col:l,mat:Bt})}let d=h=>h<a?ft(r+1,c-4,(h-(n-30))/(a-n+30)):h>o?ft(c-4,r+1,(h-o)/(s+30-o)):r+4+(c-8-r)*Math.pow((h-(a+o)/2)/((o-a)/2),2);for(let h of[-1,1]){let u=[];for(let g=n-30;g<=s+30;g+=6)u.push([g,d(g),f+h*6.6]);t.tube(u,.36,{seg:6,n:u.length*2,col:"#dfe5ec",mat:Bt});for(let g=a+5;g<o;g+=5)t.box(g,(d(g)+r)/2,f+h*6.6,.12,d(g)-r,.12,{col:"#dfe5ec",mat:Bt}),t.ell([g,d(g)+.5,f+h*6.6],[.34,.34,.34],{nu:6,nv:4,col:(g/5|0)%2?"#ff5fa8":"#7fb2ff",mat:Yi})}for(let h=n-20;h<s+30;h+=14)for(let u of[-1,1])t.box(h,r+3,f+u*5.4,.14,4.4,.14,{col:l,mat:Bt}),t.ell([h,r+5.3,f+u*5],[.36,.18,.36],{nu:6,nv:4,col:"#fff0c2",mat:Yi});this.mesh(t,null,!1)}islet(){let t=new pe,e=108,n=34;this.water.material.uniforms.isl.value.set(e,n,11,0),t.loft([{y:-3,rx:12,rz:11,x:e,z:n},{y:.4,rx:10.8,rz:9.8,x:e,z:n},{y:1.1,rx:9.8,rz:8.8,x:e,z:n},{y:1.2,rx:.1,rz:.1,x:e,z:n}],{seg:30,sub:2,col:"#a99e8c",mat:ne});let s=(r,a,o,c,l,f,d="#f7f2e6",h=Gn)=>t.box(e+r,a,n+o,c,l,f,{col:d,mat:h});s(1.5,3.2,0,11,4.4,7.4),s(1.5,5.6,0,11.6,.4,8,"#e2d8c4",ne),t.add(new un(6.4,2.2,4),{at:[e+2.6,6.8,n],rot:[0,Ut/4,0],s:[1.1,1,.76],col:"#b8573c",mat:Lo}),s(-3,6.6,0,5,11,5),s(-3,12.2,0,6.2,.4,6.2,"#e2d8c4",ne);for(let r=0;r<12;r++){let a=r/12*2*Ut;ie(t,e-3+Math.sin(a)*2.9,12.4,n+Math.cos(a)*2.9,.05,1,{n:5,col:"#ffffff"})}ie(t,e-3,12.2,n,1.9,3.2,{n:10,col:"#f7f2e6",mat:Gn});for(let r=0;r<8;r++){let a=r/8*2*Ut;t.add(new Tn(.7,1.5,.1),{at:[e-3+Math.sin(a)*1.88,14,n+Math.cos(a)*1.88],rot:[0,a,0],col:"#5d7888",mat:hn})}Vh(t,e-3,15.4,n,2,{sy:1.2,col:"#6b7f96"}),ie(t,e-3,17.6,n,.07,3.4,{n:6,col:qn,mat:Xn});for(let r of[[4,3.71],[4,-3.71]])for(let a=0;a<5;a++)s(-2.4+a*2,3.4,r[1],.9,1.7,.1,"#5d7888",hn);for(let r=0;r<3;r++)for(let a of[-1,1])s(-3,4+r*3,a*2.52,.9,1.5,.1,"#5d7888",hn);t.ell([e-3,16.2,n],[.3,.3,.3],{col:"#fff0b0",mat:Yi}),this.mesh(t)}far(){let t=new pe,e=this.R,n=new pe;n.box(0,.5,0,1,1,1,{col:"#ffffff",mat:Gn}),n.box(0,1.08,0,1.06,.18,1.06,{col:"#c25c3e",mat:Lo});for(let f of[0,1,2,3])for(let d=0;d<3;d++)for(let h=0;h<3;h++){let u=f*Ut/2,g=(d-1)*.29,m=Math.sin(u)*.507+Math.cos(u)*g,x=Math.cos(u)*.507-Math.sin(u)*g;n.grid(1,1,(p,w)=>[m+Math.cos(u)*(p-.5)*.15,.15+h*.27+w*.15,x-Math.sin(u)*(p-.5)*.15],{col:"#5f8197",mat:hn,out:()=>[0,.3,0]})}let s=new Wn,r=this.cfg.pal,a=this.coast,o=(f,d,h,u)=>{let g=(m,x)=>{let p=Te((m-f)/(d-f));return h*Math.pow(Math.sin(p*Ut*.5),1.1)*(.62+.3*Math.sin(x*.011+u)+.22*Math.sin(x*.027+u*2)+.12*Math.sin(m*.04+x*.05))+(p>0?1.2:-2)};t.grid(26,70,(m,x)=>{let p=ft(f,d,m),w=ft(-620,620,x);return[p,g(p,w),w]},{col:(m,x,p)=>Vn("#5d8a4c","#87a95c",.5+.5*Math.sin(p[0]*.07+p[2]*.09)),mat:Ys,out:()=>[(f+d)/2,-900,0]});for(let m=0;m<(this.cfg.low?380:850);m++){let x=Math.pow(e(),1.5),p=ft(f+3,ft(f,d,.72),x),w=ft(-430,430,e()),T=6+e()*5,b=T*(.8+e()*.9);s.add(p,g(p,w)-1,w,Math.round(e()*4)*Ut/2+e()*.3,[T,b,T],Rt(r[Math.floor(e()*r.length)],1.05))}};a?o(236,620,64,1):o(75,420,52,3);let c=(f,d)=>0;a&&(ie(t,392,38,-60,3.4,95,{r2:2.2,n:14,col:"#eceff4"}),t.ell([392,126,-60],[8,6.5,8],{col:"#f6f8fb",nu:18,nv:10}),ie(t,392,132,-60,1.4,46,{r2:.3,n:10,col:"#d8404c"})),t.grid(30,6,(f,d)=>[-190-d*160,(20+26*Math.sin(f*9)+13*Math.sin(f*23))*Math.pow(d,.6)+(d?0:-3),ft(-560,560,f)],{col:"#6f9558",mat:Ys,out:()=>[-260,-900,0]});for(let f=0;f<16;f++){let d=-260+f*34+e()*14,h=46+e()*56,u=12+e()*7;t.box(-300-e()*60,h/2+12,d,u,h,u,{col:["#8fa8bd","#a9bccb","#7f95ad"][f%3],mat:[.12,.5,12]})}this.mesh(t,this.mat2,!1);let l=s.mesh(n.build(),this.mat,!1);this.root.add(l)}balloons(){this.bal=[];for(let t=0;t<7;t++){let e=new pe,n=["#ff5fa8","#ffd166","#4fc3f7","#7be0b4","#8b5cff","#ff8a5c","#e8406a"][t];e.grid(28,14,(r,a)=>{let o=r*2*Ut,c=a*Ut,l=4.2*Math.sin(c)*(a<.4?.55+a*1.1:1);return[Math.sin(o)*l,-Math.cos(c)*5,Math.cos(o)*l]},{wrap:!0,out:()=>[0,0,0],col:r=>Math.floor(r*14)%2?n:"#fff6e6",mat:Bt}),e.box(0,-7.4,0,1.3,1,1.3,{col:"#8a5a32",mat:Ge});let s=this.mesh(e);s.position.set(-120+t*34,34+t%3*13,-90+t*71%180),this.bal.push(s)}}dispose(){this.S.remove(this.root),this.root.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=t.material;e.map&&e.map.dispose(),e.dispose()}t.isInstancedMesh&&t.dispose()})}};function Sd(i,t,e,n){let s=new pe,r=i.w,a=0,o=.16;if(!t){s.box(0,o+.05,-3,r-.4,.1,6,{col:"#8fae62",mat:Ys});for(let m=0;m<=8;m++)s.box(-r/2+.3+m*(r-.6)/8,o+.5,.1,.09,1,.06,{col:"#ffffff",mat:Ge});s.box(0,o+.75,.1,r-.4,.1,.05,{col:"#ffffff",mat:Ge});for(let m of[-1.1,1.1])s.box(m,o+1.1,-.4,.1,2.2,.1,{col:"#7a5a3c",mat:Ge});s.box(0,o+1.9,-.36,2.9,1.3,.1,{col:"#fff2d2",mat:Ge}),s.box(0,o+2.4,-7,r,4.8,.4,{col:"#d8c3a2",mat:ne});for(let m=0;m<3;m++)s.ell([-r*.3+m*r*.3,o+.6,-5.4],[.9,.8,.8],{nu:10,nv:7,col:"#5c9a4a",mat:gs});return new Zt(s.build(),e)}let c=n.c,l=Rt(c,.68),f=t.lvl||1,d=4.4+f*.55;s.box(0,o+d/2,-3.6,r,d,7,{col:Rt(c,1.62),mat:Gn}),s.box(0,o+d+.1,-3.5,r+.5,.4,7.4,{col:"#fff8ee",mat:Bt}),s.box(0,o+d+.5,-.35,r*.94,.9,.3,{col:c,mat:Bt}),s.box(0,o+.4,0,r-.2,.8,.24,{col:l,mat:Ge}),s.box(-r*.18,o+1.95,.02,r*.52,2.3,.14,{col:"#d9ecf4",mat:[.05,.2,1]}),s.box(r*.31,o+1.45,.04,r*.2,2.7,.16,{col:l,mat:Ge}),s.box(r*.31,o+1.7,.14,r*.14,1.8,.05,{col:"#d9ecf4",mat:[.05,.2,1]}),s.ell([r*.24,o+1.35,.2],[.07,.07,.07],{nu:7,nv:5,col:qn,mat:Xn});for(let m of[-.45,.09])s.box(r*m,o+1.95,.1,.14,2.5,.12,{col:"#ffffff",mat:Bt});let h=12;for(let m=0;m<h;m++){let x=-r/2+m*r/h,p=x+r/h;s.grid(1,3,(w,T)=>{let b=Math.round(T*3),P=[[3.55,.1],[3,1.5],[2.86,1.55],[2.66,1.55]][b];return[w?p:x,o+P[0],P[1]]},{col:m%2?"#ffffff":c,mat:Bt,out:()=>[0,0,-2]})}let u=t.type,g=(...m)=>s.ell(...m);if(u==="cicek")for(let m=0;m<11;m++){let x=-r*.42+m*.5,p=m%3;ie(s,x,o,.75+m%2*.3,.16,.42,{r2:.2,n:9,col:"#c06a45"});for(let w=0;w<5;w++)g([x+Math.sin(w*1.3)*.13,o+.6+w%2*.12,.75+m%2*.3+Math.cos(w*1.3)*.13],[.1,.1,.1],{nu:6,nv:4,col:["#ff5fa8","#ffe066","#c78bff"][p],mat:gs})}else if(u==="kafe")for(let m of[-r*.3,0]){ie(s,m,o,1.9,.05,.75,{n:8,col:"#2a2a32",mat:Qe}),ie(s,m,o+.75,1.9,.42,.05,{n:20,col:"#ffffff"});for(let x of[-1,1])ie(s,m+x*.68,o,1.9,.18,.46,{n:12,col:c}),s.box(m+x*.84,o+.72,1.9,.05,.5,.34,{col:c,mat:Ge});ie(s,m,o+.8,1.9,.05,.09,{n:9,col:"#ffffff"})}else if(u==="pastane"){for(let m=0;m<3;m++)ie(s,-r*.18,o+1.05+m*.34,-.02+0,.62-m*.17,.34,{n:22,col:["#ffd6e6","#ffffff","#ff9ccf"][m]});g([-r*.18,o+2.2,0],[.1,.1,.1],{col:"#e8406a",mat:Ei})}else if(u==="butik")for(let m of[-r*.32,-r*.18,-r*.04])ie(s,m,o+.85,0,.02,.5,{n:6,col:qn,mat:Xn}),s.add(new un(.3,.95,14,1,!0),{at:[m,o+1.6,.16],col:["#ff5fa8","#7ec8ff","#ffe066"][Math.round((m+r*.32)/(r*.14))%3],mat:Bt}),g([m,o+2.12,.16],[.13,.2,.1],{col:["#ff5fa8","#7ec8ff","#ffe066"][Math.round((m+r*.32)/(r*.14))%3]});else if(u==="kuafor")for(let m=0;m<10;m++)s.add(new we(.16,.16,.14,14),{at:[r*.45,o+1.3+m*.14,.3],col:["#e8406a","#ffffff","#3f6fc0"][m%3],mat:Zs});else for(let m=0;m<4;m++){let x=-r*.36+m*.95;ie(s,x,o+.85,.12,.16,.5,{r2:.1,n:10,col:"#3a2a4c"}),s.add(new dn(.13,.03,7,16),{at:[x,o+1.48,.14],col:qn,mat:Xn}),g([x,o+1.64,.14],[.06,.06,.06],{nu:6,nv:4,col:"#9fe8ff",mat:Ei})}for(let m=0;m<f;m++)g([-r*.4+m*.36,o+d+.62,-.16],[.13,.13,.05],{nu:8,nv:5,col:"#ffd23f",mat:Zs});return new Zt(s.build(),e)}var ye=Math.PI,Ae=i=>document.querySelector(i),tf=new URLSearchParams(location.search),mn=window.G3={on:!1,view:"sehir"},af=matchMedia("(pointer:coarse)").matches||innerWidth<700,on=tf.has("q")?+tf.get("q"):af?2:3,Ai,Vr,Qs,Ri,zo,le,_e;var bn,oc,lf,ef,Zh,te=null,Ve,$t,Re=null,ei=16.6,ac=-99,No=1,$h=0,mi=[],ys=[],lc=[],Hr=[],vs;var be,er="world",nf=[],cc=[],sf="",Gx=!0,ae=new V(8,.16,21),Js=new V,rn=new V,MM=new V,$n=0,An=.55,Gr=.2,js=5.4,xs=5.4,rc=0,Ye=null;var Dn={},Ci={x:0,y:0,on:!1};try{Vr=document.createElement("canvas"),Vr.id="g3",Ai=new Ao({canvas:Vr,antialias:on<3,powerPreference:"high-performance",stencil:!1}),mn.on=!0}catch(i){console.warn("3B yok",i)}var ic={a:null};function Wx(){if(!mn.on)return;document.body.prepend(Vr),document.body.classList.add("g3"),Ai.toneMapping=Os,Ai.toneMappingExposure=1.02,Ai.shadowMap.enabled=!0,Ai.shadowMap.type=za,le=new fn(56,1,.15,1500),_e=new hi,_e.fog=new lo("#fff",.00155),oc=Wh(),_e.add(oc);let i=new yi("#fff",3);i.castShadow=!0;let t=on>=3?2048:on===2?1536:1024;i.shadow.mapSize.set(t,t),i.shadow.bias=-4e-4,i.shadow.normalBias=.045;let e=on>=3?46:34;Object.assign(i.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:260}),_e.add(i,i.target);let n=new Ns;_e.add(n),bn={sun:i,hemi:n,scene:_e,dir:new V,e,sz:t};for(let r=0;r<(on>=3?5:3);r++){let a=new Fs("#ffb765",0,15,1.7);_e.add(a),nf.push(a)}lf=new Xs(Ai),ef=new hi,ef.add(Wh()),Qs=new Xl(Ai,new ln(4,4,{type:Ln,samples:on>=3?4:0})),Ri=new ql(_e,le),zo=new Nr(new Yt(4,4),.34,.6,.92),Qs.addPass(Ri),Qs.addPass(zo),Qs.addPass(new Yl),Yx(),t_(),hc(),addEventListener("resize",hc),Ve=new ps(CH,0),Ve.g.position.copy(ae),_e.add(Ve.g),te=new Uo(_e,Dd()),Fd(),Ud(!0),n_(),__(),requestAnimationFrame(Wd),mn.ready=!0}function hc(){let i=innerWidth,t=innerHeight;No=Math.min(devicePixelRatio||1,on>=3?1.75:on===2?1.6:1.1)*(mn.scale||1),Ai.setPixelRatio(No),Ai.setSize(i,t,!1),Qs.setPixelRatio(No),Qs.setSize(i,t),zo.setSize(i*No/2,t*No/2),le.aspect=i/t,le.updateProjectionMatrix()}var wd=[["#e8b7a0","#f0d9a8","#b9d3c2","#f3c6c0","#cfd6e6","#e5a98a","#f6efe0","#c9b7d8","#a9c6d6","#ecc27e"],["#fbf7ee","#f3efe6","#eef3f6","#fffaf0","#dfeaf0","#f6ead8"],["#e6cfa6","#d9bd8e","#ecd9b8","#cfae7e","#e2c39a","#f0e2c6"],["#c9d6c0","#d8c0a8","#b8c8d0","#e6d6bc","#c4a88e","#dfe3d6"]],Xx={ist:1,izm:1,can:1,ant:1,bod:1,sam:1,trb:1,riz:1,hat:1,van:1};function Dd(){let i=Math.max(0,CITIES.findIndex(e=>e.id===S.city)),t=CITIES[i];return{id:t.id,seed:7+i*13,mark:t.id==="ist"?"kule":t.ic==="kule"?"saat":t.ic,coast:!!Xx[t.id],bridge:t.id==="ist"||t.id==="can",islet:t.id==="ist"||t.id==="bod",low:on<3,pal:t.id==="ist"?wd[0]:wd[{bod:1,ant:1,izm:1,den:1,kap:2,mar:2,urf:2,gaz:2,kon:2,hat:2,ada:2,mlk:3,edi:3}[t.id]??[0,3][i%2]]}}function Ud(i){fe.time.value=fe.time.value||20,sf="",Wr();let t=te.V.ev;if(ae.set(i?6:44,.16,i?22:0),!i&&!te.coast&&ae.set(36,.16,0),$n=i?-2.3:-ye/2,An=i?$n+ye:ye/2,$t){let e=te.home;$t.p.set(e.x,0,e.z),$t.a=-ye/2,$t.v=0}Re=null,ac=-99,Ks=null,zd()}function qx(){dc(()=>{mi.forEach(i=>{_e.remove(i.c.g),i.c.dispose()}),ys.forEach(i=>_e.remove(i.m)),Hr.forEach(i=>_e.remove(i.m)),vs&&_e.remove(vs.m),lc.forEach(i=>_e.remove(i.g)),cc.forEach(i=>{_e.remove(i),i.geometry.dispose()}),cc=[],mi=[],ys=[],Hr=[],lc=[],te.dispose(),te=new Uo(_e,Dd()),Fd(),Ud(!1),kd()})}var Td={},Br=(i,t)=>Td[i]||(Td[i]=t());function Nd(i,t){let e=npcDoll(i,t);e.shoes=e.shoes||"spor",e.dress==="yok"&&!e.top&&(e.top=t==="e"?"m_tisort":"tisort");let n=a=>a[Math.floor(i()*a.length)],s=a=>baseKeys(a,t);i()<.4?(e.dress=n(s("dress")),e.col.dress=n(Object.keys(CLN))):(e.dress="yok",e.top=n(s("top")),e.bottom=n(s("bottom")),e.col.top=n(Object.keys(CLN)),e.col.bottom=n(Object.keys(CLN))),e.shoes=n(s("shoes").filter(a=>a!=="yok")),e.col.shoes=n(Object.keys(CLN));let r=n(s("acc"));return e.acc=i()<.55?[r]:[],e.mk=Object.assign({lip:"yok",shadow:"yok",eye:"#5b3a29",blush:t!=="e",sim:!1},e.mk),t!=="e"&&(e.mk.lip="#ff7aa8"),e}function Fd(){let i=pn(te.cfg.seed+dayNum()),t=on>=3?14:on===2?9:5,e=[[1,2],[2,2],[2,1],[2,3],[1,3],[2,2]].map(([r,a])=>{let[o,c]=$s[r],[l,f]=ms[a],d=.9;return[[o-d,l-d],[c+d*.7,l-d],[c+d*.7,f+d],[o-d,f+d]]});e.push([[33,-90],[38.6,-90],[38.6,90],[33,90]],[[33,-60],[38.6,-60],[38.6,120],[33,120]],[[-15,-12],[-3,-12],[-2,11],[-16,11]]);for(let r=0;r<t;r++){let a=i()<.5?"e":"k",o=new ps(Nd(i,a),1),c=e[[0,6,1,8,2,3,7,1,4,8,6,0,5,3][r%14]];_e.add(o.g);let l={c:o,P:c,d:i()<.5?1:-1,t:i()*4,sp:1.05+i()*.5,x:0,z:0,a:0,wait:0,off:(i()-.5)*.5};Od(l),mi.push(l)}let n=[[[21.6,-112],[21.6,107],[-104,107],[-104,-112]],[[26.6,37.4],[26.6,-42.4],[-104.6,-42.4],[-104.6,37.4]]].map((r,a)=>{let o=[];for(let f=0;f<4;f++){let d=r[(f+3)%4],h=r[f],u=r[(f+1)%4],g=[d[0]-h[0],d[1]-h[1]],m=[u[0]-h[0],u[1]-h[1]],x=Math.hypot(...g),p=Math.hypot(...m),w=[h[0]+g[0]/x*5,h[1]+g[1]/x*5],T=[h[0]+m[0]/p*5,h[1]+m[1]/p*5];for(let b=0;b<=6;b++){let P=b/6;o.push([(1-P)**2*w[0]+2*P*(1-P)*h[0]+P*P*T[0],(1-P)**2*w[1]+2*P*(1-P)*h[1]+P*P*T[1]])}}let l=[0];for(let f=1;f<=o.length;f++){let d=o[f-1],h=o[f%o.length];l.push(l[f-1]+Math.hypot(h[0]-d[0],h[1]-d[1]))}return{pts:o,D:l,L:l[l.length-1]}}),s=on>=3?9:on===2?6:4;for(let r=0;r<s;r++){let a=r%3===0,o=a?"#ffc400":Xh[(r*3+te.cfg.seed)%Xh.length],c=new Zt(Br("c"+o+a,()=>qh(o,{taxi:a})),te.mat);c.castShadow=c.receiveShadow=!0,_e.add(c);let l=n[r%2];ys.push({m:c,l,s:l.L*((r>>1)+.3*(r%2))/Math.ceil(s/2),v:0,x:0,z:0,a:0})}if($t?$t.m.material=te.mat:($t={p:new V(14,0,33.4),a:-ye/2,v:0,st:0},$t.m=new Zt(qh("#ff6fae",{cab:!1}),te.mat),$t.m.castShadow=$t.m.receiveShadow=!0,_e.add($t.m)),vs={m:new Zt(Br("tram",Md),te.mat),z:-90,d:1,w:0},vs.m.castShadow=!0,vs.m.position.x=-42,_e.add(vs.m),te.coast){let r=new Zt(Br("ferry",Yh),te.mat);_e.add(r),Hr.push({m:r,x:86,z:120,d:-1,sp:4.6,k:0,L:1});let a=new Zt(Br("ferry",Yh),te.mat);_e.add(a),Hr.push({m:a,x:168,z:-210,d:1,sp:5.4,k:1,L:1});for(let f=0;f<4;f++){let d=["#2f6fc0","#d9374a","#2f8f7a","#f2a03d"][f],h=new Zt(Br("b"+d,()=>yd(d)),te.mat);h.scale.setScalar(1.3),_e.add(h),Hr.push({m:h,x:[52,64,70,56][f],z:[26,58,-44,-78][f],d:0,sp:0,k:f===2?2:-1,L:0})}let[o,c]=Br("gull",bd),l=new En({vertexColors:!0,side:cn,roughness:.8});for(let f=0;f<(on>=3?14:8);f++){let d=new _n,h=new Zt(o,l),u=new Zt(c,l),g=new Zt(c,l);u.scale.x=-1,d.add(h,u,g),d.scale.setScalar(1.25),_e.add(d),lc.push({g:d,l:u,q:g,c:[52+i()*30,8+i()*9,-50+i()*110],r:7+i()*13,s:(.25+i()*.25)*(i()<.5?1:-1),p:i()*6,f:i()*9})}}}function Od(i){let t=i.P.length,e=Math.floor(i.t)%t,n=i.t%1,s=i.P[e],r=i.P[(e+1)%t];i.x=ft(s[0],r[0],n),i.z=ft(s[1],r[1],n)}function Wr(){if(!te)return;let i=shopsOf(S.city),t=S.city+JSON.stringify(i.map(e=>e?[e.type,e.lvl]:0));t!==sf&&(sf=t,cc.forEach(e=>{_e.remove(e),e.geometry.dispose()}),(Wr.s||[]).forEach(e=>{_e.remove(e),e.material.map.dispose(),e.material.dispose()}),Wr.s=[],cc=te.plots.map((e,n)=>{let s=i[n]||null,r=Sd(e,s,te.mat2,s&&SHOPT[s.type]);if(r.position.set(e.x,0,e.z),r.castShadow=r.receiveShadow=!0,_e.add(r),s){let a=te.sign(e.x,4.5600000000000005+s.lvl*.55+.5,e.z-.2,SHOPT[s.type].sign,0,4.4,"#ffffff",Rt(SHOPT[s.type].c,.72));_e.attach(a),Wr.s.push(a)}return r}))}function zd(){let i=te.scr,t=i.getContext("2d"),e=CITIES.findIndex(c=>c.id===S.city),n=Ye&&EV&&EV.e.t==="konser"&&!EV.e.shop?EV.e:cityEvents(e).find(c=>c.t==="konser"),s=fe.time.value,r=t.createLinearGradient(0,0,512,288);r.addColorStop(0,"#ff4f9e"),r.addColorStop(.5,"#8b3fe0"),r.addColorStop(1,"#2f5fd8"),t.fillStyle=r,t.fillRect(0,0,512,288),t.globalAlpha=.25;for(let c=0;c<26;c++){let l=.35+.65*Math.abs(Math.sin(s*2.2+c*1.7)*Math.cos(s*1.3+c));t.fillStyle="#fff",t.fillRect(c*20+2,288-120*l,14,120*l)}t.globalAlpha=1,t.fillStyle="#fff",t.textAlign="center";let a=n?n.n.replace(" Konseri",""):"GEZGİN MODA",o=74;do t.font=`900 ${o}px -apple-system,"Segoe UI",Roboto,sans-serif`,o-=4;while(t.measureText(a).width>470);t.fillText(a,256,140),t.font='700 30px -apple-system,"Segoe UI",Roboto,sans-serif',t.fillText(Ye?"CANLI":n?"BU AKŞAM SAHNEDE":CITIES[e].n.toLocaleUpperCase("tr"),256,194),te.scrT.needsUpdate=!0}function Yx(){let i=new hi,t=lf.fromScene(new Io,.04).texture;i.environment=t,i.environmentIntensity=.42;let e=new yi("#fff1e0",2.15);e.position.set(2.2,4.2,4.4),e.castShadow=!0,e.shadow.mapSize.set(on>=3?2048:1024,on>=3?2048:1024),Object.assign(e.shadow.camera,{left:-3,right:3,top:3,bottom:-1.5,far:14}),e.shadow.bias=-5e-4,e.shadow.normalBias=.012,e.shadow.radius=5;let n=new yi("#ff9ccf",1.5),s=new yi("#8fb6ff",1.2);n.position.set(-3,2.4,-3.4),s.position.set(3.2,2,-3);let r=new Ns("#e9e4ff","#b08a9c",.7);i.add(e,n,s,r);let a=Zx(),o=new pe;o.add(new we(.92,1,.1,56),{at:[0,-.05,0],col:"#fff4fa",mat:[.18,.1,11]}),o.add(new dn(.96,.03,10,72),{at:[0,-.02,0],rot:[ye/2,0,0],col:"#f2b740",mat:[.2,1,11]});let c=new Zt(o.build(),a);c.receiveShadow=!0,i.add(c),be={sc:i,key:e,rim:n,rim2:s,he:r,sets:{},mt:a,c:null,rot:.25,rv:0,foc:"full",f:{y:.85,s:2},z:1,set:null};let l=128,f=new Je;f.setAttribute("position",new He(new Float32Array(l*3).fill(-50),3));let d=be.sp=new Ds(f,new Ne({transparent:!0,depthWrite:!1,blending:bi,uniforms:{a:{value:0}},vertexShader:"void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=60./-q.z;}",fragmentShader:"uniform float a;void main(){vec2 p=abs(gl_PointCoord-.5);float d=max(0.,1.-(p.x*p.y*90.+length(p)*2.));gl_FragColor=vec4(vec3(1.,.86,.5)*d*a*1.6,1.);}"}));d.frustumCulled=!1,d.v=Array.from({length:l},()=>[0,0,0]),i.add(d)}var sc;function Zx(){if(!sc){let i=new hi;sc=null}return sc||(sc=$x())}function $x(){return ec({side:cn})}function Jx(i){let t=new pe,e=new _n,n=[.6,0,11],s=[.4,0,3],r=[.22,1,11],a=[.6,0,7],o=(h,u,g,m=.045)=>t.ell([h,u,g],[m,m,m],{nu:9,nv:7,col:"#fff0c0",mat:[.4,0,3]}),c=(h,u,g,m,x=9,p=1)=>{let w=Math.cos(m),T=Math.sin(m),b=(_,E)=>[h+_*w+E*T,u-_*T+E*w];for(let _ of[-g/2,g/2]){let[E,v]=b(_,0);t.tube([[E,0,v],[E,1.75,v]],.02,{n:1,col:"#d9dee6",mat:r})}{let[_,E]=b(-g/2,0),[v,y]=b(g/2,0);t.tube([[_,1.75,E],[v,1.75,y]],.02,{n:1,col:"#d9dee6",mat:r})}let P=pn(p),M=["#ff5fa2","#7ec8ff","#ffe066","#c78bff","#7be0b4","#ff8a5c","#ffffff","#e8406a"];for(let _=0;_<x;_++){let E=(_+.5)/x-.5,v=.55+P()*.6,y=M[Math.floor(P()*8)],[C,U]=b(E*g*.94,0);t.grid(12,4,(F,X)=>{let k=F*2*ye,G=.09+.12*X,Q=Math.sin(k)*.035,Z=Math.cos(k)*(X<.1?.17:G+.08),[Y,H]=b(E*g*.94+Q,Z);return[Y,1.66-X*v,H]},{wrap:!0,out:()=>[C,1.3,U],col:y,mat:[.85,0,11]})}},l=(h,u,g=9,m=4.4)=>{t.grid(24,8,(x,p)=>{let w=(x-.5)*3.1;return[Math.sin(w)*g*1.05,p*m*1.6,-Math.cos(w)*3.3+.2]},{col:(x,p)=>p<.17?u:h,mat:n,out:()=>[0,2,-20]})},f=(h,u=n,g=6)=>t.add(new we(16,16,.04,48),{at:[0,-.12,0],col:h,mat:u});if(i==="konser"){f("#3a2c50",[.22,.1,11]),l("#4a2f6e","#38225a");for(let h of[-1,1]){for(let u=0;u<9;u++){let g=h*(1.55+u*.13);t.tube([[g,0,-2.7+.1*(u%2)],[g+.03,2,-2.62+.1*(u%2)],[g,4.2,-2.7+.1*(u%2)]],.09,{seg:8,n:6,col:"#c2255f",mat:[.7,0,11]})}xe(t,[h*2.35,1.45,-1.5],[.62,.85,.05],{e:.2,ry:-h*.6,col:"#fff2f8",mat:n}),xe(t,[h*2.33,1.45,-1.45],[.52,.74,.05],{e:.2,ry:-h*.6,col:"#a8c4dc",mat:[.03,.9,11]});for(let u=0;u<14;u++){let g=u/14*2*ye,m=Math.sin(g)*.57,x=Math.cos(h*.6),p=Math.sin(h*.6);o(h*2.33+m*x,1.45+Math.cos(g)*.8,-1.4+m*p)}xe(t,[h*2.3,.42,-1.3],[.75,.42,.3],{e:.2,ry:-h*.6,col:"#ff9ccf",mat:n})}for(let h=0;h<5;h++)t.add(new we(.11,.15,.3,14),{at:[-1.6+h*.8,3.6,-1.9],rot:[.5,0,0],col:"#1c1826",mat:n}),o(-1.6+h*.8,3.48,-1.82,.09);c(-1,-2.3,1.5,.1,8,4),c(1.1,-2.3,1.4,-.1,8,9)}else if(i==="defile"){f("#efe8f6",[.12,.1,11],9),t.box(0,-.06,2.6,1.9,.1,11,{col:"#ffffff",mat:[.1,.1,11]});for(let h of[-1,1])t.box(h*.98,-.02,2.6,.05,.06,11,{col:"#ff8fd0",mat:s});for(let h=0;h<4;h++){let u=-1-h*.62,g=1.5+h*.28,m=2.9+h*.22,x=[];for(let p=0;p<=24;p++){let w=ye*p/24;x.push([Math.cos(w)*g,Math.sin(w)*g*.55+m-g*.55,u])}t.tube([[g,0,u],...x,[-g,0,u]],.06,{seg:7,n:60,col:["#ff5fa8","#ff8fd0","#c78bff","#8b5cff"][h],mat:s})}l("#6b4bb0","#583a9c");for(let h of[-1,1])for(let u=0;u<2;u++)for(let g=0;g<4;g++)xe(t,[h*(1.75+u*.8),.24+u*.12,.4+g*1.05],[.26,.24+u*.12,.26],{e:.25,col:"#ffffff",mat:n})}else if(i==="cekim"){let h="#f7b7cf",u="#ffd9e6";t.grid(30,20,(g,m)=>{let x=(g-.5)*19,p=m*1.9;return p<.6?[x,-.1,3-p/.6*4.2]:p<.9?[x,-.1+1.2*(1-Math.cos((p-.6)/.3*ye/2)),-1.2-1.2*Math.sin((p-.6)/.3*ye/2)]:[x,1.1+(p-.9)*5,-2.4]},{col:(g,m)=>m>.5?h:u,mat:[.9,0,11],out:()=>[0,-9,-9]}),f("#d8c4d2",n,8);for(let g of[-1,1]){t.tube([[g*2.1,0,-.6],[g*2.1,2.3,-.6]],.025,{n:1,col:"#23202e",mat:n});for(let m=0;m<3;m++){let x=m*2.09;t.tube([[g*2.1,.5,-.6],[g*2.1+Math.sin(x)*.4,-.08,-.6+Math.cos(x)*.4]],.018,{n:1,col:"#23202e",mat:n})}xe(t,[g*2,2.2,-.45],[.62,.62,.12],{e:.15,ry:-g*.6,col:"#23202e",mat:n}),xe(t,[g*1.95,2.2,-.36],[.56,.56,.06],{e:.15,ry:-g*.6,col:"#fff6e6",mat:s})}xe(t,[-1.7,.32,-1.5],[.34,.42,.34],{e:.12,ry:.4,col:"#ffffff",mat:n}),t.ell([1.6,.3,-1.55],[.42,.42,.42],{nu:26,nv:18,col:"#ff8fb8",mat:n}),t.add(new un(.34,.9,28),{at:[2.2,.35,-1.7],col:"#ffd166",mat:n})}else if(i==="dolap"){f("#c99b6d",a),l("#cdbcf4","#b09ae6");for(let h of[-1,1]){let u=h*1.95;for(let m of[.02,.95,2.55])t.box(u,m,-2.05,1.7,.05,.6,{col:"#fffaf4",mat:n});for(let m of[-.85,.85])t.box(u+m,1.28,-2.05,.05,2.55,.6,{col:"#fffaf4",mat:n});t.box(u,1.28,-2.36,1.7,2.55,.04,{col:"#efe4f6",mat:n});let g=pn(h+5);for(let m=0;m<4;m++){let x=u-.6+m*.4;xe(t,[x,.2,-2],[.13,.13,.2],{e:.3,col:["#ff5fa2","#7ec8ff","#ffe066","#c78bff"][m],mat:n}),xe(t,[x,.58+.03*(m%2),-2.05],[.16,.1,.2],{e:.25,col:["#ffffff","#ff9ccf","#7be0b4","#ff8a5c"][(m+(h>0?1:0))%4],mat:n})}c(u,-2,1.5,0,8,h*3+8);for(let m=0;m<3;m++)xe(t,[u-.5+m*.5,2.72,-2.05],[.2,.13,.2],{e:.2,col:["#ff8fc8","#ffd166","#8fd3ff"][m],mat:n})}xe(t,[0,1.55,-2.7],[.72,1.25,.05],{e:.25,col:"#f2b740",mat:r}),xe(t,[0,1.55,-2.65],[.63,1.15,.05],{e:.25,col:"#a9c2dc",mat:[.04,.85,11]}),t.add(new we(1.9,1.9,.03,48),{at:[0,-.1,0],col:"#ff9ccf",mat:[1,0,11]}),t.add(new we(1.7,1.7,.034,48),{at:[0,-.1,0],col:"#fff2f8",mat:[1,0,11]})}else{let h=(SHOPT[i]||SHOPT.butik).c;f("#d9b48a",a),l(Rt(h,1.5),Rt(h,.86));for(let u of[-1,1]){let g=u*1.9;for(let m=0;m<3;m++){t.box(g,.75+m*.62,-2.2,1.5,.05,.42,{col:"#b9845a",mat:a});for(let x=0;x<5;x++){let p=g-.6+x*.3,w=.78+m*.62,T=(m*5+x)%4,b=["#ff5fa8","#ffe066","#7ec8ff","#c78bff"][T];if(i==="cicek"){t.add(new we(.08,.06,.16,10),{at:[p,w+.08,-2.2],col:"#c06a45",mat:n});for(let P=0;P<4;P++)t.ell([p+Math.sin(P*1.6)*.06,w+.24,-2.2+Math.cos(P*1.6)*.06],[.055,.055,.055],{nu:7,nv:5,col:b,mat:n})}else i==="kafe"?t.add(new we(.07,.055,.12,14),{at:[p,w+.06,-2.2],col:T%2?"#ffffff":b,mat:[.2,0,11]}):i==="pastane"?(t.add(new we(.1,.1,.09,18),{at:[p,w+.05,-2.2],col:b,mat:n}),t.ell([p,w+.14,-2.2],[.09,.07,.09],{nu:9,nv:6,col:"#fff6fa",mat:n})):i==="taki"?(t.add(new dn(.06,.014,7,18),{at:[p,w+.1,-2.15],col:"#f2b740",mat:r}),t.ell([p,w+.17,-2.15],[.028,.028,.028],{nu:7,nv:5,col:"#9fe8ff",mat:[.05,.2,11]})):i==="kuafor"?t.add(new we(.045,.05,.2,12),{at:[p,w+.1,-2.2],col:b,mat:[.2,0,11]}):xe(t,[p,w+.07,-2.2],[.1,.07,.14],{e:.25,col:b,mat:n})}}i==="butik"&&c(g*.62,-1.75,1.1,u*-.3,7,u+4)}xe(t,[0,1.6,-2.75],[.62,1,.05],{e:.25,col:"#fff8ee",mat:n}),xe(t,[0,1.6,-2.7],[.54,.92,.05],{e:.25,col:"#a9c2dc",mat:[.04,.85,11]});for(let u=0;u<4;u++)t.tube([[-1.5+u,4.2,-1.4],[-1.5+u,3.2,-1.4]],.012,{n:1,col:"#23202e",mat:n}),o(-1.5+u,3.12,-1.4,.09)}let d=new Zt(t.build(),be.mt);return d.receiveShadow=!0,d.castShadow=!1,e.add(d),e}function rf(i,t){let e=be,n=t;if(e.set!==n){e.set&&e.sets[e.set]&&(e.sets[e.set].visible=!1),e.sets[n]||(e.sets[n]=Jx(n),e.sc.add(e.sets[n])),e.sets[n].visible=!0,e.set=n;let r={konser:["#ff7fc8","#7f8fff"],defile:["#ff9ccf","#a08bff"],cekim:["#ffd0b8","#ffc0dc"]}[n]||["#ffb6d6","#a9c4ff"];e.sc.background=new Vt({konser:"#38225a",defile:"#583a9c",cekim:"#f2b2ca",dolap:"#b7a4ec"}[n]||Rt((SHOPT[n]||SHOPT.butik).c,.9)),e.rim.color.set(r[0]),e.rim2.color.set(r[1])}let s=JSON.stringify(i);if(!e.c)e.c=new ps(i,0),e.sc.add(e.c.g),e.c.sig=s,e.pop=0;else if(e.c.sig!==s){let r=e.who!==i;e.c.set(i),e.c.sig=s,r||(e.tw=1,Kx())}e.c.g.parent!==e.sc&&e.sc.add(e.c.g),e.who=i,e.c.g.visible=!0,e.c.mode="poz"}function Kx(){let i=be,t=i.sp.geometry.attributes.position,e=i.foc==="head"?1.42:i.foc==="feet"?.12:.9;for(let n=0;n<t.count;n++){let s=Math.random()*2*ye,r=.28+Math.random()*.2;t.setXYZ(n,Math.sin(s)*r,e+(Math.random()-.5)*(i.foc==="full"?1.1:.3),Math.cos(s)*r),i.sp.v[n]=[Math.sin(s)*(.3+Math.random()*.5),.3+Math.random()*.7,Math.cos(s)*(.3+Math.random()*.5)]}t.needsUpdate=!0,i.sp.material.uniforms.a.value=1}function Qx(i,t){let e=be;e.rv*=Math.exp(-i*3),e.rot+=e.rv*i,!e.drag&&Math.abs(e.rv)<.05&&(e.rot+=-e.rot%(2*ye)*0);let n=e.c;if(n){e.tw=(e.tw||0)*Math.exp(-i*3.2),n.g.position.set(0,0,0),n.g.rotation.y=e.rot+e.tw*e.tw*0+(e.tw>.02?Math.sin((1-e.tw)*ye)*.35:0);let x=1+.03*Math.sin(Math.min(1,(1-e.tw)*1.2)*ye)*(e.tw>.02?1:0);n.g.scale.set(x,2-x,x),n.pose(i,0,{mode:e.foc==="full"?"poz":"idle"})}let s=e.sp.geometry.attributes.position,r=e.sp.material.uniforms.a;if(r.value>.01){r.value*=Math.exp(-i*2.6);for(let x=0;x<s.count;x++){let p=e.sp.v[x];s.setXYZ(x,s.getX(x)+p[0]*i,s.getY(x)+p[1]*i,s.getZ(x)+p[2]*i),p[1]-=i*.8}s.needsUpdate=!0}let a={full:[.87,1.95],head:[1.4,.8],face:[1.42,.62],body:[1.05,1.15],feet:[.22,.72],legs:[.62,1.3]}[e.foc]||[.87,1.95],o=1-Math.exp(-i*6);e.f.y+=(a[0]-e.f.y)*o,e.f.s+=(a[1]-e.f.s)*o;let c=innerWidth,l=innerHeight,f=Vr.getBoundingClientRect(),d=c/f.width,h=l/f.height,u=t&&t.width>10&&t.height>10?{x:(t.left-f.left)*d,y:(t.top-f.top)*h,w:t.width*d,h:t.height*h}:{x:0,y:0,w:c,h:l};le.fov=26,le.aspect=c/l;let m=Math.max(e.f.s*e.z*l/u.h,e.f.s*e.z*.52*c/u.w/le.aspect)/2/Math.tan(le.fov*ye/360);le.position.set(0,e.f.y+.1+(1-e.z)*.1,m),le.lookAt(0,e.f.y,0),le.setViewOffset(c,l,c/2-(u.x+u.w/2),l/2-(u.y+u.h/2),c,l),le.updateProjectionMatrix(),Ri.scene=e.sc}var pi,kr=new Map,fc=[],jx=0,Fo=new Map;function t_(){let i=document.createElement("canvas"),t=new Ao({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.setPixelRatio(1),t.toneMapping=Os;let e=new hi;e.environment=new Xs(t).fromScene(new Io,.04).texture,e.environmentIntensity=.6;let n=new yi("#fff3e2",2.5);n.position.set(1.6,3,4);let s=new yi("#ffb0d8",1);s.position.set(-3,2,-3),e.add(n,s,new Ns("#eceaff","#b89aa6",1)),pi={c:i,r:t,sc:e,ch:{},cam:new Vi(-1,1,1,-1,.01,20)},new MutationObserver(r=>{for(let a of r)for(let o of a.addedNodes)o.nodeType===1&&(o.matches&&o.matches("[data-d3]")?Jh(o):o.querySelectorAll&&o.querySelectorAll("[data-d3]").forEach(Jh))}).observe(document.body,{childList:!0,subtree:!0}),document.querySelectorAll("[data-d3]").forEach(Jh)}mn.tag=i=>{let t=++jx;if(Fo.set(t,JSON.stringify(i)),Fo.size>900){let e=Fo.keys().next().value;Fo.delete(e)}return`<g data-d3="${t}"></g>`};function Jh(i){let t=i.closest("svg");if(!t||t.id==="avatar"||t.id==="npc")return;let e=Fo.get(+i.dataset.d3);if(!e)return;let n=t.getAttribute("viewBox")||"40 20 220 330",s=n+e,r=kr.get(s);if(r){Bd(i,n,r);return}fc.push({g:i,vb:n,s:e,key:s})}function Bd(i,t,e){let[n,s,r,a]=t.split(/[ ,]+/);i.innerHTML=`<image x="${n}" y="${s}" width="${r}" height="${a}" href="${e}" preserveAspectRatio="none"/>`}function e_(){let i=performance.now(),t=er==="studio"||!Gx?14:9;for(;fc.length&&performance.now()-i<t;){let e=fc.shift();if(!e.g.isConnected)continue;let n=kr.get(e.key);if(!n){let s=JSON.parse(e.s),r=s.g==="e"?"e":"k",[a,o,c,l]=e.vb.split(/[ ,]+/).map(Number),f=pi.ch[r];f?f.sg!==e.s&&(f.set(s),f.sg=e.s):(f=pi.ch[r]=new ps(s,1),pi.sc.add(f.g),f.sg=e.s);for(let w in pi.ch)pi.ch[w].g.visible=w===r;f.t=0,f.blink=9,f.spd=0,f.mode="sabit",f.pose(.001,0),f.g.rotation.y=l>200?.22:.3;let d=1/300,h=Math.min(2,200/Math.max(c,l)),u=Math.round(c*h),g=Math.round(l*h);pi.r.setSize(u,g,!1);let m=(a+c/2-150)*d,x=(557-o-l/2)*d,p=pi.cam;p.left=-c/2*d,p.right=c/2*d,p.top=l/2*d,p.bottom=-l/2*d,p.position.set(m,x+.25,5),p.lookAt(m,x,0),p.updateProjectionMatrix(),pi.r.render(pi.sc,p),n=pi.c.toDataURL("image/png"),kr.set(e.key,n),kr.size>500&&kr.delete(kr.keys().next().value)}Bd(e.g,e.vb,n)}}var Zn={},Ks=null,_s=null;function n_(){let i=Ae("#v-sehir");i.innerHTML=`<div id="g3touch"></div><div id="g3lab"></div><div class="loc glass" id="g3loc"></div><button id="g3map" class="glass" title="Yerler"><canvas width="220" height="220"></canvas></button><div id="g3joy"><i></i></div><div id="g3btn"><button id="g3car" class="glass">${I("car")}</button></div><button id="g3act" class="btn"></button><div class="travel glass" id="g3trv"></div><div id="g3hint" class="glass"></div>`;let t=document.createElement("div");t.id="g3fade",document.body.append(t);let e=document.createElement("div");e.id="g3show",e.innerHTML="<b></b><span>Geçmek için dokun</span>",document.body.append(e),e.onclick=()=>{Ye&&(Ye.end=1)};let n=Ae("#g3touch"),s=Ae("#g3joy"),r=s.firstElementChild,a=null,o=null,c,l,f,d,h=new Map,u=0;n.addEventListener("pointerdown",m=>{n.setPointerCapture(m.pointerId),h.set(m.pointerId,[m.clientX,m.clientY]);let x=n.getBoundingClientRect();m.pointerType!=="mouse"&&m.clientX-x.left<x.width*.48&&a===null?(a=m.pointerId,c=m.clientX,l=m.clientY,s.classList.add("on"),s.style.left=c-x.left+"px",s.style.top=l-x.top+"px",s.style.bottom="auto",r.style.transform=""):o===null?(o=m.pointerId,f=m.clientX,d=m.clientY,uc=0):u=0,Kh()}),n.addEventListener("pointermove",m=>{if(h.has(m.pointerId)){if(h.set(m.pointerId,[m.clientX,m.clientY]),m.pointerId===a){let x=(m.clientX-c)/52,p=(m.clientY-l)/52,w=Math.hypot(x,p);w>1&&(x/=w,p/=w),Ci.x=x,Ci.y=p,Ci.on=!0,r.style.transform=`translate(${x*38}px,${p*38}px)`}else if(m.pointerId===o){let x=[...h.entries()].filter(([T])=>T!==a);if(x.length>1){let T=Math.hypot(x[0][1][0]-x[1][1][0],x[0][1][1]-x[1][1][1]);u&&(js=Te(js*u/T,2.4,13)),u=T;return}let p=m.clientX-f,w=m.clientY-d;f=m.clientX,d=m.clientY,An-=p*.0062,Gr=Te(Gr+w*.0045,-.12,1.15),uc=-p*.0062*60,Oo=2.2}}});let g=m=>{h.delete(m.pointerId),u=0,m.pointerId===a&&(a=null,Ci.x=Ci.y=0,Ci.on=!1,s.classList.remove("on"),s.style.cssText="",r.style.transform=""),m.pointerId===o&&(o=null)};n.addEventListener("pointerup",g),n.addEventListener("pointercancel",g),n.addEventListener("wheel",m=>{js=Te(js*(1+Math.sign(m.deltaY)*.09),2.4,13),m.preventDefault()},{passive:!1}),Ae("#g3act").onclick=()=>{SND.tap(),Ad()},Ae("#g3car").onclick=()=>{SND.tap(),Id()},Ae("#g3map").onclick=()=>{SND.tap(),r_()},addEventListener("keydown",m=>{if((m.target.tagName||"")==="INPUT"||m.target.tagName==="TEXTAREA"||!Bo())return;let x=m.code;Dn[x]=!0,/^Arrow|Space/.test(x)&&m.preventDefault(),x==="KeyE"&&!m.repeat&&Ad(),x==="KeyF"&&!m.repeat&&Id(),Kh()}),addEventListener("keyup",m=>{Dn[m.code]=!1}),addEventListener("blur",()=>{for(let m in Dn)Dn[m]=!1});for(let m of["#create .left","#event .left"]){let x=Ae(m),p=null,w;x.addEventListener("pointerdown",b=>{b.target.closest("button,input,.reqs")||(p=b.pointerId,w=b.clientX,x.setPointerCapture(p),be.drag=1)}),x.addEventListener("pointermove",b=>{if(b.pointerId!==p)return;let P=(b.clientX-w)*.012;w=b.clientX,be.rot+=P,be.rv=P*40});let T=b=>{b.pointerId===p&&(p=null,be.drag=0)};x.addEventListener("pointerup",T),x.addEventListener("pointercancel",T),x.addEventListener("wheel",b=>{be.z=Te(be.z*(1+Math.sign(b.deltaY)*.07),.45,1.25),b.preventDefault()},{passive:!1})}setTimeout(()=>Kh(),9e3),kd(),Ae("#g3hint").innerHTML=af?"Sol tarafta parmağını sürükleyerek yürü, sağ tarafta kamerayı çevir":"<b>W A S D</b> yürü · <b>Shift</b> koş · <b>fare</b> kamerayı çevir · <b>E</b> gir · <b>F</b> araba"}var uc=0,Oo=0,Ed=0;function Kh(){Ed||(Ed=1,setTimeout(()=>{let i=Ae("#g3hint");i&&i.classList.add("off")},2600))}var i_=()=>CITIES.findIndex(i=>i.id===S.city);function cf(i){let t=i_(),e=cityEvents(t),n=e.map((r,a)=>({e:r,j:a})).filter(r=>r.e.t===i),s=n.find(r=>S.done[r.e.id]===void 0);return i==="defile"&&S.city==="ist"&&finOk()&&!S.fin?{fin:1,n:"Moda Haftası Büyük Finali"}:s?{i:t,j:s.j,n:s.e.n}:n.length?{done:1}:null}function kd(){if(!Ae("#g3lab"))return;let i=Ae("#g3lab");i.innerHTML="",Zn.L=Object.entries(te.V).map(([t,e])=>{let n=document.createElement("div");return n.className="g3l",i.append(n),{k:t,v:e,d:n,t:""}})}function Vd(i,t){if(["konser","defile","cekim"].includes(i)){let e=cf(i);return[t.ic,e&&!e.done?e.n:t.n,e&&!e.done?"job":""]}if(t.plot!==void 0){let e=shopsOf(S.city),n=e[t.plot],s=plotsOf(S.city);return t.plot>=s.length?null:n?(accrue(n),["store",SHOPT[n.type].n+(n.pend>=1?` · ${fmt(n.pend)} altın`:""),n.pend>=incomeH(n)*2||n.stock<1?"job":""]):s[t.plot]>lvlOf(S.fame)?null:["plus","Boş arsa",""]}return[t.ic,t.n,""]}function Bo(){return er==="world"&&!Ye&&view==="sehir"&&Ae("#main").classList.contains("on")&&!Ae("#modal").classList.contains("on")&&!Ae("#sheet").classList.contains("on")&&!TUT}function Ad(){if(!_s||!Bo())return;let i=_s;if(i.npc){i.npc.wait=2.6,i.npc.say=1,i.npc.c.mode="el",s_(i.npc);return}if(S.travel&&i.k!=="seyahat"&&i.k!=="ev"&&i.k!=="vitrin"){toast("Yoldasın, inince bakabilirsin");return}if(["konser","defile","cekim"].includes(i.k)){let t=cf(i.k);if(!t){SND.no(),toast("Bugün burada iş yok, diğer mekânlara bak");return}if(t.done){toast(`Buradaki işi bitirdin. Yeni işler ${fmtT(slotLeft())} sonra`);return}dc(()=>{t.fin?startEvent(0,0,finEv()):startEvent(t.i,t.j)});return}if(i.v.plot!==void 0){Hd(i.v.plot);return}if(i.k==="vitrin"){setView("shop");return}if(i.k==="ev"){dc(()=>openCreate(!0));return}i.k==="seyahat"&&setView("map")}var Cd=["Kombinin çok iyi!","Bugün meydan çok kalabalık.","Bu ayakkabıları nereden aldın?","Vapura yetişmem lazım!","Akşam konser var, geliyor musun?","Seni dergide görmüştüm!","Martılar yine simidimi kaptı.","Boğaz bugün ne güzel.","Dükkânını duydum, uğrayacağım.","Stilist sen misin? Bana da bak bir ara!"];function s_(i){i.txt=Cd[Math.floor(Math.random()*Cd.length)],i.st=3.2,SND.ok()}function Hd(i){let t=shopsOf(S.city),e=t[i],n=plotsOf(S.city);if(!e){if(n[i]>lvlOf(S.fame)){toast(`Bu arsa Seviye ${n[i]}'de açılır`);return}buildMenu(i);return}accrue(e);let s=SHOPT[e.type];sheet(`<div class="in"><button class="xbtn" data-close>${I("x")}</button><h2 class="title">${s.n}</h2><p class="sm">Seviye ${e.lvl} · saatte ${fmt(incomeH(e))} altın · stok ${Math.floor(e.stock)}/${stockMax(e)}</p><div class="g3shop"><button class="btn" data-a="serve" data-v="${i}">${I("users")} Müşteriye bak</button><button class="btn gold" data-a="collect" data-v="${i}" data-g3s="${i}" ${e.pend<1?"disabled":""}>${I("coin")} ${fmt(e.pend)} topla</button><button class="btn ghost" data-a="restock" data-v="${i}" data-g3s="${i}">${I("box")} Stok al</button>${e.lvl<MAXL?`<button class="btn ghost" data-a="upgrade" data-v="${i}" data-g3s="${i}">${I("up")} Geliştir · ${fmt(upCost(e))}</button>`:""}</div></div>`)}document.addEventListener("click",i=>{let t=i.target.closest("[data-g3s]");t&&setTimeout(()=>{Wr(),Hd(+t.dataset.g3s)},30);let e=i.target.closest("[data-g3go]");if(e){closeSheet();let n=te.V[e.dataset.g3go];dc(()=>{Re=null,Ve.g.visible=!0,Ve.mode="idle",ae.set(n.x,.16,n.z+(n.z>30||e.dataset.g3go==="defile"?-2.2:n.plot!==void 0?1.6:2)),e.dataset.g3go==="seyahat"&&ae.set(40,.16,0);let s=n.x-ae.x,r=n.z-ae.z;$n=Math.atan2(s,r),An=$n+ye})}},!0);function r_(){let i='<div class="in"><button class="xbtn" data-close>'+I("x")+'</button><h2 class="title">'+CI(S.city).n+'</h2><p class="sm">Yürüyerek ya da arabayla git, acelen varsa buradan ışınlan.</p>';for(let[t,e]of Object.entries(te.V)){let n=Vd(t,e);if(!n)continue;let s=Math.round(Math.hypot(e.x-ae.x,e.z-ae.z));i+=`<div class="evc"><div class="ico">${I(n[0])}</div><div><b>${esc(n[1])}</b><span class="sm">${n[1]!==e.n&&e.plot===void 0?e.n+" · ":""}${s} m</span></div><button class="btn go ${n[2]?"":"ghost"}" data-g3go="${t}" style="padding:9px 14px">Git</button></div>`}sheet(i+"</div>")}function dc(i){let t=Ae("#g3fade");if(!t){i();return}t.classList.add("on"),setTimeout(()=>{try{i()}finally{setTimeout(()=>t.classList.remove("on"),90)}},230)}function o_(){let i=Ae("#g3map canvas");if(!i)return;let t=i.getContext("2d"),e=1.15;if(!Ks){Ks=document.createElement("canvas"),Ks.width=Ks.height=700;let s=Ks.getContext("2d");s.fillStyle="#6f7484",s.fillRect(0,0,700,700);let r=o=>(o+170)*2,a=o=>(o+175)*2;te.coast&&(s.fillStyle="#3f9ecb",s.fillRect(r(42),0,700,700));for(let[o,c,l,f,d]of te.map)s.fillStyle=d===1?"#f1d9c4":d===2?"#9fb0c6":d?"#e4d6c4":"#d9cdb9",s.fillRect(r(o),a(c),(l-o)*2,(f-c)*2)}let n=Re?$t.p:ae;t.save(),t.clearRect(0,0,220,220),t.beginPath(),t.arc(110,110,108,0,7),t.clip(),t.fillStyle=te.coast?"#3f9ecb":"#7d9a63",t.fillRect(0,0,220,220),t.translate(110,110),t.scale(e,e),t.drawImage(Ks,-(n.x+170)*2,-(n.z+175)*2);for(let{k:s,v:r,t:a}of Zn.L||[]){if(!a)continue;let o=(r.x-n.x)*2,c=(r.z-n.z)*2,l=Math.hypot(o,c),f=a[2]==="job";if(l>86){if(!f)continue;o*=86/l,c*=86/l}t.fillStyle=f?"#ff3d8f":"#fff",t.strokeStyle=f?"#fff":"#5a4a8a",t.lineWidth=2.4,t.beginPath(),t.arc(o,c,f?7:4.6,0,7),t.fill(),t.stroke()}Re||(t.fillStyle="#ff6fae",t.fillRect(($t.p.x-n.x)*2-4,($t.p.z-n.z)*2-4,8,8)),t.rotate(ye-(Re?$t.a:$n)),t.fillStyle="#fff",t.strokeStyle="#7a3fe0",t.lineWidth=3,t.beginPath(),t.moveTo(0,-12),t.lineTo(8.5,9),t.lineTo(0,4.5),t.lineTo(-8.5,9),t.closePath(),t.fill(),t.stroke(),t.restore()}function of(i,t,e){for(let n of te.col)if(!(n[4]<.4)&&i+e>n[0]&&i-e<n[2]&&t+e>n[1]&&t-e<n[3])return n;return null}function Rd(i,t){for(let e=0;e<3;e++){let n=of(i.x,i.z,t);if(!n)return;let s=Te(i.x,n[0],n[2]),r=Te(i.z,n[1],n[3]),a=i.x-s,o=i.z-r,c=Math.hypot(a,o);if(c>1e-5)if(c<t)i.x=s+a/c*t,i.z=r+o/c*t;else return;else{let l=[i.x-n[0]+t,n[2]-i.x+t,i.z-n[1]+t,n[3]-i.z+t],f=l.indexOf(Math.min(...l));f===0?i.x-=l[0]:f===1?i.x+=l[1]:f===2?i.z-=l[2]:i.z+=l[3]}}}function Id(){if(!Bo())return;if(Re){let t=Re.a+ye/2;for(let e of[1,-1]){let n=Re.p.x+Math.sin(t)*1.7*e,s=Re.p.z+Math.cos(t)*1.7*e;if(!of(n,s,.35)){ae.set(n,te.ground(n,s),s);break}}$t.v=0,Re=null,Ve.mode="idle",SND.tap();return}if(Math.hypot($t.p.x-ae.x,$t.p.z-ae.z)<4.2){Re=$t,Ve.mode="otur",SND.ok();return}let i=null;for(let t=3;t<9&&!i;t++)for(let e=0;e<12;e++){let n=ae.x+Math.sin(e/12*2*ye)*t,s=ae.z+Math.cos(e/12*2*ye)*t;if(!of(n,s,1.9)&&n<40){i=[n,s];break}}i?($t.p.set(i[0],0,i[1]),$t.a=$n,$t.v=0,toast("Araban geldi, tekrar bas ve bin"),SND.ok()):toast("Burada arabaya yer yok, biraz açıl")}function a_(i){let t=Ci.x,e=Ci.y;Bo()?((Dn.KeyW||Dn.ArrowUp)&&(e-=1),(Dn.KeyS||Dn.ArrowDown)&&(e+=1),(Dn.KeyA||Dn.ArrowLeft)&&(t-=1),(Dn.KeyD||Dn.ArrowRight)&&(t+=1)):t=e=0;let n=Math.hypot(t,e),s=Dn.ShiftLeft||Dn.ShiftRight;if(Oo-=i,Re){let o=Re,c=-e,l=17;o.v+=(c*13-Math.sign(o.v)*(1.6+Math.abs(o.v)*.35))*i,!c&&Math.abs(o.v)<.25&&(o.v=0),c<0&&o.v>0&&(o.v-=16*i),o.v=Te(o.v,-6,l),o.st+=(Te(-t,-1,1)-o.st)*(1-Math.exp(-i*7)),o.a+=o.st*Te(o.v/5,-1,1)*(2.1-Math.abs(o.v)*.055)*i;let f=o.p.x,d=o.p.z;o.p.x+=Math.sin(o.a)*o.v*i,o.p.z+=Math.cos(o.a)*o.v*i;let h=o.p.x,u=o.p.z;for(let x of[1.1,-1.1]){rn.set(o.p.x+Math.sin(o.a)*x,0,o.p.z+Math.cos(o.a)*x);let p=rn.x,w=rn.z;Rd(rn,1),o.p.x+=rn.x-p,o.p.z+=rn.z-w}for(let x of ys){let p=Math.hypot(x.x-o.p.x,x.z-o.p.z);p<2.7&&p>.01&&(o.p.x+=(o.p.x-x.x)/p*(2.7-p),o.p.z+=(o.p.z-x.z)/p*(2.7-p),o.v*=.8)}let g=Math.hypot(o.p.x-h,o.p.z-u);if(g>.004){let x=Math.abs(o.v);o.v*=Math.exp(-i*9),x>7&&g>.05&&(rc=.25,SND.no())}let m=te.ground(o.p.x,o.p.z);o.p.y+=(m-o.p.y)*(1-Math.exp(-i*14)),$n=o.a,Oo<0&&(An+=tr(o.a+ye-An)*(1-Math.exp(-i*(Math.abs(o.v)>1?2.6:0))));return}let r=n>.08?Math.min(1,n)*(Ci.on?5.3:s?6.6:3.9):0;if(r){let o=Math.atan2(t,e)+An;rn.set(Math.sin(o)*r,0,Math.cos(o)*r)}else rn.set(0,0,0);Js.lerp(rn,1-Math.exp(-i*9));let a=Math.hypot(Js.x,Js.z);a>.06&&($n+=tr(Math.atan2(Js.x,Js.z)-$n)*(1-Math.exp(-i*11)),ae.x+=Js.x*i,ae.z+=Js.z*i,Oo<0&&(Ci.on||n>.1)&&(An+=tr($n+ye-An)*(1-Math.exp(-i*.75))*Math.abs(Math.sin(tr($n+ye-An))))),Rd(ae,.32);for(let o of ys.concat($t.m===null?[]:[{x:$t.p.x,z:$t.p.z,own:1}])){let c=Math.hypot(o.x-ae.x,o.z-ae.z);c<1.75&&c>.01&&(ae.x+=(ae.x-o.x)/c*(1.75-c),ae.z+=(ae.z-o.z)/c*(1.75-c))}for(let o of mi){let c=Math.hypot(o.x-ae.x,o.z-ae.z);c<.6&&c>.01&&(ae.x+=(ae.x-o.x)/c*(.6-c),ae.z+=(ae.z-o.z)/c*(.6-c))}ae.y+=(te.ground(ae.x,ae.z)-ae.y)*(1-Math.exp(-i*16)),Ve.v=a}var tr=i=>(i=(i+ye)%(2*ye),i<0&&(i+=2*ye),i-ye);function Gd(i){let t=fe.time.value,e=Re?$t.p:ae;for(let n of mi){if(n.crowd){n.c.pose(i,0);continue}let s=Math.hypot(n.x-e.x,n.z-e.z);if(n.st>0&&(n.st-=i),n.wait>0){n.wait-=i,n.a+=tr(Math.atan2(e.x-n.x,e.z-n.z)-n.a)*(1-Math.exp(-i*7)),n.wait<=0&&(n.c.mode="idle"),n.c.g.rotation.y=n.a,n.c.pose(i,0);continue}let r=n.P.length,a=(Math.floor(n.t)%r+r)%r,o=n.P[a],c=n.P[(a+1)%r],l=Math.hypot(c[0]-o[0],c[1]-o[1]),d=Math.hypot(n.x-e.x,n.z-e.z)<1.1&&!Re?0:n.sp;n.t=(n.t+n.d*d*i/l+r)%r;let h=n.x,u=n.z;Od(n),n.x+=n.off,n.z+=n.off,d&&(n.a+=tr(Math.atan2((c[0]-o[0])*n.d,(c[1]-o[1])*n.d)-n.a)*(1-Math.exp(-i*6))),n.c.g.position.set(n.x,te.ground(n.x,n.z),n.z),n.c.g.rotation.y=n.a,n.c.g.visible=s<150,n.c.mesh.castShadow=s<32,s<75&&n.c.pose(i,d)}for(let n of ys){let s=n.l,r=0,a=(n.s%s.L+s.L)%s.L,o=0,c=s.D.length-1;for(;c-o>1;){let w=o+c>>1;s.D[w]>a?c=w:o=w}r=o;let l=s.pts[r%s.pts.length],f=s.pts[(r+1)%s.pts.length],d=(a-s.D[r])/(s.D[r+1]-s.D[r]||1);n.x=ft(l[0],f[0],d),n.z=ft(l[1],f[1],d);let h=Math.atan2(f[0]-l[0],f[1]-l[1]);n.a+=tr(h-n.a)*(1-Math.exp(-i*8));let u=Math.sin(n.a),g=Math.cos(n.a),m=9,x=(w,T,b=1.5)=>{let P=w-n.x,M=T-n.z,_=P*u+M*g,E=Math.abs(P*g-M*u);_>.5&&_<11&&E<b&&(m=Math.min(m,_-(b>1.4?4.6:3.2)))};x(e.x,e.z,Re?1.9:1.35),Re||x($t.p.x,$t.p.z,1.7);for(let w of ys)w!==n&&x(w.x,w.z,1.6);for(let w=-3;w<=3;w+=3)x(-42,vs.z+w,1.5);let p=Te(m*1.4,0,7.4);n.v+=(p-n.v)*(1-Math.exp(-i*(p<n.v?5:1.4))),n.s+=n.v*i,n.m.position.set(n.x,0,n.z),n.m.rotation.y=n.a}{let n=vs;if(n.w>0)n.w-=i;else{let s=Math.abs(e.x+42)<1.7&&(e.z-n.z)*n.d>0&&Math.abs(e.z-n.z)<9;n.v=(n.v||0)+((s?0:6)-(n.v||0))*(1-Math.exp(-i*(s?6:1)));let r=n.z;n.z+=n.d*n.v*i;for(let a of[-95,-10,70,150])(r-a)*(n.z-a)<0&&(n.w=3.5,n.v=0);(n.z>154||n.z<-156)&&(n.d*=-1)}n.m.position.z=n.z}if($t.m.position.copy($t.p),$t.m.rotation.set(-$t.v*.0015,$t.a,-$t.st*$t.v*.004),te.water){let n=te.water.material.uniforms.boat.value;Hr.forEach((s,r)=>{s.d&&(s.z+=s.d*s.sp*i,s.z>330&&(s.d=-1,s.x+=0),s.z<-330&&(s.d=1));let a=.12*Math.sin(t*.9+r*2);s.m.position.set(s.x,(s.L?.15:-.02)+a,s.z),s.m.rotation.set(s.L?0:.05*Math.sin(t*1.3+r),s.d?s.d>0?-ye/2:ye/2:r*1.3,.02*Math.sin(t*.8+r)*(s.L?.6:2.4)),s.k>=0&&s.k<3&&n[s.k].set(s.x,s.z,0,s.d||(s.k===2?0:1)),s.k===2&&!s.d&&n[2].set(-999,-999,1,0)})}for(let n of lc){let s=n.p+t*n.s;n.g.position.set(n.c[0]+Math.cos(s)*n.r,n.c[1]+Math.sin(t*.7+n.f)*1.1,n.c[2]+Math.sin(s)*n.r*1.4),n.g.rotation.set(0,-s+(n.s>0?0:ye),0),n.g.rotation.z=.35*Math.sign(n.s);let r=Math.sin(t*7+n.f)*(Math.sin(t*.6+n.f)>.1?.6:.12);n.q.rotation.z=r+.12,n.l.rotation.z=-r-.12}te.bal&&te.bal.forEach((n,s)=>{n.position.y+=Math.sin(t*.3+s)*.004,n.position.x+=.12*i,n.position.x>150&&(n.position.x=-150)})}function l_(){let i=Ye&&Ye.p?Ye.p:Re?$t.p:ae,t=2*bn.e/bn.sz;bn.sun.target.position.set(Math.round(i.x/t/8)*t*8,0,Math.round(i.z/t/8)*t*8),bn.sun.position.copy(bn.dir).multiplyScalar(130).add(bn.sun.target.position),bn.sun.target.updateMatrixWorld();let e=fe.night.value;if(e>.02){let n=te.lamps.map(s=>[s,(s[0]-i.x)**2+(s[2]-i.z)**2]).sort((s,r)=>s[1]-r[1]);nf.forEach((s,r)=>{if(Ye&&Ye.t==="konser"&&r<2){let o=te.stage;s.color.set(r?"#ff9ce0":"#fff0dc"),s.position.set(o.x+4.6,3.6-r*1.2,o.z+(r?-2.2:1.4)),s.intensity=r?16:30;return}s.color.set("#ffb765");let a=n[r]&&n[r][0];a&&(s.position.set(a[0],a[1],a[2]),s.intensity=e*30)})}else nf.forEach(n=>n.intensity=0);(te.signs||[]).forEach(n=>n.emissiveIntensity=.18+.85*e)}function c_(i){let t=Re?$t.p:ae,e=Re?1.25:1.42,n=Re?Math.max(js,6.4)+Math.abs($t.v)*.12:js;h_()||(An+=uc*i,uc*=Math.exp(-i*5));let s=t.x,r=t.y+e,a=t.z,o=Math.cos(Gr),c=n;for(let f=.6;f<n;f+=.25){let d=s+Math.sin(An)*o*f,h=a+Math.cos(An)*o*f,u=r+Math.sin(Gr)*f,g=!1;for(let m of te.col)if(m[4]>2.9&&(m[2]-m[0]>1||m[3]-m[1]>1)&&u<m[4]+.3&&d>m[0]-.22&&d<m[2]+.22&&h>m[1]-.22&&h<m[3]+.22){g=!0;break}if(g){c=Math.max(.7,f-.35);break}}xs+=(c-xs)*(1-Math.exp(-i*(c<xs?22:3.5))),rc*=Math.exp(-i*7);let l=innerWidth<innerHeight?66:56;le.view&&le.clearViewOffset(),le.fov+=((Re?l+Math.abs($t.v)*.55:l)-le.fov)*(1-Math.exp(-i*4)),le.aspect=innerWidth/innerHeight,le.position.set(s+Math.sin(An)*o*xs+(Math.random()-.5)*rc,Math.max(.35,r+Math.sin(Gr)*xs),a+Math.cos(An)*o*xs+(Math.random()-.5)*rc),le.lookAt(s,r+(Re?.15:.05),a),le.updateProjectionMatrix(),Ve.g.visible=xs>1||!!Re}var h_=()=>!1;function f_(){let i=innerWidth,t=innerHeight,e=Re?$t.p:ae,n=Bo(),s=Ae("#v-sehir"),r=s.getBoundingClientRect(),a=r.width?s.clientWidth/r.width:1,o=Vr.getBoundingClientRect(),c=null,l=Re?6.5:3.6;for(let g of Zn.L||[]){let{k:m,v:x,d:p}=g;if(!(Zn.f%30)||!g.i){g.i=1;let P=Vd(m,x);g.t=P;let M=P?P.join("|"):"";M!==g.s&&(g.s=M,p.innerHTML=P?`${I(P[0])}<span>${esc(P[1])}</span>`:"",p.classList.toggle("job",!!(P&&P[2])),g.hw=0)}let w=Math.hypot(x.x-e.x,x.z-e.z);g.t&&w<l&&(l=w,c={k:m,v:x}),rn.set(x.x,(m==="konser"?6:x.plot!==void 0?4.2:4.6)+Math.min(4,w*.03),x.z).project(le);let T=g.t&&g.t[2],b=n&&g.t&&rn.z<1&&Math.abs(rn.x)<1&&rn.y>-1&&rn.y<.98&&w<(T?170:x.plot!==void 0?34:62)&&w>2;if(p.style.display=b?"":"none",b){let P=(rn.x*.5+.5)*o.width+o.left-r.left,M=(-rn.y*.5+.5)*o.height+o.top-r.top;p.style.transform=`translate(${(P*a).toFixed(1)}px,${(M*a).toFixed(1)}px) translate(-50%,-100%) scale(${Te(1.12-w*.005,.72,1).toFixed(3)})`,p.style.opacity=Te((T?180:66)-w,0,20)/20}}let f=null,d=2.1;for(let g of mi){if(g.crowd)continue;let m=Math.hypot(g.x-e.x,g.z-e.z);m<d&&!Re&&(d=m,f=g),g.st>0?(g.el||(g.el=document.createElement("div"),g.el.className="g3say",Ae("#g3lab").append(g.el)),g.el.textContent=g.txt,rn.set(g.x,2.02,g.z).project(le),g.el.style.transform=`translate(${(((rn.x*.5+.5)*o.width+o.left-r.left)*a).toFixed(1)}px,${(((-rn.y*.5+.5)*o.height+o.top-r.top)*a).toFixed(1)}px) translate(-50%,-100%)`):g.el&&(g.el.remove(),g.el=null)}_s=c||(f?{npc:f}:null);let h=Ae("#g3act"),u="";if(_s&&n)if(_s.npc)u=_s.npc.wait>0?"":"Selam ver";else{let g=_s.k,m=_s.v;if(["konser","defile","cekim"].includes(g)){let x=cf(g);u=x?x.done?"İş bitti":"Hazırlığa gir":""}else m.plot!==void 0?u=shopsOf(S.city)[m.plot]?"Dükkâna gir":"Arsaya bak":u={vitrin:"Vitrine bak",ev:"Eve gir",seyahat:"Yolculuk"}[g]||"Gir"}if(u!==Zn.a&&(Zn.a=u,h.innerHTML=u?`${u}${af?"":' <span class="kbd" style="position:static">E</span>'}`:"",h.classList.toggle("on",!!u)),!(Zn.f%6)&&n&&o_(),!(Zn.f%30)){let g=Math.floor(ei),m=CI(S.city),x=Ae("#g3loc"),p=S.travel?`${I("plane")} ${CI(S.travel.from).n} → ${CI(S.travel.to).n}`:`${I("pin")} ${m.n} · ${String(g).padStart(2,"0")}:${String(Math.floor(ei%1*6)*10).padStart(2,"0")}`;x.innerHTML!==p&&(x.innerHTML=p);let w=Ae("#g3trv");S.travel?(w.classList.add("on"),w.innerHTML=`${I("clock")} <span>${fmtT(S.travel.end-Date.now())}</span><button class="btn gold" data-a="rush" style="padding:8px 14px;font-size:14px">${I("bolt")} Hemen var · 1 ${I("gem")}</button>`):w.classList.remove("on"),Wr(),Ae("#g3car").classList.toggle("on",!!Re)}Zn.f=(Zn.f||0)+1}function u_(i){let t=EV.e.shop?"dukkan":EV.e.t,e=be.c;Ye={t,k:0,end:0,done:i,T:t==="dukkan"?2.6:t==="konser"?6:4.6},document.body.classList.add("g3showing");let n=Ae("#g3show");if(n.classList.add("on"),n.querySelector("b").textContent=EV.e.shop?EV.who:EV.e.n,SND.win(),AudioContext&&m_(t),t==="konser"){let s=te.stage;Ye.h=ei,Ye.p=new V(s.x+4,0,s.z),_e.add(e.g),e.g.position.set(s.x+2.4,1.43,s.z),e.g.rotation.set(0,ye/2,0),e.g.scale.setScalar(1),e.mode="sarki",mi.forEach((r,a)=>{r.crowd={x:r.x,z:r.z};let o=(a%5-2)*1.35+(a>4?.6:0),c=8.4+Math.floor(a/5)*1.5;r.c.g.visible=!0,r.c.g.position.set(s.x+c,.16,s.z+o),r.c.g.rotation.y=-ye/2+-o*.04,r.c.mode=a%3?"alkis":"dans",r.c.mesh.castShadow=!0}),er="world"}else if(t==="defile"){if(!be.aud){let s=pn(5);be.aud=[];for(let r=0;r<(on>=3?8:4);r++){let a=r%2?1:-1,o=new ps(Nd(s,s()<.5?"e":"k"),1);o.g.position.set(a*1.78,-.02-.33,.4+Math.floor(r/2)*1.05),o.g.rotation.y=-a*ye/2,o.mode="otur",be.sc.add(o.g),be.aud.push(o)}}be.aud.forEach(s=>s.g.visible=!0)}}function d_(){let i=Ye;Ye=null,document.body.classList.remove("g3showing"),Ae("#g3show").classList.remove("on"),Ae("#g3fade").classList.remove("fl");let t=be.c;i.t==="konser"&&(ei=i.h,mi.forEach(e=>{e.crowd=null,e.c.mode="idle"}),te.beams.forEach(e=>e.material.uniforms.k.value=0)),be.aud&&be.aud.forEach(e=>e.g.visible=!1),be.sc.add(t.g),t.g.position.set(0,0,0),t.mode="poz",ac=-99,i.done()}function p_(i){let t=Ye,e=t.k+=i,n=be.c,s=e/t.T;le.view&&le.clearViewOffset(),le.aspect=innerWidth/innerHeight;let r=le.aspect<1;if(t.t==="konser"){let a=te.stage,o=At(0,1,s);oc.position.copy(le.position),nc(21.2,bn),ei=21.2,Gd(i),n.pose(i,0);let c=ft(-.95,.6,o),l=ft(11,r?3.7:3.9,At(0,.6,s));le.fov=r?54:46,le.position.set(a.x+2.4+Math.cos(c)*l,ft(4.6,2.5,o),a.z+Math.sin(c)*l),le.lookAt(a.x+2.2,ft(3.2,2.25,o),a.z),te.beams.forEach((f,d)=>{f.material.uniforms.k.value=1.5*At(0,.12,s),f.rotation.set(.5*Math.sin(e*1.7+d),0,.5+.45*Math.sin(e*1.3+d*1.4))}),Zn.f%4===0&&zd(),Zn.f++,Ri.scene=_e}else if(t.t==="defile"){let a=ft(-1.6,4.4,Math.min(1,s*1.12)),o=s<.88;n.g.position.set(0,0,a),n.g.rotation.y=0,n.g.scale.setScalar(1),n.pose(i,o?1.32:0,{mode:o?"idle":"poz"}),be.aud.forEach(l=>{l.pose(i,0),l.b[4].rotation.y=Te((l.g.position.z-a)*.35,-.8,.8)*(l.g.position.x>0?-1:1)}),le.fov=r?52:34;let c=At(.45,.75,s);le.position.set(ft(1.5,-.75,c),ft(.7,1.35,c),a+ft(5.2,3.7,c)),le.lookAt(0,.92,a),Ri.scene=be.sc,Math.random()<i*5&&Pd(.35)}else if(t.t==="cekim"){n.g.position.set(0,0,0),n.g.scale.setScalar(1);let a=Math.floor(s*4);a!==t.i&&(t.i=a,(a>0||e>.05)&&Pd(.95),n.t=a*3.6+.01,n.a=null),n.g.rotation.y=[.3,-.45,.1,.55][a%4],n.pose(i,0,{mode:"poz"});let o=[[.5,1.25,4.6,.9],[-1.1,1.5,2.5,1.3],[1,.8,3.9,.85],[0,1.45,2.1,1.38]][a%4];le.fov=r?46:30,le.position.set(o[0]+e*.05,o[1],o[2]),le.lookAt(0,o[3],0),Ri.scene=be.sc}else n.g.position.set(0,0,0),n.g.scale.setScalar(1),n.g.rotation.y=2*ye*At(0,.75,s),n.pose(i,0,{mode:s>.7?"el":"poz"}),le.fov=r?44:28,le.position.set(0,1.15,ft(5,4.2,s)),le.lookAt(0,.95,0),Ri.scene=be.sc;if(le.updateProjectionMatrix(),e>t.T||t.end)return d_(),!0}function Pd(i){let t=Ae("#g3fade");t.style.setProperty("--fl",i),t.classList.remove("fl"),t.offsetWidth,t.classList.add("fl")}function m_(i){try{audio();let t=AC;if(!t)return;let e=t.currentTime+.05,n=i==="konser"?.46:.5,s=i==="konser"?12:i==="dukkan"?4:8,r=t.createGain();r.gain.value=.16,r.connect(t.destination);let a=[0,3,5,7,5,3,0,-2];for(let o=0;o<s;o++){let c=e+o*n,l=t.createOscillator(),f=t.createGain();l.frequency.setValueAtTime(130,c),l.frequency.exponentialRampToValueAtTime(42,c+.13),f.gain.setValueAtTime(1,c),f.gain.exponentialRampToValueAtTime(.001,c+.2),l.connect(f).connect(r),l.start(c),l.stop(c+.22);for(let[d,h]of[[0,0],[.5,7]]){let u=t.createOscillator(),g=t.createGain();u.type="sawtooth",u.frequency.value=220*Math.pow(2,(a[o%8]+h)/12),g.gain.setValueAtTime(1e-4,c+d*n),g.gain.linearRampToValueAtTime(.16,c+d*n+.01),g.gain.exponentialRampToValueAtTime(.001,c+d*n+n*.45),u.connect(g).connect(r),u.start(c+d*n),u.stop(c+d*n+n*.5)}}}catch{}}function g_(i){try{if(!AC||!te.coast)return;if(!ic.a){let n=AC.sampleRate*3,s=AC.createBuffer(1,n,AC.sampleRate),r=s.getChannelData(0),a=0;for(let l=0;l<n;l++)a=a*.985+(Math.random()*2-1)*.05,r[l]=a*(.55+.45*Math.sin(l/n*2*ye));let o=AC.createBufferSource();o.buffer=s,o.loop=!0;let c=AC.createGain();c.gain.value=0,o.connect(c).connect(AC.destination),o.start(),ic.a=c}let t=Re?$t.p:ae,e=er==="world"&&!document.hidden?.34*At(75,0,42-t.x):0;ic.a.gain.value+=(e-ic.a.gain.value)*Math.min(1,i*2)}catch{}}var Qh=0,Ld=0,jh=0;function Wd(i){requestAnimationFrame(Wd);let t=i/1e3,e=Math.min(.05,t-$h||.016),n=t-$h;if($h=t,!document.hidden&&(qd(e),n<.3&&(jh+=n,++Ld===80))){let s=jh/80;Ld=jh=0,s>.027&&!tf.has("q")?++Qh>=2&&(Qh=0,Xd()):Qh=0}}function Xd(){if((mn.scale||1)>.62)mn.scale=(mn.scale||1)*.84,hc();else if(!mn.nob)mn.nob=1,zo.enabled=!1;else if(mi.length>5)for(let i of mi.splice(5))_e.remove(i.c.g),i.c.dispose();else on>1&&(on=1,bn.sun.shadow.mapSize.set(1024,1024),bn.sz=1024,bn.sun.shadow.map&&(bn.sun.shadow.map.dispose(),bn.sun.shadow.map=null),hc())}function qd(i){let t=document.querySelector(".screen.on"),e=t?t.id:"";if(er=Ye?er:e==="create"||e==="event"||e==="intro"?"studio":"world",fe.time.value+=i,e_(),Ye){if(p_(i))return}else if(er==="studio"){e==="intro"&&rf(CH,"dolap"),be.foc=e==="intro"?"full":x_(e);let n=e==="create"?Ae("#avatar"):e==="event"?Ae("#npc"):null;Qx(i,n&&n.getBoundingClientRect())}else{ei=(ei+i/42)%24,mn.fixH?nc(ei=mn.fixH,bn):nc(ei,bn);let n=view!=="sehir";if(a_(i),Gd(i),Re){Ve.g.position.set($t.p.x+Math.cos($t.a)*.36*1+Math.sin($t.a)*-.2,$t.p.y-.02+.06,$t.p.z-Math.sin($t.a)*.36+Math.cos($t.a)*-.2),Ve.g.rotation.y=$t.a,Ve.pose(i,0,{mode:"otur"});for(let s of[5,8])Ve.b[s].rotation.x=-1.05;Ve.root.position.y=.98}else Ve.g.position.copy(ae),Ve.g.rotation.y=$n,Ve.pose(i,Ve.v||0);if(c_(i),oc.position.copy(le.position),Ri.scene=_e,Ve.sig===void 0||Ve.src!==S.char||Zn.f%30===0&&Ve.sig!==JSON.stringify(S.char)){Ve.src=S.char;let s=JSON.stringify(S.char);s!==Ve.sig&&(Ve.sig=s,Ve.set(S.char))}f_()}if(g_(i),Ri.scene===_e&&(l_(),Math.abs(ei-ac)>.45)){ac=ei;let n=lf.fromScene(ef,0,1,2e3);_e.environment=n.texture,Zh&&Zh.dispose(),Zh=n}zo.strength=Ri.scene===_e?ft(.2,.6,fe.night.value):.14,mn.nr||Qs.render(i)}mn.frame=qd;mn.dbg=()=>({R:Ai,W:_e,city:te,pos:ae,car:$t,studio:be,cam:le,ppl:mi,traf:ys,set(i){i.h!==void 0&&(ei=mn.fixH=i.h),i.x!==void 0&&(ae.set(i.x,.16,i.z),$n=i.yaw||0),i.cy!==void 0&&(An=i.cy),i.cp!==void 0&&(Gr=i.cp),i.cd&&(js=xs=i.cd),Oo=99},showing:()=>Ye,drive:()=>Re,lower:Xd,tq:fc});function x_(i){let t=i==="create"?cat:ecat;return{ten:"face",goz:"face",yuz:"face",mk:"face",sac:"head",top:"body",shoes:"feet",bottom:"legs",acc:"full",dress:"full"}[t]||"full"}function __(){let i=renderCreate;renderCreate=function(){i(),rf(CH,"dolap")};let t=renderEvent;renderEvent=function(){t(),EV&&rf(EV.c,EV.e.shop?shopsOf(EV.e.scity||"ist")[EV.e.shop-1]?.type||"butik":EV.e.t)};let e=startEvent;startEvent=function(...o){be.c&&(be.who=null),be.rot=.2,be.z=1,e(...o),be.tw=0,be.sp.material.uniforms.a.value=0};let n=Ae("#evDone"),s=n.onclick;n.onclick=()=>{!EV||Ye||u_(()=>{s()})};let r=arrive;arrive=function(){let o=S.travel&&S.travel.from,c=S.travel&&S.travel.to;r(),o&&o!==c&&qx()};let a=drawWorld;drawWorld=function(){doll.raw=1;try{a()}finally{doll.raw=0}},document.addEventListener("keydown",o=>{o.key==="Escape"&&Ye&&(Ye.end=1)},!0),Ae("#main").classList.contains("on")?(renderHud(),setView("sehir")):Ae("#intro").classList.contains("on")?renderIntroDolls():Ae("#create").classList.contains("on")?renderCreate():EV&&renderEvent()}mn.init=Wx;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
