'use strict';
/* ---------- Snowboard: Geschichten, Aufgaben, Challenges und Schule ----------
   Wer Snowboard faehrt, macht alles am Snowboard. Gegner, Kinder und die Freeride-Gruppe fahren dann auch Snowboard.
   Die Mitfahrer rechnen keine eigene Physik: geschichte.js sagt, wo sie sind und wie eng der Bogen ist, hier wird daraus die Haltung am Board.
   Wer Ski faehrt, merkt davon nichts */
const MITB=(()=>{const an=()=>BRETT.w.sport=='brett',D=Math.PI/180,W=Math.sin;
 /* Boards der Mitfahrer: alles ausser Rennboards und Splitboards, jeder Dritte faehrt Goofy */
 let wahl_=null;const wahl=i=>{wahl_||=BRETTER.L.map((B,k)=>B.k=='am'||B.k=='fr'||B.k=='fs'?k:-1).filter(k=>k>=0);const w=BRETT.pruef({sport:'brett',b:wahl_[(i*5+3)%wahl_.length]});w.goofy=i%3==1?1:0;return w};
 const o={an,wahl,
 /* Fahrt fuer einen Mitfahrer, dazu bekommt seine Figur Board und Softboots */
 neu(T,f,i){const w=wahl(i);BRETT.zieh(f,w);const F=new Brett(T);F.S_=BRETT.werte(w,74);F.tz=w.goofy?-1:1;F.w_=w;F.neuM=true;F.schiene=null;return F},
 /* q: x, y, psi Richtung, om Drehung, v Tempo, lieg er liegt */
 stell(f,F,dt,q){const T=F.T,tz=F.tz,S=F.S,v=q.v,n=F.normal(q.x,q.y),alt=F.p,weit=F.neuM||Math.hypot(alt[0]-q.x,alt[1]-q.y)>9,we=x=>weit?1:dt?1-Math.exp(-dt/x):0,hs=Math.hypot(n[0],n[1]),fa=hs>.03?Math.atan2(n[0],n[1]):q.psi,ru=q.lieg||v<.7;F.neuM=false;
  F.t+=dt;F.p=[q.x,q.y,T.hoehe(q.x,q.y)];F.n=n;if(weit){F.nB=n;F.hf=null}F.air=false;F.sturz=0;F.d=1;F.steht=ru&&!q.lieg;F.v=ru?[0,0,0]:[W(q.psi)*v,Math.cos(q.psi)*v,0];F.H=ru?0:v>13?.35:.1;
  /* im Stand liegt das Board quer zum Hang und die Zehen zeigen ins Tal. In Fahrt schmiert es im Schwung ein wenig, langsam mehr */
  const yz=ru?fa-tz*Math.PI/2:q.psi+cl(q.om*mix(.34,.10,sm(3,13,v)),-.42,.42),dy=wick(yz-F.yaw);F.yaw+=dy*we(ru?.30:.13);
  let zi,kz;const n0=F.nei;if(ru){const s=W(F.yaw),c=Math.cos(F.yaw),b=nrm(sub([s,c,0],mul(n,s*n[0]+c*n[1]))),r=crs(b,n),gc=G_*n[2]*(n[0]*r[0]+n[1]*r[1])-G_*r[2]*(1-n[2]*n[2]),z=Math.atan(-gc/(G_*n[2]));zi=q.lieg?-tz*1.22:z;kz=q.lieg?-tz*.55:Math.sign(z)*Math.max(Math.abs(z)*.95,Math.abs(gc)>.2?.1:0)}
  else{zi=cl(Math.atan(q.om*v/G_),-.95,.95);kz=Math.sign(zi)*Math.min(S.kT,Math.abs(zi)*1.12+.05*sm(.03,.12,Math.abs(zi)))}
  F.nei+=(zi-F.nei)*we(q.lieg?.16:.14);F.kap+=(kz-F.kap)*we(.10);F.knick=F.kap-F.nei;F.dn=dt?cl((F.nei-n0)/dt,-6,6):0;F.omY=ru?0:cl(q.om,-1.6,1.6);F.lx=ru?0:cl(q.om*.7,-1,1);F.landT=9;F.vo=.5;F.pr=0;F.N=1;F.melden(ru?0:v);
  for(let r=Math.min(dt,.1);r>0;r-=1/120)F.federn(Math.min(r,1/120),0,0);const B=F.bild(dt);f.zeige(B.o,B.basis);f.g.visible=true},
 /* wie schnell sich die Fahrtrichtung dreht. Beim Querstellen dreht sich nur das Board, das verschuettet nichts */
 bogen(l,F,dt){const w=Math.atan2(F.v[0],F.v[1]),d=l.bw==null||!dt||F.tempo()<1.5?0:wick(w-l.bw)/dt;l.bw=w;return l.bo=mix(l.bo||0,cl(d,-3,3),Math.min(1,(dt||0)*12))},
 /* Countdown im Rennen: quer stehen, kurz vor dem Start in die Falllinie drehen */
 start(F,psi,cd){F.yaw=psi-F.tz*1.35*sm(.6,1.25,cd);F.d=1;F.nei*=.9;F.kap*=.9;F.knick=F.kap-F.nei;F.omY=0;F.steht=false;F.wartet=false;F.ds=0;F.um_=null;F.melden(0);F.psi=psi;F.gw=wick(F.yaw-psi)},
 /* am Lift: im Sessel haengt das Board am vorderen Fuss, am Buegel steht er seitlich. Gleiche Haltung wie beim Spieler (brettfuss.js) */
 sessel(o,F,t){const S=F.S,tz=F.tz,V=tz>0?'L':'R',H=tz>0?'R':'L',wv=S.B.wv*D,a=.62*tz+.05*W(t*.7),nk=-.10+.04*W(t*1.1),f=nrm([W(a)*Math.cos(nk),Math.cos(a)*Math.cos(nk),W(nk)]),fn=nrm(crs(f,[0,W(.12),Math.cos(.12)])),fz=crs(fn,f),l=o.leg[V],ank=add(l.ank,[-tz*.02,.01+.012*W(t*1.1),0]),cen=add(sub(ank,mul(fz,KP.SOLE)),mul(f,.06)),X=mul(add(mul(f,Math.cos(wv)),mul(crs(fz,f),tz*W(wv))),tz),Yb=nrm(crs(fz,X)),Xb=nrm(crs(Yb,fz)),Zb=crs(Xb,Yb),M=[0,1,2].map(i=>[Xb[i],Yb[i],Zb[i]]),c=sub(add(cen,mul(f,.018)),mul(Yb,.5*S.B.st)),L={};
  for(const k of[V,H]){const q=BH.fussB(M,c,S,tz,k==V);if(k==H)q.cen=add(q.cen,add(mul(Yb,.27),mul(Zb,.022)));q.ank=sub(add(q.cen,mul(colm(q.M,2),KP.SOLE)),mul(q.f,.06));q.kn=ik(o.hip[k],q.ank,KP.LTH,KP.LSH,[SG[k]*.12,1,.55],.985)[0];L[k]=q}for(const k of'LR')o.leg[k]=L[k];return F.legen(o,M,c,0,0)},
 buegel(F,t){const S=F.S,tz=F.tz,H=tz>0?'R':'L',P=BH.P([-.03,-.05,.95],[56,3,0,-3],[44,5,0,-4],[4+14*W(t*.45),1,0,0],[-.12,.30,-.16],[.16,.16,-.42],[-.6,-.6,-.4],[.5,-.75,-.3]);P[2]+=.012*W(t*1.7);P[1]+=.012*W(t*1.1);let h=BH.zuH(P);if(tz<0)h=spiegel(h);const M=[[1,0,0],[0,1,0],[0,0,1]],c=[0,0,0],hi=BH.fussB(M,c,S,tz,false);hi.cen=add(hi.cen,[0,.10,.022]);return F.legen(BH.gelenkeB(h,{M,c,S,tz,F:{[H]:hi}}),M,c,0,0)},
 /* Aufstieg der Gruppe: jeder hat sein Board geteilt. Dafuer gibt es eine zweite Figur, oben kommt die erste zurueck */
 halb(K,bau){for(const g of K){if(!g.F.brett||g.ganz)continue;const f=bau(g.kl);SPLIT.zieh(f,{...g.F.w_,b:o.sp(),m:{},f:{}});g.ganz=g.f;g.f.g.visible=false;g.f=f;g.H.add(f.g);g.sicht_=null}},
 ganz(K){for(const g of K){if(!g.ganz)continue;const f=g.f;g.H.remove(f.g);f.g.traverse(q=>{q.geometry?.dispose();for(const m of[].concat(q.material||[]))m.dispose?.()});g.f=g.ganz;g.ganz=null;g.sicht_=null;g.f.g.visible=true;g.F.neuM=true}},
 /* ---- Aufstiege brauchen ein Splitboard. Wer keines faehrt, bekommt fuer die Aufgabe eines geliehen ---- */
 merk:null,sp(){const L=BRETTER.L,w=BRETT.w;if(L[w.b].k=='sp')return w.b;const i=L.findIndex((B,k)=>B.k=='sp'&&w.kauf.includes('b'+k));return i>=0?i:L.findIndex(B=>B.k=='sp')},
 braucht:m=>!!m.hin?.spur||m.tat=='tour'||m.tat=='teppich',
 leih(m){if(!an()||!o.braucht(m)||o.merk!=null||BRETTER.L[BRETT.w.b].k=='sp')return;o.merk=BRETT.w.b;BRETT.w.b=o.sp();o.frisch();o.zeit=performance.now();o.sag=true},
 zurueck(){if(o.merk==null)return;BRETT.w.b=o.merk;o.merk=null;o.frisch()},
 frisch(){BRETT.neu();if(SP.F?.brett&&!LADER.an){ankleiden('fr');SP.F.hf=null}},
 /* ---- Zielwerte: das Board ist geradeaus und zwischen den Toren etwas langsamer. Die Medaillen sind dadurch gleich schwer ---- */
 TEMPO:.80,ziel(m){if(!an())return m;return m.amB||=(()=>{const q={...m},z=x=>Math.round(x*1.12/5)*5;if(m.uhrz&&m.tat!='bahn')q.uhrz=z(m.uhrz);if(m.gz_)q.gz_=z(m.gz_);if(m.tat=='zeit')q.gr=m.gr.map(z);if(m.grB){q.gr=m.grB;q.ab=m.grB[0];q.voll=m.grB[2];if(m.text)m={...m,text:m.text.replace(m.ab+' km/h',q.ab+' km/h')}}if(m.tat=='tore'&&!m.torii){q.gr=[13,15,17];q.ab=13}if(m.gold)q.gold=m.gold.map(x=>Math.round(x*11.2)/10);if(m.text)q.text=o.text(m.text,m,q);if(m.nein)q.nein=o.text(m.nein,m,q);return q})()},
 text(t,m,q){t=t.replace('Echte Skitour','Echte Splitboard-Tour').replace('eine Skitour','eine Splitboard-Tour').replace('auf den Ski bleiben','auf dem Board bleiben');if(m&&q&&m.uhrz&&m.uhrz!=q.uhrz)t=t.replace(m.uhrz+' Sekunden',q.uhrz+' Sekunden');if(q?.gr)t=t.replace(/15 Tore/,'13 Tore');return t}};
 /* gespeichert wird immer das eigene Board, nie das geliehene */
 BRETT.merk=()=>speich.setz('brett',o.merk==null?BRETT.w:{...BRETT.w,b:o.merk});
 {const t=takt;takt=function(dt){t(dt);if(o.merk==null)return;const G=GESCHICHTE;if(G.lauft()!=null||G.tep||G.L){o.zeit=performance.now();if(o.sag&&SP.z=='faehrt'&&!(SP.rufT>0)){o.sag=false;ruf('Leih-Splitboard','für den Aufstieg, danach bekommst du dein Board zurück')}return}if(LADER.an||SPLIT.an||LIFT.l||FUSS.an||performance.now()-o.zeit<4000)return;o.zurueck()}}
 /* ---- Snowboardschule: dieselben zehn Uebungen am Board ---- */
 {const S=SCHULE,U=S.U,g=U[7].e,h2=U[2].h,GR=/Melon|Mute|Nosegrab|Method|Indy|Stalefish|Crail|Tailgrab|Japan|Double Grab|Shifty/;U[7].e=(e,F,Z)=>F.brett?void(e.a=='sprung'&&GR.test(e.x.trick?.name||'')&&(Z.n=(Z.n||0)+1)):g(e,F,Z);Object.defineProperty(U[2],'h',{get:()=>an()?h2.replace('die Ski quer','das Board quer'):h2});
  /* oben geht es gleich mit der Nose voraus weiter */const ob=S.oben;S.oben=function(){ob.call(this);const F=SP.F;if(F?.brett&&this.nr){F.yaw=Math.atan2(F.v[0],F.v[1]);F.d=1;F.melden(F.tempo())}};
  const n=()=>an()?'Snowboardschule':'Skischule',f=S.fertig;S.fertig=function(){f.call(this);const e=$('sET');if(e.textContent.endsWith('schule beendet'))e.textContent=n()+' beendet'};
  const z=HAUS.zeig;HAUS.zeig=function(){z.call(this);$('cSch').querySelector('b').textContent=n()+', 5 Minuten';$('hSch').textContent=n()+', 5 Minuten';$('schu').setAttribute('aria-label',n())}}
 /* Fast stehen geblieben, quer oder bergauf im Hang: wer dann zur Falllinie oder nach vorne drueckt, springt wie beim Losfahren hinein,
    wer nur zur Seite drueckt, dreht mit kleinen Huepfern wie im Stand. Vorher kroch das Board dort weiter und reagierte nicht. Ueber 5 km/h bleibt alles, wie es ist */
 {const P=Brett.prototype,s=P.schritt;P.schritt=function(dt,E){const v=this.tempo();if(v<1.4&&!this.air&&!(this.sturz>0)&&!this.steht&&!this.schiene&&!this.wartet&&!this.um_&&!this.fertig&&!this.laden&&E.y>-.04){const n=this.n,hs=Math.hypot(n[0],n[1]),fa=Math.atan2(n[0],n[1]),dr=this.d<0?Math.PI:0,ab=wick(fa-this.yaw-dr),x=Math.abs(E.x)>.4?Math.sign(E.x):0,tal=hs>.10&&Math.abs(ab)>.9&&(x?x==Math.sign(ab):E.y>.2),dreh=!tal&&x&&v<.9;
   this.zaeh=tal||dreh?(this.zaeh||0)+dt:0;if(this.zaeh>.4){this.zaeh=0;this.um_={t:0,z:tal?fa+cl(E.x,-1,1)*.5+dr:this.yaw+x*.9};this.hopT=.5}}else this.zaeh=0;return s.call(this,dt,E)}}
 /* Schanzen aus Schnee werfen auch das Board */GESCHICHTE.schanz(Brett.prototype);
 return o})();
