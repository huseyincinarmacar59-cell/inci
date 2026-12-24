// Gerçek insan: MakeHuman (CC0) gövdesi + CC0 saç/kıyafet, CMU hareket kayıtları. Birim: içeride dm, sahnede metre.
import * as T from 'three';
import {gunzipSync} from 'fflate';
import {K,lin,shade,mix,mixc,clamp,ss,table} from './geo.js';
import {buildGeo,OLC,GRADS,charMat} from './char.js';
const PI=Math.PI,BASE_=new URL('insan/',document.baseURI).href;
export const H={ok:false,max:1024,skin:2048};
/* ---------- veri ---------- */
const TY={U2:Uint16Array,I2:Int16Array,U1:Uint8Array,I1:Int8Array,U4:Uint32Array,F4:Float32Array};
const bin=new Map(),tex=new Map(),wait=new Map();
function parse(buf){const u=gunzipSync(new Uint8Array(buf)),n=new DataView(u.buffer,u.byteOffset).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(u.subarray(4,4+n))),b=u.buffer,o=u.byteOffset+4+n,R={h};for(const [k,t,f,c] of h.a){const A=TY[t];R[k]=(o+f)%A.BYTES_PER_ELEMENT?new A(b.slice(o+f,o+f+c*A.BYTES_PER_ELEMENT)):new A(b,o+f,c)}return R}
const once=(k,f)=>{let p=wait.get(k);if(!p){p=f().catch(e=>{wait.delete(k);throw e});wait.set(k,p)}return p};
export const getBin=n=>once('b:'+n,async()=>{const r=await fetch(BASE_+n+'.bin?v='+(window.G3V||1));if(!r.ok)throw Error(n);const d=parse(await r.arrayBuffer());bin.set(n,d);return d});
export const getTex=(n,o={})=>once('t:'+n,async()=>{const im=new Image();im.src=BASE_+n+'.webp?v='+(window.G3V||1);await im.decode();let src=im;const lim=o.raw?9999:/^ten/.test(n)?H.skin:/^sac_/.test(n)?Math.max(512,H.max):H.max;if(im.width>lim){const c=document.createElement('canvas');c.width=c.height=lim;c.getContext('2d').drawImage(im,0,0,lim,lim);src=c}const t=new T.Texture(src);t.colorSpace=/^n_/.test(n)?T.NoColorSpace:T.SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;t.wrapS=t.wrapT=T.RepeatWrapping;tex.set(n,t);return t});
let GV,HR,MS={},NV,UT;
export async function loadHuman(){const [g,h,m1,m2]=await Promise.all([getBin('govde'),getBin('hareket'),getTex('maske1',{raw:1}),getTex('maske2',{raw:1})]);GV=g;HR=h;NV=g.h.n;
 const ch=(t,ks)=>{const c=document.createElement('canvas'),im=t.image,n=c.width=c.height=im.width,x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,n,n);ks.forEach((k,i)=>{const o=document.createElement('canvas');o.width=o.height=n;const q=o.getContext('2d'),e=q.createImageData(n,n);for(let p=0;p<n*n;p++){e.data[p*4+3]=d.data[p*4+i]}q.putImageData(e,0,0);MS[k]=o})};ch(m1,['dudak','far','al']);ch(m2,['sakal','biyik','cil']);
 for(const g of ['k','e']){const p=g==='k'?GV.pk:GV.pe,f=new Float32Array(p.length);for(let i=0;i<p.length;i++)f[i]=p[i]/1800;GV['P'+g]=f;const Q=GV.h.K[g];Q.J=GV.h.J[g];Q.R=Q.q.map(a=>new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion(...a)));
  Q.ia=Q.C.map((c,i)=>{const j=Q.J[i];return Q.R[i].clone().multiply(new T.Matrix4().makeTranslation(-j[0]*.1,-j[1]*.1,-j[2]*.1))});Q.ic=Q.C.map(c=>new T.Matrix4().makeTranslation(-c[0]*.1,-c[1]*.1,-c[2]*.1))}
 HR.k={};for(const k in HR.h.klip){const [n,fps,sp,fz]=HR.h.klip[k];HR.k[k]={n,fps,sp:Math.abs(sp),fz:fz||0,q:HR['q_'+k],p:HR['p_'+k],d:n/fps}}
 H.ok=true}
