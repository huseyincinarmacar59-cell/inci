(()=>{var Rd=0,Ef=1,Pd=2;var Ca=1,rc=2,rs=3,Vi=0,En=1,sn=2,qi=0,ur=1,Ii=2,Af=3,Cf=4,Id=5,Fs=100,kd=101,Ld=102,Dd=103,Ud=104,zd=200,Nd=201,Fd=202,Od=203,Pl=204,Il=205,Bd=206,Vd=207,Hd=208,Gd=209,Wd=210,qd=211,Xd=212,Yd=213,$d=214,oc=0,ac=1,lc=2,dr=3,cc=4,hc=5,fc=6,uc=7,dc=0,Zd=1,Kd=2,Ms=0,pc=1,mc=2,gc=3,vc=4,xc=5,Sr=6,yc=7,df="attached",Jd="detached",Rf=300,wr=301,Tr=302,_c=303,Mc=304,Ra=306,ao=1e3,Ns=1001,kl=1002,ni=1003,jd=1004;var Pa=1005;var Hi=1006,bc=1007;var Gs=1008;var Xi=1009,Pf=1010,If=1011,_o=1012,Sc=1013,Ws=1014,ki=1015,ii=1016,wc=1017,Tc=1018,Mo=1020,kf=35902,Lf=35899,Df=1021,Uf=1022,mi=1023,lo=1026,bo=1027,Ec=1028,Ac=1029,zf=1030,Cc=1031;var Rc=1033,Ia=33776,ka=33777,La=33778,Da=33779,Pc=35840,Ic=35841,kc=35842,Lc=35843,Dc=36196,Uc=37492,zc=37496,Nc=37808,Fc=37809,Oc=37810,Bc=37811,Vc=37812,Hc=37813,Gc=37814,Wc=37815,qc=37816,Xc=37817,Yc=37818,$c=37819,Zc=37820,Kc=37821,Jc=36492,jc=36494,Qc=36495,th=36283,eh=36284,nh=36285,ih=36286;var na=2300,Ll=2301,Rl=2302,pf=2400,mf=2401,gf=2402;var Qd=3200,tp=3201;var sh=0,ep=1,Yi="",xn="srgb",pr="srgb-linear",ia="linear",We="srgb";var fr=7680;var vf=519,np=512,ip=513,sp=514,Nf=515,rp=516,op=517,ap=518,lp=519,xf=35044;var Ff="300 es",Bi=2e3,sa=2001;var vs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zh=Math.PI/180,Dl=180/Math.PI;function Er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function T0(i,t){return(i%t+t)%t}function Nh(i,t,e){return(1-e)*i+e*t}function qo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],u=n[s+3],h=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(u!==v||c!==h||l!==d||f!==m){let g=1-a,p=c*h+l*d+f*m+u*v,A=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let b=Math.sqrt(E),M=Math.atan2(b,p*A);g=Math.sin(g*M)/b,a=Math.sin(a*M)/b}let y=a*A;if(c=c*g+h*y,l=l*g+d*y,f=f*g+m*y,u=u*g+v*y,g===1-a){let b=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=b,l*=b,f*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],u=r[o],h=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+f*u+c*d-l*h,t[e+1]=c*m+f*h+l*u-a*d,t[e+2]=l*m+f*d+a*h-c*u,t[e+3]=f*m-a*u-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),u=a(r/2),h=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=h*f*u+l*d*m,this._y=l*d*u-h*f*m,this._z=l*f*m+h*d*u,this._w=l*f*u-h*d*m;break;case"YXZ":this._x=h*f*u+l*d*m,this._y=l*d*u-h*f*m,this._z=l*f*m-h*d*u,this._w=l*f*u+h*d*m;break;case"ZXY":this._x=h*f*u-l*d*m,this._y=l*d*u+h*f*m,this._z=l*f*m+h*d*u,this._w=l*f*u-h*d*m;break;case"ZYX":this._x=h*f*u-l*d*m,this._y=l*d*u+h*f*m,this._z=l*f*m-h*d*u,this._w=l*f*u+h*d*m;break;case"YZX":this._x=h*f*u+l*d*m,this._y=l*d*u+h*f*m,this._z=l*f*m-h*d*u,this._w=l*f*u-h*d*m;break;case"XZY":this._x=h*f*u-l*d*m,this._y=l*d*u-h*f*m,this._z=l*f*m+h*d*u,this._w=l*f*u+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],u=e[10],h=n+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-e)*f)/l,h=Math.sin(e*f)/l;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),f=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*f,this.y=n+c*f+a*l-r*u,this.z=s+c*u+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fh.copy(this).projectOnVector(t),this.sub(Fh)}reflect(t){return this.sub(Fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fh=new W,$u=new Nn,we=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],u=n[7],h=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],A=s[1],E=s[4],y=s[7],b=s[2],M=s[5],x=s[8];return r[0]=o*v+a*A+c*b,r[3]=o*g+a*E+c*M,r[6]=o*p+a*y+c*x,r[1]=l*v+f*A+u*b,r[4]=l*g+f*E+u*M,r[7]=l*p+f*y+u*x,r[2]=h*v+d*A+m*b,r[5]=h*g+d*E+m*M,r[8]=h*p+d*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=f*o-a*l,h=a*c-f*r,d=l*r-o*c,m=e*u+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*l-f*n)*v,t[2]=(a*n-s*o)*v,t[3]=h*v,t[4]=(f*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Oh.makeScale(t,e)),this}rotate(t){return this.premultiply(Oh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oh=new we;function Of(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cp(){let i=ra("canvas");return i.style.display="block",i}var Zu={};function co(i){i in Zu||(Zu[i]=!0,console.warn(i))}function hp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ku=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ju=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===We&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===We&&(s.r=ro(s.r),s.g=ro(s.g),s.b=ro(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:t,whitePoint:n,transfer:ia,toXYZ:Ku,fromXYZ:Ju,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:We,toXYZ:Ku,fromXYZ:Ju,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var ze=E0();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ro(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xr,Ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xr===void 0&&(Xr=ra("canvas")),Xr.width=t.width,Xr.height=t.height;let s=Xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gs(e[n]/255)*255):e[n]=gs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A0=0,ho=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bh(s[o].image)):r.push(Bh(s[o]))}else r=Bh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var C0=0,Vh=new W,Fn=class i extends vs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ns,s=Ns,r=Hi,o=Gs,a=mi,c=Xi,l=i.DEFAULT_ANISOTROPY,f=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Er(),this.name="",this.source=new ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ao:t.x=t.x-Math.floor(t.x);break;case Ns:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ao:t.y=t.y-Math.floor(t.y);break;case Ns:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Rf;Fn.DEFAULT_ANISOTROPY=1;var Ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,y=(d+1)/2,b=(p+1)/2,M=(f+h)/4,x=(u+v)/4,w=(m+g)/4;return E>y&&E>b?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=x/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=w/r),this.set(n,s,r,e),this}let A=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(A)<.001&&(A=1),this.x=(g-m)/A,this.y=(u-v)/A,this.z=(h-f)/A,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zl=class extends vs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Fn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ho(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends zl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oa=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sl.copy(n.boundingBox)),sl.applyMatrix4(t.matrixWorld),this.union(sl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xo),rl.subVectors(this.max,Xo),Yr.subVectors(t.a,Xo),$r.subVectors(t.b,Xo),Zr.subVectors(t.c,Xo),Ps.subVectors($r,Yr),Is.subVectors(Zr,$r),ar.subVectors(Yr,Zr);let e=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-ar.z,ar.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,ar.z,0,-ar.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-ar.y,ar.x,0];return!Hh(e,Yr,$r,Zr,rl)||(e=[1,0,0,0,1,0,0,0,1],!Hh(e,Yr,$r,Zr,rl))?!1:(ol.crossVectors(Ps,Is),e=[ol.x,ol.y,ol.z],Hh(e,Yr,$r,Zr,rl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fs=[new W,new W,new W,new W,new W,new W,new W,new W],Ni=new W,sl=new ui,Yr=new W,$r=new W,Zr=new W,Ps=new W,Is=new W,ar=new W,Xo=new W,rl=new W,ol=new W,lr=new W;function Hh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){lr.fromArray(i,r);let a=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),c=t.dot(lr),l=e.dot(lr),f=n.dot(lr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var R0=new ui,Yo=new W,Gh=new W,Yn=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):R0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yo.subVectors(t,this.center);let e=Yo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yo.copy(t.center).add(Gh)),this.expandByPoint(Yo.copy(t.center).sub(Gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},us=new W,Wh=new W,al=new W,ks=new W,qh=new W,ll=new W,Xh=new W,fo=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wh.copy(t).add(e).multiplyScalar(.5),al.copy(e).sub(t).normalize(),ks.copy(this.origin).sub(Wh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(al),a=ks.dot(this.direction),c=-ks.dot(al),l=ks.lengthSq(),f=Math.abs(1-o*o),u,h,d,m;if(f>0)if(u=o*c-a,h=o*a-c,m=r*f,u>=0)if(h>=-m)if(h<=m){let v=1/f;u*=v,h*=v,d=u*(u+o*h+2*a)+h*(o*u+h+2*c)+l}else h=r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;else h<=-m?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l):h<=m?(u=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wh).addScaledVector(al,h),d}intersectSphere(t,e){us.subVectors(t.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,r){qh.subVectors(e,t),ll.subVectors(n,t),Xh.crossVectors(qh,ll);let o=this.direction.dot(Xh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ks.subVectors(this.origin,t);let c=a*this.direction.dot(ll.crossVectors(ks,ll));if(c<0)return null;let l=a*this.direction.dot(qh.cross(ks));if(l<0||c+l>o)return null;let f=-a*ks.dot(Xh);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,o,a,c,l,f,u,h,d,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,f,u,h,d,m,v,g)}set(t,e,n,s,r,o,a,c,l,f,u,h,d,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=u,p[14]=h,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Kr.setFromMatrixColumn(t,0).length(),r=1/Kr.setFromMatrixColumn(t,1).length(),o=1/Kr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=o*f,d=o*u,m=a*f,v=a*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=h-v*l,e[9]=-a*c,e[2]=v-h*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*f,d=c*u,m=l*f,v=l*u;e[0]=h+v*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=d*a-m,e[6]=v+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*f,d=c*u,m=l*f,v=l*u;e[0]=h-v*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*f,e[9]=v-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*f,d=o*u,m=a*f,v=a*u;e[0]=c*f,e[4]=m*l-d,e[8]=h*l+v,e[1]=c*u,e[5]=v*l+h,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,d=o*l,m=a*c,v=a*l;e[0]=c*f,e[4]=v-h*u,e[8]=m*u+d,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*u+m,e[10]=h-v*u}else if(t.order==="XZY"){let h=o*c,d=o*l,m=a*c,v=a*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=h*u+v,e[5]=o*f,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*f,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(P0,t,I0)}lookAt(t,e,n){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Ls.crossVectors(n,hi),Ls.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Ls.crossVectors(n,hi)),Ls.normalize(),cl.crossVectors(hi,Ls),s[0]=Ls.x,s[4]=cl.x,s[8]=hi.x,s[1]=Ls.y,s[5]=cl.y,s[9]=hi.y,s[2]=Ls.z,s[6]=cl.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],u=n[5],h=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],A=n[3],E=n[7],y=n[11],b=n[15],M=s[0],x=s[4],w=s[8],_=s[12],T=s[1],R=s[5],k=s[9],N=s[13],X=s[2],O=s[6],V=s[10],$=s[14],F=s[3],K=s[7],B=s[11],Y=s[15];return r[0]=o*M+a*T+c*X+l*F,r[4]=o*x+a*R+c*O+l*K,r[8]=o*w+a*k+c*V+l*B,r[12]=o*_+a*N+c*$+l*Y,r[1]=f*M+u*T+h*X+d*F,r[5]=f*x+u*R+h*O+d*K,r[9]=f*w+u*k+h*V+d*B,r[13]=f*_+u*N+h*$+d*Y,r[2]=m*M+v*T+g*X+p*F,r[6]=m*x+v*R+g*O+p*K,r[10]=m*w+v*k+g*V+p*B,r[14]=m*_+v*N+g*$+p*Y,r[3]=A*M+E*T+y*X+b*F,r[7]=A*x+E*R+y*O+b*K,r[11]=A*w+E*k+y*V+b*B,r[15]=A*_+E*N+y*$+b*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],u=t[6],h=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*h+n*l*h+s*a*d-n*c*d)+v*(+e*c*d-e*l*h+r*o*h-s*o*d+s*l*f-r*c*f)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*f-n*l*f)+p*(-s*a*f-e*c*u+e*a*h+s*o*u-n*o*h+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],A=u*g*l-v*h*l+v*c*d-a*g*d-u*c*p+a*h*p,E=m*h*l-f*g*l-m*c*d+o*g*d+f*c*p-o*h*p,y=f*v*l-m*u*l+m*a*d-o*v*d-f*a*p+o*u*p,b=m*u*c-f*v*c-m*a*h+o*v*h+f*a*g-o*u*g,M=e*A+n*E+s*y+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/M;return t[0]=A*x,t[1]=(v*h*r-u*g*r-v*s*d+n*g*d+u*s*p-n*h*p)*x,t[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*p+n*c*p)*x,t[3]=(u*c*r-a*h*r-u*s*l+n*h*l+a*s*d-n*c*d)*x,t[4]=E*x,t[5]=(f*g*r-m*h*r+m*s*d-e*g*d-f*s*p+e*h*p)*x,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*x,t[7]=(o*h*r-f*c*r+f*s*l-e*h*l-o*s*d+e*c*d)*x,t[8]=y*x,t[9]=(m*u*r-f*v*r-m*n*d+e*v*d+f*n*p-e*u*p)*x,t[10]=(o*v*r-m*a*r+m*n*l-e*v*l-o*n*p+e*a*p)*x,t[11]=(f*a*r-o*u*r-f*n*l+e*u*l+o*n*d-e*a*d)*x,t[12]=b*x,t[13]=(f*v*s-m*u*s+m*n*h-e*v*h-f*n*g+e*u*g)*x,t[14]=(m*a*s-o*v*s-m*n*c+e*v*c+o*n*g-e*a*g)*x,t[15]=(o*u*s-f*a*s+f*n*c-e*u*c-o*n*h+e*a*h)*x,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,u=a+a,h=r*l,d=r*f,m=r*u,v=o*f,g=o*u,p=a*u,A=c*l,E=c*f,y=c*u,b=n.x,M=n.y,x=n.z;return s[0]=(1-(v+p))*b,s[1]=(d+y)*b,s[2]=(m-E)*b,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(h+p))*M,s[6]=(g+A)*M,s[7]=0,s[8]=(m+E)*x,s[9]=(g-A)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Kr.set(s[0],s[1],s[2]).length(),o=Kr.set(s[4],s[5],s[6]).length(),a=Kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Fi.copy(this);let l=1/r,f=1/o,u=1/a;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=f,Fi.elements[5]*=f,Fi.elements[6]*=f,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,e.setFromRotationMatrix(Fi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Bi,c=!1){let l=this.elements,f=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===Bi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===sa)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bi,c=!1){let l=this.elements,f=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===Bi)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===sa)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Kr=new W,Fi=new ae,P0=new W(0,0,0),I0=new W(1,1,1),Ls=new W,cl=new W,hi=new W,ju=new ae,Qu=new Nn,kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ju,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},k0=0,td=new W,Jr=new Nn,ds=new ae,hl=new W,$o=new W,L0=new W,D0=new Nn,ed=new W(1,0,0),nd=new W(0,1,0),id=new W(0,0,1),sd={type:"added"},U0={type:"removed"},jr={type:"childadded",child:null},Yh={type:"childremoved",child:null},yn=class i extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new kn,n=new Nn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new we}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,e){return Jr.setFromAxisAngle(t,e),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hl.copy(t):hl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt($o,hl,this.up):ds.lookAt(hl,$o,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(ds),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),jr.child=t,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(U0),Yh.child=t,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),jr.child=t,this.dispatchEvent(jr),jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,t,L0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,D0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new W(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new W,ps=new W,$h=new W,ms=new W,Qr=new W,to=new W,rd=new W,Zh=new W,Kh=new W,Jh=new W,jh=new Ie,Qh=new Ie,tf=new Ie,zs=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Oi.subVectors(t,e),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Oi.subVectors(s,e),ps.subVectors(n,e),$h.subVectors(t,e);let o=Oi.dot(Oi),a=Oi.dot(ps),c=Oi.dot($h),l=ps.dot(ps),f=ps.dot($h),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(l*c-a*f)*h,m=(o*f-a*c)*h;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ms.x),c.addScaledVector(o,ms.y),c.addScaledVector(a,ms.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return jh.setScalar(0),Qh.setScalar(0),tf.setScalar(0),jh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,n),tf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(tf,r.z),o}static isFrontFacing(t,e,n,s){return Oi.subVectors(n,e),ps.subVectors(t,e),Oi.cross(ps).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Oi.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Qr.subVectors(s,n),to.subVectors(r,n),Zh.subVectors(t,n);let c=Qr.dot(Zh),l=to.dot(Zh);if(c<=0&&l<=0)return e.copy(n);Kh.subVectors(t,s);let f=Qr.dot(Kh),u=to.dot(Kh);if(f>=0&&u<=f)return e.copy(s);let h=c*u-f*l;if(h<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Qr,o);Jh.subVectors(t,r);let d=Qr.dot(Jh),m=to.dot(Jh);if(m>=0&&d<=m)return e.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(to,a);let g=f*m-d*u;if(g<=0&&u-f>=0&&d-m>=0)return rd.subVectors(r,s),a=(u-f)/(u-f+(d-m)),e.copy(s).addScaledVector(rd,a);let p=1/(g+v+h);return o=v*p,a=h*p,e.copy(n).addScaledVector(Qr,o).addScaledVector(to,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},fl={h:0,s:0,l:0};function ef(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,ze.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ze.workingColorSpace){if(t=T0(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ef(o,r,t+1/3),this.g=ef(o,r,t),this.b=ef(o,r,t-1/3)}return ze.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=fp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=ro(t.r),this.g=ro(t.g),this.b=ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return ze.workingToColorSpace(Gn.copy(this),t),Math.round(Pe(Gn.r*255,0,255))*65536+Math.round(Pe(Gn.g*255,0,255))*256+Math.round(Pe(Gn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.workingToColorSpace(Gn.copy(this),e);let n=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=ze.workingColorSpace){return ze.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=xn){ze.workingToColorSpace(Gn.copy(this),t);let e=Gn.r,n=Gn.g,s=Gn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ds),this.setHSL(Ds.h+t,Ds.s+e,Ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ds),t.getHSL(fl);let n=Nh(Ds.h,fl.h,e),s=Nh(Ds.s,fl.s,e),r=Nh(Ds.l,fl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Yt;Yt.NAMES=fp;var z0=0,es=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=ur,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Il,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fr,this.stencilZFail=fr,this.stencilZPass=fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pl&&(n.blendSrc=this.blendSrc),this.blendDst!==Il&&(n.blendDst=this.blendDst),this.blendEquation!==Fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Gi=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var vn=new W,ul=new Dt,N0=0,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xf,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ul.fromBufferAttribute(this,e),ul.applyMatrix3(t),this.setXY(e,ul.x,ul.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ei(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qo(e,this.array)),e}setX(t,e){return this.normalized&&(e=ei(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qo(e,this.array)),e}setY(t,e){return this.normalized&&(e=ei(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ei(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qo(e,this.array)),e}setW(t,e){return this.normalized&&(e=ei(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ei(e,this.array),n=ei(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ei(e,this.array),n=ei(n,this.array),s=ei(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ei(e,this.array),n=ei(n,this.array),s=ei(s,this.array),r=ei(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xf&&(t.usage=this.usage),t}};var Os=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mr=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qe=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},F0=0,Pi=new ae,nf=new yn,eo=new W,fi=new ui,Zo=new ui,Pn=new W,nn=class i extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?mr:Os)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,n){return Pi.makeTranslation(t,e,n),this.applyMatrix4(Pi),this}scale(t,e,n){return Pi.makeScale(t,e,n),this.applyMatrix4(Pi),this}lookAt(t){return nf.lookAt(t),nf.updateMatrix(),this.applyMatrix4(nf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Pn.addVectors(fi.min,Zo.min),fi.expandByPoint(Pn),Pn.addVectors(fi.max,Zo.max),fi.expandByPoint(Pn)):(fi.expandByPoint(Zo.min),fi.expandByPoint(Zo.max))}fi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Pn.fromBufferAttribute(a,l),c&&(eo.fromBufferAttribute(t,l),Pn.add(eo)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new W,c[w]=new W;let l=new W,f=new W,u=new W,h=new Dt,d=new Dt,m=new Dt,v=new W,g=new W;function p(w,_,T){l.fromBufferAttribute(n,w),f.fromBufferAttribute(n,_),u.fromBufferAttribute(n,T),h.fromBufferAttribute(r,w),d.fromBufferAttribute(r,_),m.fromBufferAttribute(r,T),f.sub(l),u.sub(l),d.sub(h),m.sub(h);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(v.copy(f).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(R),a[w].add(v),a[_].add(v),a[T].add(v),c[w].add(g),c[_].add(g),c[T].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let w=0,_=A.length;w<_;++w){let T=A[w],R=T.start,k=T.count;for(let N=R,X=R+k;N<X;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let E=new W,y=new W,b=new W,M=new W;function x(w){b.fromBufferAttribute(s,w),M.copy(b);let _=a[w];E.copy(_),E.sub(b.multiplyScalar(b.dot(_))).normalize(),y.crossVectors(M,_);let R=y.dot(c[w])<0?-1:1;o.setXYZW(w,E.x,E.y,E.z,R)}for(let w=0,_=A.length;w<_;++w){let T=A[w],R=T.start,k=T.count;for(let N=R,X=R+k;N<X;N+=3)x(t.getX(N+0)),x(t.getX(N+1)),x(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,f=new W,u=new W;if(t)for(let h=0,d=t.count;h<d;h+=3){let m=t.getX(h+0),v=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(f),c.add(f),l.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,u=a.normalized,h=new l.constructor(c.length*f),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*f;for(let p=0;p<f;p++)h[m++]=l[d++]}return new Re(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,u=l.length;f<u;f++){let h=l[f],d=t(h,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],u=r[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=new ae,cr=new fo,dl=new Yn,ad=new W,pl=new W,ml=new W,gl=new W,sf=new W,vl=new W,ld=new W,xl=new W,ee=class extends yn{constructor(t=new nn,e=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){vl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],u=r[c];f!==0&&(sf.fromBufferAttribute(u,t),o?vl.addScaledVector(sf,f):vl.addScaledVector(sf.sub(e),f))}e.add(vl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),cr.copy(t.ray).recast(t.near),!(dl.containsPoint(cr.origin)===!1&&(cr.intersectSphere(dl,ad)===null||cr.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(od.copy(r).invert(),cr.copy(t.ray).applyMatrix4(od),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){let g=h[m],p=o[g.materialIndex],A=Math.max(g.start,d.start),E=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=A,b=E;y<b;y+=3){let M=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);s=yl(this,p,t,n,l,f,u,M,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let A=a.getX(g),E=a.getX(g+1),y=a.getX(g+2);s=yl(this,o,t,n,l,f,u,A,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){let g=h[m],p=o[g.materialIndex],A=Math.max(g.start,d.start),E=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=A,b=E;y<b;y+=3){let M=y,x=y+1,w=y+2;s=yl(this,p,t,n,l,f,u,M,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let A=g,E=g+1,y=g+2;s=yl(this,o,t,n,l,f,u,A,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function O0(i,t,e,n,s,r,o,a){let c;if(t.side===En?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Vi,a),c===null)return null;xl.copy(a),xl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(xl);return l<e.near||l>e.far?null:{distance:l,point:xl.clone(),object:i}}function yl(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,pl),i.getVertexPosition(c,ml),i.getVertexPosition(l,gl);let f=O0(i,t,e,n,pl,ml,gl,ld);if(f){let u=new W;zs.getBarycoord(ld,pl,ml,gl,u),s&&(f.uv=zs.getInterpolatedAttribute(s,a,c,l,u,new Dt)),r&&(f.uv1=zs.getInterpolatedAttribute(r,a,c,l,u,new Dt)),o&&(f.normal=zs.getInterpolatedAttribute(o,a,c,l,u,new W),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new W,materialIndex:0};zs.getNormal(pl,ml,gl,h.normal),f.face=h,f.barycoord=u}return f}var $n=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],u=[],h=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(u,2));function m(v,g,p,A,E,y,b,M,x,w,_){let T=y/x,R=b/w,k=y/2,N=b/2,X=M/2,O=x+1,V=w+1,$=0,F=0,K=new W;for(let B=0;B<V;B++){let Y=B*R-N;for(let at=0;at<O;at++){let ft=at*T-k;K[v]=ft*A,K[g]=Y*E,K[p]=X,l.push(K.x,K.y,K.z),K[v]=0,K[g]=0,K[p]=M>0?1:-1,f.push(K.x,K.y,K.z),u.push(at/x),u.push(1-B/w),$+=1}}for(let B=0;B<w;B++)for(let Y=0;Y<x;Y++){let at=h+Y+O*B,ft=h+Y+O*(B+1),ut=h+(Y+1)+O*(B+1),st=h+(Y+1)+O*B;c.push(at,ft,st),c.push(ft,ut,st),F+=6}a.addGroup(d,F,_),d+=F,h+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Wn(i){let t={};for(let e=0;e<i.length;e++){let n=Ar(i[e]);for(let s in n)t[s]=n[s]}return t}function B0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}var bs={clone:Ar,merge:Wn},V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=H0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=B0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},la=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Us=new W,cd=new Dt,hd=new Dt,zn=class extends la{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Dl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Dl*2*Math.atan(Math.tan(zh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,e){return this.getViewBounds(t,cd,hd),e.subVectors(hd,cd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},no=-90,io=1,Fl=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(no,io,t,e);s.layers=this.layers,this.add(s);let r=new zn(no,io,t,e);r.layers=this.layers,this.add(r);let o=new zn(no,io,t,e);o.layers=this.layers,this.add(o);let a=new zn(no,io,t,e);a.layers=this.layers,this.add(a);let c=new zn(no,io,t,e);c.layers=this.layers,this.add(c);let l=new zn(no,io,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ca=class extends Fn{constructor(t=[],e=wr,n,s,r,o,a,c,l,f){super(t,e,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ol=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ca(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:qi});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===Gs&&(e.minFilter=Hi),new Fl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Tn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&h>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ha=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Wi=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var fd=new W,ud=new Ie,dd=new Ie,W0=new W,pd=new ae,_l=new W,rf=new Yn,md=new ae,of=new fo,po=class extends ee{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=df,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,_l),this.boundingBox.expandByPoint(_l)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,_l),this.boundingSphere.expandByPoint(_l)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rf.copy(this.boundingSphere),rf.applyMatrix4(s),t.ray.intersectsSphere(rf)!==!1&&(md.copy(s).invert(),of.copy(t.ray).applyMatrix4(md),!(this.boundingBox!==null&&of.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,of)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ie,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===df?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ud.fromBufferAttribute(s.attributes.skinIndex,t),dd.fromBufferAttribute(s.attributes.skinWeight,t),fd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=dd.getComponent(r);if(o!==0){let a=ud.getComponent(r);pd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(W0.copy(fd).applyMatrix4(pd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},gr=class extends yn{constructor(){super(),this.isBone=!0,this.type="Bone"}},fa=class extends Fn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ni,f=ni,u,h){super(null,o,a,c,l,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gd=new ae,q0=new ae,vr=class i{constructor(t=[],e=[]){this.uuid=Er(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ae;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:q0;gd.multiplyMatrices(a,e[r]),gd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new fa(e,t,t,mi,ki);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new gr),this.bones.push(o),this.boneInverses.push(new ae().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},ua=class extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},so=new ae,vd=new ae,Ml=[],xd=new ui,X0=new ae,Ko=new ee,Jo=new Yn,ns=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,X0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,so),xd.copy(t.boundingBox).applyMatrix4(so),this.boundingBox.union(xd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,so),Jo.copy(t.boundingSphere).applyMatrix4(so),this.boundingSphere.union(Jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),t.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,so),vd.multiplyMatrices(n,so),Ko.matrixWorld=vd,Ko.raycast(t,Ml);for(let o=0,a=Ml.length;o<a;o++){let c=Ml[o];c.instanceId=r,c.object=this,e.push(c)}Ml.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fa(new Float32Array(s*this.count),s,this.count,Ec,ki));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},af=new W,Y0=new W,$0=new we,ts=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=af.subVectors(n,e).cross(Y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(af),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$0.getNormalMatrix(t),s=this.coplanarPoint(af).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new Yn,Z0=new Dt(.5,.5),bl=new W,Bs=class{constructor(t=new ts,e=new ts,n=new ts,s=new ts,r=new ts,o=new ts){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],u=r[5],h=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],A=r[12],E=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,d-f,p-m,b-A).normalize(),s[1].setComponents(l+o,d+f,p+m,b+A).normalize(),s[2].setComponents(l+a,d+u,p+v,b+E).normalize(),s[3].setComponents(l-a,d-u,p-v,b-E).normalize(),n)s[4].setComponents(c,h,g,y).normalize(),s[5].setComponents(l-c,d-h,p-g,b-y).normalize();else if(s[4].setComponents(l-c,d-h,p-g,b-y).normalize(),e===Bi)s[5].setComponents(l+c,d+h,p+g,b+y).normalize();else if(e===sa)s[5].setComponents(c,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(t){hr.center.set(0,0,0);let e=Z0.distanceTo(t.center);return hr.radius=.7071067811865476+e,hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bl.x=s.normal.x>0?t.max.x:t.min.x,bl.y=s.normal.y>0?t.max.y:t.min.y,bl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bl=class extends es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yd=new ae,yf=new fo,Sl=new Yn,wl=new W,xr=class extends yn{constructor(t=new nn,e=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,t.ray.intersectsSphere(Sl)===!1)return;yd.copy(s).invert(),yf.copy(t.ray).applyMatrix4(yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=h,v=d;m<v;m++){let g=l.getX(m);wl.fromBufferAttribute(u,g),_d(wl,g,c,s,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=h,v=d;m<v;m++)wl.fromBufferAttribute(u,m),_d(wl,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _d(i,t,e,n,s,r,o){let a=yf.distanceSqToPoint(i);if(a<e){let c=new W;yf.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xs=class extends Fn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},da=class extends Fn{constructor(t,e,n=Ws,s,r,o,a=ni,c=ni,l,f=lo,u=1){if(f!==lo&&f!==bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pa=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var de=class i extends nn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],m=0,v=[],g=n/2,p=0;A(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(f),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(d,2));function A(){let y=new W,b=new W,M=0,x=(e-t)/n;for(let w=0;w<=r;w++){let _=[],T=w/r,R=T*(e-t)+t;for(let k=0;k<=s;k++){let N=k/s,X=N*c+a,O=Math.sin(X),V=Math.cos(X);b.x=R*O,b.y=-T*n+g,b.z=R*V,u.push(b.x,b.y,b.z),y.set(O,x,V).normalize(),h.push(y.x,y.y,y.z),d.push(N,1-T),_.push(m++)}v.push(_)}for(let w=0;w<s;w++)for(let _=0;_<r;_++){let T=v[_][w],R=v[_+1][w],k=v[_+1][w+1],N=v[_][w+1];(t>0||_!==0)&&(f.push(T,R,N),M+=3),(e>0||_!==r-1)&&(f.push(R,k,N),M+=3)}l.addGroup(p,M,0),p+=M}function E(y){let b=m,M=new Dt,x=new W,w=0,_=y===!0?t:e,T=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,g*T,0),h.push(0,T,0),d.push(.5,.5),m++;let R=m;for(let k=0;k<=s;k++){let X=k/s*c+a,O=Math.cos(X),V=Math.sin(X);x.x=_*V,x.y=g*T,x.z=_*O,u.push(x.x,x.y,x.z),h.push(0,T,0),M.x=O*.5+.5,M.y=V*.5*T+.5,d.push(M.x,M.y),m++}for(let k=0;k<s;k++){let N=b+k,X=R+k;y===!0?f.push(X,X+1,N):f.push(X+1,X,N),w+=3}l.addGroup(p,w,y===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mn=class i extends de{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let f=n[s],h=n[s+1]-f,d=(o-f)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Dt:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,c=new ae;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new W)}r[0]=new W,o[0]=new W;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=l&&(l=f,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Pe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Pe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},mo=class extends di{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*f-d*u+this.aX,l=h*u+d*f+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vl=class extends mo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vf(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,u){let h=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+u)+(c-a)/u;h*=f,d*=f,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Tl=new W,lf=new Vf,cf=new Vf,hf=new Vf,ys=class extends di{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(Tl.subVectors(s[0],s[1]).add(s[0]),l=Tl);let u=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Tl.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Tl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),lf.initNonuniformCatmullRom(l.x,u.x,h.x,f.x,m,v,g),cf.initNonuniformCatmullRom(l.y,u.y,h.y,f.y,m,v,g),hf.initNonuniformCatmullRom(l.z,u.z,h.z,f.z,m,v,g)}else this.curveType==="catmullrom"&&(lf.initCatmullRom(l.x,u.x,h.x,f.x,this.tension),cf.initCatmullRom(l.y,u.y,h.y,f.y,this.tension),hf.initCatmullRom(l.z,u.z,h.z,f.z,this.tension));return n.set(lf.calc(c),cf.calc(c),hf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Md(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function K0(i,t){let e=1-i;return e*e*t}function J0(i,t){return 2*(1-i)*i*t}function j0(i,t){return i*i*t}function ta(i,t,e,n){return K0(i,t)+J0(i,e)+j0(i,n)}function Q0(i,t){let e=1-i;return e*e*e*t}function t1(i,t){let e=1-i;return 3*e*e*i*t}function e1(i,t){return 3*(1-i)*i*i*t}function n1(i,t){return i*i*i*t}function ea(i,t,e,n,s){return Q0(i,t)+t1(i,e)+e1(i,n)+n1(i,s)}var ma=class extends di{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ea(t,s.x,r.x,o.x,a.x),ea(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hl=class extends di{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ea(t,s.x,r.x,o.x,a.x),ea(t,s.y,r.y,o.y,a.y),ea(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends di{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gl=class extends di{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends di{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ta(t,s.x,r.x,o.x),ta(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wl=class extends di{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ta(t,s.x,r.x,o.x),ta(t,s.y,r.y,o.y),ta(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Md(a,c.x,l.x,f.x,u.x),Md(a,c.y,l.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},bd=Object.freeze({__proto__:null,ArcCurve:Vl,CatmullRomCurve3:ys,CubicBezierCurve:ma,CubicBezierCurve3:Hl,EllipseCurve:mo,LineCurve:ga,LineCurve3:Gl,QuadraticBezierCurve:va,QuadraticBezierCurve3:Wl,SplineCurve:xa}),ql=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new bd[s.type]().fromJSON(s))}return this}},ya=class extends ql{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ga(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new va(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ma(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new mo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},go=class extends ya{constructor(t){super(t),this.uuid=Er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ya().fromJSON(s))}return this}};function i1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=up(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=l1(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let f=-1/0,u=-1/0;for(let h=e;h<s;h+=e){let d=i[h],m=i[h+1];d<a&&(a=d),m<c&&(c=m),d>f&&(f=d),m>u&&(u=m)}l=Math.max(f-a,u-c),l=l!==0?32767/l:0}return _a(r,o,e,a,c,l,0),o}function up(i,t,e,n,s){let r;if(s===y1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Sd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Sd(o/n|0,i[o],i[o+1],r);return r&&vo(r,r.next)&&(ba(r),r=r.next),r}function yr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vo(e,e.next)||fn(e.prev,e,e.next)===0)){if(ba(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _a(i,t,e,n,s,r,o){if(!i)return;!o&&r&&d1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?r1(i,n,s,r):s1(i)){t.push(c.i,i.i,l.i),ba(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=o1(yr(i),t),_a(i,t,e,n,s,r,2)):o===2&&a1(i,t,e,n,s,r):_a(yr(i),t,e,n,s,r,1);break}}}function s1(i){let t=i.prev,e=i,n=i.next;if(fn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,f=Math.min(s,r,o),u=Math.min(a,c,l),h=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=f&&m.x<=h&&m.y>=u&&m.y<=d&&Qo(s,a,r,c,o,l,m.x,m.y)&&fn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function r1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(fn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,u=r.y,h=o.y,d=Math.min(a,c,l),m=Math.min(f,u,h),v=Math.max(a,c,l),g=Math.max(f,u,h),p=_f(d,m,t,e,n),A=_f(v,g,t,e,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=p&&y&&y.z<=A;){if(E.x>=d&&E.x<=v&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Qo(a,f,c,u,l,h,E.x,E.y)&&fn(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Qo(a,f,c,u,l,h,y.x,y.y)&&fn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=p;){if(E.x>=d&&E.x<=v&&E.y>=m&&E.y<=g&&E!==s&&E!==o&&Qo(a,f,c,u,l,h,E.x,E.y)&&fn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=A;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Qo(a,f,c,u,l,h,y.x,y.y)&&fn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function o1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!vo(n,s)&&pp(n,e,e.next,s)&&Ma(n,s)&&Ma(s,n)&&(t.push(n.i,e.i,s.i),ba(e),ba(e.next),e=i=s),e=e.next}while(e!==i);return yr(e)}function a1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&g1(o,a)){let c=mp(o,a);o=yr(o,o.next),c=yr(c,c.next),_a(o,t,e,n,s,r,0),_a(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function l1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=up(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(m1(l))}s.sort(c1);for(let r=0;r<s.length;r++)e=h1(s[r],e);return e}function c1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function h1(i,t){let e=f1(i,t);if(!e)return t;let n=mp(e,i);return yr(n,n.next),yr(e,e.next)}function f1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(vo(i,e))return e;do{if(vo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&dp(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ma(e,i)&&(u<f||u===f&&(e.x>o.x||e.x===o.x&&u1(o,e)))&&(o=e,f=u)}e=e.next}while(e!==a);return o}function u1(i,t){return fn(i.prev,i,t.prev)<0&&fn(t.next,i,i.next)<0}function d1(i,t,e,n){let s=i;do s.z===0&&(s.z=_f(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,p1(s)}function p1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _f(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function m1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function dp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Qo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&dp(i,t,e,n,s,r,o,a)}function g1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!v1(i,t)&&(Ma(i,t)&&Ma(t,i)&&x1(i,t)&&(fn(i.prev,i,t.prev)||fn(i,t.prev,t))||vo(i,t)&&fn(i.prev,i,i.next)>0&&fn(t.prev,t,t.next)>0)}function fn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vo(i,t){return i.x===t.x&&i.y===t.y}function pp(i,t,e,n){let s=Al(fn(i,t,e)),r=Al(fn(i,t,n)),o=Al(fn(e,n,i)),a=Al(fn(e,n,t));return!!(s!==r&&o!==a||s===0&&El(i,e,t)||r===0&&El(i,n,t)||o===0&&El(e,i,n)||a===0&&El(e,t,n))}function El(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Al(i){return i>0?1:i<0?-1:0}function v1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ma(i,t){return fn(i.prev,i,i.next)<0?fn(i,t,i.next)>=0&&fn(i,i.prev,t)>=0:fn(i,t,i.prev)<0||fn(i,i.next,t)<0}function x1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mp(i,t){let e=Mf(i.i,i.x,i.y),n=Mf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sd(i,t,e,n){let s=Mf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function y1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bf=class{static triangulate(t,e,n=2){return i1(t,e,n)}},oo=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wd(t),Td(n,t);let o=t.length;e.forEach(wd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Td(n,e[c]);let a=bf.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function wd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Td(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var is=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,u=t/a,h=e/c,d=[],m=[],v=[],g=[];for(let p=0;p<f;p++){let A=p*h-o;for(let E=0;E<l;E++){let y=E*u-r;m.push(y,-A,0),v.push(0,0,1),g.push(E/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<a;A++){let E=A+l*p,y=A+l*(p+1),b=A+1+l*(p+1),M=A+1+l*p;d.push(E,y,M),d.push(y,b,M)}this.setIndex(d),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Sa=class i extends nn{constructor(t=new go([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(o,2));function l(f){let u=s.length/3,h=f.extractPoints(e),d=h.shape,m=h.holes;oo.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let A=m[g];oo.isClockWise(A)===!0&&(m[g]=A.reverse())}let v=oo.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let A=m[g];d=d.concat(A)}for(let g=0,p=d.length;g<p;g++){let A=d[g];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let g=0,p=v.length;g<p;g++){let A=v[g],E=A[0]+u,y=A[1]+u,b=A[2]+u;n.push(E,y,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function _1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var xo=class i extends nn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,f=[],u=new W,h=new W,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let A=[],E=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let M=b/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+E*a),u.y=t*Math.cos(o+E*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+E*a),m.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),g.push(M+y,1-E),A.push(l++)}f.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){let E=f[p][A+1],y=f[p][A],b=f[p+1][A],M=f[p+1][A+1];(p!==0||o>0)&&d.push(E,y,M),(p!==n-1||c<Math.PI)&&d.push(y,b,M)}this.setIndex(d),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(v,3)),this.setAttribute("uv",new qe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var On=class i extends nn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new W,u=new W,h=new W;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let v=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),h.subVectors(u,f).normalize(),c.push(h.x,h.y,h.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let v=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,A=(s+1)*d+m;o.push(v,g,A),o.push(g,p,A)}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var wa=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rn=class extends es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ta=class extends es{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xl=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yl=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function M1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _r=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$l=class extends _r{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pf,endingEnd:pf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mf:r=t,a=2*e-n;break;case gf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mf:o=t,c=2*n-e;break;case gf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,p=-h*g+2*h*v-h*m,A=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*m+1,E=(-1-d)*g+(1.5+d)*v+.5*m,y=d*g-d*v;for(let b=0;b!==a;++b)r[b]=p*o[f+b]+A*o[l+b]+E*o[c+b]+y*o[u+b];return r}},Zl=class extends _r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(n-e)/(s-e),u=1-f;for(let h=0;h!==a;++h)r[h]=o[l+h]*u+o[c+h]*f;return r}},Kl=class extends _r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cl(e,this.TimeBufferType),this.values=Cl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cl(t.times,Array),values:Cl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case na:e=this.InterpolantFactoryMethodDiscrete;break;case Ll:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&M1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,h=u-n,d=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[h+m]||v!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Ll;var Vs=class extends pi{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=na;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="color";var jl=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}};jl.prototype.ValueTypeName="number";var Ql=class extends _r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)Nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ea=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends pi{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=na;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="vector";var ec=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gp=new ec,nc=class{constructor(t){this.manager=t!==void 0?t:gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var yo=class extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Mr=class extends yo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ff=new ae,Ed=new W,Ad=new W,ic=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Xi,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ed),Ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ad),e.updateMatrixWorld(),ff.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ff,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ff)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cd=new ae,jo=new W,uf=new W,Sf=class extends ic{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),jo.setFromMatrixPosition(t.matrixWorld),n.position.copy(jo),uf.copy(n.position),uf.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(uf),n.updateMatrixWorld(),s.makeTranslation(-jo.x,-jo.y,-jo.z),Cd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cd,n.coordinateSystem,n.reversedDepth)}},br=class extends yo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_s=class extends la{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wf=class extends ic{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new wf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var sc=class extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Aa=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Hf="\\[\\]\\.:\\/",b1=new RegExp("["+Hf+"]","g"),Gf="[^"+Hf+"]",S1="[^"+Hf.replace("\\.","")+"]",w1=/((?:WC+[\/:])*)/.source.replace("WC",Gf),T1=/(WCOD+)?/.source.replace("WCOD",S1),E1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gf),A1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gf),C1=new RegExp("^"+w1+T1+E1+A1+"$"),R1=["material","materials","bones","map"],Tf=class{constructor(t,e,n){let s=n||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},en=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(b1,"")}static parseTrackName(t){let e=C1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);R1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Tf;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);function Wf(i,t,e,n){let s=P1(n);switch(e){case Df:return i*t;case Ec:return i*t/s.components*s.byteLength;case Ac:return i*t/s.components*s.byteLength;case zf:return i*t*2/s.components*s.byteLength;case Cc:return i*t*2/s.components*s.byteLength;case Uf:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case Ia:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:case Lc:return Math.max(i,16)*Math.max(t,8)/4;case Pc:case kc:return Math.max(i,8)*Math.max(t,8)/2;case Dc:case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jc:case jc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case th:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case nh:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function P1(i){switch(i){case Xi:case Pf:return{byteLength:1,components:1};case _o:case If:case ii:return{byteLength:2,components:1};case wc:case Tc:return{byteLength:2,components:4};case Ws:case Sc:case ki:return{byteLength:4,components:1};case kf:case Lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function k1(i){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let f=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,f);else{u.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<u.length;d++){let m=u[h],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,u[h]=v)}u.length=h+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];i.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var L1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D1=`#ifdef USE_ALPHAHASH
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
#endif`,U1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O1=`#ifdef USE_AOMAP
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
#endif`,B1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V1=`#ifdef USE_BATCHING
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
#endif`,H1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X1=`#ifdef USE_IRIDESCENCE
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
#endif`,Y1=`#ifdef USE_BUMPMAP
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",hg=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Ig=`struct PhysicalMaterial {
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
}`,kg=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e2=`#ifdef USE_NORMALMAP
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
#endif`,n2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v2=`float getShadowMask() {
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
}`,x2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y2=`#ifdef USE_SKINNING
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
#endif`,_2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M2=`#ifdef USE_SKINNING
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
#endif`,b2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E2=`#ifdef USE_TRANSMISSION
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
#endif`,A2=`#ifdef USE_TRANSMISSION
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
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L2=`uniform sampler2D t2D;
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
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F2=`#include <common>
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
}`,O2=`#if DEPTH_PACKING == 3200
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
}`,B2=`#define DISTANCE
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
}`,V2=`#define DISTANCE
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
}`,H2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W2=`uniform float scale;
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
}`,q2=`uniform vec3 diffuse;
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
}`,X2=`#include <common>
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
}`,Y2=`uniform vec3 diffuse;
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
}`,$2=`#define LAMBERT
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
}`,Z2=`#define LAMBERT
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
}`,K2=`#define MATCAP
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
}`,J2=`#define MATCAP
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
}`,j2=`#define NORMAL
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
}`,Q2=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
}`,ov=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,ge={alphahash_fragment:L1,alphahash_pars_fragment:D1,alphamap_fragment:U1,alphamap_pars_fragment:z1,alphatest_fragment:N1,alphatest_pars_fragment:F1,aomap_fragment:O1,aomap_pars_fragment:B1,batching_pars_vertex:V1,batching_vertex:H1,begin_vertex:G1,beginnormal_vertex:W1,bsdfs:q1,iridescence_fragment:X1,bumpmap_pars_fragment:Y1,clipping_planes_fragment:$1,clipping_planes_pars_fragment:Z1,clipping_planes_pars_vertex:K1,clipping_planes_vertex:J1,color_fragment:j1,color_pars_fragment:Q1,color_pars_vertex:tg,color_vertex:eg,common:ng,cube_uv_reflection_fragment:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:og,emissivemap_fragment:ag,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:hg,envmap_fragment:fg,envmap_common_pars_fragment:ug,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Tg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:vg,fog_fragment:xg,fog_pars_fragment:yg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:Mg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:Sg,lights_pars_begin:wg,lights_toon_fragment:Eg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Cg,lights_phong_pars_fragment:Rg,lights_physical_fragment:Pg,lights_physical_pars_fragment:Ig,lights_fragment_begin:kg,lights_fragment_maps:Lg,lights_fragment_end:Dg,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:Fg,map_fragment:Og,map_pars_fragment:Bg,map_particle_fragment:Vg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:qg,morphcolor_vertex:Xg,morphnormal_vertex:Yg,morphtarget_pars_vertex:$g,morphtarget_vertex:Zg,normal_fragment_begin:Kg,normal_fragment_maps:Jg,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:t2,normalmap_pars_fragment:e2,clearcoat_normal_fragment_begin:n2,clearcoat_normal_fragment_maps:i2,clearcoat_pars_fragment:s2,iridescence_pars_fragment:r2,opaque_fragment:o2,packing:a2,premultiplied_alpha_fragment:l2,project_vertex:c2,dithering_fragment:h2,dithering_pars_fragment:f2,roughnessmap_fragment:u2,roughnessmap_pars_fragment:d2,shadowmap_pars_fragment:p2,shadowmap_pars_vertex:m2,shadowmap_vertex:g2,shadowmask_pars_fragment:v2,skinbase_vertex:x2,skinning_pars_vertex:y2,skinning_vertex:_2,skinnormal_vertex:M2,specularmap_fragment:b2,specularmap_pars_fragment:S2,tonemapping_fragment:w2,tonemapping_pars_fragment:T2,transmission_fragment:E2,transmission_pars_fragment:A2,uv_pars_fragment:C2,uv_pars_vertex:R2,uv_vertex:P2,worldpos_vertex:I2,background_vert:k2,background_frag:L2,backgroundCube_vert:D2,backgroundCube_frag:U2,cube_vert:z2,cube_frag:N2,depth_vert:F2,depth_frag:O2,distanceRGBA_vert:B2,distanceRGBA_frag:V2,equirect_vert:H2,equirect_frag:G2,linedashed_vert:W2,linedashed_frag:q2,meshbasic_vert:X2,meshbasic_frag:Y2,meshlambert_vert:$2,meshlambert_frag:Z2,meshmatcap_vert:K2,meshmatcap_frag:J2,meshnormal_vert:j2,meshnormal_frag:Q2,meshphong_vert:tv,meshphong_frag:ev,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:ov,points_frag:av,shadow_vert:lv,shadow_frag:cv,sprite_vert:hv,sprite_frag:fv},Nt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},os={basic:{uniforms:Wn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Wn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Wn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Wn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Wn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Wn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Wn([Nt.points,Nt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Wn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Wn([Nt.common,Nt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Wn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Wn([Nt.sprite,Nt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Wn([Nt.common,Nt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Wn([Nt.lights,Nt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};os.physical={uniforms:Wn([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var rh={r:0,b:0,g:0},Cr=new kn,uv=new ae;function dv(i,t,e,n,s,r,o){let a=new Yt(0),c=r===!0?0:1,l,f,u=null,h=0,d=null;function m(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?e:t).get(y)),y}function v(E){let y=!1,b=m(E);b===null?p(a,c):b&&b.isColor&&(p(b,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,y){let b=m(y);b&&(b.isCubeTexture||b.mapping===Ra)?(f===void 0&&(f=new ee(new $n(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Ar(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(M,x,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Cr.copy(y.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),f.material.uniforms.envMap.value=b,f.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(uv.makeRotationFromEuler(Cr)),f.material.toneMapped=ze.getTransfer(b.colorSpace)!==We,(u!==b||h!==b.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=b,h=b.version,d=i.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ee(new is(2,2),new Ye({name:"BackgroundMaterial",uniforms:Ar(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ze.getTransfer(b.colorSpace)!==We,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,y){E.getRGB(rh,Bf(i)),n.buffers.color.setClear(rh.r,rh.g,rh.b,y,o)}function A(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:v,addToRenderList:g,dispose:A}}function pv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(T,R,k,N,X){let O=!1,V=u(N,k,R);r!==V&&(r=V,l(r.object)),O=d(T,N,k,X),O&&m(T,N,k,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(T,R,k,N),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function f(T){return i.deleteVertexArray(T)}function u(T,R,k){let N=k.wireframe===!0,X=n[T.id];X===void 0&&(X={},n[T.id]=X);let O=X[R.id];O===void 0&&(O={},X[R.id]=O);let V=O[N];return V===void 0&&(V=h(c()),O[N]=V),V}function h(T){let R=[],k=[],N=[];for(let X=0;X<e;X++)R[X]=0,k[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:N,object:T,attributes:{},index:null}}function d(T,R,k,N){let X=r.attributes,O=R.attributes,V=0,$=k.getAttributes();for(let F in $)if($[F].location>=0){let B=X[F],Y=O[F];if(Y===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),B===void 0||B.attribute!==Y||Y&&B.data!==Y.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function m(T,R,k,N){let X={},O=R.attributes,V=0,$=k.getAttributes();for(let F in $)if($[F].location>=0){let B=O[F];B===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(B=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(B=T.instanceColor));let Y={};Y.attribute=B,B&&B.data&&(Y.data=B.data),X[F]=Y,V++}r.attributes=X,r.attributesNum=V,r.index=N}function v(){let T=r.newAttributes;for(let R=0,k=T.length;R<k;R++)T[R]=0}function g(T){p(T,0)}function p(T,R){let k=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;k[T]=1,N[T]===0&&(i.enableVertexAttribArray(T),N[T]=1),X[T]!==R&&(i.vertexAttribDivisor(T,R),X[T]=R)}function A(){let T=r.newAttributes,R=r.enabledAttributes;for(let k=0,N=R.length;k<N;k++)R[k]!==T[k]&&(i.disableVertexAttribArray(k),R[k]=0)}function E(T,R,k,N,X,O,V){V===!0?i.vertexAttribIPointer(T,R,k,X,O):i.vertexAttribPointer(T,R,k,N,X,O)}function y(T,R,k,N){v();let X=N.attributes,O=k.getAttributes(),V=R.defaultAttributeValues;for(let $ in O){let F=O[$];if(F.location>=0){let K=X[$];if(K===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(K=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(K=T.instanceColor)),K!==void 0){let B=K.normalized,Y=K.itemSize,at=t.get(K);if(at===void 0)continue;let ft=at.buffer,ut=at.type,st=at.bytesPerElement,Z=ut===i.INT||ut===i.UNSIGNED_INT||K.gpuType===Sc;if(K.isInterleavedBufferAttribute){let q=K.data,mt=q.stride,yt=K.offset;if(q.isInstancedInterleavedBuffer){for(let dt=0;dt<F.locationSize;dt++)p(F.location+dt,q.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let dt=0;dt<F.locationSize;dt++)g(F.location+dt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let dt=0;dt<F.locationSize;dt++)E(F.location+dt,Y/F.locationSize,ut,B,mt*st,(yt+Y/F.locationSize*dt)*st,Z)}else{if(K.isInstancedBufferAttribute){for(let q=0;q<F.locationSize;q++)p(F.location+q,K.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let q=0;q<F.locationSize;q++)g(F.location+q);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let q=0;q<F.locationSize;q++)E(F.location+q,Y/F.locationSize,ut,B,Y*st,Y/F.locationSize*q*st,Z)}}else if(V!==void 0){let B=V[$];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(F.location,B);break;case 3:i.vertexAttrib3fv(F.location,B);break;case 4:i.vertexAttrib4fv(F.location,B);break;default:i.vertexAttrib1fv(F.location,B)}}}}A()}function b(){w();for(let T in n){let R=n[T];for(let k in R){let N=R[k];for(let X in N)f(N[X].object),delete N[X];delete R[k]}delete n[T]}}function M(T){if(n[T.id]===void 0)return;let R=n[T.id];for(let k in R){let N=R[k];for(let X in N)f(N[X].object),delete N[X];delete R[k]}delete n[T.id]}function x(T){for(let R in n){let k=n[R];if(k[T.id]===void 0)continue;let N=k[T.id];for(let X in N)f(N[X].object),delete N[X];delete k[T.id]}}function w(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:A}}function mv(i,t,e){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function o(l,f,u){u!==0&&(i.drawArraysInstanced(n,l,f,u),e.update(f,n,u))}function a(l,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,u);let d=0;for(let m=0;m<u;m++)d+=f[m];e.update(d,n,1)}function c(l,f,u,h){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],f[m],h[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,f,0,h,0,u);let m=0;for(let v=0;v<u;v++)m+=f[v]*h[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function gv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==mi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Xi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&x!==ki&&!w)}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:b,maxSamples:M}}function vv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ts,a=new we,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?f(null):l();else{let A=r?0:n,E=A*4,y=p.clippingState||null;c.value=y,y=f(m,h,E,d);for(let b=0;b!==E;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,y=d;E!==v;++E,y+=4)o.copy(u[E]).applyMatrix4(A,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function xv(i){let t=new WeakMap;function e(o,a){return a===_c?o.mapping=wr:a===Mc&&(o.mapping=Tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_c||a===Mc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ol(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var wo=4,vp=[.125,.215,.35,.446,.526,.582],Ir=20,qf=new _s,xp=new Yt,Xf=null,Yf=0,$f=0,Zf=!1,Pr=(1+Math.sqrt(5))/2,So=1/Pr,yp=[new W(-Pr,So,0),new W(Pr,So,0),new W(-So,0,Pr),new W(So,0,Pr),new W(0,Pr,-So),new W(0,Pr,So),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],yv=new W,kr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=yv}=r;Xf=this._renderer.getRenderTarget(),Yf=this._renderer.getActiveCubeFace(),$f=this._renderer.getActiveMipmapLevel(),Zf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xf,Yf,$f),this._renderer.xr.enabled=Zf,t.scissorTest=!1,oh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wr||t.mapping===Tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xf=this._renderer.getRenderTarget(),Yf=this._renderer.getActiveCubeFace(),$f=this._renderer.getActiveMipmapLevel(),Zf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hi,minFilter:Hi,generateMipmaps:!1,type:ii,format:mi,colorSpace:pr,depthBuffer:!1},s=_p(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_p(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_v(r)),this._blurMaterial=Mv(r,t,e)}return s}_compileMaterial(t){let e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,qf)}_sceneToCubeUV(t,e,n,s,r){let c=new zn(90,1,e,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(xp),u.toneMapping=Ms,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Gi({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),g=new ee(new $n,v),p=!1,A=t.background;A?A.isColor&&(v.color.copy(A),t.background=null,p=!0):(v.color.copy(xp),p=!0);for(let E=0;E<6;E++){let y=E%3;y===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[E],r.y,r.z)):y===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[E]));let b=this._cubeSize;oh(s,y*b,E>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=A}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===wr||t.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;oh(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,qf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yp[(s-r-1)%yp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new ee(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ir-1),v=r/m,g=isFinite(r)?1+Math.floor(f*v):Ir;g>Ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ir}`);let p=[],A=0;for(let x=0;x<Ir;++x){let w=x/v,_=Math.exp(-w*w/2);p.push(_),x===0?A+=_:x<g&&(A+=2*_)}for(let x=0;x<p.length;x++)p[x]=p[x]/A;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:E}=this;h.dTheta.value=m,h.mipInt.value=E-n;let y=this._sizeLods[s],b=3*y*(s>E-wo?s-E+wo:0),M=4*(this._cubeSize-y);oh(e,b,M,3*y,2*y),c.setRenderTarget(e),c.render(u,qf)}};function _v(i){let t=[],e=[],n=[],s=i,r=i-wo+1+vp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-wo?c=vp[o-i+wo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),f=-l,u=1+l,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,m=6,v=3,g=2,p=1,A=new Float32Array(v*m*d),E=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let M=0;M<d;M++){let x=M%3*2/3-1,w=M>2?0:-1,_=[x,w,0,x+2/3,w,0,x+2/3,w+1,0,x,w,0,x+2/3,w+1,0,x,w+1,0];A.set(_,v*m*M),E.set(h,g*m*M);let T=[M,M,M,M,M,M];y.set(T,p*m*M)}let b=new nn;b.setAttribute("position",new Re(A,v)),b.setAttribute("uv",new Re(E,g)),b.setAttribute("faceIndex",new Re(y,p)),t.push(b),s>wo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _p(i,t,e){let n=new In(i,t,e);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oh(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Mv(i,t,e){let n=new Float32Array(Ir),s=new W(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:Ir,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ru(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Mp(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function bp(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function ru(){return`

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
	`}function bv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===_c||c===Mc,f=c===wr||c===Tr;if(l||f){let u=t.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new kr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new kr(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Sv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&co("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wv(i,t,e,n){let s={},r=new WeakMap;function o(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(u){let h=u.attributes;for(let d in h)t.update(h[d],i.ARRAY_BUFFER)}function l(u){let h=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let A=d.array;v=d.version;for(let E=0,y=A.length;E<y;E+=3){let b=A[E+0],M=A[E+1],x=A[E+2];h.push(b,M,M,x,x,b)}}else if(m!==void 0){let A=m.array;v=m.version;for(let E=0,y=A.length/3-1;E<y;E+=3){let b=E+0,M=E+1,x=E+2;h.push(b,M,M,x,x,b)}}else return;let g=new(Of(h)?mr:Os)(h,1);g.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function f(u){let h=r.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function Tv(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function l(h,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,h*o,m),e.update(d,n,m))}function f(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(h,d,m,v){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,v,0,m);let p=0;for(let A=0;A<m;A++)p+=d[A]*v[A];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function Ev(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Av(i,t,e){let n=new WeakMap,s=new Ie;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==u){let _=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",_)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),v===!0&&(E=3);let y=a.attributes.position.count*E,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*b*4*u),x=new oa(M,y,b,u);x.type=ki,x.needsUpdate=!0;let w=E*4;for(let T=0;T<u;T++){let R=g[T],k=p[T],N=A[T],X=y*b*4*T;for(let O=0;O<R.count;O++){let V=O*w;d===!0&&(s.fromBufferAttribute(R,O),M[X+V+0]=s.x,M[X+V+1]=s.y,M[X+V+2]=s.z,M[X+V+3]=0),m===!0&&(s.fromBufferAttribute(k,O),M[X+V+4]=s.x,M[X+V+5]=s.y,M[X+V+6]=s.z,M[X+V+7]=0),v===!0&&(s.fromBufferAttribute(N,O),M[X+V+8]=s.x,M[X+V+9]=s.y,M[X+V+10]=s.z,M[X+V+11]=N.itemSize===4?s.w:1)}}h={count:u,texture:x,size:new Dt(y,b)},n.set(a,h),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Cv(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Vp=new Fn,Sp=new da(1,1),Hp=new oa,Gp=new Nl,Wp=new ca,wp=[],Tp=[],Ep=new Float32Array(16),Ap=new Float32Array(9),Cp=new Float32Array(4);function Eo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function An(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function lh(i,t){let e=Tp[t];e===void 0&&(e=new Int32Array(t),Tp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function Lv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,n))return;Cp.set(n),i.uniformMatrix2fv(this.addr,!1,Cp),Cn(e,n)}}function Dv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,n))return;Ap.set(n),i.uniformMatrix3fv(this.addr,!1,Ap),Cn(e,n)}}function Uv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,n))return;Ep.set(n),i.uniformMatrix4fv(this.addr,!1,Ep),Cn(e,n)}}function zv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function Bv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function Wv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sp.compareFunction=Nf,r=Sp):r=Vp,e.setTexture2D(t||r,s)}function qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gp,s)}function Xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wp,s)}function Yv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hp,s)}function $v(i){switch(i){case 5126:return Rv;case 35664:return Pv;case 35665:return Iv;case 35666:return kv;case 35674:return Lv;case 35675:return Dv;case 35676:return Uv;case 5124:case 35670:return zv;case 35667:case 35671:return Nv;case 35668:case 35672:return Fv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return Vv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return Yv}}function Zv(i,t){i.uniform1fv(this.addr,t)}function Kv(i,t){let e=Eo(t,this.size,2);i.uniform2fv(this.addr,e)}function Jv(i,t){let e=Eo(t,this.size,3);i.uniform3fv(this.addr,e)}function jv(i,t){let e=Eo(t,this.size,4);i.uniform4fv(this.addr,e)}function Qv(i,t){let e=Eo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tx(i,t){let e=Eo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ex(i,t){let e=Eo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nx(i,t){i.uniform1iv(this.addr,t)}function ix(i,t){i.uniform2iv(this.addr,t)}function sx(i,t){i.uniform3iv(this.addr,t)}function rx(i,t){i.uniform4iv(this.addr,t)}function ox(i,t){i.uniform1uiv(this.addr,t)}function ax(i,t){i.uniform2uiv(this.addr,t)}function lx(i,t){i.uniform3uiv(this.addr,t)}function cx(i,t){i.uniform4uiv(this.addr,t)}function hx(i,t,e){let n=this.cache,s=t.length,r=lh(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Vp,r[o])}function fx(i,t,e){let n=this.cache,s=t.length,r=lh(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gp,r[o])}function ux(i,t,e){let n=this.cache,s=t.length,r=lh(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wp,r[o])}function dx(i,t,e){let n=this.cache,s=t.length,r=lh(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hp,r[o])}function px(i){switch(i){case 5126:return Zv;case 35664:return Kv;case 35665:return Jv;case 35666:return jv;case 35674:return Qv;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}var Jf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$v(e.type)}},jf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=px(e.type)}},Qf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Kf=/(\w+)(\])?(\[|\.)?/g;function Rp(i,t){i.seq.push(t),i.map[t.id]=t}function mx(i,t,e){let n=i.name,s=n.length;for(Kf.lastIndex=0;;){let r=Kf.exec(n),o=Kf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Rp(e,l===void 0?new Jf(a,i,t):new jf(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Qf(a),Rp(e,u)),e=u}}}var To=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);mx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gx=37297,vx=0;function xx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ip=new we;function yx(i){ze._getMatrix(Ip,ze.workingColorSpace,i);let t=`mat3( ${Ip.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(i)){case ia:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+xx(i.getShaderSource(t),a)}else return r}function _x(i,t){let e=yx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mx(i,t){let e;switch(t){case pc:e="Linear";break;case mc:e="Reinhard";break;case gc:e="Cineon";break;case vc:e="ACESFilmic";break;case Sr:e="AgX";break;case yc:e="Neutral";break;case xc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ah=new W;function bx(){ze.getLuminanceCoefficients(ah);let i=ah.x.toFixed(4),t=ah.y.toFixed(4),e=ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function wx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ua(i){return i!==""}function Lp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(i){return i.replace(Ex,Cx)}var Ax=new Map;function Cx(i,t){let e=ge[t];if(e===void 0){let n=Ax.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tu(e)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(i){return i.replace(Rx,Px)}function Px(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ix(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ca?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===rs&&(t="SHADOWMAP_TYPE_VSM"),t}function kx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wr:case Tr:t="ENVMAP_TYPE_CUBE";break;case Ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Lx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Tr&&(t="ENVMAP_MODE_REFRACTION"),t}function Dx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dc:t="ENVMAP_BLENDING_MULTIPLY";break;case Zd:t="ENVMAP_BLENDING_MIX";break;case Kd:t="ENVMAP_BLENDING_ADD";break}return t}function Ux(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function zx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Ix(e),l=kx(e),f=Lx(e),u=Dx(e),h=Ux(e),d=Sx(e),m=wx(r),v=s.createProgram(),g,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ua).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ua).join(`
`),p.length>0&&(p+=`
`)):(g=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),p=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ms?"#define TONE_MAPPING":"",e.toneMapping!==Ms?ge.tonemapping_pars_fragment:"",e.toneMapping!==Ms?Mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,_x("linearToOutputTexel",e.outputColorSpace),bx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),o=tu(o),o=Lp(o,e),o=Dp(o,e),a=tu(a),a=Lp(a,e),a=Dp(a,e),o=Up(o),a=Up(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=A+g+o,y=A+p+a,b=Pp(s,s.VERTEX_SHADER,E),M=Pp(s,s.FRAGMENT_SHADER,y);s.attachShader(v,b),s.attachShader(v,M),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function x(R){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(v)||"",N=s.getShaderInfoLog(b)||"",X=s.getShaderInfoLog(M)||"",O=k.trim(),V=N.trim(),$=X.trim(),F=!0,K=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,M);else{let B=kp(s,b,"vertex"),Y=kp(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+B+`
`+Y)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(V===""||$==="")&&(K=!1);K&&(R.diagnostics={runnable:F,programLog:O,vertexShader:{log:V,prefix:g},fragmentShader:{log:$,prefix:p}})}s.deleteShader(b),s.deleteShader(M),w=new To(s,v),_=Tx(s,v)}let w;this.getUniforms=function(){return w===void 0&&x(this),w};let _;this.getAttributes=function(){return _===void 0&&x(this),_};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(v,gx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=M,this}var Nx=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nu(t),e.set(t,n)),n}},nu=class{constructor(t){this.id=Nx++,this.code=t,this.usedTimes=0}};function Fx(i,t,e,n,s,r,o){let a=new aa,c=new eu,l=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,T,R,k,N){let X=k.fog,O=N.geometry,V=_.isMeshStandardMaterial?k.environment:null,$=(_.isMeshStandardMaterial?e:t).get(_.envMap||V),F=$&&$.mapping===Ra?$.image.height:null,K=m[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let B=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Y=B!==void 0?B.length:0,at=0;O.morphAttributes.position!==void 0&&(at=1),O.morphAttributes.normal!==void 0&&(at=2),O.morphAttributes.color!==void 0&&(at=3);let ft,ut,st,Z;if(K){let U=os[K];ft=U.vertexShader,ut=U.fragmentShader}else ft=_.vertexShader,ut=_.fragmentShader,c.update(_),st=c.getVertexShaderID(_),Z=c.getFragmentShaderID(_);let q=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),yt=N.isInstancedMesh===!0,dt=N.isBatchedMesh===!0,it=!!_.map,Qt=!!_.matcap,H=!!$,Fe=!!_.aoMap,wt=!!_.lightMap,Ht=!!_.bumpMap,kt=!!_.normalMap,_e=!!_.displacementMap,Lt=!!_.emissiveMap,Jt=!!_.metalnessMap,D=!!_.roughnessMap,J=_.anisotropy>0,P=_.clearcoat>0,C=_.dispersion>0,G=_.iridescence>0,tt=_.sheen>0,ot=_.transmission>0,rt=J&&!!_.anisotropyMap,Et=P&&!!_.clearcoatMap,vt=P&&!!_.clearcoatNormalMap,At=P&&!!_.clearcoatRoughnessMap,Ut=G&&!!_.iridescenceMap,xt=G&&!!_.iridescenceThicknessMap,Pt=tt&&!!_.sheenColorMap,te=tt&&!!_.sheenRoughnessMap,Vt=!!_.specularMap,zt=!!_.specularColorMap,Me=!!_.specularIntensityMap,j=ot&&!!_.transmissionMap,Tt=ot&&!!_.thicknessMap,It=!!_.gradientMap,Gt=!!_.alphaMap,bt=_.alphaTest>0,gt=!!_.alphaHash,z=!!_.extensions,et=Ms;_.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(et=i.toneMapping);let lt={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:ft,fragmentShader:ut,defines:_.defines,customVertexShaderID:st,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:dt,batchingColor:dt&&N._colorsTexture!==null,instancing:yt,instancingColor:yt&&N.instanceColor!==null,instancingMorph:yt&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:pr,alphaToCoverage:!!_.alphaToCoverage,map:it,matcap:Qt,envMap:H,envMapMode:H&&$.mapping,envMapCubeUVHeight:F,aoMap:Fe,lightMap:wt,bumpMap:Ht,normalMap:kt,displacementMap:h&&_e,emissiveMap:Lt,normalMapObjectSpace:kt&&_.normalMapType===ep,normalMapTangentSpace:kt&&_.normalMapType===sh,metalnessMap:Jt,roughnessMap:D,anisotropy:J,anisotropyMap:rt,clearcoat:P,clearcoatMap:Et,clearcoatNormalMap:vt,clearcoatRoughnessMap:At,dispersion:C,iridescence:G,iridescenceMap:Ut,iridescenceThicknessMap:xt,sheen:tt,sheenColorMap:Pt,sheenRoughnessMap:te,specularMap:Vt,specularColorMap:zt,specularIntensityMap:Me,transmission:ot,transmissionMap:j,thicknessMap:Tt,gradientMap:It,opaque:_.transparent===!1&&_.blending===ur&&_.alphaToCoverage===!1,alphaMap:Gt,alphaTest:bt,alphaHash:gt,combine:_.combine,mapUv:it&&v(_.map.channel),aoMapUv:Fe&&v(_.aoMap.channel),lightMapUv:wt&&v(_.lightMap.channel),bumpMapUv:Ht&&v(_.bumpMap.channel),normalMapUv:kt&&v(_.normalMap.channel),displacementMapUv:_e&&v(_.displacementMap.channel),emissiveMapUv:Lt&&v(_.emissiveMap.channel),metalnessMapUv:Jt&&v(_.metalnessMap.channel),roughnessMapUv:D&&v(_.roughnessMap.channel),anisotropyMapUv:rt&&v(_.anisotropyMap.channel),clearcoatMapUv:Et&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:vt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&v(_.sheenRoughnessMap.channel),specularMapUv:Vt&&v(_.specularMap.channel),specularColorMapUv:zt&&v(_.specularColorMap.channel),specularIntensityMapUv:Me&&v(_.specularIntensityMap.channel),transmissionMapUv:j&&v(_.transmissionMap.channel),thicknessMapUv:Tt&&v(_.thicknessMap.channel),alphaMapUv:Gt&&v(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(kt||J),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(it||Gt),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:at,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:it&&_.map.isVideoTexture===!0&&ze.getTransfer(_.map.colorSpace)===We,decodeVideoTextureEmissive:Lt&&_.emissiveMap.isVideoTexture===!0&&ze.getTransfer(_.emissiveMap.colorSpace)===We,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===sn,flipSided:_.side===En,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:z&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(z&&_.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function p(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)T.push(R),T.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(A(T,_),E(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function A(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function E(_,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let T=m[_.type],R;if(T){let k=os[T];R=bs.clone(k.uniforms)}else R=_.uniforms;return R}function b(_,T){let R;for(let k=0,N=f.length;k<N;k++){let X=f[k];if(X.cacheKey===T){R=X,++R.usedTimes;break}}return R===void 0&&(R=new zx(i,T,_,r),f.push(R)),R}function M(_){if(--_.usedTimes===0){let T=f.indexOf(_);f[T]=f[f.length-1],f.pop(),_.destroy()}}function x(_){c.remove(_)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:x,programs:f,dispose:w}}function Ox(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Bx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Np(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,h,d,m,v,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:h,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function a(u,h,d,m,v,g){let p=o(u,h,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,h,d,m,v,g){let p=o(u,h,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,h){e.length>1&&e.sort(u||Bx),n.length>1&&n.sort(h||Np),s.length>1&&s.sort(h||Np)}function f(){for(let u=t,h=i.length;u<h;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function Vx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Fp,i.set(n,[o])):s>=r.length?(o=new Fp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Yt};break;case"SpotLight":e={position:new W,direction:new W,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Wx=0;function qx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xx(i){let t=new Hx,e=Gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new ae,o=new ae;function a(l){let f=0,u=0,h=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,A=0,E=0,y=0,b=0,M=0,x=0;l.sort(qx);for(let _=0,T=l.length;_<T;_++){let R=l[_],k=R.color,N=R.intensity,X=R.distance,O=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=k.r*N,u+=k.g*N,h+=k.b*N;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],N);x++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,F=e.get(R);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=R.shadow.matrix,A++}n.directional[d]=V,d++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(k).multiplyScalar(N),V.distance=X,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[v]=V;let $=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,$.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[v]=$.matrix,R.castShadow){let F=e.get(R);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=O,y++}v++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(k).multiplyScalar(N),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=V,g++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let $=R.shadow,F=e.get(R);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,F.shadowCameraNear=$.camera.near,F.shadowCameraFar=$.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=R.shadow.matrix,E++}n.point[m]=V,m++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(N),V.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let w=n.hash;(w.directionalLength!==d||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==g||w.hemiLength!==p||w.numDirectionalShadows!==A||w.numPointShadows!==E||w.numSpotShadows!==y||w.numSpotMaps!==b||w.numLightProbes!==x)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=x,w.directionalLength=d,w.pointLength=m,w.spotLength=v,w.rectAreaLength=g,w.hemiLength=p,w.numDirectionalShadows=A,w.numPointShadows=E,w.numSpotShadows=y,w.numSpotMaps=b,w.numLightProbes=x,n.version=Wx++)}function c(l,f){let u=0,h=0,d=0,m=0,v=0,g=f.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let E=l[p];if(E.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(E.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(E.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(E.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(g),h++}else if(E.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Op(i){let t=new Xx(i),e=[],n=[];function s(f){l.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Yx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Op(i),t.set(s,[a])):r>=o.length?(a=new Op(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var $x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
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
}`;function Kx(i,t,e){let n=new Bs,s=new Dt,r=new Dt,o=new Ie,a=new Xl({depthPacking:tp}),c=new Yl,l={},f=e.maxTextureSize,u={[Vi]:En,[En]:Vi,[sn]:sn},h=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:$x,fragmentShader:Zx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new nn;m.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ee(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ca;let p=this.type;this.render=function(M,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let _=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending(qi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=p!==rs&&this.type===rs,X=p===rs&&this.type!==rs;for(let O=0,V=M.length;O<V;O++){let $=M[O],F=$.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let K=F.getFrameExtents();if(s.multiply(K),r.copy(F.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/K.y),s.y=r.y*K.y,F.mapSize.y=r.y)),F.map===null||N===!0||X===!0){let Y=this.type!==rs?{minFilter:ni,magFilter:ni}:{};F.map!==null&&F.map.dispose(),F.map=new In(s.x,s.y,Y),F.map.texture.name=$.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let B=F.getViewportCount();for(let Y=0;Y<B;Y++){let at=F.getViewport(Y);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),k.viewport(o),F.updateMatrices($,Y),n=F.getFrustum(),y(x,w,F.camera,$,this.type)}F.isPointLightShadow!==!0&&this.type===rs&&A(F,w),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,T,R)};function A(M,x){let w=t.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new In(s.x,s.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,w,h,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,w,d,v,null)}function E(M,x,w,_){let T=null,R=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)T=R;else if(T=w.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=T.uuid,N=x.uuid,X=l[k];X===void 0&&(X={},l[k]=X);let O=X[N];O===void 0&&(O=T.clone(),X[N]=O,x.addEventListener("dispose",b)),T=O}if(T.visible=x.visible,T.wireframe=x.wireframe,_===rs?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let k=i.properties.get(T);k.light=w}return T}function y(M,x,w,_,T){if(M.visible===!1)return;if(M.layers.test(x.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===rs)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let N=t.update(M),X=M.material;if(Array.isArray(X)){let O=N.groups;for(let V=0,$=O.length;V<$;V++){let F=O[V],K=X[F.materialIndex];if(K&&K.visible){let B=E(M,K,_,T);M.onBeforeShadow(i,M,x,w,N,B,F),i.renderBufferDirect(w,null,N,B,M,F),M.onAfterShadow(i,M,x,w,N,B,F)}}}else if(X.visible){let O=E(M,X,_,T);M.onBeforeShadow(i,M,x,w,N,O,null),i.renderBufferDirect(w,null,N,O,M,null),M.onAfterShadow(i,M,x,w,N,O,null)}}let k=M.children;for(let N=0,X=k.length;N<X;N++)y(k[N],x,w,_,T)}function b(M){M.target.removeEventListener("dispose",b);for(let w in l){let _=l[w],T=M.target.uuid;T in _&&(_[T].dispose(),delete _[T])}}}var Jx={[oc]:ac,[lc]:fc,[cc]:uc,[dr]:hc,[ac]:oc,[fc]:lc,[uc]:cc,[hc]:dr};function jx(i,t){function e(){let j=!1,Tt=new Ie,It=null,Gt=new Ie(0,0,0,0);return{setMask:function(bt){It!==bt&&!j&&(i.colorMask(bt,bt,bt,bt),It=bt)},setLocked:function(bt){j=bt},setClear:function(bt,gt,z,et,lt){lt===!0&&(bt*=et,gt*=et,z*=et),Tt.set(bt,gt,z,et),Gt.equals(Tt)===!1&&(i.clearColor(bt,gt,z,et),Gt.copy(Tt))},reset:function(){j=!1,It=null,Gt.set(-1,0,0,0)}}}function n(){let j=!1,Tt=!1,It=null,Gt=null,bt=null;return{setReversed:function(gt){if(Tt!==gt){let z=t.get("EXT_clip_control");gt?z.clipControlEXT(z.LOWER_LEFT_EXT,z.ZERO_TO_ONE_EXT):z.clipControlEXT(z.LOWER_LEFT_EXT,z.NEGATIVE_ONE_TO_ONE_EXT),Tt=gt;let et=bt;bt=null,this.setClear(et)}},getReversed:function(){return Tt},setTest:function(gt){gt?q(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(gt){It!==gt&&!j&&(i.depthMask(gt),It=gt)},setFunc:function(gt){if(Tt&&(gt=Jx[gt]),Gt!==gt){switch(gt){case oc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case fc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=gt}},setLocked:function(gt){j=gt},setClear:function(gt){bt!==gt&&(Tt&&(gt=1-gt),i.clearDepth(gt),bt=gt)},reset:function(){j=!1,It=null,Gt=null,bt=null,Tt=!1}}}function s(){let j=!1,Tt=null,It=null,Gt=null,bt=null,gt=null,z=null,et=null,lt=null;return{setTest:function(U){j||(U?q(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(U){Tt!==U&&!j&&(i.stencilMask(U),Tt=U)},setFunc:function(U,_t,Mt){(It!==U||Gt!==_t||bt!==Mt)&&(i.stencilFunc(U,_t,Mt),It=U,Gt=_t,bt=Mt)},setOp:function(U,_t,Mt){(gt!==U||z!==_t||et!==Mt)&&(i.stencilOp(U,_t,Mt),gt=U,z=_t,et=Mt)},setLocked:function(U){j=U},setClear:function(U){lt!==U&&(i.clearStencil(U),lt=U)},reset:function(){j=!1,Tt=null,It=null,Gt=null,bt=null,gt=null,z=null,et=null,lt=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,f={},u={},h=new WeakMap,d=[],m=null,v=!1,g=null,p=null,A=null,E=null,y=null,b=null,M=null,x=new Yt(0,0,0),w=0,_=!1,T=null,R=null,k=null,N=null,X=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,$=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(F)[1]),V=$>=1):F.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),V=$>=2);let K=null,B={},Y=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),ft=new Ie().fromArray(Y),ut=new Ie().fromArray(at);function st(j,Tt,It,Gt){let bt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(j,gt),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let z=0;z<It;z++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,Gt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(Tt+z,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return gt}let Z={};Z[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(dr),Ht(!1),kt(Ef),q(i.CULL_FACE),Fe(qi);function q(j){f[j]!==!0&&(i.enable(j),f[j]=!0)}function mt(j){f[j]!==!1&&(i.disable(j),f[j]=!1)}function yt(j,Tt){return u[j]!==Tt?(i.bindFramebuffer(j,Tt),u[j]=Tt,j===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Tt),j===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function dt(j,Tt){let It=d,Gt=!1;if(j){It=h.get(Tt),It===void 0&&(It=[],h.set(Tt,It));let bt=j.textures;if(It.length!==bt.length||It[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,z=bt.length;gt<z;gt++)It[gt]=i.COLOR_ATTACHMENT0+gt;It.length=bt.length,Gt=!0}}else It[0]!==i.BACK&&(It[0]=i.BACK,Gt=!0);Gt&&i.drawBuffers(It)}function it(j){return m!==j?(i.useProgram(j),m=j,!0):!1}let Qt={[Fs]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[Ld]:i.FUNC_REVERSE_SUBTRACT};Qt[Dd]=i.MIN,Qt[Ud]=i.MAX;let H={[zd]:i.ZERO,[Nd]:i.ONE,[Fd]:i.SRC_COLOR,[Pl]:i.SRC_ALPHA,[Wd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[Bd]:i.DST_ALPHA,[Od]:i.ONE_MINUS_SRC_COLOR,[Il]:i.ONE_MINUS_SRC_ALPHA,[Gd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[Xd]:i.ONE_MINUS_CONSTANT_COLOR,[Yd]:i.CONSTANT_ALPHA,[$d]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(j,Tt,It,Gt,bt,gt,z,et,lt,U){if(j===qi){v===!0&&(mt(i.BLEND),v=!1);return}if(v===!1&&(q(i.BLEND),v=!0),j!==Id){if(j!==g||U!==_){if((p!==Fs||y!==Fs)&&(i.blendEquation(i.FUNC_ADD),p=Fs,y=Fs),U)switch(j){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFunc(i.ONE,i.ONE);break;case Af:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Af:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}A=null,E=null,b=null,M=null,x.set(0,0,0),w=0,g=j,_=U}return}bt=bt||Tt,gt=gt||It,z=z||Gt,(Tt!==p||bt!==y)&&(i.blendEquationSeparate(Qt[Tt],Qt[bt]),p=Tt,y=bt),(It!==A||Gt!==E||gt!==b||z!==M)&&(i.blendFuncSeparate(H[It],H[Gt],H[gt],H[z]),A=It,E=Gt,b=gt,M=z),(et.equals(x)===!1||lt!==w)&&(i.blendColor(et.r,et.g,et.b,lt),x.copy(et),w=lt),g=j,_=!1}function wt(j,Tt){j.side===sn?mt(i.CULL_FACE):q(i.CULL_FACE);let It=j.side===En;Tt&&(It=!It),Ht(It),j.blending===ur&&j.transparent===!1?Fe(qi):Fe(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let Gt=j.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Lt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(j){T!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),T=j)}function kt(j){j!==Rd?(q(i.CULL_FACE),j!==R&&(j===Ef?i.cullFace(i.BACK):j===Pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),R=j}function _e(j){j!==k&&(V&&i.lineWidth(j),k=j)}function Lt(j,Tt,It){j?(q(i.POLYGON_OFFSET_FILL),(N!==Tt||X!==It)&&(i.polygonOffset(Tt,It),N=Tt,X=It)):mt(i.POLYGON_OFFSET_FILL)}function Jt(j){j?q(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function D(j){j===void 0&&(j=i.TEXTURE0+O-1),K!==j&&(i.activeTexture(j),K=j)}function J(j,Tt,It){It===void 0&&(K===null?It=i.TEXTURE0+O-1:It=K);let Gt=B[It];Gt===void 0&&(Gt={type:void 0,texture:void 0},B[It]=Gt),(Gt.type!==j||Gt.texture!==Tt)&&(K!==It&&(i.activeTexture(It),K=It),i.bindTexture(j,Tt||Z[j]),Gt.type=j,Gt.texture=Tt)}function P(){let j=B[K];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function tt(){try{i.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ot(){try{i.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function rt(){try{i.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function vt(){try{i.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function At(){try{i.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ut(){try{i.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function xt(){try{i.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Pt(j){ft.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),ft.copy(j))}function te(j){ut.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),ut.copy(j))}function Vt(j,Tt){let It=l.get(Tt);It===void 0&&(It=new WeakMap,l.set(Tt,It));let Gt=It.get(j);Gt===void 0&&(Gt=i.getUniformBlockIndex(Tt,j.name),It.set(j,Gt))}function zt(j,Tt){let Gt=l.get(Tt).get(j);c.get(Tt)!==Gt&&(i.uniformBlockBinding(Tt,Gt,j.__bindingPointIndex),c.set(Tt,Gt))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},K=null,B={},u={},h=new WeakMap,d=[],m=null,v=!1,g=null,p=null,A=null,E=null,y=null,b=null,M=null,x=new Yt(0,0,0),w=0,_=!1,T=null,R=null,k=null,N=null,X=null,ft.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:mt,bindFramebuffer:yt,drawBuffers:dt,useProgram:it,setBlending:Fe,setMaterial:wt,setFlipSided:Ht,setCullFace:kt,setLineWidth:_e,setPolygonOffset:Lt,setScissorTest:Jt,activeTexture:D,bindTexture:J,unbindTexture:P,compressedTexImage2D:C,compressedTexImage3D:G,texImage2D:Ut,texImage3D:xt,updateUBOMapping:Vt,uniformBlockBinding:zt,texStorage2D:vt,texStorage3D:At,texSubImage2D:tt,texSubImage3D:ot,compressedTexSubImage2D:rt,compressedTexSubImage3D:Et,scissor:Pt,viewport:te,reset:Me}}function Qx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,f=new WeakMap,u,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,C){return d?new OffscreenCanvas(P,C):ra("canvas")}function v(P,C,G){let tt=1,ot=J(P);if((ot.width>G||ot.height>G)&&(tt=G/Math.max(ot.width,ot.height)),tt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let rt=Math.floor(tt*ot.width),Et=Math.floor(tt*ot.height);u===void 0&&(u=m(rt,Et));let vt=C?m(rt,Et):u;return vt.width=rt,vt.height=Et,vt.getContext("2d").drawImage(P,0,0,rt,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+rt+"x"+Et+")."),vt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,C,G,tt,ot=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let rt=C;if(C===i.RED&&(G===i.FLOAT&&(rt=i.R32F),G===i.HALF_FLOAT&&(rt=i.R16F),G===i.UNSIGNED_BYTE&&(rt=i.R8)),C===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(rt=i.R8UI),G===i.UNSIGNED_SHORT&&(rt=i.R16UI),G===i.UNSIGNED_INT&&(rt=i.R32UI),G===i.BYTE&&(rt=i.R8I),G===i.SHORT&&(rt=i.R16I),G===i.INT&&(rt=i.R32I)),C===i.RG&&(G===i.FLOAT&&(rt=i.RG32F),G===i.HALF_FLOAT&&(rt=i.RG16F),G===i.UNSIGNED_BYTE&&(rt=i.RG8)),C===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(rt=i.RG8UI),G===i.UNSIGNED_SHORT&&(rt=i.RG16UI),G===i.UNSIGNED_INT&&(rt=i.RG32UI),G===i.BYTE&&(rt=i.RG8I),G===i.SHORT&&(rt=i.RG16I),G===i.INT&&(rt=i.RG32I)),C===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),G===i.UNSIGNED_INT&&(rt=i.RGB32UI),G===i.BYTE&&(rt=i.RGB8I),G===i.SHORT&&(rt=i.RGB16I),G===i.INT&&(rt=i.RGB32I)),C===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),G===i.UNSIGNED_INT&&(rt=i.RGBA32UI),G===i.BYTE&&(rt=i.RGBA8I),G===i.SHORT&&(rt=i.RGBA16I),G===i.INT&&(rt=i.RGBA32I)),C===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),C===i.RGBA){let Et=ot?ia:ze.getTransfer(tt);G===i.FLOAT&&(rt=i.RGBA32F),G===i.HALF_FLOAT&&(rt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(rt=Et===We?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(P,C){let G;return P?C===null||C===Ws||C===Mo?G=i.DEPTH24_STENCIL8:C===ki?G=i.DEPTH32F_STENCIL8:C===_o&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ws||C===Mo?G=i.DEPTH_COMPONENT24:C===ki?G=i.DEPTH_COMPONENT32F:C===_o&&(G=i.DEPTH_COMPONENT16),G}function b(P,C){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==ni&&P.minFilter!==Hi?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function M(P){let C=P.target;C.removeEventListener("dispose",M),w(C),C.isVideoTexture&&f.delete(C)}function x(P){let C=P.target;C.removeEventListener("dispose",x),T(C)}function w(P){let C=n.get(P);if(C.__webglInit===void 0)return;let G=P.source,tt=h.get(G);if(tt){let ot=tt[C.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&_(P),Object.keys(tt).length===0&&h.delete(G)}n.remove(P)}function _(P){let C=n.get(P);i.deleteTexture(C.__webglTexture);let G=P.source,tt=h.get(G);delete tt[C.__cacheKey],o.memory.textures--}function T(P){let C=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let ot=0;ot<C.__webglFramebuffer[tt].length;ot++)i.deleteFramebuffer(C.__webglFramebuffer[tt][ot]);else i.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)i.deleteFramebuffer(C.__webglFramebuffer[tt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let G=P.textures;for(let tt=0,ot=G.length;tt<ot;tt++){let rt=n.get(G[tt]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(G[tt])}n.remove(P)}let R=0;function k(){R=0}function N(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function X(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function O(P,C){let G=n.get(P);if(P.isVideoTexture&&Jt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,P,C);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+C)}function V(P,C){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Z(G,P,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+C)}function $(P,C){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Z(G,P,C);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+C)}function F(P,C){let G=n.get(P);if(P.version>0&&G.__version!==P.version){q(G,P,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+C)}let K={[ao]:i.REPEAT,[Ns]:i.CLAMP_TO_EDGE,[kl]:i.MIRRORED_REPEAT},B={[ni]:i.NEAREST,[jd]:i.NEAREST_MIPMAP_NEAREST,[Pa]:i.NEAREST_MIPMAP_LINEAR,[Hi]:i.LINEAR,[bc]:i.LINEAR_MIPMAP_NEAREST,[Gs]:i.LINEAR_MIPMAP_LINEAR},Y={[np]:i.NEVER,[lp]:i.ALWAYS,[ip]:i.LESS,[Nf]:i.LEQUAL,[sp]:i.EQUAL,[ap]:i.GEQUAL,[rp]:i.GREATER,[op]:i.NOTEQUAL};function at(P,C){if(C.type===ki&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Hi||C.magFilter===bc||C.magFilter===Pa||C.magFilter===Gs||C.minFilter===Hi||C.minFilter===bc||C.minFilter===Pa||C.minFilter===Gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[C.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[C.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[C.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,B[C.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,B[C.minFilter]),C.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Y[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ni||C.minFilter!==Pa&&C.minFilter!==Gs||C.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ft(P,C){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",M));let tt=C.source,ot=h.get(tt);ot===void 0&&(ot={},h.set(tt,ot));let rt=X(C);if(rt!==P.__cacheKey){ot[rt]===void 0&&(ot[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ot[rt].usedTimes++;let Et=ot[P.__cacheKey];Et!==void 0&&(ot[P.__cacheKey].usedTimes--,Et.usedTimes===0&&_(C)),P.__cacheKey=rt,P.__webglTexture=ot[rt].texture}return G}function ut(P,C,G){return Math.floor(Math.floor(P/G)/C)}function st(P,C,G,tt){let rt=P.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,G,tt,C.data);else{rt.sort((xt,Pt)=>xt.start-Pt.start);let Et=0;for(let xt=1;xt<rt.length;xt++){let Pt=rt[Et],te=rt[xt],Vt=Pt.start+Pt.count,zt=ut(te.start,C.width,4),Me=ut(Pt.start,C.width,4);te.start<=Vt+1&&zt===Me&&ut(te.start+te.count-1,C.width,4)===zt?Pt.count=Math.max(Pt.count,te.start+te.count-Pt.start):(++Et,rt[Et]=te)}rt.length=Et+1;let vt=i.getParameter(i.UNPACK_ROW_LENGTH),At=i.getParameter(i.UNPACK_SKIP_PIXELS),Ut=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let xt=0,Pt=rt.length;xt<Pt;xt++){let te=rt[xt],Vt=Math.floor(te.start/4),zt=Math.ceil(te.count/4),Me=Vt%C.width,j=Math.floor(Vt/C.width),Tt=zt,It=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,j),e.texSubImage2D(i.TEXTURE_2D,0,Me,j,Tt,It,G,tt,C.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,vt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,At),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ut)}}function Z(P,C,G){let tt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(tt=i.TEXTURE_3D);let ot=ft(P,C),rt=C.source;e.bindTexture(tt,P.__webglTexture,i.TEXTURE0+G);let Et=n.get(rt);if(rt.version!==Et.__version||ot===!0){e.activeTexture(i.TEXTURE0+G);let vt=ze.getPrimaries(ze.workingColorSpace),At=C.colorSpace===Yi?null:ze.getPrimaries(C.colorSpace),Ut=C.colorSpace===Yi||vt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let xt=v(C.image,!1,s.maxTextureSize);xt=D(C,xt);let Pt=r.convert(C.format,C.colorSpace),te=r.convert(C.type),Vt=E(C.internalFormat,Pt,te,C.colorSpace,C.isVideoTexture);at(tt,C);let zt,Me=C.mipmaps,j=C.isVideoTexture!==!0,Tt=Et.__version===void 0||ot===!0,It=rt.dataReady,Gt=b(C,xt);if(C.isDepthTexture)Vt=y(C.format===bo,C.type),Tt&&(j?e.texStorage2D(i.TEXTURE_2D,1,Vt,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,xt.width,xt.height,0,Pt,te,null));else if(C.isDataTexture)if(Me.length>0){j&&Tt&&e.texStorage2D(i.TEXTURE_2D,Gt,Vt,Me[0].width,Me[0].height);for(let bt=0,gt=Me.length;bt<gt;bt++)zt=Me[bt],j?It&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,zt.width,zt.height,Pt,te,zt.data):e.texImage2D(i.TEXTURE_2D,bt,Vt,zt.width,zt.height,0,Pt,te,zt.data);C.generateMipmaps=!1}else j?(Tt&&e.texStorage2D(i.TEXTURE_2D,Gt,Vt,xt.width,xt.height),It&&st(C,xt,Pt,te)):e.texImage2D(i.TEXTURE_2D,0,Vt,xt.width,xt.height,0,Pt,te,xt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){j&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Vt,Me[0].width,Me[0].height,xt.depth);for(let bt=0,gt=Me.length;bt<gt;bt++)if(zt=Me[bt],C.format!==mi)if(Pt!==null)if(j){if(It)if(C.layerUpdates.size>0){let z=Wf(zt.width,zt.height,C.format,C.type);for(let et of C.layerUpdates){let lt=zt.data.subarray(et*z/zt.data.BYTES_PER_ELEMENT,(et+1)*z/zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,et,zt.width,zt.height,1,Pt,lt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,zt.width,zt.height,xt.depth,Pt,zt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,Vt,zt.width,zt.height,xt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,zt.width,zt.height,xt.depth,Pt,te,zt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,Vt,zt.width,zt.height,xt.depth,0,Pt,te,zt.data)}else{j&&Tt&&e.texStorage2D(i.TEXTURE_2D,Gt,Vt,Me[0].width,Me[0].height);for(let bt=0,gt=Me.length;bt<gt;bt++)zt=Me[bt],C.format!==mi?Pt!==null?j?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,zt.width,zt.height,Pt,zt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,Vt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?It&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,zt.width,zt.height,Pt,te,zt.data):e.texImage2D(i.TEXTURE_2D,bt,Vt,zt.width,zt.height,0,Pt,te,zt.data)}else if(C.isDataArrayTexture)if(j){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Vt,xt.width,xt.height,xt.depth),It)if(C.layerUpdates.size>0){let bt=Wf(xt.width,xt.height,C.format,C.type);for(let gt of C.layerUpdates){let z=xt.data.subarray(gt*bt/xt.data.BYTES_PER_ELEMENT,(gt+1)*bt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,xt.width,xt.height,1,Pt,te,z)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Pt,te,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,xt.width,xt.height,xt.depth,0,Pt,te,xt.data);else if(C.isData3DTexture)j?(Tt&&e.texStorage3D(i.TEXTURE_3D,Gt,Vt,xt.width,xt.height,xt.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Pt,te,xt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,xt.width,xt.height,xt.depth,0,Pt,te,xt.data);else if(C.isFramebufferTexture){if(Tt)if(j)e.texStorage2D(i.TEXTURE_2D,Gt,Vt,xt.width,xt.height);else{let bt=xt.width,gt=xt.height;for(let z=0;z<Gt;z++)e.texImage2D(i.TEXTURE_2D,z,Vt,bt,gt,0,Pt,te,null),bt>>=1,gt>>=1}}else if(Me.length>0){if(j&&Tt){let bt=J(Me[0]);e.texStorage2D(i.TEXTURE_2D,Gt,Vt,bt.width,bt.height)}for(let bt=0,gt=Me.length;bt<gt;bt++)zt=Me[bt],j?It&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Pt,te,zt):e.texImage2D(i.TEXTURE_2D,bt,Vt,Pt,te,zt);C.generateMipmaps=!1}else if(j){if(Tt){let bt=J(xt);e.texStorage2D(i.TEXTURE_2D,Gt,Vt,bt.width,bt.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,te,xt)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Pt,te,xt);g(C)&&p(tt),Et.__version=rt.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function q(P,C,G){if(C.image.length!==6)return;let tt=ft(P,C),ot=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let rt=n.get(ot);if(ot.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let Et=ze.getPrimaries(ze.workingColorSpace),vt=C.colorSpace===Yi?null:ze.getPrimaries(C.colorSpace),At=C.colorSpace===Yi||Et===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Ut=C.isCompressedTexture||C.image[0].isCompressedTexture,xt=C.image[0]&&C.image[0].isDataTexture,Pt=[];for(let gt=0;gt<6;gt++)!Ut&&!xt?Pt[gt]=v(C.image[gt],!0,s.maxCubemapSize):Pt[gt]=xt?C.image[gt].image:C.image[gt],Pt[gt]=D(C,Pt[gt]);let te=Pt[0],Vt=r.convert(C.format,C.colorSpace),zt=r.convert(C.type),Me=E(C.internalFormat,Vt,zt,C.colorSpace),j=C.isVideoTexture!==!0,Tt=rt.__version===void 0||tt===!0,It=ot.dataReady,Gt=b(C,te);at(i.TEXTURE_CUBE_MAP,C);let bt;if(Ut){j&&Tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,Me,te.width,te.height);for(let gt=0;gt<6;gt++){bt=Pt[gt].mipmaps;for(let z=0;z<bt.length;z++){let et=bt[z];C.format!==mi?Vt!==null?j?It&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,z,0,0,et.width,et.height,Vt,et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,z,Me,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,z,0,0,et.width,et.height,Vt,zt,et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,z,Me,et.width,et.height,0,Vt,zt,et.data)}}}else{if(bt=C.mipmaps,j&&Tt){bt.length>0&&Gt++;let gt=J(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,Me,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(xt){j?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Pt[gt].width,Pt[gt].height,Vt,zt,Pt[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Me,Pt[gt].width,Pt[gt].height,0,Vt,zt,Pt[gt].data);for(let z=0;z<bt.length;z++){let lt=bt[z].image[gt].image;j?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,z+1,0,0,lt.width,lt.height,Vt,zt,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,z+1,Me,lt.width,lt.height,0,Vt,zt,lt.data)}}else{j?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Vt,zt,Pt[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Me,Vt,zt,Pt[gt]);for(let z=0;z<bt.length;z++){let et=bt[z];j?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,z+1,0,0,Vt,zt,et.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,z+1,Me,Vt,zt,et.image[gt])}}}g(C)&&p(i.TEXTURE_CUBE_MAP),rt.__version=ot.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function mt(P,C,G,tt,ot,rt){let Et=r.convert(G.format,G.colorSpace),vt=r.convert(G.type),At=E(G.internalFormat,Et,vt,G.colorSpace),Ut=n.get(C),xt=n.get(G);if(xt.__renderTarget=C,!Ut.__hasExternalTextures){let Pt=Math.max(1,C.width>>rt),te=Math.max(1,C.height>>rt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,rt,At,Pt,te,C.depth,0,Et,vt,null):e.texImage2D(ot,rt,At,Pt,te,0,Et,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Lt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,ot,xt.__webglTexture,0,_e(C)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,ot,xt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(P,C,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),C.depthBuffer){let tt=C.depthTexture,ot=tt&&tt.isDepthTexture?tt.type:null,rt=y(C.stencilBuffer,ot),Et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=_e(C);Lt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,rt,C.width,C.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,rt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,rt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,P)}else{let tt=C.textures;for(let ot=0;ot<tt.length;ot++){let rt=tt[ot],Et=r.convert(rt.format,rt.colorSpace),vt=r.convert(rt.type),At=E(rt.internalFormat,Et,vt,rt.colorSpace),Ut=_e(C);G&&Lt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,At,C.width,C.height):Lt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,At,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,At,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(C.depthTexture);tt.__renderTarget=C,(!tt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),O(C.depthTexture,0);let ot=tt.__webglTexture,rt=_e(C);if(C.depthTexture.format===lo)Lt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(C.depthTexture.format===bo)Lt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function it(P){let C=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let tt=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),tt){let ot=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,tt.removeEventListener("dispose",ot)};tt.addEventListener("dispose",ot),C.__depthDisposeCallback=ot}C.__boundDepthTexture=tt}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let tt=P.texture.mipmaps;tt&&tt.length>0?dt(C.__webglFramebuffer[0],P):dt(C.__webglFramebuffer,P)}else if(G){C.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[tt]),C.__webglDepthbuffer[tt]===void 0)C.__webglDepthbuffer[tt]=i.createRenderbuffer(),yt(C.__webglDepthbuffer[tt],P,!1);else{let ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=C.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,rt)}}else{let tt=P.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),yt(C.__webglDepthbuffer,P,!1);else{let ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,rt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(P,C,G){let tt=n.get(P);C!==void 0&&mt(tt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&it(P)}function H(P){let C=P.texture,G=n.get(P),tt=n.get(C);P.addEventListener("dispose",x);let ot=P.textures,rt=P.isWebGLCubeRenderTarget===!0,Et=ot.length>1;if(Et||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=C.version,o.memory.textures++),rt){G.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer[vt]=[];for(let At=0;At<C.mipmaps.length;At++)G.__webglFramebuffer[vt][At]=i.createFramebuffer()}else G.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){G.__webglFramebuffer=[];for(let vt=0;vt<C.mipmaps.length;vt++)G.__webglFramebuffer[vt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Et)for(let vt=0,At=ot.length;vt<At;vt++){let Ut=n.get(ot[vt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Lt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let vt=0;vt<ot.length;vt++){let At=ot[vt];G.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[vt]);let Ut=r.convert(At.format,At.colorSpace),xt=r.convert(At.type),Pt=E(At.internalFormat,Ut,xt,At.colorSpace,P.isXRRenderTarget===!0),te=_e(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Pt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,G.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),at(i.TEXTURE_CUBE_MAP,C);for(let vt=0;vt<6;vt++)if(C.mipmaps&&C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)mt(G.__webglFramebuffer[vt][At],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,At);else mt(G.__webglFramebuffer[vt],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let vt=0,At=ot.length;vt<At;vt++){let Ut=ot[vt],xt=n.get(Ut),Pt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Pt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,xt.__webglTexture),at(Pt,Ut),mt(G.__webglFramebuffer,P,Ut,i.COLOR_ATTACHMENT0+vt,Pt,0),g(Ut)&&p(Pt)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(vt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,tt.__webglTexture),at(vt,C),C.mipmaps&&C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)mt(G.__webglFramebuffer[At],P,C,i.COLOR_ATTACHMENT0,vt,At);else mt(G.__webglFramebuffer,P,C,i.COLOR_ATTACHMENT0,vt,0);g(C)&&p(vt),e.unbindTexture()}P.depthBuffer&&it(P)}function Fe(P){let C=P.textures;for(let G=0,tt=C.length;G<tt;G++){let ot=C[G];if(g(ot)){let rt=A(P),Et=n.get(ot).__webglTexture;e.bindTexture(rt,Et),p(rt),e.unbindTexture()}}}let wt=[],Ht=[];function kt(P){if(P.samples>0){if(Lt(P)===!1){let C=P.textures,G=P.width,tt=P.height,ot=i.COLOR_BUFFER_BIT,rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(P),vt=C.length>1;if(vt)for(let Ut=0;Ut<C.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);let At=P.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ut=0;Ut<C.length;Ut++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Ut]);let xt=n.get(C[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,G,tt,0,0,G,tt,ot,i.NEAREST),c===!0&&(wt.length=0,Ht.length=0,wt.push(i.COLOR_ATTACHMENT0+Ut),P.depthBuffer&&P.resolveDepthBuffer===!1&&(wt.push(rt),Ht.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Ut=0;Ut<C.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Ut]);let xt=n.get(C[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let C=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function _e(P){return Math.min(s.maxSamples,P.samples)}function Lt(P){let C=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Jt(P){let C=o.render.frame;f.get(P)!==C&&(f.set(P,C),P.update())}function D(P,C){let G=P.colorSpace,tt=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==pr&&G!==Yi&&(ze.getTransfer(G)===We?(tt!==mi||ot!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),C}function J(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=k,this.setTexture2D=O,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=F,this.rebindTextures=Qt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Lt}function ty(i,t){function e(n,s=Yi){let r,o=ze.getTransfer(s);if(n===Xi)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pf)return i.BYTE;if(n===If)return i.SHORT;if(n===_o)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===Ws)return i.UNSIGNED_INT;if(n===ki)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===Df)return i.ALPHA;if(n===Uf)return i.RGB;if(n===mi)return i.RGBA;if(n===lo)return i.DEPTH_COMPONENT;if(n===bo)return i.DEPTH_STENCIL;if(n===Ec)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===zf)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===Ia||n===ka||n===La||n===Da)if(o===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Ic||n===kc||n===Lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Uc||n===zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Uc)return o===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===Fc||n===Oc||n===Bc||n===Vc||n===Hc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===$c||n===Zc||n===Kc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kc)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===jc||n===Qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jc)return o===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===th||n===eh||n===nh||n===ih)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===th)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:ey,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends vs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new iu,p={},A=e.getContextAttributes(),E=null,y=null,b=[],M=[],x=new Dt,w=null,_=new zn;_.viewport=new Ie;let T=new zn;T.viewport=new Ie;let R=[_,T],k=new sc,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let q=b[Z];return q===void 0&&(q=new uo,b[Z]=q),q.getTargetRaySpace()},this.getControllerGrip=function(Z){let q=b[Z];return q===void 0&&(q=new uo,b[Z]=q),q.getGripSpace()},this.getHand=function(Z){let q=b[Z];return q===void 0&&(q=new uo,b[Z]=q),q.getHandSpace()};function O(Z){let q=M.indexOf(Z.inputSource);if(q===-1)return;let mt=b[q];mt!==void 0&&(mt.update(Z.inputSource,Z.frame,l||o),mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<b.length;Z++){let q=M[Z];q!==null&&(M[Z]=null,b[Z].disconnect(q))}N=null,X=null,g.reset();for(let Z in p)delete p[Z];t.setRenderTarget(E),d=null,h=null,u=null,s=null,y=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",$),A.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,yt=null,dt=null;A.depth&&(dt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=A.stencil?bo:lo,yt=A.stencil?Mo:Ws);let it={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(it),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new In(h.textureWidth,h.textureHeight,{format:mi,type:Xi,depthTexture:new da(h.textureWidth,h.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let mt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new In(d.framebufferWidth,d.framebufferHeight,{format:mi,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Z){for(let q=0;q<Z.removed.length;q++){let mt=Z.removed[q],yt=M.indexOf(mt);yt>=0&&(M[yt]=null,b[yt].disconnect(mt))}for(let q=0;q<Z.added.length;q++){let mt=Z.added[q],yt=M.indexOf(mt);if(yt===-1){for(let it=0;it<b.length;it++)if(it>=M.length){M.push(mt),yt=it;break}else if(M[it]===null){M[it]=mt,yt=it;break}if(yt===-1)break}let dt=b[yt];dt&&dt.connect(mt)}}let F=new W,K=new W;function B(Z,q,mt){F.setFromMatrixPosition(q.matrixWorld),K.setFromMatrixPosition(mt.matrixWorld);let yt=F.distanceTo(K),dt=q.projectionMatrix.elements,it=mt.projectionMatrix.elements,Qt=dt[14]/(dt[10]-1),H=dt[14]/(dt[10]+1),Fe=(dt[9]+1)/dt[5],wt=(dt[9]-1)/dt[5],Ht=(dt[8]-1)/dt[0],kt=(it[8]+1)/it[0],_e=Qt*Ht,Lt=Qt*kt,Jt=yt/(-Ht+kt),D=Jt*-Ht;if(q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(D),Z.translateZ(Jt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),dt[10]===-1)Z.projectionMatrix.copy(q.projectionMatrix),Z.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let J=Qt+Jt,P=H+Jt,C=_e-D,G=Lt+(yt-D),tt=Fe*H/P*J,ot=wt*H/P*J;Z.projectionMatrix.makePerspective(C,G,tt,ot,J,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Y(Z,q){q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let q=Z.near,mt=Z.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),k.near=T.near=_.near=q,k.far=T.far=_.far=mt,(N!==k.near||X!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),N=k.near,X=k.far),k.layers.mask=Z.layers.mask|6,_.layers.mask=k.layers.mask&3,T.layers.mask=k.layers.mask&5;let yt=Z.parent,dt=k.cameras;Y(k,yt);for(let it=0;it<dt.length;it++)Y(dt[it],yt);dt.length===2?B(k,_,T):k.projectionMatrix.copy(_.projectionMatrix),at(Z,k,yt)};function at(Z,q,mt){mt===null?Z.matrix.copy(q.matrixWorld):(Z.matrix.copy(mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(q.projectionMatrix),Z.projectionMatrixInverse.copy(q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Dl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(Z){return p[Z]};let ft=null;function ut(Z,q){if(f=q.getViewerPose(l||o),m=q,f!==null){let mt=f.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let yt=!1;mt.length!==k.cameras.length&&(k.cameras.length=0,yt=!0);for(let H=0;H<mt.length;H++){let Fe=mt[H],wt=null;if(d!==null)wt=d.getViewport(Fe);else{let kt=u.getViewSubImage(h,Fe);wt=kt.viewport,H===0&&(t.setRenderTargetTextures(y,kt.colorTexture,kt.depthStencilTexture),t.setRenderTarget(y))}let Ht=R[H];Ht===void 0&&(Ht=new zn,Ht.layers.enable(H),Ht.viewport=new Ie,R[H]=Ht),Ht.matrix.fromArray(Fe.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(Fe.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(wt.x,wt.y,wt.width,wt.height),H===0&&(k.matrix.copy(Ht.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),yt===!0&&k.cameras.push(Ht)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let H=u.getDepthInformation(mt[0]);H&&H.isValid&&H.texture&&g.init(H,s.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let H=0;H<mt.length;H++){let Fe=mt[H].camera;if(Fe){let wt=p[Fe];wt||(wt=new pa,p[Fe]=wt);let Ht=u.getCameraImage(Fe);wt.sourceTexture=Ht}}}}for(let mt=0;mt<b.length;mt++){let yt=M[mt],dt=b[mt];yt!==null&&dt!==void 0&&dt.update(yt,q,l||o)}ft&&ft(Z,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}let st=new Bp;st.setAnimationLoop(ut),this.setAnimationLoop=function(Z){ft=Z},this.dispose=function(){}}},Rr=new kn,iy=new ae;function sy(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Bf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,E,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,A,E):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===En&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===En&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=t.get(p),E=A.envMap,y=A.envMapRotation;E&&(g.envMap.value=E,Rr.copy(y),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),g.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(Rr)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,A,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=E*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let A=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ry(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,E){let y=E.program;n.uniformBlockBinding(A,y)}function l(A,E){let y=s[A.id];y===void 0&&(m(A),y=f(A),s[A.id]=y,A.addEventListener("dispose",g));let b=E.program;n.updateUBOMapping(A,b);let M=t.render.frame;r[A.id]!==M&&(h(A),r[A.id]=M)}function f(A){let E=u();A.__bindingPointIndex=E;let y=i.createBuffer(),b=A.__size,M=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(A){let E=s[A.id],y=A.uniforms,b=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,x=y.length;M<x;M++){let w=Array.isArray(y[M])?y[M]:[y[M]];for(let _=0,T=w.length;_<T;_++){let R=w[_];if(d(R,M,_,b)===!0){let k=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],X=0;for(let O=0;O<N.length;O++){let V=N[O],$=v(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,k+X,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,X),X+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,E,y,b){let M=A.value,x=E+"_"+y;if(b[x]===void 0)return typeof M=="number"||typeof M=="boolean"?b[x]=M:b[x]=M.clone(),!0;{let w=b[x];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return b[x]=M,!0}else if(w.equals(M)===!1)return w.copy(M),!0}return!1}function m(A){let E=A.uniforms,y=0,b=16;for(let x=0,w=E.length;x<w;x++){let _=Array.isArray(E[x])?E[x]:[E[x]];for(let T=0,R=_.length;T<R;T++){let k=_[T],N=Array.isArray(k.value)?k.value:[k.value];for(let X=0,O=N.length;X<O;X++){let V=N[X],$=v(V),F=y%b,K=F%$.boundary,B=F+K;y+=K,B!==0&&b-B<$.storage&&(y+=b-B),k.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=$.storage}}}let M=y%b;return M>0&&(y+=b-M),A.__size=y,A.__cache={},this}function v(A){let E={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(E.boundary=4,E.storage=4):A.isVector2?(E.boundary=8,E.storage=8):A.isVector3||A.isColor?(E.boundary=16,E.storage=12):A.isVector4?(E.boundary=16,E.storage=16):A.isMatrix3?(E.boundary=48,E.storage=48):A.isMatrix4?(E.boundary=64,E.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),E}function g(A){let E=A.target;E.removeEventListener("dispose",g);let y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var za=class{constructor(t={}){let{canvas:e=cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,A=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=xn;let M=0,x=0,w=null,_=-1,T=null,R=new Ie,k=new Ie,N=null,X=new Yt(0),O=0,V=e.width,$=e.height,F=1,K=null,B=null,Y=new Ie(0,0,V,$),at=new Ie(0,0,V,$),ft=!1,ut=new Bs,st=!1,Z=!1,q=new ae,mt=new W,yt=new Ie,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function Qt(){return w===null?F:1}let H=n;function Fe(L,Q){return e.getContext(L,Q)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),H===null){let Q="webgl2";if(H=Fe(Q,L),H===null)throw Fe(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let wt,Ht,kt,_e,Lt,Jt,D,J,P,C,G,tt,ot,rt,Et,vt,At,Ut,xt,Pt,te,Vt,zt,Me;function j(){wt=new Sv(H),wt.init(),Vt=new ty(H,wt),Ht=new gv(H,wt,t,Vt),kt=new jx(H,wt),Ht.reversedDepthBuffer&&h&&kt.buffers.depth.setReversed(!0),_e=new Ev(H),Lt=new Ox,Jt=new Qx(H,wt,kt,Lt,Ht,Vt,_e),D=new xv(y),J=new bv(y),P=new k1(H),zt=new pv(H,P),C=new wv(H,P,_e,zt),G=new Cv(H,C,P,_e),xt=new Av(H,Ht,Jt),vt=new vv(Lt),tt=new Fx(y,D,J,wt,Ht,zt,vt),ot=new sy(y,Lt),rt=new Vx,Et=new Yx(wt),Ut=new dv(y,D,J,kt,G,d,c),At=new Kx(y,G,Ht),Me=new ry(H,_e,Ht,kt),Pt=new mv(H,wt,_e),te=new Tv(H,wt,_e),_e.programs=tt.programs,y.capabilities=Ht,y.extensions=wt,y.properties=Lt,y.renderLists=rt,y.shadowMap=At,y.state=kt,y.info=_e}j();let Tt=new su(y,H);this.xr=Tt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let L=wt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=wt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(L){L!==void 0&&(F=L,this.setSize(V,$,!1))},this.getSize=function(L){return L.set(V,$)},this.setSize=function(L,Q,ht=!0){if(Tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=L,$=Q,e.width=Math.floor(L*F),e.height=Math.floor(Q*F),ht===!0&&(e.style.width=L+"px",e.style.height=Q+"px"),this.setViewport(0,0,L,Q)},this.getDrawingBufferSize=function(L){return L.set(V*F,$*F).floor()},this.setDrawingBufferSize=function(L,Q,ht){V=L,$=Q,F=ht,e.width=Math.floor(L*ht),e.height=Math.floor(Q*ht),this.setViewport(0,0,L,Q)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(Y)},this.setViewport=function(L,Q,ht,ct){L.isVector4?Y.set(L.x,L.y,L.z,L.w):Y.set(L,Q,ht,ct),kt.viewport(R.copy(Y).multiplyScalar(F).round())},this.getScissor=function(L){return L.copy(at)},this.setScissor=function(L,Q,ht,ct){L.isVector4?at.set(L.x,L.y,L.z,L.w):at.set(L,Q,ht,ct),kt.scissor(k.copy(at).multiplyScalar(F).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(L){kt.setScissorTest(ft=L)},this.setOpaqueSort=function(L){K=L},this.setTransparentSort=function(L){B=L},this.getClearColor=function(L){return L.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(L=!0,Q=!0,ht=!0){let ct=0;if(L){let nt=!1;if(w!==null){let St=w.texture.format;nt=St===Rc||St===Cc||St===Ac}if(nt){let St=w.texture.type,Ft=St===Xi||St===Ws||St===_o||St===Mo||St===wc||St===Tc,Wt=Ut.getClearColor(),qt=Ut.getClearAlpha(),oe=Wt.r,fe=Wt.g,se=Wt.b;Ft?(m[0]=oe,m[1]=fe,m[2]=se,m[3]=qt,H.clearBufferuiv(H.COLOR,0,m)):(v[0]=oe,v[1]=fe,v[2]=se,v[3]=qt,H.clearBufferiv(H.COLOR,0,v))}else ct|=H.COLOR_BUFFER_BIT}Q&&(ct|=H.DEPTH_BUFFER_BIT),ht&&(ct|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Ut.dispose(),rt.dispose(),Et.dispose(),Lt.dispose(),D.dispose(),J.dispose(),G.dispose(),zt.dispose(),Me.dispose(),tt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Mt),Tt.removeEventListener("sessionend",Rt),Bt.stop()};function It(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let L=_e.autoReset,Q=At.enabled,ht=At.autoUpdate,ct=At.needsUpdate,nt=At.type;j(),_e.autoReset=L,At.enabled=Q,At.autoUpdate=ht,At.needsUpdate=ct,At.type=nt}function bt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function gt(L){let Q=L.target;Q.removeEventListener("dispose",gt),z(Q)}function z(L){et(L),Lt.remove(L)}function et(L){let Q=Lt.get(L).programs;Q!==void 0&&(Q.forEach(function(ht){tt.releaseProgram(ht)}),L.isShaderMaterial&&tt.releaseShaderCache(L))}this.renderBufferDirect=function(L,Q,ht,ct,nt,St){Q===null&&(Q=dt);let Ft=nt.isMesh&&nt.matrixWorld.determinant()<0,Wt=qn(L,Q,ht,ct,nt);kt.setMaterial(ct,Ft);let qt=ht.index,oe=1;if(ct.wireframe===!0){if(qt=C.getWireframeAttribute(ht),qt===void 0)return;oe=2}let fe=ht.drawRange,se=ht.attributes.position,Le=fe.start*oe,Je=(fe.start+fe.count)*oe;St!==null&&(Le=Math.max(Le,St.start*oe),Je=Math.min(Je,(St.start+St.count)*oe)),qt!==null?(Le=Math.max(Le,0),Je=Math.min(Je,qt.count)):se!=null&&(Le=Math.max(Le,0),Je=Math.min(Je,se.count));let pn=Je-Le;if(pn<0||pn===1/0)return;zt.setup(nt,ct,Wt,ht,qt);let tn,je=Pt;if(qt!==null&&(tn=P.get(qt),je=te,je.setIndex(tn)),nt.isMesh)ct.wireframe===!0?(kt.setLineWidth(ct.wireframeLinewidth*Qt()),je.setMode(H.LINES)):je.setMode(H.TRIANGLES);else if(nt.isLine){let re=ct.linewidth;re===void 0&&(re=1),kt.setLineWidth(re*Qt()),nt.isLineSegments?je.setMode(H.LINES):nt.isLineLoop?je.setMode(H.LINE_LOOP):je.setMode(H.LINE_STRIP)}else nt.isPoints?je.setMode(H.POINTS):nt.isSprite&&je.setMode(H.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),je.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(wt.get("WEBGL_multi_draw"))je.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let re=nt._multiDrawStarts,cn=nt._multiDrawCounts,Ge=nt._multiDrawCount,li=qt?P.get(qt).bytesPerElement:1,qr=Lt.get(ct).currentProgram.getUniforms();for(let ci=0;ci<Ge;ci++)qr.setValue(H,"_gl_DrawID",ci),je.render(re[ci]/li,cn[ci])}else if(nt.isInstancedMesh)je.renderInstances(Le,pn,nt.count);else if(ht.isInstancedBufferGeometry){let re=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,cn=Math.min(ht.instanceCount,re);je.renderInstances(Le,pn,cn)}else je.render(Le,pn)};function lt(L,Q,ht){L.transparent===!0&&L.side===sn&&L.forceSinglePass===!1?(L.side=En,L.needsUpdate=!0,me(L,Q,ht),L.side=Vi,L.needsUpdate=!0,me(L,Q,ht),L.side=sn):me(L,Q,ht)}this.compile=function(L,Q,ht=null){ht===null&&(ht=L),p=Et.get(ht),p.init(Q),E.push(p),ht.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Q.layers)&&(p.pushLight(nt),nt.castShadow&&p.pushShadow(nt))}),L!==ht&&L.traverseVisible(function(nt){nt.isLight&&nt.layers.test(Q.layers)&&(p.pushLight(nt),nt.castShadow&&p.pushShadow(nt))}),p.setupLights();let ct=new Set;return L.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let St=nt.material;if(St)if(Array.isArray(St))for(let Ft=0;Ft<St.length;Ft++){let Wt=St[Ft];lt(Wt,ht,nt),ct.add(Wt)}else lt(St,ht,nt),ct.add(St)}),p=E.pop(),ct},this.compileAsync=function(L,Q,ht=null){let ct=this.compile(L,Q,ht);return new Promise(nt=>{function St(){if(ct.forEach(function(Ft){Lt.get(Ft).currentProgram.isReady()&&ct.delete(Ft)}),ct.size===0){nt(L);return}setTimeout(St,10)}wt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let U=null;function _t(L){U&&U(L)}function Mt(){Bt.stop()}function Rt(){Bt.start()}let Bt=new Bp;Bt.setAnimationLoop(_t),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(L){U=L,Tt.setAnimationLoop(L),L===null?Bt.stop():Bt.start()},Tt.addEventListener("sessionstart",Mt),Tt.addEventListener("sessionend",Rt),this.render=function(L,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(Q),Q=Tt.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,Q,w),p=Et.get(L,E.length),p.init(Q),E.push(p),q.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),ut.setFromProjectionMatrix(q,Bi,Q.reversedDepth),Z=this.localClippingEnabled,st=vt.init(this.clippingPlanes,Z),g=rt.get(L,A.length),g.init(),A.push(g),Tt.enabled===!0&&Tt.isPresenting===!0){let St=y.xr.getDepthSensingMesh();St!==null&&Ce(St,Q,-1/0,y.sortObjects)}Ce(L,Q,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(K,B),it=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,it&&Ut.addToRenderList(g,L),this.info.render.frame++,st===!0&&vt.beginShadows();let ht=p.state.shadowsArray;At.render(ht,L,Q),st===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=g.opaque,nt=g.transmissive;if(p.setupLights(),Q.isArrayCamera){let St=Q.cameras;if(nt.length>0)for(let Ft=0,Wt=St.length;Ft<Wt;Ft++){let qt=St[Ft];ke(ct,nt,L,qt)}it&&Ut.render(L);for(let Ft=0,Wt=St.length;Ft<Wt;Ft++){let qt=St[Ft];Ze(g,L,qt,qt.viewport)}}else nt.length>0&&ke(ct,nt,L,Q),it&&Ut.render(L),Ze(g,L,Q);w!==null&&x===0&&(Jt.updateMultisampleRenderTarget(w),Jt.updateRenderTargetMipmap(w)),L.isScene===!0&&L.onAfterRender(y,L,Q),zt.resetDefaultState(),_=-1,T=null,E.pop(),E.length>0?(p=E[E.length-1],st===!0&&vt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function Ce(L,Q,ht,ct){if(L.visible===!1)return;if(L.layers.test(Q.layers)){if(L.isGroup)ht=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(Q);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ut.intersectsSprite(L)){ct&&yt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(q);let Ft=G.update(L),Wt=L.material;Wt.visible&&g.push(L,Ft,Wt,ht,yt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ut.intersectsObject(L))){let Ft=G.update(L),Wt=L.material;if(ct&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),yt.copy(L.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),yt.copy(Ft.boundingSphere.center)),yt.applyMatrix4(L.matrixWorld).applyMatrix4(q)),Array.isArray(Wt)){let qt=Ft.groups;for(let oe=0,fe=qt.length;oe<fe;oe++){let se=qt[oe],Le=Wt[se.materialIndex];Le&&Le.visible&&g.push(L,Ft,Le,ht,yt.z,se)}}else Wt.visible&&g.push(L,Ft,Wt,ht,yt.z,null)}}let St=L.children;for(let Ft=0,Wt=St.length;Ft<Wt;Ft++)Ce(St[Ft],Q,ht,ct)}function Ze(L,Q,ht,ct){let nt=L.opaque,St=L.transmissive,Ft=L.transparent;p.setupLightsView(ht),st===!0&&vt.setGlobalState(y.clippingPlanes,ht),ct&&kt.viewport(R.copy(ct)),nt.length>0&&dn(nt,Q,ht),St.length>0&&dn(St,Q,ht),Ft.length>0&&dn(Ft,Q,ht),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function ke(L,Q,ht,ct){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ct.id]===void 0&&(p.state.transmissionRenderTarget[ct.id]=new In(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float")?ii:Xi,minFilter:Gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));let St=p.state.transmissionRenderTarget[ct.id],Ft=ct.viewport||R;St.setSize(Ft.z*y.transmissionResolutionScale,Ft.w*y.transmissionResolutionScale);let Wt=y.getRenderTarget(),qt=y.getActiveCubeFace(),oe=y.getActiveMipmapLevel();y.setRenderTarget(St),y.getClearColor(X),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),it&&Ut.render(ht);let fe=y.toneMapping;y.toneMapping=Ms;let se=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),p.setupLightsView(ct),st===!0&&vt.setGlobalState(y.clippingPlanes,ct),dn(L,ht,ct),Jt.updateMultisampleRenderTarget(St),Jt.updateRenderTargetMipmap(St),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Je=0,pn=Q.length;Je<pn;Je++){let tn=Q[Je],je=tn.object,re=tn.geometry,cn=tn.material,Ge=tn.group;if(cn.side===sn&&je.layers.test(ct.layers)){let li=cn.side;cn.side=En,cn.needsUpdate=!0,ue(je,ht,ct,re,cn,Ge),cn.side=li,cn.needsUpdate=!0,Le=!0}}Le===!0&&(Jt.updateMultisampleRenderTarget(St),Jt.updateRenderTargetMipmap(St))}y.setRenderTarget(Wt,qt,oe),y.setClearColor(X,O),se!==void 0&&(ct.viewport=se),y.toneMapping=fe}function dn(L,Q,ht){let ct=Q.isScene===!0?Q.overrideMaterial:null;for(let nt=0,St=L.length;nt<St;nt++){let Ft=L[nt],Wt=Ft.object,qt=Ft.geometry,oe=Ft.group,fe=Ft.material;fe.allowOverride===!0&&ct!==null&&(fe=ct),Wt.layers.test(ht.layers)&&ue(Wt,Q,ht,qt,fe,oe)}}function ue(L,Q,ht,ct,nt,St){L.onBeforeRender(y,Q,ht,ct,nt,St),L.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),nt.onBeforeRender(y,Q,ht,ct,L,St),nt.transparent===!0&&nt.side===sn&&nt.forceSinglePass===!1?(nt.side=En,nt.needsUpdate=!0,y.renderBufferDirect(ht,Q,ct,nt,L,St),nt.side=Vi,nt.needsUpdate=!0,y.renderBufferDirect(ht,Q,ct,nt,L,St),nt.side=sn):y.renderBufferDirect(ht,Q,ct,nt,L,St),L.onAfterRender(y,Q,ht,ct,nt,St)}function me(L,Q,ht){Q.isScene!==!0&&(Q=dt);let ct=Lt.get(L),nt=p.state.lights,St=p.state.shadowsArray,Ft=nt.state.version,Wt=tt.getParameters(L,nt.state,St,Q,ht),qt=tt.getProgramCacheKey(Wt),oe=ct.programs;ct.environment=L.isMeshStandardMaterial?Q.environment:null,ct.fog=Q.fog,ct.envMap=(L.isMeshStandardMaterial?J:D).get(L.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&L.envMap===null?Q.environmentRotation:L.envMapRotation,oe===void 0&&(L.addEventListener("dispose",gt),oe=new Map,ct.programs=oe);let fe=oe.get(qt);if(fe!==void 0){if(ct.currentProgram===fe&&ct.lightsStateVersion===Ft)return Qe(L,Wt),fe}else Wt.uniforms=tt.getUniforms(L),L.onBeforeCompile(Wt,y),fe=tt.acquireProgram(Wt,qt),oe.set(qt,fe),ct.uniforms=Wt.uniforms;let se=ct.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(se.clippingPlanes=vt.uniform),Qe(L,Wt),ct.needsLights=wn(L),ct.lightsStateVersion=Ft,ct.needsLights&&(se.ambientLightColor.value=nt.state.ambient,se.lightProbe.value=nt.state.probe,se.directionalLights.value=nt.state.directional,se.directionalLightShadows.value=nt.state.directionalShadow,se.spotLights.value=nt.state.spot,se.spotLightShadows.value=nt.state.spotShadow,se.rectAreaLights.value=nt.state.rectArea,se.ltc_1.value=nt.state.rectAreaLTC1,se.ltc_2.value=nt.state.rectAreaLTC2,se.pointLights.value=nt.state.point,se.pointLightShadows.value=nt.state.pointShadow,se.hemisphereLights.value=nt.state.hemi,se.directionalShadowMap.value=nt.state.directionalShadowMap,se.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,se.spotShadowMap.value=nt.state.spotShadowMap,se.spotLightMatrix.value=nt.state.spotLightMatrix,se.spotLightMap.value=nt.state.spotLightMap,se.pointShadowMap.value=nt.state.pointShadowMap,se.pointShadowMatrix.value=nt.state.pointShadowMatrix),ct.currentProgram=fe,ct.uniformsList=null,fe}function Se(L){if(L.uniformsList===null){let Q=L.currentProgram.getUniforms();L.uniformsList=To.seqWithValue(Q.seq,L.uniforms)}return L.uniformsList}function Qe(L,Q){let ht=Lt.get(L);ht.outputColorSpace=Q.outputColorSpace,ht.batching=Q.batching,ht.batchingColor=Q.batchingColor,ht.instancing=Q.instancing,ht.instancingColor=Q.instancingColor,ht.instancingMorph=Q.instancingMorph,ht.skinning=Q.skinning,ht.morphTargets=Q.morphTargets,ht.morphNormals=Q.morphNormals,ht.morphColors=Q.morphColors,ht.morphTargetsCount=Q.morphTargetsCount,ht.numClippingPlanes=Q.numClippingPlanes,ht.numIntersection=Q.numClipIntersection,ht.vertexAlphas=Q.vertexAlphas,ht.vertexTangents=Q.vertexTangents,ht.toneMapping=Q.toneMapping}function qn(L,Q,ht,ct,nt){Q.isScene!==!0&&(Q=dt),Jt.resetTextureUnits();let St=Q.fog,Ft=ct.isMeshStandardMaterial?Q.environment:null,Wt=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:pr,qt=(ct.isMeshStandardMaterial?J:D).get(ct.envMap||Ft),oe=ct.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,fe=!!ht.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),se=!!ht.morphAttributes.position,Le=!!ht.morphAttributes.normal,Je=!!ht.morphAttributes.color,pn=Ms;ct.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(pn=y.toneMapping);let tn=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,je=tn!==void 0?tn.length:0,re=Lt.get(ct),cn=p.state.lights;if(st===!0&&(Z===!0||L!==T)){let Xn=L===T&&ct.id===_;vt.setState(ct,L,Xn)}let Ge=!1;ct.version===re.__version?(re.needsLights&&re.lightsStateVersion!==cn.state.version||re.outputColorSpace!==Wt||nt.isBatchedMesh&&re.batching===!1||!nt.isBatchedMesh&&re.batching===!0||nt.isBatchedMesh&&re.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&re.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&re.instancing===!1||!nt.isInstancedMesh&&re.instancing===!0||nt.isSkinnedMesh&&re.skinning===!1||!nt.isSkinnedMesh&&re.skinning===!0||nt.isInstancedMesh&&re.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&re.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&re.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&re.instancingMorph===!1&&nt.morphTexture!==null||re.envMap!==qt||ct.fog===!0&&re.fog!==St||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==vt.numPlanes||re.numIntersection!==vt.numIntersection)||re.vertexAlphas!==oe||re.vertexTangents!==fe||re.morphTargets!==se||re.morphNormals!==Le||re.morphColors!==Je||re.toneMapping!==pn||re.morphTargetsCount!==je)&&(Ge=!0):(Ge=!0,re.__version=ct.version);let li=re.currentProgram;Ge===!0&&(li=me(ct,Q,nt));let qr=!1,ci=!1,Wo=!1,hn=li.getUniforms(),Ci=re.uniforms;if(kt.useProgram(li.program)&&(qr=!0,ci=!0,Wo=!0),ct.id!==_&&(_=ct.id,ci=!0),qr||T!==L){kt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),hn.setValue(H,"projectionMatrix",L.projectionMatrix),hn.setValue(H,"viewMatrix",L.matrixWorldInverse);let ti=hn.map.cameraPosition;ti!==void 0&&ti.setValue(H,mt.setFromMatrixPosition(L.matrixWorld)),Ht.logarithmicDepthBuffer&&hn.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&hn.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),T!==L&&(T=L,ci=!0,Wo=!0)}if(nt.isSkinnedMesh){hn.setOptional(H,nt,"bindMatrix"),hn.setOptional(H,nt,"bindMatrixInverse");let Xn=nt.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),hn.setValue(H,"boneTexture",Xn.boneTexture,Jt))}nt.isBatchedMesh&&(hn.setOptional(H,nt,"batchingTexture"),hn.setValue(H,"batchingTexture",nt._matricesTexture,Jt),hn.setOptional(H,nt,"batchingIdTexture"),hn.setValue(H,"batchingIdTexture",nt._indirectTexture,Jt),hn.setOptional(H,nt,"batchingColorTexture"),nt._colorsTexture!==null&&hn.setValue(H,"batchingColorTexture",nt._colorsTexture,Jt));let Ri=ht.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&xt.update(nt,ht,li),(ci||re.receiveShadow!==nt.receiveShadow)&&(re.receiveShadow=nt.receiveShadow,hn.setValue(H,"receiveShadow",nt.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(Ci.envMap.value=qt,Ci.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&Q.environment!==null&&(Ci.envMapIntensity.value=Q.environmentIntensity),ci&&(hn.setValue(H,"toneMappingExposure",y.toneMappingExposure),re.needsLights&&Qn(Ci,Wo),St&&ct.fog===!0&&ot.refreshFogUniforms(Ci,St),ot.refreshMaterialUniforms(Ci,ct,F,$,p.state.transmissionRenderTarget[L.id]),To.upload(H,Se(re),Ci,Jt)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(To.upload(H,Se(re),Ci,Jt),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&hn.setValue(H,"center",nt.center),hn.setValue(H,"modelViewMatrix",nt.modelViewMatrix),hn.setValue(H,"normalMatrix",nt.normalMatrix),hn.setValue(H,"modelMatrix",nt.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let Xn=ct.uniformsGroups;for(let ti=0,Uh=Xn.length;ti<Uh;ti++){let or=Xn[ti];Me.update(or,li),Me.bind(or,li)}}return li}function Qn(L,Q){L.ambientLightColor.needsUpdate=Q,L.lightProbe.needsUpdate=Q,L.directionalLights.needsUpdate=Q,L.directionalLightShadows.needsUpdate=Q,L.pointLights.needsUpdate=Q,L.pointLightShadows.needsUpdate=Q,L.spotLights.needsUpdate=Q,L.spotLightShadows.needsUpdate=Q,L.rectAreaLights.needsUpdate=Q,L.hemisphereLights.needsUpdate=Q}function wn(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(L,Q,ht){let ct=Lt.get(L);ct.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Lt.get(L.texture).__webglTexture=Q,Lt.get(L.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:ht,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,Q){let ht=Lt.get(L);ht.__webglFramebuffer=Q,ht.__useDefaultFramebuffer=Q===void 0};let Rs=H.createFramebuffer();this.setRenderTarget=function(L,Q=0,ht=0){w=L,M=Q,x=ht;let ct=!0,nt=null,St=!1,Ft=!1;if(L){let qt=Lt.get(L);if(qt.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(H.FRAMEBUFFER,null),ct=!1;else if(qt.__webglFramebuffer===void 0)Jt.setupRenderTarget(L);else if(qt.__hasExternalTextures)Jt.rebindTextures(L,Lt.get(L.texture).__webglTexture,Lt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let se=L.depthTexture;if(qt.__boundDepthTexture!==se){if(se!==null&&Lt.has(se)&&(L.width!==se.image.width||L.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(L)}}let oe=L.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Ft=!0);let fe=Lt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(fe[Q])?nt=fe[Q][ht]:nt=fe[Q],St=!0):L.samples>0&&Jt.useMultisampledRTT(L)===!1?nt=Lt.get(L).__webglMultisampledFramebuffer:Array.isArray(fe)?nt=fe[ht]:nt=fe,R.copy(L.viewport),k.copy(L.scissor),N=L.scissorTest}else R.copy(Y).multiplyScalar(F).floor(),k.copy(at).multiplyScalar(F).floor(),N=ft;if(ht!==0&&(nt=Rs),kt.bindFramebuffer(H.FRAMEBUFFER,nt)&&ct&&kt.drawBuffers(L,nt),kt.viewport(R),kt.scissor(k),kt.setScissorTest(N),St){let qt=Lt.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Q,qt.__webglTexture,ht)}else if(Ft){let qt=Q;for(let oe=0;oe<L.textures.length;oe++){let fe=Lt.get(L.textures[oe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+oe,fe.__webglTexture,ht,qt)}}else if(L!==null&&ht!==0){let qt=Lt.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,qt.__webglTexture,ht)}_=-1},this.readRenderTargetPixels=function(L,Q,ht,ct,nt,St,Ft,Wt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Lt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ft!==void 0&&(qt=qt[Ft]),qt){kt.bindFramebuffer(H.FRAMEBUFFER,qt);try{let oe=L.textures[Wt],fe=oe.format,se=oe.type;if(!Ht.textureFormatReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=L.width-ct&&ht>=0&&ht<=L.height-nt&&(L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Wt),H.readPixels(Q,ht,ct,nt,Vt.convert(fe),Vt.convert(se),St))}finally{let oe=w!==null?Lt.get(w).__webglFramebuffer:null;kt.bindFramebuffer(H.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(L,Q,ht,ct,nt,St,Ft,Wt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Lt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ft!==void 0&&(qt=qt[Ft]),qt)if(Q>=0&&Q<=L.width-ct&&ht>=0&&ht<=L.height-nt){kt.bindFramebuffer(H.FRAMEBUFFER,qt);let oe=L.textures[Wt],fe=oe.format,se=oe.type;if(!Ht.textureFormatReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Le),H.bufferData(H.PIXEL_PACK_BUFFER,St.byteLength,H.STREAM_READ),L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Wt),H.readPixels(Q,ht,ct,nt,Vt.convert(fe),Vt.convert(se),0);let Je=w!==null?Lt.get(w).__webglFramebuffer:null;kt.bindFramebuffer(H.FRAMEBUFFER,Je);let pn=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await hp(H,pn,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Le),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,St),H.deleteBuffer(Le),H.deleteSync(pn),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,Q=null,ht=0){let ct=Math.pow(2,-ht),nt=Math.floor(L.image.width*ct),St=Math.floor(L.image.height*ct),Ft=Q!==null?Q.x:0,Wt=Q!==null?Q.y:0;Jt.setTexture2D(L,0),H.copyTexSubImage2D(H.TEXTURE_2D,ht,0,0,Ft,Wt,nt,St),kt.unbindTexture()};let ai=H.createFramebuffer(),rr=H.createFramebuffer();this.copyTextureToTexture=function(L,Q,ht=null,ct=null,nt=0,St=null){St===null&&(nt!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=nt,nt=0):St=0);let Ft,Wt,qt,oe,fe,se,Le,Je,pn,tn=L.isCompressedTexture?L.mipmaps[St]:L.image;if(ht!==null)Ft=ht.max.x-ht.min.x,Wt=ht.max.y-ht.min.y,qt=ht.isBox3?ht.max.z-ht.min.z:1,oe=ht.min.x,fe=ht.min.y,se=ht.isBox3?ht.min.z:0;else{let Ri=Math.pow(2,-nt);Ft=Math.floor(tn.width*Ri),Wt=Math.floor(tn.height*Ri),L.isDataArrayTexture?qt=tn.depth:L.isData3DTexture?qt=Math.floor(tn.depth*Ri):qt=1,oe=0,fe=0,se=0}ct!==null?(Le=ct.x,Je=ct.y,pn=ct.z):(Le=0,Je=0,pn=0);let je=Vt.convert(Q.format),re=Vt.convert(Q.type),cn;Q.isData3DTexture?(Jt.setTexture3D(Q,0),cn=H.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Jt.setTexture2DArray(Q,0),cn=H.TEXTURE_2D_ARRAY):(Jt.setTexture2D(Q,0),cn=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Q.unpackAlignment);let Ge=H.getParameter(H.UNPACK_ROW_LENGTH),li=H.getParameter(H.UNPACK_IMAGE_HEIGHT),qr=H.getParameter(H.UNPACK_SKIP_PIXELS),ci=H.getParameter(H.UNPACK_SKIP_ROWS),Wo=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,tn.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,tn.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,oe),H.pixelStorei(H.UNPACK_SKIP_ROWS,fe),H.pixelStorei(H.UNPACK_SKIP_IMAGES,se);let hn=L.isDataArrayTexture||L.isData3DTexture,Ci=Q.isDataArrayTexture||Q.isData3DTexture;if(L.isDepthTexture){let Ri=Lt.get(L),Xn=Lt.get(Q),ti=Lt.get(Ri.__renderTarget),Uh=Lt.get(Xn.__renderTarget);kt.bindFramebuffer(H.READ_FRAMEBUFFER,ti.__webglFramebuffer),kt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Uh.__webglFramebuffer);for(let or=0;or<qt;or++)hn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Lt.get(L).__webglTexture,nt,se+or),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Lt.get(Q).__webglTexture,St,pn+or)),H.blitFramebuffer(oe,fe,Ft,Wt,Le,Je,Ft,Wt,H.DEPTH_BUFFER_BIT,H.NEAREST);kt.bindFramebuffer(H.READ_FRAMEBUFFER,null),kt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(nt!==0||L.isRenderTargetTexture||Lt.has(L)){let Ri=Lt.get(L),Xn=Lt.get(Q);kt.bindFramebuffer(H.READ_FRAMEBUFFER,ai),kt.bindFramebuffer(H.DRAW_FRAMEBUFFER,rr);for(let ti=0;ti<qt;ti++)hn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ri.__webglTexture,nt,se+ti):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ri.__webglTexture,nt),Ci?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xn.__webglTexture,St,pn+ti):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Xn.__webglTexture,St),nt!==0?H.blitFramebuffer(oe,fe,Ft,Wt,Le,Je,Ft,Wt,H.COLOR_BUFFER_BIT,H.NEAREST):Ci?H.copyTexSubImage3D(cn,St,Le,Je,pn+ti,oe,fe,Ft,Wt):H.copyTexSubImage2D(cn,St,Le,Je,oe,fe,Ft,Wt);kt.bindFramebuffer(H.READ_FRAMEBUFFER,null),kt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ci?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(cn,St,Le,Je,pn,Ft,Wt,qt,je,re,tn.data):Q.isCompressedArrayTexture?H.compressedTexSubImage3D(cn,St,Le,Je,pn,Ft,Wt,qt,je,tn.data):H.texSubImage3D(cn,St,Le,Je,pn,Ft,Wt,qt,je,re,tn):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,St,Le,Je,Ft,Wt,je,re,tn.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,St,Le,Je,tn.width,tn.height,je,tn.data):H.texSubImage2D(H.TEXTURE_2D,St,Le,Je,Ft,Wt,je,re,tn);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ge),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,li),H.pixelStorei(H.UNPACK_SKIP_PIXELS,qr),H.pixelStorei(H.UNPACK_SKIP_ROWS,ci),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Wo),St===0&&Q.generateMipmaps&&H.generateMipmap(cn),kt.unbindTexture()},this.initRenderTarget=function(L){Lt.get(L).__webglFramebuffer===void 0&&Jt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Jt.setTextureCube(L,0):L.isData3DTexture?Jt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Jt.setTexture2DArray(L,0):Jt.setTexture2D(L,0),kt.unbindTexture()},this.resetState=function(){M=0,x=0,w=null,kt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}};var Co={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var gi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},oy=new _s(-1,1,1,-1,0,1),ou=class extends nn{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}},ay=new ou,qs=class{constructor(t){this._mesh=new ee(ay,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,oy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ch=class extends gi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=bs.clone(t.uniforms),this.material=new Ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new qs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Na=class extends gi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},hh=class extends gi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var fh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Dt);this._width=n.width,this._height=n.height,e=new In(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ii}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ch(Co),this.copyPass.material.blending=qi,this.clock=new Aa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Na!==void 0&&(o instanceof Na?n=!0:o instanceof hh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var uh=class extends gi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Yt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var qp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Yt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ro=class i extends gi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Dt(t.x,t.y):new Dt(256,256),this.clearColor=new Yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new In(r,o,{type:ii}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new In(r,o,{type:ii});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let h=new In(r,o,{type:ii});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=qp;this.highPassUniforms=bs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ye({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Dt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=bs.clone(Co.uniforms),this.blendMaterial=new Ye({uniforms:this.copyUniforms,vertexShader:Co.vertexShader,fragmentShader:Co.fragmentShader,blending:Ii,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Yt,this._oldClearAlpha=1,this._basic=new Gi,this._fsQuad=new qs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Dt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Dt(.5,.5)},direction:{value:new Dt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(t){return new Ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ro.BlurDirectionX=new Dt(1,0);Ro.BlurDirectionY=new Dt(0,1);var Fa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var dh=class extends gi{constructor(){super(),this.uniforms=bs.clone(Fa.uniforms),this.material=new wa({name:Fa.name,uniforms:this.uniforms,vertexShader:Fa.vertexShader,fragmentShader:Fa.fragmentShader}),this._fsQuad=new qs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ze.getTransfer(this._outputColorSpace)===We&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Oa=class extends Wi{constructor(){super();let t=new $n;t.deleteAttribute("uv");let e=new rn({side:En}),n=new rn,s=new br(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ee(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ns(t,n,6),a=new yn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ee(t,Po(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ee(t,Po(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let f=new ee(t,Po(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let u=new ee(t,Po(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let h=new ee(t,Po(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new ee(t,Po(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Po(i){return new Ta({color:0,emissive:16777215,emissiveIntensity:i})}var lu=1/300,Xp=new Map,ph=new Yt;function vi(i){if(Array.isArray(i))return i;let t=Xp.get(i);return t||(ph.set(i),t=[ph.r,ph.g,ph.b],Xp.set(i,t)),t}function jt(i,t){let e=i.replace("#","");e.length===3&&(e=[...e].map(s=>s+s).join(""));let n=s=>{let r=parseInt(e.slice(s,s+2),16);return r=t<=1?r*t:r+(255-r)*(t-1),Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")};return"#"+n(0)+n(2)+n(4)}var pt=(i,t,e)=>i+(t-i)*e,he=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ct=(i,t,e)=>{let n=he((e-i)/(t-i));return n*n*(3-2*n)},Zn=(i,t,e)=>(i=vi(i),t=vi(t),[pt(i[0],t[0],e),pt(i[1],t[1],e),pt(i[2],t[2],e)]);function _n(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Yp=(i,t,e,n,s)=>{let r=s*s,o=r*s;return .5*(2*t+(-i+e)*s+(2*i-5*t+4*e-n)*r+(-i+3*t-3*e+n)*o)};function gn(i,t){if(t<=i[0][0])return i[0].slice(1);let e=i.length;if(t>=i[e-1][0])return i[e-1].slice(1);let n=0;for(;t>i[n+1][0];)n++;let s=i[Math.max(0,n-1)],r=i[n],o=i[n+1],a=i[Math.min(e-1,n+2)],c=(t-r[0])/(o[0]-r[0]);return r.slice(1).map((l,f)=>Yp(s[f+1],r[f+1],o[f+1],a[f+1],c))}var Te=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.si=[],this.sw=[],this.i=[],this.k=[],this.cen=[],this._c=null,this.mx=null}grid(t,e,n,s={}){let{col:r="#fff",mat:o=[.8,0,1],w:a=null,wrap:c=!1,hole:l=null,out:f=null,uv:u=[1,1]}=s,h=this.p.length/3,d=[],m=new Float32Array((t+1)*(e+1)*3),v=[];for(let E=0;E<=e;E++)for(let y=0;y<=t;y++)d.push(n(y/t,E/e,y,E));let g=(E,y)=>y*(t+1)+E,p=(E,y,b)=>{let M=d[E],x=d[y],w=d[b],_=x[0]-M[0],T=x[1]-M[1],R=x[2]-M[2],k=w[0]-M[0],N=w[1]-M[1],X=w[2]-M[2],O=T*X-R*N,V=R*k-_*X,$=_*N-T*k;if(!(O*O+V*V+$*$<1e-14)){for(let F of[E,y,b])m[F*3]+=O,m[F*3+1]+=V,m[F*3+2]+=$;v.push(E,y,b)}};for(let E=0;E<e;E++)for(let y=0;y<t;y++){if(l&&l((y+.5)/t,(E+.5)/e))continue;let b=g(y,E),M=g(y+1,E),x=g(y,E+1),w=g(y+1,E+1);p(b,M,w),p(b,w,x)}if(c)for(let E=0;E<=e;E++){let y=g(0,E)*3,b=g(t,E)*3;for(let M=0;M<3;M++){let x=m[y+M]+m[b+M];m[y+M]=m[b+M]=x}}for(let E of[0,e]){let y=d[g(0,E)],b=d[g(t>>1,E)];if(Math.hypot(y[0]-b[0],y[1]-b[1],y[2]-b[2])<.02){let M=[0,0,0];for(let x=0;x<=t;x++)for(let w=0;w<3;w++)M[w]+=m[g(x,E)*3+w];for(let x=0;x<=t;x++)for(let w=0;w<3;w++)m[g(x,E)*3+w]=M[w]}}let A=!1;if(f){let E=0;for(let y=0;y<d.length;y++){let b=f(d[y],Math.floor(y/(t+1))/e);E+=m[y*3]*(d[y][0]-b[0])+m[y*3+1]*(d[y][1]-b[1])+m[y*3+2]*(d[y][2]-b[2])}A=E<0}else A=!!s.flip;for(let E=0;E<d.length;E++){let y=m[E*3],b=m[E*3+1],M=m[E*3+2],x=Math.hypot(y,b,M)||1;A&&(x=-x);let w=E%(t+1)/t,_=Math.floor(E/(t+1))/e;this._v(d[E],[y/x,b/x,M/x],typeof r=="function"?r(w,_,d[E]):r,typeof o=="function"?o(w,_,d[E]):o,[w*u[0],_*u[1]],a)}for(let E=0;E<v.length;E+=3)A?this.i.push(h+v[E],h+v[E+2],h+v[E+1]):this.i.push(h+v[E],h+v[E+1],h+v[E+2]);return this}_v(t,e,n,s,r,o){this.k.push(o&&o.k||"g"),this.cen.push(this._c);let a=vi(n);if(this.p.push(t[0],t[1],t[2]),this.n.push(e[0],e[1],e[2]),this.c.push(a[0],a[1],a[2]),this.m.push(s[0],s[1],s[2]),this.u.push(r[0],r[1]),o){let c=typeof o=="function"?o(t[0],t[1],t[2]):[[o,1]];c=c.filter(f=>f[1]>.001).sort((f,u)=>u[1]-f[1]).slice(0,4);let l=0;for(let f of c)l+=f[1];for(let f=0;f<4;f++)this.si.push(c[f]?c[f][0]:0),this.sw.push(c[f]?c[f][1]/l:0)}}loft(t,e={}){let n=e.seg||24,s=e.sub||3,r=t.length,o=[],a=(h,d,m)=>{let v=t[he(h,0,r-1)];return v[d]===void 0?m:v[d]};if(e.sub===1||r<3)o.push(...t.map(h=>({x:0,z:0,e:2,...h})));else for(let h=0;h<r-1;h++)for(let d=0;d<s+(h===r-2?1:0);d++){let m=d/s,v={};for(let[g,p]of[["x",0],["y",0],["z",0],["rx",1],["rz",1],["e",2]])v[g]=Yp(a(h-1,g,p),a(h,g,p),a(h+1,g,p),a(h+2,g,p),m);v.rx=Math.max(.01,v.rx),v.rz=Math.max(.01,v.rz),o.push(v)}let c=(h,d,m)=>{let v=[],g=Math.min(h.rx,h.rz)*(e.capH||.55)*m;for(let p of[.5,.8,.97])v.push({...h,y:h.y+g*Math.sin(p*1.5708),rx:h.rx*Math.cos(p*1.5708),rz:h.rz*Math.cos(p*1.5708)});return v.push({...h,y:h.y+g,rx:.01,rz:.01}),d?v:v.reverse()},l=o[o.length-1].y>o[0].y?1:-1;e.cap0&&o.unshift(...c(o[0],0,-l)),e.cap1&&o.push(...c(o[o.length-1],1,l));let f=o.length-1,u=e.mod;return this.grid(n,f,(h,d,m,v)=>{let g=o[v],p=(h-.5)*6.28318530718,A=Math.sin(p),E=Math.cos(p),y=2/g.e,b=Math.sign(A)*Math.pow(Math.abs(A),y)*g.rx,M=Math.sign(E)*Math.pow(Math.abs(E),y)*g.rz,x=[g.x+b,g.y,g.z+M];return u?u(x,p,d,g):x},{...e,wrap:!0,out:(h,d)=>{let m=o[Math.round(d*f)];return[m.x,h[1],m.z]}})}tube(t,e,n={}){let s=n.seg||8,r=t.map(m=>new W(...m)),o=new ys(r,!!n.closed,"centripetal"),a=n.n||Math.max(4,t.length*4),c=[],l=[],f=new W(...n.up||[0,0,1]),u=new W,h=new W,d=new W;for(let m=0;m<=a;m++){let v=o.getPoint(m/a);o.getTangent(m/a,d),u.crossVectors(f,d),u.lengthSq()<1e-4&&u.set(1,0,0),u.normalize(),h.crossVectors(d,u).normalize(),c.push(v),l.push([u.clone(),h.clone()])}return this.grid(s,a,(m,v,g,p)=>{let A=m*6.28318530718,E=typeof e=="function"?e(v,A):e;Array.isArray(E)||(E=[E,E]);let[y,b]=l[p],M=c[p],x=Math.cos(A)*E[0],w=Math.sin(A)*E[1];return[M.x+y.x*x+b.x*w,M.y+y.y*x+b.y*w,M.z+y.z*x+b.z*w]},{...n,wrap:!0,out:(m,v)=>{let g=c[Math.round(v*a)];return[g.x,g.y,g.z]}})}ell(t,e,n={}){let s=n.nu||14,r=n.nv||10;return this._c=t,this.grid(s,r,(o,a)=>{let c=(o-.5)*6.28318530718,l=a*Math.PI,f=[Math.sin(l)*Math.sin(c)*e[0],-Math.cos(l)*e[1],Math.sin(l)*Math.cos(c)*e[2]];return n.rot&&(f=au(f,n.rot)),[t[0]+f[0],t[1]+f[1],t[2]+f[2]]},{...n,wrap:!0,out:()=>t}),this._c=null,this}add(t,e={}){return this._c=e.at||null,this._add(t,e),this._c=null,this}_add(t,e={}){let{col:n="#fff",mat:s=[.8,0,1],w:r=null,at:o=[0,0,0],rot:a=null,s:c=1,flat:l=!1}=e;l&&t.index&&(t=t.toNonIndexed(),t.computeVertexNormals());let f=t.attributes.position,u=t.attributes.normal,h=t.attributes.uv,d=this.p.length/3,m=Array.isArray(c)?c:[c,c,c];for(let v=0;v<f.count;v++){let g=[f.getX(v)*m[0],f.getY(v)*m[1],f.getZ(v)*m[2]],p=[u.getX(v)/m[0],u.getY(v)/m[1],u.getZ(v)/m[2]],A=Math.hypot(...p)||1;p=p.map(E=>E/A),a&&(g=au(g,a),p=au(p,a)),g=[g[0]+o[0],g[1]+o[1],g[2]+o[2]],this._v(g,p,typeof n=="function"?n(0,0,g):n,s,h?[h.getX(v),h.getY(v)]:[0,0],r)}if(t.index)for(let v=0;v<t.index.count;v++)this.i.push(d+t.index.getX(v));else for(let v=0;v<f.count;v++)this.i.push(d+v);return this}box(t,e,n,s,r,o,a={}){return this.add(ly,{...a,at:[t,e,n],s:[s,r,o]})}build(t=1){let e=new nn,n=new Float32Array(this.p);if(t!==1)for(let s=0;s<n.length;s++)n[s]*=t;return e.setAttribute("position",new Re(n,3)),e.setAttribute("normal",new qe(this.n,3)),e.setAttribute("color",new qe(this.c,3)),e.setAttribute("aM",new qe(this.m,3)),e.setAttribute("aU",new qe(this.u,2)),this.si.length&&(e.setAttribute("skinIndex",new Os(this.si,4)),e.setAttribute("skinWeight",new qe(this.sw,4))),e.setIndex(n.length/3>65535?new mr(this.i,1):new Os(this.i,1)),e}},ly=new $n(1,1,1);function au(i,t){let[e,n,s]=i,[r,o,a]=t,c,l;return r&&(c=Math.sin(r),l=Math.cos(r),[n,s]=[n*l-s*c,n*c+s*l]),o&&(c=Math.sin(o),l=Math.cos(o),[e,s]=[e*l+s*c,-e*c+s*l]),a&&(c=Math.sin(a),l=Math.cos(a),[e,n]=[e*l-n*c,e*c+n*l]),[e,n,s]}var xi=Uint8Array,Io=Uint16Array,cy=Int32Array,$p=new xi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Zp=new xi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),hy=new xi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Kp=function(i,t){for(var e=new Io(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new cy(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Jp=Kp($p,2),jp=Jp.b,fy=Jp.r;jp[28]=258,fy[258]=28;var Qp=Kp(Zp,0),uy=Qp.b,fS=Qp.r,fu=new Io(32768);for(Xe=0;Xe<32768;++Xe)Ss=(Xe&43690)>>1|(Xe&21845)<<1,Ss=(Ss&52428)>>2|(Ss&13107)<<2,Ss=(Ss&61680)>>4|(Ss&3855)<<4,fu[Xe]=((Ss&65280)>>8|(Ss&255)<<8)>>1;var Ss,Xe,Ba=(function(i,t,e){for(var n=i.length,s=0,r=new Io(t);s<n;++s)i[s]&&++r[i[s]-1];var o=new Io(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Io(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],f=t-i[s],u=o[i[s]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)a[fu[u]>>c]=l}else for(a=new Io(n),s=0;s<n;++s)i[s]&&(a[s]=fu[o[i[s]-1]++]>>15-i[s]);return a}),Va=new xi(288);for(Xe=0;Xe<144;++Xe)Va[Xe]=8;var Xe;for(Xe=144;Xe<256;++Xe)Va[Xe]=9;var Xe;for(Xe=256;Xe<280;++Xe)Va[Xe]=7;var Xe;for(Xe=280;Xe<288;++Xe)Va[Xe]=8;var Xe,tm=new xi(32);for(Xe=0;Xe<32;++Xe)tm[Xe]=5;var Xe;var dy=Ba(Va,9,1);var py=Ba(tm,5,1),cu=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},$i=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},hu=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},my=function(i){return(i+7)/8|0},gy=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new xi(i.subarray(t,e))};var vy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Zi=function(i,t,e){var n=new Error(t||vy[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Zi),!e)throw n;return n},xy=function(i,t,e,n){var s=i.length,r=n?n.length:0,o=s*8,a=!e,c=t.i,l=a||c!=2,f=t.f||0,u=t.p||0,h=t.b||0,d=t.l,m=t.d,v=t.m,g=t.n;if(!s||f&&!d)return a?new xi(0):e.subarray(0,t.b||0);a&&(e=new xi(s*3));var p=function(it){var Qt=e.length;if(it>Qt){var H=new xi(Math.max(Qt*2,it));H.set(e),e=H}};do{if(!d){f=$i(i,u,1);var A=$i(i,u+1,3);if(u+=3,A)if(A==1)d=dy,m=py,v=9,g=5;else if(A==2){var M=$i(i,u,31)+257,x=$i(i,u+10,15)+4,w=M+$i(i,u+5,31)+1;u+=14;for(var _=new xi(w),T=new xi(19),R=0;R<x;++R)T[hy[R]]=$i(i,u+R*3,7);u+=x*3;for(var k=cu(T),N=(1<<k)-1,X=Ba(T,k,1),R=0;R<w;){var O=X[$i(i,u,N)];u+=O&15;var E=O>>4;if(E<16)_[R++]=E;else{var V=0,$=0;for(E==16?($=3+$i(i,u,3),u+=2,V=_[R-1]):E==17?($=3+$i(i,u,7),u+=3):E==18&&($=11+$i(i,u,127),u+=7);$--;)_[R++]=V}}var F=_.subarray(0,M),K=_.subarray(M);v=cu(F),g=cu(K),d=Ba(F,v,1),m=Ba(K,g,1)}else Zi(1);else{var E=my(u)+4,y=i[E-4]|i[E-3]<<8,b=E+y;if(b>s){c&&Zi(0);break}l&&p(h+y),e.set(i.subarray(E,Math.min(b,E+e.length-h)),h),t.b=h+=y,t.p=u=b*8,t.f=f;continue}if(u>o){c&&Zi(0);break}}l&&p(h+131072);for(var B=(1<<v)-1,Y=(1<<g)-1,at=u;;at=u){var V=d[hu(i,u)&B],ft=V>>4;if(u+=V&15,u>o){c&&Zi(0);break}if(V||Zi(2),ft<256)e[h++]=ft;else if(ft==256){at=u,d=null;break}else{var ut=ft-254;if(ft>264){var R=ft-257,st=$p[R];ut=$i(i,u,(1<<st)-1)+jp[R],u+=st}var Z=m[hu(i,u)&Y],q=Z>>4;Z||Zi(3),u+=Z&15;var K=uy[q];if(q>3){var st=Zp[q];K+=hu(i,u)&(1<<st)-1,u+=st}if(u>o){c&&Zi(0);break}l&&p(h+131072);var mt=h+ut;if(h<K){var yt=r-K,dt=Math.min(K,mt);for(yt+h<0&&Zi(3);h<dt;++h)e[h]=n[yt+h]}for(;h<mt;++h)e[h]=e[h-K]}}t.l=d,t.p=at,t.b=h,t.f=f,d&&(f=1,t.m=v,t.d=m,t.n=g)}while(!f&&(l||h<e.length));return h!=e.length&&a?gy(e,0,h):e.subarray(0,h)};var yy=new xi(0);var _y=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Zi(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},My=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function em(i,t){var e=_y(i),n=i.length-e-8,s=My(i);return(n<0||s>n*1032)&&Zi(6,"invalid gzip data"),xy(i.subarray(e,-8),{i:2},t&&t.out||new xi(s),t&&t.dictionary)}var by=typeof TextDecoder<"u"&&new TextDecoder,Sy=0;try{by.decode(yy,{stream:!0}),Sy=1}catch{}var Zt=Math.PI,Ot=445,Ur={"g:pembe":["#ff8fc8","#c78bff"],"g:okyanus":["#7ec8ff","#7be0b4"],"g:gokkusagi":["#ff6b6b","#ffa94d","#ffe066","#7be0b4","#7ec8ff","#c78bff"]},uu=(i,t)=>{t=he(t)*(i.length-1);let e=Math.min(i.length-2,Math.floor(t));return Zn(i[e],i[e+1],t-e)},Kn=[.52,0,0],$t=[.82,0,1],Ln=[.35,0,3],ws=[.18,0,3],Oe=[.22,1,3],ve=[.38,0,1],ko=[.9,0,5],$e=[.95,0,6],Mn=[.34,0,7],Lr=[.3,.35,4],Dr=[.7,0,8],Ke="#f2b740",as="#e8ecf4",nm="#23202e";function om(){let i=new rn({vertexColors:!0,side:sn,envMapIntensity:.75});return i.onBeforeCompile=t=>{t.vertexShader=`attribute vec3 aM;attribute vec2 aU;varying vec3 vMt;varying vec2 vUq;varying vec3 vOP;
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
`)},i.customProgramCacheKey=()=>"gmchar3",i}var Ys={hips:0,spine:1,chest:2,neck:3,head:4,aL:5,fL:6,hL:7,aR:8,fR:9,hR:10,tL:11,sL:12,oL:13,tR:14,sR:15,oR:16},am=i=>i?[[372,30,3,0],[366,36.5,11,0],[345,42,11.2,0],[306,48,8.6,-1],[280,51,8.2,1],[254,54,6,4]]:[[370,25,3,0],[363,30.5,9,0],[345,35.5,8.4,0],[306,42,6.5,-1],[280,46,6.2,1],[254,49.5,4.8,4]];var ne=(i,t)=>{let e=[],n=Ct(286,316,t),s=Ct(316,346,t),r=Ct(379,392,t),o=Ct(394,406,t),a=(1-Ct(236,268,t))*.55,c=1-n;if(c>0){e.push([0,c*(1-a)]);let f=Ct(-10,10,i);e.push([Ys.tL,c*a*f],[Ys.tR,c*a*(1-f)])}e.push([1,n*(1-s)],[2,s*(1-r)],[3,r*(1-o)],[4,o]);let l=Ct(24,34,Math.abs(i))*Ct(340,362,t)*(1-Ct(372,382,t))*.45;if(l>0){for(let f of e)f[1]*=1-l;e.push([i>0?Ys.aL:Ys.aR,l])}return e};ne.k="g";var wy=i=>(t,e)=>{let n=i>0?5:8,s=Ct(350,370,e)*(1-Ct(28,37,Math.abs(t)))*.8,r=1-Ct(296,316,e),o=1-Ct(247,257,e);return[[2,s],[n,(1-s)*(1-r)],[n+1,(1-s)*r*(1-o)],[n+2,o]]},lm=i=>{let t=wy(i);return t.k="k"+i,t},Ty=i=>(t,e)=>{let n=i>0?11:14,s=Ct(244,272,e),r=1-Ct(134,160,e),o=1-Ct(12,28,e);return[[0,s],[n,(1-s)*(1-r)],[n+1,(1-s)*r*(1-o)],[n+2,o]]},Ts=i=>{let t=Ty(i);return t.k="b"+i,t},Ey=(i=285)=>(t,e,n)=>{let s=Ct(i,170,e)*.72,r=Ct(-16,16,t),o=Ct(150,60,e)*.62;return[[0,1-s],[Ys.tL,s*r*(1-o)],[Ys.tR,s*(1-r)*(1-o)],[Ys.sL,s*r*o],[Ys.sR,s*(1-r)*o]]},Xs=i=>{let t=Ey(i);return t.k="s",t},cm=i=>[[i,1]],Bn=i=>{let t=()=>cm(i);return t.k=i===4?"h":i===7||i===6?"e1":i===10||i===9?"e-1":i===13?"f1":i===16?"f-1":"g",t},hm=[[246,24,12,-1],[256,30,18,-1.6],[262,31.6,21,-2],[276,32.5,23,-2.5],[294,28.5,20.5,-1],[312,22.8,17,0],[330,24.5,18.5,0],[346,27.8,20,0],[360,29,17.5,-.5],[370,24,14,-1],[377,14,11.5,-1.5],[383,10.2,10,-1],[392,9.4,9.4,0],[402,9.6,9.6,1]],fm=[[246,24,13,-1],[256,28.6,18.4,-1.3],[262,30,20.6,-1.5],[276,30,21.5,-1.5],[294,28.8,20,0],[312,28.5,19,0],[330,31.5,21,0],[346,35.5,22.5,0],[360,36.5,20,-.5],[370,30,15.5,-1],[377,18.5,13,-1.5],[383,13.4,12.4,-1],[392,12,12,0],[402,12,12,1]],um=[[288,13,14],[274,15.6,18.6],[260,17,20.4],[244,16.8,19.4],[205,13.8,14.8],[170,10.8,11.4],[146,9.8,10.2],[125,9.4,10],[104,9.3,10.6],[70,7.2,8],[36,5.6,6.2],[16,5.6,7]],dm=[[288,13,14],[274,15.2,18.6],[260,16.2,20],[244,16.4,19],[205,14.4,15.6],[170,12,12.6],[146,11,11.4],[125,10.4,11],[104,10.4,11.8],[70,8.4,9.2],[36,6.6,7.2],[16,6.5,8]],yi=(i,t,e)=>Array.from({length:e+1},(n,s)=>i+(t-i)*s/e),Li={oval:[46,51.5,.34],yuvarlak:[50,50,.2],kalp:[48,51,.46],uzun:[43.5,55,.32],kare:[47,52,.15]};function gh(i,t,e){let[n,s,r]=Li[t]||Li.oval,[o,a,c]=i,l=o*n,f=a*s,u=c*46;if(a<0){let h=-a,d=1-r*Math.pow(h,1.5);l*=d,u*=c>0?1-.12*h*h:1-.3*h}if(c<0&&(u*=1.07),t==="kare"&&a<0&&(l*=1+.1*Math.exp(-Math.pow((a+.62)/.25,2))),c>0){let h=(m,v,g,p)=>Math.exp(-(((l-m)/g)**2)-((f-v)/p)**2),d=Ct(0,.4,c);u+=d*(2.4*(h(25,-15,12,11)+h(-25,-15,12,11))-3*(h(19,0,13,12)+h(-19,0,13,12))+1.6*h(0,-27,11,7)+(e?3.4:2.2)*h(0,-46,12,8)+(e?1.6:0)*(h(20,16,14,5)+h(-20,16,14,5)))}return[l,f,u]}var im={kucuk:[5.4,5,6.4],nokta:[4,3.6,4.6],kalkik:[6.4,4.8,5.4],sivri:[7.4,4.1,7],genis:[6,7,6]},pm=(i,t,e)=>{let[n,s,r]=im[e]||im.kucuk,o=e==="kalkik"?-9:-11;return n*Math.exp(-((i/s)**2)-((t-o)/r)**2)+n*.36*Math.exp(-((i/(s*.8))**2)-((t-o-11)/9)**2)},$s=(i,t,e,n,s)=>{let[r,o]=Li[e]||Li.oval,a=i/r,c=t/o,l;for(let f=0;f<7;f++){let u=Math.min(.995,Math.hypot(a,c)),h=u/(Math.hypot(a,c)||1);a*=h,c*=h,l=gh([a,c,Math.sqrt(Math.max(0,1-a*a-c*c))],e,n),a+=(i-l[0])/r,c+=(t-l[1])/o}return l[2]+(s?pm(i,t,s):0)};var Lo={TF:hm,TM:fm,LF:um,LM:dm,armP:am};function mm(i,t=0,e=null){let n=new Te,s=i.g==="e",r=s?fm:hm,o=am(s),a=s?dm:um,c=i.skin,l=t?.6:1,f=B=>Math.max(6,Math.round(B*l)),u=i.dress!=="yok"?i.dress:null,h=u?null:i.top,d=u?null:i.bottom,m=f(28),v=i.face.shape,g=(B,Y=0,at=0)=>{let[ft,ut,st]=gn(r,B);if(at&&B<264){let Z=Ct(264,196,B);ft=pt(s?30.4:32,29.4,Z),ut=pt(21.4,17.4,Z),st=-1.6}return{y:B,rx:ft+Y,rz:ut+Y,z:st,e:2.15}},p=(B=1)=>s?null:(Y,at)=>{let ft=Math.cos(at);if(ft>0&&Y[1]>326&&Y[1]<368){let ut=5.6*B*ft*(Math.exp(-(((Y[0]-11)/9)**2)-((Y[1]-346)/11)**2)+Math.exp(-(((Y[0]+11)/9)**2)-((Y[1]-346)/11)**2));Y[2]+=ut}return Y},A=(B,Y,at,ft={})=>{let ut=Math.max(5,Math.round(Math.abs(Y-B)/6)),st=typeof at=="function"?at:()=>at,Z=p(ft.bk===void 0?1:ft.bk);n.loft(yi(B,Y,ut).map(q=>g(q,st(q),ft.lo)),{seg:m,sub:1,w:ne,mat:$t,...ft,mod:(q,mt,yt,dt)=>{if(Z&&(q=Z(q,mt)),ft.wr&&!t){let it=ft.wr*Math.sin(mt*5+q[1]*.16)*Math.sin(q[1]*.21+mt*2);q[0]+=Math.sin(mt)*it,q[2]+=Math.cos(mt)*it}return ft.mod?ft.mod(q,mt,yt,dt):q}})},E=(B,Y,at,ft={})=>{let ut=typeof at=="function"?at:()=>at,st=ft.y0||372,Z=[],q=Math.max(4,Math.round((st-Y)/8));for(let mt of yi(st,Y,q)){let[yt,dt,it]=gn([...o].reverse(),mt),Qt=dt+ut(mt);Z.push({y:mt,x:B*yt,rx:Math.max(.5,Qt),rz:Math.max(.5,Qt*1.02),z:it})}n.loft(Z,{seg:f(16),sub:1,w:lm(B),...ft})},y=(B,Y,at,ft,ut={})=>{let st=typeof ft=="function"?ft:()=>ft,Z=Math.max(4,Math.round((Y-at)/11));n.loft(yi(Y,at,Z).map(q=>{let[mt,yt]=gn([...a].reverse(),q),dt=st(q);return{y:q,x:B*(ut.lx?ut.lx(q):14.2),z:q<120&&q>70?-1.2:-.5,rx:mt+dt,rz:yt+dt}}),{seg:f(18),sub:1,w:Ts(B),...ut,mod:ut.wr&&!t?(q,mt)=>{let yt=ut.wr*(.4+Ct(60,20,q[1])+Ct(20,0,Math.abs(q[1]-146))*.7+Ct(215,262,q[1])*.6)*Math.sin(q[1]*.42+mt*2+Math.sin(mt*3));return q[0]+=Math.sin(mt)*yt,q[2]+=Math.cos(mt)*yt,q}:null})},b=B=>{B(1),B(-1)},M=(B,Y,at,ft,ut={})=>{let st=ut.folds||0,Z=ut.amp||0,q=g(B,at,ut.lo),mt=ft*(ut.zr||.92);n.grid(f(st?Math.max(44,st*4):36),ut.nv||f(12),(yt,dt)=>{let it=ut.slit?.012+.5*Ct(.3,1,dt)*ut.slit:0,Qt=ut.slit?.42+it+yt*(2*Zt-2*it):(yt-.5)*2*Zt,H=pt(B,Y,dt),Fe=ut.curve?ut.curve(dt):Math.pow(dt,.75),wt=pt(q.rx,ft,Fe),Ht=pt(q.rz,mt,Fe);if(H>236&&!ut.lo){let Lt=g(Math.max(H,262),at+.6),Jt=Ct(236,258,H);wt=Math.max(wt,Lt.rx*Jt),Ht=Math.max(Ht,Lt.rz*Jt)}let kt=1+Z*Math.pow(dt,.8)*Math.cos(st*Qt+(ut.ph||0))+(ut.wob||0)*dt*Math.sin(3*Qt+1),_e=H;return ut.hem&&(_e+=ut.hem*dt*Math.cos(st*Qt)),ut.slope&&(_e+=dt*ut.slope(Qt)),[Math.sin(Qt)*wt*kt,_e,q.z+Math.cos(Qt)*Ht*kt]},{wrap:!ut.slit,out:yt=>[0,yt[1]+4,0],w:Xs(B),mat:$t,...ut})},x=(B,Y,at,ft=Mn,ut=2.6)=>{A(B-Y/2,B+Y/2,ut,{col:at,mat:ft,bk:0})},w=(B,Y,at,ft,ut,st=Ln,Z)=>n.ell([B,Y,at],[ft,ft,ft*.55],{nu:8,nv:6,col:ut,mat:st,w:Z||ne}),_=(B,Y,at)=>{let ft=g(Y,at),ut=he(B/ft.rx,-1,1),st=ft.z+ft.rz*Math.sqrt(1-ut*ut);return!s&&Y>326&&Y<368&&(st+=5.6*(Math.exp(-(((B-11)/9)**2)-((Y-346)/11)**2)+Math.exp(-(((B+11)/9)**2)-((Y-346)/11)**2))),st},T=(B,Y,at,ft,ut,st={})=>{let Z=g(B,Y),q=[];for(let mt=0;mt<20;mt++){let yt=mt/20*2*Zt;q.push([Math.sin(yt)*Z.rx,B+(st.dy?st.dy(yt):0),Z.z+Math.cos(yt)*Z.rz])}n.tube(q,at,{closed:!0,n:f(40),seg:8,col:ft,mat:ut,w:st.w||ne})},R=["etek","maxi","tul","tutu"].includes(d),k=u||R?400:{tisort:268,m_tisort:262,kazak:266,m_kazak:262,gomlek:s?262:270,m_gomlek:262,ceket:284,bluz:274,kapusonlu:260,m_kapson:260,askili:280,m_polo:264,m_forma:262,m_kolej:264,m_deri:276}[h]||400,N={etek:192,maxi:26,tul:215,tutu:262,sort:206,m_sort:172,prenses:30,yazlik:176,denizkizi:18,gece:22,parti:204,kaban:150,bale:262,abiye:14,gelinlik:12,simli:196,gokkusagi:30}[u||d]||30,X=B=>-3.4*Ct(N+6,N+22,B)*(u==="abiye"?Ct(200,240,B):1),O=["pantolon","kot","m_esofman","m_kargo","m_kot"].includes(d)||["tulum","salopet","m_takim","m_esofmant","m_smokin"].includes(u),V=["kazak","ceket","kapusonlu","m_kapson","m_kazak","m_kolej","m_deri","gomlek","m_gomlek"].includes(h)||["kaban","m_takim","m_esofmant","m_smokin"].includes(u);if(e){let B={bust:p,skB:R,HEM:k,longLeg:O,G:n,N:f,s:i,M:s,sk:c,shell:A,arm:E,leg:y,both:b,skirt:M,belt:x,btn:w,fz:_,ringN:T,prof:g,LOD:t,seg:m,AP:o,LG:a,TB:r,PR:e};return e.giysi&&sm(B,u,h,d),(i.acc||[]).forEach(Y=>rm(B,Y)),i.shoes==="paten"&&b(Y=>{let at=Y*14.5,ft=Bn(Y>0?13:16);n.box(at,15,9,8,2.4,36,{col:"#ffffff",mat:Ln,w:ft});for(let ut of[-4,6,14,24])n.add(new de(5.4,5.4,5,14),{at:[at,5.6,ut],rot:[0,0,Zt/2],col:"#ff8fc8",mat:Ln,w:ft})}),n}A(246,402,B=>-1.6*(1-Ct(288,300,B)),{col:c,mat:Kn}),n.ell([0,250,-1],[12,11,15],{col:c,mat:Kn,w:ne}),b(B=>{E(B,248,0,{col:c,mat:Kn,cap0:!0,cap1:!0});let Y=s?1.16:1,at=B*(s?54:49.5),ft=Bn(B>0?7:10);if(n.ell([at+B*.6,242.5,5.4],[4.3*Y,12*Y,6.8*Y],{col:c,mat:Kn,w:ft,nu:f(14),nv:f(10)}),t)n.ell([at-B*.6,231,7],[3*Y,9*Y,6*Y],{col:c,mat:Kn,w:ft,nu:8,nv:6});else{for(let ut=0;ut<4;ut++){let st=10.4-ut*3.3,Z=[13,15,14.4,11][ut]*Y;n.tube([[at+B*.6,238,st],[at+B*.2,232,st+.4],[at-B*1.6,238-Z,st+.9]],q=>2.05*Y*(1-.28*q)*(q>.93?.55:1),{seg:7,n:6,col:c,mat:Kn,w:ft}),n.ell([at-B*1.7,238-Z,st+.9],[1.25*Y,1.5*Y,1.25*Y],{nu:7,nv:5,col:s?c:Zn(c,"#ff6f9f",.5),mat:Ln,w:ft})}n.tube([[at-B*.4,247,9.5],[at-B*1.6,241,14],[at-B*2.4,234.5,15]],ut=>2.4*Y*(1-.25*ut),{seg:7,n:6,col:c,mat:Kn,w:ft}),n.ell([at-B*2.4,234.3,15],[1.8*Y,2*Y,1.8*Y],{nu:7,nv:5,col:c,mat:Kn,w:ft})}y(B,286,O?30:12,ut=>O?-2.4*Ct(24,40,ut):X(ut),{col:c,mat:Kn})});let $=(B,Y={})=>{let{off:at=0,len:ft=1,col:ut=c,mat:st=Kn,y:Z=0,h:q=1,toe:mt=1,lift:yt=0,zb:dt=-9.5}=Y,it=Bn(B>0?13:16),Qt=[[dt,.1,.1],[dt+.8,5,8],[-5,6.4,13.5],[0,6.7,15],[6,7,12],[13,7.8,8.4],[20,7.8*mt,6.6],[25.5,6.4*mt,5.2],[28.6,3.6*mt,3.4],[29.6,.1,.1]];n.grid(f(16),Qt.length-1,(H,Fe,wt,Ht)=>{let kt=H*2*Zt,[_e,Lt,Jt]=Qt[Ht],D=Lt?Lt+at*(Lt>.5?1:0):0,J=(Jt+at*.8*(Jt>.5?1:0))*q,P=J/2,C=yt*Ct(12,-6,_e);return[B*14.5+B*(_e>6?.8:0)+Math.cos(kt)*D,Z+C+Math.max(0,P+Math.sin(kt)*J*.5*(Math.sin(kt)<0,1)),(_e-1)*ft+(_e>0?at*.6:-at*.4)]},{wrap:!0,out:H=>[B*14.5,Z+5,H[2]],col:ut,mat:st,w:it})},F={bust:p,skB:R,HEM:k,longLeg:O,G:n,N:f,s:i,M:s,sk:c,shell:A,arm:E,leg:y,both:b,skirt:M,belt:x,btn:w,fz:_,ringN:T,prof:g,footG:$,LOD:t,seg:m,AP:o,LG:a,TB:r};(!i.shoes||i.shoes==="yok"||["sandalet","topuklu","babet","kristal"].includes(i.shoes))&&b(B=>{let Y={topuklu:16,kristal:16,sandalet:2.5}[i.shoes]||0;if($(B,{lift:Y*.9,y:Y?1:0}),!i.shoes||i.shoes==="yok")for(let at=0;at<5;at++)n.ell([B*(14.5+(-5+at*2.6)),2.6,28-Math.abs(at-1)*1.3-(at>2?1.4:0)],[1.6,1.7,2.2],{nu:7,nv:5,col:c,mat:Kn,w:Bn(B>0?13:16)})}),Ay(F),sm(F,u,h,d),Py(F),Iy(F);let K=n.p.length;if(ky(F),(i.acc||[]).some(B=>["sapka","kep","m_kep","bere","m_fotr"].includes(B))){let B=(Li[v]||Li.oval)[0];for(let Y=K;Y<n.p.length;Y+=3){let at=n.p[Y],ft=n.p[Y+1]-Ot,ut=n.p[Y+2]-2;if(ft>6){let st=Math.hypot(at/B,ft/51,ut/47),Z=pt(1.3,1.05,Ct(6,26,ft));if(st>Z){let q=Z/st;n.p[Y]=at*q,n.p[Y+1]=Ot+ft*q,n.p[Y+2]=2+ut*q}}}}for(let B of i.acc||[])rm(F,B);return n}function Ay({s:i,leg:t,both:e}){let n=i.socks;if(!n||n==="yok")return;let s=i.col.socks||"#ffffff",r={kisa:48,dizalti:128,dizustu:186,cizgili:118,kalpli:118,tayt:262}[n];r&&e(o=>t(o,r,8,1,{col:n==="cizgili"?(a,c)=>Math.floor(c*11)%2?jt(s,s==="#ffffff"?.62:1.5):s:n==="kalpli"?(a,c)=>(Math.floor(a*8)+Math.floor(c*10))%3?s:"#ff5fa2":s,mat:n==="tayt"?ve:$e}))}function sm(i,t,e,n){let{G:s,N:r,s:o,M:a,both:c,skirt:l,belt:f,btn:u,fz:h,ringN:d,prof:m,LOD:v,AP:g,skB:p,HEM:A,PR:E}=i,y=()=>{},b=E?y:i.shell,M=E?y:i.arm,x=E?y:i.leg,w=D=>p?Math.max(D,300):D,_=D=>1-Ct(A-15,A-5,D),T=o.col,R=D=>D.toLowerCase()==="#ffffff",k=(D,J=.72)=>jt(D,R(D)?.86:J),N=D=>R(D)?"#ff9ccf":"#ffffff",X=(D,J)=>(P,C,G,tt)=>0,O=E?y:(D,J,P,C=$t,G={})=>d(D,G.off===void 0?2:G.off,J,P,C,{dy:G.v?tt=>-G.v*Math.pow(Math.max(0,Math.cos(tt)),3):null}),V=(D,J=0)=>(P,C)=>{let G=Math.max(0,Math.cos(C)),tt=D-J*Math.pow(G,2.2);return P[1]>tt&&(P[1]=tt),P},$=(D,J,P,C,G,tt={})=>b(w(D),J,P,{col:C,mat:G,wr:tt.wr===void 0?.55:tt.wr,mod:tt.v?V(J,tt.v):tt.mod}),F=E?y:(D,J,P,C,G={})=>c(tt=>{M(tt,D,J,{col:P,mat:C,cap0:!0,mod:v||G.nw?null:(ot,rt)=>{let Et=.6*Math.sin(ot[1]*.33+rt*2)*Ct(372,340,ot[1]);return ot[0]+=Math.sin(rt)*Et,ot[2]+=Math.cos(rt)*Et,ot}}),G.cuff&&M(tt,D-(G.cl||5),ot=>(typeof J=="function"?J(D):J)*.55+.6,{col:G.cuff,mat:G.cm||C,y0:D+2}),G.hemr&&M(tt,D-1,(typeof J=="function"?J(D):J)+.5,{col:G.hemr,mat:C,y0:D+2.6})}),K=(D,J=7,P=1,C=$t)=>{for(let G of[-1,1])s.grid(8,3,(tt,ot)=>{let rt=G*(.12+tt*2.9),Et=m(382,2+ot*3.6*P);return[Math.sin(rt)*Et.rx*(1+.05*ot),384+(1-Math.cos(ot*1.6))*0+J*.55*Math.sin(ot*2.2)-ot*J*.75-(tt<.2?(1-tt*5)*ot*5:0),Et.z+Math.cos(rt)*Et.rz]},{col:D,mat:C,w:ne,out:()=>[0,380,0]})},B=(D,J,P=322,C=4.6)=>{for(let G of[-1,1]){let tt=[[G*5,384],[G*15,372],[G*18,356],[G*10,338],[G*1.5,P]],ot=[[G*4,384],[G*6,368],[G*5,352],[G*3,338],[G*1,P]];s.grid(4,14,(rt,Et)=>{let vt=Math.min(3.999,Et*4),At=Math.floor(vt),Ut=vt-At,xt=[pt(tt[At][0],tt[At+1][0],Ut),pt(tt[At][1],tt[At+1][1],Ut)],Pt=[pt(ot[At][0],ot[At+1][0],Ut),pt(ot[At][1],ot[At+1][1],Ut)],te=pt(Pt[0],xt[0],rt),Vt=pt(Pt[1],xt[1],rt);return[te,Vt,h(te,Math.min(Vt,376),C+rt*.6)+(Vt>376?-(Vt-376)*.7:0)]},{col:D,mat:J,w:ne,out:()=>[0,350,-20]})}},Y=(D,J,P,C,G,tt=.2)=>{let ot=i.bust(1);s.grid(r(34),Math.round((J-D)/6),(rt,Et)=>{let vt=pt(w(D),J,Et),At=Zt*tt*(.28+1.05*Et),Ut=At+rt*(2*Zt-2*At),xt=m(vt,P),Pt=[Math.sin(Ut)*xt.rx,vt,xt.z+Math.cos(Ut)*xt.rz];ot&&(Pt=ot(Pt,Ut));let te=.5*Math.sin(Ut*5+vt*.16);return Pt[0]+=Math.sin(Ut)*te,Pt[2]+=Math.cos(Ut)*te,Pt},{col:C,mat:G,w:ne,out:rt=>[0,rt[1],0]})},at=(D,J,P,C,G,tt=5)=>{s.grid(2,16,(ot,rt)=>{let Et=(ot-.5)*5,vt=pt(D,J,rt);return[Et,vt,h(Et,vt,P)+.35]},{col:C,mat:$t,w:ne,out:()=>[0,330,-20]});for(let ot=0;ot<tt;ot++){let rt=pt(D+6,J-5,ot/(tt-1));u(0,rt,h(0,rt,P)+.7,1.35,G,ws)}},ft=(D,J,P,C,G,tt,ot=$t)=>s.grid(5,4,(rt,Et)=>{let vt=D+(rt-.5)*P,At=J-Et*C+(Et>.8?Math.abs(rt-.5)*-2+1:0);return[vt,At,h(vt,At,G)+.7]},{col:tt,mat:ot,w:ne,out:()=>[0,J,-20]}),ut=(D,J,P)=>{let C=_n(7);for(let G=0;G<(v?D/3:D);G++)J(C,G,P)},st=(D,J,P,C,G=ve)=>{for(let tt of[-1,1])s.ell([D[0]+tt*J*.75,D[1]+J*.05,D[2]],[J*.8,J*.5,J*.32],{nu:10,nv:8,col:P,mat:G,w:C,rot:[0,0,tt*.25]}),s.tube([[D[0],D[1],D[2]],[D[0]+tt*J*.5,D[1]-J*.7,D[2]+J*.1],[D[0]+tt*J*.62,D[1]-J*1.5,D[2]]],ot=>[J*.2*(1+ot*.6),J*.07],{seg:6,n:6,col:P,mat:G,w:C});s.ell(D,[J*.24,J*.26,J*.3],{nu:8,nv:6,col:Z(P,.86),mat:G,w:C})},Z=(D,J)=>typeof D=="string"?jt(D,J):D,q=E?y:(D,J,P={})=>{let{y1:C=16,off:G=2.2,fl:tt=0,cuff:ot=null,wb:rt=null,wr:Et=.7}=P;b(246,P.rise||296,vt=>.3+(G-.3)*_(vt),{col:D,mat:J,bk:0}),s.ell([0,250,-1],[11,10+G*.6,15+G],{col:D,mat:J,w:ne}),c(vt=>{x(vt,287,C,At=>(.3+(G-.3)*_(At))*(1+.2*Ct(262,200,At))+tt*Ct(170,20,At)+2.4*Ct(60,34,At),{col:D,mat:J,wr:Et}),ot&&x(vt,C+4,C-3,G+tt+3.4,{col:ot,mat:P.cm||J})}),rt&&A>300&&f((P.rise||296)-3,6,rt,P.wm||J,G+.6)},mt=t||["crop","askili","bluz"].includes(e),yt=D=>{v||(c(J=>{s.tube(yi(258,22,12).map(P=>{let[C]=gn([...i.LG].reverse(),P);return[J*(14.2+C+2.7),P,-.5]}),.45,{seg:5,n:24,col:D,mat:$t,w:Ts(J)}),mt&&s.tube([[J*12,292,h(12,292,2.6)],[J*18,284,h(18,284,2.6)],[J*26,280,h(26,280,2.6)]],.45,{seg:5,n:10,col:D,mat:$t,w:ne})}),mt&&(s.tube([[0,292,h(0,292,2.6)],[0,274,h(0,274,2.6)]],.45,{seg:5,n:6,col:D,mat:$t,w:ne}),u(0,293,h(0,293,3),1.6,Ke,Oe)))},dt=T.bottom;switch(n){case"etek":l(302,192,2.6,46,{folds:12,amp:.05,col:dt,mat:$t}),f(300,7,k(dt),ve,3);break;case"pantolon":q(dt,$t,{off:2.6,fl:3,wb:k(dt)}),v||c(D=>s.tube(yi(250,22,10).map(J=>[D*14.2,J,gn([...i.LG].reverse(),J)[1]+3.4+Ct(170,20,J)*3]),.4,{seg:5,n:20,col:jt(dt,R(dt)?.9:.86),w:Ts(D)})),mt&&u(0,292,h(0,292,3.2),1.5,Ke,Oe);break;case"sort":q(dt,$t,{off:3,y1:206,fl:4,wb:k(dt)});break;case"maxi":l(304,26,2.6,50,{folds:16,amp:.05,col:(D,J)=>vh(dt,1-.12*J),nv:r(18),curve:D=>Math.pow(D,.9)}),f(302,6,k(dt),ve,3);break;case"kot":q(dt,ko,{off:1.7,fl:.6,wb:k(dt,.82),cuff:jt(dt,R(dt)?.93:1.35),wr:.6}),yt("#f0b45a");break;case"tul":for(let D=0;D<3;D++)l(302-D*1.5,206+D*18,2.5+D*.6,48+D*4-0,{folds:20+D*3,amp:.09,ph:D,hem:3,col:D%2?jt(dt,R(dt)?.94:1.25):jt(dt,R(dt)?1:1.45),mat:Dr});f(301,6,dt,ve,3.4);break;case"tutu":for(let D=0;D<4;D++)l(298-D*2.4,276-D*8,2+D*.4,62-D*5,{folds:24+D*4,amp:.07,ph:D*1.3,hem:5,col:jt(dt,R(dt)?1-.03*D:1.5-.13*D),mat:Dr,nv:r(8),zr:1,curve:J=>Math.pow(J,.62)});f(300,7,dt,ve,3);break;case"m_esofman":q(dt,$t,{off:3.2,fl:1.6,wb:k(dt),cuff:k(dt),y1:22}),c(D=>{for(let J of[0,2.6])s.tube(yi(258,26,12).map(P=>{let[C]=gn([...i.LG].reverse(),P);return[D*(14.2+C+3.8),P,-1.8+J]}),[.5,1],{seg:5,n:22,col:N(dt),w:Ts(D)});A>300&&s.tube([[D*2,294,h(2,294,4)],[D*3,284,h(3,284,4)+1.4],[D*3.6,276,h(3,276,4)+1]],.6,{seg:5,n:8,col:"#ffffff",w:ne})});break;case"m_kargo":q(dt,$t,{off:3.8,fl:2.4,wb:k(dt),cuff:k(dt,.86),wr:1}),c(D=>{s.box(D*28.6,176,0,5,28,20,{col:jt(dt,R(dt)?.95:.92),mat:$t,w:Ts(D)}),s.box(D*29.4,188,0,5,7,21.5,{col:k(dt,.84),mat:$t,w:Ts(D)}),u(D*32.2,186,0,1.4,Ke,Oe,Ts(D))});break;case"m_kot":q(dt,ko,{off:2.4,fl:1.2,wb:k(dt,.82),wr:.8}),yt("#f0b45a");break;case"m_sort":q(dt,$t,{off:3.6,y1:172,fl:2.4,wb:k(dt)}),A>300&&c(D=>s.tube([[D*2,294,h(2,294,4)],[D*3,282,h(3,282,4)+1.4]],.6,{seg:5,n:6,col:"#ffffff",w:ne}));break}let it=T.top,Qt=(D,J={})=>{let{y0:P=268,off:C=2.6,sl:G=332,so:tt=3.4,mat:ot=$t,v:rt=6,yN:Et=381}=J;$(P,Et,vt=>C+(vt<300&&!p?2.8*Ct(302,280,vt):0),D,ot,{v:rt}),G&&F(G,tt,D,ot,{hemr:J.nh?null:jt(D,R(D)?.95:.9)}),O(Et-.6,1.1,J.rib||jt(D,R(D)?.92:.84),$e,{v:rt*.98,off:C})},H=(D,J=$t)=>{s.tube([[-17,379,8],[-24,376,-4],[-18,374,-20],[0,373,-26],[18,374,-20],[24,376,-4],[17,379,8]],P=>[7.5*Math.sin(Zt*(.12+.76*P)),5.5*Math.sin(Zt*(.12+.76*P))],{n:r(28),seg:10,col:D,mat:J,w:()=>cm(2),up:[0,1,0]}),s.ell([0,366,-23],[17,14,8],{col:jt(D,.95),mat:J,w:Bn(2)});for(let P of[-1,1])s.tube([[P*7,373,h(7,372,3)],[P*8,360,h(8,360,5)],[P*7.4,346,h(7,346,5)+1]],.75,{seg:6,n:10,col:"#ffffff",mat:$t,w:ne}),s.ell([P*7.4,344.5,h(7,346,5)+1],[1,2.2,1],{nu:7,nv:5,col:as,mat:Oe,w:ne})},Fe=(D,J)=>s.grid(12,5,(P,C)=>{let G=pt(12,19,C),tt=(P-.5)*2*G,ot=pt(312,288,C);return[tt,ot,h(tt,ot,J)+1]},{col:D,mat:$t,w:ne,out:()=>[0,300,-20]});switch(e){case"tisort":Qt(it),v||Cy(s,0,346,h(0,346,3)+3.6,7,N(it),ne);break;case"m_tisort":Qt(it,{off:3,y0:262,sl:324,so:4}),ft(14,356,12,12,3.2,jt(it,R(it)?.95:.92));break;case"crop":Qt(it,{y0:322,off:2.2,sl:338,so:2.6,rib:k(it,.86)}),b(319,324,2.8,{col:k(it,.88),mat:$e,bk:.6});break;case"kazak":$(270,383,D=>4.8+1.4*Ct(300,280,D),it,$e,{v:3}),F(256,D=>4.8+1.6*Ct(300,262,D),it,$e,{cuff:k(it,.9),cm:$e}),p||b(264,274,5,{col:k(it,.9),mat:$e,bk:0}),O(384,3.2,k(it,.93),$e,{off:1.6});break;case"m_kazak":$(266,383,4.4,it,$e,{v:1}),F(256,D=>4+.8*Ct(300,262,D),it,$e,{cuff:k(it,.92),cm:$e}),p||b(260,269,4.2,{col:k(it,.92),mat:$e}),s.loft([{y:379,rx:17,rz:15.5,z:-1},{y:386,rx:14.6,rz:14.6},{y:392,rx:15.6,rz:15.6},{y:387,rx:17.4,rz:17.4}],{seg:r(24),sub:3,col:jt(it,R(it)?.97:1.06),mat:$e,w:ne});break;case"gomlek":case"m_gomlek":$(a?262:270,381,D=>2.6+(p?0:2.4)*Ct(302,280,D),it,$t,{v:4}),F(256,3.2,it,$t,{cuff:k(it,.93),cl:4}),K(jt(it,R(it)?.98:1.12)),at(p?306:300,376,2.8,jt(it,R(it)?.96:.93),R(it)?"#8b5cff":"#ffffff",6),a?ft(14,354,12,12,2.8,jt(it,R(it)?.95:.92)):O(379,.4,it);break;case"ceket":$(284,381,1.6,"#ffffff",$t,{v:7}),Y(272,379,4.6,it,$t,.26),F(256,4.6,it,$t,{cuff:k(it,.84),cl:3}),B(k(it,.84),ve,318,5.2);for(let D of p?[318,306]:[306,292])u(12,D,h(12,D,5.6),1.8,Ke,Oe);ft(-19,300,13,3.4,5,k(it,.8)),ft(19,300,13,3.4,5,k(it,.8));break;case"bluz":$(284,378,2.6,it,ve,{v:9}),F(336,D=>5+5*Math.sin(Zt*Ct(372,336,D)),it,ve,{cuff:k(it,.9)});for(let D=0;D<3;D++){let J=374-D*9,P=m(J,3);s.grid(r(60),3,(C,G)=>{let tt=(C-.5)*3.1,ot=1+.05*G*Math.cos(tt*22+D),rt=Math.sin(tt)*(P.rx+G*4)*ot,Et=J-G*9-3*Math.max(0,Math.cos(tt))**3+G*1.4*Math.cos(tt*22+D);return[rt*.92,Et,P.z+Math.cos(tt)*(P.rz+G*4.4+(a?0:3))*ot]},{col:jt(it,R(it)?1-.025*D:1.28-.1*D),mat:Dr,w:ne,out:()=>[0,J,0]})}p||l(300,270,2.8,39,{folds:18,amp:.06,col:it,mat:ve,nv:4});break;case"kapusonlu":case"m_kapson":$(264,382,5,it,$t,{v:2,wr:.9}),F(256,5,it,$t,{cuff:k(it,.84),cm:$e,cl:6}),p||b(258,268,4.6,{col:k(it,.84),mat:$e,bk:0}),H(it),p||Fe(jt(it,R(it)?.96:.93),5.4);break;case"askili":$(280,361,D=>2.2+(p?0:2.4)*Ct(302,284,D),it,$t,{mod:(D,J)=>{let P=Math.cos(J);return D[1]>350&&(D[1]=Math.min(D[1],354+7*Math.pow(Math.abs(P),1.5)*(P>0?1:.6)-(P>0?4*Math.exp(-((D[0]/9)**2)):0))),D}});for(let D of[-1,1])s.tube([[D*15,357,h(15,357,2.4)],[D*17,371,11],[D*17.6,378.5,-1],[D*17,370,-14],[D*15,356,-17.5]],[1.7,.7],{seg:6,n:18,col:it,w:ne});break;case"m_polo":Qt(it,{off:2.8,y0:264,sl:328,so:3.4}),K(k(it,.86),7,1),at(356,377,3,jt(it,R(it)?.95:.92),"#ffffff",2),c(D=>M(D,326,4,{y0:331,col:N(it),mat:$e}));break;case"m_forma":Qt(it,{off:3.4,y0:262,sl:322,so:4.6,mat:ve,v:9,rib:N(it)}),c(D=>{M(D,321,5.2,{y0:327,col:N(it),mat:ve})}),Ry(s,0,338,D=>h(0,D,3.6)+.9,N(it),ne);break;case"m_kolej":$(284,381,2,"#ffffff",$t,{v:5}),Y(266,381,5,it,$t,.1),F(260,5.6,R(it)?"#3b3b58":"#fbf6ee",Mn,{cuff:it,cm:$e,cl:7}),p||b(258,269,5,{col:(D,J)=>Math.floor(J*5)===2?N(it):it,mat:$e,hole:D=>Math.abs(D-.5)<.012}),O(382,2.6,it,$e,{off:4,v:3});for(let D=0;D<5;D++)u(3.6,pt(w(274),352,D/4),h(3,pt(w(274),352,D/4),5.4),1.5,as,Oe);s.box(-15,350,h(-15,350,5.4)+.3,10,12,1,{col:N(it),mat:$e,w:ne});break;case"m_deri":$(280,381,2,"#ffffff",$t,{v:5}),Y(270,380,5,it,Mn,.2),F(256,5.4,it,Mn,{cuff:k(it,.8),cl:4}),B(k(it,.86),Mn,330,5.8),s.tube(yi(274,330,6).map(D=>[4.5,D,h(4.5,D,5.6)]),.7,{seg:5,n:16,col:as,mat:Oe,w:ne}),s.tube([[10,344,h(10,344,5.8)],[20,334,h(20,334,5.8)]],.7,{seg:5,n:5,col:as,mat:Oe,w:ne}),p||f(272,5,k(it,.8),Mn,5.6);break}let wt=T.dress,Ht=(D,J,P={})=>$(D,J,P.off||2.3,P.col||wt,P.mat||ve,{wr:.25,v:P.v||0,mod:P.mod}),kt=(D,J=15,P=1.7)=>{if(!E)for(let C of[-1,1])s.tube([[C*J,356,h(J,356,2.6)],[C*(J+2),371,11],[C*(J+2.4),378.6,-1],[C*(J+2),370,-14],[C*J,356,-17.5]],[P,.7],{seg:6,n:18,col:D,mat:ve,w:ne})},_e=(D,J)=>{let P=Math.cos(J);return D[1]>348&&(D[1]=Math.min(D[1],352+9*Math.pow(Math.abs(P),1.2)*(P>0?1:.7)-(P>0?7*Math.exp(-((D[0]/6)**2)):0))),D},Lt=jt(wt,R(wt)?.95:1.35),Jt=k(wt,.78);switch(t){case"prenses":l(300,30,2.4,74,{folds:18,amp:.05,col:(D,J)=>Zn(wt,Lt,J*.6),mat:ve,nv:r(20),curve:D=>Math.pow(Math.sin(D*Zt/2),.72)});{let D=(J,P)=>{let C=(300-P)/270,G=Math.pow(Math.sin(C*Zt/2),.72),tt=1+.05*Math.pow(C,.8)*Math.cos(18*J),ot=m(300,2.4);return[Math.sin(J)*pt(ot.rx,74,G)*tt*1.02,P,ot.z+Math.cos(J)*pt(ot.rz,68,G)*tt*1.02]};for(let J=0;J<8;J++){let P=J/8*2*Zt;s.tube(yi(-.5,.5,10).map(C=>D(P+C*.785,104-20*Math.cos(C*Zt))),2.1,{seg:7,n:26,col:"#ffffff",mat:ve,w:Xs(300)}),st(D(P+.3927,106),6,Jt,Xs(300))}}Ht(296,364,{mod:_e}),F(338,D=>5+7*Math.sin(Zt*Ct(374,336,D)),Lt,ve,{cuff:wt}),f(302,7,Jt,ve,3),st([0,303,h(0,303,5)+1],7,Jt,ne),s.ell([0,357,h(0,357,3)+.6],[2.4,2.9,1.6],{nu:8,nv:6,col:"#ff5fa2",mat:ws,w:ne});break;case"yazlik":l(304,176,2.4,52,{folds:10,amp:.06,col:wt,mat:$t}),Ht(300,360,{mod:_e,mat:$t}),kt(wt),f(303,6,N(wt),ve,2.8),ut(46,(D,J)=>{let P=D()*2*Zt,C=.12+D()*.82,G=m(304,2.4),tt=Math.pow(C,.75),ot=1+.06*Math.pow(C,.8)*Math.cos(10*P),rt=Math.sin(P)*pt(G.rx,52,tt)*ot,Et=G.z+Math.cos(P)*pt(G.rz,47.8,tt)*ot,vt=pt(304,176,C);gm(s,[rt*1.012,vt,Et*1.012],3.1,P,J%3?"#ffffff":"#ffe066",J%3?"#ffd23f":"#ff8a5c",Xs(304))});break;case"denizkizi":b(200,300,D=>2.4,{col:wt,mat:Lr,bk:0,lo:1}),l(214,120,2.4,24,{lo:1,col:wt,mat:Lr,curve:D=>D,nv:r(12)}),s.grid(r(64),r(12),(D,J)=>{let P=(D-.5)*2*Zt,C=pt(23.6,62,Math.pow(J,1.5))*(1+.13*J*Math.cos(11*P));return[Math.sin(P)*C,pt(122,16,J)+4*J*Math.cos(11*P),Math.cos(P)*C*.94]},{wrap:!0,out:D=>[0,D[1]+8,0],col:(D,J)=>Zn(wt,Lt,J),mat:ve,w:Xs(285)}),Ht(296,362,{mod:_e,mat:Lr});break;case"gece":l(302,22,2.4,54,{folds:12,amp:.05,col:(D,J)=>Zn(wt,jt(wt,.45),J*.85),mat:ve,nv:r(20)}),Ht(298,364,{v:16,mat:ve}),kt(wt,14,2.4),f(303,5,Ke,Oe,2.8),ut(70,(D,J)=>{let P=D()*2*Zt,C=.08+.88*D(),G=m(302,2.4),tt=Math.pow(C,.75),ot=1+.05*Math.pow(C,.8)*Math.cos(12*P),rt=Math.sin(P)*pt(G.rx,54,tt)*ot,Et=G.z+Math.cos(P)*pt(G.rz,49.7,tt)*ot;Ha(s,[rt*1.012,pt(302,22,C),Et*1.012],1.4+D()*2,P,"#ffe9a8",Xs(302))});break;case"parti":l(302,204,2.4,56,{folds:14,amp:.08,col:wt,mat:ve,hem:2}),l(296,194,.6,54,{folds:20,amp:.1,col:"#ffffff",mat:Dr,ph:1,hem:2}),Ht(298,362,{mod:_e,mat:Lr}),kt(wt),f(303,8,Jt,ve,3),st([0,303,-h(0,303,3)-2],11,Jt,ne);break;case"tulum":q(wt,$t,{off:3,fl:5,rise:304}),$(296,381,2.8,wt,$t,{v:13}),F(330,3.6,wt,$t,{hemr:Jt}),f(302,7,Jt,Mn,3.6),s.box(0,302,h(0,302,4.4),8,6,1.4,{col:Ke,mat:Oe,w:ne}),K(Lt),at(308,364,3,Lt,"#ffffff",4);break;case"kaban":l(304,150,6.4,48,{folds:6,amp:.03,col:wt,mat:[.95,0,1],curve:D=>Math.pow(D,.9)}),$(298,381,6,wt,[.95,0,1],{v:3}),F(256,6.4,wt,[.95,0,1],{}),c(D=>{let[J]=gn([...g].reverse(),256);mh(s,[[D*J-9,256,4],[D*J,256,15],[D*J+9,256,4],[D*J,256,-7]],4.6,"#fffaf2",Bn(D>0?6:9),!0)}),mh(s,[[-19,376,6],[-23,379,-6],[-12,381,-18],[0,382,-20],[12,381,-18],[23,379,-6],[19,376,6],[9,368,19],[0,365,22],[-9,368,19]],7,"#fffaf2",Bn(2),!0),mh(s,yi(0,11,12).map(D=>{let J=D/12*2*Zt;return[Math.sin(J)*47,151,-1+Math.cos(J)*43]}),5,"#fffaf2",Xs(304),!0),f(304,8,Jt,Mn,7),s.box(0,304,h(0,304,8),9,8,1.6,{col:Ke,mat:Oe,w:ne});for(let D of[340,322])for(let J of[-6,6])u(J,D,h(J,D,6.4)+.4,2.1,Ke,Oe);break;case"bale":for(let D=0;D<5;D++)l(294-D*2,274-D*7,2+D*.3,68-D*6,{folds:26+D*3,amp:.06,ph:D*1.7,hem:4,col:jt(wt,R(wt)?1-.025*D:1.55-.13*D),mat:Dr,nv:r(8),zr:1,curve:J=>Math.pow(J,.6)});Ht(262,361,{mod:_e}),kt(wt,14,1.2),s.ell([0,353,h(0,353,3)+1.2],[2.2,2.8,1.5],{nu:8,nv:6,col:as,mat:ws,w:ne});break;case"salopet":$(312,381,1.6,"#ffffff",$t,{v:6}),F(332,3,"#ffffff",$t),O(380.4,1.1,"#ececf4",$e,{v:6,off:1.6}),q(wt,ko,{off:3.2,fl:1.6,rise:308,cuff:Lt}),s.grid(10,8,(D,J)=>{let P=pt(19,14.5,J),C=(D-.5)*2*P,G=pt(304,350,J);return[C,G,h(C,G,4)]},{col:wt,mat:ko,w:ne,out:()=>[0,330,-20]}),ft(0,340,15,16,5,k(wt,.86),ko);for(let D of[-1,1])s.tube([[D*12.5,348,h(12.5,348,4.6)],[D*16,371,13],[D*16.4,380,-1],[D*11,368,-16.5],[D*5,340,-22],[D*3,308,-20]],[2.5,.8],{seg:6,n:24,col:wt,mat:ko,w:ne}),u(D*12.5,347,h(12.5,347,5)+.6,2.1,Ke,Oe);yt("#f0b45a");break;case"abiye":l(304,14,2.4,46,{folds:9,amp:.05,col:wt,mat:[.28,0,1],nv:r(20),curve:D=>Math.pow(D,1.05),slit:1}),Ht(298,366,{mat:[.28,0,1],mod:(D,J)=>(D[1]>346&&(D[1]=Math.min(D[1],352+he((D[0]+24)/48)*22)),D)}),s.tube([[20,370,10],[21,378,-1],[19,370,-13]],[4.5,1.2],{seg:8,n:10,col:wt,mat:ve,w:ne}),f(303,4,Ke,Oe,2.8),s.ell([17,368,h(17,366,3)+1],[3.4,3.4,2],{nu:8,nv:6,col:as,mat:ws,w:ne});break;case"gelinlik":l(300,12,2.6,96,{folds:20,amp:.05,col:(D,J)=>Zn(wt,Lt,J*.5),mat:ve,nv:r(22),curve:D=>Math.pow(Math.sin(D*Zt/2),.7)}),l(299,60,3.4,88,{folds:24,amp:.05,col:Lt,mat:Dr,ph:1,nv:r(16),curve:D=>Math.pow(Math.sin(D*Zt/2),.7),hole:D=>Math.abs(D-.5)<.11});for(let[D,J]of[[14,95],[24,93.5]])s.tube(yi(0,99,99).map(P=>{let C=P/100*2*Zt,G=1+.05*Math.cos(20*C);return[Math.sin(C)*J*G*1.012,D,Math.cos(C)*J*.92*G*1.012]}),1.5,{closed:!0,n:r(200),seg:6,col:Ke,mat:Oe,w:Xs(300)});Ht(296,365,{mod:_e,mat:ve}),F(258,D=>1.6+7*Ct(350,372,D),Lt,Dr,{cuff:Ke,cm:Oe,cl:3,nw:1});for(let D of[-1,1])s.tube([[0,304,h(0,304,3)],[D*6,326,h(6,326,3)],[D*10,348,h(10,348,3)],[D*4,356,h(4,356,3)]],.9,{seg:6,n:16,col:Ke,mat:Oe,w:ne});f(303,5,Ke,Oe,3),s.ell([0,304,h(0,304,4)+1],[3.4,4,2],{nu:8,nv:6,col:"#e8406a",mat:ws,w:ne});break;case"simli":b(196,300,D=>2.6+2.4*Ct(250,196,D),{col:wt,mat:Lr,bk:0,lo:1}),Ht(296,374,{v:12,mat:Lr}),F(256,2.4,wt,Lr,{nw:1});break;case"gokkusagi":{let D=Ur["g:gokkusagi"];l(302,30,2.4,64,{folds:16,amp:.06,col:(J,P)=>uu(D,P),mat:ve,nv:r(24)}),Ht(298,364,{mod:_e,col:"#ffffff"}),F(340,J=>5+5*Math.sin(Zt*Ct(374,338,J)),"#ffffff",ve,{cuff:"#ff9ccf"}),f(303,7,"#ff8fc8",ve,3),st([0,304,h(0,304,5)+1],6,"#ff8fc8",ne);break}case"m_takim":case"m_smokin":{let D=t==="m_smokin",J=wt;if(q(J,ve,{off:3,fl:3,wr:.5}),$(286,382,2,"#ffffff",$t,{v:2}),Y(264,380,5,J,[.7,0,1],.24),F(257,5,J,[.7,0,1],{cuff:"#ffffff",cl:3}),K("#ffffff",6),B(D?"#17151f":k(J,.8),ve,318,5.8),D){st([0,378,14],5.4,"#17151f",ne);for(let P of[360,346,332])u(0,P,h(0,P,2.4)+.6,1.3,"#17151f",ws);s.grid(4,3,(P,C)=>{let G=14+P*7,tt=352+C*5+(P%.5?2:0);return[G,tt,h(G,tt,6)+.4]},{col:"#ffffff",w:ne,out:()=>[0,350,-20]}),u(1,312,h(1,312,5.4)+.6,1.8,"#17151f",ws)}else{let P=R(J)?"#8b5cff":"#e8406a";s.ell([0,377,14.4],[3.2,3.6,2.2],{nu:8,nv:6,col:P,mat:ve,w:ne}),s.tube([[0,374,h(0,372,3)],[0,352,h(0,352,3.4)],[0,322,h(0,322,3.8)]],C=>[2+2.3*C,.8],{seg:8,n:12,col:P,mat:ve,w:ne});for(let C of[312,298])u(1.4,C,h(1,C,5.4)+.6,1.8,k(J,.6),ws)}ft(-19,298,13,3,5.4,k(J,.82)),ft(19,298,13,3,5.4,k(J,.82));break}case"m_esofmant":{let D=N(wt);q(wt,$t,{off:3.4,fl:1.6,cuff:Jt,y1:22}),$(264,382,4.4,wt,$t,{v:2,wr:.8}),F(256,5,wt,$t,{cuff:Jt,cm:$e}),b(258,267,3.6,{col:Jt,mat:$e}),s.loft([{y:378,rx:17,rz:15.5,z:-1},{y:386,rx:15,rz:15},{y:391,rx:15.6,rz:15.6}],{seg:r(24),col:wt,mat:$t,w:ne}),s.tube(yi(270,384,9).map(J=>[0,J,(J>374?pt(h(0,374,4.6),16,(J-374)/10):h(0,J,4.6))+.4]),.8,{seg:5,n:26,col:as,mat:Oe,w:ne}),c(J=>{for(let P of[-1.8,1.8])s.tube(yi(258,26,12).map(C=>{let[G]=gn([...i.LG].reverse(),C);return[J*(14.2+G+4),C,P-1]}),[.5,1],{seg:5,n:22,col:D,w:Ts(J)}),s.tube(yi(364,262,9).map(C=>{let[G,tt,ot]=gn([...g].reverse(),C);return[J*(G+tt+5.2),C,ot+P]}),[.5,1],{seg:5,n:20,col:D,w:lm(J)})});break}}}var vh=(i,t)=>{let e=vi(i);return[e[0]*t,e[1]*t,e[2]*t]};function Cy(i,t,e,n,s,r,o){for(let a of[-1,1])i.ell([t+a*s*.36,e,n],[s*.42,s*.62,s*.2],{nu:10,nv:8,col:r,mat:ve,w:o,rot:[0,0,a*.6]})}function Ry(i,t,e,n,s,r){let o=(a,c,l,f)=>i.box(a,c,n(c),l,f,1,{col:s,mat:ve,w:r});o(-6,e,3.4,20),o(1,e,3.2,20),o(8.6,e,3.2,20),o(4.8,e+8.6,8,3.2),o(4.8,e-8.6,8,3.2)}function gm(i,t,e,n,s,r,o){for(let a=0;a<5;a++){let c=a*1.2566,l=Math.cos(c)*e*.62,f=Math.sin(c)*e*.62;i.ell([t[0]+l*Math.cos(n),t[1]+f,t[2]-l*Math.sin(n)],[e*.46,e*.46,e*.16],{nu:6,nv:4,col:s,mat:$t,w:o,rot:[0,n,0]})}i.ell([t[0]+Math.sin(n)*.4,t[1],t[2]+Math.cos(n)*.4],[e*.34,e*.34,e*.26],{nu:6,nv:4,col:r,mat:$t,w:o,rot:[0,n,0]})}function Ha(i,t,e,n,s,r){i.grid(10,1,(o,a)=>{let c=o*2*Zt+Zt/2,l=Math.round(o*10),f=a*(l%2?e*.42:e),u=Math.cos(c)*f;return[t[0]+u*Math.cos(n)+Math.sin(n)*(1-a)*.6,t[1]+Math.sin(c)*f,t[2]-u*Math.sin(n)+Math.cos(n)*(1-a)*.6]},{col:s,mat:s==="#ffffff"?$t:Oe,w:r,out:()=>[0,t[1],0]})}function mh(i,t,e,n,s,r){let o=new ys(t.map(l=>new W(...l)),r),a=Math.round(o.getLength()/(e*.62)),c=_n(5);for(let l=0;l<a;l++){let f=o.getPoint(l/a);i.ell([f.x+(c()-.5)*e*.3,f.y+(c()-.5)*e*.4,f.z+(c()-.5)*e*.3],[e*(.8+c()*.3),e*(.8+c()*.3),e*(.8+c()*.3)],{nu:7,nv:5,col:vh(n,.88+c()*.12),mat:[1,0,1],w:s})}}function Py({G:i,N:t,s:e,both:n,footG:s,leg:r,LOD:o,longLeg:a}){let c=e.shoes,l=e.col.shoes;if(!c||c==="yok")return;let f=l.toLowerCase()==="#ffffff",u=jt(l,f?.82:.68);n(h=>{let d=Bn(h>0?13:16),m=h*14.5,v=(p,A,E,y=Ln,b=-10,M=30,x=0)=>i.grid(t(26),3,(w,_)=>{let T=w*2*Zt,R=(b+M)/2-1,k=(M-b)/2,N=Math.sin(T),X=Math.cos(T),O=(X>0?8.2:6.8)+E,V=[0,p*.12,p,p][Math.round(_*3)],$=_>.9?.02:1;return[m+h*(X>0?.8:0)+Math.sign(N)*Math.pow(Math.abs(N),.8)*O*$,x+V,R+X*(k+E*.5)*$]},{wrap:!0,out:()=>[m,x+p/2,8],col:A,mat:y,w:d}),g=(p,A,E,y=$t)=>{if(v(5.4,A,1.9),s(h,{off:2,col:p,mat:y,y:3,h:1.08}),r(h,30,15,2.4,{col:p,mat:y}),a||r(h,33,28,3,{col:E,mat:$t}),i.ell([m+h*.8,6.5,24],[8,4.6,7.4],{col:A,mat:$t,w:d,nu:12,nv:8}),!o)for(let b=0;b<4;b++)i.tube([[m-4.6,17.6-b*1.7,8+b*3.4],[m,18.8-b*1.7,8.6+b*3.4],[m+4.6,17.6-b*1.7,8+b*3.4]],.85,{seg:5,n:6,col:"#ffffff",w:d});for(let b of[-1,1])i.tube([[m+b*7.6,9,-3],[m+b*9.2,11,4],[m+b*8.4,8,12]],[1.3,.6],{seg:5,n:8,col:E,mat:Ln,w:d})};switch(c){case"spor":g(l,"#ffffff",f?"#ff5fa2":"#ffffff");break;case"m_basket":g(l,"#ffffff",f?"#3b3b58":"#ffffff",Mn),a||(r(h,46,20,3,{col:l,mat:Mn}),r(h,49,44,3.4,{col:f?"#3b3b58":"#ffffff",mat:$t}));break;case"m_altinspor":g(Ke,"#ffffff","#fff3c4",[.28,.85,3]);break;case"bot":if(v(7,"#2c2430",2),s(h,{off:2.2,col:l,mat:Mn,y:4,h:1.12}),r(h,a?30:78,14,a?2.4:3.6,{col:l,mat:Mn}),a||r(h,82,73,4.4,{col:u,mat:$e}),!o&&!a)for(let p=0;p<5;p++)i.tube([[m-4,24+p*8,9.4-p*.3],[m,25+p*8,11.4-p*.3],[m+4,24+p*8,9.4-p*.3]],.8,{seg:5,n:6,col:"#ffffff",w:Ts(h)});break;case"babet":v(1.6,u,1.1),s(h,{off:1,col:l,mat:ve,h:.72}),i.ell([m+h*.8,8.6,20],[3.4,1.8,1.8],{col:u,mat:ve,w:d,nu:8,nv:6});break;case"topuklu":case"kristal":{let p=c==="kristal",A=p?"#bfe9ff":l,E=p?[.05,.1,3]:[.22,0,3];i.grid(t(14),8,(y,b)=>{let M=y*2*Zt,x=pt(-9,30,b),w=14.4*Ct(14,-7,x),_=pt(5.6,8.4,Ct(-9,14,x))*(x>25?Math.sqrt(Math.max(.02,1-((x-25)/5.4)**2)):1)+.9;return[m+h*(x>6?.8:0)+Math.cos(M)*_,Math.max(0,w+1.1+Math.sin(M)*1.3),x-1]},{wrap:!0,out:y=>[m,y[1],y[2]],col:A,mat:E,w:d}),s(h,{off:.9,lift:14.4,y:1,col:A,mat:E,h:.62}),i.tube([[m,15,-8.6],[m,8,-9.2],[m,0,-9.6]],y=>pt(3.6,1.3,Math.pow(y,.6)),{seg:8,n:8,col:A,mat:E,w:d}),p?i.ell([m+h*.8,8,22],[3,3,2.4],{col:"#ffffff",mat:[.02,0,3],w:d,nu:7,nv:5}):i.tube([[m-6,28,-1],[m,27,7.4],[m+6,28,-1],[m,29,-8]],.9,{closed:!0,seg:6,n:18,col:A,mat:E,w:d});break}case"sandalet":v(3.2,"#c79a6b",.8,$t);for(let p of[9,19])i.tube([[m-8,3,p],[m-5,11-p*.12,p],[m+h*.6,13.6-p*.26,p],[m+6,11-p*.12,p],[m+9,3,p]],[1.9,.7],{seg:6,n:12,col:l,mat:Mn,w:d});i.tube([[m-6,17,-3],[m,17,6.4],[m+6,17,-3],[m,18,-8]],[1.6,.6],{closed:!0,seg:6,n:18,col:l,mat:Mn,w:d});break;case"m_klasik":v(3.6,"#1d1820",1.2,Ln),i.box(m,2,-6,14,4,9,{col:"#1d1820",mat:Ln,w:d}),s(h,{off:1.5,col:l,mat:[.2,0,7],y:2.4,h:1,len:1.05}),r(h,20,12,1.8,{col:l,mat:[.2,0,7]});break;case"paten":i.box(m,15,9,8,2.4,36,{col:"#ffffff",mat:Ln,w:d});for(let p of[-4,6,14,24])for(let A of[0])i.add(new de(5.4,5.4,5,14),{at:[m,5.6,p],rot:[0,0,Zt/2],col:"#ff8fc8",mat:Ln,w:d});s(h,{off:2.2,col:l,mat:Mn,y:16,h:1.05}),r(h,66,26,4,{col:l,mat:Mn}),r(h,70,62,4.6,{col:u,mat:$t});break}})}function Iy({G:i,N:t,s:e,M:n,LOD:s}){let r=e.face,o=r.shape,a=r.extra||[],c=e.skin,l=Bn(4),f=s?28:64,u=s?20:46,h=A=>{let E=gh(A,o,n);return A[2]>.3&&(E[2]+=pm(E[0],E[1],r.nose)),[E[0],E[1]+Ot,E[2]+2]};i.grid(f,u,(A,E)=>{let y=(A-.5)*2*Zt,b=Zt*E;return h([Math.sin(b)*Math.sin(y),-Math.cos(b),Math.sin(b)*Math.cos(y)])},{wrap:!0,out:()=>[0,Ot,0],col:c,mat:Kn,w:l});for(let A of[-1,1]){let E=A*(Li[o]||Li.oval)[0]*.97;a.includes("elf")?i.tube([[E*.96,Ot-8,-2],[E+A*7,Ot+2,-5],[E+A*20,Ot+17,-11]],y=>[7.5*(1-y*.94),3*(1-y*.85)],{seg:8,n:10,col:c,mat:Kn,w:l,up:[0,0,1]}):(i.ell([E,Ot-5,-3],[4.2,10,6.6],{col:c,mat:Kn,w:l,nu:12,nv:9,rot:[0,A*.35,0]}),i.ell([E+A*2.6,Ot-4.6,-1.6],[2,6,3.6],{col:jt(c,.8),mat:Kn,w:l,nu:9,nv:7,rot:[0,A*.35,0]}))}let d=e.hair.c.startsWith("g:")?Ur[e.hair.c][0]:e.hair.c,m=["#f6e7a8","#e8c26a"].includes(d)?"#b98a3e":jt(d,.8),v=r.brow,g=r.eyes,p={ince:1.15,kalin:2.5,kavisli:1.45,duz:1.6}[v]||1.4;for(let A of[-1,1]){let E=(v==="duz"?[[10,17.6],[20,18.6],[31,17]]:v==="kavisli"?[[10,16.5],[21,23],[32,15]]:[[10,17],[20,20.6],[31,16]]).map(([y,b])=>{let M=A*y,x=b+1.5;return[M,Ot+x,$s(M,x,o,n)+2.3]});i.tube(E,y=>{let b=Math.sin(Zt*he(.14+y*.84));return[Math.max(.25,p*(1.1-.55*y)*b*(n?1.12:1)),.8]},{seg:7,n:12,col:m,mat:[.8,0,2],w:l,up:[0,0,1]})}if(a.includes("sakal")&&i.grid(t(72),t(26),(A,E)=>{let y=(A-.5)*2.9,b=pt(-10-9*Math.pow(Math.max(0,Math.cos(y)),2.2),-60,E),M=he(b/52,-1,.3),x=Math.sqrt(1-Math.min(.985,M*M)),w=h([x*Math.sin(y),M,x*Math.cos(y)]),_=Ct(0,.09,A)*Ct(1,.91,A),T=1+.062*_*Math.sin(Zt*Math.min(1,E*1.5+.02))*(1+.12*Math.sin(y*30));return[w[0]*T,Ot+(w[1]-Ot)*(1+.05*E*_),(w[2]-2)*T+2]},{col:jt(d,.8),mat:[.8,0,2],w:l,uv:[2,1],out:()=>[0,Ot,0],hole:(A,E)=>{let y=(A-.5)*2.9*44,b=pt(-19,-60,E)+27;return(y/14)**2+(b/6.5)**2<1}}),a.includes("biyik"))for(let A of[-1,1])i.tube([[0,Ot-20,$s(0,-20,o,n,r.nose)+2.6],[A*6,Ot-20.6,$s(6,-20,o,n)+3.4],[A*13,Ot-24,$s(13,-24,o,n)+2.6]],E=>[2.7*(1-.7*E),1.8*(1-.6*E)],{seg:8,n:8,col:jt(d,.8),mat:[.8,0,2],w:l,up:[0,0,1]})}function ky({G:i,N:t,s:e,M:n,LOD:s}){let r=e.hair.k;if(!r||r==="yok")return;let o=e.hair.c.startsWith("g:")?Ur[e.hair.c]:null,a=o?o[0]:e.hair.c,c=e.face.shape,l=(x,w,_)=>{let T=1-Ct(330,396,w);return[[4,1-T*.75],[2,T*.75]]},f=x=>o?uu(o,(505-x)/230):null,u=(x=1)=>(w,_,T)=>{if(o){let N=uu(o,(500-T[1])/220);return[N[0]*x,N[1]*x,N[2]*x]}let R=vi(a),k=x*(1+.16*Ct(470,340,T[1]));return[R[0]*k,R[1]*k,R[2]*k]},h=[.42,0,2],d=(x={})=>{let{fr:w=50,sd:_=88,bk:T=122,vol:R=.12,part:k=0,ridge:N=.012,low:X=1,vf:O=null}=x;i.grid(t(72),t(26),(V,$)=>{let F=(V-.5)*2*Zt,K=Math.pow(he((1+Math.cos(F))/2),2.6),B=Math.pow(he((1-Math.cos(F))/2),1.4),Y=(_*(1-K)*(1-B)+w*K+T*B)/((1-K)*(1-B)+K+B);Y+=k*18*Math.sin(F)*K;let at=$*Y*Zt/180,ft=[Math.sin(at)*Math.sin(F),Math.cos(at),Math.sin(at)*Math.cos(F)],ut=gh(ft,c,n),st=1-Math.pow($,7),Z=(R+(O?O(F,$):0))*st+.012;return Z+=N*Math.sin(F*19+$*5)*Math.sin(Zt*Math.min(1,$*1.3))*(s?0:1),[ut[0]*(1+Z),Ot+ut[1]*(1+Z),2+ut[2]*(1+Z)]},{wrap:!0,out:()=>[0,Ot,0],col:u(x.k||1),mat:h,w:l,uv:[2.2,1]})},m=(x,w,_,T={})=>i.tube(x.map(([R,k,N])=>[R,Ot+k,N+2]),R=>{let k=T.tip===0?1:Math.pow(Math.max(.02,1-Math.pow(R,T.pw||3.2)),.75)*(T.st===void 0?Ct(-.12,.14,R):pt(T.st,1,Ct(0,.3,R)));return[w*k,_*k]},{seg:T.seg||(s?6:9),n:T.n||(s?8:16),col:u(T.k||1),mat:h,w:T.w||l,up:T.up||[0,0,1],uv:[T.uv||.7,1]}),v=(Li[c]||Li.oval)[0]/46,g=(x=-10,w={})=>{let _=w.L||5,T=w.R||7,R=(k,N)=>{for(let X=0;X<N;X++){let O=(X+.5)/N,V=k>0?48*v:-48*v,$=pt(x+k*8,V,Math.pow(O,.8)),F=pt(w.y||20,-6,O),K=pt(x,$,.55);m([[x+k*2,52-O*1.5,14-O*8],[K,49-O*8,35-O*13],[pt(K,$,.75),34-O*8,45-O*17],[$*1.02,F,pt(44,22,O)]],7.4,3.4,{k:.92+.12*(X*7%3)/2,st:.6})}};R(1,T),R(-1,_)},p=(x,w,_={})=>{let T=_n(11);for(let R=0;R<(s?1:2);R++)for(let k=0;k<x;k++){let N=(k+.5*(R%2)+.25)/x,X=pt(-2.02,2.02,N)+Zt,O=Math.sin(X),V=Math.cos(X),$=(47-R*5)*v,F=_.wave||0,K=w+(T()-.5)*(_.jag||10)-(_.mid||0)*Math.pow(Math.abs(V),2),B=[[O*16,48,V*16],[O*$*.74,39,V*$*.76],[O*$*.97,20,V*$*1.02]],Y=_.m||5;for(let at=1;at<=Y;at++){let ft=at/Y,ut=pt(8,K,ft),st=1+(_.fl||.05)*ft,Z=F*Math.sin(ft*Zt*(_.wn||2.4)+k*.9+R)*ft,q=V<-.2?-3*Math.sin(ft*Zt):0,mt=O*($+2)*st+Math.cos(X)*Z,yt=V*($+2)*(1-.16*Ct(-20,-60,ut))+q+(_.zf||0)*ft;ut<-62&&(yt=Math.min(yt,V<0?-20:yt)),B.push([mt,ut,yt])}m(B,(_.w||11)*(1-R*.1),_.th||5,{pw:_.pw||4.5,k:.86+.2*T(),n:s?9:20})}},A=(x,w,_={})=>{i.grid(t(30),t(18),(T,R)=>{let k=T*2*Zt,N=R*Zt,X=1+.035*Math.sin(k*7+N*9)*(s?0:1);return[x[0]+Math.sin(N)*Math.sin(k)*w[0]*X,Ot+x[1]-Math.cos(N)*w[1]*X,2+x[2]+Math.sin(N)*Math.cos(k)*w[2]*X]},{wrap:!0,out:()=>[x[0],Ot+x[1],2+x[2]],col:u(_.k||1.02),mat:h,w:l,uv:[2,2]})},E=(x,w,_,T)=>{let R=[];for(let k=0;k<14;k++){let N=k/14*2*Zt;R.push(_==="y"?[x[0]+Math.cos(N)*w,Ot+x[1],2+x[2]+Math.sin(N)*w]:[x[0]+Math.cos(N)*w,Ot+x[1]+Math.sin(N)*w,2+x[2]])}i.tube(R,1.9,{closed:!0,n:24,seg:6,col:T||"#ff5fa2",mat:$t,w:l})},y=(x,w={})=>{let _=_n(w.seed||3);for(let T=0;T<x;T++){let R=(T+.5)/x,k=1-R*(w.low||1.25),N=T*2.39996,X=Math.sqrt(Math.max(0,1-k*k)),O=[X*Math.sin(N),k,X*Math.cos(N)];if(O[2]>.25&&k<(w.fy||.52)+Math.abs(O[0])*-.18||O[2]>-.05&&k<(w.sy===void 0?-.1:w.sy))continue;let V=gh(O,c,n),$=(w.vol||1.18)+.05*_(),F=(w.r||9)*(.8+_()*.4);i.ell([V[0]*$,Ot+V[1]*$,2+V[2]*$],[F,F,F],{nu:s?6:9,nv:s?5:7,col:u(.84+_()*.28),mat:h,w:l,uv:[.5,.5]})}},b=(x,w,_)=>{let T=new ys(x.map(k=>new W(k[0],Ot+k[1],k[2]+2)));for(let k=0;k<_;k++){let N=k/(_-1),X=T.getPoint(N),O=w*(1-.42*N),V=k%2?1:-1;i.ell([X.x+V*O*.34,X.y,X.z],[O*.78,O*.95,O*.74],{nu:10,nv:8,col:u(.92+.12*(k%2)),mat:h,w:l,rot:[0,0,V*.55],uv:[.6,.6]})}let R=T.getPoint(1);i.ell([R.x,R.y-2,R.z],[w*.5,2.4,w*.5],{nu:10,nv:6,col:"#ff5fa2",mat:$t,w:l}),m([[R.x,R.y-Ot-3,R.z-2],[R.x,R.y-Ot-10,R.z-2],[R.x,R.y-Ot-18,R.z-1]],w*.62,w*.5,{st:.5})},M=(x,w,_)=>{let T=Math.sqrt(Math.max(.03,1-(x/(48*v))**2-(w/49)**2)),R=Math.hypot(x/48,T,w/49)||1;return[x*(1+_/60),51*T+_,w*(1+_/60)]};switch(r){case"uzun":d({vol:.13}),p(15,-168,{w:12,jag:14,fl:.06,mid:14}),g(-8);break;case"dalgali":d({vol:.15}),p(14,-122,{wave:7,w:12.5,th:6,jag:14,fl:.18,wn:3}),g(-12);break;case"atkuyrugu":d({vol:.09,fr:46,sd:84}),g(-6,{L:3,R:4,y:26}),A([0,34,-46],[11,11,9]),E([0,34,-52],8,"z");{let x=_n(2);for(let w=0;w<9;w++){let _=w/9*2*Zt,T=Math.cos(_)*7,R=Math.sin(_)*5;m([[T*.6,34+R*.5,-52],[T*1.3,40+R,-70],[T*2,10,-82+R],[T*2.1,-50,-74+R],[T*1.2+(x()-.5)*8,-104-x()*14,-62]],8.5,6,{k:.88+.2*x(),pw:4})}}break;case"topuz":d({vol:.09,fr:46,sd:86}),g(-4,{L:3,R:3,y:28}),A([0,58,-10],[20,17,19]),E([0,46,-9],14,"y");break;case"ikitopuz":d({vol:.1,fr:48}),g(0,{L:5,R:5,y:24});for(let x of[-1,1])A([x*32,46,-6],[16,15,15]),E([x*28,38,-5],10,"y",(x>0,"#ff5fa2"));break;case"kivircik":d({vol:.12,k:.8,bk:128}),y(s?110:230,{r:10.5,vol:1.24,low:1.5,sy:-.55,fy:.5});{let x=_n(9);for(let w=0;w<(s?26:64);w++){let _=Zt+pt(-1.9,1.9,x()),T=-12-x()*52;i.ell([Math.sin(_)*(56+x()*9),Ot+T,2+Math.cos(_)*(50+x()*8)],[10.5,10.5,10.5],{nu:8,nv:6,col:u(.82+x()*.3),mat:h,w:l})}}break;case"kisa":d({vol:.14}),p(15,-44,{w:12.5,th:6,jag:3,fl:.12,m:4,pw:9}),g(-12,{y:16});break;case"orgu":d({vol:.1}),g(0,{L:5,R:5,y:22});for(let x of[-1,1])b([[x*44,-14,-10],[x*49,-40,-2],[x*42,-70,14],[x*36,-122,22]],11.5,12);break;case"yanorgu":d({vol:.12}),g(14,{L:8,R:4,y:20}),b([[34,-18,-26],[46,-42,-8],[38,-72,16],[30,-134,24]],13.5,13);break;case"prenses":d({vol:.17}),g(-10,{y:22}),p(14,-150,{wave:9,w:13,th:7,fl:.24,wn:3.4,jag:12}),E([0,40,-8],42,"y",Ke);break;case"m_kisa":d({vol:.075,fr:43,sd:76,bk:112,k:.9});for(let x=0;x<4;x++)for(let w=0;w<9;w++){let _=w/8-.5,T=_*72,R=30-x*17;m([M(T*.8,R-16,2.5),M(T*.92,R,6.5),M(T,R+13,x?4:2.4)],7.6,4.2,{st:.5,pw:2.6,k:.86+.2*((w*5+x*3)%4)/3})}break;case"m_yan":d({vol:.075,fr:43,sd:74,bk:110,k:.9});for(let x=0;x<9;x++){let w=pt(39,-26,x/8);m([M(-21,w*.92,2),M(-8,w,8.5-x*.4),M(12,w,9.5-x*.5),M(30,w*.94,6),M(41,w*.8,1.5)],7.8,5,{st:.55,pw:3,k:.86+.2*(x*5%4)/3})}for(let x=0;x<5;x++){let w=pt(34,-22,x/4);m([M(-21,w*.92,2),M(-31,w*.9,4),M(-41,w*.75,1)],7,3.6,{st:.55,k:.9+.1*(x%2)})}break;case"m_tepe":d({vol:.07,fr:44,sd:72,bk:108,k:.86});{let x=_n(4);for(let w=0;w<5;w++)for(let _=0;_<8;_++){let T=_/7-.5,R=T*54,k=29-w*12,N=(17-w*2.6)*(1-Math.abs(T)*.7);m([M(R,k,0),M(R*1.02,k+3,N*.7),M(R*.98+(x()-.5)*6,k-8,N+3)],7.4,5,{st:.75,pw:2.4,k:.84+.26*x()})}}break;case"m_kivircik":d({vol:.08,fr:44,sd:74,bk:110,k:.8}),y(s?70:150,{r:8,vol:1.15,low:1.02,fy:.56,sy:.16,seed:8});break;case"m_kazinmis":d({vol:.018,fr:43,sd:76,bk:112,ridge:0,k:.92});break;case"m_uzun":d({vol:.12,fr:46}),g(0,{L:4,R:4,y:4}),p(13,-72,{w:12,th:5.5,wave:3,jag:10,fl:.1});break;case"m_topuz":d({vol:.07,fr:44,sd:80}),A([0,48,-28],[14,13,13]),E([0,40,-24],10,"y","#3b3b58");for(let x=0;x<7;x++){let w=x/6-.5;m([[w*52,34-Math.abs(w)*20,38-Math.abs(w)*26],[w*46,52-Math.abs(w)*10,16],[w*18,48,-18]],6.4,3,{st:.7,tip:0})}break;default:d({vol:.13}),p(14,-110,{w:12}),g(-8)}}function rm({G:i,N:t,s:e,M:n,AP:s,fz:r,prof:o,skirt:a,LOD:c},l){let f=Bn(4),u=e.face.shape,h=(Li[u]||Li.oval)[0],d=["kivircik","prenses","m_kivircik"].includes(e.hair.k)?1.1:1,m=(M,x,w,_,T)=>i.ell([M,Ot+x,w],_,{w:f,...T}),v=(M,x,w,_,T,R=0,k=1)=>{let N=[];for(let O=0;O<=22;O++){let V=(O/22-.5)*Zt*2*k;N.push([Math.sin(V)*h*x,Ot+M+R*Math.cos(V),2+Math.cos(V)*47*x])}i.tube(k===1?N.slice(0,-1):N,w,{closed:k===1,n:t(48),seg:8,col:_,mat:T,w:f,up:[0,1,0]})},g=(M,x,w,_,T=2)=>{let R=[];for(let k=0;k<=16;k++){let N=(k/16-.5)*Zt*1.02;R.push([Math.sin(N)*h*1.15*d,Ot+Math.cos(N)*51*1.16*d+M,T])}i.tube(R,x,{n:t(36),seg:8,col:w,mat:_,w:f})},p=M=>M*(n?54:49.5),A=M=>Bn(M>0?7:10),E=(M,x,w,_)=>{for(let T of[-1,1]){let R=T*19,k=-1,N=$s(20.5,2,u,n)+9,X=M(T).map(([V,$])=>[R+V,Ot+k+$,N-Math.abs(R+V)*.09+(T*V>0?-T*V*.12:0)]);i.tube(X,1.4,{closed:!0,n:t(X.length*4),seg:7,col:w,mat:Ln,w:f});let O=X.length;i.grid(O*2,2,(V,$)=>{let F=V*O,K=Math.floor(F)%O,B=X[K],Y=X[(K+1)%O],at=F-Math.floor(F);return[pt(R,pt(B[0],Y[0],at),$),pt(Ot+k,pt(B[1],Y[1],at),$),N-Math.abs(R)*.09+(1-$)*1.2]},{col:x,mat:_,w:f,out:()=>[R,Ot,0]}),i.tube([[R+T*14,Ot+3,N-6],[T*h*1.04,Ot+2,14],[T*h*1.05,Ot-1,-6]],1.1,{seg:6,n:10,col:w,mat:Ln,w:f})}i.tube([[-6,Ot+2,$s(0,2,u,n)+9.4],[0,Ot+3.4,$s(0,2,u,n)+10.2],[6,Ot+2,$s(0,2,u,n)+9.4]],1.2,{seg:6,n:8,col:w,mat:Ln,w:f})},y=30*d,b=(M,x,w)=>{for(let _ of[-1,1])i.ell([M[0]+_*x*.8,M[1],M[2]],[x*.85,x*.62,x*.4],{nu:12,nv:9,col:w,mat:ve,w:f,rot:[0,0,_*.3]});i.ell(M,[x*.28,x*.32,x*.36],{nu:8,nv:6,col:jt(w,.8),mat:ve,w:f})};switch(l){case"tac":case"elmastac":{let M=l==="elmastac",x=M?as:Ke;for(let _=-3;_<=3;_++){let T=_*.29,R=15-Math.abs(_)*2.6+(M?3:0),k=Math.sin(T)*h*1,N=Math.cos(T)*34+4;i.add(new mn(4.6,R,4),{at:[k,Ot+46+R/2-Math.abs(_)*2.2,N-6],rot:[-.12,T,0],col:x,mat:Oe,w:f}),m(k,47+R-Math.abs(_)*2.2,N-6,[1.9,1.9,1.9],{nu:7,nv:5,col:M?"#dff6ff":_%2?"#ff5fa2":"#7ec8ff",mat:[.05,.1,3]})}let w=[];for(let _=0;_<=12;_++){let T=(_/12-.5)*2.4;w.push([Math.sin(T)*h,Ot+46-Math.abs(T)*5,Math.cos(T)*34-2])}i.tube(w,1.9,{n:26,seg:7,col:x,mat:Oe,w:f});break}case"fiyonk":b([24,Ot+50*d,12],14,"#ff5fa2");break;case"tokalar":for(let M of[-1,1])Ha(i,[M*36,Ot+30,34*d],6,M*.7,"#ffd23f",f),i.ell([M*39,Ot+18,30*d],[2,5,2],{nu:8,nv:6,col:"#ff5fa2",mat:ws,w:f,rot:[0,0,M*.5]});break;case"gozluk":E(M=>[[0,-12],[-9,-4],[-13,4],[-9,10],[-3,9],[0,6],[3,9],[9,10],[13,4],[9,-4]],"#ff5fa2","#ff2f86",[.08,.2,3]);break;case"yildizgozluk":E(M=>Array.from({length:10},(x,w)=>{let _=w*Zt/5+Zt/2,T=w%2?8:15;return[Math.cos(_)*T,Math.sin(_)*T]}),"#ffd23f","#ff9a3c",[.08,.3,3]);break;case"m_gozluk":E(M=>[[-13,7],[0,8.6],[13,7],[13,-3],[7,-10.5],[-7,-10.5],[-13,-3]],"#1b1824","#141019",[.04,.4,3]);break;case"kolye":case"m_zincir":case"m_altin":{let M=l==="kolye",x=M?21:34,w=M?1:1.2;for(let _=0;_<x;_++){let T=_/x*2*Zt,R=Math.cos(T),k=378-(R>0?(M?13:20)*R*R:-3*R),N=o(Math.min(376,k),M?1.8:3.4),X=Math.sin(T)*(M?13.5:15.5),O=R>0?Math.max(r(X,Math.min(372,k),M?3:4.4),12):-12;i.ell([X,k,O],M?[2,2,2]:[1.7*w,1.3,1.2],{nu:M?9:6,nv:M?7:5,col:M?"#fff6ee":l==="m_altin"?Ke:as,mat:M?[.12,.1,3]:Oe,w:ne})}l==="m_altin"&&i.add(new de(4.4,4.4,1.6,18),{at:[0,355,r(0,355,5)+1],rot:[Zt/2,0,0],col:Ke,mat:Oe,w:ne}),M&&i.ell([0,361.5,r(0,361,3)+1.4],[2.8,3.4,2],{nu:9,nv:7,col:"#ff9ccf",mat:[.06,.1,3],w:ne});break}case"kupe":for(let M of[-1,1])i.ell([M*(h+3),Ot-17,-1],[1.6,1.6,1.6],{nu:7,nv:5,col:Ke,mat:Oe,w:f}),i.add(new On(4.6,1,7,18),{at:[M*(h+3.4),Ot-23,-1],rot:[0,.5*M,0],col:Ke,mat:Oe,w:f});break;case"canta":case"kalpcanta":{let M=l==="canta"?"#ff8a5c":"#ff3d78",x=p(1)+4,w=Bn(7);if(i.tube([[x,238,14],[x+3,246,5],[x,238,-4]],1.2,{seg:6,n:12,col:Ke,mat:Oe,w}),l==="canta")i.box(x+2,222,5,9,25,33,{col:M,mat:Mn,w}),i.box(x+2.6,230,5,10.4,10,34,{col:jt(M,.84),mat:Mn,w}),i.box(x+8,226,5,1.4,4,6,{col:Ke,mat:Oe,w});else{for(let _ of[-1,1])i.ell([x+2,226,5+_*7],[4.6,13,10],{nu:14,nv:10,col:M,mat:[.16,0,7],w,rot:[_*-.6,0,0]});i.ell([x+7,227,5],[1.4,2.4,2.4],{nu:7,nv:5,col:Ke,mat:Oe,w})}i.tube([[x+1,234,18],[x+1,251,14],[x+1,257,5],[x+1,251,-4],[x+1,234,-8]],1.3,{seg:6,n:18,col:jt(M,.7),mat:Mn,w});break}case"sapka":case"m_fotr":{let M=l==="sapka",x=M?"#f3d9a0":"#4a4458",w=y+4,_=M?82:63;i.grid(t(44),5,(T,R)=>{let k=T*2*Zt,N=pt(46*d,_,R);return[Math.sin(k)*N,Ot+w+(M?-7:4)*R*R+(M?3*R*Math.sin(3*k):7*R*R*Math.abs(Math.sin(k))),Math.cos(k)*N]},{wrap:!0,col:(T,R)=>M?vh(x,.9+.1*Math.sin(R*40)):x,mat:M?$e:$t,w:f,out:()=>[0,Ot-60,0],flip:!1}),i.loft([{y:Ot+w-2,rx:50*d,rz:49*d},{y:Ot+w+14,rx:48*d,rz:46*d},{y:Ot+w+30,rx:41*d,rz:36*d},{y:Ot+w+(M?37:35),rx:26,rz:22}],{seg:t(32),cap1:!0,capH:.12,col:x,mat:M?$e:$t,w:f,mod:M?null:(T,R)=>(T[1]>Ot+w+24&&(T[1]-=6*Math.exp(-((T[0]/9)**2))),T)}),i.loft([{y:Ot+w,rx:51*d,rz:50*d},{y:Ot+w+9,rx:50*d,rz:48.4*d}],{seg:t(32),sub:1,col:M?"#ff5fa2":"#1d1828",mat:ve,w:f});break}case"kep":case"m_kep":{let M=l==="kep"?"#ff5fa2":"#3b3b58",x=y-4;i.grid(t(36),t(12),(w,_)=>{let T=(w-.5)*2*Zt,R=_*Zt/2;return[Math.sin(T)*Math.sin(R)*(h+7)*d,Ot+x+Math.cos(R)*34*d+(1-Math.cos(R))*0,1+Math.cos(T)*Math.sin(R)*53*d]},{wrap:!0,out:()=>[0,Ot,0],col:(w,_)=>Math.abs(w*6%1-.5)>.47?vh(M,.7):M,mat:$t,w:f}),i.grid(t(18),6,(w,_)=>{let T=(w-.5)*2.1;return[Math.sin(T)*(h+7)*(1+.06*_)*d,Ot+x+1-7*_*_+4*Math.cos(T)*(1-_)*0-3*_*Math.abs(Math.sin(T))*2,1+Math.cos(T)*(53*d+_*30)]},{col:jt(M,.84),mat:$t,w:f,out:()=>[0,Ot-40,30]}),m(0,x+34*d,1,[3,2,3],{nu:8,nv:6,col:jt(M,.8),mat:$t}),Ha(i,[0,Ot+x+16,52*d+.8],7,0,"#ffffff",f);break}case"bere":{let M="#8b5cff";i.grid(t(40),t(14),(x,w)=>{let _=(x-.5)*2*Zt,T=w*Zt/2;return[Math.sin(_)*Math.sin(T)*(h+9)*d,Ot+20+Math.cos(T)*46*d,1+Math.cos(_)*Math.sin(T)*54*d]},{wrap:!0,out:()=>[0,Ot,0],col:M,mat:$e,w:f}),i.loft([{y:Ot+13,rx:(h+10)*d,rz:55*d},{y:Ot+20,rx:(h+12)*d,rz:57*d},{y:Ot+28,rx:(h+10)*d,rz:55*d}],{seg:t(36),sub:3,col:jt(M,1.25),mat:$e,w:f}),mh(i,[[-4,Ot+74*d,0],[4,Ot+74*d,4],[4,Ot+80*d,-3],[-3,Ot+82*d,1]],9,"#ffffff",f,!0);break}case"cicektaci":{let M=_n(3),x=["#ff8fc8","#ffffff","#ffe066","#c78bff","#ff8a5c"];v(33,1.17*d,1.8,"#4c9a5a",$t,4);for(let w=0;w<13;w++){let _=w/13*2*Zt;gm(i,[Math.sin(_)*h*1.2*d,Ot+34+4*Math.cos(_),2+Math.cos(_)*56*d],7+M()*2,_,x[w%5],"#ffd23f",f)}break}case"kedikulak":g(0,1.9,nm,Ln);for(let M of[-1,1])i.add(new mn(12,22,4),{at:[M*28,Ot+62*d,2],rot:[0,Zt/4,-M*.42],s:[1,1,.5],col:nm,mat:$t,w:f}),i.add(new mn(7.4,15,4),{at:[M*28,Ot+60*d,5.4],rot:[0,Zt/4,-M*.42],s:[1,1,.4],col:"#ff9ccf",mat:$t,w:f});break;case"kulaklik":case"m_kulakm":{let M=l==="kulaklik"?"#ff5fa2":"#1d1b28",x=l==="kulaklik"?"#ffffff":Ke;g(3,3.2,M,Ln,-3);for(let w of[-1,1])m(w*(h+8)*d,-4,-3,[8,15,14],{col:M,mat:[.25,0,3]}),m(w*(h+14.5)*d,-4,-3,[2.6,9,8.6],{col:x,mat:l==="kulaklik"?Ln:Oe});break}case"atki":{let M="#e8406a",x=[];for(let w=0;w<18;w++){let _=w/18*2*Zt;x.push([Math.sin(_)*19,381+2*Math.cos(_*2),Math.cos(_)*17-1])}i.tube(x,[7,6],{closed:!0,n:t(40),seg:10,col:M,mat:$e,w:Bn(2)}),i.tube([[8,378,17],[12,362,r(12,362,7)+2],[13,336,r(13,336,7)+2],[13,300,r(13,300,7)+2]],[7.4,2],{seg:10,n:18,col:(w,_)=>_>.72&&Math.floor(_*22)%2?"#ffffff":M,mat:$e,w:ne});for(let w=0;w<5;w++)i.tube([[7.4+w*2.8,301,r(13,300,7)+2],[7.4+w*2.8,291,r(13,300,7)+2]],.9,{seg:5,n:3,col:M,mat:$t,w:ne});break}case"pelerin":i.grid(t(44),t(18),(M,x)=>{let w=Zt+(M-.5)*2.5,_=Math.pow(x,.7),T=pt(27,66,_)*(1+.07*x*Math.cos(w*9));return[Math.sin(w)*T,pt(376,60,x),Math.cos(w)*pt(17,46,_)*(1+.07*x*Math.cos(w*9))-3]},{col:(M,x)=>Zn("#e8406a","#a01d4d",x),mat:ve,w:(M,x,w)=>{let _=Ct(370,180,x);return[[2,1-_],[0,_*.7],[1,_*.3]]},out:M=>[0,M[1],0]}),i.ell([0,374,15],[4,4,2.4],{nu:10,nv:7,col:Ke,mat:Oe,w:ne}),i.tube([[-24,372,6],[-12,375,14],[0,374,15],[12,375,14],[24,372,6]],1.2,{seg:6,n:16,col:Ke,mat:Oe,w:ne});break;case"perikanat":for(let M of[-1,1])for(let[x,w,_,T]of[[92,40,.62,352],[64,30,-.5,338]])i.grid(12,14,(R,k)=>{let N=(R-.5)*2,X=w*Math.sin(Zt*Math.pow(k,.72))*.5,O=k*x,V=N*X;return[M*(5+O*Math.cos(_)-V*Math.sin(_)),T+O*Math.sin(_)+V*Math.cos(_),-24-10*k]},{col:(R,k)=>Zn("#e6d2ff","#9fe8ff",k),mat:[.08,.2,4],w:Bn(2)});break;case"mikrofon":{let M=p(-1),x=Bn(10);i.tube([[M,226,10],[M,240,12],[M,254,14]],w=>pt(1.8,2.6,w),{seg:9,n:8,col:"#22202c",mat:Ln,w:x}),i.ell([M,260,15],[5.4,6,5.4],{nu:12,nv:9,col:as,mat:[.4,.9,4],w:x});break}case"asa":{let M=p(-1),x=Bn(10);i.tube([[M,212,16],[M,240,8],[M,290,-4]],1.4,{seg:7,n:12,col:Ke,mat:Oe,w:x}),Ha(i,[M,294,-3.4],13,0,"#ffe066",x),Ha(i,[M,294,-5.6],13,Zt,"#ffe066",x);break}case"m_saat":{let[M]=gn([...s].reverse(),258),x=Bn(6);i.loft([{y:255,x:M,rx:8,rz:8,z:4},{y:260,x:M,rx:8.2,rz:8.2,z:4}],{seg:16,sub:1,col:"#2a2433",mat:Mn,w:x}),i.add(new de(5,5,2,18),{at:[M+8.4,257.5,4],rot:[0,0,Zt/2],col:Ke,mat:Oe,w:x}),i.add(new de(4,4,2.3,18),{at:[M+8.5,257.5,4],rot:[0,0,Zt/2],col:"#ffffff",mat:Ln,w:x});break}case"m_papyon":for(let M of[-1,1])i.ell([M*5.4,376,14.6],[5.4,3.8,2.2],{nu:10,nv:8,col:"#e8406a",mat:ve,w:ne,rot:[0,0,M*.2]});i.ell([0,376,15.4],[1.8,2.3,2],{nu:8,nv:6,col:"#a82450",mat:ve,w:ne});break}}var Ly=new Te().ell([0,0,0],[1,1,1],{nu:22,nv:16}),pS=(()=>{let i=Ly.build(),t=i.attributes.position,e=new Float32Array(t.count*2);for(let n=0;n<t.count;n++)e[n*2]=.5+t.getX(n)*.5,e[n*2+1]=.5+t.getY(n)*.5;return i.setAttribute("uv",new Re(e,2)),i})();var Am=new URL("insan/",document.baseURI).href,_i={ok:!1,max:1024,skin:2048},Dy={U2:Uint16Array,I2:Int16Array,U1:Uint8Array,I1:Int8Array,U4:Uint32Array,F4:Float32Array},yh=new Map,ls=new Map,du=new Map;function Uy(i){let t=em(new Uint8Array(i)),e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),s=t.buffer,r=t.byteOffset+4+e,o={h:n};for(let[a,c,l,f]of n.a){let u=Dy[c];o[a]=(r+l)%u.BYTES_PER_ELEMENT?new u(s.slice(r+l,r+l+f*u.BYTES_PER_ELEMENT)):new u(s,r+l,f)}return o}var Cm=(i,t)=>{let e=du.get(i);return e||(e=t().catch(n=>{throw du.delete(i),n}),du.set(i,e)),e},mu=i=>Cm("b:"+i,async()=>{let t=await fetch(Am+i+".bin?v="+(window.G3V||1));if(!t.ok)throw Error(i);let e=Uy(await t.arrayBuffer());return yh.set(i,e),e}),gu=(i,t={})=>Cm("t:"+i,async()=>{let e=new Image;e.src=Am+i+".webp?v="+(window.G3V||1),await e.decode();let n=e,s=t.raw?9999:/^ten/.test(i)?_i.skin:/^sac_/.test(i)?Math.max(512,_i.max):_i.max;if(e.width>s){let o=document.createElement("canvas");o.width=o.height=s,o.getContext("2d").drawImage(e,0,0,s,s),n=o}let r=new Fn(n);return r.colorSpace=/^n_/.test(i)?Yi:xn,r.anisotropy=4,r.needsUpdate=!0,r.wrapS=r.wrapT=ao,ls.set(i,r),r}),De,Zs,Xa={},zy;async function Ya(){let[i,t,e,n]=await Promise.all([mu("govde"),mu("hareket"),gu("maske1",{raw:1}),gu("maske2",{raw:1})]);De=i,Zs=t,zy=i.h.n;let s=(r,o)=>{let a=document.createElement("canvas"),c=r.image,l=a.width=a.height=c.width,f=a.getContext("2d",{willReadFrequently:!0});f.drawImage(c,0,0);let u=f.getImageData(0,0,l,l);o.forEach((h,d)=>{let m=document.createElement("canvas");m.width=m.height=l;let v=m.getContext("2d"),g=v.createImageData(l,l);for(let p=0;p<l*l;p++)g.data[p*4+3]=u.data[p*4+d];v.putImageData(g,0,0),Xa[h]=m})};s(e,["dudak","far","al"]),s(n,["sakal","biyik","cil"]);for(let r of["k","e"]){let o=r==="k"?De.pk:De.pe,a=new Float32Array(o.length);for(let l=0;l<o.length;l++)a[l]=o[l]/1800;De["P"+r]=a;let c=De.h.K[r];c.J=De.h.J[r],c.R=c.q.map(l=>new ae().makeRotationFromQuaternion(new Nn(...l))),c.ia=c.C.map((l,f)=>{let u=c.J[f];return c.R[f].clone().multiply(new ae().makeTranslation(-u[0]*.1,-u[1]*.1,-u[2]*.1))}),c.ic=c.C.map(l=>new ae().makeTranslation(-l[0]*.1,-l[1]*.1,-l[2]*.1))}Zs.k={};for(let r in Zs.h.klip){let[o,a,c,l]=Zs.h.klip[r];Zs.k[r]={n:o,fps:a,sp:Math.abs(c),fz:l||0,q:Zs["q_"+r],p:Zs["p_"+r],d:o/a}}_i.ok=!0}var Rm={k:{cr:238,hip:262,bel:314,bust:372,arm:392,sh:414,nk:428,knee:148,ank:21,saat:260},e:{cr:264,hip:290,bel:332,bust:398,arm:418,sh:444,nk:458,knee:157,ank:22,saat:274}},Pm={uzun:"hair_01",dalgali:"long01",atkuyrugu:"ponytail01",topuz:"rehmanpolanski_hair_bun_brown",kivircik:"afro01",kisa:"blunt_bob",orgu:"elvs_double_mh_braid",ikitopuz:"elvs_reverse_french_braid_bun",prenses:"curled_under_bob_with_bangs",yanorgu:"braid01",m_kisa:"short02",m_yan:"short01",m_tepe:"hair_02",m_kivircik:"afro01",m_kazinmis:"short04",m_uzun:"short03",m_topuz:"rehmanpolanski_hair_bun_brown",m_yanlar:"short03"},Ks=i=>/^#fff(fff)?$/i.test(i),Ny=(i,t=.72)=>jt(i,Ks(i)?.88:t),vm={bluz:1,kapusonlu:1,m_kapson:1,m_polo:1,m_forma:1},xm={etek:1,maxi:1,tul:1,tutu:1,m_kargo:1},Fy={prenses:1,gece:1,bale:1,gelinlik:1};function Mu(i){let t=i.g==="e",e=t?"e":"k",n=Rm[e],s=i.col,r=i.dress&&i.dress!=="yok"?i.dress:null,o=[],a=t?"E":"K",c=0,l=(b,M)=>o.push({p:b,ty:1,off:0,c:"#ffffff",...M}),f=b=>(.34-b)*46,u=(b,M)=>l("tayt",{clip:b,sm:2,off:.035,...M}),h=(b,M,x=22)=>(w,_,T)=>{let R=T>0?b:M;return n.bust+R+Math.pow(Math.abs(w)/x,4)*46-_},d=(b,M,x,w,_=34)=>(T,R,k,N)=>Math.min(R-b,h(M,x,w)(T,R,k),f(N),R>n.arm-12?_+Math.max(0,n.arm+10-R)*.8-Math.abs(T):9),m=(b,M=10)=>(x,w,_,T)=>Math.min(w-b,n.bust+M+4*Math.pow(Math.abs(x)/20,1.4)*(_>0?1:.2)-(_>0?5*Math.exp(-((x/7)**2)):0)-w,f(T)),v=(b,M={})=>t?l("tisort2E",{n:"n_tisort2E",c:b,...M}):l("tisortK",{n:"n_tisortK",c:b,...M}),g=(b,M={})=>l("uzunE",{n:"n_uzunE",c:b,...M}),p=(b,M={})=>t?l("ceketAltE",{c:b,ty:1,n:"n_ceketE",ns:.4,...M}):l("ceketAltK",{c:b,n:"n_ceketK",ns:.4,...M});if(r){let b=s.dress;switch(r){case"yazlik":l("dantel",{d:"d_dantel",c:b,cut:1});break;case"denizkizi":l("kuyruk",{c:b,ty:4});break;case"parti":l("straplez",{d:"d_straplez",c:b,cut:1});break;case"abiye":l("halter",{c:b,ty:9,d:"d_halter"});break;case"simli":l("kesik",{c:b,ty:4});break;case"gokkusagi":l("kat",{d:"d_kat",c:"#ffffff",grad:"g:gokkusagi"});break;case"prenses":case"gelinlik":u(m(n.bel-14,14),{c:b,ty:9});break;case"gece":u(d(n.bel-14,6,2,16),{c:b,ty:9});break;case"bale":u((M,x,w,_)=>Math.min(x-(n.cr-6+Math.max(0,Math.abs(M)-9)*.95),n.bust+12+Math.pow(Math.abs(M)/19,4)*46-x,f(_),x>n.arm-12?31+Math.max(0,n.arm+10-x)*.8-Math.abs(M):9),{c:b,ty:9}),u((M,x)=>n.hip+10-x,{c:"#ffe3ea",off:.012,ty:8,sm:0});break;case"tulum":p(b),l(t?"gomlekE":"bluzK",{n:t?"n_gomlekE":"n_bluzK",c:b});break;case"kaban":l("parkaE",{n:"n_parkaE",d:"d_parkaE",c:b,off:.05,ty:1}),l("kotK",{n:"n_tisortK",d:"d_kotK",c:"#6d86a8",ty:5}),g("#fbf6ee",{ty:6,off:-.02});break;case"salopet":l("salopetIc",{n:"n_salopet",c:"#fbfbfd"}),l("salopet",{n:"n_salopet",d:"d_salopet",c:b,ty:5});break;case"m_takim":l("ceketAltE",{n:"n_ceketE",d:"d_ceketE",c:b}),l("ceketIcE",{d:"c_ceketE",c:"#ffffff"}),l("ceketE",{n:"n_ceketE",d:"d_ceketE",c:b});break;case"m_smokin":l("smokinAltE",{n:"n_smokinE",c:"#1b1a22"}),l("smokinIcE",{d:"c_smokinE"}),l("smokinE",{n:"n_smokinE",d:"c_smokinE",c:Ks(b)?"#ffffff":b});break;case"m_esofmant":p(b,{ns:.2,st:Ks(b)?"#ff9ccf":"#ffffff"}),g(b,{off:.03,st:Ks(b)?"#ff9ccf":"#ffffff"});break;default:l("sade",{c:b,d:"d_sade"})}}else{let b=s.top,M=s.bottom,x={etek:1,maxi:1,tul:1,tutu:1}[i.bottom];switch(i.bottom){case"pantolon":p(M);break;case"sort":l("sortK",{n:"n_sortK",d:"d_sortK",c:M,ty:5,off:.03});break;case"kot":l("kotK",{n:"n_tisortK",d:"d_kotK",c:M,ty:5,off:.03});break;case"m_esofman":p(M,{ns:.2,st:Ks(M)?"#ff9ccf":"#ffffff"});break;case"m_kargo":l("kotE",{n:"n_uzunE",c:M,off:.03});break;case"m_kot":l("kotE",{n:"n_uzunE",d:"d_kotE",c:M,ty:5});break;case"m_sort":l("ceketAltE",{c:M,off:.05,clip:(_,T)=>T-(n.knee+18)});break;case"tutu":case"tul":case"etek":case"maxi":u((_,T,R,k)=>Math.min(T-(n.cr-6+Math.max(0,Math.abs(_)-9)*.6),n.bel-4-T,f(k)),{c:Ny(M,.9),ty:1,off:.02});break}let w=x?{off:-.012}:{};switch(i.top){case"crop":l("cropK",{n:"n_cropK",c:b});break;case"kazak":g(b,{ty:6,off:.05});break;case"gomlek":l("bluzK",{n:"n_bluzK",c:b});break;case"ceket":l("ceketIcK",{d:"c_ceketK"}),l("ceketK",{n:"n_ceketK",d:"d_ceketK",c:b});break;case"bluz":l("bluzK",{n:"n_bluzK",c:b,ty:9});break;case"kapusonlu":case"m_kapson":g(b,{off:.085});break;case"askili":u(d(n.hip+4,10,4,20),{c:b,off:.045,ty:1});break;case"m_polo":l("tisortE",{n:"n_tisortE",c:b});break;case"m_gomlek":l("gomlekE",{n:"n_gomlekE",c:b});break;case"m_forma":v(b,{ty:9,off:.03});break;case"m_kazak":g(b,{ty:6,off:.035}),u((_,T,R,k)=>Math.min(T-(n.nk-14),n.nk+12-T,f(k)),{c:b,ty:6,off:.09,sm:0});break;case"m_kolej":g(b,{off:.08,ko:Ks(b)?"#3b3b58":"#f4ead8"});break;case"m_deri":l("tisortE",{n:"n_tisortE",c:"#f6f6f8",off:-.02}),l("parkaE",{n:"n_parkaE",c:b,ty:7,d:"d_parkaE"});break;default:v(b)}}let A=i.socks;if(A&&A!=="yok"){let b={kisa:44,dizalti:128,dizustu:186,cizgili:118,kalpli:118,tayt:n.hip+14}[A]||44,M=s.socks||"#ffffff";{let x=i.shoes&&!["yok","sandalet","babet","topuklu","kristal"].includes(i.shoes)?24:-99;u((w,_,T,R)=>Math.min(b-_,f(R),_-x),{c:M,off:A==="tayt"?.012:.022,sm:0,ty:A==="tayt"?1:6,cz:A==="cizgili"?1:0})}}let E=s.shoes,y=(b,M,x)=>(x<-4?pt(8,17,Ct(-4,-12,x)):pt(8,36,Ct(30,43,x)))-M;switch(i.shoes){case"spor":l("ayak2",{so:1,d:"c_ayak2c",c:Ks(E)?"#ffffff":jt(E,1.15),ty:0,r:.55});break;case"paten":l("ayak2",{so:1,d:"c_ayak2c",c:E,ty:0,r:.45}),c=0;break;case"m_basket":l("ayak2",{so:1,d:"c_ayak2c",c:E,ty:0,r:.45}),u((b,M)=>Math.min(M-14,44-M),{c:E,ty:7,off:.075,sm:0});break;case"m_altinspor":l("ayak2",{so:1,d:"c_ayak2c",c:"#ffc848",ty:0,r:.25,m:.75});break;case"m_klasik":l("ayak1",{d:"c_ayak1",n:"n_ayak1",c:Ks(E)?"#ffffff":Im(E,"#ffffff",.35),ty:0,r:.32});break;case"bot":l("ayak3",{c:E,ty:7}),u((b,M)=>Math.min(M-12,92-M),{c:E,ty:7,off:.085,sm:1});break;case"babet":u(y,{c:E,ty:7,off:.03,sm:0,ta:1});break;case"topuklu":case"kristal":c=.52,u(y,{c:i.shoes==="kristal"?"#cfeeff":E,ty:i.shoes==="kristal"?10:7,off:.03,sm:0,ta:2});break;case"sandalet":u((b,M,x)=>Math.max(2-M,Math.min(5-Math.abs(x-30),40-M),Math.min(3.4-Math.abs(M-27),30-x)),{c:E,ty:7,off:.03,sm:0,ta:1});break}return{o,heel:c,L:n,g:e}}var Im=(i,t,e)=>"#"+[1,3,5].map(n=>Math.round(pt(parseInt(i.slice(n,n+2),16),parseInt(t.slice(n,n+2),16),e)).toString(16).padStart(2,"0")).join(""),km={ince:"kas3",kalin:"kas2",kavisli:"kas1",duz:"kas4"},Lm={"#5b3a29":0,"#2e7dd7":1,"#3a9d5d":2,"#8a5cc7":3,"#2b2b2b":4};function bu(i,t,e){let n=new Set,s=new Set,r=Fm(i.skin);for(let l of e.o)n.add("p_"+l.p),!t&&l.n&&s.add(l.n),l.d&&s.add(l.d);let o=i.g==="e";s.add("ten"+(o?"E":"K")+(r?"x":"")+(t?"_k":"")),n.add("p_goz"),s.add("goz"+(Lm[i.mk&&i.mk.eye]??0)),t&&n.add("p_dusuk"+(o?"E":"K"));let a=Pm[i.hair.k]||"long01";i.hair.k!=="yok"&&(n.add("p_sac_"+a),s.add("sac_"+a));let c=km[i.face&&i.face.brow]||"kas1";return n.add("p_"+c),s.add(c),(!t||o===!1)&&(n.add("p_kirpik"),s.add("kirpik")),t||(n.add("p_dis"),s.add("c_dis"),n.add("p_dil"),s.add("c_dil")),{b:[...n],t:[...s]}}var Dm=i=>i.b.every(t=>yh.has(t))&&i.t.every(t=>ls.has(t)),Um=i=>Promise.all([...i.b.map(mu),...i.t.map(t=>gu(t))]),zm=(i,t)=>_i.ok&&Dm(bu(i,t,Mu(i))),Nm=(i,t)=>Um(bu(i,t,Mu(i))),Fm=i=>{let t=vi(i||"#f6c9a8");return t[0]*.3+t[1]*.6+t[2]*.1<.2},Oy=`float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec3 pN(vec3 p,vec3 n,float h){vec3 sx=dFdx(p),sy=dFdy(p),r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-g);}
`;function Su(i,t){return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vOP;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vOP=position*300.;`);let n="",s="",r="",o="";t===-1?(s="float po=n2(vOP.xy*3.1+vOP.z*2.3)*.6+n2(vOP.yz*6.3+vOP.x)*.4;normal=pN(-vViewPosition,normal,po*.00016*lod);",o="roughnessFactor*=mix(.86,1.12,n2(vOP.xy*.5+vOP.z*.4));",r="float nd=clamp(dot(normal,normalize(vViewPosition)),0.,1.),rm=pow(1.-nd,2.6);float lm=clamp(dot(ambientLightColor,vec3(.4)),0.,1.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(.30,.085,.05)*(.35+1.1*rm)*lm;"):t===2?(n="float st=.80+.30*n2(vec2(vMapUv.x*210.,vMapUv.y*5.));diffuseColor.rgb*=st;",r="vec3 Vw=normalize(vViewPosition);vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 tn=normalize(up-normal*dot(up,normal)+1e-4);vec3 hv=normalize(Vw+normalize(up*.9+vec3(.2,0.,.5)));float th=dot(tn,hv+normal*(st-.95)*.7);float sp=pow(max(0.,sqrt(max(0.,1.-th*th))),46.);float lm=clamp(dot(ambientLightColor,vec3(.4)),0.,1.);totalEmissiveRadiance+=(diffuseColor.rgb*1.2+.008)*sp*.36*lm+diffuseColor.rgb*pow(1.-clamp(dot(normal,Vw),0.,1.),3.)*.35*lm;"):t===1?(n="float w=sin(vOP.x*7.4+vOP.z*7.4)*sin(vOP.y*7.4);diffuseColor.rgb*=1.+.05*w*lod+.09*(n2(vOP.xy*.10+vOP.z*.1)-.5);",s="normal=pN(-vViewPosition,normal,w*.00016*lod+n2(vOP.xy*.16+vOP.z*.13)*.0011);"):t===5?(n="float w=sin((vOP.x+vOP.z+vOP.y)*6.2);diffuseColor.rgb*=1.+.15*w*lod+.16*(n2(vOP.xy*vec2(.5,.09)+vOP.z*.3)-.5);",s="normal=pN(-vViewPosition,normal,w*.0002*lod+n2(vOP.xy*.2+vOP.z*.15)*.0009);"):t===6?(n="vec2 k=vec2((vOP.x+vOP.z*.9)*.62,vOP.y*.52);float v=abs(fract(k.x)-.5)*2.;float cb=abs(sin((k.y+v*.45)*3.14159));float kh=cb*(1.-.45*v);diffuseColor.rgb*=mix(1.,.70+.40*kh,max(lod,.3));",s="normal=pN(-vViewPosition,normal,kh*.0016*max(lod,.2)+n2(vOP.xy*.11+vOP.z*.1)*.0014);"):t===7?(n="float lt=n2(vOP.xy*1.1+vOP.z*.9);diffuseColor.rgb*=.9+.2*n2(vOP.xy*.2+vOP.z*.2);",s="normal=pN(-vViewPosition,normal,(lt*.00035+n2(vOP.xy*2.6+vOP.z*2.)*.00018)*lod+n2(vOP.xy*.14+vOP.z*.1)*.0014);"):t===9?(s="normal=pN(-vViewPosition,normal,n2(vOP.xy*vec2(.16,.05)+vOP.z*.12)*.0022);",r="float rm=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);totalEmissiveRadiance+=diffuseColor.rgb*rm*.35*clamp(dot(ambientLightColor,vec3(.4)),0.,1.);"):t===4&&(s="vec2 gc=floor((vOP.xy+vOP.z*vec2(.7,.3))*1.15);normal=normalize(normal+.6*(vec3(h1(gc),h1(gc+7.1),h1(gc+3.7))-.5));",o="roughnessFactor=mix(.4,.12,h1(floor((vOP.xy+vOP.z*vec2(.7,.3))*1.15)));",r="float gl=pow(max(0.,dot(normal,normalize(vViewPosition))),30.)*step(.8,h1(gc+1.3));totalEmissiveRadiance+=(diffuseColor.rgb+.3)*gl*1.4*clamp(dot(ambientLightColor,vec3(.4)),0.,1.);"),e.fragmentShader=`varying vec3 vOP;
`+Oy+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float lod=clamp(1.-length(fwidth(vOP))*1.1,0.,1.);`+n).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+o).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+s).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+r)},i.customProgramCacheKey=()=>"ins2"+t,i}var Do=new Map,zo=(i,t)=>{let e=Do.get(i);if(!e&&(e=t(),Do.set(i,e),Do.size>260)){let n=Do.keys().next().value;Do.get(n).dispose(),Do.delete(n)}return e},By={0:.5,1:.86,4:.3,5:.88,6:.95,7:.42,8:.8,9:.4,10:.06};function ym(i,t){let e=!!(i.grad||i.ko||i.st||i.cz||i.ta||i.so),n=["k",i.c,i.ty,i.d,t?"":i.n,i.ns,i.r,i.m,i.cut,e].join("|");return zo(n,()=>{let s=new rn({color:i.c,roughness:i.r??By[i.ty]??.8,metalness:i.m??(i.ty===4?.45:i.ty===10?.1:0),side:sn,envMapIntensity:i.ty===10?1.6:.8,vertexColors:e});return i.d&&(s.map=ls.get(i.d)),i.n&&!t&&(s.normalMap=ls.get(i.n),s.normalScale.setScalar(i.ns??1.1)),i.cut&&(s.alphaTest=.45),i.ty===10&&(s.transparent=!0,s.opacity=.62),Su(s,i.ty)})}var _m=(i,t,e=1)=>zo("l"+i+t,()=>new rn({map:ls.get(i),color:t,transparent:!0,alphaTest:.04,depthWrite:!1,roughness:.9,side:sn,opacity:e,envMapIntensity:.3})),Vy={K:[227,186,156],E:[236,178,142],Kx:[97,56,39],Ex:[77,49,37]},Uo=new Map;function Hy(i,t){let e=i.g==="e",n=Fm(i.skin),s="ten"+(e?"E":"K")+(n?"x":"")+(t?"_k":""),r=i.face||{},o=r.extra||[],a=i.mk||{},c=[s,i.skin,a.lip,a.shadow,a.blush,a.sim,o.filter(R=>R!=="elf"&&R!=="kirpik").join(),i.hair.c,t].join("|"),l=Uo.get(c);if(l)return l;let f=ls.get(s).image,u=t?512:_i.skin>=2048?2048:1024,h=document.createElement("canvas");h.width=h.height=u;let d=h.getContext("2d");d.drawImage(f,0,0,u,u);let[m,v,g]=[.7,.33,.3],p=[m*u,v*u,g*u,g*u],A=vi(i.skin),E=Vy[(e?"E":"K")+(n?"x":"")].map(R=>R/255).map(R=>R<=.04045?R/12.92:Math.pow((R+.055)/1.055,2.4)),y=new Yt(...[0,1,2].map(R=>he(A[R]/E[R]*1.04,.1,2.2))),b=(R,k,N,X="multiply")=>{let O=vi(k),V=new Yt(...[0,1,2].map(B=>he(O[B]/y.toArray()[B]))),$=document.createElement("canvas"),F=Xa[R];$.width=$.height=F.width;let K=$.getContext("2d");K.drawImage(F,0,0),K.globalCompositeOperation="source-in",K.fillStyle="#"+V.getHexString(),K.fillRect(0,0,$.width,$.height),d.globalAlpha=N,d.globalCompositeOperation=X,d.drawImage($,...p),d.globalAlpha=1,d.globalCompositeOperation="source-over"},M=a.lip&&a.lip!=="yok"?a.lip:null;M?(b("dudak",M,.62,"source-over"),b("dudak",M,.45)):b("dudak",e?"#c98a78":"#d9707c",e?.25:.5),a.shadow&&a.shadow!=="yok"?(b("far",a.shadow,.26,"source-over"),b("far",a.shadow,.42)):e||b("far","#a8745e",.35),(!e||a.blush)&&b("al","#e0506a",a.blush?.24:.1);let x=jt(i.hair.c.startsWith("g:")?Ur[i.hair.c][0]:i.hair.c,.45),w=(R,k,N)=>{b(R,x,k*.55);let X=Xa[R],O=X.width,V=X.getContext("2d").getImageData(0,0,O,O).data;d.strokeStyle=x,d.lineCap="round";for(let $=0;$<N;$++){let F=Math.random()*O,K=Math.random()*O,B=V[((K|0)*O+(F|0))*4+3]/255;if(B<.25||Math.random()>B)continue;d.globalAlpha=k*(.4+Math.random()*.6),d.lineWidth=u/2048*(1+Math.random());let Y=u/2048*(5+Math.random()*7),at=p[0]+F/O*p[2],ft=p[1]+K/O*p[3];d.beginPath(),d.moveTo(at,ft),d.lineTo(at+Y,ft+(Math.random()-.5)*Y*.7),d.stroke()}d.globalAlpha=1};if(o.includes("sakal")?(w("sakal",1,t?4e3:26e3),w("biyik",1,t?2e3:12e3)):(o.includes("kirli")&&b("sakal",x,.42),o.includes("biyik")&&w("biyik",1,t?2e3:14e3)),o.includes("cil")||o.includes("ben")||a.sim){let R=Xa[a.sim&&!o.includes("cil")?"al":"cil"],k=R.width,N=R.getContext("2d").getImageData(0,0,k,k).data;if(o.includes("cil"))for(let X=0;X<900;X++){let O=Math.random()*k,V=Math.random()*k;Math.random()>N[((V|0)*k+(O|0))*4+3]/300||(d.fillStyle="#8a4a2c",d.globalAlpha=.25+Math.random()*.35,d.beginPath(),d.arc(p[0]+O/k*p[2],p[1]+V/k*p[3],u/2048*(1.2+Math.random()*2),0,7),d.fill())}if(a.sim){let X=Xa.al,O=X.getContext("2d").getImageData(0,0,k,k).data;for(let V=0;V<700;V++){let $=Math.random()*k,F=Math.random()*k;Math.random()>O[((F|0)*k+($|0))*4+3]/255||(d.fillStyle=V%2?"#fff6d8":"#ffd0ea",d.globalAlpha=.9,d.beginPath(),d.arc(p[0]+$/k*p[2],p[1]+F/k*p[3],u/2048*(1+Math.random()*1.4),0,7),d.fill())}}o.includes("ben")&&(d.globalAlpha=.9,d.fillStyle="#3a2018",d.beginPath(),d.arc(.9*u,.555*u,u/2048*4,0,7),d.fill()),d.globalAlpha=1}let _=new xs(h);_.colorSpace=xn,_.anisotropy=t?2:8;let T=new rn({map:_,color:y,roughness:e?.56:.5,envMapIntensity:.55,side:Vi});if(Su(T,-1),l=T,Uo.set(c,l),Uo.size>(_i.skin<2048?18:26)){let R=Uo.keys().next().value,k=Uo.get(R);Uo.delete(R),k.userData.use||(k.map.dispose(),k.dispose())}return l}function Gy(i){let t=i.g==="e"?"e":"k",e=De["P"+t].slice(),n=i.face||{},s=De.h.morf,r=[];for(let o of["shape","eyes","nose","mouth"])n[o]&&r.push(o+":"+n[o]);(n.extra||[]).includes("elf")&&r.push("extra:elf");for(let o of r)Om(e,o,1,s);return e}function Om(i,t,e,n=De.h.morf){let s=n.find(f=>f[0]===t);if(!s)return;let[,r,o,a]=s,c=De.mi,l=De.md;for(let f=r;f<r+o;f++){let u=c[f]*3,h=f*3;i[u]+=l[h]*a*e,i[u+1]+=l[h+1]*a*e,i[u+2]+=l[h+2]*a*e}}function vu(i,t,e){let n=new Float32Array(e*3);for(let s=0;s<t.length;s+=3){let r=t[s]*3,o=t[s+1]*3,a=t[s+2]*3,c=i[o]-i[r],l=i[o+1]-i[r+1],f=i[o+2]-i[r+2],u=i[a]-i[r],h=i[a+1]-i[r+1],d=i[a+2]-i[r+2],m=l*d-f*h,v=f*u-c*d,g=c*h-l*u;for(let p of[r,o,a])n[p]+=m,n[p+1]+=v,n[p+2]+=g}for(let s=0;s<n.length;s+=3){let r=Math.hypot(n[s],n[s+1],n[s+2])||1;n[s]/=r,n[s+1]/=r,n[s+2]/=r}return n}function Bm(i,t){let e=t.r.length/3,n=new Float32Array(e*3),s=t.h.sc.map((r,o)=>r?Math.abs(i[r[0]*3+o]-i[r[1]*3+o])/r[2]:1);for(let r=0;r<e;r++)for(let o=0;o<3;o++)n[r*3+o]=(i[t.r[r*3]*3+o]*t.w[r*3]+i[t.r[r*3+1]*3+o]*t.w[r*3+1]+i[t.r[r*3+2]*3+o]*t.w[r*3+2])/8192+t.o[r*3+o]/8e3*s[o];return n}var Mm=new W,Ga=new W;function bm(i,t,e,n){let s=i.length/3,r=new Float32Array(s*3);n.ca||(n.ca=n.ia.map((o,a)=>new ae().makeTranslation(...n.C[a].map(c=>c*.1)).multiply(o)));for(let o=0;o<s;o++){Ga.set(0,0,0);for(let a=0;a<4;a++){let c=e[o*4+a];c&&(Mm.set(i[o*3]*.1,i[o*3+1]*.1,i[o*3+2]*.1).applyMatrix4(n.ca[t[o*4+a]]),Ga.addScaledVector(Mm,c/255))}r[o*3]=Ga.x*300,r[o*3+1]=Ga.y*300,r[o*3+2]=Ga.z*300}return r}var pu=(i,t,e)=>{let n=0;for(let s=0;s<4;s++){let r=i[e*4+s];(r>=5&&r<=10||r>=19&&r<=22)&&(n+=t[e*4+s])}return n/255};function xu(i,t,e,n,s,r,o){let a=new nn;for(let c=0;c<i.length;c++)i[c]*=.1;return a.setAttribute("position",new Re(i,3)),a.setAttribute("normal",new Re(t,3)),e&&a.setAttribute("uv",new Re(e,2)),a.setAttribute("skinIndex",new Re(n,4)),a.setAttribute("skinWeight",new Re(s,4,!0)),o&&a.setAttribute("color",new Re(o,3)),a.setIndex(new Re(r,1)),a}function Wy(i,t){if(i.sb)return i.sb;let e=i.r.length/3,n=new Uint8Array(e*4),s=new Uint8Array(e*4),r=t.J[4][1];for(let o=0;o<e;o++){let a=De.Pk[i.r[o*3]*3+1]*i.w[o*3]/8192+De.Pk[i.r[o*3+1]*3+1]*i.w[o*3+1]/8192+De.Pk[i.r[o*3+2]*3+1]*i.w[o*3+2]/8192+i.o[o*3+1]/8e3,c=(1-Ct(12.6,15.2,a))*.8;n[o*4]=4,n[o*4+1]=2,s[o*4]=255-Math.round(c*255),s[o*4+1]=Math.round(c*255)}return i.sb={bi:n,bw:s}}var Vm=0;function xh(i,t,e,n){let s=yh.get("p_"+t.p);t.sac&&(s={...s,...Wy(s,e)});let r=Bm(i,s),o=s.t,a=s.x,c=s.r.length/3,l=new Uint16Array(o.length);for(let x=0;x<o.length;x++)l[x]=a[o[x]];if(t.sm){let x=new Float32Array(c),w=new Float32Array(c*3);for(let _=0;_<t.sm;_++){x.fill(0),w.fill(0);for(let T=0;T<l.length;T+=3)for(let R=0;R<3;R++){let k=l[T+R],N=l[T+(R+1)%3];for(let[X,O]of[[k,N],[N,k]])x[X]++,w[X*3]+=r[O*3],w[X*3+1]+=r[O*3+1],w[X*3+2]+=r[O*3+2]}for(let T=0;T<c;T++)if(x[T])for(let R=0;R<3;R++)r[T*3+R]=pt(r[T*3+R],w[T*3+R]/x[T],.6)}}if(t.sap){let x=e.J[26][1];for(let w=0;w<c;w++){let _=r[w*3+1],T=pt(1,.86,Ct(x+.62,x+1.05,_));r[w*3]*=T,r[w*3+1]=x+(_-x)*pt(1,.9,Ct(x+.62,x+1.05,_)),r[w*3+2]=.45+(r[w*3+2]-.45)*T}}let f=vu(r,l,c);if(t.off)for(let x=0;x<c*3;x++)r[x]+=f[x]*t.off;let u=t.clip||t.ko||t.st||t.cz||t.ta||t.so||t.grad,h=u?bm(r,s.bi,s.bw,e):null,d=a.length,m=new Float32Array(d*3),v=new Float32Array(d*3),g=new Float32Array(d*2),p=new Uint8Array(d*4),A=new Uint8Array(d*4),E=null,y=u?new Float32Array(d*3):null;for(let x=0;x<d;x++){let w=a[x];for(let _=0;_<3;_++)m[x*3+_]=r[w*3+_],v[x*3+_]=f[w*3+_],y&&(y[x*3+_]=h[w*3+_]);g[x*2]=s.uv[x*2]/32767,g[x*2+1]=s.uv[x*2+1]/32767;for(let _=0;_<4;_++)p[x*4+_]=s.bi[w*4+_],A[x*4+_]=s.bw[w*4+_]}let b=o;if(t.clip){E=new Float32Array(d);for(let st=0;st<d;st++)E[st]=t.clip(y[st*3],y[st*3+1],y[st*3+2],pu(p,A,st));let x=[],w=[],_=[],T=[],R=[],k=[],N=[],X=new Map,O=d,V=(st,Z)=>{let q=st<Z?st*7e4+Z:Z*7e4+st,mt=X.get(q);if(mt!==void 0)return mt;let yt=$(st)/($(st)-$(Z)),dt=yt<.5?st:Z;for(let it=0;it<3;it++)x.push(pt(K(m,x,st,it,3),K(m,x,Z,it,3),yt)),w.push(pt(K(v,w,st,it,3),K(v,w,Z,it,3),yt)),k.push(pt(K(y,k,st,it,3),K(y,k,Z,it,3),yt));for(let it=0;it<2;it++)_.push(pt(K(g,_,st,it,2),K(g,_,Z,it,2),yt));for(let it=0;it<4;it++)T.push(K(p,T,dt,it,4)),R.push(K(A,R,dt,it,4));return F[O-d]=0,X.set(q,O),O++},$=st=>st<d?E[st]:F[st-d],F=[],K=(st,Z,q,mt,yt)=>q<d?st[q*yt+mt]:Z[(q-d)*yt+mt],B=new Map,Y=(st,Z)=>{let q=st<Z?st*7e4+Z:Z*7e4+st,mt=B.get(q);if(mt!==void 0)return mt;for(let it=0;it<3;it++)x.push((K(m,x,st,it,3)+K(m,x,Z,it,3))/2),w.push((K(v,w,st,it,3)+K(v,w,Z,it,3))/2),k.push((K(y,k,st,it,3)+K(y,k,Z,it,3))/2);for(let it=0;it<2;it++)_.push((K(g,_,st,it,2)+K(g,_,Z,it,2))/2);let yt=0;for(let it of[st,Z])for(let Qt=0;Qt<4;Qt++){let H=K(p,T,it,Qt,4);(H>=5&&H<=10||H>=19&&H<=22)&&(yt+=K(A,R,it,Qt,4)/510)}for(let it=0;it<4;it++)T.push(K(p,T,st,it,4)),R.push(K(A,R,st,it,4));let dt=O-d;return F[dt]=t.clip(k[dt*3],k[dt*3+1],k[dt*3+2],yt),B.set(q,O),O++},at=[],ft=(st,Z,q,mt)=>{let yt=($(st)>0)+($(Z)>0)+($(q)>0);if(mt&&yt>0&&yt<3){let dt=Y(st,Z),it=Y(Z,q),Qt=Y(q,st);ft(st,dt,Qt,mt-1),ft(dt,Z,it,mt-1),ft(Qt,it,q,mt-1),ft(dt,it,Qt,mt-1)}else yt&&at.push(st,Z,q)};for(let st=0;st<o.length;st+=3)ft(o[st],o[st+1],o[st+2],Vm?0:2);for(let st=0;st<at.length;st+=3){let Z=[at[st],at[st+1],at[st+2]],q=Z.map(H=>$(H)>0),mt=q[0]+q[1]+q[2];if(!mt)continue;if(mt===3){N.push(...Z);continue}let yt=mt===1?q.indexOf(!0):q.indexOf(!1),dt=Z[yt],it=Z[(yt+1)%3],Qt=Z[(yt+2)%3];if(mt===1)N.push(dt,V(dt,it),V(dt,Qt));else{let H=V(dt,it),Fe=V(dt,Qt);N.push(H,it,Qt,H,Qt,Fe)}}let ut=(st,Z)=>{let q=new st.constructor(st.length+Z.length);return q.set(st),q.set(Z,st.length),q};if(m=ut(m,x),v=ut(v,w),g=ut(g,_),p=ut(p,T),A=ut(A,R),y=ut(y,k),d=O,b=new Uint16Array(N),n){let st=i.kn||(i.kn=bm(i,De.bi,De.bw,e)),Z=t.ta?3:4;if(t.p!=="tayt")for(let q of s.d)t.clip(st[q*3],st[q*3+1],st[q*3+2],0)>Z&&(n[q]=1);else for(let q=0;q<De.h.nb;q++)!n[q]&&t.off>.015&&t.clip(st[q*3],st[q*3+1],st[q*3+2],pu(De.bi,De.bw,q))>Z&&(n[q]=1)}}else if(n&&s.d)for(let x of s.d)n[x]=1;let M=null;if(t.grad||t.ko||t.st||t.cz||t.ta||t.so){M=new Float32Array(d*3).fill(1);let x=vi(t.c),w=V=>{let $=vi(V);return[0,1,2].map(F=>$[F]/Math.max(x[F],.02))},_=t.grad?Ur[t.grad].map(vi):null,T=t.ko&&w(t.ko),R=t.st&&w(t.st),k=w("#1c1820"),N=w("#f4f4f6"),X=1e9,O=-1e9;if(_)for(let V=0;V<d;V++)X=Math.min(X,y[V*3+1]),O=Math.max(O,y[V*3+1]);for(let V=0;V<d;V++){let $=y[V*3],F=y[V*3+1],K=y[V*3+2],B=pu(p,A,V),Y=null;if(_){let at=he((O-F)/(O-X))*(_.length-1),ft=Math.min(_.length-2,Math.floor(at));Y=Zn(_[ft],_[ft+1],at-ft)}else if(T&&B>.2){let at=Ct(.3,.55,B);Y=[0,1,2].map(ft=>pt(1,T[ft],at))}else t.so&&F<5.5?Y=N:R&&Math.abs(K-(F<300?3:7))<3.2&&(B>.5?Math.abs($)>e.C[6][0]*30+4:Math.abs($)>e.C[12][0]*30+6)?Y=R:t.cz&&Math.floor(F/9)%2?Y=[.5,.32,.6]:t.ta&&F<1.6&&(Y=k);Y&&(M[V*3]=Y[0],M[V*3+1]=Y[1],M[V*3+2]=Y[2])}if(t.ta)for(let V=0;V<d;V++)y[V*3+1]<2&&(m[V*3+1]-=.045)}return xu(m,v,g,p,A,b,M)}function qy(i,t,e,n){let s=De.h.K[t],r=t==="e",o=Rm[t],a=r?Lo.TM:Lo.TF,c=[...Lo.armP(r)].reverse(),l=[...r?Lo.LM:Lo.LF].reverse(),f=s.kafa,u=[(f[0][1]+f[1][1])/2,14],h=[[-60,-60],[0,0],[18,o.ank],[146,o.knee],[246,o.cr],[262,o.hip],[302,o.bel],[346,o.bust],[366,o.arm+6],[374,o.sh-4],[381,o.nk-4],[402,f[0][1]+6],[520,f[1][1]+14]],d=A=>{let E=0;for(;E<h.length-2&&A>h[E+1][0];)E++;let[y,b]=h[E],[M,x]=h[E+1];return b+(x-b)*(A-y)/(M-y)},m=i.p,v=i.n,g=A=>gn(s.gov,he(A,240,o.nk+4)),p=(f[1][1]-f[0][1])/103*(e||1);for(let A=0;A<i.k.length;A++){let E=A*3,y=i.k[A],b=m[E],M=m[E+1],x=m[E+2],w=1,_=1,T=1,R=i.cen[A];if(y==="h")w=.56*(e||1),_=p,T=.62*(e||1),b*=w,M=u[0]+1-(n?5.5:0)+(M-445)*_,x=u[1]+(r?4:0)+(x-2)*T;else if(y[0]==="e"){let V=+y.slice(1),$=s.C[V>0?7:10],F=[V*(r?54:49.5),254,4],K=1.35;b=$[0]*30+V*1.5+(b-F[0])*K,M=$[1]*30+(M-F[1])*K,x=$[2]*30+(x-F[2])*K}else if(y[0]==="f"){let V=+y.slice(1);w=1.45,T=1.75,b=V*s.C[13][0]*30+(b-V*14.5)*w,x=(x-9)*T+18,M=M*1.25-14,_=1.25}else if(y[0]==="k"){let V=+y.slice(1),$=gn(c,he(M,250,370)),F=d(M),K=gn(s.kol,he(F,s.kol[0][0],s.kol[s.kol.length-1][0]));w=T=K[1]/$[1],b=V*K[0]+(b-V*$[0])*w,x=K[2]+(x-$[2])*T,M=F}else if(y[0]==="b"){let V=+y.slice(1),$=gn(l,M),F=d(M),K=gn(s.bac,F);w=K[1]/$[0],T=K[2]/$[1],b=V*K[0]+(b-V*14.2)*w,x=K[3]+(x+.5)*T,M=F}else{let V=d(M),$=gn(a,he(M,246,383)),F=g(V);if(y==="s"){let K=Ct(262,150,M),B=gn(a,262),Y=gn(s.gov,o.hip);w=pt(F[0]/$[0],Y[0]/B[0]*1.06,Ct(292,268,M)),T=pt(F[1]/$[1],Y[1]/B[1]*1.08,Ct(292,268,M)),M<262&&(w=pt(w,1.32,K),T=pt(T,1.3,K)),b*=w,x=pt(F[2],Y[2],Ct(290,262,M))+(x-$[2])*T}else w=F[0]/$[0],T=F[1]/$[1],M>374&&(w=T=Math.min(w,1.28)),b*=w,x=F[2]+(x-$[2])*T;M=V}if(R&&y==="g"){let[V,$,F]=R,K=d($),B=gn(a,he($,246,383)),Y=g(K),at=Y[0]/B[0],ft=Y[1]/B[1];$>374&&(at=ft=Math.min(at,1.28)),b=V*at+(m[E]-V)*1.1,M=K+(m[E+1]-$)*1.1,x=Y[2]+(F-B[2])*ft+(m[E+2]-F)*1.1+($>373&&F>10?6:0),w=_=T=1}m[E]=b,m[E+1]=M,m[E+2]=x;let k=v[E]/w,N=v[E+1]/_,X=v[E+2]/T,O=Math.hypot(k,N,X)||1;v[E]=k/O,v[E+1]=N/O,v[E+2]=X/O}return i}var Sm=null,Xy=()=>Sm||(Sm=om()),Js=[-1,0,1,2,3,17,5,6,18,8,9,0,11,12,0,14,15,2,2,7,19,10,21,13,16],wm=[...Array(19).keys(),23,24],Wa=new Float32Array(100);function Yy(i,t,e,n,s,r){let o=-e[n],a=-e[n+1],c=-e[n+2],l=e[n+3],f=s[r],u=s[r+1],h=s[r+2],d=s[r+3];i[t]=o*d+l*f+a*h-c*u,i[t+1]=a*d+l*u+c*f-o*h,i[t+2]=c*d+l*h+o*u-a*f,i[t+3]=l*d-o*f-a*u-c*h}function Jn(i,t,e,n,s){let r=yu.setFromEuler(Hm.set(e,n,s)),o=i[t],a=i[t+1],c=i[t+2],l=i[t+3],f=r.x,u=r.y,h=r.z,d=r.w;i[t]=o*d+l*f+a*h-c*u,i[t+1]=a*d+l*u+c*f-o*h,i[t+2]=c*d+l*h+o*u-a*f,i[t+3]=l*d-o*f-a*u-c*h}var $y=new Nn,yu=new Nn,Hm=new kn;function Es(i,t,e,n=!0){let s=i.n,r=Math.floor(t),o=t-r;n?r=(r%s+s)%s:r>=s-1&&(r=s-1,o=0);let a=n?(r+1)%s:Math.min(s-1,r+1),c=i.q,l=wm.length;for(let f=0;f<l;f++){let u=(r*l+f)*4,h=(a*l+f)*4,d=wm[f]*4,m=c[u]*c[h]+c[u+1]*c[h+1]+c[u+2]*c[h+2]+c[u+3]*c[h+3]<0?-1:1,v=0;for(let g=0;g<4;g++){let p=c[u+g]*(1-o)+c[h+g]*o*m;Wa[d+g]=p,v+=p*p}v=1/Math.sqrt(v);for(let g=0;g<4;g++)Wa[d+g]*=v}for(let f=0;f<4;f++)e[f]=Wa[f];for(let f=1;f<25;f++){if(f>=19&&f<=22){e[f*4]=e[f*4+1]=e[f*4+2]=0,e[f*4+3]=1;continue}Yy(e,f*4,Wa,Js[f]*4,Wa,f*4)}for(let f=0;f<3;f++)e[100+f]=(i.p[r*3+f]*(1-o)+i.p[a*3+f]*o)/1500}function qa(i,t,e){for(let n=0;n<25;n++){let s=n*4,r=i[s]*t[s]+i[s+1]*t[s+1]+i[s+2]*t[s+2]+i[s+3]*t[s+3]<0?-1:1,o=0;for(let a=0;a<4;a++){let c=i[s+a]*(1-e)+t[s+a]*e*r;i[s+a]=c,o+=c*c}o=1/Math.sqrt(o);for(let a=0;a<4;a++)i[s+a]*=o}for(let n=100;n<103;n++)i[n]=i[n]*(1-e)+t[n]*e}var zr=new Float32Array(103),Di=new Float32Array(103),_u=new Set;function Zy(i,t){let e=i.attributes.position.array,n=i.attributes.uv&&i.attributes.uv.array,s=e.length/3,r=new Map,o=new Uint32Array(s);for(let h=0;h<s;h++){let d=Math.round(e[h*3]/t)+"|"+Math.round(e[h*3+1]/t)+"|"+Math.round(e[h*3+2]/t)+(n?"|"+Math.floor(n[h*2]*3)+"|"+Math.floor(n[h*2+1]*3):""),m=r.get(d);m===void 0?(r.set(d,h),o[h]=h):o[h]=m}let a=i.index?i.index.array:null,c=a?a.length:s,l=[],f=new Set;for(let h=0;h<c;h+=3){let d=o[a?a[h]:h],m=o[a?a[h+1]:h+1],v=o[a?a[h+2]:h+2];if(d===m||m===v||d===v)continue;let g=[d,m,v].sort((p,A)=>p-A).join();f.has(g)||(f.add(g),l.push(d,m,v))}let u=new nn;for(let h in i.attributes)u.setAttribute(h,i.attributes[h]);return u.setIndex(new Re(s>65535?new Uint32Array(l):new Uint16Array(l),1)),u.morphAttributes=i.morphAttributes,u.morphTargetsRelative=i.morphTargetsRelative,u}var Tm=new Bs,Ky=new ae,Em=new Yn(new W,1.35);function Gm(i,t,e,n){t.updateMatrixWorld(),Tm.setFromProjectionMatrix(Ky.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let s=2,r=t.position;for(let o of _u){if(o===e||o.g.parent!==i){o.ic.visible=!0,o.lv&&o.seviye(0);continue}let a=o.g.position,c=Math.hypot(a.x-r.x,a.y-r.y,a.z-r.z);if(Em.center.set(a.x,a.y+.95,a.z),o.ic.visible=c<9||Tm.intersectsSphere(Em),!o.ic.visible||!o.g.visible||n)continue;let l=o.lv||0,f=c>(l>1?27:30)?2:c>(l>0?10:12)?1:0;if(f!==l){if(f&&!o.hz[f]&&s--<=0)continue;o.seviye(f)}}}var Ki=class{constructor(t,e=0){_u.add(this),this.lv=0,this.hz=[1,0,0],this.g=new Tn,this.ic=new Tn,this.g.add(this.ic),this.LOD=e,this.t=Math.random()*9,this.blink=1+Math.random()*3,this.mode="idle",this.spd=0,this.phase=Math.random(),this.ready=!1,this.cs=!0,this.P=new Float32Array(103),this.Pp=new Float32Array(103),this.fw=1,this.md="",this.ses=0,this.bones=null,this.mesh={get castShadow(){return!0},set castShadow(n){}},this._iskelet(t.g==="e"),this.set(t)}_iskelet(t){this.M=t;let e=De?De.h.K[t?"e":"k"]:null,n=[];for(let s=0;s<25;s++){let r=new gr;if(e){let o=e.C[s],a=Js[s]>=0?e.C[Js[s]]:[0,0,0];r.position.set((o[0]-a[0])*.1,(o[1]-a[1])*.1,(o[2]-a[2])*.1)}n.push(r),Js[s]>=0&&n[Js[s]]&&n[Js[s]].add(r)}for(let s=0;s<25;s++)Js[s]>s&&n[Js[s]].add(n[s]);this.root&&this.ic.remove(this.root),this.b=this.bones=n,this.root=n[0],this.ic.add(n[0]),this.iskOk=!!e,e&&(this.sa=new vr(n,e.ia),this.sc=new vr(n,e.ic))}set(t){this.s=t;let e=this.tok=(this.tok||0)+1,n=()=>{e!==this.tok||this.oldu||this._kur(t)};if(!_i.ok)return Ya.p.then(()=>{e===this.tok&&this.set(t)}),this;let s=Mu(t),r=bu(t,this.LOD,s);return this.R=s,Dm(r)?n():Um(r).then(n).catch(o=>{console.warn("parça",o),setTimeout(()=>e===this.tok&&this.set(t),1500)}),this}_kur(t){let e=t.g==="e";(this.M!==e||!this.iskOk)&&this._iskelet(e);let n=this.R,s=De.h.K[e?"e":"k"],r=Gy(t),o=Vm=this.LOD,a=new Uint8Array(De.h.nb),c=this.parts||[],l=[],f=(b,M,x,w={})=>{let _=new po(b,M);return _.castShadow=this.cs&&!w.ns,_.receiveShadow=!w.nr,_.frustumCulled=!1,_.renderOrder=w.ro||0,_.bind(x,new ae),this.ic.add(_),l.push(_),_};for(let b of n.o)f(xh(r,b,s,a),ym(b,o),this.sa);let u=Hy(t,o);if(this.tm&&this.tm.userData.use--,u.userData.use=(u.userData.use||0)+1,this.tm=u,o){let b=yh.get("p_dusuk"+(e?"E":"K")),M=Bm(r,b),x=b.x,w=b.r.length/3,_=new Uint16Array(b.t.length);for(let K=0;K<_.length;K++)_[K]=x[b.t[K]];let T=vu(M,_,w),R=x.length,k=new Float32Array(R*3),N=new Float32Array(R*3),X=new Float32Array(R*2),O=new Uint8Array(R*4),V=new Uint8Array(R*4);for(let K=0;K<R;K++){let B=x[K];for(let Y=0;Y<3;Y++)k[K*3+Y]=M[B*3+Y],N[K*3+Y]=T[B*3+Y];X[K*2]=b.uv[K*2]/32767,X[K*2+1]=b.uv[K*2+1]/32767;for(let Y=0;Y<4;Y++)O[K*4+Y]=b.bi[B*4+Y],V[K*4+Y]=b.bw[B*4+Y]}let $=K=>a[b.r[x[K]*3]],F=[];for(let K=0;K<b.t.length;K+=3)$(b.t[K])&&$(b.t[K+1])&&$(b.t[K+2])||F.push(b.t[K],b.t[K+1],b.t[K+2]);f(xu(k,N,X,O,V,new Uint16Array(F)),u,this.sa)}else{let b=De.rv,M=b.length,x=De.t,w=new Uint16Array(x.length);for(let B=0;B<x.length;B++)w[B]=b[x[B]];let _=B=>{let Y=vu(B,w,De.h.nb),at=new Float32Array(M*3),ft=new Float32Array(M*3);for(let ut=0;ut<M;ut++)for(let st=0;st<3;st++)at[ut*3+st]=B[b[ut]*3+st],ft[ut*3+st]=Y[b[ut]*3+st];return[at,ft]},[T,R]=_(r),k=new Float32Array(M*2),N=new Uint8Array(M*4),X=new Uint8Array(M*4);for(let B=0;B<M;B++){k[B*2]=De.uv[B*2]/32767,k[B*2+1]=De.uv[B*2+1]/32767;for(let Y=0;Y<4;Y++)N[B*4+Y]=De.bi[b[B]*4+Y],X[B*4+Y]=De.bw[b[B]*4+Y]}let O=[];for(let B=0;B<x.length;B+=3)a[w[B]]&&a[w[B+1]]&&a[w[B+2]]||O.push(x[B],x[B+1],x[B+2]);let V=xu(T,R,k,N,X,new Uint16Array(O)),$=["an:kirp","an:gul","an:ac"],F=[],K=[];this.MB=$.map(B=>{let Y=r.slice();Om(Y,B,1);let[at,ft]=_(Y);for(let ut=0;ut<at.length;ut++)at[ut]=at[ut]*.1-T[ut],ft[ut]-=R[ut];return F.push(new Re(at,3)),K.push(new Re(ft,3)),Y}),V.morphAttributes.position=F,V.morphAttributes.normal=K,V.morphTargetsRelative=!0,this.yuz=f(V,u,this.sa),this.yuz.updateMorphTargets()}let h=(b,M,x)=>{let w={p:b,off:0},_=xh(r,w,s,null);if(!o&&x&&x.mo){let R=_.attributes.position.array;_.morphAttributes.position=this.MB.map(k=>{let N=xh(k,w,s,null).attributes.position.array,X=new Float32Array(R.length);for(let O=0;O<X.length;O++)X[O]=N[O]-R[O];return new Re(X,3)}),_.morphTargetsRelative=!0}let T=f(_,M,this.sa,x);return _.morphTargetsRelative&&T.updateMorphTargets(),T},d=Lm[t.mk&&t.mk.eye]??0;h("goz",zo("goz"+d,()=>new rn({map:ls.get("goz"+d),color:d===3?"#d9b6ff":d===0?"#e8d2b4":"#ffffff",roughness:.08,envMapIntensity:1.25,alphaTest:.5})),{ns:1});let m=t.hair.c.startsWith("g:")?Ur[t.hair.c][0]:t.hair.c,v=jt(Im(m,"#2a1a14",.35),.75),g=km[t.face&&t.face.brow]||"kas1",p=h(g,_m(g,v),{ns:1,ro:2,mo:1});if(this.kr=null,(!o||!e)&&(this.kr=h("kirpik",_m("kirpik",(t.face&&t.face.extra||[]).includes("kirpik")||!e?"#0c0709":"#2a1c18"),{ns:1,ro:3,mo:1})),this.kas=p,!o){h("dis",zo("dis",()=>new rn({map:ls.get("c_dis"),color:"#e9e4dc",roughness:.35,alphaTest:.4})),{ns:1});let b=h("dil",zo("dil",()=>new rn({map:ls.get("c_dil"),color:"#e88a8a",roughness:.4})),{ns:1});{let M=t.face&&t.face.mouth==="dil",x=b.geometry.attributes.position;if(M)for(let w=0;w<x.count;w++){let _=Ct(.1,.17,x.getZ(w));x.setZ(w,x.getZ(w)+.022*_),x.setY(w,x.getY(w)-.016*_*_)}else for(let w=0;w<x.count;w++)x.setZ(w,x.getZ(w)-.012),x.setY(w,x.getY(w)-.006)}}if(t.hair.k!=="yok"){let b=Pm[t.hair.k]||"long01",M=t.hair.c.startsWith("g:"),x={p:"sac_"+b,off:0,sac:1,c:"#ffffff",grad:M?t.hair.c:null,sap:(t.acc||[]).some(_=>["sapka","kep","m_kep","bere","m_fotr"].includes(_))},w=xh(r,x,s,null);f(w,zo("sac"+b+(M?"g":t.hair.c)+o,()=>Su(new rn({map:ls.get("sac_"+b),color:M?"#ffffff":jt(t.hair.c,1.12),vertexColors:M,roughness:.5,envMapIntensity:.5,side:sn,alphaTest:o?.4:.36,alphaToCoverage:!o}),2)),this.sa)}let A=t.dress&&t.dress!=="yok"?t.dress:null,E=A?Fy[A]:vm[t.top]||xm[t.bottom],y=["kivircik","m_kivircik","prenses","kisa"].includes(t.hair.k)?1.1:e?1.07:1.02;if(E||(t.acc||[]).length||t.shoes==="paten"){let b=A||E===void 0?t:{...t,top:vm[t.top]?t.top:"yok",bottom:xm[t.bottom]?t.bottom:"yok"},M=mm({...b,hair:{...t.hair,k:"x"}},o,{giysi:!!E});if(M.p.length){qy(M,e?"e":"k",y,(t.acc||[]).some(w=>["sapka","kep","m_kep","bere","m_fotr"].includes(w)));let x=M.build(lu);f(x,Xy(),this.sc)}}if(this.heel=0,n.heel){let b=n.heel,M=s.C,x=[M[23][1]-M[13][1],M[23][2]-M[13][2]];this.heel=b,this.hy=(-(x[0]*Math.cos(b)-x[1]*Math.sin(b))+x[0])*.1;for(let w of[13,16]){let _=M[w],T=.1*_[1]+this.hy,R=new de(.013,.007,T*.62,10),k=-.03,N=new ae().makeRotationX(-b);R.translate(0,-T+T*.31,k),R.applyMatrix4(N),R.translate(_[0]*.1,_[1]*.1,_[2]*.1);let X=R.attributes.position.count,O=new Uint8Array(X*4),V=new Uint8Array(X*4);for(let $=0;$<X;$++)O[$*4]=w,V[$*4]=255;R.setAttribute("skinIndex",new Re(O,4)),R.setAttribute("skinWeight",new Re(V,4,!0)),f(R,ym({c:t.shoes==="kristal"?"#cfeeff":t.col.shoes,ty:t.shoes==="kristal"?10:7},1),this.sc)}}else this.hy=t.shoes==="paten"?.055:n.o.some(b=>/^ayak/.test(b.p))?.012:n.o.some(b=>b.ta)?.004:0;for(let b of c)this.ic.remove(b),(b.gs||[b.geometry]).forEach(M=>M&&M.dispose());this.parts=l,this.lv=0,this.hz=[1,0,0],this.ready=!0,this.posed||this.pose(0,0),this.onkur&&this.onkur()}golge(t){this.cs=t,(this.parts||[]).forEach(e=>{e.castShadow!==t&&e.renderOrder===0&&(e.castShadow=t)})}pose(t,e=0,n={}){if(!_i.ok||!this.iskOk)return;let s=this.t+=t,r=n.mode||this.mode,o=this.P,a=Zs.k,c=this.M;this.posed=1,this.spd+=(e-this.spd)*(1-Math.exp(-t*10));let l=this.spd,f=l>.12&&r!=="podyum"&&r!=="zipla"?"yuru":r;f!==this.md&&(this.Pp.set(o),this.fw=this.md?0:1,this.md=f,this.kt=0),this.kt=(this.kt||0)+t;let u=this.kt,h=(y,b,M)=>Es(y,(b+y.fz)*y.n,M);if(f==="yuru"||f==="idle"||f==="sabit"){Es(a.dur,(s+(c?1.7:0))*a.dur.fps*.8,o);{let y=o[101];Di.set(o);for(let b=0;b<25;b++)Di[b*4]=Di[b*4+1]=Di[b*4+2]=0,Di[b*4+3]=1;qa(o,Di,.38),o[101]=pt(y,De.h.K.k.C[0][1],.38)}if(l>.03){let y=c?a.yuruE:a.yuruK,b=a.jog,M=a.kos,x=Ct(1.7,2.5,l),w=Ct(3,4.2,l),_=pt(pt(y.sp*y.d,b.sp*b.d,x),M.sp*M.d,w);this.phase=(this.phase+t*he(l/_,.35,2.1))%1,h(y,this.phase,zr),x>0&&(h(b,this.phase,Di),qa(zr,Di,x)),w>0&&(h(M,this.phase,Di),qa(zr,Di,w)),qa(o,zr,Ct(.05,.75,l))}if(f==="sabit"){for(let y=0;y<25;y++)o[y*4]=o[y*4+1]=o[y*4+2]=0,o[y*4+3]=1;o[100]=0,o[101]=De.h.K.k.C[0][1],o[102]=0,Jn(o,20,0,0,.12),Jn(o,32,0,0,-.12)}}else if(f==="podyum")this.phase=(this.phase+t*Math.max(l,.4)/(a.podyum.sp*a.podyum.d)*.85)%1,h(a.podyum,this.phase,o);else if(f==="talk")Es(a.konus,s*20,o);else if(f==="poz"&&!c)Es(a.pozK,s*13,o);else if(f==="dans")Es([a.dans,a.salsa,a.dansM][(this.ses||0)%3],s*20,o);else if(f==="sevin")Es(a.sevin,u*20%a.sevin.n,o);else if(f==="el")Es(a.el,u*20,o,!1);else if(f==="zipla")Es(a.zipla,(n.zu??he(u/.75))*36+30,o,!1);else{Es(a.dur,s*16,o);let y=(b,M,x,w)=>{let _=yu.setFromEuler(Hm.set(M,x,w));o[b*4]=_.x,o[b*4+1]=_.y,o[b*4+2]=_.z,o[b*4+3]=_.w};if(f==="alkis"){let b=Math.pow(.5+.5*Math.sin(s*(11+this.ses%3)),2),M=this.ses%2?.75:0;y(5,-.95-M,0,.1),y(8,-.95-M,0,-.1),y(6,-1.15,0,-.32-.42*b),y(9,-1.15,0,.32+.42*b),y(7,0,.7,0),y(10,0,-.7,0),Jn(o,8,.03*b,0,0)}else if(f==="sarki"){let b=s*3.1;y(8,-.72,0,.12),y(9,-2.05,0,.3),y(5,-.55-.75*Math.max(0,Math.sin(b*.33)),0,.35+.35*Math.sin(b*.33)),y(6,-.55,0,0),Jn(o,4,0,.1*Math.sin(b*.5),.035*Math.sin(b)),Jn(o,16,-.1+.05*Math.sin(b),.12*Math.sin(b*.4),0)}else if(f==="otur")o[0]=o[1]=o[2]=0,o[3]=1,y(11,-1.5,0,.06),y(14,-1.5,0,-.06),y(12,1.48,0,0),y(15,1.48,0,0),y(13,0,0,0),y(16,0,0,0),y(5,-.3,0,.1),y(8,-.3,0,-.1),y(6,-.95,0,-.2),y(9,-.95,0,.2),Jn(o,4,.06,0,0),o[101]=De.h.K.k.C[0][1];else if(f==="poz"){let b=Math.floor(s/3.4)%3;Jn(o,0,0,[.25,-.2,.1][b],0),b===0?(y(5,.12,0,.55),y(6,-1.25,0,-1.15),y(7,0,0,-.3)):b===1?(y(8,-.45,0,-.1),y(9,-2.1,0,.35)):(y(5,-.62,0,.12),y(8,-.62,0,-.12),y(6,-1.62,0,-1.05),y(9,-1.55,0,1.05)),Jn(o,16,0,[.2,-.25,.1][b],0)}}this.fw<1&&(this.fw=Math.min(1,this.fw+t/(f==="zipla"?.1:.26)),Di.set(o),zr.set(this.Pp),qa(zr,Di,Ct(0,1,this.fw)),o.set(zr));let d=De.h.K[c?"e":"k"],m=this.b,v=d.C[0][1]/De.h.K.k.C[0][1];if(f!=="sabit"&&f!=="alkis"&&f!=="sarki"&&(Jn(o,20,0,0,c?.07:.13),Jn(o,32,0,0,c?-.07:-.13)),f!=="sabit"&&f!=="dans"&&f!=="sevin")for(let y of[16]){let b=yu.set(o[y],o[y+1],o[y+2],o[y+3]);b.slerp($y,.55),o[y]=b.x,o[y+1]=b.y,o[y+2]=b.z,o[y+3]=b.w}let g=this.bak||0,p=(n.peek||0)+g;p&&Jn(o,16,0,p,0);for(let y of[19,21])Jn(o,y*4,-.22,0,0);for(let y of[20,22])Jn(o,y*4,-.34,0,0);if(this.heel){for(let y of[13,16])Jn(o,y*4,this.heel,0,0);for(let y of[23,24])Jn(o,y*4,-this.heel,0,0)}for(let y=0;y<25;y++)m[y].quaternion.set(o[y*4],o[y*4+1],o[y*4+2],o[y*4+3]);m[0].position.set(o[100]*.1*(n.kok?1:.6),o[101]*.1*v+(this.hy||0),o[102]*.1*(n.kok?1:.6)),(this.blink-=t)<0&&(this.blink=2+Math.random()*3.6);let A=this.blink<.16?1-Math.abs(this.blink-.08)/.08:0,E=this.yuz;if(E&&E.morphTargetInfluences){let y=E.morphTargetInfluences;y[0]=A;let b=(this.gul||0)*.6;y[1]+=(b-y[1])*(1-Math.exp(-t*6));let M=r==="talk"||r==="sarki"?.28+.3*Math.sin(s*13)*Math.sin(s*5.3):0;y[2]+=(Math.max(0,M)-y[2])*(1-Math.exp(-t*18));for(let x of[this.kr,this.kas])if(x&&x.morphTargetInfluences)for(let w=0;w<3;w++)x.morphTargetInfluences[w]=y[w]}}seviye(t){this.lv=t,t&&(this.hz[t]=1);for(let e of this.parts||[]){let n=e.gs||(e.gs=[e.geometry]),s=n[0].index?n[0].index.count/3:0,r=n[0].boundingBox||(n[0].computeBoundingBox(),n[0].boundingBox),o=Math.max(r.max.x-r.min.x,r.max.y-r.min.y,r.max.z-r.min.z);if(e.visible=!(t===2&&o<.16),!t){e.geometry=n[0];continue}n[t]||(n[t]=s<120?n[0]:Zy(n[0],t===2?.042:.02)),e.geometry=n[t]}}dispose(){_u.delete(this),this.tok=-1,this.oldu=1,(this.parts||[]).forEach(t=>(t.gs||[t.geometry]).forEach(e=>e&&e.dispose())),this.tm&&this.tm.userData.use--,this.sa&&this.sa.dispose(),this.sc&&this.sc.dispose()}};Ya.p=null;function Wm(i,t){return _i.max=i,_i.skin=t,Ya.p||(Ya.p=Ya())}var Xt=Math.PI,Ee={night:{value:0},time:{value:0},sun:{value:new W(.5,.6,.3)},sunC:{value:new Yt("#fff")},top:{value:new Yt("#4d8fe0")},hor:{value:new Yt("#dfeaf6")},cloud:{value:new Yt("#ffffff")},fogC:{value:new Yt("#dfeaf6")},stars:{value:0}},Eu=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec3 pNr(vec3 p,vec3 n,float h){vec3 sx=dFdx(p),sy=dFdy(p),r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);vec3 o=abs(d)*n-g;float l=dot(o,o);return l>1e-20?o*inversesqrt(l):n;}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+17.1;a*=.5;}return s;}
`;function bh(i={}){let t=new rn({vertexColors:!0,envMapIntensity:.8,...i});return t.onBeforeCompile=e=>{e.uniforms.uNight=Ee.night,e.uniforms.uTime=Ee.time,e.vertexShader=`attribute vec3 aM;attribute vec2 aU;varying vec3 vMt;varying vec2 vUq;varying vec3 vW;varying vec3 vWN;varying float vS;uniform float uTime;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMt=aM;vUq=aU;mat4 mm=modelMatrix;
 #ifdef USE_INSTANCING
 mm=modelMatrix*instanceMatrix;
 #endif
 vec3 io=(mm*vec4(0.,0.,0.,1.)).xyz;vS=fract(sin(dot(floor(io*3.1+.5),vec3(12.98,78.23,37.71)))*43758.54);vW=(mm*vec4(position,1.)).xyz;vWN=normalize(mat3(mm)*normal);
 if(aM.z>9.5&&aM.z<10.5){float a=uTime*1.3+vW.x*.35+vW.z*.28;transformed.x+=sin(a)*.05*aU.y;transformed.z+=cos(a*.83)*.045*aU.y;}`),e.fragmentShader=`varying vec3 vMt;varying vec2 vUq;varying vec3 vW;varying vec3 vWN;varying float vS;uniform float uNight;uniform float uTime;
`+Eu+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float ty=floor(vMt.z+.5),bump=0.;vec3 an=abs(vWN);vec2 q=an.y>.6?vW.xz:(an.x>an.z?vW.zy:vW.xy);float dz=length(fwidth(q));float near=clamp(1.-dz*7.,0.,1.),mid=clamp(1.-dz*1.6,0.,1.);
 float rgh=1.;{float lu=dot(diffuseColor.rgb,vec3(.3,.59,.11));float sa=ty==0.?.66:ty==10.?.74:ty==9.?.7:ty==8.?.8:ty>10.5&&ty<11.5?.9:1.;diffuseColor.rgb=mix(vec3(lu),diffuseColor.rgb,sa);}
 if(ty==0.){float g=fbm(q*.55),st=n2(vec2(q.x*2.3,q.y*.22));diffuseColor.rgb*=.86+.2*g+.05*st;diffuseColor.rgb*=mix(1.,.94+.1*n2(q*9.),near);diffuseColor.rgb*=mix(.66,1.,smoothstep(0.,2.2,vW.y+.8*(fbm(q*1.3)-.5)));float ak=smoothstep(.62,.9,n2(vec2(q.x*3.1,q.y*.16+7.)))*smoothstep(.35,.7,fbm(q*.23+9.));diffuseColor.rgb*=1.-.22*ak;float ds=smoothstep(.735,.745,fbm(q*.42+31.));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.72+vec3(.07,.05,.035),ds*.8*mid);bump=(n2(q*14.)*.0035+n2(q*46.)*.0016)*near-ds*.006*mid;}
 else if(ty==4.){float m2=clamp(1.-dz*5.6,0.,1.);vec2 k=q*vec2(4.7,8.6);k.x+=.5*mod(floor(k.y),2.)+.12*(h1(vec2(floor(k.y),2.))-.5);vec2 f=fract(k),c=floor(k);f+=.05*(vec2(n2(q*23.),n2(q*23.+5.))-.5);float j=min(min(f.x,1.-f.x)*1.7,min(f.y,1.-f.y));float ln=smoothstep(.03,.15,j);float hc=h1(c);vec3 tas=diffuseColor.rgb*(.72+.46*hc)*mix(vec3(1.),vec3(1.04,.98,.93),h1(c+4.));tas*=.9+.2*n2(q*31.);diffuseColor.rgb=mix(diffuseColor.rgb*.88,mix(diffuseColor.rgb*.40,tas,ln),m2)*(.78+.36*fbm(q*.22));bump=(ln*.010+hc*.004*ln+n2(q*34.)*.0016)*m2;rgh=mix(1.,.80+.25*n2(q*3.),m2);}
 else if(ty==5.){float gr=n2(q*58.);diffuseColor.rgb*=.78+.34*fbm(q*.18)+mix(0.,.62*(gr-.5),near);diffuseColor.rgb*=1.-.16*smoothstep(.5,.8,fbm(q*vec2(.9,.12)+4.));bump=(gr*.0042+n2(q*21.)*.002)*near;rgh=.86+.2*fbm(q*.6);float cr=abs(fbm(q*.32+3.)-.5);diffuseColor.rgb*=mix(1.,.8,(1.-smoothstep(0.,.006,cr))*near);}
 else if(ty==6.){vec2 k=q*vec2(1.1,2.1);k.x+=.5*mod(floor(k.y),2.);vec2 f=fract(k),c=floor(k);float ln=smoothstep(.015,.07,min(min(f.x,1.-f.x)*1.7,min(f.y,1.-f.y)));diffuseColor.rgb*=mix(.92,mix(.55,1.,ln)*(.74+.42*h1(c)),mid)*(.80+.34*fbm(q*.6))*(.9+.2*n2(q*13.));bump=(ln*.012+n2(q*17.)*.004)*mid;}
 else if(ty==7.){float k=q.y*5.;diffuseColor.rgb*=mix(.92,mix(.7,1.,smoothstep(.02,.12,fract(k)))*(.9+.16*h1(vec2(floor(k),3.))),mid)*(.92+.16*n2(vec2(q.x*.8,q.y*14.)));}
 else if(ty==8.){vec2 k=vec2((an.x>an.z?vW.z:vW.x)*3.2,vW.y*4.6);float r=abs(sin(k.x*3.14159));diffuseColor.rgb*=mix(.82,(.46+.6*r)*(.74+.46*h1(floor(k))),mid)*(.82+.3*fbm(vW.xz*.7));bump=r*.03*mid;}
 else if(ty==9.){diffuseColor.rgb*=.72+.5*fbm(q*.7)+mix(0.,.4*(n2(q*vec2(19.,17.))-.5),near);}
 else if(ty==10.){diffuseColor.rgb*=.7+.42*vUq.y+.25*(n2(vW.xz*2.2+vW.y)-.5);vec2 lq=an.y>.5?vW.xz:(an.x>an.z?vW.zy:vW.xy);float lk=clamp(1.-dz*3.2,0.,1.),lf=n2(lq*15.+vS*9.)*.55+n2(lq*34.)*.45;if(lf<.36*smoothstep(.04,.4,lk))discard;diffuseColor.rgb*=mix(1.,.42+1.15*lf,lk);bump=lf*.05*lk;rgh=.8;}
 else if(ty==12.){vec2 k=q*vec2(.55,.4),f=fract(k),c=floor(k);float w=step(.12,f.x)*step(.2,f.y);diffuseColor.rgb*=mix(1.12,.72+.2*h1(c),w);}
 float lit=step(vS,.62)*uNight;if(ty==1.){diffuseColor.rgb*=mix(1.,.5,uNight);}
`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vMt.x*rgh,.03,1.);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(bump!=0.)normal=pNr(-vViewPosition,normal,bump);`).replace("#include <metalnessmap_fragment>","float metalnessFactor=vMt.y;").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(ty==1.){float cur=smoothstep(.1,.5,abs(vUq.x-.5)*2.+.15*sin(vUq.y*20.));vec3 w=mix(vec3(1.,.72,.38),vec3(1.,.86,.66),fract(vS*7.3));if(fract(vS*13.7)>.93)w=vec3(.45,.65,1.);totalEmissiveRadiance+=w*lit*(.75+.5*fract(vS*31.))*mix(1.,.72,cur);}
 else if(ty==12.){vec2 k=q*vec2(.55,.4),f=fract(k),c=floor(k);totalEmissiveRadiance+=vec3(1.,.8,.5)*step(.12,f.x)*step(.2,f.y)*step(.62,h1(c+vS))*uNight*.8;}
 else if(ty==2.)totalEmissiveRadiance+=diffuseColor.rgb*(.12+3.4*uNight);
 else if(ty==3.)totalEmissiveRadiance+=diffuseColor.rgb*(.35+1.9*uNight);
 else if(ty==10.)totalEmissiveRadiance+=diffuseColor.rgb*.09*(1.-uNight);`)},t.customProgramCacheKey=()=>"gmw5"+(i.side||0),t}var Mi=[.86,0,0],Dn=[.08,.3,1],As=[.4,0,2],Fr=[.4,0,3],_h=[.88,0,4],Jy=[.95,0,5],xe=[.9,0,6],on=[.7,0,7],$a=[.82,0,8],Nr=[1,0,9],Qs=[.8,0,10],Kt=[.6,0,11],bn=[.32,.85,11],Ji=[.14,.1,11],Si=[.24,1,11],Ti=[.9,0,11];function Ae(i,t,e,n={}){let s=n.e||.32,r=f=>Math.sign(f)*Math.pow(Math.abs(f),s),o=n.nu||20,a=n.nv||10,c=n.taper||0,l=n.tz||0;return i.grid(o,a,(f,u)=>{let h=(f-.5)*2*Xt,d=(u-.5)*Xt,m=r(Math.cos(d))*r(Math.sin(h)),v=r(Math.sin(d)),g=r(Math.cos(d))*r(Math.cos(h)),p=1-c*(v+1)/2,A=[m*e[0]*p,v*e[1],g*e[2]*p+l*(v+1)/2];if(n.bend&&(A=n.bend(A,m,v,g)),n.ry){let E=Math.sin(n.ry),y=Math.cos(n.ry);A=[A[0]*y+A[2]*E,A[1],-A[0]*E+A[2]*y]}return[t[0]+A[0],t[1]+A[1],t[2]+A[2]]},{wrap:!0,out:()=>t,col:n.col||"#fff",mat:n.mat||Kt})}var ye=(i,t,e,n,s,r,o={})=>i.add(new de(o.r2===void 0?s:o.r2,s,r,o.n||16,1,!!o.open),{at:[t,e+r/2,n],col:o.col||"#fff",mat:o.mat||Kt,rot:o.rot||null}),wu=(i,t,e,n,s,r={})=>i.add(new xo(s,r.n||28,14,0,2*Xt,0,Xt/2),{at:[t,e,n],s:[1,r.sy||1,1],col:r.col||"#8d9bb0",mat:r.mat||[.45,.5,11]});function Au(){let i=new Ye({side:En,depthWrite:!1,fog:!1,uniforms:{sun:Ee.sun,sunC:Ee.sunC,top:Ee.top,hor:Ee.hor,cl:Ee.cloud,t:Ee.time,st:Ee.stars},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Eu.replace(/vec3 pNr[^\n]*\n/,"")+`varying vec3 d;uniform vec3 sun,sunC,top,hor,cl;uniform float t,st;void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.75,y),.62));float s=max(dot(v,normalize(sun)),0.);
 c+=sunC*(pow(s,6.)*.16+pow(s,48.)*.3)*(1.-st*.8);c+=sunC*smoothstep(.99955,.99985,s)*9.*step(-.06,sun.y);
 vec3 mo=normalize(vec3(-sun.x,max(.45,-sun.y),-sun.z));float mm=dot(v,mo);c+=vec3(.9,.94,1.)*st*(smoothstep(.99935,.9995,mm)*1.6+pow(max(mm,0.),220.)*.25);
 if(v.y>.015){vec2 p=v.xz/(v.y+.16)*1.25+vec2(t*.006,t*.002);float f=fbm(p*1.1+fbm(p*.7)*.9);float a=smoothstep(.47,.78,f)*smoothstep(.015,.2,v.y);float lt=smoothstep(.45,.95,fbm(p*1.1+normalize(sun).xz*.16+fbm(p*.7)*.9));vec3 cc=mix(cl*1.06,cl*.74+hor*.08,lt);c=mix(c,cc,a*.9);
 vec2 g=floor(v.xz/(v.y+.35)*150.);float h=h1(g);c+=vec3(.9,.95,1.)*st*step(.9965,h)*(1.-a)*(.55+.45*sin(t*2.+h*900.))*1.2;}
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),t=new ee(new xo(900,32,20),i);return t.frustumCulled=!1,t.renderOrder=9,t}var Mh=[[0,"#0a1236","#26305e","#2b3568","#8fa8ff",.05],[5,"#121a48","#45406f","#4a4678","#9fb0ff",.08],[6.4,"#4a6fc0","#f7b38a","#f4c3a8","#ffb27a",1.3],[8,"#4a93e6","#d3e4f4","#ffffff","#fff0d8",2.5],[13,"#3f8ce4","#cfe4f6","#ffffff","#fff6e8",3.1],[16.5,"#4a8fe0","#f2e2cb","#fff4e6","#ffe2b4",2.9],[18.2,"#4f74c4","#ffb27c","#ffd0ae","#ffab66",2.3],[19.3,"#3a4796","#f28a7c","#c98aa8","#ff8458",.9],[20.4,"#141c50","#4d4580","#3d3c70","#93a6ff",.1],[24,"#0a1236","#26305e","#2b3568","#8fa8ff",.05]],Za=new Yt,jy=new Yt;function Sh(i,t){let e=0;for(;e<Mh.length-2&&i>=Mh[e+1][0];)e++;let n=Mh[e],s=Mh[e+1],r=he((i-n[0])/(s[0]-n[0])),o=(f,u)=>u.copy(Za.set(n[f])).lerp(jy.set(s[f]),r);o(1,Ee.top.value),o(2,Ee.hor.value),o(3,Ee.cloud.value),o(4,Ee.sunC.value);let a=pt(n[5],s[5],r),c=(i-6)/13.6*Xt;Ee.sun.value.set(-Math.cos(c)*-.72,Math.sin(c)*.86,.5).normalize();let l=i<12?1-Ct(5.4,6.9,i):Ct(18.7,20.1,i);if(Ee.night.value=l,Ee.stars.value=l,Ee.fogC.value.copy(Ee.hor.value).lerp(Za.set("#8fb6e0"),.18*(1-l)),t){let f=Ee.sun.value.clone();f.y<.13&&(l>.5?f.set(-f.x,.75,.42):f.y=.13),t.dir.copy(f.normalize()),t.sun.color.copy(Ee.sunC.value),t.sun.intensity=pt(a*1.28,.62,l),t.hemi.color.copy(Ee.top.value).lerp(Za.set("#ffffff"),.68),t.hemi.groundColor.copy(Ee.hor.value).multiplyScalar(.62).lerp(Za.set("#6b5a62"),.35),t.hemi.intensity=pt(.78,.75,l),t.scene.fog.color.copy(Ee.fogC.value),t.scene.environmentIntensity=pt(.62,.38,l)}}function Qy(i,t=760,e=1500){let n=new is(t,e,110,150);n.rotateX(-Xt/2),n.translate(i+t/2,0,0);{let o=n.attributes.position;for(let a=0;a<o.count;a++){let c=(o.getX(a)-i)/t;o.setX(a,i+t*Math.pow(c,1.7));let l=o.getZ(a)/(e/2);o.setZ(a,Math.sign(l)*Math.pow(Math.abs(l),1.7)*e/2)}}let s=new Ye({uniforms:{t:Ee.time,sun:Ee.sun,sunC:Ee.sunC,top:Ee.top,hor:Ee.hor,fogC:Ee.fogC,night:Ee.night,sx:{value:i},isl:{value:new Ie(0,0,0,0)},boat:{value:[new Ie(0,0,1,0),new Ie(0,0,1,0),new Ie(0,0,1,0)]}},vertexShader:`uniform float t;varying vec3 w;varying float hgt;vec3 wv(vec2 p,vec2 d,float L,float A,float s){float k=6.28318/L,f=k*(dot(d,p)-s*t);return vec3(d.x*A*.8*cos(f),A*sin(f),d.y*A*.8*cos(f));}
 void main(){vec3 p=position;vec3 o=wv(p.xz,normalize(vec2(.8,.6)),17.,.17,2.6)+wv(p.xz,normalize(vec2(-.5,.85)),9.,.09,2.1)+wv(p.xz,normalize(vec2(.95,-.3)),5.2,.05,1.7);float k=smoothstep(0.,14.,p.x-${i.toFixed(1)});p+=o*k;hgt=o.y*k;w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Eu.replace(/vec3 pNr[^\n]*\n/,"")+`uniform float t,night,sx;uniform vec3 sun,sunC,top,hor,fogC;uniform vec4 isl;uniform vec4 boat[3];varying vec3 w;varying float hgt;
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
 }`}),r=new ee(n,s);return r.frustumCulled=!1,r}var qm=new ae,t_=new Nn,Ym=new W,e_=new W,n_=new kn,bi=class i{constructor(){this.L=[]}add(t,e,n,s=0,r=1,o=null){this.L.push([t,e,n,s,r,o])}mesh(t,e,n=!0){if(!this.L.length)return new Tn;if((t.index?t.index.count:t.attributes.position.count)/3*this.L.length>9e3&&!this.alt){let o=new Map,a=this.L,c=new Tn;for(let l of a){let f=Math.floor((l[0]+400)/52)+"_"+Math.floor((l[2]+800)/52),u=o.get(f);u||(u=new i,u.alt=1,o.set(f,u)),u.L.push(l)}for(let l of o.values())c.add(l.mesh(t,e,n));return c}let r=new ns(t,e,this.L.length);return this.L.forEach(([o,a,c,l,f,u],h)=>{let d=Array.isArray(f)?f:[f,f,f];qm.compose(Ym.set(o,a,c),t_.setFromEuler(n_.set(0,l,0)),e_.set(...d)),r.setMatrixAt(h,qm),u&&r.setColorAt(h,Za.set(u))}),r.castShadow=n,r.receiveShadow=!0,r.computeBoundingSphere(),r}},Cu=["#ffffff","#2f3b57","#d9374a","#9aa4b2","#2c2c34","#3f7fbf","#4c9a78","#e9dcc3"];function Ru(i,t={}){let e=new Te,n="#1c2836",s=2.05,r=.86;if(Ae(e,[0,.56,0],[r,.33,s],{e:.36,col:i,mat:Ji,nu:36,nv:14,bend:(o,a,c,l)=>(c>.2&&(o[1]-=.13*Math.pow(Math.max(0,l),3)+.07*Math.pow(Math.max(0,-l),4)),o)}),t.cab!==!1){Ae(e,[0,1.02,-.22],[r*.86,.36,1.12],{e:.42,taper:.2,col:n,mat:[.05,.55,11],nu:28,nv:12}),Ae(e,[0,1.36,-.24],[r*.68,.055,.78],{e:.5,col:i,mat:Ji});for(let o of[-1,1])for(let a of[-.86,.02,.66])e.box(o*r*.78,1.06,a-.1,.05,.56,.07,{col:i,mat:Ji,rot:[a>.5?-.6:a<-.5?.42:0,0,o*.22]})}else{e.grid(12,4,(o,a)=>[(o-.5)*1.5*(1-.1*a),.86+a*.4,.62-a*.26-Math.abs(o-.5)*.25],{col:"#9fc6dc",mat:[.03,.3,11],out:()=>[0,.8,-1]}),Ae(e,[0,.86,-.2],[r*.74,.07,.85],{e:.3,col:"#5a2c3c",mat:Ti});for(let o of[-1,1])Ae(e,[o*.36,.9,-.12],[.28,.13,.28],{e:.4,col:"#fff2e6",mat:Ti}),Ae(e,[o*.36,1.12,-.42],[.28,.3,.08],{e:.4,col:"#fff2e6",mat:Ti});Ae(e,[0,.95,-1.15],[r*.7,.1,.28],{e:.5,col:"#fff2e6",mat:Ti}),e.add(new On(.17,.024,8,20),{at:[.36,1.05,.32],rot:[-.5,0,0],col:"#2a2230",mat:Ti})}for(let o of[-1,1]){for(let a of[1.28,-1.28])e.add(new de(.34,.34,.24,22),{at:[o*.78,.34,a],rot:[0,0,Xt/2],col:"#17161c",mat:Ti}),e.add(new de(.2,.2,.26,14),{at:[o*.785,.34,a],rot:[0,0,Xt/2],col:"#d5dbe4",mat:bn}),e.add(new On(.4,.05,6,16,Xt),{at:[o*.84,.36,a],rot:[0,Xt/2,0],col:jt(i,.72),mat:Kt});e.ell([o*.56,.62,1.98],[.17,.12,.08],{col:"#fff6dc",mat:As}),e.box(o*.62,.66,-2.02,.26,.12,.06,{col:"#e0202c",mat:As}),e.box(o*.94,.98,.52,.14,.1,.07,{col:i,mat:Ji}),e.box(o*.872,.68,-.1,.02,.03,.18,{col:"#d5dbe4",mat:bn})}if(e.box(0,.4,2.04,1.1,.1,.06,{col:"#23232b",mat:Ti}),e.box(0,.42,2.07,.42,.1,.02,{col:"#ffffff",mat:Kt}),e.box(0,.45,-2.06,.42,.1,.02,{col:"#ffffff",mat:Kt}),e.box(0,.27,0,1.6,.1,3.9,{col:"#202028",mat:Ti}),t.taxi){Ae(e,[0,1.48,-.2],[.26,.09,.1],{e:.4,col:"#fff3b0",mat:As});for(let o=0;o<14;o++)for(let a of[-1,1])e.box(a*.872,.76+o%2*.05,-1+o*.15,.012,.05,.075,{col:"#16151a",mat:Kt})}return e.build()}function Pu(){let i=new Te,t=e=>4.3*Math.pow(Math.max(0,1-Math.pow(Math.abs(e)/21,3.2)),.55);i.grid(60,7,(e,n)=>{let s=e<.5?1:-1,r=e<.5?e*2:2-e*2,o=pt(-21,21,r),a=pt(-1.2,2.3+.9*Math.pow(Math.abs(o)/21,2.4),n);return[o*(.93+.07*n),a,s*t(o)*(.72+.28*Math.pow(n,.5))]},{wrap:!0,out:()=>[0,0,0],col:(e,n)=>n<.34?"#7a2030":n<.82?"#f6f4ee":"#f2b532",mat:Kt}),i.grid(40,2,(e,n)=>{let s=pt(-20,20,e);return[s,2.35+.8*Math.pow(Math.abs(s)/21,2.4),(n-.5)*2*t(s)]},{out:()=>[0,-9,0],col:"#b98d5a",mat:on}),Ae(i,[0,3.75,0],[14,1.35,3.4],{e:.16,col:"#fbfaf4",mat:Kt,nu:32}),Ae(i,[-.6,6.3,0],[11,1.15,3.1],{e:.16,col:"#fbfaf4",mat:Kt,nu:32});for(let e of[5.15,7.5])Ae(i,[-.4,e,0],[e<6?14.6:11.7,.1,3.9],{e:.2,col:"#f2b532",mat:Kt});for(let e=0;e<17;e++)for(let n of[-1,1])i.box(-12.6+e*1.58,3.85,n*3.42,1.1,.95,.05,{col:"#4e7186",mat:Dn});for(let e=0;e<13;e++)for(let n of[-1,1])i.box(-10.2+e*1.56,6.4,n*3.12,1.1,.85,.05,{col:"#4e7186",mat:Dn});Ae(i,[8.2,8.4,0],[1.7,.95,2],{e:.2,col:"#fbfaf4",mat:Kt}),i.box(9.5,8.55,0,.7,.7,3.2,{col:"#4e7186",mat:Dn}),ye(i,-1.5,7.5,0,1.15,3.6,{r2:.98,n:22,col:"#f2b532"}),ye(i,-1.5,10.1,0,1.04,.8,{r2:1,n:22,col:"#1f2230"}),ye(i,-1.5,9.3,0,1.06,.5,{r2:1.04,n:22,col:"#d02a35"}),ye(i,10.4,7.5,0,.07,5.5,{col:"#ffffff"}),ye(i,-9.8,7.5,0,.07,4,{col:"#ffffff"}),i.grid(10,5,(e,n)=>[-9.8-e*2.2,10.2+n*1.3,.18*Math.sin(e*6)],{col:"#d8202c",mat:Kt});for(let e=0;e<22;e++)for(let n of[-1,1])ye(i,-11.4+e*1.04,7.6,n*3.7,.03,.9,{n:5,col:"#ffffff"});for(let e of[-1,1])for(let n of[8.05,8.5])i.box(-.4,n,e*3.7,22.6,.05,.05,{col:"#ffffff",mat:Kt});for(let e of[-1,1])for(let n of[-7,0,7])i.add(new On(.36,.12,8,18),{at:[n,4.95,e*3.95],col:n?"#ff6a3a":"#ffffff",mat:Kt});return i.build()}function $m(i){let t=new Te;return t.grid(28,5,(e,n)=>{let s=e<.5?1:-1,r=e<.5?e*2:2-e*2,o=pt(-3,3,r);return[o,pt(-.35,.75+.35*Math.pow(Math.max(0,o/3),2),n),s*1.05*Math.pow(Math.max(0,1-Math.pow(Math.abs(o)/3,2.6)),.6)*(.6+.4*n)]},{wrap:!0,out:()=>[0,.2,0],col:(e,n)=>n>.75?"#ffffff":i,mat:Kt}),t.box(0,.45,0,4.6,.05,1.5,{col:"#b98d5a",mat:on}),Ae(t,[-.7,1.15,0],[.8,.65,.6],{e:.25,col:"#ffffff",mat:Kt}),t.box(-.1,1.3,0,.45,.45,1,{col:"#4e7186",mat:Dn}),ye(t,1,.5,0,.04,2.6,{col:"#e9e2d2"}),t.build()}function Zm(){let i=new Te;Ae(i,[0,.95,0],[1.1,.55,3.9],{e:.2,col:"#c5222f",mat:Ji,nu:28}),Ae(i,[0,2.05,0],[1.06,.62,3.8],{e:.18,col:"#f7ecd2",mat:Ji,nu:28}),Ae(i,[0,2.85,0],[1.12,.16,4],{e:.3,col:"#e9dfc6",mat:Kt}),Ae(i,[0,3.08,0],[.7,.12,3],{e:.3,col:"#c5222f",mat:Kt});for(let t=0;t<6;t++)for(let e of[-1,1])i.box(e*1.07,2.1,-2.9+t*1.16,.05,.8,.92,{col:"#54788c",mat:Dn});for(let t of[-1,1])i.box(0,2.1,t*3.8,1.6,.8,.08,{col:"#54788c",mat:Dn}),i.ell([0,1.15,t*3.94],[.17,.17,.08],{col:"#fff1c4",mat:As}),i.box(0,2.68,t*3.96,1.3,.26,.06,{col:"#1c1c24",mat:Kt});i.box(0,.35,0,1.5,.35,5,{col:"#1d1d25",mat:Ti});for(let t=0;t<14;t++)for(let e of[-1,1])i.box(e*1.11,.95,-3.2+t*.49,.02,.06,.3,{col:wi,mat:Si});return ye(i,0,3.2,0,.04,2.2,{col:"#22222a",rot:[.35,0,0]}),i.build()}var wi="#f2b740";function i_(i,t){let e=new Te,n=_n(i*77+5);if(i===2)return ye(e,0,0,0,.16,1.2,{col:"#6a4c38",mat:on,n:7}),e.grid(12,14,(o,a)=>{let c=o*2*Xt,l=.92*Math.sin(Xt*Math.pow(a,.62))*(1+.12*Math.sin(c*5+a*17));return[Math.sin(c)*l,.7+a*7,Math.cos(c)*l]},{wrap:!0,out:o=>[0,o[1],0],col:(o,a)=>Zn("#1f4f38","#3f7d4c",a),mat:Qs}),e.build();let s=i===0?["#2f5a2c","#6f9a48"]:i===1?["#a8486f","#d98fae"]:["#41692f","#8aa851"];e.tube([[0,0,0],[.06,1.3,.03],[-.04,2.6,0]],o=>.21*(1.2-.6*o),{seg:8,n:6,col:"#77604c",mat:on});for(let o=0;o<4;o++){let a=o*1.7;e.tube([[0,2.1,0],[Math.sin(a)*.7,3,Math.cos(a)*.7],[Math.sin(a)*1.2,3.8,Math.cos(a)*1.2]],c=>.1*(1-.7*c),{seg:5,n:5,col:"#77604c",mat:on})}let r=t?9:16;for(let o=0;o<r;o++){let a=o*2.4,c=3.1+o/r*2.3+n()*.4,l=(o<r-3?1.35:.5)*(.55+n()*.6),f=(1.05+n()*.35)*(o>r-4?.86:1),u=Math.sin(a)*l,h=Math.cos(a)*l,d=e.u.length,m=n()*9;e.grid(t?8:11,t?6:8,(v,g)=>{let p=v*2*Xt,A=g*Xt,E=f*(1+.13*Math.sin(p*3+m)*Math.sin(A*4+m)+.09*Math.sin(p*7+A*5));return[u+Math.sin(A)*Math.sin(p)*E,c-Math.cos(A)*E*.82,h+Math.sin(A)*Math.cos(p)*E]},{wrap:!0,out:()=>[u,c,h],col:(v,g,p)=>Zn(s[0],s[1],he((p[1]-2.6)/3.4)*.8+n()*.2),mat:Qs});for(let v=d;v<e.u.length;v+=2)e.u[v+1]=he((e.p[v/2*3+1]-2)/4)}return e.build()}function s_(){let i=new Te;ye(i,0,0,0,.16,.5,{r2:.11,n:10,col:"#23303a",mat:bn}),ye(i,0,.5,0,.055,3.7,{n:8,col:"#23303a",mat:bn});for(let t of[-1,1])i.tube([[0,3.7,0],[t*.35,4.15,0],[t*.68,3.95,0]],.032,{seg:6,n:9,col:"#23303a",mat:bn}),ye(i,t*.68,3.46,0,.11,.4,{r2:.17,n:6,col:"#ffe2a6",mat:As}),i.add(new mn(.24,.2,6),{at:[t*.68,3.96,0],col:"#23303a",mat:bn});return i.ell([0,4.28,0],[.07,.12,.07],{nu:7,nv:5,col:"#23303a",mat:bn}),i.build()}function r_(){let i=new Te;for(let t=0;t<4;t++)i.box(0,.46,-.2+t*.13,1.7,.045,.1,{col:"#a8703f",mat:on});for(let t=0;t<3;t++)i.box(0,.62+t*.14,-.28-t*.03,1.7,.1,.04,{col:"#a8703f",mat:on});for(let t of[-1,1])i.box(t*.7,.23,0,.06,.46,.5,{col:"#23303a",mat:bn}),i.box(t*.7,.7,-.29,.06,.55,.05,{col:"#23303a",mat:bn});return i.build()}function Km(i){let t=new Te;t.ell([0,.15,-.03],[.085,.14,.12],{col:i}),t.ell([0,.11,-.1],[.1,.1,.11],{col:i}),t.ell([0,.34,.05],[.082,.075,.075],{col:i});for(let e of[-1,1])t.add(new mn(.032,.06,4),{at:[e*.045,.42,.04],col:i}),t.ell([e*.032,.35,.118],[.014,.018,.008],{nu:7,nv:5,col:"#1b2a1a",mat:Ji}),t.tube([[e*.045,.2,.07],[e*.045,.02,.09]],.026,{seg:6,n:3,col:i});return t.ell([0,.32,.125],[.012,.009,.01],{nu:6,nv:4,col:"#ff8fa0"}),t.tube([[0,.04,-.2],[.14,.03,-.16],[.17,.05,-.02],[.12,.06,.08]],.026,{seg:6,n:12,col:jt(i,.86)}),t.build()}function Jm(){let i=new Te;return i.ell([0,0,0],[.09,.08,.26],{nu:10,nv:7,col:"#ffffff"}),i.ell([0,.05,.25],[.06,.06,.08],{nu:8,nv:6,col:"#ffffff"}),i.add(new mn(.022,.09,5),{at:[0,.04,.35],rot:[Xt/2,0,0],col:"#f5a623"}),[i.build(),(()=>{let t=new Te;return t.grid(8,3,(e,n)=>[e*.78,.1*Math.sin(e*2.6)-.02,(n-.5)*pt(.24,.05,e)-.12*e*e],{col:e=>e>.8?"#22242c":e>.3?"#c4ccd6":"#ffffff",mat:Kt}),t.build()})()]}var Tu=[24,-42,-102],o_=[12,10,10],Xm=[-110,-40,35,105],Or=[[-150,-107],[-97,-47],[-37,18]],js=[[-165,-114.5],[-105.5,-44.5],[-35.5,30.5],[39.5,100.5],[109.5,165]],Ka=class{constructor(t,e){this.S=t,this.cfg=e,this.root=new Tn,t.add(this.root),this.col=[],this.mat=bh(),this.mat2=bh({side:sn}),this.anim=[],this.lamps=[],this.map=[],this.V={},this.R=_n(e.seed||7),this.coast=e.coast!==!1,this.build()}wall(t,e,n,s,r=9){this.col.push([Math.min(t,n),Math.min(e,s),Math.max(t,n),Math.max(e,s),r])}mesh(t,e,n=!0){let s=t.build?t.build():t,r=s.index&&s.index.array;if(r&&r.length>5400){let a=s.attributes.position.array,c=new Map;for(let l=0;l<r.length;l+=3){let f=r[l]*3,u=r[l+1]*3,h=r[l+2]*3,d=Math.floor((a[f]+a[u]+a[h])/3/48+50)*1e3+Math.floor((a[f+2]+a[u+2]+a[h+2])/3/48+50),m=c.get(d);m||c.set(d,m=[]),m.push(r[l],r[l+1],r[l+2])}if(c.size>1){let l=new Tn;for(let f of c.values()){let u=new nn;for(let m in s.attributes)u.setAttribute(m,s.attributes[m]);u.setIndex(new Re(new r.constructor(f),1));let h=new ui;for(let m of f)h.expandByPoint(Ym.set(a[m*3],a[m*3+1],a[m*3+2]));u.boundingBox=h,u.boundingSphere=h.getBoundingSphere(new Yn);let d=new ee(u,e||this.mat);d.castShadow=n,d.receiveShadow=!0,l.add(d)}return this.root.add(l),l}}let o=new ee(s,e||this.mat);return o.castShadow=n,o.receiveShadow=!0,this.root.add(o),o}build(){let t=this.cfg,e=new Te,n=this.R,s=42,r=t.pal,o=this.I={win:new bi,win2:new bi,tr0:new bi,tr1:new bi,tr2:new bi,lamp:new bi,bench:new bi,pot:new bi,far:new bi};e.box(-59,-.5,0,202,1,360,{col:"#5e5d5b",mat:Jy});let a=(f,u,h,d,m="#c9bda9",v=_h)=>{let g=h-f,p=d-u;e.box((f+h)/2,.07,(u+d)/2,g-.24,.18,p-.24,{col:m,mat:v});for(let[A,E,y,b]of[[(f+h)/2,u+.12,g,.24],[(f+h)/2,d-.12,g,.24],[f+.12,(u+d)/2,.24,p-.48],[h-.12,(u+d)/2,.24,p-.48]])e.box(A,.075,E,y,.19,b,{col:"#e2dccf",mat:xe})};this.slabY=.16,this.gr=[];for(let[f,u]of Or)for(let[h,d]of js){let m=[f-2,h-2,u+(u===18?1.4:2),d+2];a(...m),this.gr.push(m),this.map.push(m)}this.gr.push([30,-172,42,172],[42,-3.7,58.5,3.7]),Tu.forEach((f,u)=>{for(let h=-172;h<172;h+=5.2)Xm.some(d=>Math.abs(d-h)<9)||e.box(f,.012,h,.16,.02,2.4,{col:"#f4f1e6",mat:Kt})}),Xm.forEach(f=>{for(let u=-104;u<17;u+=5.2)Tu.some((h,d)=>Math.abs(h-u)<10)||e.box(u,.012,f,2.4,.02,.16,{col:"#f4f1e6",mat:Kt});Tu.forEach((u,h)=>{let d=o_[h];for(let m=0;m<7;m++){let v=(m-3)*1.18;for(let g of[-1,1])e.box(u+v*(d/14),.013,f+g*3.9,.45,.02,2.2,{col:"#fbf8ee",mat:Kt}),h===0&&g>0||e.box(u+g*(d/2-1),.013,f+(m-3)*.68,2.2,.02,.4,{col:"#fbf8ee",mat:Kt})}})}),this.promenade(e,o,a),this.square(e,o),this.shopsRow(e,o),this.southRow(e,o),this.quarter(e,o),this.fillers(e,o),this.ring(e,o),this.coast&&(this.sea(),t.bridge&&this.bridge(),t.islet&&this.islet()),this.far(),this.wall(-400,-400,-149,400),this.wall(-400,-400,400,-164),this.wall(-400,164,400,400),this.coast||this.wall(42,-400,400,400),this.mesh(e);let c=this.mat;{let f=new Te,u="#fbf7ee";f.box(0,0,.02,1.18,1.72,.1,{col:u,mat:Kt}),f.grid(1,1,(d,m)=>[(d-.5)*.96,(m-.5)*1.5,.085],{col:"#5f8197",mat:Dn}),f.box(0,0,.095,.05,1.5,.03,{col:u,mat:Kt}),f.box(0,.22,.095,.96,.05,.03,{col:u,mat:Kt}),f.box(0,-.92,.1,1.36,.1,.24,{col:"#ece4d6",mat:xe}),f.box(0,.95,.07,1.34,.13,.18,{col:"#ece4d6",mat:xe}),this.root.add(o.win.mesh(f.build(),c,!1));let h=new Te;h.box(0,0,.02,1.3,2.1,.1,{col:"#54453c",mat:on}),h.grid(1,1,(d,m)=>[(d-.5)*1.08,(m-.5)*1.86,.085],{col:"#5f8197",mat:Dn}),h.box(0,0,.095,.06,1.86,.03,{col:"#54453c",mat:Kt}),h.box(0,-1.12,.42,1.7,.09,.86,{col:"#e6ded0",mat:xe});for(let d=0;d<8;d++)h.box(-.77+d*.22,-.72,.82,.03,.72,.03,{col:"#23262e",mat:bn});for(let d of[-1,1])for(let m=0;m<3;m++)h.box(d*.79,-.72,.22+m*.25,.03,.72,.03,{col:"#23262e",mat:bn});h.box(0,-.35,.82,1.66,.05,.05,{col:"#23262e",mat:bn});for(let d of[-1,1])h.box(d*.8,-.35,.45,.05,.05,.78,{col:"#23262e",mat:bn});for(let d=0;d<4;d++)h.ell([-.55+d*.37,-.6,.95],[.17,.14,.14],{nu:6,nv:4,col:["#e8406a","#ff8fc8","#4c9a5a","#ffd23f"][d],mat:Qs});this.root.add(o.win2.mesh(h.build(),c,!1))}let l=t.low;[["tr0",0],["tr1",1],["tr2",2]].forEach(([f,u])=>this.root.add(o[f].mesh(i_(u,l),c))),this.root.add(o.lamp.mesh(s_(),c),o.bench.mesh(r_(),c));{let f=new Te;f.grid(12,4,(u,h)=>{let d=u*2*Xt,m=[.24,.33,.36,.3,.01][Math.round(h*4)];return[Math.sin(d)*m,[0,.4,.5,.5,.44][Math.round(h*4)],Math.cos(d)*m]},{wrap:!0,out:()=>[0,.25,0],col:"#c06a45",mat:Mi});for(let u=0;u<9;u++){let h=u*2.4;f.ell([Math.sin(h)*.2,.62+u%3*.1,Math.cos(h)*.2],[.17,.16,.17],{nu:7,nv:5,col:u%3?"#4c8f4a":["#ff6fa8","#ffd23f","#ffffff"][u%9/3|0],mat:Qs})}this.root.add(o.pot.mesh(f.build(),c))}{let f=new is(1,1);f.rotateX(-Xt/2);let u=this.pool=new Ye({transparent:!0,depthWrite:!1,blending:Ii,uniforms:{n:Ee.night},vertexShader:"varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"uniform float n;varying vec2 u;void main(){float d=length(u)*2.;gl_FragColor=vec4(vec3(1.,.66,.32)*pow(max(0.,1.-d),1.7)*.55*n,1.);}"}),h=new bi;for(let[m,,v]of this.lamps)h.add(m,.2,v,0,11);let d=h.mesh(f,u,!1);d.receiveShadow=!1,d.renderOrder=3,this.root.add(d)}this.root.updateMatrixWorld(!0)}ground(t,e){for(let n of this.gr)if(t>n[0]&&t<n[2]&&e>n[1]&&e<n[3])return .16;return 0}tree(t,e,n,s=1){this.I["tr"+t].add(e,this.slabY,n,this.R()*6,s*(.85+this.R()*.35)),this.col.push([e-.28,n-.28,e+.28,n+.28,3])}lamp(t,e,n=0){this.I.lamp.add(t,this.slabY,e,n),this.lamps.push([t,3.6,e]),this.col.push([t-.16,e-.16,t+.16,e+.16,3])}bench(t,e,n){this.I.bench.add(t,this.slabY,e,n);let s=Math.abs(Math.cos(n))>.7;this.col.push([t-(s?.8:.3),e-(s?.3:.8),t+(s?.8:.3),e+(s?.3:.8),.9])}house(t,e,n,s,r,o,a,c={}){let l=this.R,f=this.I,u=3.3,h=c.g0||4,d=h+(o-1)*u,m=s-e,v=r-n,g=(e+s)/2,p=(n+r)/2,A=this.slabY,E=c.wood,y=E?on:c.stone?xe:Mi,b="#efe7d8";t.box(g,A+d/2,p,m,d,v,{col:a,mat:y}),t.box(g,A+.35,p,m+.16,.7,v+.16,{col:jt(a,.6),mat:xe}),t.box(g,A+h-.12,p,m+.26,.24,v+.26,{col:b,mat:xe}),t.box(g,A+d-.1,p,m+.5,.34,v+.5,{col:b,mat:xe}),t.box(g,A+d+.16,p,m+.8,.16,v+.8,{col:jt(b,.92),mat:xe}),this.wall(e,n,s,r,d),this.map.push([e,n,s,r,1]);let M=c.faces||"nsew";for(let x of M){let w=x==="n"||x==="s",_=w?m:v,T=Math.max(1,Math.floor((_-1)/2.35)),R=_/T,k={s:0,n:Xt,e:Xt/2,w:-Xt/2}[x],N=x==="e"?s:e,X=x==="s"?r:n,O=(B,Y)=>w?[e+B,X+(x==="s"?Y:-Y)]:[N+(x==="e"?Y:-Y),n+B],V=!c.plain&&l()<.5,$=c.cumba&&w&&_>6,F=-1,K=-1;if($){let B=Math.min(3.2,_*.42);F=_/2-B/2,K=_/2+B/2;let[Y,at]=O(_/2,.5);t.box(Y,A+h+(d-h)/2,at,B,d-h-.4,1,{col:jt(a,1.12),mat:y});for(let st of[-1,1]){let[Z,q]=O(_/2+st*(B/2-.3),.35);t.box(Z,A+h-.3,q,.2,.5,.6,{col:b,mat:Kt})}let[ft,ut]=O(_/2,.6);t.box(ft,A+d-.3,ut,B+.3,.2,1.4,{col:b,mat:Kt})}for(let B=1;B<o;B++)for(let Y=0;Y<T;Y++){let at=(Y+.5)*R,ft=A+h+(B-.5)*u+.05,ut=at>F&&at<K,[st,Z]=O(at,ut?1:0);(V&&!ut&&(Y+B)%2===0&&!E?f.win2:f.win).add(st,ft,Z,k)}if(c.shop&&M.indexOf(x)<(c.sf||1)){let B=Math.max(1,Math.round(_/4.6)),Y=_/B;for(let at=0;at<B;at++){let ft=(at+.5)*Y,ut=c.sc||["#e8406a","#2f8f7a","#f2a03d","#3f6fc0","#8b5cc7","#d9584a"][Math.floor(l()*6)];this.front(t,O,w,ft,Y-.5,h,ut,A,x)}}else for(let B=0;B<T;B++){let Y=(B+.5)*R,[at,ft]=O(Y,0);if(B===T>>1&&!c.nodoor){let[ut,st]=O(Y,.05);t.box(ut,A+1.3,st,w?1.3:.14,2.6,w?.14:1.3,{col:"#5c3b2c",mat:on});let[Z,q]=O(Y,.4);t.box(Z,A+2.8,q,w?1.7:.8,.1,w?.8:1.7,{col:b,mat:Kt})}else f.win.add(at,A+1.95,ft,k)}}if(c.roof==="flat"){t.box(g,A+d+.5,p,m-.2,.5,v-.2,{col:jt(a,.9),mat:Mi});for(let x=0;x<2;x++){let w=pt(e+1.4,s-1.4,l()),_=pt(n+1.4,r-1.4,l());ye(t,w,A+d+.7,_,.5,1.2,{n:12,col:"#dfe5ea",mat:Kt})}}else{let x=c.rh||Math.min(m,v)*.24,w=.62,_=e-w,T=s+w,R=n-w,k=r+w,N=A+d+.2,X=c.rc||"#c0593a",O=m>v,V=O?[_+(v+w*2)/2,p]:[g,R+(m+w*2)/2],$=O?[T-(v+w*2)/2,p]:[g,k-(m+w*2)/2],F=(Y,at,ft,ut)=>t.grid(1,1,(st,Z)=>Z<.5?st<.5?Y:at:st<.5?ut:ft,{col:X,mat:$a,out:()=>[g,N-3,p]}),K=[V[0],N+x,V[1]],B=[$[0],N+x,$[1]];O?(F([_,N,k],[T,N,k],B,K),F([T,N,R],[_,N,R],K,B),F([_,N,R],[_,N,k],K,K),F([T,N,k],[T,N,R],B,B)):(F([T,N,k],[T,N,R],K,B),F([_,N,R],[_,N,k],B,K),F([_,N,R],[T,N,R],K,K),F([T,N,k],[_,N,k],B,B)),t.box(pt(e,s,.3),N+x*.8,pt(n,r,.5),.7,x+.9,.7,{col:"#a9573f",mat:xe})}}front(t,e,n,s,r,o,a,c,l){let f=(h,d,m,v,g,p,A)=>{let[E,y]=e(h,d);t.box(E,c+m,y,n?v:p,g,n?p:v,A)};f(s,.06,1.75,r,3,.12,{col:jt(a,.7),mat:on}),f(s-r*.16,.13,1.7,r*.58,2.2,.06,{col:"#7fa3b5",mat:[.08,.3,1]}),f(s+r*.32,.13,1.3,r*.24,2.4,.06,{col:"#6d8fa2",mat:[.08,.3,1]}),f(s,.16,3.45,r,.62,.18,{col:a,mat:Kt}),f(s,.27,3.45,r*.62,.26,.04,{col:"#fff6e2",mat:Fr});let u=Math.round(r/.42);for(let h=0;h<u;h++){let d=s-r/2+(h+.5)*r/u,m=h%2?"#ffffff":a,[v,g]=e(d-r/u/2,.2),[p,A]=e(d+r/u/2,.2),[E,y]=e(d+r/u/2,1.45),[b,M]=e(d-r/u/2,1.45);t.grid(1,2,(x,w)=>{let _=w<.6?0:1,T=w===0?[[v,g],[p,A],3.1]:[[b,M],[E,y],w<.75?2.55:2.32],R=x<.5?T[0]:T[1];return[R[0],c+T[2],R[1]]},{col:m,mat:Kt,out:x=>{let w=e(d,.2);return[w[0],x[1]-2,w[1]]}}),t.grid(1,1,(x,w)=>{let _=w===0?[[v,g],[p,A],3.08]:[[b,M],[E,y],2.53],T=x<.5?_[0]:_[1];return[T[0],c+_[2],T[1]]},{col:jt(m,.8),mat:Kt,out:x=>{let w=e(d,.8);return[w[0],x[1]+3,w[1]]}})}}promenade(t,e,n){let s=this.R,r=172;if(!this.coast){for(let[u,h]of js)n(30,u,42,h);for(let u=-160;u<160;u+=11)this.tree(s()<.3?1:0,36,u);return}t.box(36,.07,0,11.7,.18,2*r,{col:"#d9cdb8",mat:_h}),t.box(30.12,.075,0,.24,.19,2*r,{col:"#e2dccf",mat:xe}),t.box(41.6,.2,0,.9,.6,2*r,{col:"#cfc5b2",mat:xe}),t.box(42,-1.6,0,.5,3.4,2*r,{col:"#9f9684",mat:xe}),this.map.push([30,-r,42,r]);let o=new Te;for(let u=-r;u<r;u+=2.4)Math.abs(u)<4||(ye(o,41.6,.5,u,.05,.85,{n:7,col:"#2b3a44",mat:bn}),o.ell([41.6,1.38,u],[.08,.08,.08],{nu:7,nv:5,col:wi,mat:Si}));for(let u of[-1,1])for(let h of[.8,1.1,1.32])o.box(41.6,h,u*88,.05,.045,168,{col:"#2b3a44",mat:bn});this.mesh(o),this.wall(41.4,-400,41.9,-4,1.2),this.wall(41.4,4,41.9,400,1.2);for(let u=-158,h=0;u<160;u+=13,h++)Math.abs(u)<8||(this.tree(h%3===1?1:0,31.8,u,.95),this.lamp(39.8,u+6.5,Xt/2),h%2&&this.bench(39.6,u+2,-Xt/2),h%4===2&&e.pot.add(31.6,this.slabY,u+5));let a=new Te;a.box(50,.1,0,17,.24,7.4,{col:"#a97c4e",mat:on});for(let u=0;u<6;u++)for(let h of[-1,1])ye(a,43.5+u*3,-2.4,h*3.4,.18,3.5,{n:9,col:"#6a5240",mat:on});for(let u of[-1,1]){for(let h=0;h<8;h++)ye(a,43+h*2.1,.2,u*3.5,.05,1,{n:6,col:"#ffffff"});for(let h of[.75,1.2])a.box(50.4,h,u*3.5,15,.06,.06,{col:"#ffffff",mat:Kt})}Ae(a,[50.5,2.9,0],[4.6,.16,3.6],{e:.2,col:"#f6f1e4"});for(let u of[-1,1])for(let h of[46.6,54.2])ye(a,h,.2,u*3,.1,2.7,{n:8,col:"#1f6fa8"});a.box(46.1,2.9,0,.12,.62,5.2,{col:"#1f6fa8",mat:Kt}),this.sign(46,3,0,"İSKELE",-Xt/2,5,"#ffffff","#1f6fa8"),this.mesh(a),this.wall(41.9,3.4,59,3.8,1.2),this.wall(41.9,-3.8,59,-3.4,1.2),this.wall(58.4,-3.8,58.8,3.8,1.2),this.map.push([42,-3.7,58.5,3.7]),this.V.seyahat={x:46,z:0,n:"İskele",ic:"plane"};let c=new Te,l=33.5,f=14;Ae(c,[l,1,f],[.55,.4,.95],{e:.2,col:"#d8202c",mat:Ji}),c.box(l,1.75,f,1,.75,1.8,{col:"#bfe0ee",mat:[.05,.2,11]}),c.box(l,2.16,f,1.25,.08,2.1,{col:"#ffffff"});for(let u of[-1,1])c.add(new On(.34,.05,8,18),{at:[l+.5*u,.52,f-.4],rot:[0,Xt/2,0],col:"#22222a",mat:Ti});for(let u=0;u<14;u++)c.add(new On(.12,.045,7,12),{at:[l-.52,1.5+u%4*.14,f-.7+Math.floor(u/4)*.42],rot:[0,Xt/2,0],col:"#b8722e",mat:Mi});for(let u=0;u<8;u++)c.grid(1,2,(h,d)=>{let m=(u+h)/8*2*Xt,v=[0,.95,1.05][Math.round(d*2)];return[l+Math.sin(m)*v,2.95-[0,.32,.5][Math.round(d*2)],f+Math.cos(m)*v]},{col:u%2?"#ffffff":"#d8202c",out:()=>[l,1.5,f]});ye(c,l,2.1,f,.03,.9,{n:6}),this.mesh(c,this.mat2),this.wall(l-.7,f-1.1,l+.7,f+1.1,2),this.sign(l-.58,2.32,f,"SİMİT",-Xt/2,1.5,"#d8202c","#fff6e0")}sign(t,e,n,s,r,o,a="#ffffff",c="#c5222f",l=0){let f=l||o*.2,u=document.createElement("canvas");u.width=512,u.height=Math.round(512*f/o);let h=u.getContext("2d");h.fillStyle=c,h.fillRect(0,0,u.width,u.height),h.fillStyle=a,h.textAlign="center",h.textBaseline="middle";let d=u.height*.62;h.font=`800 ${d}px -apple-system,"Segoe UI",Roboto,sans-serif`;let m=h.measureText(s).width;m>470&&(d*=470/m,h.font=`800 ${d}px -apple-system,"Segoe UI",Roboto,sans-serif`),h.fillText(s,256,u.height/2+d*.04);let v=new xs(u);v.colorSpace=xn,v.anisotropy=4;let g=new rn({map:v,emissiveMap:v,emissive:"#ffffff",emissiveIntensity:.18,roughness:.6}),p=new ee(new is(o,f),g);return p.position.set(t+Math.sin(r)*.08,e,n+Math.cos(r)*.08),p.rotation.y=r,this.root.add(p),(this.signs||(this.signs=[])).push(g),p}square(t,e){let n=this.R,s=-9.5,r=-2.5;for(let h=0;h<3;h++)t.add(new de(17-h*4.4,17-h*4.4,.02,48),{at:[s,.175+h*.004,r+2],col:["#b9a88f","#d8ccb6","#a8927a"][h],mat:_h});let o=new Te;for(let[h,d,m]of[[4.2,.55,.16],[1.7,.4,1.2],[.9,.3,2.05]])o.grid(40,4,(v,g)=>{let p=v*2*Xt,A=[[h*.93,0],[h,d*.6],[h+.12,d],[h-.24,d],[h-.34,d*.5]][Math.round(g*4)];return[s+Math.sin(p)*A[0],m+A[1],r+2+Math.cos(p)*A[0]]},{wrap:!0,out:v=>[s,v[1]-.2,r+2],col:"#e9e2d4",mat:xe}),o.add(new de(h-.3,h-.3,.03,32),{at:[s,m+d*.72,r+2],col:"#4fb6c9",mat:[.04,.15,11]});ye(o,s,.2,r+2,.5,1.2,{r2:.32,n:14,col:"#e9e2d4",mat:xe}),ye(o,s,1.4,r+2,.26,.8,{r2:.18,n:12,col:"#e9e2d4",mat:xe}),o.ell([s,2.65,r+2],[.2,.34,.2],{col:wi,mat:Si}),this.mesh(o,this.mat2),this.col.push([s-3.6,r-1.6,s+3.6,r+5.6,1]),this.col.push([s-4.3,r-.2,s+4.3,r+4.2,1]);{let d=new nn,m=new Float32Array(260*3),v=new Float32Array(260*2);for(let A=0;A<260;A++)v[A*2]=n(),v[A*2+1]=n();d.setAttribute("position",new Re(m,3)),d.setAttribute("s",new Re(v,2));let g=new Ye({transparent:!0,depthWrite:!1,uniforms:{t:Ee.time,n:Ee.night},vertexShader:"attribute vec2 s;uniform float t;varying float a;void main(){float k=fract(t*.75+s.x),b=s.y*6.283,v=.7+.5*fract(s.x*7.);vec3 p=vec3(sin(b)*v*k*1.9,2.5+3.1*k*(1.1-k)*v-2.*k*k,cos(b)*v*k*1.9);a=1.-k;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(26.,56./-q.z);}",fragmentShader:"uniform float n;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(.86,.96,1.),vec3(.5,.62,.9),n),smoothstep(.5,.1,d)*.55*a);}"}),p=new xr(d,g);p.position.set(s,.1,r+2),p.frustumCulled=!1,this.root.add(p)}let a=new Te,c=-30,l=-2;Ae(a,[c,.75,l],[5.2,.62,8.4],{e:.12,col:"#2a2338",mat:Kt}),a.box(c+.1,1.4,l,10,.06,16.4,{col:"#3c3150",mat:[.25,.1,11]});for(let h=0;h<24;h++)a.box(c+5.24,.95,l-8+h*.7,.06,.16,.5,{col:h%2?"#ff5fa8":"#8b5cff",mat:Fr});for(let h=0;h<3;h++)a.box(c+5.6+h*.35,.2+(2-h)*.3,l+9.4-1.2,.5,.3,1.8,{col:"#4a4060",mat:Kt});let f=(h,d)=>{let m=[d[0]-h[0],d[1]-h[1],d[2]-h[2]],v=Math.round(Math.hypot(...m)/.8);for(let[g,p]of[[-.16,-.16],[.16,-.16],[.16,.16],[-.16,.16]]){let A=Math.abs(m[1])>1?[g,0,p]:Math.abs(m[0])>1?[0,g,p]:[g,p,0];a.tube([[h[0]+A[0],h[1]+A[1],h[2]+A[2]],[d[0]+A[0],d[1]+A[1],d[2]+A[2]]],.035,{seg:5,n:1,col:"#c9ced8",mat:bn})}for(let g=0;g<v;g++){let p=h.map((M,x)=>M+m[x]*g/v),A=h.map((M,x)=>M+m[x]*(g+1)/v),E=g%2?.16:-.16,y=Math.abs(m[1])>1?[E,0,.16]:Math.abs(m[0])>1?[0,E,.16]:[E,.16,0],b=y.map((M,x)=>x===2&&Math.abs(m[2])<=1?M:-M);a.tube([[p[0]+y[0],p[1]+y[1],p[2]+y[2]],[A[0]+b[0],A[1]+b[1],A[2]+b[2]]],.022,{seg:4,n:1,col:"#c9ced8",mat:bn})}};for(let h of[-8,8])f([c-4.4,1.3,l+h],[c-4.4,8.4,l+h]),f([c+4.4,1.3,l+h],[c+4.4,8.4,l+h]),f([c-4.4,8.4,l+h],[c+4.4,8.4,l+h]);f([c+4.4,8.4,l-8],[c+4.4,8.4,l+8]),f([c-4.4,8.4,l-8],[c-4.4,8.4,l+8]),a.grid(10,16,(h,d)=>{let m=c-5.4+h*11.6,v=l-9.4+d*18.8;return[m,9.1+1.7*Math.cos((d-.5)*Xt)-.6*h,v]},{col:"#efeaf8",mat:Kt,out:()=>[c,0,l]});for(let h of[-9.4,9.4])for(let d=0;d<4;d++)Ae(a,[c+3.6,1.4+d*.98+.5,l+h],[.62,.46,.7],{e:.18,col:"#17151f",mat:Ti}),a.add(new de(.3,.22,.08,18),{at:[c+4.24,1.9+d*.98,l+h],rot:[0,0,Xt/2],col:"#34303f",mat:Ti});this.mesh(a,this.mat2),this.wall(c-5.2,l-10.2,c+5.3,l+10.2,9);{let h=this.scr=document.createElement("canvas");h.width=512,h.height=288;let d=this.scrT=new xs(h);d.colorSpace=xn;let m=new ee(new is(13.4,6),new Gi({map:d,toneMapped:!1}));m.position.set(c-4,4.9,l),m.rotation.y=Xt/2,this.root.add(m)}this.beams=[];let u=new mn(1.5,13,20,1,!0);u.translate(0,-6.5,0);for(let h=0;h<6;h++){let d=new ee(u,new Ye({transparent:!0,depthWrite:!1,blending:Ii,side:sn,uniforms:{c:{value:new Yt(["#ff5fa8","#8b5cff","#4fc3f7","#ffd166","#ff5fa8","#7be0b4"][h])},k:{value:0}},vertexShader:"varying vec2 u;varying float f;void main(){u=uv;vec3 n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);f=abs(dot(n,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 c;uniform float k;varying vec2 u;varying float f;void main(){gl_FragColor=vec4(c,pow(clamp(u.y,0.,1.),1.6)*f*f*k);}"}));d.position.set(c+4.2,8.2,l-7+h*2.8),this.root.add(d),this.beams.push(d)}this.stage={x:c,z:l},this.V.konser={x:-19.5,z:l,n:"Konser Sahnesi",ic:"mic"};for(let[h,d]of[[14,-30],[14,-18],[14,14],[14,26],[-34,-31],[-34,26],[-20,27],[-2,27],[-20,-32],[0,-32]])this.tree(h===14?1:0,h,d);for(let[h,d]of[[8,-14],[8,10],[-20,-16],[-20,13],[-9,-20],[-9,19]])this.lamp(h,d);for(let[h,d,m]of[[2,-14,0],[-14,-14,0],[2,13,Xt],[-14,13,Xt],[10,-5,-Xt/2],[10,3,-Xt/2]])this.bench(h,d,m);for(let h=0;h<8;h++)e.pot.add(-36+h*7.4,this.slabY,29.6)}shopsRow(t,e){this.plots=[];let n=9.1;for(let a=0;a<6;a++){let c=-36.8+a*n+n/2;this.plots.push({x:c,z:-44.7,w:n-.4}),this.V["dukkan"+a]={x:c,z:-42.6,n:"Arsa "+(a+1),ic:"store",plot:a}}this.wall(-37,-52,18,-44.9,6),this.map.push([-37,-52,18,-45,1]);let s=-37,r=this.cfg.pal,o=0;for(;s<17;){let a=Math.min(18-s,7+this.R()*3.5);this.house(t,s,-66,s+a-.05,-53.2,4+Math.floor(this.R()*2),r[o++%r.length],{faces:"n"+(s<-36?"w":"")+(s+a>17?"e":""),cumba:1,wood:this.R()<.3,roof:this.R()<.3?"flat":""}),this.sideWin(s,s+a,-53.2,3),s+=a}}sideWin(t,e,n,s){let r=Math.floor((e-t-1)/2.4),o=(e-t)/r;for(let a=2;a<=s;a++)for(let c=0;c<r;c++)this.I.win.add(t+(c+.5)*o,this.slabY+4+(a-.5)*3.3,n,0)}southRow(t,e){{t.box((-36.8+-10)/2,11/2+.1,39.6+11.5,-10- -36.8,11,22,{col:"#f5eee6",mat:xe});for(let f=0;f<8;f++){let u=-35.199999999999996+f*3.371428571428571;ye(t,u,.16,39.6-1.4,.42,8.4,{r2:.36,n:18,col:"#fffaf2",mat:Kt}),t.box(u,8.7,39.6-1.4,1.1,.3,1.1,{col:"#fffaf2",mat:Kt}),t.box(u,.3,39.6-1.4,1.1,.3,1.1,{col:"#fffaf2",mat:Kt})}t.box((-36.8+-10)/2,9.4,39.6-.8,-10- -36.8+.6,1.1,3.2,{col:"#fbf4ea",mat:Kt}),t.add(new de(.01,1,1,3,1),{at:[(-36.8+-10)/2,11.5,39.6-.8],s:[12.4,3,2],rot:[0,0,0],col:"#f0e6da",mat:Kt});for(let f=0;f<7;f++){let u=-35.199999999999996+(f+.5)*3.371428571428571;t.box(u,3.6,39.6+.42,2.3,6.4,.14,{col:"#3a2a4c",mat:Kt}),t.box(u,3.6,39.6+.34,2,6.1,.06,{col:"#a98bd0",mat:[.08,.3,1]})}t.box((-36.8+-10)/2,.2,39.6-3.6,5,.04,4.6,{col:"#c5203f",mat:Ti}),this.sign((-36.8+-10)/2,9.45,39.6-2.42,"MODA EVİ",Xt,9,"#ffffff","#7a3fb0"),this.wall(-36.8,39.6,-10,39.6+23,11),this.map.push([-36.8,39.6,-10,39.6+22,1]),this.V.defile={x:(-36.8+-10)/2,z:39.6-3.4,n:"Moda Evi",ic:"dress"}}{let l=-2.9999999999999996;this.house(t,-9.2,39.6,3.2,39.6+13,4,"#ffd9e6",{faces:"n",plain:1,nodoor:1,g0:5}),t.box(l,2.6,39.6-.08,3.2- -9.2-.6,4.6,.2,{col:"#ff5fa8",mat:Ji}),t.box(l-3.4,2.3,39.6-.22,4,3.4,.06,{col:"#ffe4ef",mat:[.05,.2,1]}),t.box(l+3.4,2.3,39.6-.22,4,3.4,.06,{col:"#ffe4ef",mat:[.05,.2,1]}),t.box(l,1.6,39.6-.22,1.9,2.9,.06,{col:"#7a3f63",mat:[.08,.3,11]}),this.sign(l,4.6,39.6-.16,"GÜNÜN VİTRİNİ",Xt,8,"#ffffff","#e0407f"),this.V.vitrin={x:l,z:39.6-2.4,n:"Günün Vitrini",ic:"bag"},this.wall(-9.2,39.6-.4,3.2,39.6,4),this.shopW={x:l,z:39.6-.7}}{this.house(t,4,39.6+1.2,17.6,39.6+13,3,"#f6e6b8",{faces:"ne",cumba:1,wood:1,rc:"#a84a3a"}),t.box(10.8,1.6,39.6+1.05,1.7,2.9,.2,{col:"#3f8f84",mat:on});for(let f=0;f<3;f++)t.box(10.8,.22+f*0,39.6+.4-f*.36,2.6-f*.1,.16,.4,{col:"#e2dccf",mat:xe});for(let f of[-1,1])e.pot.add(10.8+f*1.7,this.slabY,39.6+.5);this.sign(10.8,3.35,39.6+1.02,"EVİN",Xt,1.8,"#3f8f84","#fff6e0"),this.V.ev={x:10.8,z:39.6-1.2,n:"Evin",ic:"home"},this.home={x:14,z:33.4}}let s=-37,r=2,o=this.cfg.pal;for(;s<17;){let a=Math.min(18-s,8+this.R()*3);this.house(t,s,82,s+a-.05,100,4+Math.floor(this.R()*2),o[r++%o.length],{faces:"s"+(s<-36?"w":"")+(s+a>17?"e":"")+"n",shop:1,cumba:1,wood:this.R()<.25,roof:this.R()<.35?"flat":""}),s+=a}for(let a=0;a<5;a++)this.tree(a%2,-32+a*11,72);t.box(-9.5,.17,72,52,.04,13,{col:"#6f9a4f",mat:Nr})}quarter(t,e){let n=this.cfg,s=n.pal,r=this.cfg.mark;this.landmark(r);let o=0,a=(c,l,f,u,h,d={})=>{let m=h==="n"||h==="s",v=m?c:f,g=m?l:u;for(;v<g-3;){let p=6.4+this.R()*4.2;g-v-p<5.2&&(p=g-v);let A=3+Math.floor(this.R()*3)+(d.h||0),E=(v<=(m?c:f)+.1?m?"w":"n":"")+(v+p>=g-.1?m?"e":"s":""),y={faces:h+(d.more||"")+E,shop:d.shop,cumba:this.R()<.6,wood:this.R()<.28,roof:this.R()<.28?"flat":"",plain:this.R()<.4};m?this.house(t,v,f,v+p-.04,u,A,s[o++%s.length],y):this.house(t,c,v,l,v+p-.04,A,s[o++%s.length],y),v+=p}};this.row=a,a(-96.5,-84,-35,30,"w",{shop:1}),this.eastWin(-84,-35,30),a(-83.5,-48,-35,-24,"n",{shop:1,more:"s"}),a(-83.5,-48,19,30,"s",{shop:1,more:"n"});for(let[c,l]of[[-80,-20],[-80,15],[-51,-20],[-51,15]])this.tree(0,c,l);for(let[c,l]of[[-56,-14],[-56,10],[-78,-2]])this.lamp(c,l);{t.box(-144/2,9/2+.1,-55,24,9,20,{col:"#2b2836",mat:Mi}),t.box(-144/2,9-.4,-55,24+.4,.7,20.4,{col:"#ff5fa8",mat:Kt});for(let h=0;h<5;h++)t.box(-84+2.6+h*4.7,5.9,-45+.02,3.7,2.8,.12,{col:"#86b6cc",mat:Dn});t.box(-144/2,1.75,-45+.06,6,3.2,.16,{col:"#ffffff",mat:Fr}),t.box(-144/2,1.7,-45+.16,5.4,2.9,.06,{col:"#6d8fa2",mat:[.05,.3,1]}),t.tube(Array.from({length:22},(h,d)=>{let m=d/22*2*Xt;return[-80+Math.cos(m)*1.2,2.4+Math.sin(m)*1.2,-45+.2]}),.13,{closed:!0,seg:7,n:40,col:"#ff5fa8",mat:Fr}),t.box(-64,2.2,-45+.12,3.6,2.6,.1,{col:"#ffd166",mat:Fr}),this.sign(-144/2,4.05,-45+.1,"DERGİ STÜDYOSU",0,9,"#ffffff","#e0407f"),this.wall(-84,-65,-60,-45,9),this.map.push([-84,-65,-60,-45,1]),this.V.cekim={x:-144/2,z:-42.4,n:"Dergi Stüdyosu",ic:"camera"}}a(-96.5,-84.5,-66,-45,"s",{shop:1,more:"w"}),a(-59.5,-47.5,-66,-45,"s",{shop:1,more:"e"}),a(-96.5,-47.5,-105,-92,"n",{shop:1}),a(-96.5,-86,-91,-67,"w"),a(-58,-47.5,-91,-67,"e",{shop:1}),t.box(-72,.17,-79,26,.04,22,{col:"#6f9a4f",mat:Nr});for(let c=0;c<5;c++)this.tree(c%3===0?1:0,-82+c*5,-79+c%2*6);this.mosque(-72,70)}eastWin(t,e,n){let s=Math.floor((n-e)/2.6);for(let r=2;r<=3;r++)for(let o=0;o<s;o++)this.I.win.add(t+.02,this.slabY+4+(r-.5)*3.3,e+(o+.5)*(n-e)/s,Xt/2)}landmark(t){let e=new Te,n=-64,s=-2.5;if(this.lm=[n,s],t==="kule"){e.add(new de(9.5,9.5,.3,40),{at:[n,.2,s],col:"#cfc4b0",mat:_h}),e.loft([{y:.1,rx:5.6,rz:5.6,x:n,z:s},{y:2,rx:5.2,rz:5.2,x:n,z:s},{y:22,rx:4.75,rz:4.75,x:n,z:s}],{seg:40,sub:1,col:"#c9b393",mat:xe});for(let[r,o,a]of[[7,5.3,.35],[14.5,5.12,.35],[22,5.5,.6]])ye(e,n,r,s,o,a,{n:40,col:"#dccbb0",mat:xe});ye(e,n,22.6,s,4.6,3.6,{n:40,col:"#c9b393",mat:xe});for(let r=0;r<14;r++){let o=r/14*2*Xt,a=Math.sin(o),c=Math.cos(o);e.add(new $n(1.1,2.2,.2),{at:[n+a*4.62,24.4,s+c*4.62],rot:[0,o,0],col:"#7e97a6",mat:Dn}),e.add(new de(.55,.55,.2,14,1,!1,0,Xt),{at:[n+a*4.62,25.5,s+c*4.62],rot:[Xt/2,0,0],col:"#dccbb0",mat:xe});for(let l=0;l<3;l++){let f=o+l/3*(2*Xt/14);ye(e,n+Math.sin(f)*5.35,22.6,s+Math.cos(f)*5.35,.035,1,{n:5,col:"#2b2f38",mat:bn})}if(r%2)for(let l of[4.5,10,17])e.add(new $n(.7,1.5,.2),{at:[n+a*(5.18-l*.02),l+.6,s+c*(5.18-l*.02)],rot:[0,o,0],col:"#6b7f8c",mat:Dn})}e.add(new On(5.35,.05,6,48),{at:[n,23.6,s],rot:[Xt/2,0,0],col:"#2b2f38",mat:bn}),ye(e,n,26.2,s,5.2,.5,{n:40,col:"#dccbb0",mat:xe}),e.add(new mn(5.3,9.5,40),{at:[n,31.4,s],col:"#5c6f86",mat:[.5,.3,8]}),ye(e,n,36,s,.12,2,{n:8,col:wi,mat:Si}),e.ell([n,38.2,s],[.22,.3,.22],{col:wi,mat:Si}),e.box(n+5.3,1.7,s,.5,3.4,2,{col:"#5c3b2c",mat:on}),this.col.push([n-4,s-5.2,n+4,s+5.2,30],[n-5.2,s-4,n+5.2,s+4,30]),this.sign(n+5.6,4.2,s,"GALATA",Xt/2,3,"#ffe9b0","#5c3b2c")}else if(t==="cami")this.mosque(n,s,.62);else if(t==="saat"){e.box(n,1,s,9,2,9,{col:"#d9cbb2",mat:xe});for(let r=0;r<4;r++){let o=5-r*.9;e.box(n,4.5+r*5,s,o,5,o,{col:"#ece0c8",mat:xe}),e.box(n,7+r*5,s,o+.5,.4,o+.5,{col:"#cbb893",mat:xe})}for(let r=0;r<4;r++){let o=r*Xt/2;e.add(new de(1,1,.12,24),{at:[n+Math.sin(o)*1.2,19.5,s+Math.cos(o)*1.2],rot:[Xt/2,0,o],col:"#fff8e0",mat:As})}wu(e,n,22,s,1.6,{col:"#6f8f9f"}),ye(e,n,23.4,s,.1,2,{n:8,col:wi,mat:Si}),this.col.push([n-4.6,s-4.6,n+4.6,s+4.6,20])}else if(t==="kale"){for(let[r,o]of[[-7,-7],[7,-7],[7,7],[-7,7]]){ye(e,n+r,0,s+o,2.5,11,{r2:2.3,n:20,col:"#c2ab85",mat:xe});for(let a=0;a<10;a++){let c=a/10*2*Xt;e.box(n+r+Math.sin(c)*2.2,11.5,s+o+Math.cos(c)*2.2,.7,1,.7,{col:"#c2ab85",mat:xe})}}for(let[r,o,a,c]of[[0,-7,12,1.6],[0,7,12,1.6],[-7,0,1.6,12],[7,0,1.6,12]]){e.box(n+r,4,s+o,a,8,c,{col:"#b89f78",mat:xe});for(let l=0;l<7;l++)e.box(n+r+(a>2?-5+l*1.7:0),8.4,s+o+(c>2?-5+l*1.7:0),.8,.9,.8,{col:"#b89f78",mat:xe})}e.box(n,8,s,6,16,6,{col:"#cdb68f",mat:xe}),ye(e,n,16,s,.08,5,{n:6}),e.box(n+1.2,20,s,2.4,1.5,.04,{col:"#d8202c"}),this.col.push([n-9.4,s-9.4,n+9.4,s+9.4,12])}else if(t==="anit"){e.box(n,.6,s,14,1.2,14,{col:"#d6cab4",mat:xe}),e.box(n,1.7,s,11,1.2,11,{col:"#e2d7c2",mat:xe});for(let r=0;r<6;r++)for(let o=0;o<6;o++)(r%5===0||o%5===0)&&e.box(n-4+r*1.6,6,s-4+o*1.6,.7,7.6,.7,{col:"#efe5d2",mat:xe});e.box(n,10.2,s,9.6,1,9.6,{col:"#e2d7c2",mat:xe}),this.col.push([n-7,s-7,n+7,s+7,10])}else if(t==="balon"){for(let r=0;r<9;r++){let o=r*2.4,a=3+r%3*3,c=4+r*37%5;e.loft([{y:0,rx:1.8,rz:1.8,x:n+Math.sin(o)*a,z:s+Math.cos(o)*a},{y:c*.7,rx:1.2,rz:1.2,x:n+Math.sin(o)*a,z:s+Math.cos(o)*a},{y:c,rx:1.5,rz:1.5,x:n+Math.sin(o)*a,z:s+Math.cos(o)*a},{y:c+1.6,rx:.2,rz:.2,x:n+Math.sin(o)*a,z:s+Math.cos(o)*a}],{seg:16,sub:3,col:(l,f)=>f>.62?"#8a6a52":"#e2c7a2",mat:Mi})}this.col.push([n-10,s-10,n+10,s+10,8]),this.balloons()}else if(t==="palmiye"||t==="dag"||t==="aycicek")if(e.add(new de(9,9,.3,40),{at:[n,.2,s],col:"#7fae58",mat:Nr}),t==="palmiye")for(let r=0;r<6;r++){let o=r/6*2*Xt,a=n+Math.sin(o)*5.6,c=s+Math.cos(o)*5.6;e.tube([[a,0,c],[a+.3,3,c],[a+.9,6.4,c]],l=>.26*(1-.4*l),{seg:8,n:10,col:"#9a7650",mat:on});for(let l=0;l<9;l++){let f=l/9*2*Xt;e.tube([[a+.9,6.4,c],[a+.9+Math.sin(f)*1.5,7.1,c+Math.cos(f)*1.5],[a+.9+Math.sin(f)*2.9,5.7,c+Math.cos(f)*2.9]],u=>[.34*Math.sin(Xt*Math.min(1,u+.12)),.03],{seg:6,n:9,up:[0,1,0],col:"#3f8f4a",mat:Qs})}this.col.push([a-.3,c-.3,a+.3,c+.3,6])}else if(t==="aycicek"){for(let r=0;r<60;r++){let o=r*2.4,a=1+Math.sqrt(r)*1.02,c=n+Math.sin(o)*a,l=s+Math.cos(o)*a;e.tube([[c,0,l],[c,1.7,l],[c+.12,2,l]],.035,{seg:5,n:4,col:"#4c8f3c",mat:Qs}),e.add(new de(.2,.2,.06,12),{at:[c+.2,2,l],rot:[0,0,-1.2],col:"#5a3a1e",mat:Mi});for(let f=0;f<10;f++){let u=f/10*2*Xt;e.ell([c+.22,2+Math.cos(u)*.3,l+Math.sin(u)*.3],[.03,.13,.08],{nu:5,nv:4,col:"#ffc61a",mat:Kt})}}this.col.push([n-8,s-8,n+8,s+8,1.4])}else ye(e,n,.2,s,2.6,1.4,{n:28,col:"#d9cbb2",mat:xe}),e.loft([{y:1.6,rx:1.2,rz:1.2,x:n,z:s},{y:5,rx:.9,rz:.9,x:n,z:s},{y:9,rx:.3,rz:.3,x:n,z:s}],{seg:4,sub:1,col:"#e9e2d4",mat:xe}),this.col.push([n-2.6,s-2.6,n+2.6,s+2.6,6]);e.i.length&&this.mesh(e,this.mat2)}mosque(t,e,n=1){let s=new Te,r=.16,o="#ebe4d6",a="#8d9db2",c=(u,h,d,m,v,g,p=o,A=xe)=>s.box(t+u*n,r+h*n,e+d*n,m*n,v*n,g*n,{col:p,mat:A}),l=(u,h,d,m,v={})=>wu(s,t+u*n,r+h*n,e+d*n,m*n,{col:a,sy:.86,...v}),f=(u,h,d,m,v,g={})=>ye(s,t+u*n,r+h*n,e+d*n,m*n,v*n,{col:o,mat:xe,...g,r2:g.r2===void 0?void 0:g.r2*n});c(0,.4,0,44,.8,40,"#d8cfbd"),c(0,6,-4,28,11,26),c(0,12.4,-4,24,2.6,22),f(0,13,-4,9.4,4,{n:36}),l(0,17,-4,9.6);for(let[u,h]of[[-1,0],[1,0],[0,-1],[0,1]])f(u*9.4,9.6,-4+h*9,6,2.6,{n:28}),l(u*9.4,12.2,-4+h*9,6.2);for(let[u,h]of[[-1,-1],[1,-1],[1,1],[-1,1]])f(u*11,11,-4+h*10,2.7,2,{n:20}),l(u*11,13,-4+h*10,2.8);for(let u=0;u<20;u++){let h=u/20*2*Xt;s.add(new $n(1.1*n,2.2*n,.2),{at:[t+Math.sin(h)*9.4*n,r+15.2*n,e+(-4+Math.cos(h)*9.4)*n],rot:[0,h,0],col:"#6d8798",mat:Dn})}for(let u of[-17.05,9.05])for(let h=0;h<7;h++)for(let d of[4,8.4])c(-10.8+h*3.6,d,u,1.5,2.6,.14,"#6d8798",Dn);for(let u of[-14.05,14.05])for(let h=0;h<6;h++)for(let d of[4,8.4])c(u,d,-14+h*4,.14,2.6,1.5,"#6d8798",Dn);for(let u=0;u<8;u++){let h=-15.4+u*4.4;f(h,.8,17.4,.32,4,{n:12,col:"#f3ede1"}),u<7&&(l(h+2.2,5.5,15.6,1.9),c(h+2.2,5.1,17.4,4.2,.9,.7),c(h+2.2,5.1,15.6,4.3,.5,4))}for(let[u,h]of[[-17,-17],[17,-17],[-17,12.5],[17,12.5]]){f(u,0,h,1.7,8,{n:16}),f(u,8,h,1.15,22,{n:16,r2:1});for(let d of[16,23]){f(u,d,h,1.75,.9,{n:18,r2:1.9});for(let m=0;m<14;m++){let v=m/14*2*Xt;s.box(t+(u+Math.sin(v)*1.78)*n,r+(d+1.3)*n,e+(h+Math.cos(v)*1.78)*n,.1*n,.9*n,.1*n,{col:o,mat:xe})}f(u,d+1.7,h,1.9,.1,{n:18})}s.add(new mn(1.35*n,6.4*n,16),{at:[t+u*n,r+33.2*n,e+h*n],col:a,mat:[.45,.5,11]}),f(u,36,h,.08,1.8,{n:6,col:wi,mat:Si})}if(f(0,25,-4,.12,2.6,{n:8,col:wi,mat:Si}),s.add(new On(.6*n,.1*n,7,20,5),{at:[t,r+28.2*n,e-4*n],rot:[0,0,.7],col:wi,mat:Si}),this.mesh(s),this.col.push([t-22*n,e-20*n,t+22*n,e+20*n,20]),this.map.push([t-14*n,e-17*n,t+14*n,e+9*n,2]),n===1)for(let[u,h]of[[-23.6,-24],[23.6,-24],[-23.6,24],[23.6,24],[-23.6,0],[23.6,0]])this.tree(2,t+u,e+h,1.2)}fillers(t,e){let n=this.row;n(-36.5,17.5,-105,-93,"n",{shop:1,h:1}),n(-36.5,-26,-92,-67,"w",{shop:1}),n(7,17.5,-92,-67,"e",{shop:1,h:1}),t.box(-9.5,.17,-80,30,.04,22,{col:"#6f9a4f",mat:Nr});for(let s=0;s<6;s++)this.tree(s%2,-22+s*5,-80+s%2*7);for(let[s,r]of[Or[1],Or[2]])n(s+.5,r-.5,-164,-152,"s",{h:1}),n(s+.5,r-.5,-127,-115,"n",{shop:1}),n(s+.5,r-.5,110,122,"s",{}),n(s+.5,r-.5,110,110.2,"s",{});for(let[s,r]of js)n(-119,-107.5,s+.5,r-.5,"e",{shop:1,h:1});for(let[s,r]of[Or[1],Or[2]])for(let[o,a]of[js[0],js[4]])for(let c=0;c<4;c++)this.tree(c%3===1?1:0,pt(s+6,r-6,c/3),(o+a)/2);for(let s=-150;s<160;s+=17)for(let[r,o]of[[-35.2,1],[-48.6,-1],[16.6,1],[-105.6,-1],[-98.4,1]])js.some(([a,c])=>s>a+3&&s<c-3)&&!(r>10&&s>-34&&s<33)&&!(r===-35.2&&s>-20&&s<15)&&this.lamp(r<-40&&r>-60?-47.8:r===-35.2?-36.2:r===16.6?17.2:r===-105.6?-107:-97,s,Xt/2)}ring(t,e){let n=this.R,s=this.cfg.pal,r=new Te,o=(a,c,l,f,u)=>{r.box(a,f/2,c,l,f,u,{col:jt(s[Math.floor(n()*s.length)],.92),mat:Mi}),r.box(a,f+.7,c,l*.98,1.4,u*.98,{col:"#b85b3e",mat:$a});for(let h=3;h<f-1;h+=3.3)for(let d=0;d<Math.floor(l/2.6);d++)c<0?this.I.win.add(a-l/2+1.3+d*2.6,h,c+u/2,0):this.I.win.add(a-l/2+1.3+d*2.6,h,c-u/2,Xt)};for(let a=-150;a<30;a+=11)o(a,-176,10.4,12+n()*9,14),o(a,177,10.4,12+n()*9,14);for(let a=-170;a<172;a+=11){let c=13+n()*12;r.box(-160,c/2,a,16,c,10.6,{col:jt(s[Math.floor(n()*s.length)],.9),mat:Mi}),r.box(-160,c+.7,a,15.6,1.4,10.4,{col:"#b85b3e",mat:$a})}this.mesh(r,null,!1)}sea(){this.water=Qy(42.2),this.root.add(this.water)}bridge(){let t=new Te,e=-150,n=20,s=262,r=25,o=78,a=206,c=62,l="#aab4c2",f=e-46;t.box((n+s)/2,r,f,s-n+80,1.5,13,{col:l,mat:Kt});for(let h of[-1,1])t.box((n+s)/2,r+1.2,f+h*6.2,s-n+80,.9,.16,{col:"#e8ecf2",mat:Kt});for(let h of[o,a]){for(let d of[-1,1])t.box(h,c/2-3,f+d*6.6,3,c,2.2,{col:l,mat:Kt});for(let d of[r-4,c-22,c-5])t.box(h,d,f,2.4,2.6,13,{col:l,mat:Kt})}let u=h=>h<o?pt(r+1,c-4,(h-(n-30))/(o-n+30)):h>a?pt(c-4,r+1,(h-a)/(s+30-a)):r+4+(c-8-r)*Math.pow((h-(o+a)/2)/((a-o)/2),2);for(let h of[-1,1]){let d=[];for(let m=n-30;m<=s+30;m+=6)d.push([m,u(m),f+h*6.6]);t.tube(d,.36,{seg:6,n:d.length*2,col:"#dfe5ec",mat:Kt});for(let m=o+5;m<a;m+=5)t.box(m,(u(m)+r)/2,f+h*6.6,.12,u(m)-r,.12,{col:"#dfe5ec",mat:Kt}),t.ell([m,u(m)+.5,f+h*6.6],[.34,.34,.34],{nu:6,nv:4,col:(m/5|0)%2?"#ff5fa8":"#7fb2ff",mat:As})}for(let h=n-20;h<s+30;h+=14)for(let d of[-1,1])t.box(h,r+3,f+d*5.4,.14,4.4,.14,{col:l,mat:Kt}),t.ell([h,r+5.3,f+d*5],[.36,.18,.36],{nu:6,nv:4,col:"#fff0c2",mat:As});this.mesh(t,null,!1)}islet(){let t=new Te,e=108,n=34;this.water.material.uniforms.isl.value.set(e,n,11,0),t.loft([{y:-3,rx:12,rz:11,x:e,z:n},{y:.4,rx:10.8,rz:9.8,x:e,z:n},{y:1.1,rx:9.8,rz:8.8,x:e,z:n},{y:1.2,rx:.1,rz:.1,x:e,z:n}],{seg:30,sub:2,col:"#a99e8c",mat:xe});let s=(r,o,a,c,l,f,u="#f7f2e6",h=Mi)=>t.box(e+r,o,n+a,c,l,f,{col:u,mat:h});s(1.5,3.2,0,11,4.4,7.4),s(1.5,5.6,0,11.6,.4,8,"#e2d8c4",xe),t.add(new mn(6.4,2.2,4),{at:[e+2.6,6.8,n],rot:[0,Xt/4,0],s:[1.1,1,.76],col:"#b8573c",mat:$a}),s(-3,6.6,0,5,11,5),s(-3,12.2,0,6.2,.4,6.2,"#e2d8c4",xe);for(let r=0;r<12;r++){let o=r/12*2*Xt;ye(t,e-3+Math.sin(o)*2.9,12.4,n+Math.cos(o)*2.9,.05,1,{n:5,col:"#ffffff"})}ye(t,e-3,12.2,n,1.9,3.2,{n:10,col:"#f7f2e6",mat:Mi});for(let r=0;r<8;r++){let o=r/8*2*Xt;t.add(new $n(.7,1.5,.1),{at:[e-3+Math.sin(o)*1.88,14,n+Math.cos(o)*1.88],rot:[0,o,0],col:"#5d7888",mat:Dn})}wu(t,e-3,15.4,n,2,{sy:1.2,col:"#6b7f96"}),ye(t,e-3,17.6,n,.07,3.4,{n:6,col:wi,mat:Si});for(let r of[[4,3.71],[4,-3.71]])for(let o=0;o<5;o++)s(-2.4+o*2,3.4,r[1],.9,1.7,.1,"#5d7888",Dn);for(let r=0;r<3;r++)for(let o of[-1,1])s(-3,4+r*3,o*2.52,.9,1.5,.1,"#5d7888",Dn);t.ell([e-3,16.2,n],[.3,.3,.3],{col:"#fff0b0",mat:As}),this.mesh(t)}far(){let t=new Te,e=this.R,n=new Te;n.box(0,.5,0,1,1,1,{col:"#ffffff",mat:Mi}),n.box(0,1.08,0,1.06,.18,1.06,{col:"#c25c3e",mat:$a});for(let f of[0,1,2,3])for(let u=0;u<3;u++)for(let h=0;h<3;h++){let d=f*Xt/2,m=(u-1)*.29,v=Math.sin(d)*.507+Math.cos(d)*m,g=Math.cos(d)*.507-Math.sin(d)*m;n.grid(1,1,(p,A)=>[v+Math.cos(d)*(p-.5)*.15,.15+h*.27+A*.15,g-Math.sin(d)*(p-.5)*.15],{col:"#5f8197",mat:Dn,out:()=>[0,.3,0]})}let s=new bi,r=this.cfg.pal,o=this.coast,a=(f,u,h,d)=>{let m=(v,g)=>{let p=he((v-f)/(u-f));return h*Math.pow(Math.sin(p*Xt*.5),1.1)*(.62+.3*Math.sin(g*.011+d)+.22*Math.sin(g*.027+d*2)+.12*Math.sin(v*.04+g*.05))+(p>0?1.2:-2)};t.grid(26,70,(v,g)=>{let p=pt(f,u,v),A=pt(-620,620,g);return[p,m(p,A),A]},{col:(v,g,p)=>Zn("#5d8a4c","#87a95c",.5+.5*Math.sin(p[0]*.07+p[2]*.09)),mat:Nr,out:()=>[(f+u)/2,-900,0]});for(let v=0;v<(this.cfg.low?380:850);v++){let g=Math.pow(e(),1.5),p=pt(f+3,pt(f,u,.72),g),A=pt(-430,430,e()),E=6+e()*5,y=E*(.8+e()*.9);s.add(p,m(p,A)-1,A,Math.round(e()*4)*Xt/2+e()*.3,[E,y,E],jt(r[Math.floor(e()*r.length)],1.05))}};o?a(236,620,64,1):a(75,420,52,3);let c=(f,u)=>0;o&&(ye(t,392,38,-60,3.4,95,{r2:2.2,n:14,col:"#eceff4"}),t.ell([392,126,-60],[8,6.5,8],{col:"#f6f8fb",nu:18,nv:10}),ye(t,392,132,-60,1.4,46,{r2:.3,n:10,col:"#d8404c"})),t.grid(30,6,(f,u)=>[-190-u*160,(20+26*Math.sin(f*9)+13*Math.sin(f*23))*Math.pow(u,.6)+(u?0:-3),pt(-560,560,f)],{col:"#6f9558",mat:Nr,out:()=>[-260,-900,0]});for(let f=0;f<16;f++){let u=-260+f*34+e()*14,h=46+e()*56,d=12+e()*7;t.box(-300-e()*60,h/2+12,u,d,h,d,{col:["#8fa8bd","#a9bccb","#7f95ad"][f%3],mat:[.12,.5,12]})}this.mesh(t,this.mat2,!1);let l=s.mesh(n.build(),this.mat,!1);this.root.add(l)}balloons(){this.bal=[];for(let t=0;t<7;t++){let e=new Te,n=["#ff5fa8","#ffd166","#4fc3f7","#7be0b4","#8b5cff","#ff8a5c","#e8406a"][t];e.grid(28,14,(r,o)=>{let a=r*2*Xt,c=o*Xt,l=4.2*Math.sin(c)*(o<.4?.55+o*1.1:1);return[Math.sin(a)*l,-Math.cos(c)*5,Math.cos(a)*l]},{wrap:!0,out:()=>[0,0,0],col:r=>Math.floor(r*14)%2?n:"#fff6e6",mat:Kt}),e.box(0,-7.4,0,1.3,1,1.3,{col:"#8a5a32",mat:on});let s=this.mesh(e);s.position.set(-120+t*34,34+t%3*13,-90+t*71%180),this.bal.push(s)}}dispose(){this.S.remove(this.root),this.root.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=t.material;e.map&&e.map.dispose(),e.dispose()}t.isInstancedMesh&&t.dispose()})}};function jm(i,t,e,n){let s=new Te,r=i.w,o=0,a=.16;if(!t){s.box(0,a+.05,-3,r-.4,.1,6,{col:"#8fae62",mat:Nr});for(let v=0;v<=8;v++)s.box(-r/2+.3+v*(r-.6)/8,a+.5,.1,.09,1,.06,{col:"#ffffff",mat:on});s.box(0,a+.75,.1,r-.4,.1,.05,{col:"#ffffff",mat:on});for(let v of[-1.1,1.1])s.box(v,a+1.1,-.4,.1,2.2,.1,{col:"#7a5a3c",mat:on});s.box(0,a+1.9,-.36,2.9,1.3,.1,{col:"#fff2d2",mat:on}),s.box(0,a+2.4,-7,r,4.8,.4,{col:"#d8c3a2",mat:xe});for(let v=0;v<3;v++)s.ell([-r*.3+v*r*.3,a+.6,-5.4],[.9,.8,.8],{nu:10,nv:7,col:"#5c9a4a",mat:Qs});return new ee(s.build(),e)}let c=n.c,l=jt(c,.68),f=t.lvl||1,u=4.4+f*.55;s.box(0,a+u/2,-3.6,r,u,7,{col:jt(c,1.62),mat:Mi}),s.box(0,a+u+.1,-3.5,r+.5,.4,7.4,{col:"#fff8ee",mat:Kt}),s.box(0,a+u+.5,-.35,r*.94,.9,.3,{col:c,mat:Kt}),s.box(0,a+.4,0,r-.2,.8,.24,{col:l,mat:on}),s.box(-r*.18,a+1.95,.02,r*.52,2.3,.14,{col:"#d9ecf4",mat:[.05,.2,1]}),s.box(r*.31,a+1.45,.04,r*.2,2.7,.16,{col:l,mat:on}),s.box(r*.31,a+1.7,.14,r*.14,1.8,.05,{col:"#d9ecf4",mat:[.05,.2,1]}),s.ell([r*.24,a+1.35,.2],[.07,.07,.07],{nu:7,nv:5,col:wi,mat:Si});for(let v of[-.45,.09])s.box(r*v,a+1.95,.1,.14,2.5,.12,{col:"#ffffff",mat:Kt});let h=12;for(let v=0;v<h;v++){let g=-r/2+v*r/h,p=g+r/h;s.grid(1,3,(A,E)=>{let y=Math.round(E*3),b=[[3.55,.1],[3,1.5],[2.86,1.55],[2.66,1.55]][y];return[A?p:g,a+b[0],b[1]]},{col:v%2?"#ffffff":c,mat:Kt,out:()=>[0,0,-2]})}let d=t.type,m=(...v)=>s.ell(...v);if(d==="cicek")for(let v=0;v<11;v++){let g=-r*.42+v*.5,p=v%3;ye(s,g,a,.75+v%2*.3,.16,.42,{r2:.2,n:9,col:"#c06a45"});for(let A=0;A<5;A++)m([g+Math.sin(A*1.3)*.13,a+.6+A%2*.12,.75+v%2*.3+Math.cos(A*1.3)*.13],[.1,.1,.1],{nu:6,nv:4,col:["#ff5fa8","#ffe066","#c78bff"][p],mat:Qs})}else if(d==="kafe")for(let v of[-r*.3,0]){ye(s,v,a,1.9,.05,.75,{n:8,col:"#2a2a32",mat:bn}),ye(s,v,a+.75,1.9,.42,.05,{n:20,col:"#ffffff"});for(let g of[-1,1])ye(s,v+g*.68,a,1.9,.18,.46,{n:12,col:c}),s.box(v+g*.84,a+.72,1.9,.05,.5,.34,{col:c,mat:on});ye(s,v,a+.8,1.9,.05,.09,{n:9,col:"#ffffff"})}else if(d==="pastane"){for(let v=0;v<3;v++)ye(s,-r*.18,a+1.05+v*.34,-.02+0,.62-v*.17,.34,{n:22,col:["#ffd6e6","#ffffff","#ff9ccf"][v]});m([-r*.18,a+2.2,0],[.1,.1,.1],{col:"#e8406a",mat:Ji})}else if(d==="butik")for(let v of[-r*.32,-r*.18,-r*.04])ye(s,v,a+.85,0,.02,.5,{n:6,col:wi,mat:Si}),s.add(new mn(.3,.95,14,1,!0),{at:[v,a+1.6,.16],col:["#ff5fa8","#7ec8ff","#ffe066"][Math.round((v+r*.32)/(r*.14))%3],mat:Kt}),m([v,a+2.12,.16],[.13,.2,.1],{col:["#ff5fa8","#7ec8ff","#ffe066"][Math.round((v+r*.32)/(r*.14))%3]});else if(d==="kuafor")for(let v=0;v<10;v++)s.add(new de(.16,.16,.14,14),{at:[r*.45,a+1.3+v*.14,.3],col:["#e8406a","#ffffff","#3f6fc0"][v%3],mat:Fr});else for(let v=0;v<4;v++){let g=-r*.36+v*.95;ye(s,g,a+.85,.12,.16,.5,{r2:.1,n:10,col:"#3a2a4c"}),s.add(new On(.13,.03,7,16),{at:[g,a+1.48,.14],col:wi,mat:Si}),m([g,a+1.64,.14],[.06,.06,.06],{nu:6,nv:4,col:"#9fe8ff",mat:Ji})}for(let v=0;v<f;v++)m([-r*.4+v*.36,a+u+.62,-.16],[.13,.13,.05],{nu:8,nv:5,col:"#ffd23f",mat:Fr});return new ee(s.build(),e)}var Sn=Math.PI,Iu=i=>document.querySelector(i),ku=i=>(i=(i+Sn)%(2*Sn),i<0&&(i+=2*Sn),i-Sn),Qm=["Ayşe","Zeynep","Elif","Defne","Naz","Melis","Derya","Ceren","İpek","Selin","Ece","Pelin"],t0=["Emre","Kerem","Can","Mert","Barış","Onur","Kaan","Deniz","Arda","Tolga"],e0=["Pardon, stilist sensin değil mi? Beni de giydirir misin?","Akşama davetliyim, giyecek hiçbir şeyim yok!","Bugün iş görüşmem var, yardım eder misin?","Seni dergide gördüm, bana da bir kombin yapsana.","Fotoğraf çekileceğim, tarzımı değiştir!","Kendimi yenilemek istiyorum, sana bırakıyorum."];function n0(i){let t=()=>{let z=S.g3||(S.g3={});for(let et of["adim","giy","altin","tes","sahne","foto","surdu"])z[et]=z[et]||0;return z.kutu=z.kutu||{},z.fotog=z.fotog||{},z},{W:e,hit:n,Q:s}=i,r=()=>i.drive()?i.car.p:i.pos,o=Math.random,a=[],c=[],l=null,f=[],u=0,h="",d,m,v,g=[],p=[],A=[],E=[],y=null,b=null,M=0,x=(z,et,lt=.55)=>i.city().ground(z,et)>.1&&!n(z,et,lt)&&z<40.6,w=(z,et,lt,U)=>{for(let _t=0;_t<60;_t++){let Mt=o()*2*Sn,Rt=pt(lt,U,o()),Bt=z+Math.sin(Mt)*Rt,Ce=et+Math.cos(Mt)*Rt;if(Bt>-100&&Bt<40&&Math.abs(Ce)<135&&x(Bt,Ce,.8))return[Bt,Ce]}return null},_=z=>f.push(z);{let z=new go;z.moveTo(0,.62),z.lineTo(.46,-.08),z.lineTo(.17,-.08),z.lineTo(.17,-.5),z.lineTo(-.17,-.5),z.lineTo(-.17,-.08),z.lineTo(-.46,-.08),z.closePath();let et=new Sa(z);et.rotateX(-Sn/2),et.scale(-1,1,-1),d=new ee(et,new Gi({color:"#ff3d8f",transparent:!0,opacity:.92,side:sn,depthWrite:!1,toneMapped:!1})),d.renderOrder=5,d.visible=!1,e.add(d);let lt=new de(.3,.5,16,28,1,!0);lt.translate(0,8,0),m=new ee(lt,new Ye({transparent:!0,depthWrite:!1,side:sn,blending:Ii,uniforms:{c:{value:new Yt("#ff4f9e")},t:i.U.time},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float t;varying vec2 u;void main(){float a=pow(clamp(1.-u.y,0.,1.),2.2)*(.20+.05*sin(t*3.+u.y*14.));gl_FragColor=vec4(c*a,a);}"})),m.visible=!1,e.add(m)}let T=s>=2?56:32;{let z=new de(.21,.21,.05,22);z.rotateX(Sn/2),v=new ns(z,new rn({color:"#ffd65a",metalness:.55,roughness:.22,emissive:"#ffae1a",emissiveIntensity:.5}),T),v.frustumCulled=!1,v.castShadow=!1,e.add(v)}function R(){g=[];let z=[[1,0],[0,1],[-1,0],[0,-1]],et=0;for(;g.length<T&&et++<400;){let lt=g.length<T*.5?w(i.pos.x,i.pos.z,6,38):w(-10,0,10,100);if(!lt)continue;let[U,_t]=z[Math.floor(o()*4)],Mt=4+Math.floor(o()*4);for(let Rt=0;Rt<Mt&&g.length<T;Rt++){let Bt=lt[0]+U*Rt*1.35,Ce=lt[1]+_t*Rt*1.35;if(!x(Bt,Ce,.4))break;g.push({x:Bt,z:Ce,y:i.city().ground(Bt,Ce)+.75,t:0})}}for(;g.length<T;)g.push({x:0,z:0,y:-9,t:1e9})}let k=new ae,N=new Nn,X=new W(0,1,0),O=new W,V=new W(.78,.78,.78),$=new W(1e-4,1e-4,1e-4),F=new Te;Ae(F,[0,.24,0],[.26,.24,.26],{e:.14,col:"#e8406a",mat:[.45,0,11]}),Ae(F,[0,.5,0],[.29,.06,.29],{e:.14,col:"#c92f58",mat:[.45,0,11]}),F.box(0,.29,0,.1,.6,.6,{col:"#ffd166",mat:[.3,.3,11]}),F.box(0,.29,0,.6,.6,.1,{col:"#ffd166",mat:[.3,.3,11]});for(let z of[-1,1])F.ell([z*.12,.66,0],[.13,.08,.07],{nu:10,nv:7,col:"#ffd166",mat:[.3,.3,11]});let K=F.build();function B(){p.forEach(Mt=>e.remove(Mt.m)),p=[];let z=t(),et=dayNum()+S.city;for(let Mt in z.kutu)Mt.startsWith(dayNum())||delete z.kutu[Mt];let lt=_n(dayNum()*7+S.city.charCodeAt(0)*31+S.city.charCodeAt(1)),U=0,_t=0;for(;U<4&&_t++<300;){let Mt=-95+lt()*132,Rt=-120+lt()*240;if(!(!x(Mt,Rt,.8)||p.some(Bt=>Math.hypot(Bt.x-Mt,Bt.z-Rt)<30))){if(!((z.kutu[et]||0)&1<<U)){let Bt=new ee(K,i.city().mat);Bt.castShadow=!0,Bt.position.set(Mt,i.city().ground(Mt,Rt),Rt),e.add(Bt),p.push({m:Bt,x:Mt,z:Rt,i:U})}U++}}}function Y(z){let et=t(),lt=dayNum()+S.city;et.kutu[lt]=(et.kutu[lt]||0)|1<<z.i,e.remove(z.m),p=p.filter(_t=>_t!==z),SND.win();let U=ALLPREM(MYG()).filter(_t=>!S.owned.includes(_t));if(U.length&&o()<.35){let _t=U[Math.floor(o()*U.length)],[Mt,Rt]=_t.split(":");S.owned.push(_t),save(),toast(`Gizli kutudan ${CATOBJ[Mt][Rt].n} çıktı! Gardırobuna eklendi`)}else{let _t=120+Math.floor(o()*5)*40;addCoins(_t),toast(`Gizli kutu! +${_t} altın`)}At("Gizli kutu!")}let at=z=>{for(;;){let et=Math.floor(o()*1e9),lt=jobKind({seed:et});if(!z||lt==="normal")return et}};function ft(z){let et=i.me.g.rotation.y,lt=z?w(i.pos.x+Math.sin(et)*8,i.pos.z+Math.cos(et)*8,0,2.5)||w(i.pos.x,i.pos.z,4,16):w(i.pos.x,i.pos.z,16,52)||w(-8,4,8,60);if(!lt)return;let U=S.mode==="e"?o()<.5?"e":"k":o()<.12?"e":"k",_t=at(z),Mt=npcDoll(seeded(_t),U),Rt=(U==="e"?t0:Qm)[Math.floor(o()*(U==="e"?t0:Qm).length)],Bt={x:lt[0],z:lt[1],a:o()*6,g:U,seed:_t,ad:Rt,s:Mt,st:0,laf:e0[Math.floor(o()*e0.length)],c:null,son:0};return A.push(Bt),_(()=>{Bt.c=new Ki(Mt,1),Bt.c.g.position.set(Bt.x,i.city().ground(Bt.x,Bt.z),Bt.z),e.add(Bt.c.g)}),Bt}function ut(z){let et=t();i.fade(()=>{z.is=1;let lt={id:"sokak",sokak:1,g:z.g,t:"cekim",n:"Sokak müşterisi",who:z.ad,bonus:.55+.05*Math.min(8,lvlOf(S.fame)),seed:z.seed,desc:z.laf};startEvent(CITIES.findIndex(U=>U.id===S.city),0,lt),z.ev=EV})}function st(z){let et=t();if(z.e.sokak){et.giy++;let lt=A.find(U=>U.ev===z||U.is);lt&&(lt.is=0,lt.st=1,lt.son=4.4,lt.s=z.c,lt.c&&(lt.c.set(JSON.parse(JSON.stringify(z.c))),lt.c.mode="sevin",lt.c.gul=1))}else z.e.shop||et.sahne++;save()}function Z(z){let et=r(),lt=s>=3?4:s===2?3:2;A.filter(U=>!U.st).length<lt&&(Z.t=(Z.t||0)-z)<0&&(Z.t=5,ft(!t().giy&&!A.length));for(let U of[...A]){if(!U.c)continue;let _t=Math.hypot(U.x-et.x,U.z-et.z);if(U.st===1){if(U.son-=z,U.c.pose(z,0),U.son<0){U.st=2,U.son=14,U.c.mode="idle";let Mt=w(U.x,U.z,20,40)||[U.x+20,U.z];U.a=Math.atan2(Mt[0]-U.x,Mt[1]-U.z)}}else if(U.st===2){U.son-=z;let Mt=U.x+Math.sin(U.a)*1.4*z,Rt=U.z+Math.cos(U.a)*1.4*z;if(x(Mt,Rt,.35)?(U.x=Mt,U.z=Rt):U.a+=1.3*z*4,U.c.pose(z,1.4),U.son<0||_t>45){e.remove(U.c.g),U.c.dispose(),A=A.filter(Bt=>Bt!==U);continue}}else{let Mt=_t<13;if(Mt&&(U.a+=ku(Math.atan2(et.x-U.x,et.z-U.z)-U.a)*(1-Math.exp(-z*5))),U.el=(U.el||0)-z,Mt&&U.el<-6&&(U.el=2.4),U.c.mode=_t<3.2?"talk":U.el>0?"el":"idle",_t<60&&U.c.pose(z,0),_t>95){e.remove(U.c.g),U.c.dispose(),A=A.filter(Rt=>Rt!==U);continue}}U.c.g.visible=_t<70,U.c.golge(_t<26),U.c.g.position.set(U.x,i.city().ground(U.x,U.z),U.z),U.c.g.rotation.y=U.a}}let q=null;function mt(){let z=i.city(),et=Object.values(z.V).find(lt=>lt.plot===3)||Object.values(z.V)[0];q=w(12,30,0,14)||w(i.pos.x,i.pos.z,10,30)||[et.x,et.z]}let yt=(z,et)=>{let lt=r();for(let U=0;U<80;U++){let _t=o()*2*Sn,Mt=pt(z,et,o()),Rt=he(lt.x+Math.sin(_t)*Mt,-98,38),Bt=he(lt.z+Math.cos(_t)*Mt,-105,105);if(Math.hypot(Rt-lt.x,Bt-lt.z)>z*.7&&x(Rt,Bt,1)&&!n(Rt,Bt,1.6))return[Rt,Bt]}return w(lt.x,lt.z,20,60)};function dt(){l={n:0,top:4,t:62,h:yt(45,75),al:0},SND.ok(),toast("Kıyafetler bagajda! Süre bitmeden 4 müşteriye yetiştir"),i.drive()||(i.car.p.set(q[0]+(x(q[0]+3,q[1],1.4)?3:0),0,q[1]),i.arabaCagir())}function it(z){if(!l)return;l.t-=z;let et=r();if(l.h&&Math.hypot(et.x-l.h[0],et.z-l.h[1])<4.6){l.n++,l.t+=17;let lt=45+l.n*15;if(l.al+=lt,addCoins(lt),SND.win(),At(`+${lt} altın · +17 sn`),l.n>=l.top){let U=Math.round(l.t*3);addCoins(U),t().tes++,save(),toast(`Teslimat bitti! Kalan süre için +${U} altın`),l=null,mt();return}l.h=yt(45,85)}l&&l.t<=0&&(SND.no(),toast(`Süre bitti. ${l.n} teslimattan ${l.al} altın kazandın`),l.n&&t().tes++,l=null,mt())}let Qt=[];function H(){Qt=[];let z=i.city();for(let[et,lt,U,_t]of[["Meydan",-3,9,-.6],z.coast?["Boğaz manzarası",37.5,-8,Sn/2]:["Park",34,12,Sn/2],["Moda sokağı",-6,-31,Sn]]){let Mt=[lt,U];x(lt,U,.5)||(Mt=w(lt,U,0,9)),Mt&&Qt.push({n:et,x:Mt[0],z:Mt[1],a:_t})}}function Fe(z){let et=i.pos;b={t:0,f:z,g:0},i.me.mode="poz",i.me.gul=.9}function wt(z,et){if(!b)return!1;b.t+=z;let lt=b,U=i.pos,_t=lt.f.a,Mt=innerWidth<innerHeight,Rt=Mt?3.4:3.1;return et.view&&et.clearViewOffset(),et.fov=Mt?46:34,i.me.g.rotation.y=i.yaw(_t+Sn),et.position.set(U.x+Math.sin(_t+Sn+.28)*Rt,U.y+1.45,U.z+Math.cos(_t+Sn+.28)*Rt),et.lookAt(U.x+(Mt?0:.5)*Math.cos(_t),U.y+1.12,U.z-(Mt?0:.5)*Math.sin(_t)),et.aspect=innerWidth/innerHeight,et.updateProjectionMatrix(),lt.t>1.5&&!lt.g&&(lt.g=1,lt.cek=1),lt.t>2.3&&(b=null,i.me.mode="idle",i.me.gul=0),!0}function Ht(z){if(!b||b.cek!==1)return;b.cek=2;let et=z.width,lt=z.height,U=document.createElement("canvas"),_t=Math.min(1,1e3/Math.max(et,lt));U.width=et*_t,U.height=lt*_t;let Mt=U.getContext("2d");Mt.drawImage(z,0,0,U.width,U.height),Mt.font=`800 ${Math.round(U.height*.032)}px system-ui`,Mt.fillStyle="#fff",Mt.shadowColor="rgba(0,0,0,.6)",Mt.shadowBlur=8,Mt.fillText("Gezgin Moda · "+CI(S.city).n,U.width*.04,U.height*.95);let Rt=U.toDataURL("image/jpeg",.9);i.flash(.95),SND.ok();let Bt=dayNum()+S.city+b.f.n,Ce=t(),Ze=0;if(!Ce.fotog[Bt]){for(let ke in Ce.fotog)ke.startsWith(dayNum())||delete Ce.fotog[ke];Ce.fotog[Bt]=1,Ze=60,addCoins(60)}Ce.foto++,save(),setTimeout(()=>modal(`<h2>${esc(b?b.f.n:"Fotoğraf")}</h2><img src="${Rt}" style="max-width:100%;max-height:52vh;border-radius:16px;display:block;margin:0 auto 12px"><p>${Ze?`Manzara fotoğrafı: <b>+${Ze} altın</b>`:"Güzel kare!"}</p><a class="btn gold" download="gezgin-moda.jpg" href="${Rt}" style="width:100%;text-decoration:none;box-sizing:border-box">Fotoğrafı kaydet</a><button class="btn ghost" data-close style="width:100%;margin-top:8px">Devam</button>`),500)}let kt=(z,et)=>i.rndLook(z,et);function _e(){for(let ue of E)ue.c&&(e.remove(ue.c.g),ue.c.dispose()),ue.m&&(e.remove(ue.m),ue.m.geometry.dispose());E=[];let z=_n(dayNum()+S.city.charCodeAt(0)),et=i.city(),lt=(ue,me,Se,Qe,qn,Qn=0)=>{let wn={x:me,z:Se,a:Qe,mode:qn};return E.push(wn),_(()=>{wn.c=new Ki(ue,1),wn.c.mode=qn,wn.c.ses=Math.floor(z()*9),wn.c.g.position.set(me,et.ground(me,Se)+Qn,Se),wn.c.g.rotation.y=Qe,e.add(wn.c.g)}),wn},U=s>=3?1:s===2?.6:.35,_t=ue=>Math.max(1,Math.round(ue*U)),Mt=x(2,-10,1)?[2,-10]:w(-6,-4,8,20);if(Mt){let ue=z()<.5?"e":"k",me=kt(z,ue);me.acc=["mikrofon"],lt(me,Mt[0],Mt[1],.4,"sarki");let Se=new Te;Ae(Se,[Mt[0]-1.1,.52,Mt[1]-.3],[.32,.36,.26],{e:.12,col:"#1b1a20",mat:[.8,0,11]}),Se.add(new de(.2,.17,.05,20),{at:[Mt[0]-1.02,.55,Mt[1]-.02],rot:[Sn/2-.1,0,0],col:"#3a3844",mat:[.6,0,11]}),Ae(Se,[Mt[0]+.9,.22,Mt[1]+.5],[.42,.05,.16],{e:.2,col:"#5a3322",mat:[.6,0,11]});let Qe=new ee(Se.build(),et.mat);Qe.castShadow=!0,e.add(Qe),E.push({m:Qe});let qn=_t(6);for(let Qn=0;Qn<qn;Qn++){let wn=.4+(Qn-(qn-1)/2)*.42,Rs=3.1+Qn%2*.8,ai=Mt[0]+Math.sin(wn)*Rs,rr=Mt[1]+Math.cos(wn)*Rs;x(ai,rr,.3)&&lt(kt(z,z()<.5?"e":"k"),ai,rr,wn+Sn,["alkis","dans","idle","alkis"][Qn%4])}c.push(["Sokak konseri",Mt[0],Mt[1]])}let Rt=new Te,Bt=.16,Ce=[],Ze=x(6,-16,1.4)?[6,-16]:w(-2,-14,2,16);for(let ue=0;ue<(s>=2?4:2)&&Ze;ue++){let me=Ze[0]+ue%2*3.1,Se=Ze[1]-(ue>>1)*2.7;if(x(me,Se,1.1)){Ce.push([me,Se]),Rt.add(new de(.38,.38,.035,28),{at:[me,Bt+.74,Se],col:"#e9e2d6",mat:[.3,0,11]}),Rt.add(new de(.03,.03,.72,10),{at:[me,Bt+.37,Se],col:"#2b2a31",mat:[.5,.6,11]}),Rt.add(new de(.22,.24,.03,20),{at:[me,Bt+.015,Se],col:"#2b2a31",mat:[.5,.6,11]});for(let Qe of[-1,1]){let qn=me+Qe*.78;Rt.box(qn,Bt+.45,Se,.42,.04,.42,{col:"#8a5a36",mat:[.6,0,7]}),Rt.box(qn+Qe*.2,Bt+.72,Se,.035,.46,.42,{col:"#8a5a36",mat:[.6,0,7]});for(let Qn of[-1,1])for(let wn of[-1,1])Rt.box(qn+Qn*.18,Bt+.22,Se+wn*.18,.03,.45,.03,{col:"#2b2a31",mat:[.5,.6,11]});Rt.add(new de(.035,.028,.09,12),{at:[me+Qe*.18,Bt+.8,Se+.08*Qe],col:"#ffffff",mat:[.2,0,11]})}ue%2===0&&(Rt.add(new de(.025,.025,2.4,8),{at:[me,Bt+1.2,Se],col:"#e8e2d8",mat:[.5,0,11]}),Rt.add(new mn(1.5,.5,8,1,!0),{at:[me,Bt+2.45,Se],col:"#d9485f",mat:[.9,0,11]}),Rt.add(new mn(1.52,.5,8,1,!0),{at:[me,Bt+2.44,Se],col:"#f6ede2",mat:[.9,0,11]})),i.engel(me-1,Se-.45,me+1,Se+.45,1)}}Ce.forEach(([ue,me],Se)=>{for(let Qe of[-1,1])z()<.8*Math.max(.6,U)&&lt(kt(z,z()<.5?"e":"k"),ue+Qe*.76,me,-Qe*Sn/2,"otur",-.36+.02)});let ke=[[-20,17],[-14,17],[34.2,24],[34.2,30],[34.2,-24]],dn=[["#d8432f","#f2a23a","#7fae3a"],["#e8406a","#ffd166","#8b5cc7"],["#f4c542","#e36b2c","#c23b3b"]];if(ke.slice(0,s>=2?5:3).forEach(([ue,me],Se)=>{if(!x(ue,me,1.3)){let L=w(ue,me,2,12);if(!L)return;[ue,me]=L}let Qe=ue>30,qn=Qe?Sn/2:0,Qn=Math.cos(qn),wn=Math.sin(qn),Rs=(L,Q,ht)=>[ue+L*Qn+ht*wn,Bt+Q,me-L*wn+ht*Qn],ai=(L,Q,ht,ct,nt,St,Ft)=>{let Wt=Rs(L,Q,ht);Rt.box(Wt[0],Wt[1],Wt[2],Qe?St:ct,nt,Qe?ct:St,Ft)};ai(0,.78,0,2.2,.06,1,{col:"#a9794a",mat:[.8,0,7]});for(let L of[-1,1])for(let Q of[-.45,.45])ai(L,.39,Q,.06,.78,.06,{col:"#7a5432",mat:[.8,0,7]}),ai(L,1.55,Q,.05,1.5,.05,{col:"#7a5432",mat:[.8,0,7]});for(let L=0;L<8;L++)ai(-1.05+L*.3,2.3,0,.3,.04,1.5,{col:L%2?"#ffffff":["#d9485f","#2f8f7a","#e08a2c"][Se%3],mat:[.9,0,11]});if(Se%2){for(let L=0;L<5;L++){let Q=-.85+L*.42;ai(Q,1.5,-.35,.03,.03,.5,{col:"#c9ced8",mat:[.3,.8,11]}),ai(Q,1.22,-.2,.3,.56,.06,{col:dn[1][L%3],mat:[.85,0,11]})}for(let L=0;L<6;L++)ai(-.8+L*.32,.86,.2,.26,.1,.3,{col:dn[(L+Se)%3][L%3],mat:[.85,0,11]})}else for(let L=0;L<4;L++){let Q=-.78+L*.52;ai(Q,.86,.08,.46,.12,.8,{col:"#c69a62",mat:[.85,0,7]});let ht=dn[Se%3][L%3];for(let ct=0;ct<14;ct++){let nt=Rs(Q-.16+ct%4*.105,.95+(ct>9?.07:0),-.24+Math.floor(ct/4)*.18+ct%2*.03);Rt.ell(nt,[.055,.055,.055],{nu:7,nv:5,col:jt(ht,.85+.3*(ct*7%5)/5),mat:[.4,0,11]})}}i.engel(ue-(Qe?.6:1.2),me-(Qe?1.2:.6),ue+(Qe?.6:1.2),me+(Qe?1.2:.6),1);let rr=Rs(0,0,-.95);Se<_t(5)&&lt(kt(z,Se%2?"k":"e"),rr[0],rr[2],qn,Se%2?"talk":"idle")}),Rt.p.length){let ue=new ee(Rt.build(),i.city().mat2);ue.castShadow=ue.receiveShadow=!0,e.add(ue),E.push({m:ue})}for(let ue=0;ue<_t(4);ue++){let me=w(-8,2,12,48);if(!me)continue;let Se=z()*6;lt(kt(z,"k"),me[0],me[1],Se,"talk"),lt(kt(z,z()<.6?"e":"k"),me[0]+Math.sin(Se)*1.05,me[1]+Math.cos(Se)*1.05,Se+Sn,ue%2?"talk":"idle")}}function Lt(z){let et=r(),lt=s>=3?75:50;for(let U of E){if(!U.c)continue;let _t=Math.hypot(U.x-et.x,U.z-et.z);if(U.c.g.visible=_t<lt,U.c.golge(_t<22),_t<lt&&(U.f=(U.f||0)+1,U.b=(U.b||0)+z,_t<20||U.f%(_t<40?2:4)===0)){if(U.mode!=="dans"&&U.mode!=="sevin"){let Mt=ku(Math.atan2(et.x-U.x,et.z-U.z)-U.a);U.c.bak=(U.c.bak||0)+((_t<4.5&&Math.abs(Mt)<1.5?he(Mt,-.8,.8):0)-(U.c.bak||0))*(1-Math.exp(-U.b*4))}U.c.pose(U.b,0),U.b=0}}}function Jt(){if(y)return;let z=new Te,et=[.8,0,11];z.ell([0,.11,0],[.055,.06,.12],{nu:12,nv:9,col:"#8d929c",mat:et,rot:[-.25,0,0]}),z.ell([0,.2,.1],[.03,.034,.036],{nu:9,nv:7,col:"#5d6470",mat:et}),z.ell([0,.165,.075],[.032,.045,.036],{nu:9,nv:7,col:"#4d7a6a",mat:[.4,.2,11]}),z.add(new mn(.009,.035,6),{at:[0,.197,.15],rot:[Sn/2,0,0],col:"#3a3330",mat:et}),z.box(0,.1,-.15,.06,.012,.11,{col:"#5d6470",mat:et});for(let _t of[-1,1])z.ell([_t*.048,.12,-.015],[.014,.045,.1],{nu:8,nv:6,col:"#a6abb4",mat:et}),z.box(_t*.02,.03,.01,.008,.06,.008,{col:"#c0553f",mat:et});let lt=s>=2?26:12,U=new ns(z.build(),i.city().mat,lt);U.frustumCulled=!1,U.castShadow=s>=3,e.add(U),y={m:U,b:Array.from({length:lt},()=>({x:0,z:0,y:0,a:o()*6,t:o()*5,u:0,vx:0,vz:0}))},D()}function D(){let z=w(-8,6,2,16)||[0,8];y.o=z;for(let et of y.b)et.x=z[0]+(o()-.5)*7,et.z=z[1]+(o()-.5)*7,et.y=0,et.u=0}function J(z){if(!y)return;let et=r(),lt=0;y.b.forEach((U,_t)=>{let Mt=Math.hypot(U.x-et.x,U.z-et.z),Rt=i.city().ground(U.x,U.z);if(!U.u&&Mt<(i.drive()?6:2.6)){U.u=1;let Ce=Math.atan2(U.x-et.x,U.z-et.z)+(o()-.5)*1.2;U.a=Ce,U.vx=Math.sin(Ce)*(3+o()*3),U.vz=Math.cos(Ce)*(3+o()*3),U.ty=0}if(U.u){if(lt++,U.ty+=z,U.y+=(U.ty<1.6?3.4:U.ty>5?-2.4:.3)*z,U.ty>3&&U.ty<3.1){let Ce=Math.atan2(y.o[0]-U.x,y.o[1]-U.z);U.a=Ce,U.vx=Math.sin(Ce)*5,U.vz=Math.cos(Ce)*5}U.x+=U.vx*z,U.z+=U.vz*z,U.ty>5&&U.y<=0&&(U.y=0,U.u=0)}else U.t-=z,U.t<0&&(U.t=.6+o()*3,U.a+=(o()-.5)*2,U.w=o()<.6?.5:0),U.t>.4&&U.w&&(U.x+=Math.sin(U.a)*.22*z,U.z+=Math.cos(U.a)*.22*z);let Bt=U.u?.18*Math.sin(U.ty*34):U.w?0:-.35*Math.max(0,Math.sin(U.t*9));N.setFromEuler(new kn(U.u?-.25:-Bt,U.a,U.u?Bt*2:0)),k.compose(O.set(U.x,Rt+U.y,U.z),N,U.u?new W(1.9+Bt*3,1,1):V),y.m.setMatrixAt(_t,k)}),y.m.instanceMatrix.needsUpdate=!0}let P=(z,et=()=>1)=>{let lt=r(),U=null,_t=1e9;for(let Mt of z){if(!et(Mt))continue;let Rt=Math.hypot(Mt.x-lt.x,Mt.z-lt.z);Rt<_t&&(_t=Rt,U=Mt)}return U},C=z=>i.city().V[z],G=()=>["konser","defile","cekim"].find(z=>{let et=i.jobAt(z);return et&&!et.done&&!et.fin&&C(z)}),tt=()=>{let z=shopsOf(S.city),et=plotsOf(S.city),lt=lvlOf(S.fame);for(let U of Object.values(i.city().V))if(U.plot!==void 0&&U.plot<et.length&&!z[U.plot]&&et[U.plot]<=lt)return U;return null},ot=()=>Math.round(2e3*cityMul(S.city)),rt=[{ic:"users",t:"İlk müşterini giydir",p:"Oku takip et, müşteriye yaklaş",h:()=>P(A,z=>!z.st),ok:z=>z.giy>0,o:100},{ic:"coin",t:"Yerdeki altınları topla",p:z=>`${Math.min(8,z.altin)}/8`,h:()=>P(g,z=>z.t<=0),ok:z=>z.altin>=8,o:80},{ic:"camera",t:"Bir manzara fotoğrafı çek",p:"Fotoğraf noktasına git",h:()=>P(Qt),ok:z=>z.foto>0,o:80},{ic:"car",t:"Arabana bin",p:()=>vt()?"Araba düğmesine bas":"F tuşuna bas",h:()=>i.car.p,ok:z=>z.surdu>0,o:60},{ic:"box",t:"Kıyafet teslimatı yap",p:"Zamana karşı 4 müşteriye yetiştir",h:()=>q&&{x:q[0],z:q[1]},ok:z=>z.tes>0,o:150},{ic:"store",t:"İlk dükkânını aç",p:()=>S.coins<ot()?`${fmt(ot()-S.coins)} altın daha lazım, müşteri giydir`:"Boş arsaya git",h:()=>S.coins<ot()?P(A,z=>!z.st):tt(),ok:()=>allShops().length>0,o:300},{ic:"mic",t:"Sahne arkasına gir",p:"Bir sanatçıyı ya da mankeni hazırla",h:()=>{let z=G();return z?C(z):P(A,et=>!et.st)},ok:z=>z.sahne>0,o:200}];function Et(){let z=t();if(l)return{ic:"clock",t:`Teslimat ${l.n+1}/${l.top}`,p:`${Math.ceil(l.t)} saniye`,h:{x:l.h[0],z:l.h[1]},acil:l.t<12,r:"#22b8ff"};for(;z.adim<rt.length&&rt[z.adim].ok(z);){let _t=rt[z.adim];z.adim++,addCoins(_t.o),SND.win(),At(`Görev tamam! +${_t.o} altın`),save()}if(z.adim<rt.length){let _t=rt[z.adim];return{..._t,p:typeof _t.p=="function"?_t.p(z):_t.p,h:_t.h()}}let et=G();if(et){let _t=i.jobAt(et);return{ic:C(et).ic||"mic",t:_t.n,p:C(et).n+" seni bekliyor",h:C(et)}}let lt=P(A,_t=>!_t.st);return(z.giy+z.tes)%4===3&&q?{ic:"box",t:"Yeni teslimat var",p:"Zamana karşı 4 müşteri",h:{x:q[0],z:q[1]}}:lt?{ic:"users",t:`${lt.ad} seni arıyor`,p:"Sokak müşterisi",h:lt}:p.length?{ic:"gift",t:"Gizli kutu ara",p:`Bu şehirde ${p.length} kutu kaldı`,h:null}:{ic:"pin",t:"Şehirde gez",p:"Yeni müşteriler geliyor",h:null}}let vt=()=>i.mob;function At(z){let et=document.createElement("div");et.className="g3pop",et.textContent=z,et.style.top=34+M++%3*6+"%",document.body.append(et),setTimeout(()=>et.remove(),1500)}let Ut=new Map;function xt(z,et,lt,U,_t,Mt,Rt,Bt,Ce=60){let Ze=Ut.get(z);Ze?Ze.isConnected||Iu("#g3lab").append(Ze):(Ze=document.createElement("div"),Ze.className="g3l "+(Mt||""),Iu("#g3lab").append(Ze),Ut.set(z,Ze)),Ze.kul=1;let ke=r(),dn=Math.hypot(et-ke.x,U-ke.z);O.set(et,lt+Math.min(3,dn*.02),U).project(Rt);let ue=Bt&&O.z<1&&Math.abs(O.x)<1&&Math.abs(O.y)<.96&&dn<Ce;if(Ze.style.display=ue?"":"none",!ue)return;Ze.h!==_t&&(Ze.h=_t,Ze.innerHTML=_t);let[me,Se]=i.ekran(O);Ze.style.transform=`translate(${me}px,${Se}px) translate(-50%,-100%) scale(${he(1.1-dn*.007,.74,1).toFixed(3)})`,Ze.style.opacity=he((Ce-dn)/10,0,1)}function Pt(z,et){for(let ke of Ut.values())ke.kul=0;let lt=r();for(let ke of A)if(!ke.st&&ke.c){let dn=Math.hypot(ke.x-lt.x,ke.z-lt.z);xt("m"+ke.seed,ke.x,2.1,ke.z,dn<5?`<span>${esc(ke.laf)}</span>`:`${I("users")}<span>${esc(ke.ad)} · Beni giydir</span>`,"job",z,et,75)}q&&!l&&xt("tes",q[0],2.2,q[1],`${I("box")}<span>Teslimat işi</span>`,"mavi",z,et,60),l&&xt("tesh",l.h[0],3,l.h[1],`${I("users")}<span>Buraya getir</span>`,"mavi",z,et,160),Qt.forEach((ke,dn)=>xt("f"+dn,ke.x,1.9,ke.z,`${I("camera")}<span>${ke.n}</span>`,"",z,et,26));for(let ke of p)xt("k"+ke.i,ke.x,1.1,ke.z,`${I("gift")}<span>Gizli kutu</span>`,"altin",z,et,11);for(let[ke,dn]of Ut)dn.kul||(dn.remove(),Ut.delete(ke));let U=Et(),_t=t(),Mt=Iu("#g3gorev"),Rt="",Bt=U.h?Math.hypot(U.h.x-lt.x,U.h.z-lt.z):0;U.h&&(Rt=`${Math.round(Bt)} m`);let Ce=`<div class="ico">${I(U.ic)}</div><div><b>${esc(U.t)}</b><span>${esc(U.p)}</span></div><em>${Rt}</em>`;Mt&&h!==Ce&&(h=Ce,Mt.innerHTML=Ce,Mt.classList.toggle("acil",!!U.acil));let Ze=et&&U.h&&Bt>2.4&&!b;if(d.visible=m.visible=!!Ze,Ze){let ke=Math.atan2(U.h.x-lt.x,U.h.z-lt.z),dn=i.city().ground(lt.x,lt.z),ue=i.U.time.value,me=(i.drive()?3.6:1.5)+.14*Math.sin(ue*5);d.position.set(lt.x+Math.sin(ke)*me,dn+.2,lt.z+Math.cos(ke)*me),d.rotation.y=ke,d.scale.setScalar(i.drive()?1.9:.95),d.material.color.set(U.r||"#ff3d8f"),m.position.set(U.h.x,i.city().ground(U.h.x,U.h.z),U.h.z),m.material.uniforms.c.value.set(U.r||"#ff4f9e")}te=Ze?U.h:null}let te=null,Vt=[],zt=new rn({vertexColors:!0,roughness:.92});function Me(){for(let et of Vt)e.remove(et.m),et.m.geometry.dispose();Vt=[];let z=["#c98a55","#4a4644","#d9d2c6","#8b8178","#2f2b2a"];for(let et=0;et<(s>=3?7:s===2?5:3);et++){let lt=et<2?w(-6,14,5,20):w(-20,0,10,80);if(!lt)continue;let U=new ee(Km(z[et%5]),zt);U.position.set(lt[0],i.city().ground(lt[0],lt[1]),lt[1]),U.rotation.y=o()*6,U.scale.setScalar(.92+o()*.16),U.castShadow=s>=2,e.add(U),Vt.push({m:U,x:lt[0],z:lt[1],s:0,f:o()*6})}}function j(z){let et=r(),lt=i.U.time.value;for(let U of Vt){let _t=Math.hypot(U.x-et.x,U.z-et.z);U.m.visible=_t<45,!(_t>45)&&(U.s>0&&(U.s-=z),_t<7&&!i.drive()&&(U.m.rotation.y+=ku(Math.atan2(et.x-U.x,et.z-U.z)-U.m.rotation.y)*(1-Math.exp(-z*2.5))),U.m.scale.y=U.m.scale.x*(1+.012*Math.sin(lt*2.2+U.f)+(U.s>0?.04*Math.sin(lt*14):0)))}}function Tt(z){let et=t().kedi!==dayNum();z.s=2.4,SND.ok(),et&&(t().kedi=dayNum(),addCoins(25),save()),At(et?"Mırr... +25":"Mırr...")}function It(){let z=r();if(b)return null;let et=P(A,lt=>!lt.st&&lt.c);if(et&&!i.drive()&&Math.hypot(et.x-z.x,et.z-z.z)<2.8)return{tx:"Giydir",f:()=>ut(et)};if(q&&!l&&Math.hypot(q[0]-z.x,q[1]-z.z)<(i.drive()?5:2.6))return{tx:"Teslimata başla",f:dt};if(!i.drive()){let lt=P(p);if(lt&&Math.hypot(lt.x-z.x,lt.z-z.z)<2)return{tx:"Kutuyu aç",f:()=>Y(lt)};let U=P(Qt);if(U&&Math.hypot(U.x-z.x,U.z-z.z)<2.2)return{tx:"Fotoğraf çek",f:()=>Fe(U)};let _t=P(Vt,Mt=>Mt.s<=0);if(_t&&Math.hypot(_t.x-z.x,_t.z-z.z)<1.7)return{tx:"Kediyi sev",f:()=>Tt(_t)}}return null}function Gt(z){let et=r(),lt=i.U.time.value,U=t();(u-=z)<0&&f.length&&(u=.09,f.shift()()),i.drive()&&!U.surdu&&Math.abs(i.car.v)>4&&(U.surdu=1);let _t=i.drive()?2.1:.95,Mt=0;g.forEach((Rt,Bt)=>{if(Rt.t>0){if(Rt.t-=z,Rt.t<=0){let Ce=w(et.x,et.z,18,70);Ce&&(Rt.x=Ce[0],Rt.z=Ce[1],Rt.y=i.city().ground(Rt.x,Rt.z)+.75)}}else Math.hypot(Rt.x-et.x,Rt.z-et.z)<_t&&(Mt++,Rt.t=70+o()*60);N.setFromAxisAngle(X,lt*2.6+Bt*.4),k.compose(O.set(Rt.x,Rt.y+.07*Math.sin(lt*2.2+Bt),Rt.z),N,Rt.t>0?$:V),v.setMatrixAt(Bt,k)}),v.instanceMatrix.needsUpdate=!0,Mt&&(U.altin+=Mt,addCoins(5*Mt),At(`+${5*Mt}`));for(let Rt of p)Rt.m.rotation.y=Math.sin(lt*1.4+Rt.i)*.25,Rt.m.position.y=i.city().ground(Rt.x,Rt.z)+.05*Math.abs(Math.sin(lt*2.4));Z(z),it(z),Lt(z),J(z),j(z)}function bt(){for(let z of A)z.c&&(e.remove(z.c.g),z.c.dispose());A=[],f=[],c=[],l=null,R(),B(),mt(),H(),_e(),Jt(),Me(),y&&D(),ft(!t().giy)}function gt(z){v.visible=z,d.visible=m.visible=!1}return{tick:Gt,ui:Pt,yakin:It,kur:bt,isBitti:st,fotoTick:wt,fotoSon:Ht,pop:At,foto:()=>b,hedefNokta:()=>te,mus:()=>A,hayat:()=>E,tes:()=>l,gizle:gt,azalt(){for(;E.length>8;){let z=E.pop();z.c&&(e.remove(z.c.g),z.c.dispose())}}}}function i0(i,t,e,n){let s=document.createElement("div");s.id="g3rit",s.innerHTML='<div class="hal"></div><div class="hal2"></div><b></b>',i.append(s);let r=s.children[1],o=s.children[2],a=-(n||.9),c=0,l=0,f=0,u=0,h=()=>{if(u)return;let v=Math.abs(a);if(a<-e*.62)return;let g=v<.11?2:v<.24?1:0;l+=g,f++,o.textContent=g===2?"Mükemmel":g?"İyi":"Kaçtı",o.className=g===2?"m":g?"i":"k",o.offsetWidth,o.classList.add("v"),g?SND.coin():SND.no(),d()},d=()=>{c++,a=-e,c>=t&&(u=1,s.classList.add("bit"))},m=v=>{(v.code==="Space"||v.code==="Enter")&&(v.preventDefault(),h())};return document.addEventListener("keydown",m),{el:s,dokun:h,tick(v){if(u)return;a+=v;let g=1+Math.max(0,-a)/e*1.9;r.style.transform=`scale(${g.toFixed(3)})`,r.style.opacity=he(1.25+a/e*.9,0,1),a>.27&&(o.textContent="Kaçtı",o.className="k",o.offsetWidth,o.classList.add("v"),d())},son(){return document.removeEventListener("keydown",m),s.remove(),{puan:l,top:t*2}}}}var Ue=Math.PI,Ve=i=>document.querySelector(i),Ah=new URLSearchParams(location.search),un=window.G3={on:!1,view:"sehir"},Un=null,Cs={y:0,v:0,on:0},zi=null,el=matchMedia("(pointer:coarse)").matches||innerWidth<700,an=Ah.has("q")?+Ah.get("q"):el?2:3,Ai,ir,er,ri,Ho,pe,be;var Vn,nl,Xu,Bu,Lu,ce=null,Be,ie,He=null,Ui=16.6,Ch=-99,Ja=1,Du=0,Qi=[],sr=[],Rh=[],Oo=[],nr;var Ne,Wr="world",Vu=[],Ph=[],Hu="",a_=!0,le=new W(8,.16,21),Br=new W,Rn=new W,VS=new W,oi=0,jn=.55,Bo=.2,Hr=4.1,tr=4.1,Eh=0,ln=null;var si={},hs={x:0,y:0,on:!1};try{ir=document.createElement("canvas"),ir.id="g3",Ai=new za({canvas:ir,antialias:an<3,powerPreference:"high-performance",stencil:!1}),un.on=!0}catch(i){console.warn("3B yok",i)}var wh={a:null};function l_(){if(!un.on)return;if(!Ah.has("q"))try{let r=Ai.getContext(),o=r.getExtension("WEBGL_debug_renderer_info"),a=o?r.getParameter(o.UNMASKED_RENDERER_WEBGL):"";/Intel|SwiftShader|Basic Render|Vega 3|Mali-[TG][3-6]|PowerVR|Adreno \(TM\) [3-5]/i.test(a)&&!/Arc/i.test(a)&&(an=2,un.zayif=1,un.scale=el?.9:.8)}catch{}Wm(an>=3?1024:512,an>=3?2048:1024),document.body.prepend(ir),document.body.classList.add("g3"),Ai.toneMapping=Sr,Ai.toneMappingExposure=1.42,Ai.shadowMap.enabled=!0,Ai.shadowMap.type=un.zayif?Ca:rc,pe=new zn(56,1,.15,1500),be=new Wi,be.fog=new ha("#fff",.0012),nl=Au(),be.add(nl);let i=new ss("#fff",3);i.castShadow=!0;let t=an>=3?2048:an===2?1536:1024;i.shadow.mapSize.set(t,t),i.shadow.bias=-4e-4,i.shadow.normalBias=.045;let e=an>=3?46:34;Object.assign(i.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:260}),be.add(i,i.target);let n=new Mr;be.add(n),Vn={sun:i,hemi:n,scene:be,dir:new W,e,sz:t};for(let r=0;r<(an>=3?5:3);r++){let o=new br("#ffb765",0,15,1.7);be.add(o),Vu.push(o)}Xu=new kr(Ai),Bu=new Wi,Bu.add(Au()),er=new fh(Ai,new In(4,4,{type:ii,samples:an>=2?4:0})),ri=new uh(be,pe),Ho=new Ro(new Dt(4,4),.34,.6,.92),er.addPass(ri),er.addPass(Ho),er.addPass(new dh),f_(),y_(),Ih(),addEventListener("resize",Ih),Be=new Ki(CH,0),Be.g.position.copy(le),be.add(Be.g),ce=new Ka(be,u0()),p0(),d0(!0),M_(),N_(),Un=n0({W:be,hit:Lh,Q:an,mob:el,U:Ee,pos:le,car:ie,me:Be,drive:()=>He,city:()=>ce,fade:il,jobAt:Dh,rndLook:Yu,flash:qu,yaw:r=>oi=r,arabaCagir(){ie.v=0,Math.hypot(ie.p.x-le.x,ie.p.z-le.z)<6?(He=ie,Be.mode="otur"):Wu()},engel:(r,o,a,c,l)=>ce.col.push([r,o,a,c,l]),ekran:r=>{let o=ir.getBoundingClientRect(),a=Ve("#v-sehir"),c=a.getBoundingClientRect(),l=c.width?a.clientWidth/c.width:1;return[((r.x*.5+.5)*o.width+o.left-c.left)*l,((-r.y*.5+.5)*o.height+o.top-c.top)*l]}}),Un.kur(),requestAnimationFrame(b0),un.ready=!0}function Ih(){let i=innerWidth,t=innerHeight;Ja=Math.min(devicePixelRatio||1,an>=3?1.75:an===2?1.6:1.1)*(un.scale||1),Ai.setPixelRatio(Ja),Ai.setSize(i,t,!1),er.setPixelRatio(Ja),er.setSize(i,t),Ho.setSize(i*Ja/2,t*Ja/2),pe.aspect=i/t,pe.updateProjectionMatrix()}var s0=[["#c79f8a","#d9c59c","#b3b9a6","#cdb0a2","#bcbfc6","#b9866c","#ded5c3","#a89bab","#9db0ba","#cfa873"],["#fbf7ee","#f3efe6","#eef3f6","#fffaf0","#dfeaf0","#f6ead8"],["#e6cfa6","#d9bd8e","#ecd9b8","#cfae7e","#e2c39a","#f0e2c6"],["#c9d6c0","#d8c0a8","#b8c8d0","#e6d6bc","#c4a88e","#dfe3d6"]],c_={ist:1,izm:1,can:1,ant:1,bod:1,sam:1,trb:1,riz:1,hat:1,van:1};function u0(){let i=Math.max(0,CITIES.findIndex(e=>e.id===S.city)),t=CITIES[i];return{id:t.id,seed:7+i*13,mark:t.id==="ist"?"kule":t.ic==="kule"?"saat":t.ic,coast:!!c_[t.id],bridge:t.id==="ist"||t.id==="can",islet:t.id==="ist"||t.id==="bod",low:an<3,pal:t.id==="ist"?s0[0]:s0[{bod:1,ant:1,izm:1,den:1,kap:2,mar:2,urf:2,gaz:2,kon:2,hat:2,ada:2,mlk:3,edi:3}[t.id]??[0,3][i%2]]}}function d0(i){Ee.time.value=Ee.time.value||20,Hu="",Vo();let t=ce.V.ev;if(le.set(i?6:44,.16,i?22:0),!i&&!ce.coast&&le.set(36,.16,0),oi=i?-2.3:-Ue/2,jn=i?oi+Ue:Ue/2,ie){let e=ce.home;ie.p.set(e.x,0,e.z),ie.a=-Ue/2,ie.v=0}He=null,Ch=-99,Vr=null,g0()}function h_(){il(()=>{Qi.forEach(i=>{be.remove(i.c.g),i.c.dispose()}),sr.forEach(i=>be.remove(i.m)),Oo.forEach(i=>be.remove(i.m)),nr&&be.remove(nr.m),Rh.forEach(i=>be.remove(i.g)),Ph.forEach(i=>{be.remove(i),i.geometry.dispose()}),Ph=[],Qi=[],sr=[],Oo=[],Rh=[],ce.dispose(),ce=new Ka(be,u0()),p0(),d0(!1),x0(),Un.kur()})}var r0={},No=(i,t)=>r0[i]||(r0[i]=t());function Yu(i,t){let e=npcDoll(i,t);e.shoes=e.shoes||"spor",e.dress==="yok"&&!e.top&&(e.top=t==="e"?"m_tisort":"tisort");let n=o=>o[Math.floor(i()*o.length)],s=o=>baseKeys(o,t);i()<.4?(e.dress=n(s("dress")),e.col.dress=n(Object.keys(CLN))):(e.dress="yok",e.top=n(s("top")),e.bottom=n(s("bottom")),e.col.top=n(Object.keys(CLN)),e.col.bottom=n(Object.keys(CLN)));{let o=["#23262e","#e9e5dc","#6d727c","#8b7058","#3d5672","#8f3a3a","#56644c","#c4b295","#1d1d22","#d5d6da","#6f4a58","#2f4a6a","#a9b4bd","#b98a4e"],a=()=>n(o);i()<.72?(e.dress="yok",e.top=n(t==="e"?["m_tisort","m_polo","m_gomlek","m_kapson","m_kazak","m_deri"]:["tisort","gomlek","kazak","ceket","kapusonlu","tisort"]),e.bottom=n(t==="e"?["m_kot","m_kot","m_kargo","m_esofman"]:["kot","pantolon","kot","etek","maxi"])):e.dress=n(t==="e"?["m_takim","m_esofmant"]:["yazlik","abiye","kaban","salopet","tulum"]);for(let c of["top","dress"])e.col[c]=a();e.col.bottom=n(["#2c3c55","#3b3f49","#5b6f8a","#22242b","#7d705c","#4a4e42"]),e.hair.c=n(["#2b2b2b","#3b2416","#3b2416","#7a4a2a","#7a4a2a","#c47a3a","#e8c26a"])}e.shoes=n(t==="e"?["spor","m_klasik","bot","spor"]:["spor","babet","bot","topuklu","spor"]),e.col.shoes=n(["#ffffff","#23262e","#6b4a34","#d8d4cc","#3a3d46"]);let r=n(t==="e"?["m_gozluk","m_saat","m_kep","m_kulakm"]:["canta","atki","bere","kupe","sapka"]);return e.acc=i()<.4?[r]:[],e.mk=Object.assign({lip:"yok",shadow:"yok",eye:"#5b3a29",blush:t!=="e",sim:!1},e.mk),t!=="e"&&(e.mk.lip="#ff7aa8"),e}function p0(){let i=_n(ce.cfg.seed+dayNum()),t=an>=3?16:an===2?8:5,e=[[1,2],[2,2],[2,1],[2,3],[1,3],[2,2]].map(([r,o])=>{let[a,c]=Or[r],[l,f]=js[o],u=.9;return[[a-u,l-u],[c+u*.7,l-u],[c+u*.7,f+u],[a-u,f+u]]});e.push([[33,-90],[38.6,-90],[38.6,90],[33,90]],[[33,-60],[38.6,-60],[38.6,120],[33,120]],[[-15,-12],[-3,-12],[-2,11],[-16,11]]);for(let r=0;r<t;r++){let o=i()<.5?"e":"k",a=new Ki(Yu(i,o),1),c=e[[0,6,1,8,2,3,7,1,4,8,6,0,5,3][r%14]];be.add(a.g);let l={c:a,P:c,d:i()<.5?1:-1,t:i()*4,sp:1.05+i()*.5,x:0,z:0,a:0,wait:0,off:(i()-.5)*.5};m0(l),Qi.push(l)}let n=[[[21.6,-112],[21.6,107],[-104,107],[-104,-112]],[[26.6,37.4],[26.6,-42.4],[-104.6,-42.4],[-104.6,37.4]]].map((r,o)=>{let a=[];for(let f=0;f<4;f++){let u=r[(f+3)%4],h=r[f],d=r[(f+1)%4],m=[u[0]-h[0],u[1]-h[1]],v=[d[0]-h[0],d[1]-h[1]],g=Math.hypot(...m),p=Math.hypot(...v),A=[h[0]+m[0]/g*5,h[1]+m[1]/g*5],E=[h[0]+v[0]/p*5,h[1]+v[1]/p*5];for(let y=0;y<=6;y++){let b=y/6;a.push([(1-b)**2*A[0]+2*b*(1-b)*h[0]+b*b*E[0],(1-b)**2*A[1]+2*b*(1-b)*h[1]+b*b*E[1]])}}let l=[0];for(let f=1;f<=a.length;f++){let u=a[f-1],h=a[f%a.length];l.push(l[f-1]+Math.hypot(h[0]-u[0],h[1]-u[1]))}return{pts:a,D:l,L:l[l.length-1]}}),s=an>=3?9:an===2?6:4;for(let r=0;r<s;r++){let o=r%3===0,a=o?"#ffc400":Cu[(r*3+ce.cfg.seed)%Cu.length],c=new ee(No("c"+a+o,()=>Ru(a,{taxi:o})),ce.mat);c.castShadow=c.receiveShadow=!0,be.add(c);let l=n[r%2];sr.push({m:c,l,s:l.L*((r>>1)+.3*(r%2))/Math.ceil(s/2),v:0,x:0,z:0,a:0})}if(ie?ie.m.material=ce.mat:(ie={p:new W(14,0,33.4),a:-Ue/2,v:0,st:0},ie.m=new ee(Ru("#ff6fae",{cab:!1}),ce.mat),ie.m.castShadow=ie.m.receiveShadow=!0,be.add(ie.m)),nr={m:new ee(No("tram",Zm),ce.mat),z:-90,d:1,w:0},nr.m.castShadow=!0,nr.m.position.x=-42,be.add(nr.m),ce.coast){let r=new ee(No("ferry",Pu),ce.mat);be.add(r),Oo.push({m:r,x:86,z:120,d:-1,sp:4.6,k:0,L:1});let o=new ee(No("ferry",Pu),ce.mat);be.add(o),Oo.push({m:o,x:168,z:-210,d:1,sp:5.4,k:1,L:1});for(let f=0;f<4;f++){let u=["#2f6fc0","#d9374a","#2f8f7a","#f2a03d"][f],h=new ee(No("b"+u,()=>$m(u)),ce.mat);h.scale.setScalar(1.3),be.add(h),Oo.push({m:h,x:[52,64,70,56][f],z:[26,58,-44,-78][f],d:0,sp:0,k:f===2?2:-1,L:0})}let[a,c]=No("gull",Jm),l=new rn({vertexColors:!0,side:sn,roughness:.8});for(let f=0;f<(an>=3?14:8);f++){let u=new Tn,h=new ee(a,l),d=new ee(c,l),m=new ee(c,l);d.scale.x=-1,u.add(h,d,m),u.scale.setScalar(1.25),be.add(u),Rh.push({g:u,l:d,q:m,c:[52+i()*30,8+i()*9,-50+i()*110],r:7+i()*13,s:(.25+i()*.25)*(i()<.5?1:-1),p:i()*6,f:i()*9})}}}function m0(i){let t=i.P.length,e=Math.floor(i.t)%t,n=i.t%1,s=i.P[e],r=i.P[(e+1)%t];i.x=pt(s[0],r[0],n),i.z=pt(s[1],r[1],n)}function Vo(){if(!ce)return;let i=shopsOf(S.city),t=S.city+JSON.stringify(i.map(e=>e?[e.type,e.lvl]:0));t!==Hu&&(Hu=t,Ph.forEach(e=>{be.remove(e),e.geometry.dispose()}),(Vo.s||[]).forEach(e=>{be.remove(e),e.material.map.dispose(),e.material.dispose()}),Vo.s=[],Ph=ce.plots.map((e,n)=>{let s=i[n]||null,r=jm(e,s,ce.mat2,s&&SHOPT[s.type]);if(r.position.set(e.x,0,e.z),r.castShadow=r.receiveShadow=!0,be.add(r),s){let o=ce.sign(e.x,4.5600000000000005+s.lvl*.55+.5,e.z-.2,SHOPT[s.type].sign,0,4.4,"#ffffff",jt(SHOPT[s.type].c,.72));be.attach(o),Vo.s.push(o)}return r}))}function g0(){let i=ce.scr,t=i.getContext("2d"),e=CITIES.findIndex(c=>c.id===S.city),n=ln&&EV&&EV.e.t==="konser"&&!EV.e.shop?EV.e:cityEvents(e).find(c=>c.t==="konser"),s=Ee.time.value,r=t.createLinearGradient(0,0,512,288);r.addColorStop(0,"#ff4f9e"),r.addColorStop(.5,"#8b3fe0"),r.addColorStop(1,"#2f5fd8"),t.fillStyle=r,t.fillRect(0,0,512,288),t.globalAlpha=.25;for(let c=0;c<26;c++){let l=.35+.65*Math.abs(Math.sin(s*2.2+c*1.7)*Math.cos(s*1.3+c));t.fillStyle="#fff",t.fillRect(c*20+2,288-120*l,14,120*l)}t.globalAlpha=1,t.fillStyle="#fff",t.textAlign="center";let o=n?n.n.replace(" Konseri",""):"GEZGİN MODA",a=74;do t.font=`900 ${a}px -apple-system,"Segoe UI",Roboto,sans-serif`,a-=4;while(t.measureText(o).width>470);t.fillText(o,256,140),t.font='700 30px -apple-system,"Segoe UI",Roboto,sans-serif',t.fillText(ln?"CANLI":n?"BU AKŞAM SAHNEDE":CITIES[e].n.toLocaleUpperCase("tr"),256,194),ce.scrT.needsUpdate=!0}ge.tonemapping_pars_fragment=ge.tonemapping_pars_fragment.replace("color = agxDefaultContrastApprox( color );","color = agxDefaultContrastApprox( color );{float lm=dot(color,vec3(.2126,.7152,.0722));color=pow(max(color,vec3(0.)),vec3(1.32));color=mix(vec3(pow(lm,1.32)),color,1.2);}/* agxLook */");ge.opaque_fragment+=`
if(!(dot(gl_FragColor.rgb,vec3(1.))<150.))gl_FragColor.rgb=vec3(0.);gl_FragColor.rgb=clamp(gl_FragColor.rgb,0.,50.);`;function f_(){let i=new Wi,t=Xu.fromScene(new Oa,.04).texture;i.environment=t,i.environmentIntensity=.42;let e=new ss("#fff1e0",2.15);e.position.set(2.2,4.2,4.4),e.castShadow=!0,e.shadow.mapSize.set(an>=3?2048:1024,an>=3?2048:1024),Object.assign(e.shadow.camera,{left:-3,right:3,top:3,bottom:-1.5,far:14}),e.shadow.bias=-5e-4,e.shadow.normalBias=.012,e.shadow.radius=5;let n=new ss("#ff9ccf",1.5),s=new ss("#8fb6ff",1.2);n.position.set(-3,2.4,-3.4),s.position.set(3.2,2,-3);let r=new Mr("#e9e4ff","#b08a9c",.7);i.add(e,n,s,r);let o=u_(),a=new Te;a.add(new de(.92,1,.1,56),{at:[0,-.05,0],col:"#fff4fa",mat:[.18,.1,11]}),a.add(new On(.96,.03,10,72),{at:[0,-.02,0],rot:[Ue/2,0,0],col:"#f2b740",mat:[.2,1,11]});let c=new ee(a.build(),o);c.receiveShadow=!0,i.add(c),Ne={sc:i,key:e,rim:n,rim2:s,he:r,sets:{},mt:o,c:null,rot:.25,rv:0,foc:"full",f:{y:.85,s:2},z:1,set:null};let l=128,f=new nn;f.setAttribute("position",new Re(new Float32Array(l*3).fill(-50),3));let u=Ne.sp=new xr(f,new Ye({transparent:!0,depthWrite:!1,blending:Ii,uniforms:{a:{value:0}},vertexShader:"void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=60./-q.z;}",fragmentShader:"uniform float a;void main(){vec2 p=abs(gl_PointCoord-.5);float d=max(0.,1.-(p.x*p.y*90.+length(p)*2.));gl_FragColor=vec4(vec3(1.,.86,.5)*d*a*1.6,1.);}"}));u.frustumCulled=!1,u.v=Array.from({length:l},()=>[0,0,0]),i.add(u)}var Th;function u_(){if(!Th){let i=new Wi;Th=null}return Th||(Th=d_())}function d_(){return bh({side:sn})}var p_=i=>{let t=lin(i),e=lin("#cfc4b4");return[0,1,2].map(n=>t[n]*.35+e[n]*.65)};function m_(i){let t=new Te,e=new Tn,n=[.6,0,11],s=[.4,0,3],r=[.22,1,11],o=[.6,0,7],a=(h,d,m,v=.045)=>t.ell([h,d,m],[v,v,v],{nu:9,nv:7,col:"#fff0c0",mat:[.4,0,3]}),c=(h,d,m,v,g=9,p=1)=>{let A=Math.cos(v),E=Math.sin(v),y=(x,w)=>[h+x*A+w*E,d-x*E+w*A];for(let x of[-m/2,m/2]){let[w,_]=y(x,0);t.tube([[w,0,_],[w,1.75,_]],.02,{n:1,col:"#d9dee6",mat:r})}{let[x,w]=y(-m/2,0),[_,T]=y(m/2,0);t.tube([[x,1.75,w],[_,1.75,T]],.02,{n:1,col:"#d9dee6",mat:r})}let b=_n(p),M=["#ff5fa2","#7ec8ff","#ffe066","#c78bff","#7be0b4","#ff8a5c","#ffffff","#e8406a"];for(let x=0;x<g;x++){let w=(x+.5)/g-.5,_=.55+b()*.6,T=M[Math.floor(b()*8)],[R,k]=y(w*m*.94,0);t.grid(12,4,(N,X)=>{let O=N*2*Ue,V=.09+.12*X,$=Math.sin(O)*.035,F=Math.cos(O)*(X<.1?.17:V+.08),[K,B]=y(w*m*.94+$,F);return[K,1.66-X*_,B]},{wrap:!0,out:()=>[R,1.3,k],col:T,mat:[.85,0,11]})}},l=(h,d,m=9,v=4.4)=>{t.grid(24,8,(g,p)=>{let A=(g-.5)*3.1;return[Math.sin(A)*m*1.05,p*v*1.6,-Math.cos(A)*3.3+.2]},{col:(g,p)=>p<.17?d:h,mat:n,out:()=>[0,2,-20]})},f=(h,d=n,m=6)=>t.add(new de(16,16,.04,48),{at:[0,-.12,0],col:h,mat:d});if(i==="konser"){f("#3a2c50",[.22,.1,11]),l("#4a2f6e","#38225a");for(let h of[-1,1]){for(let d=0;d<9;d++){let m=h*(1.55+d*.13);t.tube([[m,0,-2.7+.1*(d%2)],[m+.03,2,-2.62+.1*(d%2)],[m,4.2,-2.7+.1*(d%2)]],.09,{seg:8,n:6,col:"#c2255f",mat:[.7,0,11]})}Ae(t,[h*2.35,1.45,-1.5],[.62,.85,.05],{e:.2,ry:-h*.6,col:"#fff2f8",mat:n}),Ae(t,[h*2.33,1.45,-1.45],[.52,.74,.05],{e:.2,ry:-h*.6,col:"#a8c4dc",mat:[.03,.9,11]});for(let d=0;d<14;d++){let m=d/14*2*Ue,v=Math.sin(m)*.57,g=Math.cos(h*.6),p=Math.sin(h*.6);a(h*2.33+v*g,1.45+Math.cos(m)*.8,-1.4+v*p)}Ae(t,[h*2.3,.42,-1.3],[.75,.42,.3],{e:.2,ry:-h*.6,col:"#ff9ccf",mat:n})}for(let h=0;h<5;h++)t.add(new de(.11,.15,.3,14),{at:[-1.6+h*.8,3.6,-1.9],rot:[.5,0,0],col:"#1c1826",mat:n}),a(-1.6+h*.8,3.48,-1.82,.09);c(-1,-2.3,1.5,.1,8,4),c(1.1,-2.3,1.4,-.1,8,9)}else if(i==="defile"){f("#efe8f6",[.12,.1,11],9),t.box(0,-.06,2.6,1.9,.1,11,{col:"#ffffff",mat:[.1,.1,11]});for(let h of[-1,1])t.box(h*.98,-.02,2.6,.05,.06,11,{col:"#ff8fd0",mat:s});for(let h=0;h<4;h++){let d=-1-h*.62,m=1.5+h*.28,v=2.9+h*.22,g=[];for(let p=0;p<=24;p++){let A=Ue*p/24;g.push([Math.cos(A)*m,Math.sin(A)*m*.55+v-m*.55,d])}t.tube([[m,0,d],...g,[-m,0,d]],.06,{seg:7,n:60,col:["#ff5fa8","#ff8fd0","#c78bff","#8b5cff"][h],mat:s})}l("#6b4bb0","#583a9c");for(let h of[-1,1])for(let d=0;d<2;d++)for(let m=0;m<4;m++)Ae(t,[h*(1.75+d*.8),.24+d*.12,.4+m*1.05],[.26,.24+d*.12,.26],{e:.25,col:"#ffffff",mat:n})}else if(i==="cekim"){let h="#e3cdd0",d="#f2e6e4";t.grid(30,20,(m,v)=>{let g=(m-.5)*19,p=v*1.9;return p<.6?[g,-.1,3-p/.6*4.2]:p<.9?[g,-.1+1.2*(1-Math.cos((p-.6)/.3*Ue/2)),-1.2-1.2*Math.sin((p-.6)/.3*Ue/2)]:[g,1.1+(p-.9)*5,-2.4]},{col:(m,v)=>v>.5?h:d,mat:[.9,0,11],out:()=>[0,-9,-9]}),f("#d8c4d2",n,8);for(let m of[-1,1]){t.tube([[m*2.1,0,-.6],[m*2.1,2.3,-.6]],.025,{n:1,col:"#23202e",mat:n});for(let v=0;v<3;v++){let g=v*2.09;t.tube([[m*2.1,.5,-.6],[m*2.1+Math.sin(g)*.4,-.08,-.6+Math.cos(g)*.4]],.018,{n:1,col:"#23202e",mat:n})}Ae(t,[m*2,2.2,-.45],[.62,.62,.12],{e:.15,ry:-m*.6,col:"#23202e",mat:n}),Ae(t,[m*1.95,2.2,-.36],[.56,.56,.06],{e:.15,ry:-m*.6,col:"#fff6e6",mat:s})}Ae(t,[-1.7,.32,-1.5],[.34,.42,.34],{e:.12,ry:.4,col:"#ffffff",mat:n}),t.ell([1.6,.3,-1.55],[.42,.42,.42],{nu:26,nv:18,col:"#ff8fb8",mat:n}),t.add(new mn(.34,.9,28),{at:[2.2,.35,-1.7],col:"#ffd166",mat:n})}else if(i==="dolap"){f("#c99b6d",o),l("#cdbcf4","#b09ae6");for(let h of[-1,1]){let d=h*1.95;for(let v of[.02,.95,2.55])t.box(d,v,-2.05,1.7,.05,.6,{col:"#fffaf4",mat:n});for(let v of[-.85,.85])t.box(d+v,1.28,-2.05,.05,2.55,.6,{col:"#fffaf4",mat:n});t.box(d,1.28,-2.36,1.7,2.55,.04,{col:"#efe4f6",mat:n});let m=_n(h+5);for(let v=0;v<4;v++){let g=d-.6+v*.4;Ae(t,[g,.2,-2],[.13,.13,.2],{e:.3,col:["#ff5fa2","#7ec8ff","#ffe066","#c78bff"][v],mat:n}),Ae(t,[g,.58+.03*(v%2),-2.05],[.16,.1,.2],{e:.25,col:["#ffffff","#ff9ccf","#7be0b4","#ff8a5c"][(v+(h>0?1:0))%4],mat:n})}c(d,-2,1.5,0,8,h*3+8);for(let v=0;v<3;v++)Ae(t,[d-.5+v*.5,2.72,-2.05],[.2,.13,.2],{e:.2,col:["#ff8fc8","#ffd166","#8fd3ff"][v],mat:n})}Ae(t,[0,1.55,-2.7],[.72,1.25,.05],{e:.25,col:"#f2b740",mat:r}),Ae(t,[0,1.55,-2.65],[.63,1.15,.05],{e:.25,col:"#a9c2dc",mat:[.04,.85,11]}),t.add(new de(1.9,1.9,.03,48),{at:[0,-.1,0],col:"#ff9ccf",mat:[1,0,11]}),t.add(new de(1.7,1.7,.034,48),{at:[0,-.1,0],col:"#fff2f8",mat:[1,0,11]})}else{let h=(SHOPT[i]||SHOPT.butik).c;f("#d9b48a",o),l("#efe9df",p_(h));for(let d of[-1,1]){let m=d*1.9;for(let v=0;v<3;v++){t.box(m,.75+v*.62,-2.2,1.5,.05,.42,{col:"#b9845a",mat:o});for(let g=0;g<5;g++){let p=m-.6+g*.3,A=.78+v*.62,E=(v*5+g)%4,y=["#ff5fa8","#ffe066","#7ec8ff","#c78bff"][E];if(i==="cicek"){t.add(new de(.08,.06,.16,10),{at:[p,A+.08,-2.2],col:"#c06a45",mat:n});for(let b=0;b<4;b++)t.ell([p+Math.sin(b*1.6)*.06,A+.24,-2.2+Math.cos(b*1.6)*.06],[.055,.055,.055],{nu:7,nv:5,col:y,mat:n})}else i==="kafe"?t.add(new de(.07,.055,.12,14),{at:[p,A+.06,-2.2],col:E%2?"#ffffff":y,mat:[.2,0,11]}):i==="pastane"?(t.add(new de(.1,.1,.09,18),{at:[p,A+.05,-2.2],col:y,mat:n}),t.ell([p,A+.14,-2.2],[.09,.07,.09],{nu:9,nv:6,col:"#fff6fa",mat:n})):i==="taki"?(t.add(new On(.06,.014,7,18),{at:[p,A+.1,-2.15],col:"#f2b740",mat:r}),t.ell([p,A+.17,-2.15],[.028,.028,.028],{nu:7,nv:5,col:"#9fe8ff",mat:[.05,.2,11]})):i==="kuafor"?t.add(new de(.045,.05,.2,12),{at:[p,A+.1,-2.2],col:y,mat:[.2,0,11]}):Ae(t,[p,A+.07,-2.2],[.1,.07,.14],{e:.25,col:y,mat:n})}}i==="butik"&&c(m*.62,-1.75,1.1,d*-.3,7,d+4)}Ae(t,[0,1.6,-2.75],[.62,1,.05],{e:.25,col:"#fff8ee",mat:n}),Ae(t,[0,1.6,-2.7],[.54,.92,.05],{e:.25,col:"#a9c2dc",mat:[.04,.85,11]});for(let d=0;d<4;d++)t.tube([[-1.5+d,4.2,-1.4],[-1.5+d,3.2,-1.4]],.012,{n:1,col:"#23202e",mat:n}),a(-1.5+d,3.12,-1.4,.09)}let u=new ee(t.build(),Ne.mt);return u.receiveShadow=!0,u.castShadow=!1,e.add(u),e}function Gu(i,t){let e=Ne,n=t;if(e.set!==n){e.set&&e.sets[e.set]&&(e.sets[e.set].visible=!1),e.sets[n]||(e.sets[n]=m_(n),e.sc.add(e.sets[n])),e.sets[n].visible=!0,e.set=n;let r={konser:["#ff7fc8","#7f8fff"],defile:["#ff9ccf","#a08bff"],cekim:["#ffd0b8","#ffc0dc"]}[n]||["#ffb6d6","#a9c4ff"];e.sc.background=new Yt({konser:"#38225a",defile:"#583a9c",cekim:"#e7cfd2",dolap:"#b7a4ec"}[n]||"#d9cfc2"),e.rim.color.set(r[0]),e.rim2.color.set(r[1])}let s=JSON.stringify(i);if(!e.c)e.c=new Ki(i,0),e.sc.add(e.c.g),e.c.sig=s,e.pop=0;else if(e.c.sig!==s){let r=e.who!==i;e.c.set(i),e.c.sig=s,r||(e.tw=1,g_())}e.c.g.parent!==e.sc&&e.sc.add(e.c.g),e.who=i,e.c.g.visible=!0,e.c.mode="poz"}function g_(){let i=Ne,t=i.sp.geometry.attributes.position,e=i.foc==="head"?1.56:i.foc==="feet"?.12:.9;for(let n=0;n<t.count;n++){let s=Math.random()*2*Ue,r=.28+Math.random()*.2;t.setXYZ(n,Math.sin(s)*r,e+(Math.random()-.5)*(i.foc==="full"?1.1:.3),Math.cos(s)*r),i.sp.v[n]=[Math.sin(s)*(.3+Math.random()*.5),.3+Math.random()*.7,Math.cos(s)*(.3+Math.random()*.5)]}t.needsUpdate=!0,i.sp.material.uniforms.a.value=1}function v_(i,t){let e=Ne;e.rv*=Math.exp(-i*3),e.rot+=e.rv*i,!e.drag&&Math.abs(e.rv)<.05&&(e.rot+=-e.rot%(2*Ue)*0);let n=e.c;if(n){e.tw=(e.tw||0)*Math.exp(-i*3.2),n.g.position.set(0,0,0),n.g.rotation.y=e.rot+e.tw*e.tw*0+(e.tw>.02?Math.sin((1-e.tw)*Ue)*.35:0);let p=1+.03*Math.sin(Math.min(1,(1-e.tw)*1.2)*Ue)*(e.tw>.02?1:0);n.g.scale.set(p,2-p,p),n.gul=e.foc==="face"?.15:.55,n.pose(i,0,{mode:e.foc==="full"?"poz":"idle"})}let s=e.sp.geometry.attributes.position,r=e.sp.material.uniforms.a;if(r.value>.01){r.value*=Math.exp(-i*2.6);for(let p=0;p<s.count;p++){let A=e.sp.v[p];s.setXYZ(p,s.getX(p)+A[0]*i,s.getY(p)+A[1]*i,s.getZ(p)+A[2]*i),A[1]-=i*.8}s.needsUpdate=!0}let o=e.c&&e.c.M?.11:0,a={full:[.88+o*.5,1.98+o],head:[1.53+o,.52],face:[1.565+o,.36],body:[1.18+o*.8,.98],feet:[.18,.62],legs:[.62,1.25]}[e.foc]||[.88+o*.5,1.98+o],c=1-Math.exp(-i*6);e.f.y+=(a[0]-e.f.y)*c,e.f.s+=(a[1]-e.f.s)*c;let l=innerWidth,f=innerHeight,u=ir.getBoundingClientRect(),h=l/u.width,d=f/u.height,m=t&&t.width>10&&t.height>10?{x:(t.left-u.left)*h,y:(t.top-u.top)*d,w:t.width*h,h:t.height*d}:{x:0,y:0,w:l,h:f};pe.fov=26,pe.aspect=l/f;let g=Math.max(e.f.s*e.z*f/m.h,e.f.s*e.z*.52*l/m.w/pe.aspect)/2/Math.tan(pe.fov*Ue/360);pe.position.set(0,e.f.y+.1+(1-e.z)*.1,g),pe.lookAt(0,e.f.y,0),pe.setViewOffset(l,f,l/2-(m.x+m.w/2),f/2-(m.y+m.h/2),l,f),pe.updateProjectionMatrix(),ri.scene=e.sc}var ji,Fo=new Map,Qa=[],x_=0,ja=new Map;function y_(){let i=document.createElement("canvas"),t=new za({canvas:i,antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.setPixelRatio(1),t.toneMapping=Sr,t.toneMappingExposure=1.5;let e=new Wi;e.environment=new kr(t).fromScene(new Oa,.04).texture,e.environmentIntensity=.6;let n=new ss("#fff3e2",2.5);n.position.set(1.6,3,4);let s=new ss("#ffb0d8",1);s.position.set(-3,2,-3),e.add(n,s,new Mr("#eceaff","#b89aa6",1)),ji={c:i,r:t,sc:e,ch:{},cam:new _s(-1,1,1,-1,.01,20)},new MutationObserver(r=>{for(let o of r)for(let a of o.addedNodes)a.nodeType===1&&(a.matches&&a.matches("[data-d3]")?Uu(a):a.querySelectorAll&&a.querySelectorAll("[data-d3]").forEach(Uu))}).observe(document.body,{childList:!0,subtree:!0}),document.querySelectorAll("[data-d3]").forEach(Uu)}un.tag=i=>{let t=++x_;if(ja.set(t,JSON.stringify(i)),ja.size>900){let e=ja.keys().next().value;ja.delete(e)}return`<g data-d3="${t}"></g>`};function Uu(i){let t=i.closest("svg");if(!t||t.id==="avatar"||t.id==="npc")return;let e=ja.get(+i.dataset.d3);if(!e)return;let n=t.getAttribute("viewBox")||"40 20 220 330",s=n+e,r=Fo.get(s);if(r){v0(i,n,r);return}Qa.push({g:i,vb:n,s:e,key:s})}function v0(i,t,e){let[n,s,r,o]=t.split(/[ ,]+/);i.innerHTML=`<image x="${n}" y="${s}" width="${r}" height="${o}" href="${e}" preserveAspectRatio="none"/>`}function __(){let i=performance.now(),t=Wr==="studio"||!a_?14:9;for(;Qa.length&&performance.now()-i<t;){let e=Qa.shift();if(!e.g.isConnected)continue;let n=Fo.get(e.key);if(!n){let s=JSON.parse(e.s);if(!zm(s,1)){e.w||(e.w=1,(_i.ok?Nm(s,1):new Promise(x=>setTimeout(x,250))).then(()=>{e.w=0,Qa.push(e)}).catch(()=>{}));continue}let r=s.g==="e"?"e":"k",[o,a,c,l]=e.vb.split(/[ ,]+/).map(Number),f=ji.ch[r];f?f.sg!==e.s&&(f.set(s),f.sg=e.s):(f=ji.ch[r]=new Ki(s,1),ji.sc.add(f.g),f.sg=e.s);for(let x in ji.ch)ji.ch[x].g.visible=x===r;f.t=0,f.blink=9,f.spd=0,f.mode="sabit",f.pose(.001,0),f.g.rotation.y=l>200?.22:.3;let u=s.g==="e"?[[0,0],[146,157],[258,289],[300,330],[362,428],[386,458],[396,467],[500,538]]:[[0,0],[146,148],[258,262],[300,312],[362,398],[386,428],[396,441],[500,508]],h=x=>{let w=0;for(;w<u.length-2&&x>u[w+1][0];)w++;let[_,T]=u[w],[R,k]=u[w+1];return T+(k-T)*(x-_)/(R-_)},d=1/300,m=Math.min(2,200/Math.max(c,l)),v=Math.round(c*m),g=Math.round(l*m);ji.r.setSize(v,g,!1);let p=h(557-a),A=h(557-a-l),E=Math.max((p-A)/l,l<200&&c<150&&557-a-l/2<440&&a<470?1.25:.1),y=(o+c/2-150)*d*(l<200,1),b=(A+p)/2*d,M=ji.cam;M.left=-c/2*d*E,M.right=c/2*d*E,M.top=l/2*d*E,M.bottom=-l/2*d*E,M.position.set(y,b+.25,5),M.lookAt(y,b,0),M.updateProjectionMatrix(),ji.r.render(ji.sc,M),n=ji.c.toDataURL("image/png"),Fo.set(e.key,n),Fo.size>500&&Fo.delete(Fo.keys().next().value)}v0(e.g,e.vb,n)}}var Ei={},Vr=null,cs=null;function M_(){let i=Ve("#v-sehir");i.innerHTML=`<div id="g3touch"></div><div id="g3lab"></div><div class="loc glass" id="g3loc"></div><button id="g3map" class="glass" title="Yerler"><canvas width="220" height="220"></canvas></button><div id="g3joy"><i></i></div><div id="g3gorev" class="glass"></div><div id="g3btn"><button id="g3zip" class="glass" title="Zıpla">${I("up")}</button><button id="g3car" class="glass">${I("car")}</button></div><button id="g3act" class="btn"></button><div class="travel glass" id="g3trv"></div><div id="g3hint" class="glass"></div>`;let t=document.createElement("div");t.id="g3fade",document.body.append(t);let e=document.createElement("div");e.id="g3show",e.innerHTML="<b></b><i></i><span>Geç</span>",document.body.append(e),e.onclick=v=>{if(ln){if(zi&&!v.target.closest("span")){zi.dokun();return}ln.end=1}};let n=Ve("#g3touch"),s=Ve("#g3joy"),r=s.firstElementChild,o=null,a=null,c,l,f,u,h=new Map,d=0;n.addEventListener("pointerdown",v=>{n.setPointerCapture(v.pointerId),h.set(v.pointerId,[v.clientX,v.clientY]);let g=n.getBoundingClientRect();v.pointerType!=="mouse"&&v.clientX-g.left<g.width*.48&&o===null?(o=v.pointerId,c=v.clientX,l=v.clientY,s.classList.add("on"),s.style.left=c-g.left+"px",s.style.top=l-g.top+"px",s.style.bottom="auto",r.style.transform=""):a===null?(a=v.pointerId,f=v.clientX,u=v.clientY,kh=0):d=0,zu()}),n.addEventListener("pointermove",v=>{if(h.has(v.pointerId)){if(h.set(v.pointerId,[v.clientX,v.clientY]),v.pointerId===o){let g=(v.clientX-c)/52,p=(v.clientY-l)/52,A=Math.hypot(g,p);A>1&&(g/=A,p/=A),hs.x=g,hs.y=p,hs.on=!0,r.style.transform=`translate(${g*38}px,${p*38}px)`}else if(v.pointerId===a){let g=[...h.entries()].filter(([E])=>E!==o);if(g.length>1){let E=Math.hypot(g[0][1][0]-g[1][1][0],g[0][1][1]-g[1][1][1]);d&&(Hr=he(Hr*d/E,2.4,13)),d=E;return}let p=v.clientX-f,A=v.clientY-u;f=v.clientX,u=v.clientY,jn-=p*.0062,Bo=he(Bo+A*.0045,-.12,1.15),kh=-p*.0062*60,tl=2.2}}});let m=v=>{h.delete(v.pointerId),d=0,v.pointerId===o&&(o=null,hs.x=hs.y=0,hs.on=!1,s.classList.remove("on"),s.style.cssText="",r.style.transform=""),v.pointerId===a&&(a=null)};n.addEventListener("pointerup",m),n.addEventListener("pointercancel",m),n.addEventListener("wheel",v=>{Hr=he(Hr*(1+Math.sign(v.deltaY)*.09),2.4,13),v.preventDefault()},{passive:!1}),Ve("#g3act").onclick=()=>{SND.tap(),a0()},Ve("#g3zip").onclick=()=>h0(),Ve("#g3car").onclick=()=>{SND.tap(),Wu()},Ve("#g3map").onclick=()=>{SND.tap(),w_()},addEventListener("keydown",v=>{if((v.target.tagName||"")==="INPUT"||v.target.tagName==="TEXTAREA"||!Go())return;let g=v.code;si[g]=!0,/^Arrow|Space/.test(g)&&v.preventDefault(),g==="KeyE"&&!v.repeat&&a0(),g==="Space"&&!v.repeat&&h0(),g==="KeyF"&&!v.repeat&&Wu(),zu()}),addEventListener("keyup",v=>{si[v.code]=!1}),addEventListener("blur",()=>{for(let v in si)si[v]=!1});for(let v of["#create .left","#event .left"]){let g=Ve(v),p=null,A;g.addEventListener("pointerdown",y=>{y.target.closest("button,input,.reqs")||(p=y.pointerId,A=y.clientX,g.setPointerCapture(p),Ne.drag=1)}),g.addEventListener("pointermove",y=>{if(y.pointerId!==p)return;let b=(y.clientX-A)*.012;A=y.clientX,Ne.rot+=b,Ne.rv=b*40});let E=y=>{y.pointerId===p&&(p=null,Ne.drag=0)};g.addEventListener("pointerup",E),g.addEventListener("pointercancel",E),g.addEventListener("wheel",y=>{Ne.z=he(Ne.z*(1+Math.sign(y.deltaY)*.07),.45,1.25),y.preventDefault()},{passive:!1})}setTimeout(()=>zu(),9e3),x0(),Ve("#g3hint").innerHTML=el?"Sol tarafta sürükle ve yürü, sonuna kadar itersen koşar. Sağ taraf kamerayı çevirir":"<b>W A S D</b> yürü · <b>Shift</b> koş · <b>Boşluk</b> zıpla · <b>fare</b> kamerayı çevir · <b>E</b> gir · <b>F</b> araba"}var kh=0,tl=0,o0=0;function zu(){o0||(o0=1,setTimeout(()=>{let i=Ve("#g3hint");i&&i.classList.add("off")},2600))}var b_=()=>CITIES.findIndex(i=>i.id===S.city);function Dh(i){let t=b_(),e=cityEvents(t),n=e.map((r,o)=>({e:r,j:o})).filter(r=>r.e.t===i),s=n.find(r=>S.done[r.e.id]===void 0);return i==="defile"&&S.city==="ist"&&finOk()&&!S.fin?{fin:1,n:"Moda Haftası Büyük Finali"}:s?{i:t,j:s.j,n:s.e.n}:n.length?{done:1}:null}function x0(){if(!Ve("#g3lab"))return;let i=Ve("#g3lab");i.innerHTML="",Ei.L=Object.entries(ce.V).map(([t,e])=>{let n=document.createElement("div");return n.className="g3l",i.append(n),{k:t,v:e,d:n,t:""}})}function y0(i,t){if(["konser","defile","cekim"].includes(i)){let e=Dh(i);return[t.ic,e&&!e.done?e.n:t.n,e&&!e.done?"job":""]}if(t.plot!==void 0){let e=shopsOf(S.city),n=e[t.plot],s=plotsOf(S.city);return t.plot>=s.length?null:n?(accrue(n),["store",SHOPT[n.type].n+(n.pend>=1?` · ${fmt(n.pend)} altın`:""),n.pend>=incomeH(n)*2||n.stock<1?"job":""]):s[t.plot]>lvlOf(S.fame)?null:["plus","Boş arsa",""]}return[t.ic,t.n,""]}function Go(){return Wr==="world"&&!(Un&&Un.foto())&&!ln&&view==="sehir"&&Ve("#main").classList.contains("on")&&!Ve("#modal").classList.contains("on")&&!Ve("#sheet").classList.contains("on")&&!TUT}function a0(){if(!cs||!Go())return;let i=cs;if(i.oz){i.oz.f();return}if(i.npc){i.npc.wait=2.6,i.npc.say=1,i.npc.c.mode="el",S_(i.npc);return}if(S.travel&&i.k!=="seyahat"&&i.k!=="ev"&&i.k!=="vitrin"){toast("Yoldasın, inince bakabilirsin");return}if(["konser","defile","cekim"].includes(i.k)){let t=Dh(i.k);if(!t){SND.no(),toast("Bugün burada iş yok, diğer mekânlara bak");return}if(t.done){toast(`Buradaki işi bitirdin. Yeni işler ${fmtT(slotLeft())} sonra`);return}il(()=>{t.fin?startEvent(0,0,finEv()):startEvent(t.i,t.j)});return}if(i.v.plot!==void 0){_0(i.v.plot);return}if(i.k==="vitrin"){setView("shop");return}if(i.k==="ev"){il(()=>openCreate(!0));return}i.k==="seyahat"&&setView("map")}var l0=["Kombinin çok iyi!","Bugün meydan çok kalabalık.","Bu ayakkabıları nereden aldın?","Vapura yetişmem lazım!","Akşam konser var, geliyor musun?","Seni dergide görmüştüm!","Martılar yine simidimi kaptı.","Boğaz bugün ne güzel.","Dükkânını duydum, uğrayacağım.","Stilist sen misin? Bana da bak bir ara!"];function S_(i){i.txt=l0[Math.floor(Math.random()*l0.length)],i.st=3.2,SND.ok()}function _0(i){let t=shopsOf(S.city),e=t[i],n=plotsOf(S.city);if(!e){if(n[i]>lvlOf(S.fame)){toast(`Bu arsa Seviye ${n[i]}'de açılır`);return}buildMenu(i);return}accrue(e);let s=SHOPT[e.type];sheet(`<div class="in"><button class="xbtn" data-close>${I("x")}</button><h2 class="title">${s.n}</h2><p class="sm">Seviye ${e.lvl} · saatte ${fmt(incomeH(e))} altın · stok ${Math.floor(e.stock)}/${stockMax(e)}</p><div class="g3shop"><button class="btn" data-a="serve" data-v="${i}">${I("users")} Müşteriye bak</button><button class="btn gold" data-a="collect" data-v="${i}" data-g3s="${i}" ${e.pend<1?"disabled":""}>${I("coin")} ${fmt(e.pend)} topla</button><button class="btn ghost" data-a="restock" data-v="${i}" data-g3s="${i}">${I("box")} Stok al</button>${e.lvl<MAXL?`<button class="btn ghost" data-a="upgrade" data-v="${i}" data-g3s="${i}">${I("up")} Geliştir · ${fmt(upCost(e))}</button>`:""}</div></div>`)}document.addEventListener("click",i=>{let t=i.target.closest("[data-g3s]");t&&setTimeout(()=>{Vo(),_0(+t.dataset.g3s)},30);let e=i.target.closest("[data-g3go]");if(e){closeSheet();let n=ce.V[e.dataset.g3go];il(()=>{He=null,Be.g.visible=!0,Be.mode="idle",le.set(n.x,.16,n.z+(n.z>30||e.dataset.g3go==="defile"?-2.2:n.plot!==void 0?1.6:2)),e.dataset.g3go==="seyahat"&&le.set(40,.16,0);let s=n.x-le.x,r=n.z-le.z;oi=Math.atan2(s,r),jn=oi+Ue})}},!0);function w_(){let i='<div class="in"><button class="xbtn" data-close>'+I("x")+'</button><h2 class="title">'+CI(S.city).n+'</h2><p class="sm">Yürüyerek ya da arabayla git, acelen varsa buradan ışınlan.</p>';for(let[t,e]of Object.entries(ce.V)){let n=y0(t,e);if(!n)continue;let s=Math.round(Math.hypot(e.x-le.x,e.z-le.z));i+=`<div class="evc"><div class="ico">${I(n[0])}</div><div><b>${esc(n[1])}</b><span class="sm">${n[1]!==e.n&&e.plot===void 0?e.n+" · ":""}${s} m</span></div><button class="btn go ${n[2]?"":"ghost"}" data-g3go="${t}" style="padding:9px 14px">Git</button></div>`}sheet(i+"</div>")}function il(i){let t=Ve("#g3fade");if(!t){i();return}t.classList.add("on"),setTimeout(()=>{try{i()}finally{setTimeout(()=>t.classList.remove("on"),90)}},230)}function T_(){let i=Ve("#g3map canvas");if(!i)return;let t=i.getContext("2d"),e=1.15;if(!Vr){Vr=document.createElement("canvas"),Vr.width=Vr.height=700;let s=Vr.getContext("2d");s.fillStyle="#6f7484",s.fillRect(0,0,700,700);let r=a=>(a+170)*2,o=a=>(a+175)*2;ce.coast&&(s.fillStyle="#3f9ecb",s.fillRect(r(42),0,700,700));for(let[a,c,l,f,u]of ce.map)s.fillStyle=u===1?"#f1d9c4":u===2?"#9fb0c6":u?"#e4d6c4":"#d9cdb9",s.fillRect(r(a),o(c),(l-a)*2,(f-c)*2)}let n=He?ie.p:le;t.save(),t.clearRect(0,0,220,220),t.beginPath(),t.arc(110,110,108,0,7),t.clip(),t.fillStyle=ce.coast?"#3f9ecb":"#7d9a63",t.fillRect(0,0,220,220),t.translate(110,110),t.scale(e,e),t.drawImage(Vr,-(n.x+170)*2,-(n.z+175)*2);for(let{k:s,v:r,t:o}of Ei.L||[]){if(!o)continue;let a=(r.x-n.x)*2,c=(r.z-n.z)*2,l=Math.hypot(a,c),f=o[2]==="job";if(l>86){if(!f)continue;a*=86/l,c*=86/l}t.fillStyle=f?"#ff3d8f":"#fff",t.strokeStyle=f?"#fff":"#5a4a8a",t.lineWidth=2.4,t.beginPath(),t.arc(a,c,f?7:4.6,0,7),t.fill(),t.stroke()}for(let s of Un.mus())if(!s.st){let r=(s.x-n.x)*2,o=(s.z-n.z)*2;Math.hypot(r,o)<92&&(t.fillStyle="#ffd166",t.strokeStyle="#5a4a8a",t.lineWidth=2,t.beginPath(),t.arc(r,o,5,0,7),t.fill(),t.stroke())}{let s=Un.hedefNokta();if(s){let r=(s.x-n.x)*2,o=(s.z-n.z)*2,a=Math.hypot(r,o);a>84&&(r*=84/a,o*=84/a),t.fillStyle="#ff3d8f",t.strokeStyle="#fff",t.lineWidth=3,t.beginPath(),t.arc(r,o,8,0,7),t.fill(),t.stroke()}}He||(t.fillStyle="#ff6fae",t.fillRect((ie.p.x-n.x)*2-4,(ie.p.z-n.z)*2-4,8,8)),t.rotate(Ue-(He?ie.a:oi)),t.fillStyle="#fff",t.strokeStyle="#7a3fe0",t.lineWidth=3,t.beginPath(),t.moveTo(0,-12),t.lineTo(8.5,9),t.lineTo(0,4.5),t.lineTo(-8.5,9),t.closePath(),t.fill(),t.stroke(),t.restore()}function Lh(i,t,e){for(let n of ce.col)if(!(n[4]<.4)&&i+e>n[0]&&i-e<n[2]&&t+e>n[1]&&t-e<n[3])return n;return null}function c0(i,t){for(let e=0;e<3;e++){let n=Lh(i.x,i.z,t);if(!n)return;let s=he(i.x,n[0],n[2]),r=he(i.z,n[1],n[3]),o=i.x-s,a=i.z-r,c=Math.hypot(o,a);if(c>1e-5)if(c<t)i.x=s+o/c*t,i.z=r+a/c*t;else return;else{let l=[i.x-n[0]+t,n[2]-i.x+t,i.z-n[1]+t,n[3]-i.z+t],f=l.indexOf(Math.min(...l));f===0?i.x-=l[0]:f===1?i.x+=l[1]:f===2?i.z-=l[2]:i.z+=l[3]}}}function Wu(){if(!Go())return;if(He){let t=He.a+Ue/2;for(let e of[1,-1]){let n=He.p.x+Math.sin(t)*1.7*e,s=He.p.z+Math.cos(t)*1.7*e;if(!Lh(n,s,.35)){le.set(n,ce.ground(n,s),s);break}}ie.v=0,He=null,Be.mode="idle",SND.tap();return}if(Math.hypot(ie.p.x-le.x,ie.p.z-le.z)<4.2){He=ie,Be.mode="otur",SND.ok();return}let i=null;for(let t=3;t<9&&!i;t++)for(let e=0;e<12;e++){let n=le.x+Math.sin(e/12*2*Ue)*t,s=le.z+Math.cos(e/12*2*Ue)*t;if(!Lh(n,s,1.9)&&n<40){i=[n,s];break}}i?(ie.p.set(i[0],0,i[1]),ie.a=oi,ie.v=0,toast("Araban geldi, tekrar bas ve bin"),SND.ok()):toast("Burada arabaya yer yok, biraz açıl")}function E_(i){let t=hs.x,e=hs.y;Go()?((si.KeyW||si.ArrowUp)&&(e-=1),(si.KeyS||si.ArrowDown)&&(e+=1),(si.KeyA||si.ArrowLeft)&&(t-=1),(si.KeyD||si.ArrowRight)&&(t+=1)):t=e=0;let n=Math.hypot(t,e),s=si.ShiftLeft||si.ShiftRight;if(tl-=i,He){let a=He,c=-e,l=17;a.v+=(c*13-Math.sign(a.v)*(1.6+Math.abs(a.v)*.35))*i,!c&&Math.abs(a.v)<.25&&(a.v=0),c<0&&a.v>0&&(a.v-=16*i),a.v=he(a.v,-6,l),a.st+=(he(-t,-1,1)-a.st)*(1-Math.exp(-i*7)),a.a+=a.st*he(a.v/5,-1,1)*(2.1-Math.abs(a.v)*.055)*i;let f=a.p.x,u=a.p.z;a.p.x+=Math.sin(a.a)*a.v*i,a.p.z+=Math.cos(a.a)*a.v*i;let h=a.p.x,d=a.p.z;for(let g of[1.1,-1.1]){Rn.set(a.p.x+Math.sin(a.a)*g,0,a.p.z+Math.cos(a.a)*g);let p=Rn.x,A=Rn.z;c0(Rn,1),a.p.x+=Rn.x-p,a.p.z+=Rn.z-A}for(let g of sr){let p=Math.hypot(g.x-a.p.x,g.z-a.p.z);p<2.7&&p>.01&&(a.p.x+=(a.p.x-g.x)/p*(2.7-p),a.p.z+=(a.p.z-g.z)/p*(2.7-p),a.v*=.8)}let m=Math.hypot(a.p.x-h,a.p.z-d);if(m>.004){let g=Math.abs(a.v);a.v*=Math.exp(-i*9),g>7&&m>.05&&(Eh=.25,SND.no())}let v=ce.ground(a.p.x,a.p.z);a.p.y+=(v-a.p.y)*(1-Math.exp(-i*14)),oi=a.a,tl<0&&(jn+=Gr(a.a+Ue-jn)*(1-Math.exp(-i*(Math.abs(a.v)>1?2.6:0))));return}let r=n>.08&&!Un.foto()?hs.on?n>.86?5.4:n*3.4:Math.min(1,n)*(s?6.4:3.1):0;if(r){let a=Math.atan2(t,e)+jn;Rn.set(Math.sin(a)*r,0,Math.cos(a)*r)}else Rn.set(0,0,0);Br.lerp(Rn,1-Math.exp(-i*9));let o=Math.hypot(Br.x,Br.z);o>.06&&(oi+=Gr(Math.atan2(Br.x,Br.z)-oi)*(1-Math.exp(-i*11)),le.x+=Br.x*i,le.z+=Br.z*i,tl<0&&(hs.on||n>.1)&&(jn+=Gr(oi+Ue-jn)*(1-Math.exp(-i*.75))*Math.abs(Math.sin(Gr(oi+Ue-jn))))),c0(le,.32);for(let a of sr.concat(ie.m===null?[]:[{x:ie.p.x,z:ie.p.z,own:1}])){let c=Math.hypot(a.x-le.x,a.z-le.z);c<1.75&&c>.01&&(le.x+=(le.x-a.x)/c*(1.75-c),le.z+=(le.z-a.z)/c*(1.75-c))}for(let a of Qi){let c=Math.hypot(a.x-le.x,a.z-le.z);c<.6&&c>.01&&(le.x+=(le.x-a.x)/c*(.6-c),le.z+=(le.z-a.z)/c*(.6-c))}{let a=ce.ground(le.x,le.z);Cs.on?(Cs.t+=i,Cs.v-=17*i,le.y+=Cs.v*i,le.y<=a&&Cs.v<0&&(le.y=a,Cs.on=0,Be.mode="idle")):le.y+=(a-le.y)*(1-Math.exp(-i*16))}Be.v=o}function h0(){!Go()||He||Cs.on||Un.foto()||(Cs={on:1,v:5.2,t:0},Be.mode="zipla",SND.tap())}var Gr=i=>(i=(i+Ue)%(2*Ue),i<0&&(i+=2*Ue),i-Ue);function M0(i){let t=Ee.time.value,e=He?ie.p:le;for(let n of Qi){if(n.crowd){n.c.pose(i,0);continue}let s=Math.hypot(n.x-e.x,n.z-e.z);if(n.st>0&&(n.st-=i),n.wait>0){n.wait-=i,n.a+=Gr(Math.atan2(e.x-n.x,e.z-n.z)-n.a)*(1-Math.exp(-i*7)),n.wait<=0&&(n.c.mode="idle"),n.c.g.rotation.y=n.a,n.c.pose(i,0);continue}let r=n.P.length,o=(Math.floor(n.t)%r+r)%r,a=n.P[o],c=n.P[(o+1)%r],l=Math.hypot(c[0]-a[0],c[1]-a[1]),u=Math.hypot(n.x-e.x,n.z-e.z)<1.1&&!He?0:n.sp;n.t=(n.t+n.d*u*i/l+r)%r;let h=n.x,d=n.z;m0(n),n.x+=n.off,n.z+=n.off,u&&(n.a+=Gr(Math.atan2((c[0]-a[0])*n.d,(c[1]-a[1])*n.d)-n.a)*(1-Math.exp(-i*6))),n.c.g.position.set(n.x,ce.ground(n.x,n.z),n.z),n.c.g.rotation.y=n.a,n.c.g.visible=s<95,n.c.golge(s<28),s<75&&(n.dt=(n.dt||0)+i,n.fk=(n.fk||0)+1,(s<24||n.fk%(s<45?2:4)===0)&&(n.c.pose(n.dt,u),n.dt=0))}for(let n of sr){let s=n.l,r=0,o=(n.s%s.L+s.L)%s.L,a=0,c=s.D.length-1;for(;c-a>1;){let A=a+c>>1;s.D[A]>o?c=A:a=A}r=a;let l=s.pts[r%s.pts.length],f=s.pts[(r+1)%s.pts.length],u=(o-s.D[r])/(s.D[r+1]-s.D[r]||1);n.x=pt(l[0],f[0],u),n.z=pt(l[1],f[1],u);let h=Math.atan2(f[0]-l[0],f[1]-l[1]);n.a+=Gr(h-n.a)*(1-Math.exp(-i*8));let d=Math.sin(n.a),m=Math.cos(n.a),v=9,g=(A,E,y=1.5)=>{let b=A-n.x,M=E-n.z,x=b*d+M*m,w=Math.abs(b*m-M*d);x>.5&&x<11&&w<y&&(v=Math.min(v,x-(y>1.4?4.6:3.2)))};g(e.x,e.z,He?1.9:1.35),He||g(ie.p.x,ie.p.z,1.7);for(let A of sr)A!==n&&g(A.x,A.z,1.6);for(let A=-3;A<=3;A+=3)g(-42,nr.z+A,1.5);let p=he(v*1.4,0,7.4);n.v+=(p-n.v)*(1-Math.exp(-i*(p<n.v?5:1.4))),n.s+=n.v*i,n.m.position.set(n.x,0,n.z),n.m.rotation.y=n.a}{let n=nr;if(n.w>0)n.w-=i;else{let s=Math.abs(e.x+42)<1.7&&(e.z-n.z)*n.d>0&&Math.abs(e.z-n.z)<9;n.v=(n.v||0)+((s?0:6)-(n.v||0))*(1-Math.exp(-i*(s?6:1)));let r=n.z;n.z+=n.d*n.v*i;for(let o of[-95,-10,70,150])(r-o)*(n.z-o)<0&&(n.w=3.5,n.v=0);(n.z>154||n.z<-156)&&(n.d*=-1)}n.m.position.z=n.z}if(ie.m.position.copy(ie.p),ie.m.rotation.set(-ie.v*.0015,ie.a,-ie.st*ie.v*.004),ce.water){let n=ce.water.material.uniforms.boat.value;Oo.forEach((s,r)=>{s.d&&(s.z+=s.d*s.sp*i,s.z>330&&(s.d=-1,s.x+=0),s.z<-330&&(s.d=1));let o=.12*Math.sin(t*.9+r*2);s.m.position.set(s.x,(s.L?.15:-.02)+o,s.z),s.m.rotation.set(s.L?0:.05*Math.sin(t*1.3+r),s.d?s.d>0?-Ue/2:Ue/2:r*1.3,.02*Math.sin(t*.8+r)*(s.L?.6:2.4)),s.k>=0&&s.k<3&&n[s.k].set(s.x,s.z,0,s.d||(s.k===2?0:1)),s.k===2&&!s.d&&n[2].set(-999,-999,1,0)})}for(let n of Rh){let s=n.p+t*n.s;n.g.position.set(n.c[0]+Math.cos(s)*n.r,n.c[1]+Math.sin(t*.7+n.f)*1.1,n.c[2]+Math.sin(s)*n.r*1.4),n.g.rotation.set(0,-s+(n.s>0?0:Ue),0),n.g.rotation.z=.35*Math.sign(n.s);let r=Math.sin(t*7+n.f)*(Math.sin(t*.6+n.f)>.1?.6:.12);n.q.rotation.z=r+.12,n.l.rotation.z=-r-.12}ce.bal&&ce.bal.forEach((n,s)=>{n.position.y+=Math.sin(t*.3+s)*.004,n.position.x+=.12*i,n.position.x>150&&(n.position.x=-150)})}function A_(){let i=ln&&ln.p?ln.p:He?ie.p:le,t=2*Vn.e/Vn.sz;Vn.sun.target.position.set(Math.round(i.x/t/8)*t*8,0,Math.round(i.z/t/8)*t*8),Vn.sun.position.copy(Vn.dir).multiplyScalar(130).add(Vn.sun.target.position),Vn.sun.target.updateMatrixWorld();let e=Ee.night.value;if(e>.02){let n=ce.lamps.map(s=>[s,(s[0]-i.x)**2+(s[2]-i.z)**2]).sort((s,r)=>s[1]-r[1]);Vu.forEach((s,r)=>{if(ln&&ln.t==="konser"&&r<2){let a=ce.stage;s.color.set(r?"#ff9ce0":"#fff0dc"),s.position.set(a.x+4.6,3.6-r*1.2,a.z+(r?-2.2:1.4)),s.intensity=r?12:18;return}s.color.set("#ffb765");let o=n[r]&&n[r][0];o&&(s.position.set(o[0],o[1],o[2]),s.intensity=e*30)})}else Vu.forEach(n=>n.intensity=0);(ce.signs||[]).forEach(n=>n.emissiveIntensity=.18+.85*e)}function C_(i){let t=He?ie.p:le,e=He?1.25:1.5,n=He?Math.max(Hr,6.4)+Math.abs(ie.v)*.12:Hr;R_()||(jn+=kh*i,kh*=Math.exp(-i*5));let s=t.x,r=t.y+e,o=t.z,a=Math.cos(Bo),c=n;for(let f=.6;f<n;f+=.25){let u=s+Math.sin(jn)*a*f,h=o+Math.cos(jn)*a*f,d=r+Math.sin(Bo)*f,m=!1;for(let v of ce.col)if(v[4]>2.9&&(v[2]-v[0]>1||v[3]-v[1]>1)&&d<v[4]+.3&&u>v[0]-.22&&u<v[2]+.22&&h>v[1]-.22&&h<v[3]+.22){m=!0;break}if(m){c=Math.max(.7,f-.35);break}}tr+=(c-tr)*(1-Math.exp(-i*(c<tr?22:3.5))),Eh*=Math.exp(-i*7);let l=innerWidth<innerHeight?66:56;pe.view&&pe.clearViewOffset(),pe.fov+=((He?l+Math.abs(ie.v)*.55:l)-pe.fov)*(1-Math.exp(-i*4)),pe.aspect=innerWidth/innerHeight,pe.position.set(s+Math.sin(jn)*a*tr+(Math.random()-.5)*Eh,Math.max(.35,r+Math.sin(Bo)*tr),o+Math.cos(jn)*a*tr+(Math.random()-.5)*Eh),pe.lookAt(s,r+(He?.15:-.05),o),pe.updateProjectionMatrix(),Be.g.visible=tr>1||!!He}var R_=()=>!1;function P_(){let i=innerWidth,t=innerHeight,e=He?ie.p:le,n=Go(),s=Ve("#v-sehir"),r=s.getBoundingClientRect(),o=r.width?s.clientWidth/r.width:1,a=ir.getBoundingClientRect(),c=null,l=He?6.5:3.6;for(let v of Ei.L||[]){let{k:g,v:p,d:A}=v;if(!(Ei.f%30)||!v.i){v.i=1;let M=y0(g,p);v.t=M;let x=M?M.join("|"):"";x!==v.s&&(v.s=x,A.innerHTML=M?`${I(M[0])}<span>${esc(M[1])}</span>`:"",A.classList.toggle("job",!!(M&&M[2])),v.hw=0)}let E=Math.hypot(p.x-e.x,p.z-e.z);v.t&&E<l&&(l=E,c={k:g,v:p}),Rn.set(p.x,(g==="konser"?6:p.plot!==void 0?4.2:4.6)+Math.min(4,E*.03),p.z).project(pe);let y=v.t&&v.t[2],b=n&&v.t&&Rn.z<1&&Math.abs(Rn.x)<1&&Rn.y>-1&&Rn.y<.98&&E<(y?170:p.plot!==void 0?34:62)&&E>2;if(A.style.display=b?"":"none",b){let M=(Rn.x*.5+.5)*a.width+a.left-r.left,x=(-Rn.y*.5+.5)*a.height+a.top-r.top;A.style.transform=`translate(${(M*o).toFixed(1)}px,${(x*o).toFixed(1)}px) translate(-50%,-100%) scale(${he(1.12-E*.005,.72,1).toFixed(3)})`,A.style.opacity=he((y?180:66)-E,0,20)/20}}let f=null,u=2.1;for(let v of Qi){if(v.crowd)continue;let g=Math.hypot(v.x-e.x,v.z-e.z);g<u&&!He&&(u=g,f=v),v.st>0?(v.el||(v.el=document.createElement("div"),v.el.className="g3say",Ve("#g3lab").append(v.el)),v.el.textContent=v.txt,Rn.set(v.x,2.02,v.z).project(pe),v.el.style.transform=`translate(${(((Rn.x*.5+.5)*a.width+a.left-r.left)*o).toFixed(1)}px,${(((-Rn.y*.5+.5)*a.height+a.top-r.top)*o).toFixed(1)}px) translate(-50%,-100%)`):v.el&&(v.el.remove(),v.el=null)}let h=Un.yakin();cs=h?{oz:h}:c||(f?{npc:f}:null);let d=Ve("#g3act"),m="";if(cs&&n)if(cs.oz)m=cs.oz.tx;else if(cs.npc)m=cs.npc.wait>0?"":"Selam ver";else{let v=cs.k,g=cs.v;if(["konser","defile","cekim"].includes(v)){let p=Dh(v);m=p?p.done?"İş bitti":"Hazırlığa gir":""}else g.plot!==void 0?m=shopsOf(S.city)[g.plot]?"Dükkâna gir":"Arsaya bak":m={vitrin:"Vitrine bak",ev:"Eve gir",seyahat:"Yolculuk"}[v]||"Gir"}if(m!==Ei.a&&(Ei.a=m,d.innerHTML=m?`${m}${el?"":' <span class="kbd" style="position:static">E</span>'}`:"",d.classList.toggle("on",!!m)),Un.ui(pe,n),!(Ei.f%6)&&n&&T_(),!(Ei.f%30)){let v=Math.floor(Ui),g=CI(S.city),p=Ve("#g3loc"),A=S.travel?`${I("plane")} ${CI(S.travel.from).n} → ${CI(S.travel.to).n}`:`${I("pin")} ${g.n} · ${String(v).padStart(2,"0")}:${String(Math.floor(Ui%1*6)*10).padStart(2,"0")}`;p.innerHTML!==A&&(p.innerHTML=A);let E=Ve("#g3trv");S.travel?(E.classList.add("on"),E.innerHTML=`${I("clock")} <span>${fmtT(S.travel.end-Date.now())}</span><button class="btn gold" data-a="rush" style="padding:8px 14px;font-size:14px">${I("bolt")} Hemen var · 1 ${I("gem")}</button>`):E.classList.remove("on"),Vo(),Ve("#g3car").classList.toggle("on",!!He)}Ei.f=(Ei.f||0)+1}function I_(i){let t=EV.e.shop||EV.e.sokak?"dukkan":EV.e.t,e=Ne.c;ln={t,k:0,end:0,done:i,T:t==="dukkan"||EV.e.sokak?2.6:t==="konser"?11:t==="defile"?9.5:8.5},EV.e.sokak&&(ln.t="dukkan"),zi&&(zi.son(),zi=null),ln.t!=="dukkan"&&(zi=i0(document.body,t==="konser"?9:7,t==="konser"?.92:1,1.4)),document.body.classList.add("g3showing");let n=Ve("#g3show");if(n.classList.add("on"),n.querySelector("b").textContent=EV.e.shop||EV.e.sokak?EV.who:EV.e.n,n.querySelector("i").textContent=zi?"Halka daireye değince dokun":"",SND.win(),AudioContext&&D_(t),t==="konser"){let s=ce.stage;ln.h=Ui,ln.p=new W(s.x+4,0,s.z),be.add(e.g),e.g.position.set(s.x+2.4,1.43,s.z),e.g.rotation.set(0,Ue/2,0),e.g.scale.setScalar(1),e.mode="sarki",Qi.forEach((r,o)=>{r.crowd={x:r.x,z:r.z};let a=(o%5-2)*1.35+(o>4?.6:0),c=8.4+Math.floor(o/5)*1.5;r.c.g.visible=!0,r.c.g.position.set(s.x+c,.16,s.z+a),r.c.g.rotation.y=-Ue/2+-a*.04,r.c.mode=o%3?"alkis":"dans",r.c.ses=o,r.c.golge(!0)}),Wr="world"}else if(t==="defile"){if(!Ne.aud){let s=_n(5);Ne.aud=[];for(let r=0;r<(an>=3?8:4);r++){let o=r%2?1:-1,a=new Ki(Yu(s,s()<.5?"e":"k"),1);a.g.position.set(o*1.78,-.02-.31,.4+Math.floor(r/2)*1.05),a.g.rotation.y=-o*Ue/2,a.mode="otur",Ne.sc.add(a.g),Ne.aud.push(a)}}Ne.aud.forEach(s=>s.g.visible=!0)}}function k_(){let i=ln;ln=null,document.body.classList.remove("g3showing"),Ve("#g3show").classList.remove("on"),Ve("#g3fade").classList.remove("fl");let t=Ne.c;if(i.t==="konser"&&(Ui=i.h,Qi.forEach(e=>{e.crowd=null,e.c.mode="idle"}),ce.beams.forEach(e=>e.material.uniforms.k.value=0)),Ne.aud&&Ne.aud.forEach(e=>e.g.visible=!1),Ne.sc.add(t.g),t.g.position.set(0,0,0),t.mode="poz",Ch=-99,zi){let e=zi.son();zi=null;let n=Math.round(e.puan/e.top*(60+12*Math.min(20,lvlOf(S.fame))));n>0&&(addCoins(n),toast(`Sahne performansı ${e.puan}/${e.top} · +${n} altın`))}i.done()}function L_(i){let t=ln;zi&&zi.tick(i);let e=t.k+=i,n=Ne.c,s=e/t.T;pe.view&&pe.clearViewOffset(),pe.aspect=innerWidth/innerHeight;let r=pe.aspect<1;if(t.t==="konser"){let o=ce.stage,a=Ct(0,1,s);nl.position.copy(pe.position),Sh(21.2,Vn),Ui=21.2,M0(i),n.pose(i,0);let c=pt(-.8,.42,a),l=pt(8.5,r?3.2:2.9,Ct(0,.42,s));pe.fov=r?52:44,pe.position.set(o.x+2.4+Math.cos(c)*l,pt(4.6,2.5,a),o.z+Math.sin(c)*l),pe.lookAt(o.x+2.2,pt(3.2,2.25,a),o.z),ce.beams.forEach((f,u)=>{f.material.uniforms.k.value=1.5*Ct(0,.12,s),f.rotation.set(.5*Math.sin(e*1.7+u),0,.5+.45*Math.sin(e*1.3+u*1.4))}),Ei.f%4===0&&g0(),Ei.f++,ri.scene=be}else if(t.t==="defile"){let o=pt(-1.6,4.4,Math.min(1,s*1.12)),a=s<.88;n.g.position.set(0,0,o),n.g.rotation.y=0,n.g.scale.setScalar(1),n.gul=a?.1:.7,n.pose(i,a?.95:0,{mode:a?"podyum":"poz"}),Ne.aud.forEach(l=>{l.pose(i,0),l.b[4].rotation.y=he((l.g.position.z-o)*.35,-.8,.8)*(l.g.position.x>0?-1:1)}),pe.fov=r?52:34;let c=Ct(.45,.75,s);pe.position.set(pt(1.5,-.75,c),pt(.7,1.35,c),o+pt(5.2,3.7,c)),pe.lookAt(0,.92,o),ri.scene=Ne.sc,Math.random()<i*5&&qu(.35)}else if(t.t==="cekim"){n.g.position.set(0,0,0),n.g.scale.setScalar(1);let o=Math.floor(s*7);o!==t.i&&(t.i=o,(o>0||e>.05)&&qu(.95),n.t=o*2.7+.4,n.gul=.4+.3*(o%3)),n.g.rotation.y=[.3,-.45,.1,.55][o%4],n.pose(i,0,{mode:"poz"});let a=[[.5,1.25,4.6,.9],[-1.1,1.5,2.5,1.3],[1,.8,3.9,.85],[0,1.45,2.1,1.38]][o%4];pe.fov=r?46:30,pe.position.set(a[0]+e%1.2*.05,a[1]+.1,a[2]),pe.lookAt(0,a[3]+(a[3]>1.2?.16:.03),0),ri.scene=Ne.sc}else n.g.position.set(0,0,0),n.g.scale.setScalar(1),n.g.rotation.y=2*Ue*Ct(0,.75,s),n.pose(i,0,{mode:s>.7?"el":"poz"}),pe.fov=r?44:28,pe.position.set(0,1.15,pt(5,4.2,s)),pe.lookAt(0,.95,0),ri.scene=Ne.sc;if(pe.updateProjectionMatrix(),e>t.T||t.end)return k_(),!0}function qu(i){let t=Ve("#g3fade");t.style.setProperty("--fl",i),t.classList.remove("fl"),t.offsetWidth,t.classList.add("fl")}function D_(i){try{audio();let t=AC;if(!t)return;let e=t.currentTime+.05,n=i==="konser"?.46:.5,s=i==="konser"?12:i==="dukkan"?4:8,r=t.createGain();r.gain.value=.16,r.connect(t.destination);let o=[0,3,5,7,5,3,0,-2];for(let a=0;a<s;a++){let c=e+a*n,l=t.createOscillator(),f=t.createGain();l.frequency.setValueAtTime(130,c),l.frequency.exponentialRampToValueAtTime(42,c+.13),f.gain.setValueAtTime(1,c),f.gain.exponentialRampToValueAtTime(.001,c+.2),l.connect(f).connect(r),l.start(c),l.stop(c+.22);for(let[u,h]of[[0,0],[.5,7]]){let d=t.createOscillator(),m=t.createGain();d.type="sawtooth",d.frequency.value=220*Math.pow(2,(o[a%8]+h)/12),m.gain.setValueAtTime(1e-4,c+u*n),m.gain.linearRampToValueAtTime(.16,c+u*n+.01),m.gain.exponentialRampToValueAtTime(.001,c+u*n+n*.45),d.connect(m).connect(r),d.start(c+u*n),d.stop(c+u*n+n*.5)}}}catch{}}function U_(i){try{if(!AC||!ce.coast)return;if(!wh.a){let n=AC.sampleRate*3,s=AC.createBuffer(1,n,AC.sampleRate),r=s.getChannelData(0),o=0;for(let l=0;l<n;l++)o=o*.985+(Math.random()*2-1)*.05,r[l]=o*(.55+.45*Math.sin(l/n*2*Ue));let a=AC.createBufferSource();a.buffer=s,a.loop=!0;let c=AC.createGain();c.gain.value=0,a.connect(c).connect(AC.destination),a.start(),wh.a=c}let t=He?ie.p:le,e=Wr==="world"&&!document.hidden?.34*Ct(75,0,42-t.x):0;wh.a.gain.value+=(e-wh.a.gain.value)*Math.min(1,i*2)}catch{}}var Nu=0,f0=0,Fu=0;function b0(i){requestAnimationFrame(b0);let t=i/1e3,e=Math.min(.05,t-Du||.016),n=t-Du;if(Du=t,!document.hidden&&(w0(e),n<.3&&(Fu+=n,++f0===80))){let s=Fu/80;f0=Fu=0,s>.027&&!Ah.has("q")?++Nu>=2&&(Nu=0,S0()):Nu=0}}function S0(){if((un.scale||1)>.62)un.scale=(un.scale||1)*.84,Ih();else if(!un.nob)un.nob=1,Ho.enabled=!1;else if(!un.az)un.az=1,Un.azalt();else if(Qi.length>5)for(let i of Qi.splice(5))be.remove(i.c.g),i.c.dispose();else an>1&&(an=1,Vn.sun.shadow.mapSize.set(1024,1024),Vn.sz=1024,Vn.sun.shadow.map&&(Vn.sun.shadow.map.dispose(),Vn.sun.shadow.map=null),Ih())}var Ou=!1;function w0(i){let t=document.querySelector(".screen.on"),e=t?t.id:"";if(Wr=ln?Wr:e==="create"||e==="event"||e==="intro"?"studio":"world",Ee.time.value+=i,__(),ln){if(L_(i))return}else if(Wr==="studio"){e==="intro"&&Gu(CH,"dolap"),Ne.foc=e==="intro"?"full":z_(e);let n=e==="create"?Ve("#avatar"):e==="event"?Ve("#npc"):null;v_(i,n&&n.getBoundingClientRect())}else{Ui=(Ui+i/42)%24,un.fixH?Sh(Ui=un.fixH,Vn):Sh(Ui,Vn);let n=view!=="sehir";if(E_(i),M0(i),Un.tick(i),He){Be.g.position.set(ie.p.x+Math.cos(ie.a)*.36*1+Math.sin(ie.a)*-.2,ie.p.y-.02+.06,ie.p.z-Math.sin(ie.a)*.36+Math.cos(ie.a)*-.2),Be.g.rotation.y=ie.a,Be.pose(i,0,{mode:"otur"});for(let s of[5,8])Be.b[s].rotation.set(-1,0,s===5?-.05:.05);for(let s of[6,9])Be.b[s].rotation.set(-.55,0,0);Be.root.position.y=.98}else Be.g.position.copy(le),Be.g.rotation.y=oi,Be.pose(i,Be.v||0,{zu:he(Cs.t/.62)});if(Un.fotoTick(i,pe)?(Be.g.visible=!0,Be.g.position.copy(le)):C_(i),nl.position.copy(pe.position),ri.scene=be,Be.sig===void 0||Be.src!==S.char||Ei.f%30===0&&Be.sig!==JSON.stringify(S.char)){Be.src=S.char;let s=JSON.stringify(S.char);s!==Be.sig&&(Be.sig=s,Be.set(S.char))}P_()}if(U_(i),ri.scene===be&&(A_(),Math.abs(Ui-Ch)>.45)){Ch=Ui;let n=Xu.fromScene(Bu,0,1,2e3);be.environment=n.texture,Lu&&Lu.dispose(),Lu=n}Ho.strength=ri.scene===be?pt(.2,.6,Ee.night.value):.14,un.nr||(ri.scene===be&&Gm(be,pe,Be,!!un.tamlod),Ou=!Ou,Ai.shadowMap.autoUpdate=!1,Ai.shadowMap.needsUpdate=Ou||ri.scene!==be||an>=4,er.render(i),Un&&ri.scene===be&&Un.fotoSon(ir))}un.frame=w0;un.dbg=()=>({OY:Un,me:Be,R:Ai,W:be,city:ce,pos:le,car:ie,studio:Ne,cam:pe,ppl:Qi,traf:sr,set(i){i.h!==void 0&&(Ui=un.fixH=i.h),i.x!==void 0&&(le.set(i.x,.16,i.z),oi=i.yaw||0),i.cy!==void 0&&(jn=i.cy),i.cp!==void 0&&(Bo=i.cp),i.cd&&(Hr=tr=i.cd),tl=99},showing:()=>ln,drive:()=>He,lower:S0,tq:Qa,W:be,L:Vn,comp:er,bloom:Ho,rp:ri,sky:nl});function z_(i){let t=i==="create"?cat:ecat;return{ten:"face",goz:"face",yuz:"face",mk:"face",sac:"head",top:"body",shoes:"feet",bottom:"legs",acc:"full",dress:"full"}[t]||"full"}function N_(){let i=renderCreate;renderCreate=function(){i(),Gu(CH,"dolap")};let t=renderEvent;renderEvent=function(){t(),EV&&Gu(EV.c,EV.e.shop?shopsOf(EV.e.scity||"ist")[EV.e.shop-1]?.type||"butik":EV.e.sokak?"butik":EV.e.t)};let e=startEvent;startEvent=function(...a){Ne.c&&(Ne.who=null),Ne.rot=.2,Ne.z=1,e(...a),Ne.tw=0,Ne.sp.material.uniforms.a.value=0};let n=Ve("#evDone"),s=n.onclick;n.onclick=()=>{!EV||ln||I_(()=>{let a=EV;s(),Un.isBitti(a)})};let r=arrive;arrive=function(){let a=S.travel&&S.travel.from,c=S.travel&&S.travel.to;r(),a&&a!==c&&h_()};let o=drawWorld;drawWorld=function(){doll.raw=1;try{o()}finally{doll.raw=0}},document.addEventListener("keydown",a=>{a.key==="Escape"&&ln&&(ln.end=1)},!0),Ve("#main").classList.contains("on")?(renderHud(),setView("sehir")):Ve("#intro").classList.contains("on")?renderIntroDolls():Ve("#create").classList.contains("on")?renderCreate():EV&&renderEvent()}un.init=l_;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
