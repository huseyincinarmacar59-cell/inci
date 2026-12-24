'use strict';
const $=(s,k=document)=>k.querySelector(s), $$=(s,k=document)=>[...k.querySelectorAll(s)];
const app=$('#app'), az=matchMedia('(prefers-reduced-motion:reduce)');
const ANAHTAR='inci-toplama-1', SORU=10;

const NESNE={elma:'elma',cilek:'çilek',limon:'limon',muz:'muz',havuc:'havuç',yumurta:'yumurta',kurabiye:'kurabiye',kek:'kek',seker:'şeker',ekmek:'ekmek',kalem:'kalem',kitap:'kitap',balon:'balon',top:'top',ayicik:'ayıcık',karpuz:'karpuz'};
const SAYILAN=['elma','cilek','limon','havuc','yumurta','kurabiye','kek','seker','balon','top','ayicik','kalem'];
const MANAV=['elma','cilek','limon','muz','havuc'];
const ISIM=['Ela','Ali','Zeynep','Mert','Defne','Can','Elif','Kerem','İnci','Efe'];
const BOLUM=[
 {id:'say',ad:'Say ve topla',ornek:'8 + 5',ikon:'elma'},
 {id:'eldesiz',ad:'Eldesiz toplama',ornek:'23 + 14',ikon:'kurabiye'},
 {id:'eldeli',ad:'Eldeli toplama',ornek:'27 + 15',ikon:'cilek'},
 {id:'eksik',ad:'Eksik sayıyı bul',ornek:'18 + ? = 25',ikon:'top'},
 {id:'market',ad:'Market problemleri',ornek:'Oku, düşün, topla',ikon:'sepet'}];

/* kayit */
let K={yildiz:{},tur:{},ses:true};
try{const o=JSON.parse(localStorage.getItem(ANAHTAR));if(o)K={...K,...o}}catch(e){}
const kaydet=()=>{try{localStorage.setItem(ANAHTAR,JSON.stringify(K))}catch(e){}};

/* ses */
let ac;
function nota(f,t=0,s=.16,v=.13,tip='triangle'){
 if(!K.ses)return;
 try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume();
 const o=ac.createOscillator(),g=ac.createGain(),b=ac.currentTime+t;o.type=tip;o.frequency.value=f;
 g.gain.setValueAtTime(0,b);g.gain.linearRampToValueAtTime(v,b+.012);g.gain.exponentialRampToValueAtTime(.0008,b+s);
 o.connect(g).connect(ac.destination);o.start(b);o.stop(b+s+.02)}catch(e){}
}
const ses={dogru(){[523,659,784].forEach((f,i)=>nota(f,i*.08,.24))},yanlis(){nota(262,0,.22,.1,'sine')},tik(i=0){nota(440+i*22,0,.09,.09)},son(){[523,659,784,1047].forEach((f,i)=>nota(f,i*.13,.35))}};

