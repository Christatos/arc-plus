'use strict';
/* ---------- Snowboards: Masse, Form, Netz, Bindung, Schuh ----------
   Gehoert zur Sportart Snowboard (brett.js Physik, bretthaltung.js Koerper, brettspiel.js Einbau). Die Ski in ausruestung.js bleiben davon unberuehrt.
   Rahmen des Boards: x rechts, y zur Nose, z hinauf, Ursprung am Belag in der Mitte zwischen den Bindungen.
   Neue Boards immer HINTEN anfuegen: gespeichert wird die Nummer */
const BRETTER=(()=>{
const MARKE='GUPF';
/* n Name, k Einsatz (fr am fs rc sp), L Laenge cm, b Mitte mm, R Taillierung m, fl Flex 1-10, pr Profil, kg Gewicht, sb Bindung nach hinten mm, ta Nose breiter als Tail mm,
   en Ende: 0 rund, 1 Swallowtail, 2 gerade (Race); p Preis (fehlt: gehoert jedem), d Muster, f Farben */
const L_=[
 {n:'Twin 156',k:'am',L:156,b:253,R:8.0,fl:5,pr:'camber',kg:2.9,sb:0,ta:0,d:'berg',f:['#17324d','#e9dfc8','#d9542b'],t:'gleich gut vorwärts und Switch, für alles'},
 {n:'Directional 158',k:'am',L:158,b:255,R:8.2,fl:6,pr:'nose',kg:3.0,sb:15,ta:6,p:430,d:'linie',f:['#e9e4d8','#1f5d57','#d8a23a'],t:'ruhiger, schwimmt leichter auf'},
 {n:'Hybrid 157',k:'am',L:157,b:254,R:7.9,fl:5,pr:'hybrid',kg:2.9,sb:5,ta:0,p:410,d:'welle',f:['#2b1f55','#d9643f','#ffd9a0'],t:'Griff unter den Füßen, verzeihende Enden'},
 {n:'Rocker 155',k:'am',L:155,b:252,R:7.7,fl:4,pr:'rocker',kg:2.8,sb:0,ta:0,p:360,d:'punkt',f:['#f1c84b','#23262b','#ffffff'],t:'dreht von selbst, wenig Kante auf Eis'},
 {n:'Camber 158',k:'am',L:158,b:253,R:8.3,fl:6,pr:'camber',kg:3.0,sb:5,ta:0,p:440,d:'strahl',f:['#8c1f2b','#f2ece0','#1b1e23'],t:'direkter Griff und viel Druck am Schwungende'},
 {n:'Directional 160',k:'fr',L:160,b:256,R:8.5,fl:7,pr:'nose',kg:3.0,sb:25,ta:10,p:560,d:'topo',f:['#17605a','#a9d6cb','#e0b04a'],t:'für Linien im Gelände, stabil bei Tempo'},
 {n:'Directional Twin 158',k:'fr',L:158,b:254,R:8.1,fl:6,pr:'camber',kg:2.9,sb:10,ta:0,p:520,d:'berg',f:['#3a4a42','#e6dcc3','#c8782e'],t:'Freeride mit Switch-Landungen'},
 {n:'Powder 155',k:'fr',L:155,b:268,R:7.8,fl:5,pr:'nose',kg:3.0,sb:40,ta:18,p:590,d:'welle',f:['#cfe6f0','#2f7fa6','#12384f'],t:'breit und kurz, surft im Tiefschnee'},
 {n:'Swallowtail 156',k:'fr',L:156,b:272,R:7.6,fl:5,pr:'nose',kg:3.2,sb:60,ta:26,en:1,p:690,d:'holz',f:['#b98a55','#3a2413','#f1e4cc'],t:'das Tail sinkt ein, die Nose bleibt oben'},
 {n:'Wide Powder 152',k:'fr',L:152,b:282,R:7.4,fl:5,pr:'rocker',kg:3.2,sb:45,ta:22,p:640,d:'block',f:['#e2622b','#f7efe0','#1d2b3a'],t:'sehr breit, bleibt fast immer oben'},
 {n:'Big Mountain 164',k:'fr',L:164,b:258,R:9.2,fl:8,pr:'camber',kg:3.2,sb:20,ta:8,p:720,d:'strahl',f:['#14161b','#c9e84a','#e7e9ec'],t:'lang und hart, für schnelle steile Hänge'},
 {n:'True Twin 154',k:'fs',L:154,b:252,R:7.8,fl:5,pr:'camber',kg:2.9,sb:0,ta:0,p:420,d:'block',f:['#e0508f','#1b1e23','#ffe27a'],t:'völlig symmetrisch für den Park'},
 {n:'Park 153',k:'fs',L:153,b:251,R:7.6,fl:4,pr:'hybrid',kg:2.8,sb:0,ta:0,p:390,d:'punkt',f:['#0f9d8a','#f4f1ea','#ff7a3c'],t:'leicht zu drehen, verzeiht Landungen'},
 {n:'Jib 149',k:'fs',L:149,b:250,R:7.2,fl:2,pr:'rocker',kg:2.6,sb:0,ta:0,p:340,d:'linie',f:['#1a1f33','#ff5d7a','#38b6ff'],t:'weich und kurz für Rails und Presses'},
 {n:'Jump 156',k:'fs',L:156,b:252,R:8.0,fl:6,pr:'camber',kg:2.9,sb:0,ta:0,p:460,d:'strahl',f:['#f4f1ea','#2b46b8','#c8202b'],t:'viel Pop, sicher bei großen Landungen'},
 {n:'Halfpipe 158',k:'fs',L:158,b:251,R:8.4,fl:7,pr:'camber',kg:2.9,sb:0,ta:0,p:480,d:'topo',f:['#22262e','#6ec1e4','#ffffff'],t:'hart und griffig für steile Wände'},
 {n:'Race 185',k:'rc',L:185,b:190,R:20,fl:9,pr:'camber',kg:4.4,sb:15,ta:8,en:2,p:980,d:'renn',f:['#c8202b','#f6f4ee','#14161b'],t:'Riesenslalom, weite Radien bei hohem Tempo'},
 {n:'Slalom 163',k:'rc',L:163,b:195,R:11,fl:8,pr:'camber',kg:3.8,sb:12,ta:6,en:2,p:890,d:'renn',f:['#1f4fa8','#f6f4ee','#ffb000'],t:'schnelle Kantenwechsel, enge Tore'},
 {n:'Carving 164',k:'rc',L:164,b:205,R:11.5,fl:8,pr:'camber',kg:3.6,sb:12,ta:4,en:2,p:760,d:'renn',f:['#14161b','#c9e84a','#f6f4ee'],t:'tiefe Schwünge auf der Piste'},
 {n:'Hardboot Allround 168',k:'rc',L:168,b:215,R:12.5,fl:7,pr:'camber',kg:3.6,sb:15,ta:6,p:720,d:'linie',f:['#f2ece0','#8c1f2b','#1b1e23'],t:'Hartschuh, auch für weichen Schnee'},
 {n:'Freeride Split 161',k:'sp',L:161,b:258,R:8.6,fl:7,pr:'nose',kg:3.4,sb:25,ta:10,p:980,d:'topo',f:['#2f3a2c','#d6b25a','#e9e4d8'],t:'für große Linien nach dem Aufstieg'},
 {n:'All-Mountain Split 158',k:'sp',L:158,b:255,R:8.2,fl:6,pr:'camber',kg:3.2,sb:10,ta:0,p:860,d:'berg',f:['#5b2a1e','#f0d9b0','#e2622b'],t:'der Vielseitige für Tour und Abfahrt'},
 {n:'Directional Split 160',k:'sp',L:160,b:256,R:8.5,fl:6,pr:'nose',kg:3.2,sb:20,ta:8,p:920,d:'strahl',f:['#e7ecef','#2f6f8f','#1b2530'],t:'läuft ruhig, hält gut am Hang'},
 {n:'Powder Split 156',k:'sp',L:156,b:270,R:7.7,fl:5,pr:'nose',kg:3.3,sb:45,ta:18,p:960,d:'welle',f:['#123c4a','#8fd3d1','#f3ead6'],t:'viel Auftrieb für tiefe Tage'},
 {n:'Freestyle Split 155',k:'sp',L:155,b:253,R:7.9,fl:5,pr:'camber',kg:3.2,sb:0,ta:0,p:880,d:'block',f:['#f4c61e','#23262b','#c8202b'],t:'verspielt, springt gern'},
 {n:'Touring Split 158 leicht',k:'sp',L:158,b:254,R:8.3,fl:6,pr:'nose',kg:2.5,sb:15,ta:6,p:1190,d:'linie',f:['#f7f5ef','#c51f33','#2b3038'],t:'am leichtesten im Aufstieg'}];
const ART={am:'All-Mountain',fr:'Freeride',fs:'Freestyle',rc:'Racing',sp:'Splitboard'},PROFIL={camber:'Camber',nose:'Camber, Nose Rocker',hybrid:'Hybrid Camber',rocker:'Rocker'};
const KANTE={camber:.775,nose:.745,hybrid:.755,rocker:.71};/* Anteil der Laenge, der bei aufgestellter Kante greift */
/* Tourenmaterial fuer das Splitboard. kg ist das Gewicht am ganzen Set, halt Steighilfe des Fells, gleit wie leicht es gleitet, zaeh wie lange es haelt, feucht wie sehr es bei warmem Schnee anstollt */
const TOUR=[
 ['fell','Felle',[{n:'Nylon',t:'greift am besten, gleitet zäh, hält ewig',kg:.62,halt:1,gleit:.70,zaeh:1,feucht:.9},{n:'Mix 70/30',p:129,t:'Mohair und Nylon, der gute Kompromiss',kg:.54,halt:.93,gleit:.86,zaeh:.8,feucht:.7},{n:'Mohair',p:179,t:'gleitet am leichtesten, rutscht früher zurück',kg:.46,halt:.85,gleit:1,zaeh:.6,feucht:.5}]],
 ['harsch','Harscheisen',[{n:'Keine',t:'reicht im Pulver',kg:0,halt:0},{n:'Harscheisen',p:119,t:'Zacken für harten Schnee und steile Querungen',kg:.42,halt:1}]],
 ['bind','Bindung',[{n:'Standard',t:'Softboot, zwei Steighilfen',kg:1.55,steif:1},{n:'Carbon leicht',p:540,t:'ein halbes Kilo weniger an den Füßen',kg:1.05,steif:1.02},{n:'Freeride steif',p:420,t:'direkter in der Abfahrt, etwas schwerer',kg:1.75,steif:1.12}]],
 ['stock','Stöcke',[{n:'Zweiteilig',t:'einfach und robust',kg:.52,schub:1},{n:'Dreiteilig Carbon',p:139,t:'leicht, verschwindet ganz am Rucksack',kg:.38,schub:1.08}]]];
/* Regler am eigenen Board: Laenge, Mitte, Winkel vorne und hinten, Standbreite, Position */
const REGLER=[['l','Länge',-6,6,' cm'],['b','Breite',-10,14,' mm'],['wv','Winkel vorne',-6,63,'°'],['wh','Winkel hinten',-21,60,'°'],['st','Standbreite',44,62,' cm'],['po','Position',-30,60,' mm']];
const grundW=B=>B.k=='rc'?{wv:54,wh:48,st:47}:B.k=='fs'?{wv:15,wh:-12,st:56}:B.k=='fr'?{wv:18,wh:3,st:54}:B.k=='sp'?{wv:18,wh:0,st:54}:{wv:15,wh:-6,st:55};
/* Board mit den eigenen Einstellungen: m = {l,b,wv,wh,st,po} */
const mitM=(i,m={})=>{const B=L_[i]||L_[0],g=grundW(B),L=B.L+(m.l||0),b=B.b+(m.b||0),kl=L/B.L;return{...B,i,L0:B.L,L,b,R:B.R*(1+(kl-1)*1.4),kg:B.kg*kl*(1+(b/B.b-1)*.8),sb:(m.po??B.sb),wv:m.wv??g.wv,wh:m.wh??g.wh,st:(m.st??g.st)/100}};
/* ---------- Form: halbe Breite und Hoehe des Belags an der Stelle y ---------- */
const FORM=new Map();
function form(B){const k=[B.L,B.b,B.R,B.sb,B.ta,B.en||0,B.pr].join();let F=FORM.get(k);if(F)return F;
 const L=B.L/100,sb=B.sb/1000,ek=L*(B.en==2?.885:KANTE[B.pr]),h2=ek/2,v=L/2+sb,h=L/2-sb,b=B.b/2000,ta=B.ta/4000,tl=L/2-h2,race=B.en==2,
  hN=race?.034:B.pr=='rocker'?.062:.056,hT=race?.010:B.en==1?.022:.05,ro=B.pr=='nose'||B.pr=='rocker'?.010:B.pr=='hybrid'?.004:0,rt=B.pr=='rocker'?.009:B.pr=='hybrid'?.004:0;
 F={L,sb,ek,h,v,h2,an(y){const u=y-sb,a=Math.abs(u),vo=u>0;let w=b+Math.min(a,h2)**2/(2*B.R)+ta*cl(u/h2,-1,1),z=0;
   if(a>h2){const s=Math.min(1,(a-h2)/tl);w*=vo?Math.pow(Math.max(0,1-s**(race?3.4:2.3)),race?.62:.56):race?Math.pow(Math.max(0,1-s**9),.4)*(1-.05*s):B.en==1?1-.16*s*s:Math.pow(Math.max(0,1-s**2.3),.56);z=(vo?hN:hT)*s**1.85}
   const r=vo?ro:rt,g=.45*h2;if(r&&a>g)z+=r*Math.min(1.6,(a-g)/(h2-g))**2;return[Math.max(.0015,w),z]}};
 if(FORM.size>40)FORM.clear();FORM.set(k,F);return F}
/* ---------- Netz ---------- seite: 0 ganzes Board, -1 linke, 1 rechte Haelfte (Splitboard im Aufstieg, eigener Ursprung in der Mitte der Haelfte) */
const GEO=new Map();
function netz(B,seite=0){const K=[B.L,B.b,B.R,B.sb,B.ta,B.en||0,B.pr,seite,B.k=='sp'?1:0].join();if(GEO.has(K))return GEO.get(K);
 const F=form(B),N=84,M=10,p=[],uv=[],I=[],halb=B.b/4000,R=[];
 for(let i=0;i<=N;i++){const s=i/N,q=mix(s,.5-.5*Math.cos(Math.PI*s),.72),y=-F.h+F.L*q,[w,z]=F.an(y),d=.0062+.0050*(1-Math.min(1,Math.abs(y-F.sb)/(F.L*.5))**2);R.push([y,w,z,d,q])}
 const kerbe=B.en==1?.15:0,yT=-F.h+.24,rand=B.k=='sp'?.0007:0,
  ort=(j,i,oben)=>{let[y,w,z,d]=R[i],a=-1,b=1;if(seite)w-=0;const t=j/M;let x=seite<0?mix(-w,-rand,t):seite>0?mix(rand,w,t):mix(-w,w,t);if(kerbe&&y<yT){const f=((yT-y)/(yT+F.h))**2.2;y+=kerbe*f*(1-Math.min(1,Math.abs(x)/w))}return[x-seite*halb,y,z+(oben?d:0),x/w]};
 const flaeche=(oben)=>{const o=p.length/3;for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const[x,y,z,u]=ort(j,i,oben);p.push(x,y,z);uv.push((oben?.0:.5)+.24+.232*u*(oben?1:-1),R[i][4])}for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=o+i*(M+1)+j,b=a+1,c=a+M+1,d=c+1;oben?I.push(a,b,c,b,d,c):I.push(a,c,b,b,c,d)}};
 flaeche(true);flaeche(false);
 for(const j of[0,M]){const o=p.length/3;for(let i=0;i<=N;i++)for(const ob of[true,false]){const[x,y,z]=ort(j,i,ob);p.push(x,y,z);uv.push(.985,ob?.75:.25)}for(let i=0;i<N;i++){const a=o+i*2,b=a+1,c=a+2,d=a+3;j?I.push(a,b,c,b,d,c):I.push(a,c,b,b,c,d)}}
 for(const i of[0,N]){const o=p.length/3;for(let j=0;j<=M;j++)for(const ob of[true,false]){const[x,y,z]=ort(j,i,ob);p.push(x,y,z);uv.push(.985,.5)}for(let j=0;j<M;j++){const a=o+j*2,b=a+1,c=a+2,d=a+3;i?I.push(a,c,b,b,c,d):I.push(a,b,c,b,d,c)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(I);g.computeVertexNormals();g.dispose=()=>{};GEO.set(K,g);return g}
/* ---------- Bild: links das Deck, rechts der Belag, ganz rechts die Wange ---------- */
const TEXB=new Map();
function bild(B,f=B.f){const K=[B.i,f.join()].join();if(TEXB.has(K))return TEXB.get(K);const c=document.createElement('canvas'),W=c.width=512,H=c.height=1536,g=c.getContext('2d'),[a,b,e]=f;let z0=B.i*97+13;const z=()=>{z0=(z0*16807+11)%2147483647;return(z0%10007)/10007};
 const muster=(x0,w,fa,fb,fc,belag)=>{g.save();g.beginPath();g.rect(x0,0,w,H);g.clip();g.fillStyle=fa;g.fillRect(x0,0,w,H);const D=belag?'block':B.d;
  if(D=='berg'){for(let k=0;k<5;k++){g.fillStyle=k%2?fc:fb;g.globalAlpha=[.95,.9,.75,.6,.5][k];g.beginPath();const y0=H*(.2+.16*k);g.moveTo(x0,H);g.lineTo(x0,y0);let x=x0;while(x<x0+w){x+=18+34*z();g.lineTo(x,y0+(z()-.5)*190)}g.lineTo(x0+w,H);g.fill()}}
  else if(D=='welle'){g.lineWidth=26;for(let k=0;k<16;k++){g.strokeStyle=k%3?fb:fc;g.globalAlpha=.9;g.beginPath();for(let x=0;x<=w;x+=8){const y=k*H/14-80+70*Math.sin(x*.016+k*.55)+26*Math.sin(x*.05+k);x?g.lineTo(x0+x,y):g.moveTo(x0,y)}g.stroke()}}
  else if(D=='topo'){g.lineWidth=5;g.strokeStyle=fb;for(const[u,v,r]of[[.3,.2,1.2],[.75,.52,1],[.25,.8,1.3]])for(let k=1;k<11;k++){g.globalAlpha=.85;g.beginPath();for(let t=0;t<=64;t++){const q=t/64*6.283,rr=(k*30+14*Math.sin(q*3+k*.4)+10*Math.sin(q*5))*r;const X=x0+u*w+Math.cos(q)*rr*.7,Y=v*H+Math.sin(q)*rr*1.3;t?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}g.fillStyle=fc;g.globalAlpha=1;g.beginPath();g.arc(x0+w*.75,H*.52,20,0,7);g.fill()}
  else if(D=='punkt'){for(let k=0;k<70;k++){g.fillStyle=z()<.7?fb:fc;g.globalAlpha=.95;g.beginPath();g.arc(x0+z()*w,z()*H,8+42*z()**2,0,7);g.fill()}}
  else if(D=='strahl'){for(let k=0;k<22;k++){const q=k/22*6.283;g.fillStyle=k%2?fb:fa;g.globalAlpha=1;g.beginPath();g.moveTo(x0+w*.5,H*.32);g.lineTo(x0+w*.5+Math.cos(q)*2200,H*.32+Math.sin(q)*2200);g.lineTo(x0+w*.5+Math.cos(q+.1428)*2200,H*.32+Math.sin(q+.1428)*2200);g.fill()}g.fillStyle=fc;g.beginPath();g.arc(x0+w*.5,H*.32,58,0,7);g.fill()}
  else if(D=='holz'){for(let k=0;k<70;k++){g.strokeStyle=k%5?fb:fc;g.globalAlpha=.10+.22*z();g.lineWidth=2+5*z();g.beginPath();const X=x0+z()*w,s=z()*9;for(let y=0;y<=H;y+=32)g.lineTo(X+10*Math.sin(y*.006+s)+5*Math.sin(y*.021+s),y);g.stroke()}g.globalAlpha=1;g.fillStyle=fb;g.fillRect(x0+w*.46,0,w*.08,H)}
  else if(D=='renn'){g.fillStyle=fb;for(const[u,v]of[[.12,.16],[.42,.05]])g.fillRect(x0+w*u,0,w*v,H);g.fillStyle=fc;g.beginPath();g.moveTo(x0,H*.12);g.lineTo(x0+w,H*.02);g.lineTo(x0+w,H*.10);g.lineTo(x0,H*.20);g.fill();g.fillRect(x0,H*.86,w,H*.05)}
  else if(D=='linie'){g.globalAlpha=1;for(let k=0;k<7;k++){g.fillStyle=k%3==1?fc:fb;g.beginPath();const u=-.5+k*.3;g.moveTo(x0+w*u,0);g.lineTo(x0+w*(u+.11),0);g.lineTo(x0+w*(u+.71),H);g.lineTo(x0+w*(u+.60),H);g.fill()}}
  else{const n=belag?5:8;for(let k=0;k<n;k++){g.globalAlpha=1;g.fillStyle=[fb,fc,fa][k%3];const y=H*k/n;g.beginPath();g.moveTo(x0,y);g.lineTo(x0+w,y+(k%2?60:-60));g.lineTo(x0+w,y+H/n*.62);g.lineTo(x0,y+H/n*.62+(k%2?-50:50));g.fill()}}
  g.globalAlpha=1;g.restore()};
 muster(0,246,a,b,e,false);muster(256,236,b,a,e,true);
 const hell=q=>{const n=parseInt(q.slice(1),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)/255};
 /* Schrift laengs. v=0 ist das Tail, die Leinwand steht dafuer auf dem Kopf (flipY) */
 const text=(x,y,t,s,fa,um)=>{g.save();g.translate(x,y);g.rotate(-Math.PI/2);g.font=`800 italic ${s}px "Barlow Condensed","Arial Narrow",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(um){g.strokeStyle=um;g.lineWidth=s*.16;g.strokeText(t,0,0)}g.fillStyle=fa;g.fillText(t,0,0);g.restore()};
 const fa=hell(a)<.5?'#ffffff':'#14161b',um=hell(a)<.5?'#14161b':'#ffffff';text(123,H*.5,MARKE,118,fa,um);text(196,H*.5,B.n.toUpperCase(),30,fa,um);text(374,H*.5,MARKE,190,hell(b)<.5?'#ffffff':'#14161b',hell(b)<.5?'#14161b':'#ffffff');
 if(B.k=='sp'){g.fillStyle='#14161b';g.fillRect(122,0,3,H);g.fillRect(373,0,3,H)}
 g.fillStyle='#d5d8dc';g.fillRect(496,0,16,H);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(TEXB.size>14){const k=TEXB.keys().next().value;TEXB.get(k).dispose();TEXB.delete(k)}TEXB.set(K,t);return t}
/* ---------- Bauteile aus Ringen: jeder Ring eine Liste von Punkten, dazu eine Farbe ---------- */
class Bau_{constructor(){this.p=[];this.c=[];this.i=[]}
 loft(R,f,zu=true,kappe=true){const n=R[0].length,o=this.p.length/3,F=Array.isArray(f)?f:R.map(()=>f);R.forEach((r,k)=>{const c=new THREE.Color(F[k]);for(const q of r){this.p.push(...q);this.c.push(c.r,c.g,c.b)}});
  for(let k=0;k<R.length-1;k++)for(let j=0;j<(zu?n:n-1);j++){const a=o+k*n+j,b=o+k*n+(j+1)%n;this.i.push(a,b,a+n,b,b+n,a+n)}
  if(kappe)for(const k of[0,R.length-1]){const m=[0,1,2].map(h=>R[k].reduce((s,q)=>s+q[h],0)/n),e=this.p.length/3,c=new THREE.Color(F[k]);this.p.push(...m);this.c.push(c.r,c.g,c.b);for(let j=0;j<n;j++){const a=o+k*n+j,b=o+k*n+(j+1)%n;k?this.i.push(a,b,e):this.i.push(b,a,e)}}return this}
 kiste(w,l,h,x,y,z,f,rx=0){const c=Math.cos(rx),s=Math.sin(rx),r=.004,P=(a,b,q)=>{const Y=b*c-q*s,Z=b*s+q*c;return[x+a,y+Y,z+Z]},R=q=>[[-w/2+r,-l/2],[w/2-r,-l/2],[w/2,-l/2+r],[w/2,l/2-r],[w/2-r,l/2],[-w/2+r,l/2],[-w/2,l/2-r],[-w/2,-l/2+r]].map(([a,b])=>P(a,b,q));return this.loft([R(-h/2),R(h/2)],f)}
 /* Riemen: Bogen quer ueber den Schuh. y Lage, hw halbe Breite, z0 Fusspunkt, zh Scheitel, b Breite des Riemens, k Neigung */
 riemen(y,hw,z0,zh,b,f,k=0,d=.005){const R=[];for(let i=0;i<=14;i++){const w=Math.PI*(i/14),x=-Math.cos(w)*hw,s=Math.sin(w)**.62,z=z0+(zh-z0)*s,n=[-Math.cos(w)*.7,0,s+.05],l=Math.hypot(...n),X=n[0]/l*d,Z=n[2]/l*d,Y=y-k*(z-z0);R.push([[x,Y-b/2,z],[x+X,Y-b/2,z+Z],[x+X,Y+b/2,z+Z],[x,Y+b/2,z]])}return this.loft(R,f)}
 fertig(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setIndex(this.i);const f=g.toNonIndexed();
  /* glatte Normalen, harte Kanten ab etwa 40 Grad */f.computeVertexNormals();const P=f.attributes.position,Nn=f.attributes.normal,M=new Map(),k=i=>Math.round(P.getX(i)*5e3)+','+Math.round(P.getY(i)*5e3)+','+Math.round(P.getZ(i)*5e3);for(let i=0;i<P.count;i++){const q=k(i);(M.get(q)||M.set(q,[]).get(q)).push(i)}const alt=Nn.array.slice();for(const l of M.values())for(const i of l){let s=[0,0,0];for(const j of l){const d=alt[i*3]*alt[j*3]+alt[i*3+1]*alt[j*3+1]+alt[i*3+2]*alt[j*3+2];if(d>.72)for(let h=0;h<3;h++)s[h]+=alt[j*3+h]}const L=Math.hypot(...s)||1;Nn.setXYZ(i,s[0]/L,s[1]/L,s[2]/L)}f.dispose=()=>{};return f}}
const FEST={},merk=(k,f)=>FEST[k]||=f(),
 /* Rahmen des Schuhs: x rechts, y zu den Zehen, z hinauf, Ursprung am Belag unter der Mitte des Fusses */
 sup=(a,b,cx,cz,y,n=22,e=2.7)=>Array.from({length:n},(_,i)=>{const w=i/n*2*Math.PI,c=Math.cos(w),s=Math.sin(w);return[cx+a*Math.sign(c)*Math.abs(c)**(2/e),y,cz-b*Math.sign(s)*Math.abs(s)**(2/e)]}),
 ob=(a,b,cy,z,n=22,e=2.3)=>Array.from({length:n},(_,i)=>{const w=i/n*2*Math.PI,c=Math.cos(w),s=Math.sin(w);return[a*Math.sign(c)*Math.abs(c)**(2/e),cy+b*Math.sign(s)*Math.abs(s)**(2/e),z]}),
 fuss=()=>merk('fuss',()=>{const G=new Bau_(),S='#d9d6cf',O='#23262b',T=[[-.139,.026,.036,.086],[-.128,.038,.034,.128],[-.100,.046,.033,.176],[-.062,.049,.033,.196],[-.022,.050,.033,.182],[.018,.050,.033,.150],[.058,.052,.033,.122],[.098,.054,.033,.103],[.136,.050,.034,.092],[.163,.038,.037,.080],[.176,.020,.044,.066]];
  G.loft(T.map(([y,w,a,b])=>sup(w,(b-a)/2,0,(a+b)/2,y)),O);G.loft(T.map(([y,w])=>sup(w+.004,.007,0,.0335,y)),S);
  G.kiste(.030,.060,.006,0,.045,.137,'#3a4048',-.42);for(let i=0;i<4;i++)G.riemen(.004+i*.022,.030,.120-i*.012,.170-i*.0165,.004,'#c9ced2',0,.002);return G.fertig()}),
 schaft=()=>merk('schaft',()=>{const G=new Bau_(),O='#23262b',K='#30353d';G.loft([[-.034,.046,.052,-.004],[.0,.048,.056,-.002],[.05,.050,.060,.0],[.10,.054,.063,.0],[.15,.058,.066,-.002],[.185,.060,.068,-.004],[.20,.057,.065,-.004]].map(([z,a,b,y])=>ob(a,b,y,z)),[O,O,O,K,K,O,O],true,false);
  G.loft([[.198,.056,.064],[.202,.050,.058],[.186,.046,.054]].map(([z,a,b])=>ob(a,b,-.004,z)),'#8a8f98',true,false);
  G.loft([.105,.112].map(z=>ob(.0155,.0155,0,z-.108,16,2).map(([x,y,q])=>[x,.066+q,.108+y])),'#c51f33');for(let i=0;i<3;i++)G.kiste(.05,.004,.004,0,.060+.002*i,.03+i*.028,'#c9ced2');return G.fertig()}),
 weich=()=>merk('weich',()=>{const G=new Bau_(),D='#1b1e23',M='#3a4048',A='#8b929b';G.kiste(.106,.236,.012,0,.018,.0195,D);G.kiste(.086,.10,.006,0,.02,.0285,M);for(const s of[-1,1])G.kiste(.008,.19,.026,s*.057,-.006,.034,D);
  /* Fersenbuegel und Highback */const bo=(r,y0,z,h,w0=.18)=>{const R=[];for(let i=0;i<=16;i++){const w=mix(Math.PI*(1+w0),Math.PI*(2-w0),i/16),x=Math.cos(w)*r,y=y0+Math.sin(w)*r;const X=Math.cos(w)*(r+.006),Y=y0+Math.sin(w)*(r+.006);R.push([[x,y,z],[X,Y,z],[X,Y,z+h],[x,y,z+h]])}return R};G.loft(bo(.060,-.080,.040,.022,.02),A);
  {const R=[];for(let k=0;k<=9;k++){const u=k/9,z=.060+.235*u,n=.150-.082*u,ne=.085*u;const L=[];for(let i=0;i<=12;i++){const w=mix(Math.PI*(1.5-n*1.9),Math.PI*(1.5+n*1.9),i/12),r=.061+.004*Math.sin(u*3);L.push([Math.cos(w)*r,-.082+Math.sin(w)*r+ne*.42,z-(i==0||i==12?0:0)])}const B=L.map(([x,y,q])=>{const d=[x,y+.082-ne*.42],l=Math.hypot(...d);return[x+d[0]/l*.007,y+d[1]/l*.007,q]}).reverse();R.push([...L,...B])}G.loft(R,[D,D,D,M,M,D,D,D,D,D])}
  G.riemen(.030,.061,.050,.176,.046,M,.55,.008);G.riemen(.128,.058,.044,.108,.034,M,.2,.007);for(const y of[.030,.128])G.kiste(.012,.030,.016,.060,y-.012,.078,A);return G.fertig()}),
 platte=()=>merk('platte',()=>{const G=new Bau_(),M='#9aa3ad',D='#1b1e23';G.kiste(.078,.20,.014,0,.02,.020,D);for(const y of[-.128,.196])G.kiste(.060,.052,.024,0,y,.034,M);const bu=(y,z,h,v)=>{const R=[];for(let i=0;i<=14;i++){const w=Math.PI*i/14,x=-Math.cos(w)*.040,q=Math.sin(w);R.push([0,1,2,3,4,5].map(k=>{const a=k/6*6.283;return[x+Math.cos(a)*.003*(1-q),y+v*q+Math.sin(a)*.003,z+h*q+Math.cos(a)*.003*q]}))}G.loft(R,'#d5d8dc')};bu(.196,.046,.030,-.012);bu(-.128,.046,.034,.012);return G.fertig()});
/* Material mit Schnee darauf, wie bei den Ski */
const matBunt=(u,r=.62,me=.05)=>AUSR.belegt(new THREE.MeshStandardMaterial({vertexColors:true,roughness:r,metalness:me}),u,{art:'bunt'}),
 matDeck=(B,u,f)=>biegbar(AUSR.belegt(new THREE.MeshStandardMaterial({map:bild(B,f),roughness:.32}),u,{art:'bild',dick:.8}));
return{L:L_,TOUR,ART,PROFIL,KANTE,REGLER,MARKE,grundW,mitM,form,netz,bild,fuss,schaft,weich,platte,matBunt,matDeck,Bau_}})();