/* ---------- tarif: karakterden parça listesi ---------- */
const LM={k:{cr:238,hip:262,bel:314,bust:372,arm:392,sh:414,nk:428,knee:148,ank:21,saat:260},e:{cr:264,hip:290,bel:332,bust:398,arm:418,sh:444,nk:458,knee:157,ank:22,saat:274}};
export const SAC={uzun:'hair_01',dalgali:'long01',atkuyrugu:'ponytail01',topuz:'rehmanpolanski_hair_bun_brown',kivircik:'afro01',kisa:'blunt_bob',orgu:'elvs_double_mh_braid',ikitopuz:'elvs_reverse_french_braid_bun',prenses:'curled_under_bob_with_bangs',yanorgu:'braid01',m_kisa:'short02',m_yan:'short01',m_tepe:'hair_02',m_kivircik:'afro01',m_kazinmis:'short04',m_uzun:'short03',m_topuz:'rehmanpolanski_hair_bun_brown',m_yanlar:'short03'};
const Wc=c=>/^#fff(fff)?$/i.test(c),dk=(c,k=.72)=>shade(c,Wc(c)?.88:k);
const PROCT={bluz:1,kapusonlu:1,m_kapson:1,m_polo:1,m_forma:1},PROCB={etek:1,maxi:1,tul:1,tutu:1,m_kargo:1},PROCD={prenses:1,gece:1,bale:1,gelinlik:1};
export function tarif(s){const e=s.g==='e',g=e?'e':'k',L=LM[g],C=s.col,D=s.dress&&s.dress!=='yok'?s.dress:null,o=[],G=e?'E':'K';let heel=0;
 const add=(p,x)=>o.push({p,ty:1,off:0,c:'#ffffff',...x});
 const arm=a=>(.34-a)*46;
 const tay=(clip,x)=>add('tayt',{clip,sm:2,off:.035,...x});
 const yaka=(d,b,w=22)=>(x,y,z)=>{const c=z>0?d:b;return L.bust+c+Math.pow(Math.abs(x)/w,4)*46-y};
 const atlet=(y0,d,b,w,aw=34)=>(x,y,z,a)=>Math.min(y-y0,yaka(d,b,w)(x,y,z),arm(a),(y>L.arm-12?aw+Math.max(0,L.arm+10-y)*.8-Math.abs(x):9));
 const straplez=(y0,h=10)=>(x,y,z,a)=>Math.min(y-y0,L.bust+h+4*Math.pow(Math.abs(x)/20,1.4)*(z>0?1:.2)-(z>0?5*Math.exp(-((x/7)**2)):0)-y,arm(a));
 const tshirt=(c,x={})=>e?add('tisort2E',{n:'n_tisort2E',c,...x}):add('tisortK',{n:'n_tisortK',c,...x});
 const uzun=(c,x={})=>add('uzunE',{n:'n_uzunE',c,...x});
 const pant=(c,x={})=>e?add('ceketAltE',{c,ty:1,n:'n_ceketE',ns:.4,...x}):add('ceketAltK',{c,n:'n_ceketK',ns:.4,...x});
 if(D){const c=C.dress;switch(D){
  case 'yazlik':add('dantel',{d:'d_dantel',c,cut:1});break;case 'denizkizi':add('kuyruk',{c,ty:4});break;
  case 'parti':add('straplez',{d:'d_straplez',c,cut:1});break;case 'abiye':add('halter',{c,ty:9,d:'d_halter'});break;
  case 'simli':add('kesik',{c,ty:4});break;case 'gokkusagi':add('kat',{d:'d_kat',c:'#ffffff',grad:'g:gokkusagi'});break;
  case 'prenses':case 'gelinlik':tay(straplez(L.bel-14,14),{c:D==='gelinlik'?c:c,ty:9});break;case 'gece':tay(atlet(L.bel-14,6,2,16),{c,ty:9});break;
  case 'bale':tay((x,y,z,a)=>Math.min(y-(L.cr-6+Math.max(0,Math.abs(x)-9)*.95),L.bust+12+Math.pow(Math.abs(x)/19,4)*46-y,arm(a),(y>L.arm-12?31+Math.max(0,L.arm+10-y)*.8-Math.abs(x):9)),{c,ty:9});tay((x,y)=>L.hip+10-y,{c:'#ffe3ea',off:.012,ty:8,sm:0});break;
  case 'tulum':pant(c);add(e?'gomlekE':'bluzK',{n:e?'n_gomlekE':'n_bluzK',c});break;
  case 'kaban':add('parkaE',{n:'n_parkaE',d:'d_parkaE',c,off:.05,ty:1});add('kotK',{n:'n_tisortK',d:'d_kotK',c:'#6d86a8',ty:5});uzun('#fbf6ee',{ty:6,off:-.02});break;
  case 'salopet':add('salopetIc',{n:'n_salopet',c:'#fbfbfd'});add('salopet',{n:'n_salopet',d:'d_salopet',c,ty:5});break;
  case 'm_takim':add('ceketAltE',{n:'n_ceketE',d:'d_ceketE',c});add('ceketIcE',{d:'c_ceketE',c:'#ffffff'});add('ceketE',{n:'n_ceketE',d:'d_ceketE',c});break;
  case 'm_smokin':add('smokinAltE',{n:'n_smokinE',c:'#1b1a22'});add('smokinIcE',{d:'c_smokinE'});add('smokinE',{n:'n_smokinE',d:'c_smokinE',c:Wc(c)?'#ffffff':c});break;
  case 'm_esofmant':pant(c,{ns:.2,st:Wc(c)?'#ff9ccf':'#ffffff'});uzun(c,{off:.03,st:Wc(c)?'#ff9ccf':'#ffffff'});break;
  default:add('sade',{c,d:'d_sade'})}}
 else{const c=C.top,b=C.bottom,et={etek:1,maxi:1,tul:1,tutu:1}[s.bottom];
  switch(s.bottom){case 'pantolon':pant(b);break;case 'sort':add('sortK',{n:'n_sortK',d:'d_sortK',c:b,ty:5,off:.03});break;case 'kot':add('kotK',{n:'n_tisortK',d:'d_kotK',c:b,ty:5,off:.03});break;
   case 'm_esofman':pant(b,{ns:.2,st:Wc(b)?'#ff9ccf':'#ffffff'});break;case 'm_kargo':add('kotE',{n:'n_uzunE',c:b,off:.03});break;case 'm_kot':add('kotE',{n:'n_uzunE',d:'d_kotE',c:b,ty:5});break;case 'm_sort':add('ceketAltE',{c:b,off:.05,clip:(x,y)=>y-(L.knee+18)});break;
   case 'tutu':case 'tul':case 'etek':case 'maxi':tay((x,y,z,a)=>Math.min(y-(L.cr-6+Math.max(0,Math.abs(x)-9)*.6),L.bel-4-y,arm(a)),{c:dk(b,.9),ty:1,off:.02});break;}
  const ic=et?{off:-.012}:{};
  switch(s.top){case 'crop':add('cropK',{n:'n_cropK',c});break;case 'kazak':uzun(c,{ty:6,off:.05});break;case 'gomlek':add('bluzK',{n:'n_bluzK',c});break;case 'ceket':add('ceketIcK',{d:'c_ceketK'});add('ceketK',{n:'n_ceketK',d:'d_ceketK',c});break;
   case 'bluz':add('bluzK',{n:'n_bluzK',c,ty:9});break;case 'kapusonlu':case 'm_kapson':uzun(c,{off:.085});break;case 'askili':tay(atlet(L.hip+4,10,4,20),{c,off:.045,ty:1});break;
   case 'm_polo':add('tisortE',{n:'n_tisortE',c});break;case 'm_gomlek':add('gomlekE',{n:'n_gomlekE',c});break;case 'm_forma':tshirt(c,{ty:9,off:.03});break;case 'm_kazak':uzun(c,{ty:6,off:.035});tay((x,y,z,a)=>Math.min(y-(L.nk-14),L.nk+12-y,arm(a)),{c,ty:6,off:.09,sm:0});break;
   case 'm_kolej':uzun(c,{off:.08,ko:Wc(c)?'#3b3b58':'#f4ead8'});break;case 'm_deri':add('tisortE',{n:'n_tisortE',c:'#f6f6f8',off:-.02});add('parkaE',{n:'n_parkaE',c,ty:7,d:'d_parkaE'});break;
   default:tshirt(c)}}
 // çorap
 const sk=s.socks;if(sk&&sk!=='yok'){const Y={kisa:44,dizalti:128,dizustu:186,cizgili:118,kalpli:118,tayt:L.hip+14}[sk]||44,c=C.socks||'#ffffff';{const ic=s.shoes&&!['yok','sandalet','babet','topuklu','kristal'].includes(s.shoes)?24:-99;tay((x,y,z,a)=>Math.min(Y-y,arm(a),y-ic),{c,off:sk==='tayt'?.012:.022,sm:0,ty:sk==='tayt'?1:6,cz:sk==='cizgili'?1:0})}}
 const c=C.shoes,ust=(x,y,z)=>(z<-4?mix(8,17,ss(-4,-12,z)):mix(8,36,ss(30,43,z)))-y;switch(s.shoes){case 'spor':add('ayak2',{so:1,d:'c_ayak2c',c:Wc(c)?'#ffffff':shade(c,1.15),ty:0,r:.55});break;case 'paten':add('ayak2',{so:1,d:'c_ayak2c',c,ty:0,r:.45});heel=0;break;case 'm_basket':add('ayak2',{so:1,d:'c_ayak2c',c,ty:0,r:.45});tay((x,y)=>Math.min(y-14,44-y),{c,ty:7,off:.075,sm:0});break;case 'm_altinspor':add('ayak2',{so:1,d:'c_ayak2c',c:'#ffc848',ty:0,r:.25,m:.75});break;
  case 'm_klasik':add('ayak1',{d:'c_ayak1',n:'n_ayak1',c:Wc(c)?'#ffffff':mixH(c,'#ffffff',.35),ty:0,r:.32});break;case 'bot':add('ayak3',{c,ty:7});tay((x,y)=>Math.min(y-12,92-y),{c,ty:7,off:.085,sm:1});break;
  case 'babet':tay(ust,{c,ty:7,off:.03,sm:0,ta:1});break;case 'topuklu':case 'kristal':heel=.52;tay(ust,{c:s.shoes==='kristal'?'#cfeeff':c,ty:s.shoes==='kristal'?10:7,off:.03,sm:0,ta:2});break;
  case 'sandalet':tay((x,y,z)=>Math.max(2-y,Math.min(5-Math.abs(z-30),40-y),Math.min(3.4-Math.abs(y-27),30-z)),{c,ty:7,off:.03,sm:0,ta:1});break;}
 return {o,heel,L,g}}
const mixH=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t)).toString(16).padStart(2,'0')).join('');
const kasT={ince:'kas3',kalin:'kas2',kavisli:'kas1',duz:'kas4'};
const EYEI={'#5b3a29':0,'#2e7dd7':1,'#3a9d5d':2,'#8a5cc7':3,'#2b2b2b':4};
const agiz=s=>['kocaman','dil','sirit'].includes(s.face&&s.face.mouth);
function ihtiyac(s,lod,R){const b=new Set(),t=new Set(),dark=koyu(s.skin);for(const q of R.o){b.add('p_'+q.p);if(!lod&&q.n)t.add(q.n);if(q.d)t.add(q.d)}
 const e=s.g==='e';t.add('ten'+(e?'E':'K')+(dark?'x':'')+(lod?'_k':''));b.add('p_goz');t.add('goz'+(EYEI[s.mk&&s.mk.eye]??0));if(lod)b.add('p_dusuk'+(e?'E':'K'));const h=SAC[s.hair.k]||'long01';if(s.hair.k!=='yok'){b.add('p_sac_'+h);t.add('sac_'+h)}
 const k=kasT[s.face&&s.face.brow]||'kas1';b.add('p_'+k);t.add(k);if(!lod||e===false){b.add('p_kirpik');t.add('kirpik')}if(!lod){b.add('p_dis');t.add('c_dis');b.add('p_dil');t.add('c_dil')}return {b:[...b],t:[...t]}}
