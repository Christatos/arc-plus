'use strict';
/* ---------- Ruhiges Bild und Fotos ----------
   RUHE   blendet waehrend der Fahrt alles aus, was man zum Steuern nicht braucht. Ein Knopf (Auge) bleibt, der holt alles zurueck.
   FOTO   im Stand: auch die Steuerung ist weg, die Kamera laesst sich wie im Filmstudio frei fuehren. Der Ausloeser rechnet das Bild schaerfer als am Bildschirm.
   FOTOS  legt jedes Foto in diesem Browser ab (IndexedDB) und gibt es ans Geraet weiter.
   An der Fahrt aendert hier nichts etwas: das Spiel steht waehrend des Fotografierens auf Pause */
document.body.insertAdjacentHTML('beforeend',`<style>
#bAu,#bFo{position:absolute;width:46px;height:46px;border-radius:50%;background:rgba(16,35,60,.5);display:grid;place-items:center;pointer-events:auto}#bAu[hidden],#bFo[hidden]{display:none}
/* am Handy hochkant eine eigene Zeile neben dem Kicker, oben ist links kein Platz mehr frei. Die Kamera kommt im Stand darunter dazu */#bAu{right:calc(12px + var(--r));top:calc(229px + var(--o));background:rgba(16,35,60,.62)}#bAu .zu_{display:none}body.ruhig #bAu .zu_{display:inline}
#bFo{right:calc(12px + var(--r));top:calc(282px + var(--o));background:rgba(16,35,60,.62)}#bKi{right:calc(65px + var(--r))}#tagz.auf~:is(#bFo,#bAu){display:none}
/* in einer Aufgabe steht dort der Text der Erzaehlung oder der Knopf zum Abbrechen. In der ruhigen Ansicht gibt es die Kamera auch da */body.aufgabe:not(.ruhig) #bFo{display:none}
/* hochkant: in einer Aufgabe rueckt das Auge ueber den Text, bei einer Fuehrung zur Stecknadel alles unter deren Schild */@media (max-width:759px) and (min-height:481px){body.aufgabe:not(.ruhig) #bAu{top:calc(208px + var(--o))}body:not(.aufgabe):not(.ruhig):has(#fuhr:not([hidden]):not(.ohne)) :is(#bAu,#bKi){top:calc(276px + var(--o))}body:not(.aufgabe):not(.ruhig):has(#fuhr:not([hidden]):not(.ohne)) #bFo{top:calc(329px + var(--o))}}
/* quer und am PC: das Auge in die zweite Reihe, die Kamera in die erste. So bleibt die Mitte frei fuer die Zurufe */@media (max-height:480px),(min-width:760px){#bAu{top:calc(64px + var(--o));right:calc(174px + var(--r));background:rgba(16,35,60,.5)}#bFo{top:calc(10px + var(--o));right:calc(228px + var(--r));background:rgba(16,35,60,.5)}#bKi{right:calc(228px + var(--r))}}
/* ---- Ruhig: uebrig bleiben Steuerung, Auge und im Stand die Kamera. Was ein Tippen verlangt oder in einer Aufgabe den Weg zeigt, bleibt auch. In der Skischule gilt es nicht ---- */
/* :where zaehlt nicht beim Rang, sonst kaemen die Ausnahmen darunter nicht durch */body.ruhig:not(.schule) #hud>:not(:where(#bAu,#bFo,#zeA)),body.ruhig:not(.schule) #hud>:not(:where(#bAu,#bFo,#zeA)) *{visibility:hidden!important;pointer-events:none!important}
body.ruhig.aufgabe #hud>:is(#ruf,#wzB),body.ruhig.aufgabe #hud>:is(#ruf,#wzB) *,body.ruhig #hud>#ruf.wichtig,body.ruhig #hud>#ruf.wichtig *{visibility:visible!important}
body.ruhig:not(.schule) #bAu{top:calc(10px + var(--o));right:calc(12px + var(--r));background:rgba(16,35,60,.30)}body.ruhig:not(.schule) #bAu svg{opacity:.8}
body.ruhig:not(.schule) #bFo{top:calc(10px + var(--o));right:calc(66px + var(--r));background:rgba(16,35,60,.30);display:grid}body.ruhig:not(.schule) #bFo[hidden]{display:none}body.schule #bAu{display:none}
/* ---- Fotografieren ---- */
#foto{position:fixed;inset:0;z-index:6;color:#fff;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}#foto[hidden],#foto [hidden]{display:none!important}#foto.zieht{cursor:grabbing}
#foto button{display:grid;place-items:center;border-radius:50%;color:#fff;background:rgba(9,26,52,.46);flex:none}#foto button:focus-visible,#fotos button:focus-visible{outline:3px solid #ffb000;outline-offset:2px}#foto button:disabled{opacity:.35}
#foto svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;display:block}
#foX{position:absolute;right:calc(12px + var(--r));top:calc(10px + var(--o));width:46px;height:46px}
#foT{position:absolute;left:50%;transform:translateX(-50%);top:calc(14px + var(--o));width:max-content;max-width:calc(100% - 150px - var(--l) - var(--r));padding:8px 15px;border-radius:19px;background:rgba(9,26,52,.62);font-size:15px;font-weight:600;line-height:1.3;text-align:center;opacity:0;transition:opacity .25s;pointer-events:none}#foT.da{opacity:1}
#foU{position:absolute;left:0;right:0;bottom:calc(22px + var(--u));display:flex;align-items:center;justify-content:center;gap:34px;pointer-events:none}#foU>*{pointer-events:auto}
#foto #foA{width:76px;height:76px;background:rgba(255,255,255,.28);border:3px solid #fff;padding:0}#foA i{width:58px;height:58px;border-radius:50%;background:#fff;transition:transform .1s}#foA:active i{transform:scale(.9)}#foA:disabled i{opacity:.6}
#foB,#foM{width:54px;height:54px}#foto #foB{border-radius:12px;overflow:hidden;background:rgba(9,26,52,.46) center/cover}#foto #foB.voll{box-shadow:0 0 0 2px #fff}#foB.voll svg{display:none}
#foX,#foU{transition:opacity .2s}#foto:is(.leer,.zieht) :is(#foX,#foU){opacity:0;pointer-events:none}#foto:is(.leer,.zieht) #foU>*{pointer-events:none}
#foW{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}#foW.blitz{animation:foBlitz .38s ease-out}@keyframes foBlitz{0%{opacity:.95}100%{opacity:0}}@media (prefers-reduced-motion:reduce){#foW.blitz{animation:foBlitz .2s linear!important}}
/* quer: am rechten Rand, dort liegt der Daumen */@media (max-height:480px) and (orientation:landscape){#foU{left:auto;right:calc(18px + var(--r));top:calc(62px + var(--o));bottom:calc(12px + var(--u));flex-direction:column-reverse;gap:18px}}
/* ---- Meine Fotos ---- */
#fotos{position:fixed;inset:0;z-index:8;background:#f2f6fa;color:var(--ink);overflow-y:auto;-webkit-overflow-scrolling:touch;padding:calc(14px + var(--o)) calc(16px + var(--r)) calc(20px + var(--u)) calc(16px + var(--l))}#fotos[hidden],#fotos [hidden]{display:none!important}#fotos>div{max-width:960px;margin:auto}
#fotos header{display:flex;align-items:center;gap:12px;margin-bottom:6px}#fotos h1{flex:1;margin:0;font:700 34px/1 "Barlow Condensed",sans-serif}#fotos header button{width:44px;height:44px;border-radius:50%;background:var(--eis);display:grid;place-items:center}#fotos svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}#fotos p{margin:6px 0 12px;font-size:15px;line-height:1.4;max-width:60ch}
#foL{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(30%,170px),1fr));gap:6px}#foL button{aspect-ratio:3/4;border-radius:8px;background:#d3e0ec center/cover}
.foR{display:flex;gap:6px;margin:8px 0 10px}#fahrten .foR button,#fotos .foR button{flex:1;min-height:44px;border-radius:9px;background:var(--eis);font-weight:600;font-size:15px}#fahrten .foR [aria-pressed=true],#fotos .foR [aria-pressed=true]{background:var(--blau);color:#fff}
#foG{position:fixed;inset:0;z-index:9;background:#0b1728;color:#fff;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:10px;padding:calc(12px + var(--o)) calc(14px + var(--r)) calc(14px + var(--u)) calc(14px + var(--l))}#foG[hidden],#foG [hidden]{display:none!important}
#foG>div:first-child{position:relative;min-height:0}#foG img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;-webkit-touch-callout:default;user-select:auto;-webkit-user-select:auto}#foG p{margin:0 0 9px;text-align:center;font-size:15px;line-height:1.35}
#foK{display:flex;gap:7px;width:min(560px,100%);margin:auto}#foK button{flex:1 1 0;min-width:0;min-height:48px;padding:0 6px;border-radius:10px;background:rgba(255,255,255,.14);color:#fff;font-weight:600;line-height:1.15}#foK .rot{background:var(--rot)}#foK button:focus-visible{outline:3px solid #ffb000;outline-offset:2px}
@media (max-height:480px){#foG{grid-template-rows:none;grid-template-columns:minmax(0,1fr) 190px}#foG>div:last-child{align-self:center}#foK{flex-direction:column}#foK button{flex:none}}
</style>
<div id="foto" role="dialog" aria-label="Fotografieren" hidden><div id="foT" role="status"></div><button id="foX" aria-label="Zurück zur Fahrt"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
<div id="foU"><button id="foB" aria-label="Meine Fotos"><svg viewBox="0 0 24 24"><rect x="3.500" y="5" width="17" height="14" rx="2"/><path d="M4 16l4.500-4.500 4 4 3-3L20 17"/><circle cx="15.500" cy="9.500" r="1.200"/></svg></button><button id="foA" aria-label="Foto machen"><i></i></button><button id="foM" aria-label="Fahrer wieder in die Mitte" title="Fahrer wieder in die Mitte"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5.500"/><path d="M12 2.500v4M12 17.500v4M2.500 12h4M17.500 12h4"/></svg></button></div><div id="foW"></div></div>
<div id="fotos" hidden><div><header><h1>Meine Fotos</h1><button id="foZ" aria-label="Schließen"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button></header><div class="foR" id="foR"><button data-r="fahrten" aria-pressed="false">Fahrten</button><button aria-pressed="true">Fotos</button></div><p id="foI"></p><div id="foL"></div></div></div>
<div id="foG" role="dialog" aria-label="Foto" hidden><div><img alt=""></div><div><p role="status"></p><div id="foK"><button data-k="zu">Zurück</button><button data-k="weg">Löschen</button><button data-k="teil">Teilen</button><button data-k="sich" class="rot">Sichern</button></div></div></div>`);
$('hud').insertAdjacentHTML('beforeend','<button id="bAu"><svg viewBox="0 0 24 24"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="2.800"/><path class="zu_" d="M4.500 19.500l15-15"/></svg></button><button id="bFo" aria-label="Foto machen" hidden><svg viewBox="0 0 24 24"><path d="M4 7.500h3.500L9 5h6l1.500 2.500H20a1.500 1.500 0 011.500 1.500v9a1.500 1.500 0 01-1.500 1.500H4A1.500 1.500 0 012.500 18V9A1.500 1.500 0 014 7.500z"/><circle cx="12" cy="13" r="3.600"/></svg></button>');

