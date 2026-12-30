/* ---------- Hinweise fuer den Controller: was die Knoepfe gerade tun ----------
   PlayStation zeigt die vier Zeichen, Xbox die Buchstaben */
document.head.insertAdjacentHTML('beforeend',`<style>
.kp{display:inline-grid;place-items:center;min-width:24px;height:24px;padding:0 5px;border-radius:12px;background:#10233c;color:#fff;font:700 13px/1 Barlow,sans-serif;text-shadow:none;vertical-align:middle;box-shadow:0 0 0 1.5px rgba(255,255,255,.75)}
.kp svg,#hud .kp svg{width:14px;height:14px;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}.kp.e{border-radius:7px}
#aH .kp{margin:2px 1px}
#hilf{position:absolute;left:calc(16px + var(--l));bottom:calc(16px + var(--u));display:grid;gap:7px;justify-items:start;font-size:16px;font-weight:600;line-height:1.15;opacity:0;transition:opacity .2s}
#hilf.an{opacity:1}#hilf div{display:flex;align-items:center;gap:9px;padding:5px 13px 5px 6px;border-radius:18px;background:rgba(16,35,60,.62);text-shadow:none}
@media (max-width:699px){#hilf{bottom:calc(112px + var(--u))}}
@media (max-height:480px){#hilf{gap:5px;font-size:14px}#hilf div{padding:3px 11px 3px 4px}}
</style>`);
$('hud').insertAdjacentHTML('beforeend','<div id="hilf" aria-live="off"></div>');
const KNOPF={xb:()=>/xbox|xinput|045e|microsoft/i.test(PAD.name),
 Z:{kreuz:['#8fb4ff','M5 5l14 14M19 5L5 19','A'],kreis:['#ff8a8a','M12 4a8 8 0 1 0 .01 0z','B'],quadrat:['#f3a6e0','M5 5h14v14H5z','X'],dreieck:['#7fe0c4','M12 4l9 15H3z','Y']},
 k(n){const x=this.xb(),z=this.Z[n];if(z)return x?`<span class="kp">${z[2]}</span>`:`<span class="kp" role="img" aria-label="${n}"><svg viewBox="0 0 24 24" style="stroke:${z[0]}"><path d="${z[1]}"/></svg></span>`;
  if(n=='DP')return'<span class="kp e" role="img" aria-label="Steuerkreuz"><svg viewBox="0 0 24 24" style="stroke:#fff"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg></span>';
  if(n=='LS'||n=='RS')return`<span class="kp">${n[0]}</span>`;
  return`<span class="kp e">${x?{L1:'LB',R1:'RB',L2:'LT',R2:'RT',teilen:'View'}[n]:n=='teilen'?'Create':n}</span>`}};
const HILFE={alt:'',ruht:0,
 /* Liste [Knopf, Text] fuer den Augenblick */
 liste(){const F=SP.F,a=FUSS.an,L=[],ort=LIFT.nah?['R2','In den Lift einsteigen']:window.LADEN?.nah?['R2','Ins Sportgeschäft']:window.EINK?.nah?['R2',EINK.nah.o.bar?'An der Bar bestellen':'Einkehren']:null;if(LIFT.l)return LIFT.t>2?[['DP','Perspektive'],['R2','Gleich nach oben']]:L;if(F.sturz&&F.kannAuf&&!F.auf)return[['R2','Gleich aufstehen']];if(F.sturz||F.fertig)return L;
  if(a&&a!='geh')return[['R2','Halten: schneller']];
  if(a){L.push(['kreis','Ski anschnallen']);if(FUSS.packt())L.push(['quadrat',FUSS.art=='schulter'?'Ski auf den Rucksack':'Ski auf die Schulter']);L.push(['L2','Halten: joggen']);if(ort)L.push(ort);return L}
  if(ort)L.push(ort);if(!F.air&&this.ruht>.35){if(F.wartet||F.steht)L.push(['LS','Zur Seite: umtreten, nach vorne: los']);L.push(['kreis','Ski abschnallen'],['teilen','Woanders starten'])}return L},
 zeig(dt){const e=$('hilf'),F=SP.F;if(!F)return;this.ruht=!F.air&&!F.sturz&&F.tempo()<3.2?this.ruht+dt:0;const L=EIN.art=='pad'&&PAD.da&&SP.z=='faehrt'?this.liste():[],t=L.map(l=>`<div>${KNOPF.k(l[0])}${l[1]}</div>`).join('');e.classList.toggle('an',!!t);if(t&&t!=this.alt){this.alt=t;e.innerHTML=t}}};
/* Am Handy sieht man dem Knopf den Powerslide nicht an: beim Fahren zwei Mal darauf hinweisen, bis er ihn einmal gemacht hat */
{let t=0;const z=HILFE.zeig,l=(k,d)=>{try{return speich.lies(k,d)}catch(e){return d}},s=(k,v)=>{try{speich.setz(k,v)}catch(e){}};HILFE.zeig=function(dt){z.call(this,dt);const F=SP.F;if(EIN.art!='touch'||SP.z!='faehrt'||!F||FUSS.an||LIFT.l||window.SCHULE?.an)return;if(F.sl>.6&&l('slide-h',0)<9){s('slide-h',9);return}if(F.air||F.sturz||F.tempo()<7){return}t+=dt;if(t>25){t=-150;const n=l('slide-h',0);if(n<2){s('slide-h',n+1);ruf('Powerslide','„Drehen“ halten und den Stick zurückziehen')}}}}