const hazir=n=>n.b.every(k=>bin.has(k))&&n.t.every(k=>tex.has(k));
const yukle=n=>Promise.all([...n.b.map(getBin),...n.t.map(k=>getTex(k))]);
export const insanHazir=(s,lod)=>H.ok&&hazir(ihtiyac(s,lod,tarif(s)));
export const insanYukle=(s,lod)=>yukle(ihtiyac(s,lod,tarif(s)));
const koyu=h=>{const c=lin(h||'#f6c9a8');return c[0]*.3+c[1]*.6+c[2]*.1<.2};
/* ---------- malzemeler ---------- */
const NOI=`float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec3 pN(vec3 p,vec3 n,float h){vec3 sx=dFdx(p),sy=dFdy(p),r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-g);}
`;
function yama(m,ty){m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vOP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position*300.;');
 let c='',n='',e='',r='';
 if(ty===-1){ // ten
  n=`float po=n2(vOP.xy*3.1+vOP.z*2.3)*.6+n2(vOP.yz*6.3+vOP.x)*.4;normal=pN(-vViewPosition,normal,po*.00016*lod);`;r='roughnessFactor*=mix(.86,1.12,n2(vOP.xy*.5+vOP.z*.4));';
  e=`float nd=clamp(dot(normal,normalize(vViewPosition)),0.,1.),rm=pow(1.-nd,2.6);float lm=clamp(dot(ambientLightColor,vec3(.4)),0.,1.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(.30,.085,.05)*(.35+1.1*rm)*lm;`}
 else if(ty===2){c=`float st=.80+.30*n2(vec2(vMapUv.x*210.,vMapUv.y*5.));diffuseColor.rgb*=st;`;
  e=`vec3 Vw=normalize(vViewPosition);vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);vec3 tn=normalize(up-normal*dot(up,normal)+1e-4);vec3 hv=normalize(Vw+normalize(up*.9+vec3(.2,0.,.5)));float th=dot(tn,hv+normal*(st-.95)*.7);float sp=pow(max(0.,sqrt(max(0.,1.-th*th))),46.);float lm=clamp(dot(ambientLightColor,vec3(.4)),0.,1.);totalEmissiveRadiance+=(diffuseColor.rgb*1.2+.008)*sp*.36*lm+diffuseColor.rgb*pow(1.-clamp(dot(normal,Vw),0.,1.),3.)*.35*lm;`}
 else if(ty===1){c=`float w=sin(vOP.x*7.4+vOP.z*7.4)*sin(vOP.y*7.4);diffuseColor.rgb*=1.+.05*w*lod+.09*(n2(vOP.xy*.10+vOP.z*.1)-.5);`;n=`normal=pN(-vViewPosition,normal,w*.00016*lod+n2(vOP.xy*.16+vOP.z*.13)*.0011);`}
 else if(ty===5){c=`float w=sin((vOP.x+vOP.z+vOP.y)*6.2);diffuseColor.rgb*=1.+.15*w*lod+.16*(n2(vOP.xy*vec2(.5,.09)+vOP.z*.3)-.5);`;n=`normal=pN(-vViewPosition,normal,w*.0002*lod+n2(vOP.xy*.2+vOP.z*.15)*.0009);`}
 else if(ty===6){c=`vec2 k=vec2((vOP.x+vOP.z*.9)*.62,vOP.y*.52);float v=abs(fract(k.x)-.5)*2.;float cb=abs(sin((k.y+v*.45)*3.14159));float kh=cb*(1.-.45*v);diffuseColor.rgb*=mix(1.,.70+.40*kh,max(lod,.3));`;n=`normal=pN(-vViewPosition,normal,kh*.0016*max(lod,.2)+n2(vOP.xy*.11+vOP.z*.1)*.0014);`}
 else if(ty===7){c=`float lt=n2(vOP.xy*1.1+vOP.z*.9);diffuseColor.rgb*=.9+.2*n2(vOP.xy*.2+vOP.z*.2);`;n=`normal=pN(-vViewPosition,normal,(lt*.00035+n2(vOP.xy*2.6+vOP.z*2.)*.00018)*lod+n2(vOP.xy*.14+vOP.z*.1)*.0014);`}
 else if(ty===9){n=`normal=pN(-vViewPosition,normal,n2(vOP.xy*vec2(.16,.05)+vOP.z*.12)*.0022);`;e=`float rm=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);totalEmissiveRadiance+=diffuseColor.rgb*rm*.35*clamp(dot(ambientLightColor,vec3(.4)),0.,1.);`}
 else if(ty===4){n=`vec2 gc=floor((vOP.xy+vOP.z*vec2(.7,.3))*1.15);normal=normalize(normal+.6*(vec3(h1(gc),h1(gc+7.1),h1(gc+3.7))-.5));`;r='roughnessFactor=mix(.4,.12,h1(floor((vOP.xy+vOP.z*vec2(.7,.3))*1.15)));';e=`float gl=pow(max(0.,dot(normal,normalize(vViewPosition))),30.)*step(.8,h1(gc+1.3));totalEmissiveRadiance+=(diffuseColor.rgb+.3)*gl*1.4*clamp(dot(ambientLightColor,vec3(.4)),0.,1.);`}
 s.fragmentShader='varying vec3 vOP;\n'+NOI+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat lod=clamp(1.-length(fwidth(vOP))*1.1,0.,1.);'+c).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+r).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+n).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+e)};m.customProgramCacheKey=()=>'ins2'+ty;return m}
const MT=new Map();const mat=(k,f)=>{let m=MT.get(k);if(!m){m=f();MT.set(k,m);if(MT.size>260){const q=MT.keys().next().value;MT.get(q).dispose();MT.delete(q)}}return m};
const RG={0:.5,1:.86,4:.3,5:.88,6:.95,7:.42,8:.8,9:.40,10:.06};
function kumas(q,lod){const vc=!!(q.grad||q.ko||q.st||q.cz||q.ta||q.so),k=['k',q.c,q.ty,q.d,lod?'':q.n,q.ns,q.r,q.m,q.cut,vc].join('|');return mat(k,()=>{const m=new T.MeshStandardMaterial({color:q.c,roughness:q.r??RG[q.ty]??.8,metalness:q.m??(q.ty===4?.45:q.ty===10?.1:0),side:T.DoubleSide,envMapIntensity:q.ty===10?1.6:.8,vertexColors:vc});if(q.d)m.map=tex.get(q.d);if(q.n&&!lod){m.normalMap=tex.get(q.n);m.normalScale.setScalar(q.ns??1.1)}if(q.cut)m.alphaTest=.45;if(q.ty===10){m.transparent=true;m.opacity=.62}return yama(m,q.ty)})}
const lash=(k,c,op=1)=>mat('l'+k+c,()=>new T.MeshStandardMaterial({map:tex.get(k),color:c,transparent:true,alphaTest:.04,depthWrite:false,roughness:.9,side:T.DoubleSide,opacity:op,envMapIntensity:.3}));
/* ---------- ten + makyaj dokusu ---------- */
const TB={K:[227,186,156],E:[236,178,142],Kx:[97,56,39],Ex:[77,49,37]},tenC=new Map();
function tenDoku(s,lod){const e=s.g==='e',x=koyu(s.skin),n='ten'+(e?'E':'K')+(x?'x':'')+(lod?'_k':''),f=s.face||{},ex=f.extra||[],m=s.mk||{};const key=[n,s.skin,m.lip,m.shadow,m.blush,m.sim,ex.filter(q=>q!=='elf'&&q!=='kirpik').join(),s.hair.c,lod].join('|');let r=tenC.get(key);if(r)return r;
 const src=tex.get(n).image,S=lod?512:H.skin>=2048?2048:1024,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');g.drawImage(src,0,0,S,S);const [bx,by,bw]=[.70,.33,.30],P=[bx*S,by*S,bw*S,bw*S];
 const t=lin(s.skin),b=TB[(e?'E':'K')+(x?'x':'')].map(v=>v/255).map(v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)),col=new T.Color(...[0,1,2].map(i=>clamp(t[i]/b[i]*1.04,.1,2.2)));
 const kat=(mask,hex,a,op='multiply')=>{const L=lin(hex),q=new T.Color(...[0,1,2].map(i=>clamp(L[i]/col.toArray()[i])));const o=document.createElement('canvas');const M=MS[mask];o.width=o.height=M.width;const z=o.getContext('2d');z.drawImage(M,0,0);z.globalCompositeOperation='source-in';z.fillStyle='#'+q.getHexString();z.fillRect(0,0,o.width,o.height);g.globalAlpha=a;g.globalCompositeOperation=op;g.drawImage(o,...P);g.globalAlpha=1;g.globalCompositeOperation='source-over'};
 const lip=m.lip&&m.lip!=='yok'?m.lip:null;if(lip){kat('dudak',lip,.62,'source-over');kat('dudak',lip,.45)}else kat('dudak',e?'#c98a78':'#d9707c',e?.25:.5);
 if(m.shadow&&m.shadow!=='yok'){kat('far',m.shadow,.26,'source-over');kat('far',m.shadow,.42)}else if(!e)kat('far','#a8745e',.35);
 if(!e||m.blush)kat('al','#e0506a',m.blush?.24:.10);
 const hc=shade(s.hair.c.startsWith('g:')?GRADS[s.hair.c][0]:s.hair.c,.45);const kil=(mask,a,n)=>{kat(mask,hc,a*.55);const M=MS[mask],w=M.width,d=M.getContext('2d').getImageData(0,0,w,w).data;g.strokeStyle=hc;g.lineCap='round';for(let i=0;i<n;i++){const X=Math.random()*w,Y=Math.random()*w,k=d[((Y|0)*w+(X|0))*4+3]/255;if(k<.25||Math.random()>k)continue;g.globalAlpha=a*(.4+Math.random()*.6);g.lineWidth=S/2048*(1+Math.random());const L=S/2048*(5+Math.random()*7),px=P[0]+X/w*P[2],py=P[1]+Y/w*P[3];g.beginPath();g.moveTo(px,py);g.lineTo(px+L,py+(Math.random()-.5)*L*.7);g.stroke()}g.globalAlpha=1};
 if(ex.includes('sakal')){kil('sakal',1,lod?4000:26000);kil('biyik',1,lod?2000:12000)}else{if(ex.includes('kirli'))kat('sakal',hc,.42);if(ex.includes('biyik'))kil('biyik',1,lod?2000:14000)}
 if(ex.includes('cil')||ex.includes('ben')||m.sim){const M=MS[m.sim&&!ex.includes('cil')?'al':'cil'],w=M.width,d=M.getContext('2d').getImageData(0,0,w,w).data;if(ex.includes('cil'))for(let i=0;i<900;i++){const X=Math.random()*w,Y=Math.random()*w;if(Math.random()>d[((Y|0)*w+(X|0))*4+3]/300)continue;g.fillStyle='#8a4a2c';g.globalAlpha=.25+Math.random()*.35;g.beginPath();g.arc(P[0]+X/w*P[2],P[1]+Y/w*P[3],S/2048*(1.2+Math.random()*2),0,7);g.fill()}
  if(m.sim){const A=MS.al,q=A.getContext('2d').getImageData(0,0,w,w).data;for(let i=0;i<700;i++){const X=Math.random()*w,Y=Math.random()*w;if(Math.random()>q[((Y|0)*w+(X|0))*4+3]/255)continue;g.fillStyle=i%2?'#fff6d8':'#ffd0ea';g.globalAlpha=.9;g.beginPath();g.arc(P[0]+X/w*P[2],P[1]+Y/w*P[3],S/2048*(1+Math.random()*1.4),0,7);g.fill()}}
  if(ex.includes('ben')){g.globalAlpha=.9;g.fillStyle='#3a2018';g.beginPath();g.arc((.9)*S,(.555)*S,S/2048*4,0,7);g.fill()}g.globalAlpha=1}
 const T2=new T.CanvasTexture(c);T2.colorSpace=T.SRGBColorSpace;T2.anisotropy=lod?2:8;const mm=new T.MeshStandardMaterial({map:T2,color:col,roughness:e?.56:.5,envMapIntensity:.55,side:T.FrontSide});yama(mm,-1);r=mm;tenC.set(key,r);if(tenC.size>(H.skin<2048?18:26)){const k=tenC.keys().next().value,o=tenC.get(k);tenC.delete(k);if(!o.userData.use){o.map.dispose();o.dispose()}}return r}
