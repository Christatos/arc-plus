/* ---------- Skischule: in rund fuenf Minuten jede Grundbewegung einmal selbst machen ----------
   Eigener Uebungshang am Freien Berg, breit und ohne Hindernisse. Jede Uebung erkennt selbst, ob sie gelungen ist.
   Berg, Ski, Startplatz und Neuschnee von vorher kommen danach zurueck. Nur anfangs merkt sie sich, dass sie angeboten wurde */
window.SCHULE=(()=>{
const HANG={x:2880,y:5600,ende:6290,oben:5880,breit:125};
document.body.insertAdjacentHTML('beforeend',`<style>
#schu{position:fixed;z-index:6;left:50%;transform:translateX(-50%);top:calc(12px + var(--o));width:min(440px,calc(100% - 24px - var(--l) - var(--r)));padding:10px 14px 8px;border-radius:12px;background:rgba(255,255,255,.95);color:var(--ink);box-shadow:0 4px 22px rgba(10,30,60,.3);pointer-events:none}
#schu .z{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 13px;align-items:center}#schu h2{margin:0;font-size:25px;line-height:1.05}#schu p{margin:3px 0 0;font-size:16px;line-height:1.3}
#schu .bar{height:6px;margin:9px 0 0;border-radius:3px;background:#d3e0ec;overflow:hidden}#schu .bar i{display:block;height:100%;width:0;background:var(--rot);transition:width .15s}#schu.gut .bar i{background:#1f8a4c}#schu.gut h2{color:#1a7a42}
#schu .f{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:600}#schu .f span{flex:1}#schu .f button{pointer-events:auto;min-height:44px;padding:0 10px;font-weight:600;color:var(--blau)}
#sBild{display:flex;gap:5px;align-items:center;justify-content:center;min-width:62px;min-height:62px}
#sBild .st{position:relative;width:60px;height:60px;border-radius:50%;border:2px solid var(--blau);background:var(--eis)}#sBild .st i{position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px;border-radius:50%;background:var(--blau)}
#sBild .hoch i{animation:sHo 1.6s infinite}#sBild .tief i{animation:sTi 1.6s infinite}#sBild .seit i{animation:sSe 2.2s infinite}#sBild .re i{animation:sRe 1.6s infinite}#sBild .li i{animation:sLi 1.6s infinite}
#sBild kbd{display:grid;place-items:center;min-width:34px;height:36px;padding:0 8px;border-radius:7px;background:var(--blau);color:#fff;font:700 15px/1 Barlow,sans-serif;box-shadow:0 3px 0 #123660}#sBild kbd.h{animation:sDr 1.6s infinite}
#sBild .kn{display:grid;place-items:center;width:60px;height:60px;border-radius:50%;background:var(--blau);color:#fff;font-weight:600;font-size:13px}#sBild .kn.h{animation:sDr 1.6s infinite}#sBild .kp{height:32px;min-width:32px;border-radius:16px;font-size:15px}
@keyframes sHo{0%,20%{transform:none}50%,85%{transform:translateY(-15px)}}@keyframes sTi{0%,20%{transform:none}50%,85%{transform:translateY(15px)}}@keyframes sSe{0%,50%,100%{transform:none}25%{transform:translateX(-15px)}75%{transform:translateX(15px)}}@keyframes sRe{0%,20%{transform:none}50%,85%{transform:translateX(15px)}}@keyframes sLi{0%,20%{transform:none}50%,85%{transform:translateX(-15px)}}@keyframes sDr{0%,15%,100%{transform:none}35%,75%{transform:translateY(3px) scale(.93);background:var(--rot)}}
@keyframes sRi{50%{box-shadow:0 0 0 9px rgba(255,176,0,.55)}}#touch .zeig{box-shadow:0 0 0 4px #ffb000;animation:sRi 1.2s infinite}
body.schule :is(#karte,#ort,#rest,#pisN,#fort,#bA,#funk,#hilf,#tF,#tU,#abst){display:none!important}body.schule #ruf{top:41%}
@media (max-width:899px){body.schule #hud .lo{display:none}}
@media (max-width:899px) and (orientation:portrait){#schu{top:calc(66px + var(--o))}body.schule #bK{display:none}}
@media (max-height:480px){#schu{left:calc(12px + var(--l));transform:none;top:calc(6px + var(--o));padding:6px 12px 2px;width:min(400px,calc(100% - 244px - var(--l) - var(--r)))}#schu h2{font-size:21px}#schu p{font-size:14px;line-height:1.22}#schu .bar{margin-top:5px;height:5px}#schu .f{font-size:13px}#sBild{min-width:50px;min-height:50px}#sBild .st,#sBild .kn{width:50px;height:50px}body.schule #ruf{top:52%}}
.sFr{position:fixed;inset:0;z-index:89;display:grid;place-items:center;overflow:auto;padding:calc(14px + var(--o)) calc(14px + var(--r)) calc(14px + var(--u)) calc(14px + var(--l));background:rgba(10,24,44,.7)}
.sFr>div{width:min(480px,100%);max-height:100%;overflow:auto;padding:18px 20px 20px;border-radius:14px;background:#fff;color:var(--ink)}.sFr h2{margin:0 0 8px;font-size:34px;line-height:1.05}.sFr p{margin:0 0 12px}.sFr ul{margin:0 0 14px;padding-left:20px}.sFr li{margin:0 0 5px}
.sFr button{display:block;width:100%;min-height:52px;border-radius:10px;font:700 23px/1.05 "Barlow Condensed",sans-serif;background:var(--eis)}.sFr button.r{background:var(--rot);color:#fff;margin-bottom:8px}.sFr button:focus-visible{outline:3px solid #ffb000;outline-offset:2px}
@media (max-height:480px){.sFr>div{padding:12px 16px 14px;font-size:14px;line-height:1.3}.sFr h2{font-size:26px;margin-bottom:4px}.sFr p,.sFr ul{margin-bottom:7px}.sFr li{margin-bottom:2px}.sFr button{min-height:44px}}
#chips #cSch{grid-column:1/-1}/* wo der Platz knapp ist, nimmt sie dem Titel keine Zeile weg; sie steht auch oben auf der Hilfeseite */@media (max-height:480px){#chips #cSch{grid-column:auto}#chips:has(#cHb:not([hidden])) #cSch{display:none}}@media (max-height:700px) and (orientation:portrait){#chips #cSch{display:none}}#hSch{width:100%;min-height:52px;margin:0 0 12px;border-radius:10px;background:var(--rot);color:#fff;font:700 23px/1 "Barlow Condensed",sans-serif}
</style>
<div id="schu" role="region" aria-label="Skischule" hidden><div class="z"><div id="sBild" aria-hidden="true"></div><div aria-live="polite"><h2 id="sT"></h2><p id="sP"></p></div></div><div class="bar"><i></i></div><div class="f"><span id="sN"></span><button id="sW">Überspringen</button><button id="sX">Beenden</button></div></div>
<div id="sFrag" class="sFr" role="dialog" aria-modal="true" aria-labelledby="sFT" hidden><div><h2 id="sFT">Zum ersten Mal hier?</h2><p>In der Skischule lernst du in rund fünf Minuten lenken, bremsen, springen und die ersten Tricks. Du fährst dabei selbst, auf einem breiten Hang ohne Hindernisse.</p><button class="r" id="sJa">Zur Skischule</button><button id="sNein">Später</button></div></div>
<div id="sEnd" class="sFr" role="dialog" aria-modal="true" aria-labelledby="sET" hidden><div><h2 id="sET">Du kannst es!</h2><p id="sEP"></p><ul id="sEL"></ul><button class="r" id="sGe">Weiter mit der Geschichte</button><button id="sLos" style="margin-bottom:8px">Weiter am Hasenkogel</button><button id="sMe">Zum Menü</button></div></div>`);
const st=r=>`<span class="st ${r}"><i></i></span>`,ta=(...k)=>k.map(x=>`<kbd>${x}</kbd>`).join(''),th=k=>`<kbd class="h">${k}</kbd>`,kn=t=>`<span class="kn h">${t}</span>`,pk=n=>KNOPF.k(n),R2=()=>KNOPF.xb()?'RT':'R2',L2=()=>KNOPF.xb()?'LT':'L2',L1=()=>KNOPF.xb()?'LB':'L1';
/* t Titel, i Bild und Text je Geraet, h zusaetzlicher Rat nach einer Weile, z welcher Knopf am Handy leuchtet, p Fortschritt 0 bis 1. Z ist der Speicher der laufenden Uebung */
const U=[
{t:'Losfahren',z:'stick',i:{touch:()=>[st('hoch'),'Links den Daumen auflegen und nach oben schieben.'],pad:()=>[st('hoch'),'Linken Stick nach vorne drücken.'],tasten:()=>[th('W'),'W halten.']},h:'Weiter halten: Er schiebt an und geht dann in die Hocke.',p:(F,Z)=>F.wartet?0:F.tempo()*3.6/28},
{t:'Schwünge fahren',z:'stick',i:{touch:()=>[st('seit'),'Daumen links und rechts ziehen. Fahr sechs Schwünge.'],pad:()=>[st('seit'),'Linken Stick links und rechts. Fahr sechs Schwünge.'],tasten:()=>[ta('A','D'),'A und D abwechselnd halten. Fahr sechs Schwünge.']},h:'Jede Seite etwa eine Sekunde halten, dann wechseln.',p:(F,Z)=>{const s=!F.air&&Math.abs(F.phi)>.24&&F.tempo()>2.5?Math.sign(F.phi):0;if(s&&s!=Z.s){Z.s=s;Z.n=(Z.n||0)+1}return(Z.n||0)/6}},
{t:'Bremsen',z:'stick',i:{touch:()=>[st('tief'),'Daumen nach unten ziehen, bis du stehst.'],pad:()=>[st('tief'),'Linken Stick zurückziehen, bis du stehst.'],tasten:()=>[th('S'),'S halten, bis du stehst.']},h:'Ganz nach hinten und gehalten: Dann stellt er die Ski quer.',p:(F,Z)=>{const v=F.tempo()*3.6;if(v>18)Z.v=Math.max(Z.v||0,v);if(!Z.v)return 0;return F.steht||v<3.5?1:cl(1-v/Z.v,0,.95)},vor:(F,Z)=>Z.v?'':'Hol zuerst etwas Schwung.'},
{t:'Auf die Kante',z:'tK',i:{touch:()=>[kn('Kante'),'„Kante“ halten und dabei links lenken. Der Schwung wird enger.'],pad:()=>[pk('L2')+st('seit'),L2()+' halten und dabei lenken. Der Schwung wird enger.'],tasten:()=>[th('⇧')+ta('A','D'),'Umschalt halten und mit A oder D lenken. Der Schwung wird enger.']},h:'Beides gleichzeitig halten, dann füllt sich der Balken.',p:(F,Z)=>{if(!F.air&&EIN.kante>.3&&Math.abs(EIN.x)>.3&&F.tempo()>4)Z.n=(Z.n||0)+Z.dt;return(Z.n||0)/2.2}},
{t:'Umschauen',i:{touch:()=>[st('seit'),'Rechts über den Schnee wischen.'],pad:()=>[pk('L1')+st('seit'),L1()+' halten und den rechten Stick bewegen.'],tasten:()=>[ta('Maus'),'Mit gedrückter Maustaste ziehen.']},h:'Die Perspektive wechselst du später mit dem Kamerasymbol, der Taste K oder dem Steuerkreuz.',p:(F,Z)=>{const d=KAM.d,h=KAM.h;if(Z.d!=null&&KAM.ruhe<.12)Z.n=(Z.n||0)+Math.min(.3,Math.abs(d-Z.d)+Math.abs(h-Z.h));Z.d=d;Z.h=h;return(Z.n||0)/1.1}},
{t:'Springen',z:'tS',i:{touch:()=>[kn('Sprung'),'„Sprung“ halten und loslassen. Mach drei Sprünge.'],pad:()=>[pk('R2'),R2()+' halten und loslassen. Mach drei Sprünge.'],tasten:()=>[th('Leertaste'),'Leertaste halten und loslassen. Mach drei Sprünge.']},h:'Eine halbe Sekunde halten gibt die meiste Höhe.',e:(e,F,Z)=>{if(e.a=='sprung')Z.n=(Z.n||0)+1},p:(F,Z)=>(Z.n||0)/3},
{t:'In der Luft drehen',z:'tS',i:{touch:()=>[kn('Sprung')+st('re'),'Abspringen, dann in der Luft den Daumen links zur Seite halten. Zweimal.'],pad:()=>[pk('R2')+st('re'),'Abspringen, dann in der Luft den linken Stick zur Seite halten. Zweimal.'],tasten:()=>[th('Leertaste')+ta('D'),'Abspringen, dann in der Luft A oder D halten. Zweimal.']},h:'Vor dem Absprung gerade fahren, erst nach dem Loslassen drehen. Ein 180er reicht.',e:(e,F,Z)=>{if(e.a=='sprung'&&/\d/.test(e.x.trick?.name||''))Z.n=(Z.n||0)+1},p:(F,Z)=>(Z.n||0)/2},
{t:'Grab',z:'tS',i:{touch:()=>[kn('Grab'),'Abspringen, dann denselben Knopf in der Luft wieder halten. Zweimal.'],pad:()=>[pk('L2')+pk('R2'),'Abspringen, dann in der Luft '+L2()+' oder '+R2()+' halten. Zweimal.'],tasten:()=>[th('Leertaste')+ta('Q','E'),'Abspringen, dann in der Luft Q oder E halten. Zweimal.']},h:'Gleich nach dem Absprung greifen, dann bleibt Zeit bis zur Landung.',e:(e,F,Z)=>{if(e.a=='sprung'&&/[a-z]/i.test(e.x.trick?.name||'')&&/Safety|Mute|Grab|Truck|Eagle|Daffy|Shifty/.test(e.x.trick.name))Z.n=(Z.n||0)+1},p:(F,Z)=>(Z.n||0)/2},
{t:'Rückwärts fahren',z:'tW',i:{touch:()=>[kn('Drehen'),'„Drehen“ antippen, kurz rückwärts fahren und wieder umdrehen.'],pad:()=>[st('li')+st('re'),'Beide Sticks auseinander drücken. Danach wieder zurückdrehen.'],tasten:()=>[th('T'),'T antippen, kurz rückwärts fahren und wieder umdrehen.']},h:'Dafür brauchst du etwas Tempo.',p:(F,Z)=>{if(F.sw&&!F.air&&!F.gh)Z.r=(Z.r||0)+Z.dt;if(Z.r>.35&&!F.sw&&!F.gh&&!F.air)return 1;return Z.r>.35?.6:F.sw?.3:0}},
{t:'Zum Abschluss: 300 Punkte',i:{touch:()=>[kn('Sprung')+st('seit'),'Fahr frei und sammle Punkte. Drehung und Grab in einem Sprung zählen mehr.'],pad:()=>[pk('R2')+st('seit'),'Fahr frei und sammle Punkte. Drehung und Grab in einem Sprung zählen mehr.'],tasten:()=>[th('Leertaste'),'Fahr frei und sammle Punkte. Drehung und Grab in einem Sprung zählen mehr.']},h:'Mehr Tempo und ein voll gehaltener Absprung geben mehr Zeit in der Luft.',p:(F,Z)=>{if(Z.a!=null&&F.punkte>Z.a)Z.n=(Z.n||0)+F.punkte-Z.a;Z.a=F.punkte;return(Z.n||0)/300}}];
const S={an:false,nr:0,Z:{},t:0,gut:0,alt:null,wort:'',geschafft:0,taste:false,
 geraet(){return EIN.art=='pad'?'pad':EIN.art=='touch'||grob&&!this.taste?'touch':'tasten'},
 /* Uebungshang als freier Startplatz: der Neustart fuehrt damit von selbst wieder hierher */
 platz(){const T=SP.T,p=[HANG.x,HANG.y,T.hoehe(HANG.x,HANG.y)];T.start={p,psi:0,frei:true,s:T.ort(p),tor:0}},
 oben(){this.platz();neustart();const F=SP.F,n=F.n;SP.tipp=0;if(this.nr){F.wartet=false;F.v=mul(nrm([0,n[2],-n[1]]),7)}},
 async start(){if(this.an||this.warte||!SP.bereit)return;this.warte=true;$('sFrag').hidden=true;speich.setz('schule',1);TON.start();
  this.alt={b:wB,s:wS,cm:NEUS.cm};HAUS.auf('');wB='frei';wS='fr';orte();vorschau();
  for(let i=0;i<400&&!(SP.berg=='frei'&&SP.F?.k=='fr'&&!$('los').disabled);i++)await new Promise(r=>setTimeout(r,50));
  this.warte=false;if(SP.berg!='frei'||!SP.F||SP.z!='menu'||wB!='frei'){this.zurueck();return}
  NEUS.setz(12);FELS.stell();this.an=true;this.geschafft=0;document.body.classList.add('schule');this.platz();los();SP.tipp=0;$('schu').hidden=false;this.auf(0)},
 auf(i){this.nr=i;this.Z={};this.t=0;this.gut=0;this.wort='';$('schu').classList.remove('gut');if(i>=U.length){this.fertig();return}
  const p=SP.F.p;if(i&&(p[1]>HANG.oben||Math.abs(p[0]-HANG.x)>HANG.breit*.7))this.oben();this.zeig()},
 zeig(){const u=U[this.nr];if(!u)return;const g=this.geraet(),F=SP.F,[b,x]=u.i[g](),v=F.sturz>0?(g=='touch'?'Hingefallen? „Aufstehen“ antippen.':g=='pad'?`Hingefallen? Mit ${R2()} stehst du gleich auf.`:'Hingefallen? Mit der Leertaste stehst du gleich auf.'):u.vor?.(F,this.Z)||(this.t>14?u.h:''),k=[this.nr,this.gut>0,g,b,v].join('|');
  if(k!=this.wort){this.wort=k;$('sBild').innerHTML=b;$('sT').textContent=this.gut>0?'Geschafft!':u.t;$('sP').textContent=x+(v&&!this.gut?' '+v:'');$('sN').textContent=`${this.nr+1} von ${U.length}`+(g=='pad'?`, ${KNOPF.xb()?'View':'Create'}: weiter`:g=='tasten'?', Enter: weiter':'');
   for(const id of['stick','tK','tS','tW'])$(id).classList.toggle('zeig',g=='touch'&&!this.gut&&(u.z==id||this.nr==6&&id=='stick'))}},
 takt(dt){if(!this.an||SP.z!='faehrt')return;const F=SP.F,u=U[this.nr];if(!u||!$('sEnd').hidden)return;this.t+=dt;
  if(this.gut>0){this.gut-=dt;if(this.gut<=0&&!F.air&&!(F.sturz>0))return this.auf(this.nr+1);if(this.gut<=0)this.gut=.05}
  else{this.Z.dt=dt;const w=cl(u.p(F,this.Z)||0,0,1);$('schu').querySelector('.bar i').style.width=w*100+'%';if(w>=1){this.gut=1.3;this.geschafft++;$('schu').classList.add('gut');rumpel(PJ,.3,120);this.ping()}
   else if(!(F.sturz>0)&&!F.air&&(F.p[1]>HANG.ende||Math.abs(F.p[0]-HANG.x)>HANG.breit)){this.oben();ruf('Wieder oben','weiter geht es')}}
  this.zeig()},
 ping(){const c=TON.c;if(!c||!TON.an)return;[660,990].forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*.11;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.4)})},
 weiter(){if(this.an&&!(this.gut>0)&&SP.z=='faehrt'&&$('sEnd').hidden)this.auf(this.nr+1)},
 fertig(){const g=this.geraet(),n=this.geschafft;$('schu').hidden=true;zustand('pause');$('menu').hidden=true;
  $('sET').textContent=n>=U.length-2?'Du kannst es!':'Skischule beendet';$('sEP').textContent=`${n} von ${U.length} Übungen geschafft. Das hilft dir noch am Berg:`;
  $('sEL').replaceChildren(...{touch:['Lift, Hütte und Shop: langsam hinfahren, dann den Knopf rechts unten antippen','Nadel oben: auf der Karte woanders aussetzen','Pfeil oben: neu starten'],pad:['Lift, Hütte und Shop: langsam hinfahren, dann '+R2(),(KNOPF.xb()?'View':'Create')+': auf der Karte woanders aussetzen',(KNOPF.xb()?'Y':'Dreieck')+': neu starten'],tasten:['Lift, Hütte und Shop: langsam hinfahren, dann Leertaste','M: auf der Karte woanders aussetzen','R: neu starten']}[g].concat('Alle Tasten und Tricks: im Menü beim Controller-Symbol').map(t=>{const l=document.createElement('li');l.textContent=t;return l}));
  $('sEnd').hidden=false;$('sGe').focus({preventScroll:true})},
 /* alles wie vorher */
 weg(){this.an=false;document.body.classList.remove('schule');$('schu').hidden=$('sEnd').hidden=true;for(const e of document.querySelectorAll('#touch .zeig'))e.classList.remove('zeig');NEUS.setz(this.alt.cm);FELS.stell()},
 zurueck(){const a=this.alt;if(!a)return;if(a.b!='frei')wB=a.b;wS=a.s;orte();SP.T?.waehl?.(wT);vorschau();if(SP.F&&SP.berg==wB)neustart()},
 ende(){if(!this.an)return;this.weg();if(SP.z!='menu')z0('menu');this.zurueck()},
 berg(){this.weg();z0('menu');wB='frei';wS='fr';orte();vorschau();starte(9);los()}};