/* ================= Ruhiges Bild ================= */
const RUHE={an:!!speich.lies('ruhig',false),zeig(){document.body.classList.toggle('ruhig',this.an);$('bAu').setAttribute('aria-label',this.an?'Anzeigen einblenden':'Anzeigen ausblenden')},
 um(){this.an=!this.an;speich.setz('ruhig',this.an);this.zeig();if(this.an){TAGZ.weg();if(KARTE.gross)$('karte').click()}}};
RUHE.zeig();$('bAu').onclick=()=>{$('bAu').blur();RUHE.um()};
/* Das Zaehlen vor einem gemeinsamen Start sieht man immer, und auch, wenn nach einem Tippen erst etwas geladen wird */
{const r=ruf;ruf=function(t,k){$('ruf').classList.toggle('wichtig',/^([1-3]|Los!|Verbindung fehlt)$/.test(t)||/wird vorbereitet|^Gleich geht es los/.test(k||''));return r(t,k)}}

/* ================= Ablage ================= */
const FOTOS=(()=>{const ua=navigator.userAgent,APFEL=/iPad|iPhone|iPod/.test(ua)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1,CLAUDE=/(^|\.)(claude\.ai|claude\.com|claudeusercontent\.com)$/.test(location.hostname);
 let L=null,db=null,geht=true,dl,wahl=null,url='',frag=false,von='',ref=null;const U=[];
 const auf=()=>db||=new Promise((ja,nein)=>{let q;try{q=indexedDB.open('arcplus-fotos',1)}catch(e){nein(e);return}q.onupgradeneeded=()=>{const d=q.result;d.createObjectStore('kopf',{keyPath:'id'});d.createObjectStore('daten',{keyPath:'id'})};q.onsuccess=()=>ja(q.result);q.onerror=()=>nein(q.error);q.onblocked=()=>nein(Error('blockiert'))}),
 tu=async(art,f)=>{const t=(await auf()).transaction(['kopf','daten'],art),r=f(t.objectStore('kopf'),t.objectStore('daten'));return new Promise((ja,nein)=>{t.oncomplete=()=>ja(r?.result);t.onerror=t.onabort=()=>nein(t.error||Error('Speicher'))})},
 laden=async()=>{if(L)return L;let a=[];try{a=await tu('readonly',k=>k.getAll())||[]}catch(e){geht=false}L||=a.sort((x,y)=>y.datum-x.datum);return L},
 bildB=x=>new Blob([x],{type:'image/jpeg'}),
 /* kleines Bild fuer die Uebersicht */klein=async c=>{const k=document.createElement('canvas'),f=360/Math.min(c.width,c.height);k.width=Math.round(c.width*f);k.height=Math.round(c.height*f);const g=k.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,k.width,k.height);return(await new Promise(j=>k.toBlob(j,'image/jpeg',.82))).arrayBuffer()},
 name=r=>{const d=new Date(r.datum),z=n=>String(n).padStart(2,'0');return`AlpX ${(r.ort||'Foto').replace(/[^\p{L}\p{N} _-]/gu,' ').replace(/ +/g,' ').trim()} ${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())} ${z(d.getHours())}-${z(d.getMinutes())}-${z(d.getSeconds())}.jpg`},
 datei=(b,n)=>{try{return new File([b],n,{type:b.type})}catch(e){return null}},teilbar=(b,n)=>{const f=datei(b,n);try{return f&&navigator.canShare?.({files:[f]})?f:null}catch(e){return null}},
 claude=async()=>dl===undefined?dl=await Promise.race([Promise.resolve().then(()=>window.claude?.use?.('downloads')??null).catch(()=>null),new Promise(j=>setTimeout(()=>j(undefined),4000))]):dl,
 /* in die Downloads, ohne zu fragen. Am iPhone kaeme davon nichts in die Fotos, dort geht es ueber Teilen */
 ab=(b,n)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.style.display='none';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)},
 /* ans Geraet geben. Liefert den Satz dazu */
 sichern=async(b,n)=>{if(CLAUDE||window.claude){const d=await claude();if(!d)return'Sichern geht hier nur, wenn du in Claude angemeldet bist.';try{await d.save({filename:n,data:b});return'Gesichert.'}catch(e){return{declined:'Nicht gesichert.',host_unavailable:'Diese App kann keine Dateien sichern. Öffne AlpX Freeride im Browser.',too_large:'Zu groß für diese App.',rate_limited:'Bitte kurz warten und nochmals tippen.'}[e?.code]||'Sichern geht hier nicht. Öffne AlpX Freeride im Browser.'}}
  const f=APFEL&&teilbar(b,n);if(f){try{await navigator.share({files:[f]});return'Gesichert.'}catch(e){if(e?.name=='AbortError')return'Nicht gesichert.'}}ab(b,n);return'Liegt jetzt in deinen Downloads.'},
 /* neues Foto: c ist die Zeichenflaeche, b das fertige Bild */
 dazu=async(c,b,o)=>{await laden();const r={id:'b'+Date.now(),datum:o.datum||Date.now(),ort:o.ort||'',berg:o.berg||'',w:c.width,h:c.height,n:b.size,k:await klein(c)};let ok=true;try{const d=await b.arrayBuffer();await tu('readwrite',(x,y)=>{x.put(r);y.put({id:r.id,d})})}catch(e){ok=false;/* gesperrt oder voll: bis zum Schliessen bleibt es wenigstens hier */r.b=b}L.unshift(r);return{r,ok}},
 hol=async r=>r.b||bildB((await tu('readonly',(x,y)=>y.get(r.id))).d),
 weg=async r=>{if(!r.b)await tu('readwrite',(x,y)=>{x.delete(r.id);y.delete(r.id)});L=L.filter(x=>x!=r)},
 wann=d=>new Date(d).toLocaleDateString('de-AT',{day:'numeric',month:'long'})+', '+new Date(d).toLocaleTimeString('de-AT',{hour:'2-digit',minute:'2-digit'}),
 leer=()=>{for(const u of U)URL.revokeObjectURL(u);U.length=0},
 male=()=>{leer();$('foI').textContent=(L.length?'':'Noch kein Foto. Bleib auf dem Berg stehen und tippe auf die Kamera. ')+(geht?'Fotos bleiben auf diesem Gerät in diesem Browser'+(L.length?', bis du sie löschst.':'.'):'Speichern ist in diesem Browser gesperrt. Fotos gehen beim Schließen verloren, sichere sie vorher.');
  $('foL').replaceChildren(...L.map((r,i)=>{const b=document.createElement('button'),u=URL.createObjectURL(bildB(r.k));U.push(u);b.dataset.i=i;b.style.backgroundImage=`url(${u})`;b.setAttribute('aria-label',`${r.ort||'Foto'}, ${wann(r.datum)}`);return b}))},
 satz=t=>$('foG').querySelector('p').textContent=t,
 gross=async r=>{let b;try{b=await hol(r)}catch(e){return}wahl={r,b};frag=false;URL.revokeObjectURL(url);url=URL.createObjectURL(b);const G=$('foG'),i=G.querySelector('img');i.src=url;i.alt=`Foto, ${r.ort}`;satz(`${r.ort?r.ort+', ':''}${wann(r.datum)}, ${r.w} × ${r.h}`);G.querySelector('[data-k=weg]').textContent='Löschen';G.querySelector('[data-k=sich]').textContent=APFEL&&!CLAUDE?'In Fotos sichern':'Sichern';/* am iPhone ist Sichern schon das Teilen-Menue */G.querySelector('[data-k=teil]').hidden=APFEL||!teilbar(b,name(r));G.hidden=false;G.querySelector('[data-k=zu]').focus({preventScroll:true})},
 grossZu=()=>{$('foG').hidden=true;$('foG').querySelector('img').removeAttribute('src');wahl=null};
 const O={laden,dazu,sichern,name,get offen(){return!$('fotos').hidden||!$('foG').hidden},get L(){return L},
  /* gleich nach dem Ausloesen ans Geraet, wo das ohne Rueckfrage geht */gleich(b,n){if(APFEL||CLAUDE||window.claude||window.top!==window)return false;ab(b,n);return true},
  async auf(w=''){von=w;ref=document.activeElement;await laden();$('foR').hidden=w=='foto';$('fotos').hidden=false;$('fotos').scrollTop=0;male();$('foZ').focus({preventScroll:true})},
  zu(){grossZu();$('fotos').hidden=true;leer();FOTO.daumen();if(ref?.isConnected)ref.focus({preventScroll:true})}};
 $('foZ').onclick=()=>O.zu();$('foL').onclick=e=>{const b=e.target.closest('button');if(b)gross(L[+b.dataset.i])};
 $('foK').onclick=async e=>{const k=e.target.closest('button')?.dataset.k,x=wahl;if(!k||!x)return;if(k=='zu')grossZu();
  else if(k=='weg'){if(!frag){frag=true;e.target.textContent='Wirklich löschen?';return}try{await weg(x.r)}catch(q){satz('Löschen geht gerade nicht.');return}grossZu();male()}
  else if(k=='teil'){const f=teilbar(x.b,name(x.r));if(f)navigator.share({files:[f]}).catch(()=>{})}
  else if(k=='sich')satz(await sichern(x.b,name(x.r)))};
 /* dieselben zwei Reiter bei den Fahrten */
 {const r=$('foR').cloneNode(true);r.id='faR';r.children[0].setAttribute('aria-pressed',true);r.children[1].setAttribute('aria-pressed',false);$('faT').before(r);r.children[1].onclick=()=>{$('fahrten').hidden=true;O.auf()};$('foR').children[0].onclick=()=>{O.zu();FILM.liste()}}
 addEventListener('keydown',e=>{if(!O.offen)return;e.stopImmediatePropagation();if(e.key!='Escape')return;if(!$('foG').hidden)grossZu();else O.zu()},true);
 return O})();

