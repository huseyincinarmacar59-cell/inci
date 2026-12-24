import re,subprocess,sys
SRC='/home/claude/inci/moda/index.html';OUT='/home/claude/inci/moda3d/'
s=open(SRC).read()
def r(a,b,n=None):
    global s
    c=s.count(a);assert c>=1 and (n is None or c==n),(a[:90],c)
    s=s.replace(a,b)
VER=open('/home/claude/b3/ver').read().strip()
s=re.sub(r"const APPV='\d+';","const APPV='%s';"%VER,s,count=1)
r("<title>Gezgin Moda</title>","<title>Gezgin Moda 3D</title>")
i=s.index("<script>try{if(localStorage.getItem('moda-tercih')");j=s.index("</script>",i)+9;s=s[:i]+s[j:]
r('href="icon-180.png"','href="../moda/icon-180.png"');r('href="icon-192.png"','href="../moda/icon-192.png"')
r('src="logo/','src="../moda/logo/');r("'logo/tema-'","'../moda/logo/tema-'")
s=re.sub(r'href="(kosullar|gizlilik)\.html"',r'href="../moda/\1.html"',s)
r("$('#helpBtn').onclick=()=>{SND.tap();startTut()};","$('#helpBtn').onclick=()=>{SND.tap();modal(`<h2>Nasıl oynanır?</h2><p style=\"text-align:left;line-height:1.55\"><b>Yürü:</b> soldaki çubuk ya da W A S D<br><b>Etrafa bak:</b> ekranı sürükle<br><b>Zıpla:</b> ok düğmesi ya da boşluk<br><b>Araba:</b> araba düğmesi ya da F<br><b>Yapılacak iş:</b> sol üstteki kartı ve yerdeki oku takip et</p><p style=\"font-size:12px;opacity:.75\">İnsan modelleri MakeHuman (CC0). Hareketler mocap.cs.cmu.edu, NSF EIA-0196217 desteğiyle. <a href=\"KAYNAKLAR.txt\" target=\"_blank\" style=\"color:inherit\">Tüm kaynaklar</a></p><button class=\"btn gold\" data-close style=\"width:100%\">Devam</button>`)};")
r('<a class="pill glass" id="oldBtn" href="eski.html" title="Eski Moda Dünyası">Eski oyun</a>','<a class="pill glass" id="oldBtn" href="../moda/" title="2B Gezgin Moda">2D oyun</a>')
r('content="Gezgin Moda"','content="Gezgin Moda 3D"')
# kayıt: ayrı anahtar, ilk açılışta 2B'den kopya
r("const KEY='gezgin-moda-v1';","const KEY='gezgin-moda-3d-v1';try{if(!localStorage.getItem(KEY)){const o=localStorage.getItem('gezgin-moda-v1');if(o&&JSON.parse(o).name)localStorage.setItem(KEY,o)}}catch(e){}")
# bulut: bu sürüm asıl oyunun sunucu kayıtlarına yazmaz
r("function publish(force){","function publish(force){return;/* 3B deneme: asıl oyunun kayıtlarına yazma */")
r("function cloudSync(){","function cloudSync(){return;")
r("async function pullGifts(){","async function pullGifts(){return;")
r("async function pushUserSave(force){","async function pushUserSave(force){return;")
i=s.index("async function goOnline(){");j=s.index("let admOn=false",i);s=s[:i]+"async function goOnline(){if(!DB||!UID)return;renderFriendsIfOpen();listenAdmin()}\n/* ---------- yönetici duyurusu ---------- */\n"+s[j:]
i=s.index(" DB.ref('cmd/'+UID)");j=s.index(" DB.ref('ann').on(",i);s=s[:i]+s[j:]
s,n=re.subn(r"if\(CFG\.minV&&\+APPV<\+CFG\.minV",r"if(false&&CFG.minV&&+APPV<+CFG.minV",s);assert n==1
r("localStorage.removeItem(KEY);location.reload()})}\n else if(a==='resetPw')","location.reload()})}\n else if(a==='resetPw')")
i=s.index("if('serviceWorker' in navigator");j=s.index("\n",i);s=s[:i]+s[j:]
# bebek çizimi 3B
r("function doll(s){const k=s.skin","function doll(s){return window.G3&&G3.on&&!doll.raw?G3.tag(s):doll2D(s)}\nfunction doll2D(s){const k=s.skin")
# şehir görünümü
r("let view='map';","let view=window.G3&&G3.on?'sehir':'map';")
r("const NAV=[['map','map','Harita']","const NAV=[...(window.G3&&G3.on?[['sehir','pin','Şehir']]:[]),['map','map','Harita']")
r("setView(view==='ward'?'map':view)","setView(view==='ward'?NAV[0][0]:view)")
r(' <div class="view glass on" id="v-map"',' <div class="view" id="v-sehir"></div>\n <div class="view glass" id="v-map"')
r("if(view!=='map')setView('map');","setView(NAV[0][0]);")
r("const ICONS={","const ICONS={\n car:'<path d=\"M3 16v-3l2-5a2 2 0 012-1.500h10a2 2 0 012 1.500l2 5v3M3 16h18M3 16v2.500M21 16v2.500M6.500 13h.01M17.500 13h.01\"/>',")
# öğretici: 3B adımlar
r("const TSTEPS=[\n","const TSTEPS=[\n ...(window.G3&&G3.on?[{ic:'pin',t:'Artık şehrin içindesin',p:'Karakterinle İstanbul\\'da serbestçe dolaşıyorsun. Pembe etiketler iş olan yerler: yaklaş, düğmeye bas ve hazırlığa gir. Arabana binebilir, dükkânlarını meydanda açabilir, iskeleden başka şehre gidebilirsin.'},{el:'#g3map',view:'sehir',ic:'map',t:'Mini harita',p:'Buraya dokununca bütün yerlerin listesi açılır, istediğine hemen gidersin.'}]:[]),\n")
r("g=>b?`${MAGS[","g=>a?`${MAGS[")
r("${EV.e.shop?I('store')+' Dükkân':","${EV.e.sokak?I('users')+' Sokak müşterisi':EV.e.shop?I('store')+' Dükkân':")
r("if(!editMode){setTimeout(()=>startTut(),500)}","if(!editMode){if(window.G3&&G3.on){S.tutDone=1;S.g3={};save()}else setTimeout(()=>startTut(),500)}")
r("function dailyCheck(){const d=dayNum();if(S.lastDay===d)return;","function dailyCheck(){const d=dayNum();if(S.lastDay===d)return;if(window.G3&&G3.on&&!(S.g3&&S.g3.giy>1))return;")
r("const d=dayNum();if(S.name&&S.lastDay<d&&!TUT&&S.tutDone){dailyCheck()","const d=dayNum();if(S.name&&S.lastDay<d&&!TUT&&S.tutDone&&!$('#modal').classList.contains('on')&&$('#main').classList.contains('on')){dailyCheck()")
css=open(OUT+'src/style.css').read()
r("</style>\n</head>",css+"</style>\n<link rel=\"preload\" as=\"script\" href=\"motor.js?v=%s\">\n</head>"%VER)
i=s.index("<script>\n\"use strict\";");s=s[:i]+'<script>window.G3V="%s"</script><script src="motor.js?v=%s"></script>\n'%(VER,VER)+s[i:]
k=s.rindex("</script>");s=s[:k]+"\nif(window.G3&&G3.on)try{G3.init()}catch(e){console.error(e);G3.on=false;document.body.classList.remove('g3');renderHud();setView('map')}\n"+s[k:]
open(OUT+'index.html','w').write(s)
subprocess.check_call("NODE_PATH=/home/claude/b3/node_modules npx esbuild %ssrc/engine.js --bundle --minify --format=iife --target=es2020 --charset=utf8 --outfile=%smotor.js --log-level=error"%(OUT,OUT),shell=True,cwd='/home/claude/b3')
m=re.findall(r'<script>(.*?)</script>',s,re.S);open('/tmp/chk3.js','w').write(m[-1]);subprocess.check_call(['node','--check','/tmp/chk3.js'])
import os;print('v'+VER,os.path.getsize(OUT+'index.html'),os.path.getsize(OUT+'motor.js'))
