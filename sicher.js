/* ---------- Sicherheit: AlpX Freeride ist nur ein Spiel ----------
   Beim ersten Start einmal als Fenster, danach unter Steuerung und Hilfe nachzulesen, dazu ein Satz im Tourenplaner */
document.body.insertAdjacentHTML('beforeend',`<style>
#sicher{position:fixed;inset:0;z-index:90;display:grid;place-items:center;overflow:auto;padding:calc(14px + var(--o)) calc(14px + var(--r)) calc(14px + var(--u)) calc(14px + var(--l));background:rgba(10,24,44,.78)}
#sicher>div{width:min(540px,100%);max-height:100%;overflow:auto;padding:18px 20px 20px;border-radius:14px;background:#fff;color:var(--ink);touch-action:pan-y}
#sicher h2{margin:0 0 8px;font-size:34px;line-height:1.05}#sicher p{margin:0 0 10px}#sicher ul{margin:0 0 14px;padding-left:20px}#sicher li{margin:0 0 6px}
#sicher button{width:100%;min-height:52px;border-radius:10px;background:var(--rot);color:#fff;font:700 24px/1 "Barlow Condensed",sans-serif}
#tSi{display:block;font-size:13px;line-height:1.3;color:#46586d}
@media (max-height:480px){#sicher>div{padding:12px 16px 14px;font-size:14px;line-height:1.35}#sicher h2{font-size:26px;margin-bottom:4px}#sicher p,#sicher ul{margin-bottom:6px}#sicher li{margin-bottom:2px}#sicher button{min-height:44px}#tSi{font-size:12px}}
</style><div id="sicher" role="dialog" aria-modal="true" aria-labelledby="siT" hidden><div>
<h2 id="siT">AlpX Freeride ist nur ein Spiel</h2>
<p><b>Nicht für echte Abfahrten oder Skitouren verwenden.</b> Gelände, Routen, Hangneigung, Lawinen und Gefahren sind vereinfacht und können falsch sein. Sprünge und Stürze bitte nicht nachmachen.</p>
<p>Wer wirklich abseits der Pisten fährt:</p>
<ul><li>LVS-Gerät, Schaufel und Sonde mitnehmen und damit üben. Helm tragen, ein Airbag-Rucksack hilft zusätzlich.</li>
<li>Vorher den Lawinenbericht lesen (lawinen.at) und Sperren beachten.</li>
<li>Nie allein fahren. Ohne Erfahrung nur mit Bergführer oder Kurs, im Zweifel verzichten.</li>
<li>Notruf in Österreich: Bergrettung 140, europaweit 112.</li></ul>
<button id="siOk">Verstanden</button></div></div>`);
{const e=$('sicher'),zu=()=>{e.hidden=true;speich.setz('sicher',1);$('los').focus({preventScroll:true})};
$('siOk').onclick=zu;
for(const k of['keydown','keyup'])addEventListener(k,x=>{if(e.hidden||/* davor liegt noch die Anleitung aus vollbild.js */$('vh')?.hidden===false)return;x.stopImmediatePropagation();if(k=='keydown'&&x.key=='Escape')zu()},true);
/* Am Controller schliesst der Knopf fuers Losfahren zuerst den Hinweis */
const l=los;los=function(){if(!e.hidden)return zu();return l()};
if(!speich.lies('sicher',0)){e.hidden=false;$('siOk').focus({preventScroll:true})}
$('tourF').insertAdjacentHTML('beforeend','<small id="tSi">Nur fürs Spiel: Route und Neigung nie für echte Skitouren verwenden.</small>');
$('quelle').insertAdjacentHTML('afterbegin','<b>Sicherheit:</b> AlpX Freeride ist nur ein Spiel und kein Werkzeug für echte Abfahrten oder Skitouren. Gelände, Routen, Hangneigung und Gefahren sind vereinfacht und können falsch sein. Abseits echter Pisten braucht man LVS-Gerät, Schaufel, Sonde und Helm, dazu Übung, Begleitung und den aktuellen Lawinenbericht (lawinen.at). Notruf in Österreich: Bergrettung 140, europaweit 112.<br><br>')}
