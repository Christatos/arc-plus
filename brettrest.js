'use strict';
/* ---------- Snowboard: alles rundherum ----------
   Steuerungshilfe, Bestzeiten, Film, Freunde. Auftraege, Skischule und Streif bleiben auf Ski und wechseln von selbst */
{const istB=()=>!!SP.F?.brett;
/* Eingaben: auf der Schiene gelten die Griffe wie am Schnee */
const li=lies;lies=function(dt){const F=SP.F;if(!F?.schiene)return li(dt);F.air=false;try{return li(dt)}finally{F.air=true}};
/* ---- Turbo fuers Flache: Knopf am Handy, Taste Y, am Controller Kreuz oder A halten ---- */
{document.head.insertAdjacentHTML('beforeend','<style>#tTurbo{width:74px;height:74px;right:calc(20px + var(--r));bottom:calc(206px + var(--u));font-size:16px;background:rgba(200,32,44,.86)!important;transition:opacity .15s}#tTurbo[hidden]{display:none}@media (max-height:480px){#tTurbo{right:calc(196px + var(--r));bottom:calc(172px + var(--u))}}</style>');
const b=document.createElement('button');b.id='tTurbo';b.textContent='Turbo';b.hidden=true;$('touch').append(b);let da=0,gesagt=false,ap=0;
b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}EIN.art='touch';TOUCH.turbo=true;b.classList.add('an')});for(const n of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(n,()=>{TOUCH.turbo=false;b.classList.remove('an')});addEventListener('blur',()=>{TOUCH.turbo=false});
const li=lies;lies=function(dt){li(dt);const F=SP.F,ok=istB()&&SP.z=='faehrt'&&!FUSS.an&&!LIFT.l&&!F.sturz;EIN.turbo=!!(ok&&(TASTE.KeyZ||TASTE.KeyY||TOUCH.turbo||PJ?.kz)&&!F.air)};
const t=takt;takt=function(dt){t(dt);const F=SP.F,ok=istB()&&SP.z=='faehrt'&&!FUSS.an&&!LIFT.l&&!F.sturz&&!F.air;if(!ok){da=0;if(!b.hidden&&!TOUCH.turbo)b.hidden=true;return}
 da=cl(da+(F.tbOk||F.tbA>.05?dt*3:-dt*1.6),0,1);const z=da>.6||TOUCH.turbo;if(b.hidden==z)b.hidden=!z;if(z&&!gesagt&&da>=1&&EIN.art=='tasten'&&!grob&&F.t>4){gesagt=true;ruf('Flach?','Y halten: Turbo')}
 if(F.hopL){TON.schlag(.10*F.hopL);rumpel(PJ,.10*F.hopL,45);F.hopL=0}
 /* der Schnee spritzt hinter dem Tail weg */if(F.tbA>.15&&F.tempo()>4){ap+=dt*(grob?60:110)*F.tbA;const v=nrm(F.v),q=[v[1],-v[0],0],L=.62,z=Math.random;while(ap>1){ap--;const s=z()-.5,k=2+3.5*z();GI.brocken([F.p[0]-v[0]*L+q[0]*s*.3,F.p[1]-v[1]*L+q[1]*s*.3,F.p[2]-v[2]*L+.05],[F.v[0]*.45+q[0]*s*3.2,F.v[1]*.45+q[1]*s*3.2,F.v[2]*.45+k*.8],.016+.05*z()**2)}}else ap=0}}
