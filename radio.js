/* ---------- Radio: fuenf Sender zum Umschalten waehrend der Fahrt ----------
   Namen und Stuecke der Sender sind eigene, live gespielt vom Musiker aus musik.js.
   Zwei fertige Aufnahmen liegen in funk1.js (Black Diamond von Joth, CC0) und funk2.js (Retroracing Beach von Bogart VGM, CC BY 4.0)
   und werden erst geladen, wenn ihr Sender laeuft. Wechseln: Steuerkreuz links und rechts, Komma und Punkt, am Handy das Schild oben rechts */
const FUNKDATEN={};
const RADIO=window.RADIO=(()=>{
const M=MUSIKER(),moll=[0,3,7,10],dur=[0,4,7,11];M.weit=.6;
/* Trommeln fuer schnelle Stuecke */
const snare=(t,g=.5)=>{M.rausch(t,.13,g,2100);M.rausch(t,.05,g*.5,5200);M.ton(-5,t,.09,'triangle',g*.9,1200,{zupf:1,an:.002,z:M.tr})},
 brk=(i,t,a,voll=1)=>{const j=i%16,b=Math.floor(i/16)%4;if(j==0||j==10||voll&&b==3&&j==7)M.kick(t,.95,48,.2,.5);if(j==4||j==12)snare(t,.5);if(voll&&(j==7&&b!=3||j==9||b==3&&j==15))snare(t,.13);if(j%2==0)M.hut(t,j%4==2?.13:.08);else if(voll)M.hut(t,.035)},
 baeng=(t,g=.6)=>{/* grosse Achtziger-Trommel */M.rausch(t,.24,g,1500);M.rausch(t,.16,g*.45,4200);M.ton(-8,t,.13,'triangle',g*.8,900,{zupf:1,an:.002,z:M.tr})};
const NEU=[
 {n:'Nordhang',bpm:172,lang:64,s(i,t,a){const b=Math.floor(i/16),q=b%32,j=i%16,T=Math.floor(b/2)%4,G=[-3,-7,0,-5][T],K=[moll,dur,dur,dur][T],an=b<4,br=q>=24&&q<31,vor=q==31;
   if(!an&&!br)brk(i,t,a);else if(j%4==2)M.hut(t,.07);if(vor){if(j==0)M.steig(t,a*16,.2);if(j%2==0)snare(t,.08+.02*j)}
   if(!an&&!br){const B=[0,null,null,0,null,null,12,null,null,0,null,null,10,null,7,null][j];if(B!=null)for(const v of[-16,16])M.ton(G-24+B,t,a*2.6,'sawtooth',.2,420+260*Math.sin(b*.8),{q:3,v})}
   if(b%2==0&&j==0)for(const n of K)M.fett(G+12+n-(n>6?12:0),t,a*31,.018,br?700+(q-24)*350:1500,{an:.25,h:1,breit:[-12,12]});
   if((q>=8||an)&&j%2==0){const n=[...K,12,16][[0,2,4,1,3,5,2,4][j/2]]-(T==0&&[0,2,4,1,3,5,2,4][j/2]==5?1:0);M.ton(G+24+n,t,a*2.2,'triangle',.075,4200,{zupf:1,h:1})}
   if(q>=16&&q<24&&[0,3,6,11].includes(j)){const w=[[21,24,28,26],[21,24,23,19],[24,28,31,28],[23,26,24,19]][T];M.ton(w[[0,3,6,11].indexOf(j)],t,a*3.4,'square',.045,2800,{h:1})}}},
 {n:'Erste Spur',bpm:168,lang:64,vol:1.15,s(i,t,a){const b=Math.floor(i/16),q=b%32,j=i%16,T=Math.floor(b/2)%4,G=[5,4,2,0][T],K=[dur,moll,moll,dur][T],br=q>=28,an=b<8;
   if(!an&&!br)brk(i,t,a,q>=8);else if(j%4==0)M.hut(t,.06);
   if(!an&&[0,6,10].includes(j))M.ton(G-24+(j==10?7:0),t,a*3.6,'triangle',.5,500);
   if([0,3,6,10,13].includes(j)&&(j<9||b%2))for(const n of K)M.ton(G+n+(n<5?12:0),t,a*3.2,'triangle',.065,2000,{zupf:1,h:1});
   if(b%2==0&&j==0)for(const n of K)M.ton(G+n,t,a*31,'sawtooth',.02,900,{an:.5});
   const M1=[16,null,null,19,null,null,21,null,null,null,19,null,16,null,14,null],M2=[12,null,null,14,null,null,16,null,null,null,11,null,12,null,null,null];const w=(b%2?M2:M1)[j];if(q>=12&&!br&&w!=null)M.ton(w+(T==1&&w==21?2:0),t,a*4,'sine',.13,4000,{h:1,zupf:1})}},
 {n:'Couloir',bpm:176,lang:64,vol:.95,s(i,t,a){const b=Math.floor(i/16),q=b%32,j=i%16,G=[-8,-8,-5,-10][Math.floor(b/4)%4],br=q>=16&&q<20;
   if(!br){brk(i,t,a);if(j==8)M.kick(t,.6,46,.18,.4)}else{if(j==0)M.kick(t,1,40,.5,.9);if(q==19){if(j==0)M.steig(t,a*16,.24);if(j%2==0)snare(t,.08+.02*j)}}
   if(!br&&b>1){const L=[0,0,null,0,null,0,3,null,0,0,null,0,null,6,5,3][j];if(L!=null){const o=.5+.5*Math.sin(b*.9+j*.35);for(const v of[-20,0,20])M.ton(G-12+L,t,a*1.3,'sawtooth',.12,260,{q:7,f1:500+2300*o,fd:a*1.2,v})}}
   if(j==0)M.ton(G-24,t,a*15,'sine',.3,200,{an:.03});
   if((q>=8&&q<16||q>=24)&&j%4==0)for(const n of[0,7,12,15])M.fett(G+12+n,t,a*(j%8?1.5:3),.026,3600,{h:1,breit:[-13,13]});
   if(br&&j%2==0)M.ton(G+24+[0,3,7,10,12,10,7,3][j/2],t,a*2,'square',.05,600+(q-16)*900+j*50,{h:1,q:3})}},
 {n:'Abendrot',bpm:104,lang:48,s(i,t,a){const b=Math.floor(i/16),q=b%16,j=i%16,T=b%4,G=[-3,-7,0,-5][T],K=[[0,3,7],[0,4,7],[0,4,7],[0,4,7]][T],an=b<2;
   if(!an){if(j==0||j==8||j==6&&q%4==3)M.kick(t,.95,46,.28,.45);if(j==4||j==12)baeng(t,.42)}if(j%2==0)M.hut(t,j%4==2?.1:.06);
   if(j%2==0)M.ton(G-24+(j%8==6?12:0),t,a*1.7,'sawtooth',.3,340,{q:4,f1:1100,fd:a*1.6});
   if(j==0)for(const n of K)M.fett(G+n+12,t,a*15.5,.022,1700+q*110,{an:.12,h:1,breit:[-14,0,14]});
   if(q>=4){const n=[...K,12][[0,1,2,3,2,1,3,2][j%8]];M.ton(G+24+n,t,a*1.4,'square',.032,2600,{zupf:1,h:1})}
   const w=[[21,null,null,24,null,null,23,null,21,null,null,null,19,null,21,null],[17,null,null,21,null,null,24,null,null,null,null,null,23,null,21,null],[19,null,null,24,null,null,28,null,26,null,24,null,null,null,23,null],[23,null,null,null,19,null,null,null,21,null,23,null,null,null,null,null]][T][j];if(q>=8&&w!=null)M.fett(w,t,a*3.2,.045,4000,{h:1,breit:[-8,8]})}},
 {n:'Panoramastraße',bpm:120,lang:52,s(i,t,a){const b=Math.floor(i/16),q=b%16,j=i%16,T=Math.floor(b/2)%4,G=[2,-2,-5,0][T],K=[[0,3,7],[0,4,7],[0,4,7],[0,4,7]][T],br=q>=14;
   if(!br){if(j%4==0)M.kick(t,.95,46,.24,.6);if(j==4||j==12)baeng(t,.34);if(j%4==2)M.hut(t,.13,true)}else if(q==15){if(j%2==0)baeng(t,.1+.02*j)}
   M.ton(G-24+[0,0,12,0][j%4],t,a*.85,'sawtooth',.24,300,{q:5,f1:900+500*Math.sin(b*.6),fd:a*.8});
   if([0,3,6,8,11,14].includes(j))for(const n of K)M.ton(G+12+n,t,a*1.6,'sawtooth',.045,3000,{zupf:1,h:1});
   if(q>=8&&!br&&j%2==0){const w=[14,17,21,24,21,17,19,17,14,null,12,null,14,17,19,21][(b%2)*8+j/2];if(w!=null)M.fett(w-(T==1||T==2?2:0)+(T==3&&w==17?-1:0),t,a*1.8,.045,4600,{h:1,breit:[-9,9]})}}},
 {n:'Stiller Grat',bpm:76,lang:28,vol:2,s(i,t,a){const b=Math.floor(i/16),j=i%16,T=Math.floor(b/2)%4,G=[0,-3,5,-5][T],K=[[0,7,11,16],[0,7,10,15],[0,7,11,16],[0,7,9,16]][T];
   if(b%2==0&&j==0){for(const n of K)M.ton(G+n,t,a*31,'sawtooth',.03,650,{an:1.4,h:1});M.ton(G-12,t,a*30,'sine',.22,300,{an:.8})}
   if([0,3,8,11,14].includes(j)&&zuf(i*1.7)<.8)M.ton(G+12+K[Math.floor(zuf(i*3.1)*4)],t,a*7,'sine',.11,4000,{zupf:1,h:1});if(b>7&&j==8)M.rausch(t,.4,.03,6500,null,'bandpass')}},
 {n:'Windstille',bpm:88,lang:32,vol:1.5,s(i,t,a){const b=Math.floor(i/16),j=i%16,T=b%4,G=[-3,2,-5,0][T],K=[moll,moll,[0,4,7,10],dur][T];
   if(b>3){if(j==0||j==7||j==10)M.kick(t,.6,46,.24,.25);if(j==4||j==12)M.klatsch(t,.13);if(j%2==0)M.hut(t,.035+.02*(j%4==2))}
   if(j==0)for(const n of K)M.ton(G+n+(n<4?12:0),t,a*13,'triangle',.085,1300,{an:.04,h:1});if(j==0||j==7||j==10)M.ton(G-12-(G>0?12:0),t,a*3.4,'triangle',.4,420);
   const w=[[12,null,null,16,null,null,19,null,null,null,21,null,null,19,null,null],[17,null,null,14,null,null,null,null,12,null,null,14,null,null,null,null],[14,null,null,17,null,null,19,null,null,null,17,null,null,14,null,null],[16,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null]][T][j];if(b%8>3&&w!=null)M.ton(w,t,a*5,'sine',.12,3600,{h:1,zupf:1})}}];
const D=[{n:'Black Diamond',von:'Joth',f:'funk1',vol:.8},{n:'Retroracing Beach',von:'Bogart VGM',f:'funk2',vol:.8}],alle=[...NEU,...M.STUECKE,...D],S=(n,a,...L)=>({n,a,L:L.map(x=>alle.find(s=>s.n==x))}),
 SENDER=[S('Radio Rinne','Drum and Bass','Black Diamond','Nordhang','Erste Spur','Couloir'),S('Talwelle','Retro-Synthesizer','Retroracing Beach','Abendrot','Panoramastraße'),S('Gipfelfunk','Techno und House','Pulverschnee','Gipfeltechno','Schirmbar House','Nachtabfahrt'),S('Firn FM','Ruhig, zum Gleiten und Tourengehen','Windstille','Stiller Grat','Sonnenterrasse','Kammweg'),S('Stubenradio','Polka und Stubenmusi','Hüttenpolka','Stubenmusi','Hüttengaudi')];
const W={s:0,mu:60,fx:100,...(speich.lies('radio',null)||{})};if(!(Number.isInteger(W.s)&&W.s>=-1&&W.s<SENDER.length))W.s=0;for(const k of['mu','fx'])W[k]=cl(+W[k]||0,0,100);
const R={W,SENDER,M,NEU,st:null,q:null,nr:0,laeuft:-2,laedt:false,stand:[],
 /* Huettenmusik, Filmstudio und Startseite haben Vorrang */
 still(){return!TON.an||W.s<0||SP.z=='menu'&&HAUS.seite!='musik'||!!window.EINK?.offen||POLKA.an||typeof FILM!='undefined'&&FILM.offen},
 laut(){return this.still()?0:SP.z=='faehrt'||SP.z=='menu'?1:.55},
 regel(){const c=TON.c;if(!c||!TON.musik)return;TON.musik.gain.setTargetAtTime((W.mu/60)**2*.6,c.currentTime,.05);TON.fx.gain.setTargetAtTime((W.fx/100)**2,c.currentTime,.05)},
 weg(){this.nr++;this.laedt=false;if(this.q){const{s,g}=this.q,t=TON.c.currentTime;s.onended=null;g.gain.setTargetAtTime(0,t,.06);try{s.stop(t+.5)}catch(e){}this.q=null}if(M.out){const o=M.out,k=M.komp;o.gain.setTargetAtTime(0,TON.c.currentTime,.06);setTimeout(()=>{o.disconnect();k.disconnect()},700);M.out=null}M.an=false;this.st=null},
 /* naechstes Stueck des Senders */
 async spiel(){this.weg();this.laeuft=W.s;if(W.s<0){this.bild();return}const L=SENDER[W.s].L,i=this.stand[W.s]=((this.stand[W.s]??-1)+1)%L.length,x=L[i];this.st=x;if(!x.f){M.liste=[x];M.start('radio');this.bild();return}
  const nr=this.nr;this.laedt=true;this.bild();let b=null;try{b=await this.hol(x.f)}catch(e){}if(nr!=this.nr)return;this.laedt=false;if(!b){this.spiel();return}
  const c=TON.c,s=c.createBufferSource(),g=c.createGain();s.buffer=b;g.gain.value=0;s.connect(g).connect(TON.musik);s.onended=()=>{if(this.q?.s==s){this.q=null;this.spiel()}};s.start();this.q={s,g,v:x.vol};this.bild()},
 /* mit 32 kHz entpackt braucht ein Stueck am Handy ein Drittel weniger Speicher */
 async hol(f){if(!FUNKDATEN[f])await new Promise((ja,nein)=>{const e=document.createElement('script');e.src=f+'.js';e.onload=ja;e.onerror=()=>{e.remove();nein()};document.head.append(e)});const s=atob(FUNKDATEN[f]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let c;try{c=new O(2,1,32000)}catch(e){c=TON.c}return new Promise((ja,nein)=>{const p=c.decodeAudioData(u.buffer,ja,nein);p?.catch?.(()=>{})})},
 merk(){speich.setz('radio',W)},
 stell(i,sag=true){const n=SENDER.length;W.s=i<-1?n-1:i>=n?-1:i;this.merk();TON.start();if(TON.c){this.spiel();if(W.s>=0&&TON.an)M.rausch(TON.c.currentTime,.22,.12,700,TON.musik,'bandpass',4200)}if(sag)this.sag();this.seite()},
 sag(){const e=$('funk');e.classList.add('auf');clearTimeout(this.uhr);this.uhr=setTimeout(()=>e.classList.remove('auf'),4500)},
 bild(){const s=SENDER[W.s],e=$('funk');e.querySelector('b').textContent=s?s.n:'Radio aus';e.querySelector('small').textContent=!s?'':this.laedt?'lädt …':this.st?this.st.n+(this.st.von?', '+this.st.von:''):s.a;e.setAttribute('aria-label',(s?'Radio: '+s.n:'Radio aus')+'. Nächster Sender');const p=$('mJetzt');if(p)p.textContent=!s?'Das Radio ist aus.':this.laedt?'Lädt …':this.st?'Gerade läuft: '+this.st.n+(this.st.von?' von '+this.st.von:''):'';$('cMt').textContent=s?s.n:'Aus'},
 seite(){for(const b of $('mS').children)b.setAttribute('aria-pressed',+b.dataset.s==W.s);$('mu_').value=W.mu;$('fx_').value=W.fx;$('muT').textContent=W.mu?W.mu+' %':'aus';$('fxT').textContent=W.fx?W.fx+' %':'aus';this.bild()},
 takt(){const c=TON.c;if(!c||c.state!='running')return;const l=this.laut();if(l&&this.laeuft!=W.s)this.spiel();if(this.q)this.q.g.gain.setTargetAtTime(l*this.q.v,c.currentTime,.15);if(M.an){if(l)M.takt();else M.out?.gain.setTargetAtTime(0,c.currentTime,.15)}}};
/* gemessene Lautheit ausgleichen, damit beim Umschalten kein Sender heraussticht */
const GLEICH={Nordhang:1.4,Couloir:1.2,Abendrot:1.4,'Panoramastraße':1.4,Pulverschnee:1.25,Gipfeltechno:1.25,'Schirmbar House':1.25,Nachtabfahrt:1.2,Windstille:.86,'Stiller Grat':.8,Sonnenterrasse:1.1,Kammweg:1.25,'Hüttenpolka':1.2,Stubenmusi:.9,'Hüttengaudi':1.15};
M.pegel=()=>R.laut()*.5*(M.st?.vol||1)*(GLEICH[M.st?.n]||1);M.ende=()=>R.spiel();
/* ---- Schild waehrend der Fahrt, Seite im Menue, Regler in der Pause ---- */
document.head.insertAdjacentHTML('beforeend',`<style>
#hud .ob #funk{position:absolute;top:108px;right:0;width:max-content;height:auto;max-width:min(250px,58vw);border-radius:22px;display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 11px;background:rgba(16,35,60,.5);color:#fff;text-align:left;pointer-events:auto;text-shadow:none;line-height:1.15}
#funk svg{flex:none}#funk b,#funk small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#funk b{font-weight:600;font-size:15px}#funk small{font-size:13px;max-height:0;opacity:0;transition:max-height .2s,opacity .2s}#funk.auf small{max-height:18px;opacity:1}
#musik{display:none}[data-s=musik] #musik,[data-s=pause] #musik{display:block}[data-s=musik] #wahlen>:not(#musik),[data-s=musik] :is(#hilfe,#quelle,#los){display:none}
[data-s=musik] #zurueck{display:block;position:sticky;bottom:calc(-18px - var(--u));z-index:2;width:calc(100% + 40px);margin:14px -20px calc(-18px - var(--u));padding:10px 20px calc(16px + var(--u));background:#fff}
#mS{display:grid;gap:8px}#mS button{min-height:52px;padding:7px 12px;border-radius:8px;background:var(--eis);text-align:left;font-weight:600;line-height:1.2}#mS small{display:block;font-weight:400;font-size:14px;margin-top:2px}#mS button[aria-pressed=true]{background:var(--blau);color:#fff}
#musik h2:first-child{margin-top:4px}[data-s=pause] #musik h2:first-child{margin-top:18px}#musik p{margin:8px 0 0;font-size:14px}#musik .schieb span{flex:0 0 60px;min-width:0;text-align:right;font-variant-numeric:tabular-nums}
</style>`);
document.querySelector('#hud .ob').insertAdjacentHTML('beforeend','<button id="funk"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12M9 18a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM19 16a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z"/></svg><span style="min-width:0"><b></b><small></small></span></button>');
$('chips').insertAdjacentHTML('beforeend','<button id="cMu" data-auf="musik"><span><small>Radio</small><b id="cMt"></b></span></button>');
$('wahlen').insertAdjacentHTML('beforeend',`<div id="musik"><h2>Sender</h2><div id="mS" role="group" aria-label="Sender">${SENDER.map((s,i)=>`<button data-s="${i}">${s.n}<small>${s.a}</small></button>`).join('')}<button data-s="-1">Radio aus<small>Zum Beispiel, wenn nebenbei Spotify läuft</small></button></div><p id="mJetzt" role="status"></p><h2>Musik</h2><div class="schieb"><input type="range" id="mu_" min="0" max="100" step="5" aria-label="Lautstärke der Musik in Prozent"><span id="muT"></span></div><h2>Fahrgeräusche</h2><div class="schieb"><input type="range" id="fx_" min="0" max="100" step="5" aria-label="Lautstärke der Fahrgeräusche in Prozent"><span id="fxT"></span></div></div>`);
$('mS').onclick=e=>{const b=e.target.closest('button');if(b)R.stell(+b.dataset.s,false)};$('funk').onclick=()=>{R.stell(W.s+1);$('funk').blur()};
for(const[i,k]of[['mu_','mu'],['fx_','fx']]){$(i).addEventListener('input',e=>{W[k]=+e.target.value;R.regel();R.seite()});$(i).addEventListener('change',()=>R.merk())}
/* in der Pause steht die Musik unter den Knoepfen, sonst bei den Einstellungen */
const z0=zustand;zustand=function(z){z0(z);if(z=='pause')$('zwei').after($('musik'));else $('wahlen').append($('musik'))};
const frei=()=>SP.z=='faehrt'&&!AUS.offen&&!window.LADEN?.offen&&!window.EINK?.offen&&!FILM.offen&&(!$('gem')||$('gem').hidden);
const t0=takt;takt=function(dt){const f=frei();t0(dt);if(f&&frei()&&(PJ?.li||PJ?.re))R.stell(W.s+(PJ.re?1:-1))};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.matches?.('input,textarea')||e.code!='Comma'&&e.code!='Period'||!frei())return;R.stell(W.s+(e.code=='Period'?1:-1))});
/* Handy gesperrt oder andere App: alles still, danach geht es weiter */
document.addEventListener('visibilitychange',()=>{const c=TON.c;if(c)(document.hidden?c.suspend():c.resume())?.catch?.(()=>{})});addEventListener('pointerdown',()=>{const c=TON.c;if(c&&c.state!='running'&&SP.lauf)c.resume?.()?.catch?.(()=>{})},true);
$('tab').insertAdjacentHTML('beforeend','<tr><th scope="row">Radio: Sender wechseln</th><td>Steuerkreuz links, rechts</td><td>Komma, Punkt</td><td>Schild oben rechts antippen</td></tr>');
$('quelle').insertAdjacentHTML('beforeend','<br><br><b>Musik:</b> „Black Diamond“ von Joth (CC0, opengameart.org). „Retroracing Beach“ von Bogart VGM, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, facebook.com/BogartVGM, neu komprimiert und in der Lautstärke angepasst. Alle anderen Stücke entstehen live im Spiel. Die Sender sind erfunden.');
setInterval(()=>R.takt(),100);R.seite();return R})();
