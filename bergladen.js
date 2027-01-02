/* ================= Berg laden, waehrend das Menue bedienbar bleibt =================
   Ein Berg ist viel Arbeit: der Arlberg braucht am Handy etliche Sekunden. Frueher lief das in einem Zug und so lange stand alles.
   Jetzt sind die Bau-Funktionen Generatoren (baueArlberg_, bau_, baueWege_ ...): jedes yield gibt kurz ab. LADER fuehrt sie in Haeppchen
   von rund 12 ms aus, dazwischen reagiert das Menue. Ein yield mit einem Promise wartet darauf.
   Wer in einem Berg etwas Teures dazubaut (ueber etwa 5 ms), setzt auch dort ein yield in die Schleife.
   Beim Oeffnen laedt der zuletzt gewaehlte Berg still im Hintergrund, zu sehen ist solange sein Bild (land-*.jpg).
   Tippt man auf einen Berg oder auf Losfahren, der noch nicht fertig ist, zieht ein Schweif aus Schnee mit den Prozent ueber die Landschaft.
   Diese Datei laedt als erste, noch vor three.js: auch waehrend die Skripte kommen, geht jeder Tipp im Menue schon. */

/* Generator in einem Zug ausfuehren */
const laufG=g=>{for(;;){const r=g.next();if(r.done)return r.value}};
/* wie L.map(f), gibt nach jedem Stueck ab */
function*jeG(L,f){const R=[];for(let i=0;i<L.length;i++){R.push(f(L[i],i));yield}return R}