/* soru uretimi */
const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), sec=d=>d[r(0,d.length-1)];
const kar=d=>{d=[...d];for(let i=d.length-1;i;i--){const j=r(0,i);[d[i],d[j]]=[d[j],d[i]]}return d};
function eldesiz(){for(;;){const a=r(11,87),b=r(11,87),u=a%10+b%10;if(a%10&&b%10&&u<10&&a+b<100)return[a,b]}}
function eldeli(){for(;;){const a=r(13,89),b=Math.random()<.25?r(3,9):r(12,79);if(a%10&&b%10&&a%10+b%10>=10&&a+b<=100)return[a,b]}}
function uret(id,i){
 let a,b,q={};
 if(id==='say'){a=i<4?r(2,6):r(4,10);b=i<4?r(2,5):r(3,10);q={n:sec(SAYILAN)}}
 else if(id==='eldesiz'){[a,b]=eldesiz();q={n:sec(SAYILAN)}}
 else if(id==='eldeli'){[a,b]=eldeli();q={n:sec(SAYILAN)}}
 else if(id==='eksik'){b=i<4?r(2,9):r(5,29);a=i<4?r(4,20):r(11,100-b);if(i>=4&&a+b>100)a=100-b}
 else{
  [a,b]=i%2?eldeli():eldesiz();
  const t=i%4,ad=sec(ISIM);
  if(t===0){const n=sec(MANAV);q={n,m:`Manavda ${a} ${NESNE[n]} vardı. ${b} ${NESNE[n]} daha geldi. Şimdi kaç ${NESNE[n]} var?`,u:[[n,`${a} ${NESNE[n]}`],[n,`${b} ${NESNE[n]}`]]}}
  else if(t===1){const n=sec(['ekmek','kurabiye','kek','yumurta']);q={n,m:`Bakkal sabah ${a}, akşam ${b} ${NESNE[n]} sattı. Toplam kaç ${NESNE[n]} sattı?`,u:[[n,`Sabah ${a}`],[n,`Akşam ${b}`]]}}
  else if(t===2){const [x,y]=kar(['kitap','top','ayicik','balon','karpuz','kalem']);q={n:'para',m:`Bir ${NESNE[x]} ${a} lira, bir ${NESNE[y]} ${b} lira. İkisi toplam kaç lira?`,u:[[x,`${a} lira`],[y,`${b} lira`]]}}
  else{const n=sec(['seker','kurabiye','cilek','balon']);let ad2;do ad2=sec(ISIM);while(ad2===ad);q={n,m:`${ad} ${a} ${NESNE[n]} aldı. ${ad2} ${b} ${NESNE[n]} aldı. İkisi toplam kaç ${NESNE[n]} aldı?`,u:[[n,`${ad}: ${a}`],[n,`${ad2}: ${b}`]]}}
 }
 q.a=a;q.b=b;q.c=id==='eksik'?b:a+b;
 const c=q.c,ust=id==='say'?20:100;
 let aday=id==='say'||(id==='eksik'&&c<10)?[c-1,c+1,c-2,c+2,c-3,c+3]:[c-10,c+10,c-1,c+1,c+2,c-2];
 aday=aday.filter(x=>x>0&&x<=ust);
 // Eldeyi unutma hatasi her zaman secenekte olsun
 const elde=id!=='say'&&id!=='eksik'&&a%10+b%10>=10;
 const ilk=elde?[c-10]:[];
 q.s=kar([c,...ilk,...kar(aday.filter(x=>!ilk.includes(x))).slice(0,3-ilk.length)]);
 return q;
}
function yeniTur(id){
 const g=new Set,s=[];
 for(let d=0;s.length<SORU&&d<900;d++){const q=uret(id,s.length),k=q.a+'+'+q.b;if(!g.has(k)){g.add(k);s.push(q)}}
 return{s,i:0,d:[]};
}

/* yardimci */
const ik=(n,e='')=>`<img src="ikon/${n}.webp" alt="" ${e}>`;
const yildizlar=n=>`<span class="yildizlar" role="img" aria-label="3 yıldızdan ${n}">${[1,2,3].map(i=>ik('yildiz',i>n?'class="bos"':'')).join('')}</span>`;
const oynat=(e,k,o)=>az.matches?null:e.animate(k,{easing:'cubic-bezier(.3,1.35,.5,1)',duration:450,fill:'backwards',...o});
let nobet=0; // ekran degisince suren anlatimi iptal eder
const bekle=ms=>{const n=nobet;return new Promise(c=>setTimeout(()=>{if(n===nobet)c()},ms))};
const soyle=t=>{$('#duyuru').textContent=t};
// Ogeleri yeni yerlerine, bulunduklari noktadan kaydir
function tasi(ogeler,is,ara=45){
 const e=ogeler.map(x=>x.getBoundingClientRect());is();
 ogeler.forEach((x,i)=>{const y=x.getBoundingClientRect();oynat(x,[{transform:`translate(${e[i].left-y.left}px,${e[i].top-y.top}px)`},{transform:'none'}],{duration:520,delay:i*ara})});
}