/* eigene Bestzeiten und Bestwerte */
{const l=speich.lies,s=speich.setz,k_=k=>/^(best|punkte)-/.test(k)&&(istB()||!SP.F&&BRETT.w?.sport=='brett')?k+'-brett':k;speich.lies=function(k,d){return l.call(speich,k_(k),d)};speich.setz=function(k,v){return s.call(speich,k_(k),v)}}
/* Jubel: der Ski-Flip braucht Ski */
{const f=JUBEL.flip,g=JUBEL.gut;JUBEL.flip=function(z){if(istB()){if(z)SP.ende=.5;return}return f.call(this,z)};if(g)JUBEL.gut=function(){return istB()?false:g.call(this)}}
/* Auf Ski umsteigen, solange etwas laeuft, das es am Snowboard noch nicht gibt */
let grund='',weg=false,seit=0;const aufSki=g=>{if(!istB())return;grund=g;weg=false;seit=performance.now();BRETT.sperre=true;SP.F=null;ladeSki(SP.T.rennen?wS:'fr');ruf(g=='schule'?'Skischule':'Auftrag','geht vorerst nur auf Ski')};
const zurueck=()=>{if(!grund)return;/* erst wenn es wirklich losgegangen ist: das Laden davor passiert noch im Menue */if(SP.z!='menu'&&!LADER.an)weg=true;if(!weg&&performance.now()-seit<45000)return;const G=window.GESCHICHTE;if(grund=='schule'?SCHULE.an||SCHULE.laeuft||SP.z!='menu':G?.laeuft||G?.tep||G?.lauft?.()!=null||SP.z!='menu')return;grund='';BRETT.sperre=false;SP.F=null;if(SP.T&&!LADER.an)ladeSki(wS)};
document.addEventListener('click',e=>{if(e.target.closest?.('#aSs,#exA,#gBuch [data-m]')&&istB())aufSki('auftrag')},true);
/* wer mitten im Auftrag auf der Startseite Snowboard waehlt, bricht den Auftrag ab */
BRETT.nurSki=()=>!!grund;{const sp=BRETT.sport;BRETT.sport=function(s){if(!grund||SP.z!='menu')return sp(s);const G=window.GESCHICHTE;try{if(G?.lauft?.()!=null)G.abbruch()}catch(e){}if(G?.laeuft||G?.tep)G.aus?.();grund='';BRETT.sperre=false;if(SP.z!='menu')zustand('menu');if(BRETT.w.sport!=s)return sp(s);SP.F=null;if(SP.T&&!LADER.an)ladeSki(s=='brett'?'fr':wS)}}
if(window.SCHULE?.start){const s=SCHULE.start;SCHULE.start=function(...a){aufSki('schule');return s.apply(this,a)}}
/* Fahrstil-Seite: die Vorschau dort ist fuer Ski */
{const z=zeichne;zeichne=function(dt){if(istB()&&SP.z=='menu'&&HAUS.seite=='profil'){const s=HAUS.seite;HAUS.seite='profil ';try{return z(dt)}finally{HAUS.seite=s}}return z(dt)}}
{const t=takt;takt=function(dt){t(dt);if(grund)zurueck()}}
/* ---- Steuerungshilfe ---- */
const W={'Nose Butter':'Nosepress, dabei drehen','Nose Butter mit Sprung':'Aus dem Press abspringen','Powerslide':'Tailpress, dabei drehen','Spread Eagle':'Method','Daffy':'Japan','Umdrehen':'Umdrehen auf Switch','Ski ab- und anschnallen':'Board ab- und anschnallen','Luft: Drehung':'Luft: Drehung (beim Laden ausholen)','Stärker aufkanten':'Mehr aufkanten, carven'},Z={'Ski ab, Ski an':'Board ab, Board an'},WEG=['Ski umtragen: Schulter, Rucksack','Streif: Sprung drücken','Antauchen','Lenkhilfe auf der Streif'];
$('tab').insertAdjacentHTML('beforeend','<tr data-br hidden><th scope="row">Turbo im Flachen</th><td>Kreuz oder A halten</td><td>Y halten</td><td>Knopf Turbo halten, er erscheint, wo es flach ist</td></tr><tr data-br hidden><th scope="row">Rails und Boxen</th><td>Ollie hinauf, linker Stick stellt quer, rechter Stick drückt auf Nose oder Tail</td><td>Leertaste hinauf, A / D quer, G Nose, M Tail</td><td>Sprung hinauf, Stick seitlich stellt quer</td></tr>');
let zu=null;const tab=()=>{const b=BRETT.w.sport=='brett';if(zu===b)return;zu=b;for(const r of $('tab').rows){if(r.dataset.br!=null){r.hidden=!b;continue}const h=r.cells[0],n=h.dataset.o??=h.textContent;h.textContent=b?W[n]||n:n;r.hidden=b&&WEG.includes(n);for(const c of[...r.cells].slice(1)){const o=c.dataset.o??=c.textContent;c.textContent=b?Z[o]||o:o}}};
{const z=HAUS.zeig;HAUS.zeig=function(){z.call(this);tab()};tab();const l=HILFE.liste;HILFE.liste=function(){const L=l.call(this);if(istB()&&SP.F.tbOk&&!FUSS.an&&!LIFT.l)L.unshift(['kreuz','Halten: Turbo']);return istB()?L.filter(x=>x[0]!='quadrat'||!/^Ski/.test(x[1])).map(([k,t])=>[k,t.replace('Ski ab','Board ab').replace('Ski an','Board an').replace('umtreten','drehen')]):SPLIT.an?L.map(([k,t])=>[k,t.replace(/^Ski/,'Boardhälften')]):L}}
/* ---- Film: mitschreiben, womit gefahren wurde ---- */
const kurz=()=>{const w=BRETT.w;return istB()?{b:w.b,m:w.m[w.b]?{[w.b]:w.m[w.b]}:{},f:w.f[w.b]?{[w.b]:w.f[w.b]}:{},goofy:w.goofy}:SPLIT.an?{b:w.b,m:w.m[w.b]?{[w.b]:w.m[w.b]}:{},f:w.f[w.b]?{[w.b]:w.f[w.b]}:{},goofy:w.goofy,halb:1}:null};
{const t=takt;takt=function(dt){t(dt);const A=AUFN.jetzt;if(A&&A.brett===undefined)A.brett=istB()?kurz():null};const k=FAHRTEN.kopf;FAHRTEN.kopf=r=>({...k.call(FAHRTEN,r),brett:r.brett||null});
if(window.FILM?.oeffne||typeof FILM!='undefined'&&FILM.oeffne){const o=FILM.oeffne;let alt=null;FILM.oeffne=async function(r){if(r&&!LADER.an&&SP.F&&!!r.brett!=istB()&&!SP.T?.rennen){alt=BRETT.w.sport;BRETT.sport(r.brett?'brett':'ski')}return o.call(this,r)};const z=FILM.zu;FILM.zu=function(...a){const x=z.apply(this,a);if(alt&&!FILM.offen){const s=alt;alt=null;setTimeout(()=>{if(SP.z=='menu')BRETT.sport(s)},0)}return x}}}
/* ---- Freunde: Board mitschicken und bei den anderen anziehen ---- */
if(typeof BUDDY!='undefined'){const B=BUDDY,D=new Map(),ohr=new WeakSet();let was='',letzt_=0;
 const sauber=o=>{if(!o||typeof o!='object')return null;const w=BRETT.pruef({b:o.b,m:o.m,f:o.f,goofy:o.goofy,sport:'brett'});if(o.halb===1)w.halb=1;return w};
 const nimm=(i,o)=>{if(Number.isInteger(i)&&i>=0&&i<8&&i!=B.ich)D.set(i,{w:sauber(o),key:JSON.stringify(o)||''})};
 setInterval(()=>{if(B.z!='an'){D.clear();was='';return}for(const[n,c]of B.L)if(!ohr.has(c)){ohr.add(c);c.on('data',o=>{if(o&&typeof o=='object'&&!(o instanceof ArrayBuffer)&&o.a=='g'&&o.m?.t=='brett')nimm(B.ich===0?n:o.i,o.m.w)})}const k=kurz(),s=JSON.stringify(k)+[...B.C.keys()].join();if(s!=was||++letzt_%12==0){was=s;try{B.sag({t:'brett',w:k})}catch(e){}}},1000);
 {const z=BILD.zeig;BILD.zeig=function(S,K){if(B.z=='an')for(const[i,q]of B.C){const d=D.get(i),soll=d?.w?d.key:'';if(!q.fig||!q.fig.frei)continue;const ist=q.fig.brF||'';if(ist!=soll){if(ist){q.neuF=true;q.fig.brF='';continue}try{d.w.halb?SPLIT.zieh(q.fig,d.w):BRETT.zieh(q.fig,d.w)}catch(e){}q.fig.brF=soll}}return z.call(this,S,K)}}}
}