const LADER=(()=>{const E=i=>document.getElementById(i),NAME={welt:'Freie Berge',arl:'Arlberg',loser:'Loser und Tauplitz',frei:'Freier Berg'},ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches,
 /* Skripte auf der Seite, fuer den Balken beim ersten Laden */SKRIPTE=102,
 /* Gemessen: welcher Anteil der Zeit ist nach so vielen Schritten um? Paare aus Schritt und Anteil, dazwischen gerade. Kommen viele Schritte dazu, stimmt nur die Anzeige nicht mehr ganz */
 KURVE={welt:[[0,0],[2,.104],[82,.134],[1833,.233],[2910,.27],[5835,.337],[11613,.403],[13430,.467],[15724,.537],[18626,.602],[20286,.668],[25495,.734],[28145,.802],[29186,.872],[29222,.934],[29285,1]],arl:[[0,0],[1868,.067],[10355,.134],[11114,.201],[23623,.269],[30061,.336],[33918,.403],[37757,.47],[39666,.537],[45664,.604],[48033,.671],[52411,.739],[53958,.806],[54497,.94],[54572,1]],loser:[[0,0],[202,.067],[3791,.133],[5304,.267],[15211,.333],[19269,.4],[21022,.467],[22691,.533],[24077,.6],[26214,.667],[28378,.733],[30620,.8],[30911,.867],[30951,.933],[31009,1]],frei:[[0,0],[170,.067],[351,.134],[544,.201],[741,.269],[1635,.336],[3730,.403],[5298,.47],[5891,.537],[6067,.604],[6357,.671],[6420,.739],[6480,.806],[6508,.94],[6583,1]]};
let g=null,nr=0,/* gezeigter Berg und der, fuer den g baut */b='',gb='',an=false,wart=null,mit,schritt=0,t0=0,sk=0,klar=false,start=false,erst=true,/* Prozent: Ziel und gezeigt */ziel=0,p=0,basis=0,
 wunsch=null,wunschT='',warter=[],fehler=false,auf=0,bildT=0;

/* ---------- Landschaft hinter dem Menue ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
#land{position:fixed;inset:0;overflow:hidden;pointer-events:none;transition:opacity .3s;background:#6f98cc linear-gradient(#4d7bbd,#a9c8e6 45%,#eef3f8 62%)}#land.weg{visibility:hidden}
#land i{position:absolute;inset:0;background:center/cover;opacity:0;transition:opacity .35s}#land i.an{opacity:1}#land.blass{opacity:0;transition:opacity .6s}
/* hochkant ist nur oben Platz: dort sollen die Gipfel stehen */@media (max-width:759px) and (orientation:portrait){#land i{background-size:auto 116%;background-position:50% 100%}}
#schweif{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none}#schweif.weg{display:none}
#ladS{position:fixed;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
#los.laed{background:linear-gradient(90deg,var(--rot) var(--p,0%),#8a1f30 0)}
</style>`);
E('c').insertAdjacentHTML('afterend','<div id="land" aria-hidden="true"><i></i><i></i></div><canvas id="schweif" class="weg" aria-hidden="true"></canvas><div id="ladS" role="status"></div>');
const LA=E('land'),[L1,L2]=LA.children;let oben=L1,bild='';
const landschaft=x=>{const neu=LA.classList.contains('weg');if(x!=bild||neu){bild=x;const o=neu?oben:oben==L1?L2:L1;oben=o;o.style.backgroundImage=`url(land-${x}.jpg),url(berg-${x}.jpg)`;for(const e of[L1,L2])e.classList.toggle('an',e==o)}LA.style.webkitMaskImage=LA.style.maskImage='';LA.classList.remove('weg');if(neu)LA.offsetWidth;LA.classList.remove('blass')},
 aufdecken=()=>{LA.classList.add('blass');setTimeout(()=>{if(!an)LA.classList.add('weg')},640)};

/* ---------- Der Schweif: eine Schneefahne, die ueber die Landschaft zieht. Der Kopf rueckt mit den Prozent weiter ---------- */
const C=E('schweif'),x2=C.getContext('2d'),FL=[],
 /* ein weicher Tupfen Pulverschnee */TU=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);for(const[t,a]of[[0,1],[.35,.72],[.65,.26],[1,0]])r.addColorStop(t,`rgba(255,255,255,${a})`);g.fillStyle=r;g.fillRect(0,0,64,64);return c})(),
 /* die Wolke, die der Schweif hinter sich herzieht: Lage, Seite, Groesse */WO=Array.from({length:46},(_,i)=>{const z=k=>{const x=Math.sin(i*12.9898+k*78.233)*43758.5453;return x-Math.floor(x)};return[z(1),z(2),z(3),z(4)]});let art='',tA=0,tZ=0,kx=-80,feld=null,feldT=0,W=0,H=0,dp=1,ab=0;
const eb=t=>1-(1-t)**3,kl=(x,a,z)=>x<a?a:x>z?z:x,
 /* wo zwischen Kopfzeile und Tafel Platz ist */
 platz=()=>{const e=E('tafel').getBoundingClientRect(),m=E('menu'),breit=e.width<W*.95;if(m.hidden||!e.width)return{x0:0,x1:W,y:H*.32,h:H*.3};if(breit)return{x0:e.right,x1:W,y:H*(H<480?.36:.4),h:H*.4};
  const o=m.dataset.s=='haus'?E('unter').getBoundingClientRect().bottom:0,u=e.top;return{x0:0,x1:W,y:(o+u)/2,h:Math.max(60,u-o)}},
 zeig=()=>{if(art=='da')return;tA=performance.now();kx=-80;art='da';C.classList.remove('weg');if(!bildT)bildT=requestAnimationFrame(male)},
 weg=()=>{if(art!='da')return;art='aus';tZ=performance.now();ab=kx},
 text=()=>fehler?NAME[b]+' nicht geladen':NAME[b]+' lädt ',zahl=()=>fehler?'':Math.floor(p)+' %';
function male(t){bildT=0;if(!art)return;const j=performance.now();if(W!=innerWidth||H!=innerHeight){W=innerWidth;H=innerHeight;dp=Math.min(2,devicePixelRatio||1);C.width=W*dp;feld=null}
 if(!feld||j-feldT>250){feldT=j;const f=platz();if(!feld)feld=f;else for(const k in f)feld[k]+=(f[k]-feld[k])*.5}
 const B=feld.x1-feld.x0,gr=kl(Math.min(B*.083,feld.h*.26),21,58),F=(d,k=1)=>`italic ${d} ${gr*k}px "Barlow Condensed","Arial Narrow",sans-serif`;
 /* nur der Streifen, den er braucht */const hb=Math.ceil(gr*8.5),ob=Math.round(feld.y-hb/2);if(C.height!=Math.round(hb*dp)){C.height=Math.round(hb*dp);C.style.height=hb+'px'}C.style.transform=`translateY(${ob}px)`;
 x2.setTransform(dp,0,0,dp,0,-ob*dp);x2.clearRect(0,ob,W,hb);x2.font=F(700);const T=text(),Z=zahl(),bT=x2.measureText(T).width;x2.font=F(800,1.12);const bZ=Z?x2.measureText('100 %').width:0,lang=bT+bZ+gr*2.1;
 /* Kopf: fliegt herein, rueckt mit den Prozent nach rechts, fliegt am Ende hinaus */
 const kA=feld.x0+Math.min(B-gr*.6,lang+gr*.5),kZ=Math.max(kA,feld.x1-gr*.7),soll=kA+(kZ-kA)*p/100;let u=ruhig?1:kl((j-tA)/950,0,1);
 if(art=='aus'){const q=kl((j-tZ)/620,0,1);kx=ab+(W+lang+160-ab)*q*q;if(!an&&!LA.classList.contains('weg')){/* hinter dem Schweif kommt der fertige Berg heraus */const m=`linear-gradient(97deg,transparent ${kx-lang*.7-170}px,#000 ${kx-lang*.7}px)`;LA.style.webkitMaskImage=LA.style.maskImage=m}if(q>=1){art='';C.classList.add('weg');FL.length=0;if(!an){LA.classList.add('weg','blass');LA.style.webkitMaskImage=LA.style.maskImage=''}return}}
 else kx=u<1?-80+(soll+80)*eb(u):soll;
 const s=j/1000,A=Math.min(feld.h*.13,gr*.55),l=Math.max(B*1.25,360),y=(x,ph=0,fl=1)=>{const d=kx-x;return feld.y+A*Math.sin((x-feld.x0)/l*6.283-.5)+(ruhig?0:fl*Math.min(1,d/lang)**1.4*gr*.13*Math.sin(d/gr*.55+s*3.1+ph))},
  /* Dicke: vorne rund, nach hinten duenner */dick=d=>d<=0?0:gr*.72*Math.sqrt(Math.min(1,d/(gr*.8)))*(1-.42*kl((d-lang*.55)/(lang*1.1),0,1)),hin=Math.max(-40,kx-lang*1.9),
  band=(k,ph,dy,fl)=>{x2.beginPath();const st=Math.max(7,gr*.3);let x=hin;x2.moveTo(x,y(x,ph,fl)+dy-dick(kx-x)*k);for(;x<kx-1;x+=Math.min(st,(kx-x)*.5+.6))x2.lineTo(x,y(x,ph,fl)+dy-dick(kx-x)*k);x2.lineTo(kx,y(kx,ph,fl)+dy);for(x=kx-.6;x>hin;x-=Math.min(st,(kx-x)*.9+1))x2.lineTo(x,y(x,ph,fl)+dy+dick(kx-x)*k);x2.closePath()},
  far=(f,a)=>{const G=x2.createLinearGradient(hin,0,kx,0),o=kl(1-(lang+gr)/(kx-hin||1),.02,.9);G.addColorStop(0,`rgba(${f},0)`);G.addColorStop(o*.55,`rgba(${f},${a*.45})`);G.addColorStop(o,`rgba(${f},${a})`);G.addColorStop(1,`rgba(${f},${a})`);return G};
 /* Schatten im Gelaende, Pulverwolke, fester Kern */
 x2.fillStyle=far('16,42,84',.12);band(1.05,.4,gr*.42,1);x2.fill();band(1.3,.9,gr*.36,1);x2.fill();
 {const la=lang*1.75;for(const[a,z,c,e]of WO){const q=ruhig?a:(a+s*(.10+.07*c))%1,d=q*la,x=kx-d+gr*.2,r=gr*(.5+1.35*q+.45*c)*Math.min(1,.4+q*7),oben=z<.62,o=oben?-(.35+.8*e)*gr*(.6+1.3*q):(.35+.6*e)*gr*(.7+.7*q);x2.globalAlpha=(oben?.8:.55)*Math.min(1,q*9+.3)*(1-q)**1.1;x2.drawImage(TU,x-r*1.5,y(x,z*6,1.6)+o-r,r*3,r*2)}x2.globalAlpha=1}
 x2.fillStyle=far('250,253,255',.97);band(1,0,0,1);x2.fill();
 /* Rillen wie auf einer praeparierten Piste */x2.lineWidth=1;x2.strokeStyle=far('28,79,143',.10);for(const k of[-.62,-.38,.38,.62]){x2.beginPath();for(let x=hin;x<kx-gr*.5;x+=12)x2.lineTo(x,y(x)+dick(kx-x)*k);x2.stroke()}
 /* rote Kante unten */x2.lineWidth=Math.max(2.5,gr*.10);x2.lineCap='round';x2.strokeStyle=far('200,32,43',1);x2.beginPath();for(let x=hin;x<kx-gr*.95;x+=6)x2.lineTo(x,y(x)+dick(Math.max(gr*.8,kx-x))*1.02);x2.stroke();
 /* Pulver, das vom Kopf wegstiebt */
 if(!ruhig){const v=art=='aus'||u<1?4:u>=1&&!fehler?1.4:0;for(let i=0;i<v&&FL.length<90;i++)if(Math.random()<v-i){const d=Math.random()**2*lang*.6;FL.push({x:kx-d,y:y(kx-d)+(Math.random()-.5)*dick(d+4)*2,vx:-30-120*Math.random(),vy:-46*Math.random()+8,r:.7+2.1*Math.random()**2,l:1})}
  const dt=.016;x2.fillStyle='#fff';for(let i=FL.length;i--;){const f=FL[i];f.l-=dt*1.25;if(f.l<=0){FL.splice(i,1);continue}f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=62*dt;f.vx*=.985;x2.globalAlpha=Math.min(1,f.l*1.6)*.9;x2.beginPath();x2.arc(f.x,f.y,f.r,0,6.3);x2.fill()}x2.globalAlpha=1}
 /* Schrift liegt auf der Fahne und folgt ihrer Linie */
 {let x=kx-gr*.95-bT-bZ;const S=(t,font,f,ab_)=>{x2.font=font;x2.fillStyle=f;for(const c of t){const w=x2.measureText(c).width,m=x+w/2,n=Math.atan2(y(m+3)-y(m-3),6);x2.save();x2.translate(m,y(m)+ab_);x2.rotate(n);x2.fillText(c,-w/2,0);x2.restore();x+=w}};x2.textBaseline='alphabetic';S(T,F(700),'#10233c',gr*.33);x=kx-gr*.95-bZ+(Z?bZ-(x2.font=F(800,1.12),x2.measureText(Z).width):0);if(Z)S(Z,F(800,1.12),'#c8202b',gr*.37)}
 bildT=requestAnimationFrame(male)}

/* ---------- Prozent ---------- */
const kurve=()=>{const K=KURVE[b];let i=1;while(i<K.length-1&&K[i][0]<schritt)i++;const[a,u]=K[i-1],[c,v]=K[i];return Math.min(1,u+(v-u)*(schritt-a)/(c-a))};
let gesagt=-1;const takt=()=>{if(!an){return}/* Skripte, Daten, Bau: der Reihe nach */
 ziel=!klar?Math.min(18,sk/SKRIPTE*18):wart&&wart.daten?basis+(99-basis)*.14*(1-Math.exp(-(performance.now()-wart.daten)/3500)):basis+(99-basis)*(b!='frei'&&datenNeu?.14+.86*kurve():kurve());
 if(ziel>p)p+=Math.max(.05,(ziel-p)*.16);p=Math.min(p,ziel,99);const l=E('los');l.style.setProperty('--p',p.toFixed(1)+'%');{const t=wunsch&&wunschT||'Losfahren';if(l.textContent!=t)l.textContent=t}const q=Math.floor(p/25);if(art=='da'&&q!=gesagt){gesagt=q;E('ladS').textContent=NAME[b]+' lädt, '+Math.floor(p)+' Prozent'}
 for(const f of hoerer)f(Math.floor(p));setTimeout(takt,40)};
let datenNeu=false;const hoerer=new Set();

/* ---------- Antrieb: kurze Haeppchen, dazwischen Bilder und Eingaben ---------- */
const K=new MessageChannel();let rA=0;const raf=()=>{rA=performance.now();if(an)requestAnimationFrame(raf)};
K.port1.onmessage=()=>arbeite();
const weiter=()=>{/* kam laenger kein Bild, erst eines durchlassen */if(!document.hidden&&performance.now()-rA>45){let n=nr,w=0;const f=()=>{if(w++||n!=nr)return;rA=performance.now();K.port2.postMessage(0)};requestAnimationFrame(f);setTimeout(f,70)}else K.port2.postMessage(0)};
function arbeite(){if(!g||wart)return;const n=nr,ende=performance.now()+(art=='da'?10:13);let r;
 try{do{const m=mit;mit=undefined;r=g.next(m);if(n!=nr)return;schritt++;if(r.done)break;const v=r.value;if(v&&v.then){wart=v;v.then(x=>{if(n==nr){wart=null;mit=x;weiter()}},e=>{if(n==nr)schief(e)});return}}while(performance.now()<ende&&!navigator.scheduling?.isInputPending?.())}catch(e){schief(e);return}
 if(r.done)fertig();else weiter()}
const erledigt=ok=>{const w=warter;warter=[];for(const f of w)f(ok)};
function schief(e){console.warn(e);g=null;an=false;wart=null;fehler=true;wunsch=null;const l=E('los');l.classList.remove('laed');l.textContent=NAME[b]+' nochmals laden';E('ladS').textContent=text();zeig();erledigt(false)}
function fertig(){g=null;an=false;erst=false;p=100;E('los').classList.remove('laed');E('los').textContent='Losfahren';/* das erste Bild laedt noch viel in die Grafikkarte, aufgedeckt wird danach */auf=3;erledigt(true)}

const O={get an(){return an},get klar(){return klar},get b(){return gb},get p(){return Math.floor(p)},NAME,KURVE,get schritt(){return schritt},hoerer,
 /* Berg x laden, f ist der Generator dazu. leise: ohne Schweif */
 lade(x,f,leise){nr++;const n=nr;g=f;gb=x;if(klar||!gewaehlt)b=x;wart=null;mit=undefined;schritt=0;fehler=false;gesagt=-1;auf=0;datenNeu=false;basis=erst?18:0;p=erst?Math.min(p,18):0;const lief=an;an=true;if(!lief){takt();raf()}landschaft(b);E('los').classList.add('laed');E('los').textContent='Losfahren';if(!leise||art=='da')zeig();
  if(!klar){start=true;return}/* einen Augenblick warten: vielleicht tippt er gleich noch auf einen anderen Berg */setTimeout(()=>{if(n==nr)weiter()},typeof SP!='undefined'&&SP.netz?260:0)},
 /* zurueck zu dem Berg, der noch da ist */halt(){if(!an)return;nr++;g=null;an=false;wart=null;wunsch=null;E('los').classList.remove('laed');weg();aufdecken();erledigt(false)},
 /* wartet auf Daten: der Balken geht nach der Zeit weiter */daten(q){datenNeu=true;q.daten=performance.now();return q},
 zeig(){if(an)zeig()},
 /* f tun, sobald der Berg steht. Jeder andere Tipp im Menue hebt das auf */dann(f,t=''){if(!an&&!auf){f();return}wunsch=f;wunschT=t;zeig()},
 /* wartet, bis fertig geladen ist */bis:()=>an?new Promise(j=>warter.push(j)):Promise.resolve(!fehler),
 /* deckt die Landschaft den fertigen Berg noch zu? */get deckt(){return auf>0},/* am Anfang jedes Bilds der Szene */gemalt(){if(!auf||--auf)return;const f=wunsch;wunsch=null;if(art=='da')weg();else aufdecken();f?.()},
 get wunsch(){return!!wunsch},/* 3D geht hier nicht */tot(t){an=false;g=null;nr++;art='';C.classList.add('weg');const l=E('los');l.disabled=true;l.classList.remove('laed');l.textContent=t;l.style.fontSize='18px'}};

/* ---------- Tippen, bevor alle Skripte da sind: merken und danach ausfuehren ---------- */
document.addEventListener('load',e=>{if(e.target.tagName=='SCRIPT')sk++},true);
let frueh=[];const finde=q=>q.d?document.querySelector(`#menu [data-${q.d}="${q.w}"]`):E(q.w);
document.addEventListener('click',e=>{const k=e.target.closest?.('#menu button');if(!k)return;
 if(klar){/* neuer Wunsch: der alte gilt nicht mehr */wunsch=null;return}
 e.preventDefault();e.stopImmediatePropagation();const q=k.dataset.b?{d:'b',w:k.dataset.b}:k.dataset.auf?{d:'auf',w:k.dataset.auf}:{w:k.id};if(!q.w)return;frueh=frueh.filter(o=>!!o.d!=!!q.d||o.d!=q.d);frueh.push(q);
 if(q.d=='b'){b=q.w;try{localStorage.setItem('falllinie-berg',JSON.stringify(b))}catch(x){}for(const o of k.parentNode.children)o.setAttribute('aria-pressed',o==k);landschaft(b);gewaehlt=true}if(q.d=='b'||q.w=='los'||q.w=='kleid')zeig()},true);
let gewaehlt=false;
document.addEventListener('DOMContentLoaded',()=>{klar=true;/* nur wenn das Spiel wirklich da ist */if(!window.ARC_DA)return;for(const q of frueh.sort((a,z)=>(z.d=='b')-(a.d=='b')))finde(q)?.click();frueh=[];if(start){start=false;if(an)weiter()}});
/* sofort: Bild des zuletzt gewaehlten Bergs und ein Knopf, den man druecken kann */
try{b=JSON.parse(localStorage.getItem('falllinie-berg'))}catch(e){}if(!NAME[b])b='frei';landschaft(b);for(const o of E('berge').children)o.setAttribute('aria-pressed',o.dataset.b==b);
{const l=E('los');l.disabled=false;l.textContent='Losfahren';l.classList.add('laed');an=true;takt();raf()}
return O})();