const z0=zustand;zustand=function(z){z0(z);if(S.an&&z=='menu')S.ende();if(S.an)$('schu').hidden=z!='faehrt'};
const a0=anzeige;anzeige=function(dt){const e=SP.F?.ereignis;if(S.an&&e&&!S.gut)U[S.nr]?.e?.(e,SP.F,S.Z);a0(dt)};
const t0=takt;let v8=false;takt=function(dt){t0(dt);const b=!!PJ?.g.buttons[8]?.pressed;if(S.an&&b&&!v8)S.weiter();v8=b;S.takt(dt)};
/* Ski abschnallen, Airbag und Aussetzen stoeren hier nur */
const l0=lies;lies=function(dt){l0(dt);if(S.an)DRUCK.ski=DRUCK.trag=DRUCK.air=0;
 /* Fenster mit dem Controller bedienen: Kreuz ja, Kreis nein */
 const o=!$('sEnd').hidden?['sGe','sMe']:!$('sFrag').hidden&&$('sicher').hidden?['sJa','sNein']:null;if(o&&PJ){const k=PJ.kreuz?o[0]:PJ.kreis?o[1]:null;PJ.kreuz=PJ.kreis=PJ.quadrat=PJ.dreieck=PJ.li=PJ.re=PJ.auf=PJ.ab=PJ.l1=PJ.r1=false;DRUCK.pause=DRUCK.neu=0;if(k)setTimeout(()=>$(k).click())}else if(o)DRUCK.pause=DRUCK.neu=0};