/* ================= Fotografieren ================= */
const FOTO=(()=>{const V3=THREE.Vector3,c=$('foto'),m=new V3(),q0=new THREE.Quaternion(),p0=new V3(),
 /* w, h: Richtung und Hoehe der Kamera; a: Abstand; x, y, z: Mitte, bezogen auf den Fahrer. Z ist das Ziel, S laeuft weich nach */Z={w:0,h:.2,a:5,x:0,y:0,z:.95},S={...Z},K=Object.keys(Z);
 let an=false,selbst=false,ein=1,f0=50,sagT=0,baut=false,du='',still=0,lp=null;
 const hoch=()=>KA.aspect<1,sicht=()=>hoch()?56:46,wi=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a)),
 sag=(t,s=3)=>{$('foT').textContent=t;$('foT').classList.add('da');sagT=s},
 /* steht er, und ist gerade nichts anderes los? */
 darf=()=>{const F=SP.F;return SP.z=='faehrt'&&!!F&&SP.bereit&&!LIFT.l&&!F.air&&!(F.sturz>0)&&!F.fertig&&(!FUSS.an||FUSS.an=='geh')&&!window.SCHULE?.an&&!window.EINK?.offen&&!window.LADEN?.offen&&!AUS.offen&&!FILM.offen&&!window.STUDIO?.offen&&!/\b(tour|vorfilm|raum)\b/.test(document.body.className)},
 boden=(x,y)=>SP.T.hoehe(x,y)+.35,
 /* Kamera fuer den Stand s. Unter den Schnee geht sie nicht: dann hebt sich der Winkel, und der Finger greift sofort wieder */
 stell=s=>{const p=SP.F.p,x=p[0]+s.x,y=p[1]+s.y,z=p[2]+s.z;for(let i=0;i<4;i++){const k=Math.cos(s.h)*s.a,X=x+Math.sin(s.w)*k,Y=y+Math.cos(s.w)*k,g=boden(X,Y),h=z+Math.sin(s.h)*s.a;if(h>=g-.01||i==3){KA.position.set(X,Y,Math.max(h,g));break}s.h=Math.asin(cl((g-z)/s.a,-1,.995))}KA.lookAt(m.set(x,y,z))},
 mitte=()=>{/* hoechstens so weit weg, wie der Berg rundherum fein gezeichnet ist */const p=SP.F.p,l=Math.hypot(Z.x,Z.y);if(l>60){Z.x*=60/l;Z.y*=60/l}Z.z=cl(Z.z,SP.T.hoehe(p[0]+Z.x,p[1]+Z.y)-p[2]+.1,SP.T.hoehe(p[0]+Z.x,p[1]+Z.y)-p[2]+40)},
 verschoben=()=>Math.hypot(Z.x,Z.y,Z.z-.95)>.05;
 const O={get an(){return an},Z,S,darf,
  auf(){if(an||!darf())return;const F=SP.F,p=F.p;/* er bleibt stehen, wo er ist */if(!FUSS.an){F.v=[0,0,0];if(!F.wartet)F.steht=true}SP.rp=null;
   /* die Kamera beginnt dort, wo sie gerade ist, und der Fahrer bleibt gleich gross */f0=KA.fov;p0.copy(KA.position);q0.copy(KA.quaternion);const x=p0.x-p[0],y=p0.y-p[1],z=p0.z-p[2]-.95,l=Math.hypot(x,y,z);Object.assign(Z,{x:0,y:0,z:.95});if(KAM.ego||l<1.3){const r=KAM.ri;Z.w=Math.atan2(-r[0],-r[1]);Z.h=.2;Z.a=5}else{Z.w=Math.atan2(x,y);Z.h=Math.asin(cl(z/l,-.9,.99));Z.a=cl(l*Math.tan(f0*RAD/2)/Math.tan(sicht()*RAD/2),2,16)}Object.assign(S,Z);
   an=selbst=true;try{zustand('pause')}finally{selbst=false}$('menu').hidden=true;c.hidden=false;c.classList.remove('leer','zieht');KAM.ego=false;KAM.bl=null;ein=0;MAUS.x=MAUS.y=0;DRUCK.pause=DRUCK.neu=0;O.daumen();O.bild();
   const n=+speich.lies('fotohinweis',0)||0;$('foT').classList.remove('da');sagT=0;if(n<3){speich.setz('fotohinweis',n+1);sag(grob||EIN.art=='touch'?'Ein Finger dreht. Zwei Finger zoomen und verschieben.':'Ziehen dreht, Mausrad zoomt, rechte Maustaste verschiebt.',6)}},
  /* weiter: jemand anderer schaltet um, etwa Freunde */zu(weiter){if(!an||baut)return;an=false;P.clear();c.hidden=true;KA.near=.15;MAUS.x=MAUS.y=0;DRUCK.pause=DRUCK.neu=0;
   /* weich zurueck hinter den Fahrer, wie beim Wechsel der Perspektive */try{KAM.lp=KAM.bildlage();KAM.av='foto'}catch(e){KAM.erst=true}if(weiter!==true)zustand('faehrt')},
  bild(){const v=verschoben();if($('foM').disabled==v)$('foM').disabled=!v},
  daumen(){FOTOS.laden().then(L=>{const r=L[0],b=$('foB'),id=r?r.id:'';if(b.dataset.id==id)return;b.dataset.id=id;URL.revokeObjectURL(du);du=r?URL.createObjectURL(new Blob([r.k],{type:'image/jpeg'})):'';b.style.backgroundImage=r?`url(${du})`:'';b.classList.toggle('voll',!!r)})},
  dreh(x,y){Z.w+=x*.007;Z.h=cl(Z.h+y*.005,-1.1,1.5)},naeher(f){Z.a=cl(Z.a*f,1.1,60)},
  /* um so viele Bildpunkte mit dem Finger mit, gemessen in der Tiefe der Mitte */schieb(x,y){const s=2*Math.tan(KA.fov*RAD/2)*S.a/innerHeight,e=KA.matrix.elements;KA.updateMatrix();for(let i=0;i<3;i++)Z['xyz'[i]]+=(-e[i]*x+e[4+i]*y)*s;mitte();O.bild()},
  zurueck(){Object.assign(Z,{x:0,y:0,z:.95,a:cl(Z.a,2.5,9)});O.bild()},
  tipp(){c.classList.toggle('leer')},
  kamera(dt){KAM.ego=false;const k=1-Math.exp(-dt*16);for(const n of K)S[n]+=(n=='w'?wi(S.w,Z.w):Z[n]-S[n])*k;const h=S.h;stell(S);/* am Boden angestossen: das Ziel bleibt dort */if(S.h>h+1e-4&&Z.h<S.h)Z.h=S.h;KA.fov=sicht();
   if(ein<1){ein=Math.min(1,ein+dt/.55);const q=sm(0,1,ein);KA.position.lerpVectors(p0,KA.position,q);KA.quaternion.slerpQuaternions(q0,KA.quaternion,q);KA.fov=mix(f0,KA.fov,q)}
   KA.near=S.a<2.5?.07:.15;KA.updateProjectionMatrix();KA.updateMatrix();KAM.pos.copy(KA.position);KAM.ziel.copy(m);if(sagT>0&&(sagT-=dt)<=0)$('foT').classList.remove('da')},
  /* Tasten und Controller, solange fotografiert wird */bedien(){if(FOTOS.offen){if(PJ?.kreis||DRUCK.pause)FOTOS.zu()}else if(DRUCK.pause||PJ?.kreis){O.zu();return}else if(PJ){if(PJ.kx||PJ.ky)O.dreh(PJ.kx*5,-PJ.ky*4);if(PJ.x||PJ.y)O.schieb(-PJ.x*6,PJ.y*6);const d=(PJ.kante||0)-(PJ.g?.buttons[7]?.value||0);if(Math.abs(d)>.08)O.naeher(Math.exp(d*.025));if(PJ.kreuz)O.mach();if(PJ.dreieck)O.zurueck()}DRUCK.neu=DRUCK.pause=DRUCK.air=DRUCK.ski=DRUCK.trag=0},
  /* ---- Ausloesen ---- Das Bild hat den Ausschnitt des Bildschirms, aber mehr Bildpunkte */
  async mach(){if(!an||baut||FOTOS.offen)return;baut=true;$('foA').disabled=true;const W=innerWidth,H=innerHeight,lang=Math.max(W,H),mx=R3.capabilities.maxTextureSize,L=cl(Math.round(lang*(devicePixelRatio||1)),1920,grob?2240:2560);let f=Math.min(L,mx)/lang;const w=Math.round(W*f),h=Math.round(H*f);
   /* die einfache Stufe glaettet keine Kanten: etwas groesser zeichnen und verkleinern */const g=GRAFIK.stufe<2?Math.min(grob?1.25:1.5,mx/Math.max(w,h)):1,bw=Math.round(w*g),bh=Math.round(h*g),a=document.createElement('canvas');a.width=w;a.height=h;let b=null;
   try{R3.setPixelRatio(1);R3.setSize(bw,bh,false);KA.aspect=bw/bh;KA.updateProjectionMatrix();for(const s of[GI,FLO,KORN])s.m.material.uniforms.h.value=bh*.9;KA.updateMatrixWorld();BILD.zeig(SZ,KA);const x=a.getContext('2d',{alpha:false});x.imageSmoothingQuality='high';x.drawImage(R3.domElement,0,0,w,h)}catch(e){console.warn(e);a.width=0}
   mass();KA.updateMatrixWorld();BILD.zeig(SZ,KA);const bl=$('foW');bl.classList.remove('blitz');void bl.offsetWidth;bl.classList.add('blitz');
   try{b=a.width&&await new Promise(j=>a.toBlob(j,'image/jpeg',.94));if(!b)throw Error('leer');const o={datum:Date.now(),ort:SP.T.ort_name?.()||LADER.NAME[SP.berg],berg:SP.berg},/* gleich, solange der Browser den Fingertipp noch gelten laesst */d=FOTOS.gleich(b,FOTOS.name(o)),{ok}=await FOTOS.dazu(a,b,o);O.daumen();sag(ok?d?'Gespeichert in Downloads und „Meine\u00a0Fotos“':'Gespeichert unter „Meine\u00a0Fotos“':d?'In deinen Downloads gespeichert':'Speicher gesperrt oder voll. Tippe unten links und sichere das Foto.',ok?2.6:6)}catch(e){console.warn(e);sag('Das Foto ist nicht gelungen. Bitte noch einmal.')}
   baut=false;$('foA').disabled=false}};
 /* ---- Finger und Maus: ein Finger dreht, zwei zoomen und verschieben, tippen blendet die Knoepfe aus ---- */
 const P=new Map();let d0=0,dA=0,m0=null,mA=null,weg=0,zwei=false,sch=false,zo=false;const lage=()=>{const[a,b]=[...P.values()];return[Math.max(12,Math.hypot(a[0]-b[0],a[1]-b[1])),(a[0]+b[0])/2,(a[1]+b[1])/2]};
 c.addEventListener('pointerdown',e=>{if(e.target!=c)return;EIN.art=e.pointerType=='mouse'?'tasten':'touch';P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size==1){weg=0;zwei=sch=zo=false}else zwei=true;m0=null;try{c.setPointerCapture(e.pointerId)}catch(_){}});
 c.addEventListener('pointermove',e=>{const a=P.get(e.pointerId);if(!a)return;const x=e.clientX-a[0],y=e.clientY-a[1];a[0]=e.clientX;a[1]=e.clientY;weg+=Math.abs(x)+Math.abs(y);if(weg>8){c.classList.add('zieht');if(sagT>.4&&weg>60)sagT=.4}
  if(P.size==1){if(zwei)return;/* der zweite Finger ist gerade weg: nicht noch schnell drehen */if(e.shiftKey||e.buttons&6)O.schieb(x,y);else O.dreh(x,y);return}if(P.size>2)return;
  const[d,X,Y]=lage();if(!m0){m0=mA=[X,Y];d0=dA=d;return}/* beides zugleich moeglich, jedes erst ab einer deutlichen Bewegung */if(!zo&&Math.abs(d/dA-1)>.06){zo=true;d0=d}if(!sch&&Math.hypot(X-mA[0],Y-mA[1])>9){sch=true;m0=[X,Y]}if(zo)O.naeher(d0/d);if(sch)O.schieb(X-m0[0],Y-m0[1]);d0=d;if(sch)m0=[X,Y]});
 const los_=e=>{if(!P.delete(e.pointerId))return;m0=null;if(P.size)return;c.classList.remove('zieht');if(weg<8&&!zwei&&e.type=='pointerup'&&e.button<1)O.tipp()};c.addEventListener('pointerup',los_);c.addEventListener('pointercancel',los_);
 c.addEventListener('wheel',e=>{if(e.target==c){e.preventDefault();O.naeher(Math.exp(cl(e.deltaY,-160,160)*.0014))}},{passive:false});
 $('foX').onclick=()=>O.zu();$('foA').onclick=()=>O.mach();$('foM').onclick=()=>O.zurueck();$('foB').onclick=()=>{$('foB').blur();FOTOS.auf('foto')};$('bFo').onclick=()=>{$('bFo').blur();O.auf()};
 addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.matches?.('input,select,textarea'))return;const k=e.code;if(!an){if(SP.z!='faehrt'||FILM.offen||AUS.offen)return;if(k=='Digit0')RUHE.um();else if(k=='Digit5')O.auf();return}
  if(k=='Space'||k=='Enter'){if(e.target.tagName=='BUTTON'&&e.target.id!='foA')return;e.preventDefault();O.mach()}else if(k=='KeyH')O.tipp()});
 /* ---- Einhaengen ---- */
 {const k=KAM.zieh;KAM.zieh=function(dt){if(an)O.kamera(dt);else k.call(this,dt)};const n=menueTakt;menueTakt=function(){if(an)O.bedien();else n()};
  const z=zustand;zustand=function(x){if(an&&!selbst)O.zu(true);return z(x)};const a=AUS.oeffne;AUS.oeffne=function(...x){if(an)return;return a.apply(this,x)};
  /* Steht er? Gemessen am Weg, das gilt auf Ski, am Board und zu Fuss */const t=takt;takt=function(dt){t(dt);const F=SP.F;if(!F||an)return;const p=F.p,v=lp&&dt>0?Math.hypot(p[0]-lp[0],p[1]-lp[1])/dt:9;lp=[p[0],p[1]];still=v<.7?Math.min(1,still+dt):Math.max(0,still-dt*4);const da=still>.35&&darf()||!$('bFo').hidden&&still>0&&darf();if($('bFo').hidden==da)$('bFo').hidden=!da;
   const m=typeof GESCHICHTE!='undefined'&&GESCHICHTE.lauft()!=null;if(m!=O.m){O.m=m;document.body.classList.toggle('aufgabe',m)}}}
 /* Hilfe */
 {const r=[...$('tab').rows].find(r=>/^Perspektive einstellen/.test(r.textContent)),z='<tr><th scope="row">Anzeigen aus- und einblenden</th><td>nicht belegt</td><td>0</td><td>Auge oben</td></tr><tr><th scope="row">Foto machen</th><td>nicht belegt</td><td>im Stand 5</td><td>im Stand Kamera mit Linse</td></tr>';if(r){r.insertAdjacentHTML('afterend',z);for(const x of[r.nextSibling,r.nextSibling.nextSibling])x.classList.add('o-pad')}}
 return O})();
window.RUHE=RUHE;window.FOTO=FOTO;window.FOTOS=FOTOS;
if($('meine'))$('meine').textContent='Fahrten und Fotos';{const e=$('cFb')?.querySelector('small');if(e)e.textContent='Gespeicherte Fahrten und Fotos'}
