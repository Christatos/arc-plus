/* ---------- Startseite: ein Bild, drei Berge, vier Einstellungen, ein Knopf ----------
   Die Seiten (Start, Ski, Wetter, Steuerung) liegen in derselben Tafel. #menu[data-s] sagt, was zu sehen ist:
   haus, start, ski, wetter, hilfe, umk (Umkleide), pause, ziel */
{const TEXT={arl:'St. Anton, Lech, Warth und Sonnenkopf in echtem Gelände, mit 83 Liften und Hütten',frei:'4000 Höhenmeter: Alaska-Rippen, Riesenklippen, Kirschhaine, Dörfer, Funpark',streif:'Kitzbühel, 3,1 km mit Toren und Netzen'},
 TITEL={start:'Startplatz',ski:'Ski',wetter:'Wetter und Grafik',helf:'Ghost und Hilfe',hilfe:'Steuerung',musik:'Musik'};
window.HAUS={seite:'',px:0,py:0,d:0,t:0,
 auf(s){this.seite=s;$('hilfe').open=s=='hilfe';this.zeig();$('tafel').scrollTop=0;if(!s)$('los').focus({preventScroll:true})},
 zeig(){const z=SP.z;if(z!='menu'||UMK.an)this.seite='';const s=UMK.an?'umk':z!='menu'?z:this.seite||'haus';if($('menu').dataset.s!=s&&s!='hilfe')$('hilfe').open=false;$('menu').dataset.s=s;if(z=='menu'&&!UMK.an)$('kopf').textContent=TITEL[s]||'ARC+';
  $('cS').textContent=aufKarte()?'Auf der Karte':ORTE[wB][wT]?.[0]||'';$('cK').textContent=SKI[wS].n;this.wetter();HELF.da();
  let b=null;if(SP.T&&SP.F&&SP.berg==wB&&!SP.T.start?.frei)b=speich.lies('best-'+(wB=='frei'?'berg5-'+SP.T.nr:wB=='streif'?'streif2':wB)+'-'+wS,null);
  $('unterT').textContent=TEXT[wB]+'. Geldbörse: '+BOERSE.text()+(b?'. Deine Bestzeit: '+zt(b):'')},
 wetter(){const c=+$('neu_').value,r=wB=='streif';$('neuH').hidden=$('neusch').hidden=r;$('cW').textContent=uhrN(UHR)+', '+(r?'Rennpiste':c<5?'kein Neuschnee':c+' cm')},
 /* Der Fahrer steht von vorne im freien Teil des Bildes, auf der Sonnenseite. Ziehen dreht ihn */
 kamera(dt){const F=SP.F,p=F.p,L=SP.licht,W=innerWidth,H=innerHeight,e=$('tafel'),breit=e.offsetWidth<W*.95,haus=!this.seite,
   oben=haus&&!breit?$('unter').getBoundingClientRect().bottom+8:0,unten=breit?0:H-e.getBoundingClientRect().top,frei=Math.max(.2,(H-oben-unten)/H),
   px=breit?e.offsetWidth/W:0,py=breit?-.04:(unten-oben)/H,fov=52,tn=Math.tan(fov*Math.PI/360),d=Math.max(2.3/(2*tn*frei),1.9/(2*tn*W/H*(1-px)))*(breit?1.35:1),
   f=this.t?1-Math.exp(-dt*6):1;this.t+=dt;UMK.dr+=(PJ?.kx||0)*2.4*dt;this.px+=(px-this.px)*f;this.py+=(py-this.py)*f;this.d+=(d-this.d)*f;
  const wi=.5,s=Math.sin(F.psi+wi)*L.x+Math.cos(F.psi+wi)*L.y>=Math.sin(F.psi-wi)*L.x+Math.cos(F.psi-wi)*L.y?1:-1,a=F.psi+s*wi+UMK.dr+.16*Math.sin(this.t*.22),m=[p[0],p[1],p[2]+.95],
   x=m[0]+Math.sin(a)*this.d,y=m[1]+Math.cos(a)*this.d,z=Math.max(p[2]+.55,SP.T.hoehe(x,y)+.4);
  KA.position.set(x,y,z);KA.fov=fov;KA.updateProjectionMatrix();KA.lookAt(...m);KA.projectionMatrix.elements[8]=-this.px;KA.projectionMatrix.elements[9]=-this.py;KA.projectionMatrixInverse.copy(KA.projectionMatrix).invert()}};
$('chips').addEventListener('click',e=>{const b=e.target.closest('[data-auf]');if(b)HAUS.auf(b.dataset.auf)});
$('info').onclick=()=>HAUS.auf('hilfe');$('zurueck').onclick=()=>HAUS.auf('');
$('orte').addEventListener('click',e=>{if(e.target.closest('button'))HAUS.auf('')});
for(const i of['uhr','neu_'])$(i).addEventListener('input',()=>HAUS.wetter());
HAUS.zeig()}