const at=AUS.taste,ao=AUS.oeffne;AUS.taste=function(...a){return S.an?false:at.apply(this,a)};AUS.oeffne=function(...a){if(!S.an)return ao.apply(this,a)};
addEventListener('keydown',e=>{if(!/^(Shift|Control|Alt|Meta)/.test(e.key))S.taste=true;if(!S.an||e.repeat||!$('sEnd').hidden)return;if(e.code=='Enter'&&SP.z=='faehrt'){e.preventDefault();S.weiter()}});
const voll=()=>{if(VOLL.will&&!VOLL.an())VOLL.rein(false)};
$('sW').onclick=()=>{S.weiter();$('sW').blur()};$('sX').onclick=()=>zustand('menu');$('sMe').onclick=()=>zustand('menu');$('sLos').onclick=()=>S.berg();$('sGe').onclick=()=>{zustand('menu');GESCHICHTE.start(0)};
$('sJa').onclick=()=>{voll();S.start()};$('sNein').onclick=()=>{speich.setz('schule',1);$('sFrag').hidden=true;$('los').focus({preventScroll:true})};
/* auf der Startseite bei den Einstellungen und oben auf der Hilfeseite */
$('chips').insertAdjacentHTML('beforeend','<button id="cSch"><span><small>Neu hier?</small><b>Skischule, 5 Minuten</b></span></button>');
$('hilfe').insertAdjacentHTML('afterbegin','<button id="hSch" type="button">Skischule, 5 Minuten</button>');
for(const id of['cSch','hSch'])$(id).onclick=e=>{e.preventDefault();e.stopPropagation();voll();S.start()};
/* ganz neue Spieler: gleich nach dem Sicherheitshinweis fragen */
if(!$('sicher').hidden&&!speich.lies('schule',0)){const m=new MutationObserver(()=>{if($('sicher').hidden){m.disconnect();$('sFrag').hidden=false;$('sJa').focus({preventScroll:true})}});m.observe($('sicher'),{attributes:true,attributeFilter:['hidden']})}
S.U=U;return S})();
