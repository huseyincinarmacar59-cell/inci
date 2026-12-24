// Geometri üretici: bütün modeller buradan çıkar, hazır dosya yok
import * as T from 'three';
export const K=1/300;
const cc=new Map(),_c=new T.Color();
export function lin(h){if(Array.isArray(h))return h;let v=cc.get(h);if(!v){_c.set(h);v=[_c.r,_c.g,_c.b];cc.set(h,v)}return v}
export function shade(h,k){let s=h.replace('#','');if(s.length===3)s=[...s].map(x=>x+x).join('');const f=i=>{let v=parseInt(s.slice(i,i+2),16);v=k<=1?v*k:v+(255-v)*(k-1);return Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')};return '#'+f(0)+f(2)+f(4)}
export const mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
export const mixc=(a,b,t)=>{a=lin(a);b=lin(b);return [mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]};
export function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const cr=(a,b,c,d,t)=>{const t2=t*t,t3=t2*t;return .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3)};
// yumuşak ara değer: tablo [[x, v1, v2..]...]
export function table(tb,x){if(x<=tb[0][0])return tb[0].slice(1);const n=tb.length;if(x>=tb[n-1][0])return tb[n-1].slice(1);let i=0;while(x>tb[i+1][0])i++;const a=tb[Math.max(0,i-1)],b=tb[i],c=tb[i+1],d=tb[Math.min(n-1,i+2)],t=(x-b[0])/(c[0]-b[0]);return b.slice(1).map((_,k)=>cr(a[k+1],b[k+1],c[k+1],d[k+1],t))}
export class Geo{
 constructor(){this.p=[];this.n=[];this.c=[];this.m=[];this.u=[];this.si=[];this.sw=[];this.i=[];this.k=[];this.cen=[];this._c=null;this.mx=null}
 // ızgara yüzey: f(u,v)->[x,y,z]
 grid(nu,nv,f,o={}){const {col='#fff',mat=[.8,0,1],w=null,wrap=false,hole=null,out=null,uv=[1,1]}=o,b0=this.p.length/3,P=[],N=new Float32Array((nu+1)*(nv+1)*3),ix=[];
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)P.push(f(i/nu,j/nv,i,j));
  const id=(i,j)=>j*(nu+1)+i,tri=(a,b,c)=>{const A=P[a],B=P[b],C=P[c],x1=B[0]-A[0],y1=B[1]-A[1],z1=B[2]-A[2],x2=C[0]-A[0],y2=C[1]-A[1],z2=C[2]-A[2],x=y1*z2-z1*y2,y=z1*x2-x1*z2,z=x1*y2-y1*x2;if(x*x+y*y+z*z<1e-14)return;for(const q of [a,b,c]){N[q*3]+=x;N[q*3+1]+=y;N[q*3+2]+=z}ix.push(a,b,c)};
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){if(hole&&hole((i+.5)/nu,(j+.5)/nv))continue;const a=id(i,j),b=id(i+1,j),c=id(i,j+1),d=id(i+1,j+1);tri(a,b,d);tri(a,d,c)}
  if(wrap)for(let j=0;j<=nv;j++){const a=id(0,j)*3,b=id(nu,j)*3;for(let k=0;k<3;k++){const s=N[a+k]+N[b+k];N[a+k]=N[b+k]=s}}
  for(const j of [0,nv]){const A=P[id(0,j)],B=P[id(nu>>1,j)];if(Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])<.02){let s=[0,0,0];for(let i=0;i<=nu;i++)for(let k=0;k<3;k++)s[k]+=N[id(i,j)*3+k];for(let i=0;i<=nu;i++)for(let k=0;k<3;k++)N[id(i,j)*3+k]=s[k]}}
  let flip=false;if(out){let d=0;for(let q=0;q<P.length;q++){const O=out(P[q],Math.floor(q/(nu+1))/nv);d+=N[q*3]*(P[q][0]-O[0])+N[q*3+1]*(P[q][1]-O[1])+N[q*3+2]*(P[q][2]-O[2])}flip=d<0}else flip=!!o.flip;
  for(let q=0;q<P.length;q++){let x=N[q*3],y=N[q*3+1],z=N[q*3+2],l=Math.hypot(x,y,z)||1;if(flip)l=-l;const u=(q%(nu+1))/nu,v=Math.floor(q/(nu+1))/nv;this._v(P[q],[x/l,y/l,z/l],typeof col==='function'?col(u,v,P[q]):col,typeof mat==='function'?mat(u,v,P[q]):mat,[u*uv[0],v*uv[1]],w)}
  for(let k=0;k<ix.length;k+=3)flip?this.i.push(b0+ix[k],b0+ix[k+2],b0+ix[k+1]):this.i.push(b0+ix[k],b0+ix[k+1],b0+ix[k+2]);return this}
 _v(p,n,col,mat,uv,w){this.k.push((w&&w.k)||'g');this.cen.push(this._c);const c=lin(col);this.p.push(p[0],p[1],p[2]);this.n.push(n[0],n[1],n[2]);this.c.push(c[0],c[1],c[2]);this.m.push(mat[0],mat[1],mat[2]);this.u.push(uv[0],uv[1]);
  if(w){let W=typeof w==='function'?w(p[0],p[1],p[2]):[[w,1]];W=W.filter(x=>x[1]>.001).sort((a,b)=>b[1]-a[1]).slice(0,4);let s=0;for(const x of W)s+=x[1];for(let k=0;k<4;k++){this.si.push(W[k]?W[k][0]:0);this.sw.push(W[k]?W[k][1]/s:0)}}}
 // yatay kesitli gövde: rings [{y,rx,rz,x,z,e}]
 loft(rings,o={}){const seg=o.seg||24,sub=o.sub||3,n=rings.length,R=[];const g=(i,k,d)=>{const r=rings[clamp(i,0,n-1)];return r[k]===undefined?d:r[k]};
  if(o.sub===1||n<3)R.push(...rings.map(r=>({x:0,z:0,e:2,...r})));else for(let i=0;i<n-1;i++)for(let s=0;s<sub+(i===n-2?1:0);s++){const t=s/sub,q={};for(const [k,d] of [['x',0],['y',0],['z',0],['rx',1],['rz',1],['e',2]])q[k]=cr(g(i-1,k,d),g(i,k,d),g(i+1,k,d),g(i+2,k,d),t);q.rx=Math.max(.01,q.rx);q.rz=Math.max(.01,q.rz);R.push(q)}
  const cap=(r,d,s)=>{const y=[];const h=Math.min(r.rx,r.rz)*(o.capH||.55)*s;for(const a of [.5,.8,.97])y.push({...r,y:r.y+h*Math.sin(a*1.5708),rx:r.rx*Math.cos(a*1.5708),rz:r.rz*Math.cos(a*1.5708)});y.push({...r,y:r.y+h,rx:.01,rz:.01});return d?y:y.reverse()};
  const up=R[R.length-1].y>R[0].y?1:-1;if(o.cap0)R.unshift(...cap(R[0],0,-up));if(o.cap1)R.push(...cap(R[R.length-1],1,up));
  const m=R.length-1,mod=o.mod;
  return this.grid(seg,m,(u,v,i,j)=>{const r=R[j],t=(u-.5)*6.28318530718,s=Math.sin(t),c=Math.cos(t),e=2/r.e;let x=Math.sign(s)*Math.pow(Math.abs(s),e)*r.rx,z=Math.sign(c)*Math.pow(Math.abs(c),e)*r.rz,q=[r.x+x,r.y,r.z+z];return mod?mod(q,t,v,r):q},{...o,wrap:true,out:(p,v)=>{const r=R[Math.round(v*m)];return [r.x,p[1],r.z]}})}
 // eğri boyunca boru: pts [[x,y,z]], r sayı | (t)->r | (t)->[a,b]
 tube(pts,r,o={}){const seg=o.seg||8,V=pts.map(p=>new T.Vector3(...p)),cv=new T.CatmullRomCurve3(V,!!o.closed,'centripetal'),n=o.n||Math.max(4,pts.length*4),C=[],F=[];
  const up=new T.Vector3(...(o.up||[0,0,1])),A=new T.Vector3(),B=new T.Vector3(),t=new T.Vector3();
  for(let i=0;i<=n;i++){const p=cv.getPoint(i/n);cv.getTangent(i/n,t);A.crossVectors(up,t);if(A.lengthSq()<1e-4)A.set(1,0,0);A.normalize();B.crossVectors(t,A).normalize();C.push(p);F.push([A.clone(),B.clone()])}
  return this.grid(seg,n,(u,v,i,j)=>{const a=u*6.28318530718;let q=typeof r==='function'?r(v,a):r;if(!Array.isArray(q))q=[q,q];const [X,Y]=F[j],p=C[j],s=Math.cos(a)*q[0],k=Math.sin(a)*q[1];return [p.x+X.x*s+Y.x*k,p.y+X.y*s+Y.y*k,p.z+X.z*s+Y.z*k]},{...o,wrap:true,out:(p,v)=>{const c=C[Math.round(v*n)];return [c.x,c.y,c.z]}})}
 ell(c,r,o={}){const nu=o.nu||14,nv=o.nv||10;this._c=c;this.grid(nu,nv,(u,v)=>{const a=(u-.5)*6.28318530718,b=v*Math.PI;let q=[Math.sin(b)*Math.sin(a)*r[0],-Math.cos(b)*r[1],Math.sin(b)*Math.cos(a)*r[2]];if(o.rot){q=rot(q,o.rot)}return [c[0]+q[0],c[1]+q[1],c[2]+q[2]]},{...o,wrap:true,out:()=>c});this._c=null;return this}
 // three geometrisini ekle
 add(g,o={}){this._c=o.at||null;this._add(g,o);this._c=null;return this}
 _add(g,o={}){const {col='#fff',mat=[.8,0,1],w=null,at=[0,0,0],rot:r=null,s=1,flat=false}=o;if(flat&&g.index)g=g.toNonIndexed(),g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv,b0=this.p.length/3,S=Array.isArray(s)?s:[s,s,s];
  for(let i=0;i<p.count;i++){let q=[p.getX(i)*S[0],p.getY(i)*S[1],p.getZ(i)*S[2]],m=[n.getX(i)/S[0],n.getY(i)/S[1],n.getZ(i)/S[2]];const l=Math.hypot(...m)||1;m=m.map(x=>x/l);if(r){q=rot(q,r);m=rot(m,r)}q=[q[0]+at[0],q[1]+at[1],q[2]+at[2]];this._v(q,m,typeof col==='function'?col(0,0,q):col,mat,uv?[uv.getX(i),uv.getY(i)]:[0,0],w)}
  if(g.index)for(let i=0;i<g.index.count;i++)this.i.push(b0+g.index.getX(i));else for(let i=0;i<p.count;i++)this.i.push(b0+i);return this}
 box(x,y,z,w,h,d,o={}){return this.add(BOX,{...o,at:[x,y,z],s:[w,h,d]})}
 build(scale=1){const g=new T.BufferGeometry(),P=new Float32Array(this.p);if(scale!==1)for(let i=0;i<P.length;i++)P[i]*=scale;g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('aM',new T.Float32BufferAttribute(this.m,3));g.setAttribute('aU',new T.Float32BufferAttribute(this.u,2));
  if(this.si.length){g.setAttribute('skinIndex',new T.Uint16BufferAttribute(this.si,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(this.sw,4))}
  g.setIndex(P.length/3>65535?new T.Uint32BufferAttribute(this.i,1):new T.Uint16BufferAttribute(this.i,1));return g}
}
export const BOX=new T.BoxGeometry(1,1,1);
export function rot(q,r){let [x,y,z]=q;const [a,b,c]=r;let s,k;if(a){s=Math.sin(a);k=Math.cos(a);[y,z]=[y*k-z*s,y*s+z*k]}if(b){s=Math.sin(b);k=Math.cos(b);[x,z]=[x*k+z*s,-x*s+z*k]}if(c){s=Math.sin(c);k=Math.cos(c);[x,y]=[x*k-y*s,x*s+y*k]}return [x,y,z]}