/* ana sayfa */
function ana(){
 nobet++;sustur();
 const t=BOLUM.reduce((n,b)=>n+(K.yildiz[b.id]||0),0);
 app.innerHTML=`<div class="ana"><header class="baslik"><h1>Toplama Defteri</h1><div class="toplamyildiz" aria-label="${t} yıldız">${ik('yildiz')}${t} / 15</div></header>
 <div class="bolumler">${BOLUM.map(b=>{const u=K.tur[b.id];return`<button class="bolum" data-b="${b.id}">${ik(b.ikon)}<span><b>${b.ad}</b>${u?`<span class="devam">Devam et: ${u.i+1}. soru</span>`:`<span class="ornek">${b.ornek}</span>`}</span>${yildizlar(K.yildiz[b.id]||0)}</button>`}).join('')}</div></div>`;
 $$('.bolum').forEach(d=>d.onclick=()=>{ses.tik();basla(d.dataset.b)});
 scrollTo(0,0);
}

/* oyun */
let B,T,Q;
function basla(id){B=BOLUM.find(b=>b.id===id);T=K.tur[id]||(K.tur[id]=yeniTur(id));kaydet();soruCiz()}
const sesIkon=()=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/>${K.ses?'<path d="M15.5 9a4.5 4.5 0 010 6M18 6.5a8 8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>'}</svg>`;
const konusur='speechSynthesis'in window;
function sustur(){if(konusur)speechSynthesis.cancel()}
function oku(m){if(!konusur)return;sustur();const u=new SpeechSynthesisUtterance(m);u.lang='tr-TR';u.rate=.9;const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('tr'));if(v)u.voice=v;speechSynthesis.speak(u)}

function soruCiz(){
 nobet++;sustur();Q=T.s[T.i];
 app.innerHTML=`<div class="oyun"><div class="ust">
 <button class="kucuk" id="geri" aria-label="Bölümlere dön"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5l-7 7 7 7"/></svg></button>
 <div class="ilerleme" role="img" aria-label="${SORU} sorudan ${T.i+1}.">${T.s.map((_,i)=>`<i class="${i<T.i?(T.d[i]?'d':'y'):i===T.i?'s':''}"></i>`).join('')}</div>
 ${B.id==='market'&&konusur?'<button class="kucuk" id="oku">Oku</button>':''}
 <button class="kucuk" id="ses" aria-label="Ses" aria-pressed="${K.ses}">${sesIkon()}</button></div>
 <section class="sahne"></section>
 <div class="alt"><div class="secenekler">${Q.s.map(x=>`<button class="secenek" data-c="${x}">${x}</button>`).join('')}</div></div></div>`;
 const s=$('.sahne');
 if(B.id==='say')s.innerHTML=`<div class="gruplar"><div class="onluk5">${nesneler(Q.a)}</div><div class="onluk5">${nesneler(Q.b)}</div></div>${yatay()}`;
 else if(B.id==='eksik')s.innerHTML=`${yatay()}${dogruCiz([[Q.a,Q.a+Q.b,'?']])}`;
 else if(B.id==='market')s.innerHTML=`<p class="problem">${Q.m}</p><div class="urunler">${Q.u.map(([n,e])=>`<div class="urun">${ik(n)}${e}</div>`).join('')}</div>`;
 else s.innerHTML=altaltaCiz();
 $('#geri').onclick=ana;
 $('#ses').onclick=e=>{K.ses=!K.ses;kaydet();const d=$('#ses');d.innerHTML=sesIkon();d.setAttribute('aria-pressed',K.ses);ses.tik()};
 if($('#oku'))$('#oku').onclick=()=>oku(Q.m);
 $$('.secenek').forEach(d=>d.onclick=()=>cevapla(d));
 oynat(s,[{opacity:0,transform:'translateX(28px)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'});
 soyle(Q.m||(B.id==='eksik'?`${Q.a} artı kaç, ${Q.a+Q.b} eder?`:`${Q.a} artı ${Q.b} kaç eder?`));
}
const nesneler=n=>Array.from({length:n},()=>`<div class="nesne">${ik(Q.n)}</div>`).join('');
const yatay=()=>B.id==='eksik'?`<div class="islem">${Q.a} + <span class="bosluk">?</span> = ${Q.a+Q.b}</div>`:`<div class="islem">${Q.a} + ${Q.b} = <span class="bosluk">?</span></div>`;
const tepsi=(n,x='')=>`<div class="tepsi ${x}">${ik(Q.n).repeat(n)}</div>`;
function altaltaCiz(){
 const on=n=>n>9?Math.floor(n/10):'', sat=(n,t)=>`<div class="sira" data-t="${t}">${tepsi(10,'onlu').repeat(Math.floor(n/10))}${tepsi(n%10,'birlik')}</div>`;
 return`<div class="duzen"><div class="altalta" aria-label="${Q.a} artı ${Q.b}"><small></small><small>onluk</small><small>birlik</small><span class="elde"></span><span class="elde" id="elde"></span><span class="elde"></span><span></span><span>${on(Q.a)}</span><span>${Q.a%10}</span><span>+</span><span>${on(Q.b)}</span><span>${Q.b%10}</span><span class="cevap" id="yuz"></span><span class="cevap soru" id="onl">?</span><span class="cevap soru" id="bir">?</span></div><div class="tepsiler">${sat(Q.a,'a')}${sat(Q.b,'b')}</div></div>`;
}
// Durak noktalari esit aralikli "bos sayi dogrusu"
function dogruCiz(adim){
 const d=[adim[0][0],...adim.map(x=>x[1])],W=600,y=128,g=(W-100)/(d.length-1),x=i=>50+i*g;
 return`<div class="sayidogru"><svg viewBox="0 0 ${W} 176" role="img" aria-label="Sayı doğrusu"><path d="M16 ${y}H584" stroke="#1c2a50" stroke-width="5" stroke-linecap="round"/>
 ${adim.map((a,i)=>`<path class="atla" d="M${x(i)} ${y-10}Q${x(i)+g/2} ${y-10-Math.min(130,40+g*.36)} ${x(i+1)} ${y-10}"/><text x="${x(i)+g/2}" y="${y-22}" font-size="32" style="fill:var(--kalem)">${a[2]}</text>`).join('')}
 ${d.map((n,i)=>`<circle cx="${x(i)}" cy="${y}" r="9" fill="#2457d6"/><text x="${x(i)}" y="${y+42}" font-size="32">${n}</text>`).join('')}
 <image id="topcuk" href="ikon/top.webp" x="${50-26}" y="${y-62}" width="52" height="52"/></svg></div>`;
}
function ziplat(n){ // topu duraklar arasinda sirayla ziplat
 const t=$('#topcuk');if(!t)return;const g=500/n,p=k=>`translate(${k}px,0)`;
 if(az.matches){t.style.transform=p(500);return}
 for(let i=0;i<n;i++){const h=Math.min(130,40+g*.36)/2;
  setTimeout(()=>t.isConnected&&(t.animate([{transform:p(i*g),easing:'ease-out'},{transform:`translate(${(i+.5)*g}px,${-h}px)`,easing:'ease-in'},{transform:p((i+1)*g)}],{duration:560,fill:'forwards'}),ses.tik(i*4)),i*800)}
}

const ovgu=['Doğru!','Harika!','Çok iyi!','Aynen öyle!','Süper!'];
async function cevapla(d){
 const kutu=$('.secenekler');if(kutu.classList.contains('bitti'))return;
 kutu.classList.add('bitti');sustur();
 const ok=+d.dataset.c===Q.c;
 const tur=T,bol=B;T.d[T.i]=ok;T.i++;
 const son=T.i>=SORU;let kazanc=0;
 if(son){const n=T.d.filter(Boolean).length;kazanc=n>=9?3:n>=7?2:1;K.yildiz[B.id]=Math.max(K.yildiz[B.id]||0,kazanc);delete K.tur[B.id]}
 kaydet();
 const ileri=()=>son?sonuc(bol,tur,kazanc):soruCiz();
 $('.ilerleme .s').className=ok?'d':'y';
 if(ok){
  d.classList.add('dogru');ses.dogru();if(navigator.vibrate)navigator.vibrate(15);
  oynat(d,[{transform:'scale(.94)'},{transform:'scale(1)'}],{duration:380});
  const v=sec(ovgu);soyle(v);
  doldur();
  let sure=1500;
  if(B.id==='say'){birlestir();sure=1900}
  else if(B.id==='eksik')ziplat(1);
  else if(B.id==='market')$$('.urun img').forEach((x,i)=>oynat(x,[{transform:'none'},{transform:`translate(${i?-16:16}px,-22px) scale(1.08)`},{transform:'none'}],{duration:620,easing:'ease-in-out'}));
  else{birlikTasi();sure=1900}
  await bekle(sure);ileri();
 }else{
  ses.yanlis();
  $('.alt').innerHTML=`<div class="anlat"><p>Birlikte bakalım.</p><button class="ana-dugme">Devam</button></div>`;
  $('.anlat button').onclick=()=>{ses.tik();ileri()};
  await bekle(700);anlat();
 }
}
function doldur(){
 const k=$('.bosluk');
 if(k){k.textContent=Q.c;k.classList.add('dolu');oynat(k,[{transform:'scale(.6)'},{transform:'scale(1)'}])}
 else if($('#bir')){yaz('bir',Q.c%10);onlukYaz();if(Q.a%10+Q.b%10>=10)$('#elde').textContent='1'}
}
function yaz(i,t){const e=$('#'+i);e.classList.remove('soru');e.innerHTML=`<span>${t}</span>`;oynat(e.firstChild,[{transform:'scale(.4)',opacity:0},{transform:'scale(1)',opacity:1}])}
function onlukYaz(){const o=Math.floor(Q.c/10);if(o>9)yaz('yuz',Math.floor(o/10));yaz('onl',o%10)}
function birlestir(){ // ikinci gruptan tasiyip ilk cerceveyi ona tamamla
 const [a,b]=$$('.onluk5'),n=Math.min(10-a.children.length,b.children.length);
 if(n)tasi([...b.children].slice(0,n),function(){for(let i=0;i<n;i++)a.append(b.children[0])});
 else $$('.nesne').forEach((x,i)=>oynat(x,[{transform:'none'},{transform:'translateY(-10px)'},{transform:'none'}],{delay:i*25}));
}
function birlikTasi(){
 const a=$('[data-t=a] .birlik'),b=$('[data-t=b] .birlik');if(!a)return;
 const n=Math.min(10-a.children.length,b.children.length);
 tasi([...b.children].slice(0,n),()=>{for(let i=0;i<n;i++)a.append(b.children[0])},60);
 if(a.children.length===10)a.classList.add('tam');
}
const de=t=>{const p=$('.anlat p');if(p){p.textContent=t;soyle(t);oynat(p,[{opacity:0},{opacity:1}],{duration:220,easing:'ease'})}};
async function anlat(){
 if(B.id==='say'){
  de('Hepsini tek tek sayalım.');await bekle(900);
  const h=$$('.nesne');
  for(let i=0;i<h.length;i++){h[i].insertAdjacentHTML('beforeend',`<em>${i+1}</em>`);oynat(h[i],[{transform:'scale(1)'},{transform:'scale(1.22)'},{transform:'scale(1)'}],{duration:300});ses.tik(i);await bekle(330)}
  await bekle(250);doldur();de(`${Q.a} + ${Q.b} = ${Q.c}`);return;
 }
 if(B.id==='eksik'){
  const c=Q.a+Q.b,ad=[];let n=Q.a;
  const ilk=Math.min((10-n%10)%10,c-n);if(ilk){ad.push([n,n+ilk,'+'+ilk]);n+=ilk}
  const on=Math.floor((c-n)/10)*10;if(on){ad.push([n,n+on,'+'+on]);n+=on}
  if(c>n)ad.push([n,c,'+'+(c-n)]);
  $('.sayidogru').outerHTML=dogruCiz(ad);
  de(`${Q.a} sayısından ${c} sayısına kadar zıplayalım.`);await bekle(900);ziplat(ad.length);await bekle(ad.length*800+300);
  doldur();de(ad.length>1?`${ad.map(x=>x[2].slice(1)).join(' + ')} = ${Q.b}. Eksik sayı ${Q.b}.`:`Eksik sayı ${Q.b}.`);return;
 }
 if(B.id==='market'){$('.sahne').innerHTML=altaltaCiz();oynat($('.sahne'),[{opacity:0},{opacity:1}],{duration:250,easing:'ease'});de(`İki sayıyı toplayacağız: ${Q.a} + ${Q.b}`);await bekle(2000)}
 const u=Q.a%10+Q.b%10,e=u>=10,t=$('.tepsiler'),oa=Math.floor(Q.a/10),ob=Math.floor(Q.b/10);
 t.classList.add('vurgu');$$('.birlik').forEach(x=>x.classList.add('sec'));
 de(`Önce birlikler: ${Q.a%10} + ${Q.b%10} = ${u}`);await bekle(2100);
 birlikTasi();
 if(e){de(u>10?`10 birlik, 1 onluk eder. Birliğe ${u%10} yaz, elde var 1.`:'10 birlik, 1 onluk eder. Birliğe 0 yaz, elde var 1.');await bekle(900);yaz('bir',u%10);$('#elde').textContent='1';oynat($('#elde'),[{transform:'translate(40px,30px)',opacity:0},{transform:'none',opacity:1}]);ses.tik(4);await bekle(2300)}
 else{yaz('bir',u);ses.tik(4);await bekle(1500)}
 $$('.tepsi').forEach(x=>x.classList.toggle('sec',x.matches('.onlu,.tam')));
 const par=[oa,...(ob?[ob]:[])].join(' + ');
 de(e?`Onluklar: ${par} + elde 1 = ${oa+ob+1}`:`Onluklar: ${par} = ${oa+ob}`);await bekle(1500);onlukYaz();ses.tik(8);await bekle(1300);
 t.classList.remove('vurgu');de(`${Q.a} + ${Q.b} = ${Q.c}`);
}

function sonuc(b,t,y){
 nobet++;const n=t.d.filter(Boolean).length,s=BOLUM[(BOLUM.indexOf(b)+1)%BOLUM.length];
 app.innerHTML=`<div class="sonuc">${ik(y===3?'kupa':b.ikon,'class="buyuk"')}<h2>${y===3?'Muhteşem!':y===2?'Çok iyi gidiyorsun!':'Güzel çalıştın!'}</h2>${yildizlar(y)}<p>${SORU} sorudan ${n} doğru${y<3?'. 9 doğruda 3 yıldız.':'.'}</p>
 <div class="dugmeler">${y>1?`<button class="ana-dugme" id="sonra">${s.ad}</button><button class="kucuk" id="tekrar">Tekrar oyna</button>`:`<button class="ana-dugme" id="tekrar">Tekrar oyna</button><button class="kucuk" id="sonra">${s.ad}</button>`}<button class="kucuk" id="liste">Bölümler</button></div></div>`;
 $$('.sonuc .yildizlar img').forEach((x,i)=>oynat(x,[{transform:'scale(.2)',opacity:0},{transform:'scale(1)',opacity:x.className?.45:1}],{delay:200+i*170,duration:520}));
 oynat($('.buyuk'),[{transform:'translateY(24px) scale(.8)',opacity:0},{transform:'none',opacity:1}],{duration:560});
 ses.son();soyle(`${SORU} sorudan ${n} doğru`);
 $('#sonra').onclick=()=>basla(s.id);$('#tekrar').onclick=()=>basla(b.id);$('#liste').onclick=ana;scrollTo(0,0);
}
addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('.oyun'))ana();
 const i='1234'.indexOf(e.key);if(e.key.length===1&&i>=0&&!e.repeat){const d=$$('.secenek')[i];if(d)d.click()}
});
for(const n of [...Object.keys(NESNE),'yildiz','sepet','para','kupa'])new Image().src=`ikon/${n}.webp`;
ana();