/* ---------- geometri ---------- */
function sekil(s){const g=s.g==='e'?'e':'k',P=GV['P'+g].slice(),f=s.face||{},M=GV.h.morf,ks=[];for(const a of ['shape','eyes','nose','mouth'])if(f[a])ks.push(a+':'+f[a]);if((f.extra||[]).includes('elf'))ks.push('extra:elf');for(const k of ks)morfEkle(P,k,1,M);return P}
function morfEkle(P,k,w,M=GV.h.morf){const m=M.find(x=>x[0]===k);if(!m)return;const [,o,n,sc]=m,I=GV.mi,D=GV.md;for(let i=o;i<o+n;i++){const v=I[i]*3,d=i*3;P[v]+=D[d]*sc*w;P[v+1]+=D[d+1]*sc*w;P[v+2]+=D[d+2]*sc*w}}
function normal(p,t,n){const N=new Float32Array(n*3);for(let i=0;i<t.length;i+=3){const a=t[i]*3,b=t[i+1]*3,c=t[i+2]*3,x1=p[b]-p[a],y1=p[b+1]-p[a+1],z1=p[b+2]-p[a+2],x2=p[c]-p[a],y2=p[c+1]-p[a+1],z2=p[c+2]-p[a+2],x=y1*z2-z1*y2,y=z1*x2-x1*z2,z=x1*y2-y1*x2;for(const v of [a,b,c]){N[v]+=x;N[v+1]+=y;N[v+2]+=z}}for(let i=0;i<N.length;i+=3){const l=Math.hypot(N[i],N[i+1],N[i+2])||1;N[i]/=l;N[i+1]/=l;N[i+2]/=l}return N}
function oturt(B,p){const n=p.r.length/3,P=new Float32Array(n*3),sc=p.h.sc.map((s,a)=>s?Math.abs(B[s[0]*3+a]-B[s[1]*3+a])/s[2]:1);for(let i=0;i<n;i++)for(let a=0;a<3;a++)P[i*3+a]=(B[p.r[i*3]*3+a]*p.w[i*3]+B[p.r[i*3+1]*3+a]*p.w[i*3+1]+B[p.r[i*3+2]*3+a]*p.w[i*3+2])/8192+p.o[i*3+a]/8000*sc[a];return P}
const vt=new T.Vector3(),vs=new T.Vector3();
function kanon(P,bi,bw,Q){const n=P.length/3,o=new Float32Array(n*3);if(!Q.ca)Q.ca=Q.ia.map((m,i)=>new T.Matrix4().makeTranslation(...Q.C[i].map(v=>v*.1)).multiply(m));for(let i=0;i<n;i++){vs.set(0,0,0);for(let k=0;k<4;k++){const w=bw[i*4+k];if(!w)continue;vt.set(P[i*3]*.1,P[i*3+1]*.1,P[i*3+2]*.1).applyMatrix4(Q.ca[bi[i*4+k]]);vs.addScaledVector(vt,w/255)}o[i*3]=vs.x*300;o[i*3+1]=vs.y*300;o[i*3+2]=vs.z*300}return o}
const armW=(bi,bw,i)=>{let a=0;for(let k=0;k<4;k++){const b=bi[i*4+k];if((b>=5&&b<=10)||(b>=19&&b<=22))a+=bw[i*4+k]}return a/255};
function geo(pos,nor,uv,bi,bw,ix,col){const g=new T.BufferGeometry();for(let i=0;i<pos.length;i++)pos[i]*=.1;g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nor,3));if(uv)g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('skinIndex',new T.BufferAttribute(bi,4));g.setAttribute('skinWeight',new T.BufferAttribute(bw,4,true));if(col)g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(new T.BufferAttribute(ix,1));return g}
// parçayı kur: ofset, kesme (clip), renk
function sacBag(p,Q){if(p.sb)return p.sb;const n=p.r.length/3,bi=new Uint8Array(n*4),bw=new Uint8Array(n*4),y0=Q.J[4][1];for(let i=0;i<n;i++){const y=GV.Pk[p.r[i*3]*3+1]*p.w[i*3]/8192+GV.Pk[p.r[i*3+1]*3+1]*p.w[i*3+1]/8192+GV.Pk[p.r[i*3+2]*3+1]*p.w[i*3+2]/8192+p.o[i*3+1]/8000,t=(1-ss(12.6,15.2,y))*.8;bi[i*4]=4;bi[i*4+1]=2;bw[i*4]=255-Math.round(t*255);bw[i*4+1]=Math.round(t*255)}return p.sb={bi,bw}}
let lod_=0;
function parca(B,q,Q,hide){let p=bin.get('p_'+q.p);if(q.sac)p={...p,...sacBag(p,Q)};let P=oturt(B,p),t=p.t;const X=p.x,n=p.r.length/3;const tv=new Uint16Array(t.length);for(let i=0;i<t.length;i++)tv[i]=X[t[i]];
 if(q.sm){const c=new Float32Array(n),A=new Float32Array(n*3);for(let it=0;it<q.sm;it++){c.fill(0);A.fill(0);for(let i=0;i<tv.length;i+=3)for(let k=0;k<3;k++){const a=tv[i+k],b=tv[i+(k+1)%3];for(const [u,v] of [[a,b],[b,a]]){c[u]++;A[u*3]+=P[v*3];A[u*3+1]+=P[v*3+1];A[u*3+2]+=P[v*3+2]}}for(let i=0;i<n;i++)if(c[i])for(let a=0;a<3;a++)P[i*3+a]=mix(P[i*3+a],A[i*3+a]/c[i],.6)}}
 if(q.sap){const E=Q.J[26][1];for(let i=0;i<n;i++){const y=P[i*3+1],k=mix(1,.86,ss(E+.62,E+1.05,y));P[i*3]*=k;P[i*3+1]=E+(y-E)*mix(1,.9,ss(E+.62,E+1.05,y));P[i*3+2]=.45+(P[i*3+2]-.45)*k}}
 const N=normal(P,tv,n);if(q.off)for(let i=0;i<n*3;i++)P[i]+=N[i]*q.off;
 const need=q.clip||q.ko||q.st||q.cz||q.ta||q.so||q.grad,C=need?kanon(P,p.bi,p.bw,Q):null;
 let m=X.length,pos=new Float32Array(m*3),nor=new Float32Array(m*3),uv=new Float32Array(m*2),bi=new Uint8Array(m*4),bw=new Uint8Array(m*4),F=null,cc=need?new Float32Array(m*3):null;
 for(let i=0;i<m;i++){const v=X[i];for(let a=0;a<3;a++){pos[i*3+a]=P[v*3+a];nor[i*3+a]=N[v*3+a];if(cc)cc[i*3+a]=C[v*3+a]}uv[i*2]=p.uv[i*2]/32767;uv[i*2+1]=p.uv[i*2+1]/32767;for(let k=0;k<4;k++){bi[i*4+k]=p.bi[v*4+k];bw[i*4+k]=p.bw[v*4+k]}}
 let ix=t;
 if(q.clip){F=new Float32Array(m);for(let i=0;i<m;i++)F[i]=q.clip(cc[i*3],cc[i*3+1],cc[i*3+2],armW(bi,bw,i));const ap=[],an=[],au=[],ab=[],aw=[],ac=[],out=[],ek=new Map();let nx=m;const kes=(a,b)=>{const k=a<b?a*70000+b:b*70000+a;let r=ek.get(k);if(r!==undefined)return r;const u=FF(a)/(FF(a)-FF(b)),d=u<.5?a:b;for(let z=0;z<3;z++){ap.push(mix(at(pos,ap,a,z,3),at(pos,ap,b,z,3),u));an.push(mix(at(nor,an,a,z,3),at(nor,an,b,z,3),u));ac.push(mix(at(cc,ac,a,z,3),at(cc,ac,b,z,3),u))}for(let z=0;z<2;z++)au.push(mix(at(uv,au,a,z,2),at(uv,au,b,z,2),u));for(let z=0;z<4;z++){ab.push(at(bi,ab,d,z,4));aw.push(at(bw,aw,d,z,4))}fe[nx-m]=0;ek.set(k,nx);return nx++};
  const FF=i=>i<m?F[i]:fe[i-m],fe=[],at=(A,B,i,z,k)=>i<m?A[i*k+z]:B[(i-m)*k+z],mk=new Map(),orta=(a,b)=>{const k=a<b?a*70000+b:b*70000+a;let r=mk.get(k);if(r!==undefined)return r;for(let z=0;z<3;z++){ap.push((at(pos,ap,a,z,3)+at(pos,ap,b,z,3))/2);an.push((at(nor,an,a,z,3)+at(nor,an,b,z,3))/2);ac.push((at(cc,ac,a,z,3)+at(cc,ac,b,z,3))/2)}for(let z=0;z<2;z++)au.push((at(uv,au,a,z,2)+at(uv,au,b,z,2))/2);let wa=0;for(const d of [a,b])for(let z=0;z<4;z++){const q=at(bi,ab,d,z,4);if((q>=5&&q<=10)||(q>=19&&q<=22))wa+=at(bw,aw,d,z,4)/510}for(let z=0;z<4;z++){ab.push(at(bi,ab,a,z,4));aw.push(at(bw,aw,a,z,4))}const n=nx-m;fe[n]=q.clip(ac[n*3],ac[n*3+1],ac[n*3+2],wa);mk.set(k,nx);return nx++};
  const TT=[],bol=(a,b,c,d)=>{const x=(FF(a)>0)+(FF(b)>0)+(FF(c)>0);if(d&&x>0&&x<3){const e=orta(a,b),f=orta(b,c),g=orta(c,a);bol(a,e,g,d-1);bol(e,b,f,d-1);bol(g,f,c,d-1);bol(e,f,g,d-1)}else if(x)TT.push(a,b,c)};for(let i=0;i<t.length;i+=3)bol(t[i],t[i+1],t[i+2],lod_?0:2);
  for(let i=0;i<TT.length;i+=3){const v=[TT[i],TT[i+1],TT[i+2]],s=v.map(x=>FF(x)>0),c=s[0]+s[1]+s[2];if(!c)continue;if(c===3){out.push(...v);continue}const r=c===1?s.indexOf(true):s.indexOf(false),a=v[r],b=v[(r+1)%3],d=v[(r+2)%3];if(c===1)out.push(a,kes(a,b),kes(a,d));else{const e=kes(a,b),f=kes(a,d);out.push(e,b,d,e,d,f)}}
  const cat=(A,b)=>{const o=new A.constructor(A.length+b.length);o.set(A);o.set(b,A.length);return o};pos=cat(pos,ap);nor=cat(nor,an);uv=cat(uv,au);bi=cat(bi,ab);bw=cat(bw,aw);cc=cat(cc,ac);m=nx;ix=new Uint16Array(out);
  if(hide){const V=B.kn||(B.kn=kanon(B,GV.bi,GV.bw,Q));const mar=q.ta?3:4;if(q.p!=='tayt'){for(const i of p.d)if(q.clip(V[i*3],V[i*3+1],V[i*3+2],0)>mar)hide[i]=1}else for(let i=0;i<GV.h.nb;i++)if(!hide[i]&&q.off>.015&&q.clip(V[i*3],V[i*3+1],V[i*3+2],armW(GV.bi,GV.bw,i))>mar)hide[i]=1}}
 else if(hide&&p.d)for(const i of p.d)hide[i]=1;
 let col=null;if(q.grad||q.ko||q.st||q.cz||q.ta||q.so){col=new Float32Array(m*3).fill(1);const base=lin(q.c),rel=h=>{const c=lin(h);return [0,1,2].map(i=>c[i]/Math.max(base[i],.02))};const G=q.grad?GRADS[q.grad].map(lin):null,ko=q.ko&&rel(q.ko),st=q.st&&rel(q.st),kr=rel('#1c1820'),beyaz=rel('#f4f4f6');
  let y0=1e9,y1=-1e9;if(G)for(let i=0;i<m;i++){y0=Math.min(y0,cc[i*3+1]);y1=Math.max(y1,cc[i*3+1])}
  for(let i=0;i<m;i++){const x=cc[i*3],y=cc[i*3+1],z=cc[i*3+2],a=armW(bi,bw,i);let c=null;if(G){const u=clamp((y1-y)/(y1-y0))*(G.length-1),k=Math.min(G.length-2,Math.floor(u));c=mixc(G[k],G[k+1],u-k)}else if(ko&&a>.2){const w=ss(.3,.55,a);c=[0,1,2].map(i=>mix(1,ko[i],w))}else if(q.so&&y<5.5)c=beyaz;else if(st&&Math.abs(z-(y<300?3:7))<3.2&&(a>.5?Math.abs(x)>Q.C[6][0]*30+4:Math.abs(x)>Q.C[12][0]*30+6))c=st;else if(q.cz&&Math.floor(y/9)%2)c=[.5,.32,.6];else if(q.ta&&y<1.6)c=kr;if(c){col[i*3]=c[0];col[i*3+1]=c[1];col[i*3+2]=c[2]}}
  if(q.ta)for(let i=0;i<m;i++)if(cc[i*3+1]<2)pos[i*3+1]-=.045}
 return geo(pos,nor,uv,bi,bw,ix,col)}
