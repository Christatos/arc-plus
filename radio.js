/* ---------- Radio: sechs Sender zum Umschalten waehrend der Fahrt ----------
   Die Sender sind erfunden, die Lieder echte Aufnahmen freier Musiker (CC BY, eines CC0). Titel und Komponist stehen im Schild,
   Links und Lizenz unter Musik und in LIZENZEN.txt: beides ist Bedingung der Lizenz und muss beim Aendern mitwandern.
   Jede Aufnahme liegt in einer eigenen Datei lied1.js bis lied29.js und wird erst geladen, wenn sie an die Reihe kommt.
   Darin steckt sie in Stuecken zu 10 s, die sich leicht ueberlappen. Entpackt sind immer nur ein, zwei davon: ein ganzes Lied braeuchte
   45 MB Speicher und hielte das Bild am Handy beim Uebergeben ueber 100 ms an, mitten in der Fahrt. Alle Stuecke haben denselben Vorlauf und
   dieselbe Verzoegerung des Entpackers, deshalb liegen sie auf den Abtastwert genau aneinander.
   Kommt keine durch (kein Netz), spielt der Musiker aus musik.js live ein eigenes Stueck. Wechseln: Steuerkreuz links und rechts, Taste I, am Handy das Schild oben rechts */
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
/* Musiker: Seite, Version der Lizenz CC BY (0 = CC0) */
const VON={'Of Far Different Nature':['https://fardifferent.bandcamp.com/','4.0'],DavidKBD:['https://davidkbd.itch.io/','4.0'],'Kevin MacLeod':['https://incompetech.com/','4.0'],'Scott Buckley':['https://www.scottbuckley.com.au/','4.0'],'Zander Noriega':['https://opengameart.org/content/fight-them-until-we-cant','3.0'],'Alexander Nakarada':['https://creatorchords.com/','4.0'],'Bogart VGM':['https://www.facebook.com/BogartVGM/','4.0'],Joth:['https://opengameart.org/content/black-diamond',0]},
 a_=(nr,n,von)=>({n,von,f:'lied'+nr,vol:.83}),
 D=[a_(1,'Black Diamond','Joth'),a_(2,'Retroracing Beach','Bogart VGM'),...[['Of Far Different Nature',[3,'Rush'],[4,'Liquid Flame'],[5,'Ritual'],[6,'Another Step Back'],[12,'Gain'],[16,'Deep Care']],
  ['DavidKBD',[7,'Electric Pulse'],[8,'Retrochrome Nights'],[9,'Pink Bloom'],[11,'Lightyear City'],[13,'Maximum Blitz'],[15,'Subway Scramble'],[24,'Run Like the Wind'],[27,'Plasma Storm']],
  ['Kevin MacLeod',[10,'Neon Laser Horizon'],[14,'Raving Energy (faster)'],[21,'Four Beers’ Polka'],[22,'Double Polka'],[25,'Exhilarate'],[28,'Take the Lead']],
  ['Scott Buckley',[17,'Reverie'],[18,'Electric Dreams'],[19,'Ephemera'],[20,'The Long Dark']],['Zander Noriega',[26,'Fight Them Until We Can’t'],[29,'Blinding Lights']],['Alexander Nakarada',[23,'One Bard Band']]].flatMap(([v,...l])=>l.map(([nr,n])=>a_(nr,n,v)))],
 eigen=[...NEU,...M.STUECKE],S=(n,a,nr,...E)=>({n,a,L:nr.map(i=>D.find(s=>s.f=='lied'+i)),E:E.map(x=>eigen.find(s=>s.n==x))}),
 SENDER=[S('Radio Rinne','Drum and Bass',[3,1,4,5,6],'Nordhang','Erste Spur','Couloir'),S('Talwelle','Retro-Synthesizer',[7,2,8,10,9,11],'Abendrot','Panoramastraße'),S('Gipfelfunk','Techno und House',[13,12,14,15,16],'Pulverschnee','Gipfeltechno','Schirmbar House','Nachtabfahrt'),S('Firn FM','Ruhig, zum Gleiten und Tourengehen',[17,18,19,20],'Windstille','Stiller Grat','Sonnenterrasse','Kammweg'),S('Stubenradio','Polka und Volkstanz',[21,23,22],'Hüttenpolka','Stubenmusi','Hüttengaudi'),S('Steilwand','Rock und Metal',[24,25,26,28,27,29],'Couloir','Panoramastraße')];
