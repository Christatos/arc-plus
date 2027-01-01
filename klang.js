/* ---------- Fahrtton: Wind, Schnee und was dabei passiert ----------
   Alles entsteht aus Rauschen, es wird nichts geladen. Was unter dem Ski liegt, hoert man: weiches Rauschen im Pulver, feines Zischen und Rillen auf der Piste, Schaben beim Rutschen, Kratzen auf Fels.
   Dazu einzelne Geraeusche: Absprung, Landung, Faceshot, knapp an Baum oder Fels vorbei, Schnee von den Zweigen, Sturz.
   In der Helmkamera klingt der Wind dumpf und der Schnee nah, bei Faceshots geht kurz alles zu.
   Die Fahrt wird nur ausgelesen. Math.random bleibt unberuehrt, die gemeinsame Reihe braucht der Sturz. Lautstaerke: Regler Geraeusche bei der Musik (TON.fx) */
const KLANG=window.KLANG=(()=>{let N=null,EZ=null,nr=4711,laufend=0;const z=()=>{nr=(nr*1664525+1013904223)>>>0;return nr/4294967296};
/* ---- Aufbau, sobald der Ton startet ---- */
const bau=c=>{const sr=c.sampleRate,puf=(s,f)=>{const b=c.createBuffer(2,Math.round(sr*s),sr);for(let k=0;k<2;k++)f(b.getChannelData(k));return b},
  /* die Enden gehen ineinander ueber, sonst knackt die Schleife */naht=d=>{const n=Math.round(sr*.05),L=d.length;for(let i=0;i<n;i++){const k=i/n;d[i]=d[i]*Math.sqrt(k)+d[L-n+i]*Math.sqrt(1-k)}return L-n},
  weiss=puf(3.1,d=>{for(let i=0;i<d.length;i++)d[i]=z()*2-1}),
  rosa=puf(3.7,d=>{let a=0,b=0,e=0;for(let i=0;i<d.length;i++){const w=z()*2-1;a=.99765*a+w*.0990460;b=.963*b+w*.2965164;e=.57*e+w*1.0526913;d[i]=(a+b+e+w*.1848)*.22}naht(d)}),
  braun=puf(4.3,d=>{let a=0;for(let i=0;i<d.length;i++){a=(a+.02*(z()*2-1))/1.02;d[i]=a*3.5}naht(d)}),
  /* Griesel: einzelne Koerner, die auf Brille, Jacke und Ski treffen */griesel=puf(2.3,d=>{for(let n=Math.round(d.length/sr*210);n>0;n--){const o=Math.floor(z()*(d.length-500)),l=sr*(.0006+.0030*z()*z()),h=(.12+.88*z()**3)*(z()<.5?-1:1),f=.25+1.1*z();let y=0;for(let i=0;i<l*4&&i<480;i++){y+=((z()*2-1)-y)*Math.min(1,f);d[o+i]+=h*y*Math.exp(-i/l)}}});
 let nq=0;const g=(v,nach)=>{const x=c.createGain();x.gain.value=v;if(nach)x.connect(nach);return x},filt=(typ,f,q,nach,db)=>{const x=c.createBiquadFilter();x.type=typ;x.frequency.value=f;x.Q.value=q;if(db)x.gain.value=db;x.connect(nach);return x},
  quelle=(b,nach,schl=.05)=>{/* jede Schleife beginnt woanders: zwei fast gleich laufende klaengen hohl wie ein Rohr */const q=c.createBufferSource();q.buffer=b;q.loop=true;q.loopEnd=b.duration-schl;q.connect(nach);q.start(0,(nq=(nq+.381966)%1)*(b.duration-schl));return q};
 /* Ausgang: Begrenzer, damit Landung und Sturz nicht uebersteuern; leise, solange jemand erzaehlt */const aus=g(.44,TON.fx),komp=c.createDynamicsCompressor();komp.threshold.value=-9;komp.knee.value=6;komp.ratio.value=7;komp.attack.value=.003;komp.release.value=.12;komp.connect(aus);
 const erz=g(1,komp),helm=filt('lowpass',19000,.5,erz),/* Wind */wi=g(1,helm),w1=g(0,wi),w1F=filt('lowpass',260,.4,w1),w2=g(0,wi),w2F=filt('bandpass',800,.45,w2),w3=g(0,wi),w3F=filt('bandpass',3000,.5,w3);quelle(braun,w1F);quelle(rosa,w2F);quelle(weiss,w3F);
 /* Schnee, wird mit dem Abstand zur Kamera leiser */const nah=g(1,helm),sei=c.createStereoPanner?c.createStereoPanner():g(1);sei.connect(nah);
 const p1=g(0,sei),p1F=filt('bandpass',620,.45,p1),p2=g(0,sei),p2F=filt('bandpass',2600,.4,p2),p3=g(0,sei);quelle(rosa,p1F);quelle(rosa,p2F);quelle(griesel,filt('bandpass',3300,.5,p3),0);
 const h1=g(0,sei),h1F=filt('bandpass',3000,.7,h1),ril=g(1,h1F);quelle(weiss,ril);/* Rillen der gewalzten Piste */const ro=c.createOscillator(),rt=g(0,ril.gain);ro.type='triangle';ro.frequency.value=90;ro.connect(rt);ro.start();
 const s1=g(0,sei),s1F=filt('bandpass',1250,2.2,s1),s2=g(0,sei),s2F=filt('bandpass',3300,2.6,s2),rat=g(1);rat.connect(s1F);rat.connect(s2F);quelle(weiss,rat);
 const f1=g(0,sei);for(const[f,q,v]of[[720,1.8,1],[1900,2.2,.9],[4300,2,.5]])quelle(griesel,filt('bandpass',f,q,g(v*2.4,f1)),0),quelle(weiss,filt('bandpass',f,q,g(v*.5,f1)));
 N={c,weiss,rosa,braun,griesel,komp,erz,helm,w1,w1F,w2,w2F,w3,w3F,nah,sei,p1,p1F,p2,p2F,p3,h1,h1F,ro,rt,s1,s1F,s2,s2F,rat,f1,g,filt,da:new Map(),fs:0,fsT:-9,la:-9,w:0,luft:false,ta:0};
 /* die zwei alten Rauschquellen schweigen */try{TON.w.g.disconnect();TON.k.g.disconnect()}catch(e){}};
/* Regler nur anfassen, wenn sich wirklich etwas aendert */
const geh=(p,v,tc)=>{const a=N.da.get(p);if(a!==undefined&&Math.abs(v-a)<=Math.abs(a)*.012+1e-5)return;N.da.set(p,v);p.setTargetAtTime(v,N.c.currentTime,tc)};
/* ---- ein einzelnes Geraeusch: Rauschen durch ein wanderndes Filter mit eigener Huellkurve ----
   f: Tonhoehen ueber die Dauer verteilt, an: Anschwellen in s, d: Dauer, pan: Seite am Anfang und am Ende */
const puff=(b,{f,q=.7,typ='bandpass',v,an=.006,d=.3,nach=0,pan=[0,0],rate=1,ort=true})=>{if(!N||!TON.an||!SP.lauf||v<.003||laufend>15)return;const c=N.c,t=c.currentTime+.003+nach,s=c.createBufferSource(),F=c.createBiquadFilter(),h=c.createGain();s.buffer=b;s.loop=true;s.loopEnd=b.duration-.05;s.playbackRate.value=rate;F.type=typ;F.Q.value=q;F.frequency.setValueAtTime(f[0],t);f.slice(1).forEach((x,i)=>F.frequency.exponentialRampToValueAtTime(x,t+d*(i+1)/(f.length-1)));
  h.gain.setValueAtTime(0,t);h.gain.linearRampToValueAtTime(v,t+an);h.gain.setTargetAtTime(0,t+an,(d-an)/3.6);let e=h;if(c.createStereoPanner&&(pan[0]||pan[1])){e=c.createStereoPanner();e.pan.setValueAtTime(cl(pan[0],-1,1),t);e.pan.linearRampToValueAtTime(cl(pan[1],-1,1),t+d*.7);h.connect(e)}s.connect(F).connect(h);e.connect(ort=='brille'?N.erz:ort?N.nah:N.helm);laufend++;s.onended=()=>{laufend--;s.disconnect();F.disconnect();h.disconnect();e.disconnect()};s.start(t,z()*Math.max(0,b.duration-.06));s.stop(t+d*1.25+.05)},
 /* dumpfer Koerperschall: tiefer Ton, der absackt */wumm=(v,f0=92,f1=44,d=.2)=>{if(!N||!TON.an||!SP.lauf||v<.01)return;const c=N.c,t=c.currentTime+.003,o=c.createOscillator(),h=c.createGain();o.type='triangle';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);h.gain.setValueAtTime(0,t);h.gain.linearRampToValueAtTime(v,t+.007);h.gain.setTargetAtTime(0,t+.02,d/3.2);o.connect(h).connect(N.nah);o.onended=()=>{o.disconnect();h.disconnect()};o.start(t);o.stop(t+d*1.6)};
const ego=()=>SICHT.v=='ego'&&SP.z=='faehrt'&&!(typeof FILM!='undefined'&&FILM.offen);
const K={get N(){return N},
 /* vn: Tempo senkrecht zum Hang. Weich: Schnee schluckt, es staubt. Fest: beide Ski schlagen auf, der zweite einen Hauch spaeter */
 landung(vn,pf=0){if(!N)return;/* rumpelt er ueber Steine, folgt Schlag auf Schlag: die weiteren leiser */const jz=N.c.currentTime,dl=cl((jz-N.la)/.6,0,1);if(dl<.12)return;N.la=jz;vn*=.55+.45*dl;const k=sm(.8,11,vn),m=(.30+.70*k)*(.4+.6*dl),w=sm(.05,.6,pf),e=ego()?1.25:1;wumm(.80*k**.8*(1-.25*w)*e,104-22*w,46,.16+.10*k);
  puff(N.rosa,{f:[1500-500*w,620,240],q:.4,v:(.35+1.15*k)*(.35+.65*w),an:.012+.02*w,d:.26+.34*k*w});if(w>.25)puff(N.griesel,{f:[3200,2100],q:.35,v:1.3*k*w,an:.03,d:.5+.3*k,nach:.05});
  const h=(1-w)*m;if(h>.05)for(const[n,x]of[[0,1],[.014+.016*z(),.7]]){puff(N.weiss,{f:[1900,1150],q:1.1,v:1.0*h*x,an:.0015,d:.045,nach:n});puff(N.rosa,{f:[520,330],q:1.3,v:1.7*h*x,an:.002,d:.08,nach:n})}},
 absprung(k,w){if(!N)return;puff(N.rosa,{f:[900,2300,3400],q:.6,v:.95*k*(.6+.4*w),an:.018,d:.19});if(w<.5)puff(N.weiss,{f:[2600,1500],q:1,v:.35*k,an:.002,d:.04})},
 /* Schnee im Gesicht */faceshot(k){if(!N)return;const e=ego()?1:({tief:.5,nah:.34,vorn:.3})[SICHT.v]??.2;puff(N.rosa,{f:[2400,1300,560],q:.35,v:1.5*k*e,an:.022,d:.34+.22*k,ort:false,pan:[.25*(z()-.5),.25*(z()-.5)]});puff(N.griesel,{f:[2900,4200],q:.3,v:2.6*k*e,an:.012,d:.40+.25*k,ort:'brille',rate:.8+.3*z()});if(ego())wumm(.16*k,150,70,.12)},
 /* Luftzug knapp an etwas vorbei. seite: 1 rechts, -1 links; kommt von vorn und geht nach hinten weg */vorbei(k,seite,fels){if(!N)return;puff(N.rosa,{f:fels?[700,1900,420]:[480,1350,320],q:.75,v:(fels?1.7:1.4)*k,an:.075,d:.30,pan:[seite*.35,seite*.95]});puff(N.braun,{f:[240,130],typ:'lowpass',q:.5,v:.8*k,an:.05,d:.26,pan:[seite*.3,seite*.7]})},
 /* Zweige streifen, dann rutscht Schnee nach */zweige(k,seite,schnee){if(!N)return;puff(N.griesel,{f:[1500,2500,1300],q:.6,v:2.0*k,an:.03,d:.24,pan:[seite*.4,seite*.9],rate:.75});if(schnee)puff(N.rosa,{f:[1700,800],q:.35,v:.38*k,an:.12,d:.75,nach:.12,pan:[seite*.7,seite*.9]})},
 baum(k){if(!N)return;puff(N.griesel,{f:[1100,1900,900],q:.5,v:2.2*k,an:.004,d:.34,rate:.6});puff(N.weiss,{f:[640,420],q:2.4,v:.6*k,an:.001,d:.05});puff(N.rosa,{f:[1500,600],q:.35,v:.42*k,an:.10,d:1.0,nach:.12})},
 sturz(v,pf){if(!N)return;const k=sm(2,16,v);wumm(.5+.25*k,86,38,.26);puff(N.rosa,{f:[1400,700,300],q:.35,v:.55+.35*k,an:.02,d:.55+.3*pf});puff(N.griesel,{f:[2600,1500],q:.35,v:.9*k,an:.03,d:.8})},
 /* jedes Bild, mit denselben Angaben wie bisher */
 setz(v,kante,luft,pf,ve){const F=SP.F,film=typeof FILM!='undefined'&&FILM.offen,an=TON.an&&SP.lauf&&!SP.pause?1:0,da=an&&(SP.z=='faehrt'||film&&v>.3)?1:0,jetzt=N.c.currentTime,faehrt=da&&(film||!LIFT.l&&!FUSS.an),t=SP.tz,e=ego(),f=(a,b)=>cl(feld(t*a+b,b*1.7)*1.6,-1,1);
  const W=da&&typeof STIMM!='undefined'&&STIMM.wind?STIMM.wind[2]||0:0,b=cl(W,0,1.2),u=f(1.9,3.1),u2=f(6.3,7.7),vw=v*(1+.10*u);
  /* Fahrtwind waechst mit dem Quadrat, wird heller und flattert. Dazu weht es auch im Stand, je nach Wetter */
  const q=Math.min(1.25,(vw/27)**2),in_=b*(.55+.45*f(.55,11.3))+.10;
  geh(N.w1.gain,da*((.13*q+.06*in_)*(1+.35*u2)*(e?1.5:1)),.09);geh(N.w1F.frequency,170+vw*9+90*b,.12);
  geh(N.w2.gain,da*((.20*q+.085*in_)*(1+.25*u)),.10);geh(N.w2F.frequency,(360+vw*27+260*in_)*(1+.16*u),.12);
  geh(N.w3.gain,da*(.034*q*Math.min(1,vw/24)*(1+.25*u2)),.10);geh(N.w3F.frequency,2200+vw*60,.15);
  /* Schnee */let P1=0,P2=0,P3=0,H=0,S1=0,S2=0,FE=0,rt=0;const ei=film?0:F?.eis||0,ri=film?0:F?.rip||0;const sg=sm(.4,14,v),be=cl(F?.beta||0,0,1.5),ph=Math.abs(F?.phi||0),dr=cl(F?.druck??1,0,2.4),tief=F?.brett?.82:1,fest=1-pf,fels=!luft&&F?.aufF>.45?sm(.45,.8,F.aufF):0;
  if(faehrt&&F&&!luft){const st=F.sturz>0,l=.62+.38*dr;
   P1=pf*sg*(.06+.50*sm(.25,.95,ph)**1.3+.42*cl(ve,0,1)+.34*sm(.15,.9,be))*l;P2=pf*sg*(.016+.17*sm(.3,1,ph)**1.3+.16*sm(.1,1,ve)+.11*sm(.15,.9,be))*l;P3=pf*sg*sg*(.05+.60*sm(.35,1,ph)*l);
   H=fest*sg*(.045+.26*sm(.25,1,ph)**1.3*l+.20*sm(.1,.7,be));const ra=sm(.16,.85,be)*sm(2.5,13,v)*fest;S1=.60*ra*l;S2=.34*ra*l;
   /* Eis: die Kante kreischt schon beim kleinsten Rutschen, sonst wird es duenn und hart. Windrippel: schnelles Rattern */if(ei>.01||ri>.01){const k=ei*sm(.5,10,v)*(.10+.9*sm(.02,.30,be))*(.45+.55*sm(.1,.8,ph));S1=Math.max(S1,.50*k*l);S2=Math.max(S2,.46*k*l);H=H*(1-.45*ei)+ri*sg*(.11+.10*sm(.2,1,ph))*l}
   /* gewalzte Piste: der flache Ski laeuft ueber die Rillen */let pi=0;if(fest>.6&&SP.berg!='frei'&&!film)try{pi=SP.T.schnee(F.p[0],F.p[1])<.03?1:0}catch(x){}rt=Math.max(pi*(1-sm(.25,.8,ph))*sm(2,9,v)*.55,ri*.62*sm(2,8,v));
   if(st){const r=sm(.5,9,v);P1=Math.max(P1,.42*r*(.4+.6*pf));P2=Math.max(P2,.14*r);H*=.6;S1*=.4;S2*=.3}
   if(fels){FE=fels*sm(.8,8,v)*cl(.15+1.5*Math.abs(f(31,4.7))*Math.abs(f(13,1.1))*2,0,1)*(st?.35:1);P1*=1-fels;P2*=1-fels;P3*=1-fels;H*=1-.8*fels;S1*=1-.6*fels;S2*=1-.6*fels}}
  const fl=1+.28*f(9.1,2.3),ab=luft?.025:.055;geh(N.p1.gain,P1*fl,ab);geh(N.p1F.frequency,(430+vw*15+260*sm(.2,1,ph))*tief*(1+.14*u),.09);geh(N.p2.gain,P2*fl,ab);geh(N.p2F.frequency,1900+vw*46,.1);geh(N.p3.gain,P3,ab);
  geh(N.h1.gain,H*(1+.15*u2),ab);geh(N.h1F.frequency,(2100+vw*62+900*sm(.3,1,ph))*tief,.08);geh(N.rt.gain,rt,.06);geh(N.ro.frequency,mix(38+vw*8.5,5+vw*1.5,sm(.1,.5,ri)),.08);
  /* rutscht er quer, rattert die Kante */const ra=1+.55*f(23,5.9);geh(N.s1.gain,S1*ra,.022);geh(N.s1F.frequency,(980+vw*17)*tief*(1+.10*u2)*(1+.55*ei),.05);geh(N.s2.gain,S2*ra,.022);geh(N.s2F.frequency,(2900+vw*30)*tief*(1+.08*u)*(1+.35*ei),.05);geh(N.f1.gain,FE,.02);
  /* die Seite, auf der die Kante greift; weiter weg leiser */geh((N.sei.pan||N.sei.gain),N.sei.pan?cl(-(F?.phi||0)*.30,-.3,.3):1,.12);const d=F?Math.hypot(KA.position.x-F.p[0],KA.position.y-F.p[1],KA.position.z-F.p[2]-1):4;geh(N.nah.gain,1.12/Math.sqrt(1+(Math.max(0,d-2)/8)**2),.12);
  /* Helm: hoehen Wind nimmt er weg, bei Schnee vor der Brille geht alles zu */const w=da&&typeof SCHLEIER!='undefined'&&!film?SCHLEIER.w:0;geh(N.helm.frequency,(e?4300:19000)*Math.pow(e?.24:.55,sm(.25,.9,w)),w>N.w?.05:.14);
  if(v>4&&w>.28&&w>N.w+.004&&jetzt-N.fsT>.42&&(N.fs<.12||w>N.fs+.22)){N.fsT=jetzt;K.faceshot(cl(.35+.75*w,0,1))}if(w<N.fs||jetzt-N.fsT<.05)N.fs=w;N.w=w;
  geh(N.erz.gain,(EZ||=$('erz'))&&!EZ.hidden?.42:1,.25);
  /* im Film gibt es keine Ereignisse: Landung an der Flugzeit ablesen */if(!luft){const ta=jetzt-N.ta;if(film&&N.film&&F&&v>.3&&N.luft&&ta>.25)K.landung(Math.min(11,1.5+4.2*Math.min(3,ta)),pf);N.ta=jetzt}N.luft=luft;N.film=film}};
{const s=TON.start;TON.start=function(){const neu=!this.c;s.call(this);if(neu&&this.c)try{bau(this.c)}catch(e){N=null;console.warn('Fahrtton',e)}}}
{const a=TON.setz;TON.setz=function(v,kante,luft,pf=0,ve=0){if(!this.c)return;if(!N)return a.call(this,v,kante,luft,pf,ve);K.setz(v,kante,luft,pf||0,ve||0)}}
/* Ereignisse der Fahrt: Landung, Sturz und Anprall klingen hier statt mit dem alten dumpfen Schlag */
{const a=anzeige;anzeige=function(dt){const e=SP.F?.ereignis,F=SP.F;if(!N||!e||!SP.lauf||SP.z!='faehrt'||!/^(sprung|stoss|sturz)$/.test(e.a))return a(dt);const s=TON.schlag;TON.schlag=()=>{};try{return a(dt)}finally{TON.schlag=s;const pf=F.pf||0;if(e.a=='sprung')K.landung(e.x.vn,pf);else if(e.a=='sturz')K.sturz(F.tempo(),pf);else if(e.x.fels)K.landung(e.x.vn*1.2,0);else if(e.x.leicht)s.call(TON,e.x.vn*.07);else K.landung(e.x.vn,pf)}}}
/* Baum und Fels: windstoss.js sagt, woran er gerade vorbeifaehrt */
{const k=WUCHT.knapp;WUCHT.knapp=function(s,seite,...r){const n=WUCHT.nr;k.call(this,s,seite,...r);if(WUCHT.nr!=n)K.vorbei(.45+.55*s,seite,true)}}
{const b=window.baumSchnee;if(b)window.baumSchnee=(x,k=1)=>{K.baum(cl(k,.25,1));return b(x,k)}}
return K})();