/* ---------- eski ölçüden yeni vücuda taşıma (etek, aksesuar) ---------- */
function tasi(G,g,HX,sap){const Q=GV.h.K[g],e=g==='e',L=LM[g],t=e?OLC.TM:OLC.TF,AP=[...OLC.armP(e)].reverse(),LG=[...(e?OLC.LM:OLC.LF)].reverse(),h=Q.kafa,hc=[(h[0][1]+h[1][1])/2,14],Y=[[-60,-60],[0,0],[18,L.ank],[146,L.knee],[246,L.cr],[262,L.hip],[302,L.bel],[346,L.bust],[366,L.arm+6],[374,L.sh-4],[381,L.nk-4],[402,h[0][1]+6],[520,h[1][1]+14]],fy=y=>{let i=0;while(i<Y.length-2&&y>Y[i+1][0])i++;const [a,b]=Y[i],[c,d]=Y[i+1];return b+(d-b)*(y-a)/(c-a)};
 const p=G.p,n=G.n,gv=y=>table(Q.gov,clamp(y,240,L.nk+4)),hk=(h[1][1]-h[0][1])/103*(HX||1);
 for(let i=0;i<G.k.length;i++){const j=i*3,k=G.k[i];let x=p[j],y=p[j+1],z=p[j+2],sx=1,sy=1,sz=1;
  const ce=G.cen[i];if(k==='h'){sx=.56*(HX||1);sy=hk;sz=.62*(HX||1);x*=sx;y=hc[0]+1-(sap?5.5:0)+(y-445)*sy;z=hc[1]+(e?4:0)+(z-2)*sz}
  else if(k[0]==='e'){const q=+k.slice(1),C=Q.C[q>0?7:10],o=[q*(e?54:49.5),254,4];const m=1.35;x=C[0]*30+q*1.5+(x-o[0])*m;y=C[1]*30+(y-o[1])*m;z=C[2]*30+(z-o[2])*m}
  else if(k[0]==='f'){const q=+k.slice(1);sx=1.45;sz=1.75;x=q*Q.C[13][0]*30+(x-q*14.5)*sx;z=(z-9)*sz+18;y=y*1.25-14;sy=1.25}
  else if(k[0]==='k'){const q=+k.slice(1),O=table(AP,clamp(y,250,370)),ny=fy(y),N=table(Q.kol,clamp(ny,Q.kol[0][0],Q.kol[Q.kol.length-1][0]));sx=sz=N[1]/O[1];x=q*N[0]+(x-q*O[0])*sx;z=N[2]+(z-O[2])*sz;y=ny}
  else if(k[0]==='b'){const q=+k.slice(1),O=table(LG,y),ny=fy(y),N=table(Q.bac,ny);sx=N[1]/O[0];sz=N[2]/O[1];x=q*N[0]+(x-q*14.2)*sx;z=N[3]+(z+.5)*sz;y=ny}
  else{const ny=fy(y),O=table(t,clamp(y,246,383)),N=gv(ny);if(k==='s'){const a=ss(262,150,y),O2=table(t,262),N2=table(Q.gov,L.hip);sx=mix(N[0]/O[0],N2[0]/O2[0]*1.06,ss(292,268,y));sz=mix(N[1]/O[1],N2[1]/O2[1]*1.08,ss(292,268,y));if(y<262){sx=mix(sx,1.32,a);sz=mix(sz,1.3,a)}x*=sx;z=mix(N[2],N2[2],ss(290,262,y))+(z-O[2])*sz}else{sx=N[0]/O[0];sz=N[1]/O[1];if(y>374)sx=sz=Math.min(sx,1.28);x*=sx;z=N[2]+(z-O[2])*sz}y=ny}
 if(ce&&k==='g'){const [cx,cy,cz]=ce,ny=fy(cy),O=table(t,clamp(cy,246,383)),N=gv(ny);let ax=N[0]/O[0],az=N[1]/O[1];if(cy>374)ax=az=Math.min(ax,1.28);x=cx*ax+(p[j]-cx)*1.1;y=ny+(p[j+1]-cy)*1.1;z=N[2]+(cz-O[2])*az+(p[j+2]-cz)*1.1+(cy>373&&cz>10?6:0);sx=sy=sz=1}
  p[j]=x;p[j+1]=y;p[j+2]=z;const a=n[j]/sx,b=n[j+1]/sy,c=n[j+2]/sz,l=Math.hypot(a,b,c)||1;n[j]=a/l;n[j+1]=b/l;n[j+2]=c/l}
 return G}
