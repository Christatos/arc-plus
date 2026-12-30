/* ---------- Vollbild und eigene Webseite ----------
   Android: der Browser kann Vollbild, siehe VOLL in spiel.js und "erst" in menue.js. Dazu "Als App installieren" unter "Mehr" (app.webmanifest).
   iPhone: Safari und alle anderen Browser dort koennen kein Vollbild, ausser die Seite wird vom Home-Bildschirm geoeffnet. Darum die Anleitung.
   iPad: Vollbild geht, aber Wischen nach unten beendet es. Auch dort ist der Home-Bildschirm besser.
   In Claude: Hinweis auf die eigene Webseite, dort braucht man Claude nicht.
   Die Anleitung kommt am iPhone und in Claude am Handy einmal von selbst, danach ueber den Knopf auf der Startseite */
{const CLAUDE=/(^|\.)(claude\.ai|claude\.com|claudeusercontent\.com)$/.test(location.hostname),SEITE='https://christatos.github.io/arc-plus/',ua=navigator.userAgent,
 PAD_=/iPad/.test(ua)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1,IPH=/iPhone|iPod/.test(ua),
 /* laeuft schon ohne Leisten, weil als App geoeffnet */GANZ=navigator.standalone===true||grob&&matchMedia('(display-mode:fullscreen)').matches,
 art=GANZ?'':CLAUDE?'claude':IPH||PAD_?'apfel':'',E=(t,o={},...k)=>{const e=Object.assign(document.createElement(t),o);e.append(...k);return e},
 bild=d=>{const s=E('span');s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;return s.firstChild},
 TEILEN='<path d="M12 15V3.500M8 7l4-4 4 4M8.500 10.500H6V21h12V10.500h-2.500"/>',PUNKTE='<path d="M5.500 12h.01M12 12h.01M18.500 12h.01" stroke-width="3.400"/>';
document.body.insertAdjacentHTML('beforeend',`<style>
#vh{position:fixed;inset:0;z-index:95;display:grid;place-items:center;overflow:auto;padding:calc(14px + var(--o)) calc(14px + var(--r)) calc(14px + var(--u)) calc(14px + var(--l));background:rgba(10,24,44,.78)}
#vh>div{width:min(480px,100%);max-height:100%;overflow:auto;padding:18px 20px 20px;border-radius:14px;background:#fff;color:var(--ink);touch-action:pan-y}
#vh h2{margin:0 0 8px;font-size:34px;line-height:1.05}#vh p{margin:0 0 12px}#vh ol{margin:0 0 14px;padding:0;list-style:none;counter-reset:n}
#vh li{counter-increment:n;position:relative;margin:0 0 10px;padding-left:42px;min-height:30px;line-height:1.4}#vh li::before{content:counter(n);position:absolute;left:0;top:-2px;width:30px;height:30px;border-radius:50%;background:var(--blau);color:#fff;text-align:center;font:700 19px/30px "Barlow Condensed",sans-serif}
#vh svg{width:21px;height:21px;margin:0 -2px;vertical-align:-4px;fill:none;stroke:var(--blau);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#vh .nw{white-space:nowrap}#vh .kl{font-size:14px;line-height:1.4;color:#46586d}#vh .adr{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default;overflow-wrap:anywhere;font-weight:600}
#vh :is(button,a){display:grid;place-items:center;width:100%;min-height:52px;margin-top:8px;border-radius:10px;background:var(--eis);color:var(--ink);font:700 23px/1.1 "Barlow Condensed",sans-serif;text-decoration:none;text-align:center}#vh .rot{background:var(--rot);color:#fff}
#vh :is(button,a):focus-visible{outline:3px solid #ffb000;outline-offset:2px}
@media (max-height:480px){#vh>div{width:min(620px,100%);padding:12px 16px 14px;font-size:15px}#vh h2{font-size:26px;margin-bottom:4px}#vh p,#vh ol{margin-bottom:8px}#vh li{margin-bottom:6px}#vh :is(button,a){min-height:44px}#vh .reihe2{display:flex;gap:8px}}
/* Startseite: der Knopf teilt sich die Zeile mit "Mehr" */
#chips #cHv{order:9}
@media not all and (max-height:480px) and (orientation:landscape){#chips.hv #cMe{grid-column:auto!important;min-height:0;padding:7px 12px}.hv #cMe>span{flex-direction:column!important;align-items:stretch;gap:0}.hv #cMe small{font-size:13px;color:#c9d9ec;font-weight:400}.hv #cMe b{font-weight:600;color:#fff}}
@media (max-height:700px) and (orientation:portrait){#chips.hv #cMe{padding:4px 10px}}
/* Handy quer: einzeilig wie "Mehr", damit die Seite nicht hoeher wird */@media (max-height:480px) and (orientation:landscape){#chips #cHv{min-height:0;padding:4px 12px}#cHv small{font-size:15px;color:#fff;font-weight:600;margin:0}#cHv b{display:none}}
</style>`);
const F=E('div',{id:'vh',hidden:true}),T=E('div');F.append(T);F.setAttribute('role','dialog');F.setAttribute('aria-modal','true');F.setAttribute('aria-labelledby','vhT');document.body.append(F);
let zurueck=null;
const zu=()=>{F.hidden=true;(zurueck?.isConnected&&zurueck.offsetParent?zurueck:$('los')).focus({preventScroll:true})},
 h=t=>E('h2',{id:'vhT',textContent:t}),p=(t,k='')=>E('p',{textContent:t,className:k}),
 mit='Aussehen, Geld und Ausrüstung kannst du als Text mitnehmen: „Mein Fahrer“, dann „Geräte“.',
 /* selbst: kommt beim ersten Mal von allein */inhalt=(w,selbst)=>{
  if(w=='apfel')return[h('Im Vollbild spielen'),p(`Am ${PAD_?'iPad geht das am besten':'iPhone geht das'}, wenn du AlpX vom Home-Bildschirm öffnest:`),
   E('ol',{},E('li',{},'Tippe im Browser auf „Teilen“ ',bild(TEILEN),'. Siehst du es nicht, tippe zuerst auf die drei ',E('span',{className:'nw'},'Punkte ',bild(PUNKTE),'.')),E('li',{textContent:'Wähle weiter unten „Zum Home-Bildschirm“, dann „Hinzufügen“.'}),E('li',{textContent:'Öffne AlpX über das neue Symbol.'})),
   p('Der Spielstand fängt dort neu an'+(selbst?', richte es also am besten gleich ein.':'. '+mit),'kl'),p('„Zum Home-Bildschirm“ fehlt, zum Beispiel in Instagram? Dann öffne die Seite zuerst in Safari.','kl'),E('button',{className:'rot',textContent:'Verstanden',onclick:zu})];
  const adr=E('p',{className:'adr',textContent:SEITE.replace('https://','').replace(/\/$/,'')}),kopie=E('button',{textContent:'Link kopieren',onclick:async()=>{try{await navigator.clipboard.writeText(SEITE);kopie.textContent='Link kopiert'}catch(e){const s=getSelection();s.selectAllChildren(adr);kopie.textContent='Adresse oben markiert'}}});
  if(w=='claude')return[h('Ohne Claude spielen'),p('AlpX Freeride hat eine eigene Webseite. Dort spielst du ohne Claude, am Handy im Vollbild und auch mit Freunden.'),adr,E('a',{className:'rot',href:SEITE,target:'_blank',rel:'noopener',textContent:'Webseite öffnen'}),E('div',{className:'reihe2'},kopie,E('button',{textContent:'Hier weiterspielen',onclick:zu})),
   E('p',{className:'kl',textContent:'Der Spielstand fängt dort neu an. '+mit,style:'margin:12px 0 0'})];
  return[h('Vollbild geht hier nicht'),p('Dieser Browser lässt es nicht zu. Öffne die Seite in Chrome oder einem anderen Browser:'),adr,kopie,E('button',{className:'rot',textContent:'Verstanden',onclick:zu})]},
 auf=(w,selbst=false)=>{if(!F.hidden)return;if(SP.z=='faehrt')zustand('pause');zurueck=document.activeElement;T.replaceChildren(...inhalt(w,selbst));F.hidden=false;T.scrollTop=0;T.querySelector('.rot').focus({preventScroll:true})};
/* Solange die Anleitung offen ist, hoert das Spiel nicht auf Tasten */
for(const k of['keydown','keyup'])addEventListener(k,x=>{if(F.hidden)return;x.stopImmediatePropagation();if(k=='keydown'&&x.key=='Escape')zu()},true);
{const l=los;los=function(){if(!F.hidden)return zu();return l()}}

/* ---- Vollbildknopf ---- */
if(GANZ){VOLL.an=()=>true;$('bV').hidden=true;if($('cVo'))$('cVo').hidden=true;/* iOS meldet beim Start manchmal erst eine zu kleine Hoehe */let H=innerHeight;for(const t of[300,1000,2500])setTimeout(()=>{if(innerHeight!=H){H=innerHeight;dispatchEvent(new Event('resize'))}},t)}
else{const r=VOLL.rein;VOLL.rein=async function(sag){if(await r.call(this,false))return true;if(sag)auf(art||'sonst');return false};if(IPH&&$('cVo'))$('cVo').hidden=true}

/* ---- Knopf auf der Startseite ---- */
if(art){const b=E('button',{id:'cHv',type:'button',onclick:()=>auf(art)});b.innerHTML=art=='claude'?'<span><small>Ohne Claude</small><b>Auf der Webseite</b></span>':'<span><small>Vollbild</small><b>So geht’s</b></span>';$('cMe').before(b);$('chips').classList.add('hv')}

/* ---- Einmal von selbst, noch vor Sicherheitshinweis und Skischule: wer gleich umzieht, sieht die beiden erst dort. Nicht bei einer Einladung oder Kopplung, die soll gleich aufgehen ---- */
if((art=='claude'&&grob||art=='apfel'&&IPH)&&!location.search&&!speich.lies('vollhinweis',0)){speich.setz('vollhinweis',1);auf(art,true)}

/* ---- Android: als App installieren. Das Ereignis faengt schon index.html ein ---- */
if(grob&&!GANZ&&!CLAUDE){const b=E('button',{id:'cAp',type:'button',hidden:!window.EINBAU});b.innerHTML='<span><small>Eigenes Symbol, öffnet gleich im Vollbild</small><b>Als App installieren</b></span>';$('mehr').append(b);
 addEventListener('einbau',()=>b.hidden=!window.EINBAU);addEventListener('appinstalled',()=>{window.EINBAU=null;b.hidden=true});
 b.onclick=async()=>{const e=window.EINBAU;if(!e)return;window.EINBAU=null;b.hidden=true;try{await e.prompt()}catch(x){}}}
}