const W={s:0,mu:60,fx:100,...(speich.lies('radio',null)||{})};if(!(Number.isInteger(W.s)&&W.s>=-1&&W.s<SENDER.length))W.s=0;for(const k of['mu','fx'])W[k]=cl(+W[k]||0,0,100);
const R={W,SENDER,VON,M,NEU,st:null,q:null,nr:0,laeuft:-2,laedt:false,stand:[],standE:[],fehl:0,hol_:{},ST:10,VL:.1,UB:.05,/* Laenge eines Stuecks, Vorlauf, Ueberblendung in s */
 /* Huettenmusik, Filmstudio und Startseite haben Vorrang */
 still(){return!TON.an||W.s<0||SP.z=='menu'&&HAUS.seite!='musik'||!!window.EINK?.offen||POLKA.an||typeof FILM!='undefined'&&FILM.offen},
 laut(){return this.still()?0:SP.z=='faehrt'||SP.z=='menu'?1:.55},
 regel(){const c=TON.c;if(!c||!TON.musik)return;TON.musik.gain.setTargetAtTime((W.mu/60)**2*.6,c.currentTime,.05);TON.fx.gain.setTargetAtTime((W.fx/100)**2,c.currentTime,.05)},
 weg(){this.nr++;this.laedt=false;if(this.q){const{L,g}=this.q,t=TON.c.currentTime;g.gain.setTargetAtTime(0,t,.06);for(const s of L){s.onended=null;try{s.stop(t+.5)}catch(e){}}this.q=null}if(M.out){const o=M.out,k=M.komp;o.gain.setTargetAtTime(0,TON.c.currentTime,.06);setTimeout(()=>{o.disconnect();k.disconnect()},700);M.out=null}M.an=false;this.st=null},
 /* naechste Aufnahme des Senders; jeder Besuch beginnt mit einer anderen. Dreimal nichts angekommen: ein eigenes Stueck, danach wieder Aufnahmen */
 dran(i=W.s){const L=SENDER[i].L;return((this.stand[i]??Math.floor(performance.now())%L.length-1)+1)%L.length},
 async spiel(){this.weg();this.laeuft=W.s;if(W.s<0){this.bild();return}const Q=SENDER[W.s];
  if(this.fehl>2){this.fehl=0;const i=this.standE[W.s]=((this.standE[W.s]??-1)+1)%Q.E.length;this.st=Q.E[i];M.liste=[this.st];M.start('radio');this.bild();return}
  const x=this.st=Q.L[this.stand[W.s]=this.dran()],nr=this.nr;this.laedt=true;this.bild();let D_=null,b=null;try{D_=await this.lade(x.f);b=await this.stueck(D_.l[0])}catch(e){}if(nr!=this.nr)return;this.laedt=false;if(!b){this.fehl++;this.spiel();return}
  const c=TON.c,g=c.createGain();this.fehl=0;g.gain.value=0;g.connect(TON.musik);this.q={g,v:x.vol,l:D_.l,i:0,L:[],t0:c.currentTime+this.VL+.03,bis:c.currentTime+D_.d};this.reih(this.q,0,b);this.bild();if(SP.z=='faehrt')this.sag()},
 /* Stueck i auf seinen Platz legen und ueber das vorige blenden; das letzte ruft das naechste Lied */
 reih(q,i,b){const c=TON.c,s=c.createBufferSource(),e=c.createGain(),T=q.t0+i*this.ST,a=T-this.VL,n=c.currentTime,ende=i==q.l.length-1;s.buffer=b;s.connect(e).connect(q.g);if(i){e.gain.setValueAtTime(0,Math.max(0,a));e.gain.setValueAtTime(0,T);e.gain.linearRampToValueAtTime(1,T+this.UB)}
  if(!ende){const z=T+this.ST;e.gain.setValueAtTime(1,z);e.gain.linearRampToValueAtTime(0,z+this.UB)}s.start(Math.max(a,n),Math.max(0,n-a));if(!ende)s.stop(T+this.ST+this.UB+.02);
  q.L.push(s);q.i=i+1;s.onended=()=>{s.disconnect();e.disconnect();q.L=q.L.filter(x=>x!=s);if(ende&&this.q==q){this.q=null;this.spiel()}}},
 async weiter(q){const i=q.i;q.holt=true;let b=null;try{b=await this.stueck(q.l[i])}catch(e){}q.holt=false;if(this.q!=q)return;if(b)this.reih(q,i,b);else{this.spiel()}},
 async lade(f){if(!FUNKDATEN[f])await(this.hol_[f]??=new Promise((ja,nein)=>{const e=document.createElement('script'),zu=g=>{e.remove();delete this.hol_[f];g()};e.src=f+'.js';e.onload=()=>zu(ja);e.onerror=()=>zu(nein);document.head.append(e)}));const D=FUNKDATEN[f];for(const k in FUNKDATEN)if(k!=f)delete FUNKDATEN[k];return D},
 async stueck(s,hz=32000){const u=new Uint8Array(s.length*.75-(s.endsWith('==')?2:s.endsWith('=')?1:0));for(let p=0,k=0;p<s.length;p+=65536){if(p)await new Promise(w=>setTimeout(w));const t=atob(s.slice(p,p+65536));for(let i=0;i<t.length;i++)u[k++]=t.charCodeAt(i)}
  /* mit 32 kHz entpackt braucht ein Stueck am Handy ein Drittel weniger Speicher */
  const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let c;try{c=new O(2,1,hz)}catch(e){c=TON.c}return new Promise((ja,nein)=>{const p=c.decodeAudioData(u.buffer,ja,nein);p?.catch?.(()=>{})})},
 merk(){speich.setz('radio',W)},
 stell(i,sag=true){const n=SENDER.length;W.s=i<-1?n-1:i>=n?-1:i;this.merk();TON.start();if(TON.c){this.spiel();if(W.s>=0&&TON.an)M.rausch(TON.c.currentTime,.22,.12,700,TON.musik,'bandpass',4200)}if(sag)this.sag();this.seite()},
 sag(){const e=$('funk');e.classList.add('auf');clearTimeout(this.uhr);this.uhr=setTimeout(()=>e.classList.remove('auf'),4500)},
 bild(){const s=SENDER[W.s],e=$('funk');e.querySelector('b').textContent=s?s.n:'Radio aus';const kl=e.querySelector('small');kl.textContent=!s?'':this.laedt?'lädt …':this.st?this.st.n:s.a;if(s&&!this.laedt&&this.st?.von){const v=document.createElement('span');v.textContent='von '+this.st.von;kl.append(v)}e.setAttribute('aria-label',(s?'Radio: '+s.n:'Radio aus')+'. Nächster Sender');const p=$('mJetzt');if(p)p.textContent=!s?'Das Radio ist aus.':this.laedt?'Lädt …':this.st?'Gerade läuft: '+this.st.n+(this.st.von?' von '+this.st.von:''):'';$('cMt').textContent=s?s.n:'Aus'},
 seite(){$('mS').value=W.s;$('mu_').value=W.mu;$('fx_').value=W.fx;$('muT').textContent=W.mu?W.mu+' %':'aus';$('fxT').textContent=W.fx?W.fx+' %':'aus';this.bild()},
 takt(){const c=TON.c;if(!c||c.state!='running')return;const l=this.laut();if(l&&this.laeuft!=W.s)this.spiel();if(this.q){this.q.g.gain.setTargetAtTime(l*this.q.v,c.currentTime,.15);const q=this.q,n=c.currentTime;if(!q.holt&&q.i<q.l.length&&n>q.t0+q.i*this.ST-6)this.weiter(q);if(!q.vor&&q.bis-n<20){q.vor=true;/* naechstes Lied schon holen */this.lade(SENDER[W.s]?.L[this.dran()].f).catch(()=>{})}}if(M.an){if(l)M.takt();else M.out?.gain.setTargetAtTime(0,c.currentTime,.15)}}};