let PM=null;const procMat=()=>PM||(PM=charMat());
/* ---------- hareket ---------- */
const PAR=[-1,0,1,2,3,17,5,6,18,8,9,0,11,12,0,14,15,2,2,7,19,10,21,13,16],USE=[...Array(19).keys(),23,24];
const G_=new Float32Array(100);
function mulC(o,oi,a,ai,b,bi){// o = conj(a)*b
 const ax=-a[ai],ay=-a[ai+1],az=-a[ai+2],aw=a[ai+3],bx=b[bi],by=b[bi+1],bz=b[bi+2],bw=b[bi+3];o[oi]=ax*bw+aw*bx+ay*bz-az*by;o[oi+1]=ay*bw+aw*by+az*bx-ax*bz;o[oi+2]=az*bw+aw*bz+ax*by-ay*bx;o[oi+3]=aw*bw-ax*bx-ay*by-az*bz}
function mulE(o,i,x,y,z){const q=qt.setFromEuler(et.set(x,y,z)),ax=o[i],ay=o[i+1],az=o[i+2],aw=o[i+3],bx=q.x,by=q.y,bz=q.z,bw=q.w;o[i]=ax*bw+aw*bx+ay*bz-az*by;o[i+1]=ay*bw+aw*by+az*bx-ax*bz;o[i+2]=az*bw+aw*bz+ax*by-ay*bx;o[i+3]=aw*bw-ax*bx-ay*by-az*bz}
const QI=new T.Quaternion(),qt=new T.Quaternion(),et=new T.Euler();
// klip örnekle: u kare (kesirli) -> yerel dönüşler + kalça
function ornek(c,fr,o,loop=true){const n=c.n;let i=Math.floor(fr),f=fr-i;if(loop){i=((i%n)+n)%n}else if(i>=n-1){i=n-1;f=0}const j=loop?(i+1)%n:Math.min(n-1,i+1),q=c.q,nb=USE.length;for(let b=0;b<nb;b++){const a=(i*nb+b)*4,d=(j*nb+b)*4,t=USE[b]*4;let s=q[a]*q[d]+q[a+1]*q[d+1]+q[a+2]*q[d+2]+q[a+3]*q[d+3]<0?-1:1,l=0;for(let k=0;k<4;k++){const v=q[a+k]*(1-f)+q[d+k]*f*s;G_[t+k]=v;l+=v*v}l=1/Math.sqrt(l);for(let k=0;k<4;k++)G_[t+k]*=l}
 for(let k=0;k<4;k++)o[k]=G_[k];for(let b=1;b<25;b++){if(b>=19&&b<=22){o[b*4]=o[b*4+1]=o[b*4+2]=0;o[b*4+3]=1;continue}mulC(o,b*4,G_,PAR[b]*4,G_,b*4)}
 for(let k=0;k<3;k++)o[100+k]=(c.p[i*3+k]*(1-f)+c.p[j*3+k]*f)/1500}
function karis(a,b,w){for(let i=0;i<25;i++){const k=i*4,s=a[k]*b[k]+a[k+1]*b[k+1]+a[k+2]*b[k+2]+a[k+3]*b[k+3]<0?-1:1;let l=0;for(let j=0;j<4;j++){const v=a[k+j]*(1-w)+b[k+j]*w*s;a[k+j]=v;l+=v*v}l=1/Math.sqrt(l);for(let j=0;j<4;j++)a[k+j]*=l}for(let i=100;i<103;i++)a[i]=a[i]*(1-w)+b[i]*w}
const X1=new Float32Array(103),X2=new Float32Array(103);
/* ---------- KARAKTER ---------- */
/* uzak insanlar: aynı köşeler, birleştirilmiş üçgenler */
const INS=new Set();
function seyrek(g,h){const p=g.attributes.position.array,u=g.attributes.uv&&g.attributes.uv.array,n=p.length/3,K=new Map(),r=new Uint32Array(n);for(let i=0;i<n;i++){const k=Math.round(p[i*3]/h)+'|'+Math.round(p[i*3+1]/h)+'|'+Math.round(p[i*3+2]/h)+(u?'|'+Math.floor(u[i*2]*3)+'|'+Math.floor(u[i*2+1]*3):'');const v=K.get(k);if(v===undefined){K.set(k,i);r[i]=i}else r[i]=v}
 const x=g.index?g.index.array:null,m=x?x.length:n,o=[],S=new Set();for(let i=0;i<m;i+=3){const a=r[x?x[i]:i],b=r[x?x[i+1]:i+1],c=r[x?x[i+2]:i+2];if(a===b||b===c||a===c)continue;const q=[a,b,c].sort((s,t)=>s-t).join();if(S.has(q))continue;S.add(q);o.push(a,b,c)}
 const G=new T.BufferGeometry();for(const k in g.attributes)G.setAttribute(k,g.attributes[k]);G.setIndex(new T.BufferAttribute(n>65535?new Uint32Array(o):new Uint16Array(o),1));G.morphAttributes=g.morphAttributes;G.morphTargetsRelative=g.morphTargetsRelative;return G}
