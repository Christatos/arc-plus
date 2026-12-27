/* ---------- Menues ordnen ----------
   Laedt zuletzt, wenn alle anderen Teile ihre Knoepfe schon abgegeben haben, und legt sie so hin, dass man sich zurechtfindet:
   Startseite nur mit dem, was man zum Losfahren braucht, der Rest unter "Mehr". In der Pause steht der rote Knopf neben dem Menue
   (am Handy hochkant oben rechts im Menue) und laeuft nicht weg, seltene Einstellungen sind zugeklappt */
{const setz=(id,t)=>{const e=$(id);if(e)e.textContent=t},neu=(t,id,h='')=>{const e=document.createElement(t);if(id)e.id=id;e.innerHTML=h;return e};
document.head.insertAdjacentHTML('beforeend',`<style>
/* Pause und Ziel: Kopfzeile mit dem roten Knopf */
#oben{position:sticky;top:-22px;z-index:3;display:flex;align-items:center;gap:12px;margin:0 -20px 8px;padding:10px 20px 8px;background:#fff}
#oben #kopf{flex:1;margin:0!important;font-size:38px}
#oben #los{flex:none;width:auto;min-height:50px;margin:0;padding:0 20px;font-size:23px}
@media (max-height:480px){#oben{top:-14px;padding-top:4px;margin-bottom:2px}#oben #kopf{font-size:32px}}
@media (min-width:700px){#menu[data-s=pause] #oben,#menu[data-s=ziel] #oben{position:static;padding:0 20px;background:none}
#oben #los{position:fixed;left:calc(min(480px,100%) + 18px);top:50%;transform:translateY(-50%);min-height:76px;max-width:calc(100vw - 506px);padding:0 30px;border-radius:12px;font-size:30px;box-shadow:0 6px 24px rgba(9,26,52,.35)}}
@media (min-width:760px){#oben #los{left:478px}}
@media (min-width:700px) and (max-width:799px){#oben #los{padding:0 18px;font-size:25px}}
#menu:is([data-s=pause],[data-s=ziel]) #zwei{grid-template-columns:1fr 1fr!important}
#zwei button{grid-column:auto!important;padding:6px 8px;line-height:1.2}#zwei :is(#kamera,#pFr){grid-column:1/-1!important}[data-s=ziel] #zwei #wechsel{grid-column:1/-1!important}
/* Zugeklapptes in der Pause */
.akk{display:none}[data-s=pause] .akk{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;margin:0;border-top:1px solid #d3e0ec;text-align:left;font-weight:600}
.akk small{margin-left:auto;font-weight:400;font-size:14px;color:#46586d;text-align:right}.akk::after{content:"";flex:none;width:9px;height:9px;margin:-4px 4px 0 2px;border:solid var(--ink);border-width:0 2.2px 2.2px 0;transform:rotate(45deg);transition:transform .15s}.akk small~*{margin-left:0}
.akk:not(:has(small))::after{margin-left:auto}.akk[aria-expanded=true]::after{transform:rotate(-135deg);margin-top:4px}
[data-s=pause] .falt:not(.auf)>:not(.akk){display:none!important}[data-s=pause] .falt.auf{padding-bottom:14px}[data-s=pause] .falt.auf>.akk+h2{margin-top:2px}
[data-s=pause] #musik{margin:16px 0 14px}[data-s=pause] #hilfe{margin:0;border-top:1px solid #d3e0ec}[data-s=pause] #hilfe>summary{min-height:52px}
/* Musik */
#musik select{width:100%;min-height:52px;padding:0 40px 0 12px;border:0;border-radius:8px;color:var(--ink);font:600 16px/1.2 Barlow,sans-serif;-webkit-appearance:none;appearance:none;background:var(--eis) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2310233c' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") right 12px center/22px no-repeat}
#musik select:focus-visible{outline:3px solid #ffb000;outline-offset:2px}#musik label{flex:0 0 118px;font-weight:600}#musik .schieb{margin-top:8px}#musik .schieb span{flex-basis:48px!important}
/* Startseite und "Mehr" */
[data-s=haus] #chips{grid-template-columns:repeat(2,minmax(0,1fr))!important}#chips #cGe,#chips #cHb{grid-column:1/-1!important}#chips #cBu{grid-column:auto!important}
@media (max-height:480px) and (orientation:landscape){[data-s=haus] #chips{grid-template-columns:repeat(3,minmax(0,1fr))!important}[data-s=haus] #tafel{width:min(500px,62%)!important}}
#chips #cMe{order:9;grid-column:1/-1!important;min-height:42px;padding:4px 12px}#cMe>span{display:flex;flex-direction:row!important;align-items:baseline;gap:10px}#cMe small{font-size:15px;color:#fff;font-weight:600}#cMe b{font-weight:400;color:#c9d9ec}@media (max-height:480px) and (orientation:landscape){#chips #cMe{grid-column:span 2!important;min-height:0}}@media (max-height:820px) and (orientation:portrait){[data-s=haus] #berge button{height:80px}}@media (max-height:700px) and (orientation:portrait){[data-s=haus] #chips{gap:6px}#chips button{min-height:46px;padding:4px 10px}}#chips #cPr{grid-column:auto!important}[data-s=musik] #musik h2{display:none}[data-s=pause] #hilfe>summary::after{content:"";width:9px;height:9px;margin:-4px 4px 0 auto;border:solid var(--ink);border-width:0 2.2px 2.2px 0;transform:rotate(45deg)}[data-s=pause] #hilfe[open]>summary::after{transform:rotate(-135deg);margin-top:4px}
#mehr{display:none}[data-s=mehr] #mehr{display:grid;gap:8px}[data-s=mehr] #wahlen>:not(#mehr),[data-s=mehr] :is(#hilfe,#quelle,#los){display:none!important}
#mehr button{display:block;width:100%;min-height:60px;margin:0;padding:9px 14px;border-radius:8px;background:var(--eis);color:var(--ink);text-align:left;line-height:1.25}#mehr button[hidden]{display:none}
#mehr small{display:block;font-size:14px;margin:0}#mehr b{display:block;font-weight:600;font-size:17px}#mehr button>span{display:flex;flex-direction:column}
[data-s=mehr] #zurueck{display:block;position:sticky;bottom:calc(-18px - var(--u));z-index:2;width:calc(100% + 40px);margin:14px -20px calc(-18px - var(--u));padding:10px 20px calc(16px + var(--u));background:#fff}
/* Steuerung: nur das eigene Geraet */
#gerW{margin:0 0 10px}#gerW button{flex:1;justify-content:center}#hilfe thead{display:none}#hilfe table{font-size:15px}#hilfe td,#hilfe th{padding:8px 8px 8px 0;width:50%}
#hilfe table[data-g=pad] tr>:is(:nth-child(3),:nth-child(4)),#hilfe table[data-g=pc] tr>:is(:nth-child(2),:nth-child(4)),#hilfe table[data-g=touch] tr>:is(:nth-child(2),:nth-child(3)){display:none}
#hilfe table[data-g=pad] .o-pad,#hilfe table[data-g=pc] .o-pc,#hilfe table[data-g=touch] .o-touch{display:none}
#hilfe .gr th{border:0;padding:18px 0 4px;font:600 21px/1.1 "Barlow Condensed",sans-serif}#hilfe:has(table:not([data-g=pad])) #pad{display:none}
#qd{display:none}[data-s=hilfe] #qd{display:block}#qd #quelle{margin-top:0}
</style>`);
/* ---- Texte, die auch ohne Vorwissen klar sind ---- */
setz('neu','Von vorne starten');setz('wechsel','Zur Startseite');setz('woanders','Woanders starten');setz('kamera','Kamera einstellen');setz('studio','Fahrt ansehen');setz('meine','Meine Fahrten');
for(const id of['neu','wechsel','woanders','tourP','studio','meine','kamera','pFr'])if($(id))$('zwei').append($(id));
/* ---- Zuklappen ---- */
const falt=(e,t,wert)=>{const b=neu('button','',t+(wert?'<small></small>':''));b.type='button';b.className='akk';b.setAttribute('aria-expanded','false');e.classList.add('falt');e.prepend(b);
 b.onclick=()=>{const a=e.classList.toggle('auf');b.setAttribute('aria-expanded',a);if(a)b.scrollIntoView({block:'nearest'})};return()=>{if(wert)b.lastChild.textContent=wert()}},
 teil=(id,von)=>{const d=neu('div',id);von.before(d);while(d.nextSibling)d.append(d.nextSibling);return d};
const anz=teil('wAnz',$('kontr').previousElementSibling),wet=neu('div','wWet');while($('wetter').firstChild!=anz)wet.append($('wetter').firstChild);$('wetter').prepend(wet);wet.querySelector('h2').textContent='Uhrzeit und Sonne';
const werte=[falt(wet,'Wetter',()=>$('cW').textContent),falt(anz,'Grafik und Ansicht'),falt($('helf'),'Ghost und Fahrhilfe',()=>$('cH').textContent)];
/* ---- Startseite: Seltenes nach "Mehr" ---- */
const mehr=neu('div','mehr');$('wahlen').append(mehr);
const hi=neu('button','cHi','<span><small>Alle Tasten und Gesten, Quellen</small><b>Steuerung</b></span>');hi.dataset.auf='hilfe';
for(const e of[$('cSch'),hi,$('cMu'),$('cFb'),$('cFr')])if(e)mehr.append(e);
/* Der eigene Fahrer gehoert auf die Startseite, gleich vor die Ausruestung */if($('cPr')){$('kleid').before($('cPr'));const w=$('chips').querySelector('[data-auf=wetter]');if(w)$('kleid').after(w)}
$('chips').append($('cHb'),$('cBu'),neu('button','cMe','<span><small>Mehr</small><b>Musik, Skischule</b></span>'));$('cMe').dataset.auf='mehr';$('cBu').querySelector('b').textContent='Raum öffnen';
{const s=(id,t)=>{const e=$(id)?.querySelector('small');if(e)e.textContent=t};s('cFb','Gespeicherte Fahrten ansehen und filmen');s('cMu','Musik');s('cSch','Neu hier? Hier lernst du alles')}
document.querySelector('[data-auf=wetter] small').textContent='Wetter und Grafik';
/* Unterseiten von "Mehr" gehen auch dorthin zurueck */
let von='';mehr.addEventListener('click',e=>{const b=e.target.closest('[data-auf]');if(b){HAUS.auf(b.dataset.auf);von='mehr'}});
{const a=HAUS.auf;HAUS.auf=function(s){const z=s==''&&von&&this.seite!=von?von:s;von='';return a.call(this,z)}}
/* ---- Steuerung nach Geraet und Thema ---- */
{const T=$('hilfe').querySelector('table'),w=neu('div','gerW','<button type="button" data-g="touch">Handy</button><button type="button" data-g="pc">Tastatur</button><button type="button" data-g="pad">Controller</button>');w.className='reihe';w.setAttribute('role','group');w.setAttribute('aria-label','Gerät');T.before(w);
 const G=[['Fahren',/^(Lenken|Hocke|Bremsen|Stärker|Springen|Umdrehen|Antauchen|Streif|Neustart|Pause)/],['Unterwegs',/^(Lift$|Einkehren|In der Hütte|Ski |Zu Fuß|Airbag|Woanders|Skitour)/],['Sprünge und Tricks',/^(Nose|Luft|Rodeo|Cork|Grab|Shifty|Spread|Daffy)/],['Kamera und Einstellungen',/./]],R=[...$('tab').rows];
 for(const[n,x]of G){const h=neu('tr','',`<th colspan="4" scope="rowgroup">${n}</th>`);h.className='gr';$('tab').append(h);for(const r of R)if(!r.dataset.d&&x.test(r.cells[0].textContent)){r.dataset.d=1;$('tab').append(r);['pad','pc','touch'].forEach((g,i)=>{if(/nicht belegt/.test(r.cells[i+1]?.textContent||''))r.classList.add('o-'+g)})}}
 const wahl_=g=>{T.dataset.g=g;for(const b of w.children)b.setAttribute('aria-pressed',b.dataset.g==g)};w.onclick=e=>{const b=e.target.closest('button');if(b)wahl_(b.dataset.g)};wahl_(grob?'touch':'pc');
 let gewaehlt=0;w.addEventListener('click',()=>gewaehlt=1);const zg=HAUS.zeig;HAUS.zeig=function(){zg.call(this);if(!gewaehlt)wahl_(PAD.da&&EIN.art=='pad'?'pad':grob||EIN.art=='touch'?'touch':'pc');if($('menu').dataset.s=='mehr')$('kopf').textContent='Mehr';for(const f of werte)f()}}
{const d=neu('details','qd','<summary>Sicherheit, Quellen und Lizenzen</summary>');$('quelle').before(d);d.append($('quelle'))}
/* ---- Pause und Ziel: Kopfzeile bauen, Teile in feste Reihenfolge ---- */
const oben=neu('div','oben');
{const z0=zustand;zustand=function(z){z0(z);const p=z=='pause',o=p||z=='ziel',t=$('tafel');
 if(o){t.prepend(oben);oben.append($('kopf'),$('los'))}else if(oben.parentNode){t.prepend($('kopf'));$('umk').after($('los'));oben.remove()}
 if(p){let a=$('zwei');for(const e of[$('musik'),$('helf'),$('wetter')]){a.after(e);a=e}for(const f of werte)f()}if(o)t.scrollTop=0}}
/* ---- Vollbild: der Browser blendet beim Umschalten unten fuer ein paar Sekunden einen eigenen Hinweis ein, den eine Seite weder gestalten noch
   abschalten kann. Darum schon beim ersten Tippen im Menue umschalten, dann ist er bis zur Abfahrt weg. Wer kein Vollbild will, schaltet es unter "Mehr" aus ---- */
if(grob){const v=neu('button','cVo','<span><small>Blendet die Leisten des Browsers aus</small><b></b></span>'),bild=()=>v.querySelector('b').textContent='Vollbild: '+(VOLL.will?'an':'aus');mehr.append(v);bild();
 v.onclick=()=>{VOLL.will=!VOLL.will;speich.setz('voll',VOLL.will);if(VOLL.will)VOLL.rein(true);else if(VOLL.an())VOLL.raus();bild()};
 const erst=e=>{if(SP.z!='menu')return;removeEventListener('click',erst,true);if(VOLL.will&&!VOLL.an()&&!v.contains(e.target))VOLL.rein(false)};addEventListener('click',erst,true);
 const z=HAUS.zeig;HAUS.zeig=function(){z.call(this);bild()}}
/* Pfeiltasten in der Liste sollen nicht das Spiel steuern */
for(const n of['keydown','keyup'])$('mS').addEventListener(n,e=>{if(e.key!='Escape')e.stopPropagation()});
HAUS.zeig()}