/* gemessene Lautheit ausgleichen, damit beim Umschalten kein Sender heraussticht */
const GLEICH={Nordhang:1.4,Couloir:1.2,Abendrot:1.4,'Panoramastraße':1.4,Pulverschnee:1.25,Gipfeltechno:1.25,'Schirmbar House':1.25,Nachtabfahrt:1.2,Windstille:.86,'Stiller Grat':.8,Sonnenterrasse:1.1,Kammweg:1.25,'Hüttenpolka':1.2,Stubenmusi:.9,'Hüttengaudi':1.15};
M.pegel=()=>R.laut()*.5*(M.st?.vol||1)*(GLEICH[M.st?.n]||1);M.ende=()=>R.spiel();
/* ---- Schild waehrend der Fahrt, Seite im Menue, Regler in der Pause ---- */
document.head.insertAdjacentHTML('beforeend',`<style>
#hud .ob #funk{position:absolute;top:108px;right:0;width:max-content;height:auto;max-width:min(250px,58vw);border-radius:22px;display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 11px;background:rgba(16,35,60,.5);color:#fff;text-align:left;pointer-events:auto;text-shadow:none;line-height:1.12}
#funk svg{flex:none}#funk b,#funk small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#funk b{font-weight:600;font-size:15px}#funk small{font-size:13px;max-height:0;opacity:0;transition:max-height .2s,opacity .2s}#funk small span{display:block;overflow:hidden;text-overflow:ellipsis}#funk.auf small{max-height:30px;opacity:1}
#mQ{margin:14px 0 0;font-size:14px}#mQ summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:600}#mQ summary::after{content:'+';margin-left:auto;font-size:20px;font-weight:400}#mQ[open] summary::after{content:'–'}#mQ ul{list-style:none;margin:0;padding:0}#mQ li{margin:0 0 8px}#mQ a{color:#1c4f91}#mQ p{margin:0 0 8px}
#musik{display:none}[data-s=musik] #musik,[data-s=pause] #musik{display:block}[data-s=musik] #wahlen>:not(#musik),[data-s=musik] :is(#hilfe,#quelle,#los){display:none}
[data-s=musik] #zurueck{display:block;position:sticky;bottom:calc(-18px - var(--u));z-index:2;width:calc(100% + 40px);margin:14px -20px calc(-18px - var(--u));padding:10px 20px calc(16px + var(--u));background:#fff}
#musik h2:first-child{margin-top:4px}[data-s=pause] #musik h2:first-child{margin-top:18px}#musik p{margin:8px 0 0;font-size:14px}#musik .schieb span{flex:0 0 60px;min-width:0;text-align:right;font-variant-numeric:tabular-nums}
</style>`);
document.querySelector('#hud .ob').insertAdjacentHTML('beforeend','<button id="funk"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12M9 18a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM19 16a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z"/></svg><span style="min-width:0"><b></b><small></small></span></button>');
$('chips').insertAdjacentHTML('beforeend','<button id="cMu" data-auf="musik"><span><small>Radio</small><b id="cMt"></b></span></button>');
$('wahlen').insertAdjacentHTML('beforeend',`<div id="musik"><h2><label for="mS">Musik</label></h2><select id="mS">${SENDER.map((s,i)=>`<option value="${i}">${s.n} (${s.a})</option>`).join('')}<option value="-1">Musik aus</option></select><p id="mJetzt" role="status"></p><div class="schieb"><label for="mu_">Musik</label><input type="range" id="mu_" min="0" max="100" step="5" aria-label="Lautstärke der Musik in Prozent"><span id="muT"></span></div><div class="schieb"><label for="fx_">Fahrgeräusche</label><input type="range" id="fx_" min="0" max="100" step="5" aria-label="Lautstärke der Fahrgeräusche in Prozent"><span id="fxT"></span></div><details id="mQ"><summary>Lieder und Komponisten</summary><p>Danke an die Musiker, die ihre Lieder frei zur Verfügung stellen.</p><ul>${Object.entries(VON).map(([v,[u,l]])=>`<li><a href="${u}" target="_blank" rel="noopener">${v}</a> (${l?`<a href="https://creativecommons.org/licenses/by/${l}/" target="_blank" rel="noopener">CC BY ${l}</a>`:'<a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0</a>'}): ${D.filter(x=>x.von==v).map(x=>'„'+x.n+'“').join(', ')}</li>`).join('')}</ul><p>Alle Lieder sind neu komprimiert und in der Lautstärke angepasst, viele gekürzt und ausgeblendet. Die Sender sind erfunden.</p></details></div>`);
$('mS').onchange=e=>R.stell(+e.target.value,false);$('funk').onclick=()=>{R.stell(W.s+1);$('funk').blur()};
for(const[i,k]of[['mu_','mu'],['fx_','fx']]){$(i).addEventListener('input',e=>{W[k]=+e.target.value;R.regel();R.seite()});$(i).addEventListener('change',()=>R.merk())}
/* in der Pause steht die Musik unter den Knoepfen, sonst bei den Einstellungen */
const z0=zustand;zustand=function(z){z0(z);if(z=='pause')$('zwei').after($('musik'));else $('wahlen').append($('musik'))};
const frei=()=>SP.z=='faehrt'&&!AUS.offen&&!window.LADEN?.offen&&!window.EINK?.offen&&!FILM.offen&&(!$('gem')||$('gem').hidden);
const t0=takt;takt=function(dt){const f=frei();t0(dt);if(f&&frei()&&(PJ?.li||PJ?.re)&&!PJ.halt1)R.stell(W.s+(PJ.re?1:-1))};
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.matches?.('input,textarea')||e.code!='KeyI'||!frei())return;R.stell(W.s+1)});/* Komma und Punkt gehoeren seit 28.12. dem Sonnenstand */
/* Handy gesperrt oder andere App: alles still, danach geht es weiter */
document.addEventListener('visibilitychange',()=>{const c=TON.c;if(c)(document.hidden?c.suspend():c.resume())?.catch?.(()=>{})});addEventListener('pointerdown',()=>{const c=TON.c;if(c&&c.state!='running'&&SP.lauf)c.resume?.()?.catch?.(()=>{})},true);
$('tab').insertAdjacentHTML('beforeend','<tr><th scope="row">Radio: Sender wechseln</th><td>Steuerkreuz links, rechts</td><td>I</td><td>Schild oben rechts antippen</td></tr>');
$('quelle').insertAdjacentHTML('beforeend','<br><br><b>Musik im Radio:</b> '+Object.entries(VON).map(([v,[,l]])=>v+(l?' (CC BY '+l+')':' (CC0)')).join(', ')+'. Alle Titel mit Links stehen unter Radio, „Lieder und Komponisten“, und in LIZENZEN.txt.');
setInterval(()=>R.takt(),100);R.seite();return R})();