const FR=new T.Frustum(),PJ=new T.Matrix4(),KU=new T.Sphere(new T.Vector3(),1.35);
// her karede: görünmeyenleri çizme, uzaktakileri sadeleştir
export function insanLod(sahne,cam,ben,hep){cam.updateMatrixWorld();FR.setFromProjectionMatrix(PJ.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));let but=2;const c=cam.position;for(const q of INS){if(q===ben||q.g.parent!==sahne){q.ic.visible=true;if(q.lv)q.seviye(0);continue}const p=q.g.position,d=Math.hypot(p.x-c.x,p.y-c.y,p.z-c.z);KU.center.set(p.x,p.y+.95,p.z);q.ic.visible=d<9||FR.intersectsSphere(KU);if(!q.ic.visible||!q.g.visible||hep)continue;const e=q.lv||0,l=d>(e>1?27:30)?2:d>(e>0?10:12)?1:0;if(l!==e){if(l&&!q.hz[l]){if(but--<=0)continue}q.seviye(l)}}}
export class Char{
 constructor(s,LOD=0){INS.add(this);this.lv=0;this.hz=[1,0,0];this.g=new T.Group();this.ic=new T.Group();this.g.add(this.ic);this.LOD=LOD;this.t=Math.random()*9;this.blink=1+Math.random()*3;this.mode='idle';this.spd=0;this.phase=Math.random();this.ready=false;this.cs=true;this.P=new Float32Array(103);this.Pp=new Float32Array(103);this.fw=1;this.md='';this.ses=0;this.bones=null;this.mesh={get castShadow(){return true},set castShadow(v){}};this._iskelet(s.g==='e');this.set(s)}
 _iskelet(M){this.M=M;const Q=GV?GV.h.K[M?'e':'k']:null,b=[];for(let i=0;i<25;i++){const o=new T.Bone();if(Q){const c=Q.C[i],p=PAR[i]>=0?Q.C[PAR[i]]:[0,0,0];o.position.set((c[0]-p[0])*.1,(c[1]-p[1])*.1,(c[2]-p[2])*.1)}b.push(o);if(PAR[i]>=0&&b[PAR[i]])b[PAR[i]].add(o)}for(let i=0;i<25;i++)if(PAR[i]>i)b[PAR[i]].add(b[i]);if(this.root)this.ic.remove(this.root);this.b=this.bones=b;this.root=b[0];this.ic.add(b[0]);this.iskOk=!!Q;if(Q){this.sa=new T.Skeleton(b,Q.ia);this.sc=new T.Skeleton(b,Q.ic)}}
 set(s){this.s=s;const tok=this.tok=(this.tok||0)+1;const git=()=>{if(tok!==this.tok||this.oldu)return;this._kur(s)};if(!H.ok){loadHuman.p.then(()=>{if(tok===this.tok)this.set(s)});return this}
  const R=tarif(s),n=ihtiyac(s,this.LOD,R);this.R=R;if(hazir(n))git();else yukle(n).then(git).catch(e=>{console.warn('parça',e);setTimeout(()=>tok===this.tok&&this.set(s),1500)});return this}
 _kur(s){const M=s.g==='e';if(this.M!==M||!this.iskOk)this._iskelet(M);const R=this.R,Q=GV.h.K[M?'e':'k'],B=sekil(s),lod=lod_=this.LOD,hide=new Uint8Array(GV.h.nb),old=this.parts||[],pr=[];const add=(g,m,sk,o={})=>{const k=new T.SkinnedMesh(g,m);k.castShadow=this.cs&&!o.ns;k.receiveShadow=!o.nr;k.frustumCulled=false;k.renderOrder=o.ro||0;k.bind(sk,new T.Matrix4());this.ic.add(k);pr.push(k);return k};
  for(const q of R.o)add(parca(B,q,Q,hide),kumas(q,lod),this.sa);
  // gövde
  const tm=tenDoku(s,lod);if(this.tm)this.tm.userData.use--;tm.userData.use=(tm.userData.use||0)+1;this.tm=tm;
  if(lod){const p=bin.get('p_dusuk'+(M?'E':'K')),P=oturt(B,p),X=p.x,n=p.r.length/3,tv=new Uint16Array(p.t.length);for(let i=0;i<tv.length;i++)tv[i]=X[p.t[i]];const N=normal(P,tv,n),m=X.length,po=new Float32Array(m*3),no=new Float32Array(m*3),uv=new Float32Array(m*2),bi=new Uint8Array(m*4),bw=new Uint8Array(m*4);for(let i=0;i<m;i++){const v=X[i];for(let a=0;a<3;a++){po[i*3+a]=P[v*3+a];no[i*3+a]=N[v*3+a]}uv[i*2]=p.uv[i*2]/32767;uv[i*2+1]=p.uv[i*2+1]/32767;for(let k=0;k<4;k++){bi[i*4+k]=p.bi[v*4+k];bw[i*4+k]=p.bw[v*4+k]}}const hv=i=>hide[p.r[X[i]*3]],ix=[];for(let i=0;i<p.t.length;i+=3)if(!(hv(p.t[i])&&hv(p.t[i+1])&&hv(p.t[i+2])))ix.push(p.t[i],p.t[i+1],p.t[i+2]);add(geo(po,no,uv,bi,bw,new Uint16Array(ix)),tm,this.sa)}
  else{const rv=GV.rv,m=rv.length,t=GV.t,tv=new Uint16Array(t.length);for(let i=0;i<t.length;i++)tv[i]=rv[t[i]];const mk=P=>{const N=normal(P,tv,GV.h.nb),po=new Float32Array(m*3),no=new Float32Array(m*3);for(let i=0;i<m;i++)for(let a=0;a<3;a++){po[i*3+a]=P[rv[i]*3+a];no[i*3+a]=N[rv[i]*3+a]}return [po,no]};const [po,no]=mk(B),uv=new Float32Array(m*2),bi=new Uint8Array(m*4),bw=new Uint8Array(m*4);for(let i=0;i<m;i++){uv[i*2]=GV.uv[i*2]/32767;uv[i*2+1]=GV.uv[i*2+1]/32767;for(let k=0;k<4;k++){bi[i*4+k]=GV.bi[rv[i]*4+k];bw[i*4+k]=GV.bw[rv[i]*4+k]}}
   const ix=[];for(let i=0;i<t.length;i+=3)if(!(hide[tv[i]]&&hide[tv[i+1]]&&hide[tv[i+2]]))ix.push(t[i],t[i+1],t[i+2]);const g=geo(po,no,uv,bi,bw,new Uint16Array(ix));const mo=['an:kirp','an:gul','an:ac'],MP=[],MN=[];this.MB=mo.map(k=>{const C=B.slice();morfEkle(C,k,1);const [p2,n2]=mk(C);for(let i=0;i<p2.length;i++){p2[i]=p2[i]*.1-po[i];n2[i]-=no[i]}MP.push(new T.BufferAttribute(p2,3));MN.push(new T.BufferAttribute(n2,3));return C});g.morphAttributes.position=MP;g.morphAttributes.normal=MN;g.morphTargetsRelative=true;this.yuz=add(g,tm,this.sa);this.yuz.updateMorphTargets()}
  // göz, kaş, kirpik, diş
  const basit=(p,m,o)=>{const q={p,off:0},g=parca(B,q,Q,null);if(!lod&&o&&o.mo){const A=g.attributes.position.array;g.morphAttributes.position=this.MB.map(C=>{const h=parca(C,q,Q,null).attributes.position.array;const d=new Float32Array(A.length);for(let i=0;i<d.length;i++)d[i]=h[i]-A[i];return new T.BufferAttribute(d,3)});g.morphTargetsRelative=true}const k=add(g,m,this.sa,o);if(g.morphTargetsRelative)k.updateMorphTargets();return k};
  const gi=EYEI[s.mk&&s.mk.eye]??0;basit('goz',mat('goz'+gi,()=>{const m=new T.MeshStandardMaterial({map:tex.get('goz'+gi),color:gi===3?'#d9b6ff':gi===0?'#e8d2b4':'#ffffff',roughness:.08,envMapIntensity:1.25,alphaTest:.5});return m}),{ns:1});
  const hc=s.hair.c.startsWith('g:')?GRADS[s.hair.c][0]:s.hair.c,br=shade(mixH(hc,'#2a1a14',.35),.75),kk=kasT[s.face&&s.face.brow]||'kas1';const brows=basit(kk,lash(kk,br),{ns:1,ro:2,mo:1});this.kr=null;if(!lod||!M)this.kr=basit('kirpik',lash('kirpik',(s.face&&s.face.extra||[]).includes('kirpik')||!M?'#0c0709':'#2a1c18'),{ns:1,ro:3,mo:1});this.kas=brows;
  if(!lod){basit('dis',mat('dis',()=>new T.MeshStandardMaterial({map:tex.get('c_dis'),color:'#e9e4dc',roughness:.35,alphaTest:.4})),{ns:1});const dl=basit('dil',mat('dil',()=>new T.MeshStandardMaterial({map:tex.get('c_dil'),color:'#e88a8a',roughness:.4})),{ns:1});{const di=s.face&&s.face.mouth==='dil',p=dl.geometry.attributes.position;if(!di)for(let i=0;i<p.count;i++){p.setZ(i,p.getZ(i)-.012);p.setY(i,p.getY(i)-.006)}else for(let i=0;i<p.count;i++){const k=ss(.10,.17,p.getZ(i));p.setZ(i,p.getZ(i)+.022*k);p.setY(i,p.getY(i)-.016*k*k)}}}
  // saç
  if(s.hair.k!=='yok'){const h=SAC[s.hair.k]||'long01',gr=s.hair.c.startsWith('g:'),q={p:'sac_'+h,off:0,sac:1,c:'#ffffff',grad:gr?s.hair.c:null,sap:(s.acc||[]).some(a=>['sapka','kep','m_kep','bere','m_fotr'].includes(a))},g=parca(B,q,Q,null);add(g,mat('sac'+h+(gr?'g':s.hair.c)+lod,()=>yama(new T.MeshStandardMaterial({map:tex.get('sac_'+h),color:gr?'#ffffff':shade(s.hair.c,1.12),vertexColors:gr,roughness:.5,envMapIntensity:.5,side:T.DoubleSide,alphaTest:lod?.4:.36,alphaToCoverage:!lod}),2)),this.sa)}
  // etek + aksesuar
  const D=s.dress&&s.dress!=='yok'?s.dress:null,gy=D?PROCD[D]:PROCT[s.top]||PROCB[s.bottom],kabarik=['kivircik','m_kivircik','prenses','kisa'].includes(s.hair.k)?1.1:M?1.07:1.02;if(gy||(s.acc||[]).length||s.shoes==='paten'){const s2=D||gy===undefined?s:{...s,top:PROCT[s.top]?s.top:'yok',bottom:PROCB[s.bottom]?s.bottom:'yok'};const G=buildGeo({...s2,hair:{...s.hair,k:'x'}},lod,{giysi:!!gy});if(G.p.length){tasi(G,M?'e':'k',kabarik,(s.acc||[]).some(a=>['sapka','kep','m_kep','bere','m_fotr'].includes(a)));const g=G.build(K);add(g,procMat(),this.sc)}}
  this.heel=0;if(R.heel){const a=R.heel,C=Q.C,dx=[C[23][1]-C[13][1],C[23][2]-C[13][2]];this.heel=a;this.hy=(-(dx[0]*Math.cos(a)-dx[1]*Math.sin(a))+dx[0])*.1;for(const i of [13,16]){const c=C[i],H0=.1*c[1]+this.hy,g=new T.CylinderGeometry(.013,.007,H0*.62,10);const zz=-.030,m=new T.Matrix4().makeRotationX(-a);g.translate(0,-H0+H0*.31,zz);g.applyMatrix4(m);g.translate(c[0]*.1,c[1]*.1,c[2]*.1);const n=g.attributes.position.count,si=new Uint8Array(n*4),sw=new Uint8Array(n*4);for(let k=0;k<n;k++){si[k*4]=i;sw[k*4]=255}g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4,true));add(g,kumas({c:s.shoes==='kristal'?'#cfeeff':s.col.shoes,ty:s.shoes==='kristal'?10:7},1),this.sc)}}
  else{this.hy=s.shoes==='paten'?.055:R.o.some(q=>/^ayak/.test(q.p))?.012:R.o.some(q=>q.ta)?.004:0}
  for(const m of old){this.ic.remove(m);(m.gs||[m.geometry]).forEach(g=>g&&g.dispose())}this.parts=pr;this.lv=0;this.hz=[1,0,0];this.ready=true;if(!this.posed)this.pose(0,0);if(this.onkur)this.onkur()}
 golge(v){this.cs=v;(this.parts||[]).forEach(m=>{if(m.castShadow!==v&&m.renderOrder===0)m.castShadow=v})}
 // hareket: hız + kip
 pose(dt,sp=0,o={}){if(!H.ok||!this.iskOk)return;const t=this.t+=dt,md=o.mode||this.mode,P=this.P,k=HR.k,M=this.M;this.posed=1;this.spd+=(sp-this.spd)*(1-Math.exp(-dt*10));const v=this.spd;
  const key=v>.12&&md!=='podyum'&&md!=='zipla'?'yuru':md;if(key!==this.md){this.Pp.set(P);this.fw=this.md?0:1;this.md=key;this.kt=0}this.kt=(this.kt||0)+dt;const kt=this.kt;
  const loco=(c,u,out)=>ornek(c,(u+c.fz)*c.n,out);
  if(key==='yuru'||key==='idle'||key==='sabit'){ornek(k.dur,(t+(M?1.7:0))*k.dur.fps*.8,P);{const h=P[101];X2.set(P);for(let i=0;i<25;i++){X2[i*4]=X2[i*4+1]=X2[i*4+2]=0;X2[i*4+3]=1}karis(P,X2,.38);P[101]=mix(h,GV.h.K.k.C[0][1],.38)}if(v>.03){const wk=M?k.yuruE:k.yuruK,jo=k.jog,ru=k.kos,a=ss(1.7,2.5,v),b=ss(3,4.2,v),cs=mix(mix(wk.sp*wk.d,jo.sp*jo.d,a),ru.sp*ru.d,b);this.phase=(this.phase+dt*clamp(v/cs,.35,2.1))%1;loco(wk,this.phase,X1);if(a>0){loco(jo,this.phase,X2);karis(X1,X2,a)}if(b>0){loco(ru,this.phase,X2);karis(X1,X2,b)}karis(P,X1,ss(.05,.75,v))}
   if(key==='sabit'){for(let i=0;i<25;i++){P[i*4]=P[i*4+1]=P[i*4+2]=0;P[i*4+3]=1}P[100]=0;P[101]=GV.h.K.k.C[0][1];P[102]=0;mulE(P,20,0,0,.12);mulE(P,32,0,0,-.12)}}
  else if(key==='podyum'){this.phase=(this.phase+dt*Math.max(v,.4)/(k.podyum.sp*k.podyum.d)*.85)%1;loco(k.podyum,this.phase,P)}
  else if(key==='talk')ornek(k.konus,t*20,P);
  else if(key==='poz'&&!M)ornek(k.pozK,t*13,P);
  else if(key==='dans')ornek([k.dans,k.salsa,k.dansM][(this.ses||0)%3],t*20,P);
  else if(key==='sevin')ornek(k.sevin,kt*20%k.sevin.n,P);
  else if(key==='el')ornek(k.el,kt*20,P,false);
  else if(key==='zipla')ornek(k.zipla,(o.zu??clamp(kt/.75))*36+30,P,false);
  else{ornek(k.dur,t*16,P);const E=(i,x,y,z)=>{const q=qt.setFromEuler(et.set(x,y,z));P[i*4]=q.x;P[i*4+1]=q.y;P[i*4+2]=q.z;P[i*4+3]=q.w};
   if(key==='alkis'){const q=Math.pow(.5+.5*Math.sin(t*(11+(this.ses%3))),2),h=(this.ses%2)?.75:0;E(5,-.95-h,0,.10);E(8,-.95-h,0,-.10);E(6,-1.15,0,-.32-.42*q);E(9,-1.15,0,.32+.42*q);E(7,0,.7,0);E(10,0,-.7,0);mulE(P,8,.03*q,0,0)}
   else if(key==='sarki'){const q=t*3.1;E(8,-.72,0,.12);E(9,-2.05,0,.30);E(5,-.55-.75*Math.max(0,Math.sin(q*.33)),0,.35+.35*Math.sin(q*.33));E(6,-.55,0,0);mulE(P,4,0,.10*Math.sin(q*.5),.035*Math.sin(q));mulE(P,16,-.1+.05*Math.sin(q),.12*Math.sin(q*.4),0)}
   else if(key==='otur'){P[0]=P[1]=P[2]=0;P[3]=1;E(11,-1.5,0,.06);E(14,-1.5,0,-.06);E(12,1.48,0,0);E(15,1.48,0,0);E(13,0,0,0);E(16,0,0,0);E(5,-.30,0,.10);E(8,-.30,0,-.10);E(6,-.95,0,-.20);E(9,-.95,0,.20);mulE(P,4,.06,0,0);P[101]=GV.h.K.k.C[0][1]}
   else if(key==='poz'){const c=Math.floor(t/3.4)%3;mulE(P,0,0,[.25,-.2,.1][c],0);if(c===0){E(5,.12,0,.55);E(6,-1.25,0,-1.15);E(7,0,0,-.3)}else if(c===1){E(8,-.45,0,-.1);E(9,-2.1,0,.35)}else{E(5,-.62,0,.12);E(8,-.62,0,-.12);E(6,-1.62,0,-1.05);E(9,-1.55,0,1.05)}mulE(P,16,0,[.2,-.25,.1][c],0)}}
  if(this.fw<1){this.fw=Math.min(1,this.fw+dt/(key==='zipla'?.1:.26));X2.set(P);X1.set(this.Pp);karis(X1,X2,ss(0,1,this.fw));P.set(X1)}
  // düzeltmeler: kol açıklığı, parmak, topuk, bakış
  const Q=GV.h.K[M?'e':'k'],b=this.b,kf=Q.C[0][1]/GV.h.K.k.C[0][1];if(key!=='sabit'&&key!=='alkis'&&key!=='sarki'){mulE(P,20,0,0,M?.07:.13);mulE(P,32,0,0,M?-.07:-.13)}
  if(key!=='sabit'&&key!=='dans'&&key!=='sevin'){for(const i of [16]){let q=qt.set(P[i],P[i+1],P[i+2],P[i+3]);q.slerp(QI,.55);P[i]=q.x;P[i+1]=q.y;P[i+2]=q.z;P[i+3]=q.w}}const lk=this.bak||0,pe=(o.peek||0)+lk;if(pe)mulE(P,16,0,pe,0);for(const i of [19,21])mulE(P,i*4,-.22,0,0);for(const i of [20,22])mulE(P,i*4,-.34,0,0);
  if(this.heel){for(const i of [13,16])mulE(P,i*4,this.heel,0,0);for(const i of [23,24])mulE(P,i*4,-this.heel,0,0)}
  for(let i=0;i<25;i++)b[i].quaternion.set(P[i*4],P[i*4+1],P[i*4+2],P[i*4+3]);b[0].position.set(P[100]*.1*(o.kok?1:.6),P[101]*.1*kf+(this.hy||0),P[102]*.1*(o.kok?1:.6));
  // yüz
  if((this.blink-=dt)<0)this.blink=2+Math.random()*3.6;const bl=this.blink<.16?1-Math.abs(this.blink-.08)/.08:0;const y=this.yuz;if(y&&y.morphTargetInfluences){const I=y.morphTargetInfluences;I[0]=bl;const gu=(this.gul||0)*.6;I[1]+=(gu-I[1])*(1-Math.exp(-dt*6));const ac=md==='talk'||md==='sarki'?.28+.3*Math.sin(t*13)*Math.sin(t*5.3):0;I[2]+=(Math.max(0,ac)-I[2])*(1-Math.exp(-dt*18));for(const m of [this.kr,this.kas])if(m&&m.morphTargetInfluences)for(let i=0;i<3;i++)m.morphTargetInfluences[i]=I[i]}}
 seviye(l){this.lv=l;if(l)this.hz[l]=1;for(const m of this.parts||[]){const G=m.gs||(m.gs=[m.geometry]);const n=G[0].index?G[0].index.count/3:0,kucuk=G[0].boundingBox||(G[0].computeBoundingBox(),G[0].boundingBox),b=Math.max(kucuk.max.x-kucuk.min.x,kucuk.max.y-kucuk.min.y,kucuk.max.z-kucuk.min.z);m.visible=!(l===2&&b<.16);if(!l){m.geometry=G[0];continue}if(!G[l])G[l]=n<120?G[0]:seyrek(G[0],l===2?.042:.02);m.geometry=G[l]}}
 dispose(){INS.delete(this);this.tok=-1;this.oldu=1;(this.parts||[]).forEach(m=>(m.gs||[m.geometry]).forEach(g=>g&&g.dispose()));if(this.tm)this.tm.userData.use--;if(this.sa)this.sa.dispose();if(this.sc)this.sc.dispose()}
}
loadHuman.p=null;export function basla(max,skin){H.max=max;H.skin=skin;return loadHuman.p||(loadHuman.p=loadHuman())}
export const kafaOlc=g=>GV?GV.h.K[g].kafa:null;export const LMK=LM;
