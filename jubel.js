'use strict';
/* Belohnung und Schreck: merkt sich, wie gut die Fahrt war, loest die Jubelgeste nach schoenen Spruengen aus, laesst ihn schreien, wenn ein Sprung
   schiefgeht, und startet nach einer guten Fahrt den Ski-Flip (Ablauf in zufuss.js, Haltungen in fahrt.js) */
const JUBEL=window.JUBEL={F:null,n:0,guete:0,pech:0,weg:0,sauber:true,im:false,nr:0,
neu(F){this.F=F;this.n=this.guete=this.pech=this.weg=0;this.sauber=true;this.im=false;this.t0=F.t},
/* Die ganze Fahrt muss gut gewesen sein: kein einziger Sturz, mindestens 1200 m Strecke, mindestens drei schoene Spruenge und darunter ein grosser
   (oder vier schoene), kaum verpatzte Landungen. Auf der Streif ohne Tricks reichen zwei weite Spruenge. Eine Fahrt beginnt beim Start, nach dem Lift und nach dem Anschnallen */
gut(){const r=SP.T.rennen;return this.F==SP.F&&this.sauber&&this.weg>=1200&&this.n>=(r?2:3)&&(r||this.guete>=4)&&this.pech*2<=this.n},
schoen(x){const F=SP.F;if(F.drA>.6)return 0;const p=x.trick?.p||0;if(SP.T.rennen)return x.w>=18?1:0;return p>=400||x.w>=45?2:p>=150||x.w>=25&&x.t>1.2?1:0},
bei(e){const F=SP.F;if(F!=this.F||F.t<this.t0)this.neu(F);
 if(e.a=='sturz'){this.sauber=false;this.still(.4);F.jb=null}
 else if(e.a=='sprung'){this.still(.12);const s=this.schoen(e.x);if(e.x.not||F.drA>.6&&e.x.w>12)this.pech++;else if(s){this.n++;this.guete+=s;/* gejubelt wird erst ab zwei ganzen Drehungen: eine Faust, ab drei beide Arme */const um=e.x.trick?.um||0;if(!SP.T.rennen&&!e.x.not&&um>=2)F.jb={t:0,art:um>=3?2:this.nr++%2}}}},
ziel(){if(!this.gut())return false;this.im=true;return true},
takt(){const F=SP.F;if(!F||SP.z!='faehrt')return;if(F!=this.F||F.t<this.t0)this.neu(F);if(LIFT.l||FUSS.an&&FUSS.an!='ab'){this.neu(F);return}if(!FUSS.an&&!F.sturz)this.weg+=F.tempo()*Math.min(.2,F.t-this.t0);this.t0=F.t;
 if(F.not>0&&F.air&&!this.ruft)this.schrei(cl((F.bis||.5)+.05,.45,2.2));if(!F.air&&this.ruft&&!F.sturz)this.still(.12);
 if(this.im&&F.fertig&&!FUSS.an&&!F.air&&!F.sturz&&!LIFT.l&&F.tempo()<1.25){this.im=false;this.flip(1)}
 else if(this.im&&F.sturz)this.im=false,SP.ende=2.6},
flip(ziel){FUSS.start('ab');if(FUSS.an!='ab'){if(ziel)SP.ende=.5;return}FUSS.ju={t:0,ziel:!!ziel,los:false,fang:false};this.weg=0;ruf('Ski-Flip','Belohnung für eine starke Fahrt')},
/* ---- Schrei: Stimme aus Stimmbandpuls und Resonanzen des Vokals A, steigt an, kippt und zittert ---- */
welle(dauer,g0){const sr=TON.c.sampleRate,n=Math.round(sr*dauer),B=TON.c.createBuffer(1,n,sr),d=B.getChannelData(0),R=[[830,95,1],[1290,120,.75],[2750,170,.42],[3500,230,.26],[4400,320,.12]].map(([f,b,a])=>({f:f*(.97+.06*Math.random()),b,a,y1:0,y2:0}));let ph=0,z=0,zi=0,alt=0,m=0;
 for(let i=0;i<n;i++){const t=i/sr,u=t/dauer;if(i%64==0)zi=Math.random()-.5;z+=(zi-z)*.004;
  /* Tonhoehe: rutscht hinauf, haelt mit Zittern, faellt am Ende */const f0=g0*(.72+.34*sm(0,.16,t)-.20*sm(.55,1,u))*(1+.028*Math.sin(2*Math.PI*6.1*t+1.5*Math.sin(3*t))*sm(.12,.4,t)+.22*z);
  ph+=f0/sr;if(ph>=1)ph-=1;const offen=.56,g=ph<offen?.5-.5*Math.cos(Math.PI*2*Math.min(1,ph/offen)**1.5):0;let q=(g-alt)*(34*220/f0)+(Math.random()-.5)*(.05+.16*g);alt=g;
  /* Mund geht auf: erster Resonanzton steigt */const auf=.62+.38*sm(0,.12,t);let s=0;for(const r of R){const w=2*Math.PI*r.f*(r.f<1500?auf:1)/sr,p=Math.exp(-Math.PI*r.b/sr),y=2*p*Math.cos(w)*r.y1-p*p*r.y2+(1-p)*q*2;r.y2=r.y1;r.y1=y;s+=r.a*y}
  d[i]=s*sm(0,.045,t)*(1-sm(.80,1,u));m=Math.max(m,Math.abs(s))}/* leicht angeraut, wie eine ueberschlagende Stimme */if(m>0)for(let i=0;i<n;i++)d[i]=Math.tanh(d[i]*1.9/m)*.92;return B},
schrei(dauer){this.ruft=1;if(!TON.c||!TON.an)return;const c=TON.c,q=c.createBufferSource(),g=c.createGain(),t=c.currentTime;q.buffer=this.welle(dauer+.5,300+70*Math.random());g.gain.setValueAtTime(.34,t);q.connect(g).connect(c.destination);
 /* ein Echo vom Hang */const e=c.createDelay(1),h=c.createGain(),f=c.createBiquadFilter();e.delayTime.value=.31;h.gain.value=.22;f.type='lowpass';f.frequency.value=1500;g.connect(e).connect(f).connect(h).connect(c.destination);q.start(t);this.ton={q,g}},
still(t){this.ruft=0;const x=this.ton;if(!x)return;this.ton=null;const c=TON.c.currentTime;try{x.g.gain.cancelScheduledValues(c);x.g.gain.setTargetAtTime(0,c,t/3);x.q.stop(c+t*2)}catch(e){}}};
