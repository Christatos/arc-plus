'use strict';
/* ---------- Snowboard: Fahrphysik ----------
   Eine eigene Sportart. Vom Ski (fahrt.js, unveraendert) kommen nur der freie Flug, das Einsinken im Tiefschnee und die Zusammenstoesse mit Baum, Fels, Netz und Haus.
   Am Schnee ist alles neu: EIN Brett mit neun Kontaktstellen entlang der belasteten Kante. Jede traegt einen Teil des Gewichts und greift oder rutscht fuer sich,
   daraus ergeben sich Bogen, Drift und Drehung. Geprueft gegen die Carving-Formel R = Taillierung mal cos(Kantwinkel).
   Vorzeichen: yaw Richtung der Nose (im Uhrzeigersinn), kap Kantwinkel (plus: rechte Kante im Schnee, von der Nose aus gesehen), nei Lage des Koerpers, d 1 Nose voraus, -1 Switch,
   tz auf welcher Seite die Zehen sind: 1 rechts (Regular, linker Fuss vorne), -1 links (Goofy) */
const BRETT=(()=>{
/* kant groesster Kantwinkel (Grad), halt Kantengriff, rate Tempo beim Umkanten, knick wie weit Knie und Huefte zusaetzlich aufkanten, drift wie leicht das Board quer geht,
   dreh Drehen in der Luft, pop Absprung, folgt wie genau der Bogen dem Stick statt der Taillierung folgt, tuck Luftwiderstand */
const STILE={
 am:{n:'All-Mountain',t:'ausgewogen, für alles',kant:55,halt:1,rate:1,knick:.30,drift:1,dreh:1,pop:1,folgt:.86,tuck:1},
 fr:{n:'Freeride',t:'fließend, weich, geländeorientiert',kant:57,halt:.98,rate:.94,knick:.24,drift:1.15,dreh:.92,pop:.95,folgt:.92,tuck:.98},
 rc:{n:'Racing',t:'hohe Kantwinkel, präzise, schnell',kant:74,halt:1.18,rate:1.32,knick:.44,drift:.62,dreh:.66,pop:.72,folgt:.62,tuck:.84},
 fs:{n:'Freestyle',t:'verspielt, dreht und springt leicht',kant:49,halt:.93,rate:1.05,knick:.22,drift:1.4,dreh:1.2,pop:1.22,folgt:.9,tuck:1.05}};
const HALT_P={camber:1,nose:.97,hybrid:.94,rocker:.87},POP_P={camber:1.06,nose:1,hybrid:.96,rocker:.86},SCHW_P={camber:1,nose:.87,hybrid:.95,rocker:.82};
/* hilfe: faengt leichtes Verkanten ab und trimmt im Tiefschnee von selbst */
const STD={sport:'brett',b:0,m:{},stil:'am',goofy:0,hilfe:1,fell:0,harsch:0,bind:0,stock:0,kauf:['b0'],f:{}};
const pruef=w=>{const o=JSON.parse(JSON.stringify(STD));if(!w||typeof w!='object')return o;if(w.sport=='ski')o.sport='ski';const N=BRETTER.L.length;if(Number.isInteger(w.b)&&w.b>=0&&w.b<N)o.b=w.b;if(STILE[w.stil])o.stil=w.stil;
 for(const k of['goofy','hilfe','harsch'])if(w[k]===0||w[k]===1)o[k]=w[k];for(const[k,n]of[['fell',3],['bind',3],['stock',2]])if(Number.isInteger(w[k])&&w[k]>=0&&w[k]<n)o[k]=w[k];
 if(Array.isArray(w.kauf))o.kauf=[...new Set(['b0',...w.kauf.filter(x=>typeof x=='string'&&/^[a-z]+\d{1,3}$/.test(x))])].slice(0,200);
 if(w.m&&typeof w.m=='object')for(const i in w.m){const q=w.m[i],B=BRETTER.L[i];if(!B||!q||typeof q!='object')continue;const z={};for(const[k,,a,b]of BRETTER.REGLER)if(Number.isFinite(q[k]))z[k]=cl(Math.round(q[k]),a,b);o.m[i]=z}
 if(w.f&&typeof w.f=='object')for(const i in w.f){const q=w.f[i];if(BRETTER.L[i]&&Array.isArray(q)&&q.length==3&&q.every(x=>/^#[0-9a-f]{6}$/i.test(x)))o.f[i]=q}return o};
/* Fahrwerte aus Board, Stil, Einstellungen und Gewicht des Fahrers. Dieselben Zahlen zeigt das Datenblatt */
function werte(w,kg=78){const B=BRETTER.mitM(w.b,w.m?.[w.b]),F=BRETTER.form(B),s=STILE[w.stil],fl=B.fl/10,hart=B.k=='rc',br=B.b/1000,
  /* wie weit der 30 cm lange Schuh bei diesem Bindungswinkel ueber die Kante steht: daran streift er bei viel Kante */
  wi=(Math.abs(B.wv)+Math.abs(B.wh))/2*RAD,ueber=Math.max(0,.30*Math.cos(wi)+.095*Math.sin(wi)-br)*500,streif=hart?82-ueber*.35:80-ueber*1.08,kant=Math.min(s.kant,streif,hart?74:62),
  halt=Math.sqrt(F.ek/1.22)*(.84+.30*fl)*HALT_P[B.pr]*s.halt,fla=F.L*br*(1+.25*(B.ta/20)),last=Math.sqrt(kg/78);
 return{B,F,s,hart,kg,M:kg+B.kg+3,Iz:2.1+B.kg*F.L*F.L/12,streif,kT:kant*RAD,kH:(kant-(hart?2:5))*RAD,R:B.R,ek:F.ek,sb:F.sb,halt,flex:fl,knick:s.knick,folgt:s.folgt,drift:s.drift,
  w0:13*(.23/br)**.55*(1-.13*(F.L-1.56))*s.rate*(hart?1.06:1),kr:17*s.rate*(.23/br)**.4,mom:(62+34*fl)*(hart?1.25:1)*(1.6/F.L)*Math.sqrt(s.drift),
  pop:(.70+.50*fl)*POP_P[B.pr]*s.pop,dreh:1.05*(1.56/F.L)**1.1*(1.04-.12*(fl-.5))*s.dreh,
  sink:.86*(.403/fla)**1.5*SCHW_P[B.pr]*last,trim:.545+(B.sb-0)*.0016+(B.pr=='nose'?.03:B.pr=='rocker'?.045:0),
  land:13.4*(.84+.32*fl)*(F.L/1.56)*(hart?.8:1),ruhe:(58+44*fl+(F.L-1.5)*70)*(hart?1.12:1),luft:1.05*s.tuck,reib:1.02*(hart?.92:1),tief:1.12*(.403/fla),daempf:.2,stand:0,schub:1,griff:1}}
/* Balken 0 bis 100 fuer das Datenblatt, aus denselben Werten */
const balken=S=>{const p=(x,a,b)=>Math.round(cl((x-a)/(b-a),0,1)*100);return{Auftrieb:p(1/S.sink,.95,1.75),Kantengriff:p(S.halt,.72,1.26),'Stabilität':p(S.ruhe,60,125),Drehfreudigkeit:p(S.dreh*1.2+S.mom/140-(S.R-7)*.03,.9,2.05),Pop:p(S.pop,.55,1.45),Touring:S.B.k=='sp'?p(1/S.B.kg,.28,.41):0}};
const o={STILE,STD,pruef,werte,balken,w:null,S:null,neu(){this.S=null},masse(){try{return RENN.masse(RENN.w.k)||78}catch(e){return 78}},get s(){return this.S||=werte(this.w,this.masse())}};return o})();
/* wie weit das Board bei wie viel Stick quer steht: wenig verschmiert nur den Schwung, ab der Haelfte rutscht es quer */
const QUERZ=[[0,0],[.1,.10],[.25,.42],[.5,1.0],[.75,1.36],[1,1.5]];
const wick=a=>Math.atan2(Math.sin(a),Math.cos(a));
class Brett extends Fahrt{
 constructor(T,w){super(T,'fr');this.brett=true}
 /* die Fahrwerte kommen immer vom Board. Wer hier Skiwerte hineinschreibt, aendert nichts */
 get S(){return this.S_||BRETT.s}set S(x){}
 neu(){super.neu();const s=this.T.start,tz=this.tz=BRETT.w?.goofy?-1:1;Object.assign(this,{yaw:s.psi-tz*Math.PI/2*(this.T.rennen?0:.92),kap:0,nei:0,dn:0,knick:0,d:1,omY:0,aI:0,ds:0,vo:.5,pr:0,prV:0,prA:0,prT:0,um_:null,wind:0,F_:0,rutsch:0,ve_:0,nd:0,fest:0,landT:9,tor_:0,wegT:0,oll:0,dieB:0,hub_:0,schiene:null,sT:0,hp:null});
  /* der Einbau in spiel.js stellt Skispitzen im Tiefschnee auf, das Board macht das selbst */this.nick={get L(){return 0},set L(x){},get R(){return 0},set R(x){}};this.gw=wick(this.yaw-this.psi)}
 quer(){const l=Math.hypot(this.v[0],this.v[1]);if(l<1.5)return 0;const a=this.air?this.psi+this.gw+this.gierQ():this.yaw;return Math.min(1,Math.abs(Math.sin(a)*this.v[1]-Math.cos(a)*this.v[0])/l)}
 gierQ(){const q=this.q,x=2*(q[1]*q[2]-q[3]*q[0]),y=1-2*(q[1]*q[1]+q[3]*q[3]);return Math.atan2(x,y)}
 /* Schnee an dieser Stelle: mu Halt der sitzenden Kante, sch Reibung der schabenden, fl flaches Brett quer, gl Gleiten, v0 wie weich der Uebergang ist, rau Unruhe */
 schneeArt(){const T=this.T,p=this.p,pf=this.pf,re=!!T.rennen,cm=NEUS.cm,fl=feld(p[0]/8,p[1]/12),h=re?1:.75*(1-sm(4,26,cm)),e=re?sm(-.25,.45,fl):cm<12?sm(.18,.5,fl)*.7*(1-cm/12):0,m=(a,b,c,d)=>mix(mix(mix(a,b,h),c,e),d,pf);
  return{mu:m(2.6,1.95,1.1,1.5),sch:m(.85,.62,.34,.72),fl:m(.11,.07,.03,.46),gl:m(.034,.029,.021,.030),v0:m(.10,.09,.09,.42),e,h,rau:pf>.04&&pf<.6?.6*sm(.04,.2,pf)*(1-sm(.35,.6,pf)):re?.35:0}}
 schritt(dt,E){const T=this.T;this.t+=dt;if(T.rennen){this.druecke(dt,E.sprung);E={...E,sprung:false,dreh:0,tipp:false};if(!this.los_){if(this.wartet||T.vorStart(this.p)<0){this.t=0;E.x=E.kante=0}else this.los_=true}}
  if(this.sturz>0)return this.liegt(dt);const v=len(this.v);this.landT+=dt;
  if(T.frei){this.fest=v<.8&&!this.steht&&!this.fertig&&!this.air&&!this.schiene&&!this.wartet&&this.t>3?this.fest+dt:0;if(this.fest>3.2){const q=T.frei(this.p);this.fest=0;this.p=q.p;this.psi=this.yaw=q.psi;this.nei=this.dn=this.kap=this.knick=this.omY=0;this.n=this.normal(...q.p);this.v=mul(nrm([0,this.n[2],-this.n[1]]),3);this.hf=this.hp=null;this.meld('frei',{})}}
  if(this.fertig)E={x:0,y:-1,kante:0,sprung:false};this.stX=E.x;
  this.H+=(cl(E.y,0,1)*(E.sprung?.4:1)-this.H)*Math.min(1,dt*4.5);
  if(this.schiene)return this.gleitet(dt,E);if(this.air)return this.flieg(dt,E);if(this.steht||this.wartet&&v<.4)return this.halten(dt,E);this.boden(dt,E,v)}
 /* Umrechnen fuer alles rundherum (Kamera, Karte, Schnee, Ton): Richtung der Fahrt, Winkel dazu, Lage im Rahmen der Fahrt */
 melden(v){const y_=this.yaw+(this.d<0?Math.PI:0),tv=v>.3?y_+wick(Math.atan2(this.v[0],this.v[1])-y_)*sm(.4,1.9,v):y_;this.psi=tv;this.gw=wick(this.yaw-tv);this.sw=Math.abs(this.gw)>Math.PI/2?1:0;const s=Math.sin(this.gw);this.beta=Math.asin(Math.min(1,Math.abs(s)));this.seite=(this.sw?-1:1)*Math.sign(s)||1;this.phi=this.nei*this.d;this.dphi=this.dn*this.d;this.om=this.omY}
 boden(dt,E,v){const T=this.T,S=this.S,n=this.n,tz=this.tz,s=Math.sin(this.yaw),c=Math.cos(this.yaw),b=nrm(sub([s,c,0],mul(n,s*n[0]+c*n[1]))),q=crs(b,n),gT=[G_*n[2]*n[0],G_*n[2]*n[1],-G_+G_*n[2]*n[2]],gn=Math.max(1.5,G_*n[2]+(this.N-1)*G_*.5),M=S.M,K=E.kante,pf=this.pf;
  let vl=dot(this.v,b),vq=dot(this.v,q);const tv=v>.6?Math.atan2(this.v[0],this.v[1]):this.yaw+(this.d<0?Math.PI:0);
  {const g=Math.cos(this.yaw-tv);if(v>1&&(this.d>0?g<-.22:g>.22)){this.d=-this.d;/* quer ueber 90 Grad hinaus zaehlt vom anderen Ende */this.ds=-(this.ds||0)}}const d=this.d,g=wick(this.yaw-tv-(d<0?Math.PI:0)),SN=this.schneeArt(),hilfe=BRETT.w?.hilfe!==0;
  this.lx+=(E.x*(E.sprung&&Math.abs(E.y)>.3?.4:1)-this.lx)*Math.min(1,dt*(S.hart?15:11));const lenk=Math.sign(this.lx)*Math.abs(this.lx)**1.3;
  /* Druck auf Nose oder Tail (rechter Stick): das andere Ende hebt ab, das Board laesst sich darauf drehen */
  {const z=T.rennen||this.laden?0:(cl(E.nase||0,0,1)-cl(E.slide||0,0,1))*d*(v>1.5?1:0);this.prV+=((z-this.pr)*110-17*this.prV)*dt;this.pr=cl(this.pr+this.prV*dt,-1.05,1.05);if(!z&&Math.abs(this.pr)<.01&&Math.abs(this.prV)<.05)this.pr=this.prV=0}const pr=Math.abs(this.pr);
  if(E.dreh&&!this.um_&&v>1)this.um_={t:0,z:this.yaw+(Math.sign(E.dreh)||1)*Math.PI-g};if(this.um_){this.um_.t+=dt;if(Math.abs(wick(this.um_.z-this.yaw))<.12||this.um_.t>1.3)this.um_=null}
  /* ---- Querstellen: der Stick nach hinten sagt, wie weit ---- */
  const br=E.sprung?0:cl(-E.y,0,1),fa=Math.atan2(n[0],n[1]),hs=Math.hypot(n[0],n[1]);
  if(br>.04){const x=Math.abs(E.x)>Math.abs(this.lx)?E.x:this.lx;if(!this.ds){const del=wick(tv-fa);this.ds=Math.abs(x)>.18?Math.sign(x):Math.abs(this.nei)>.12?Math.sign(this.nei*d):hs>.05&&Math.abs(del)>.3&&Math.abs(del)<2.6?Math.sign(del):-tz*d}else if(Math.abs(x)>.35&&Math.sign(x)!=this.ds&&(this.dsT=(this.dsT||0)+dt)>.12){this.ds=Math.sign(x);this.dsT=0}else if(Math.abs(x)<=.35)this.dsT=0}else this.ds=0;
  const gz=br>.04?this.ds*pch(QUERZ,br)*sm(.3,1.6,v)*Math.min(1,.72+.28*S.drift):0,wd=this.um_?0:Math.max(sm(.02,.16,br),sm(.32,.75,Math.abs(g))*(pr>.2?0:1));
  /* ---- Was der Fahrer will: Querbeschleunigung a, daraus Lage und Kante ---- */
  const kLim=si=>(si==tz?S.kT:S.kH)*mix(.8,1,K),Rk=S.R*Math.cos(kLim(Math.sign(lenk*d)||1))*1.04,Rm=mix(2.8,mix(S.R*1.3,Rk,K),sm(3.2,8.5,v)),kM=kLim(Math.sign(lenk*d)||1),
   aM=Math.min(v*2.7,v*v/Rm,gn*Math.tan(Math.min(kM,1.18)),gn*mix(SN.mu*S.halt*Math.sin(kM)**.8*.74,9,pf))*mix(1,.88,pf)*(1-.42*this.H*(1-K)),gr_=br>.04?1:1-.62*sm(.6,2,this.rutsch)*sm(3,6,v),gc=dot(gT,q),a=lenk*d*aM*(1-.55*wd*(br>.04?1:0))*(1-.85*Math.min(1,pr*1.6)),/* das Board dreht so schnell, wie der Koerper schon in der Kurve liegt */wz=mix(lenk*aM*gr_,(gn*Math.tan(cl(this.nei,-1.25,1.25))+gc)*d,sm(3.5,7,v)*(lenk*d*this.nei<0?.12:.78)*(1-wd))/Math.max(v,1.7),aF=a-gc,si=Math.sign(aF)||1,t=Math.abs(aF)/gn,km=kLim(si),Rz=v*v/Math.max(Math.abs(a),.04);
  let kS=si*Math.min(km,Math.max(Math.asin(cl((1.15*t/(SN.mu*S.halt))**1.25,0,.96)),Rz<S.R&&Math.sign(a)==si?Math.acos(cl(Rz/S.R,.12,1)):0,Math.atan(t)*.94,t>.03?.10*sm(.03,.10,t):0));if(pf>.2)kS=mix(kS,si*Math.min(km,Math.atan(t)*1.02),pf);/* flacher als der Koerper liegt, steht das Board im Schwung nicht */if(kS*this.nei>0&&Math.abs(kS)>.04)kS=si*Math.max(Math.abs(kS),Math.min(km,Math.abs(this.nei)*.85*(1-sm(.6,1.2,Math.abs(vq)))));
  if(wd>.01){const w=Math.abs(vq)>.35?-Math.sign(vq):(this.ds||1)*d;kS=mix(kS,w*mix(.04,mix(.62,.80,K),br*(.25+.75*br))*(Math.abs(gz)>.1?.22+.78*sm(.3,.85,g/gz):1),wd)}
  if(this.um_)kS=0;kS*=1-Math.min(1,pr*1.5);
  /* die Kante auf der Seite, zu der das Board gerade rutscht, darf nicht in den Schnee */
  /* Umkanten: zuerst dreht das Board flach in die neue Richtung, erst dann beisst die neue Kante */if(kS*vq>0&&wd<.5&&Math.abs(kS)>.05&&(hilfe||Math.abs(lenk)>.15))kS*=1-.82*sm(.03,.30,Math.abs(vq));
  const falsch=kS*vq>0&&Math.abs(vq)>.8&&Math.abs(kS)>.03;if(falsch&&(hilfe||this.landT<.5))kS=-Math.sign(vq)*.035;
  this.aI+=(this.F_/M-this.aI)*Math.min(1,dt*18);const lz=cl(Math.atan(mix(aF,this.aI,mix(aF*this.aI<0?.15:.5,.92,wd))/gn),-km-.06,km+.06)*sm(.2,1.4,v+(hs>.1?1:0)),w0=S.w0*(1-.22*pf)*(1-.14*sm(14,34,v))*(lz*tz<0?.94:1);
  this.dn+=(w0*w0*(lz-this.nei)-1.8*w0*this.dn)*dt;this.nei+=this.dn*dt;this.knick+=(cl(kS-this.nei,-.34,S.knick+(wd>.3?.3:0)*0)*(1)-this.knick)*Math.min(1,dt*S.kr);if(kS*this.nei>=0)this.knick=cl(this.knick,-Math.abs(this.nei)-.12,S.knick+.05);
  const kap0=this.kap;this.kap=cl(this.nei+this.knick,-km-.04,km+.04);const dk=(this.kap-kap0)/dt;
  /* der vordere Fuss kantet zuerst: das Board verwindet sich beim Umkanten */this.tor_+=(cl(dk*.010,-.05,.05)*(1-.55*S.flex)-this.tor_)*Math.min(1,dt*14);
  /* ---- Gewicht zwischen den Fuessen: vorne zum Einleiten, zum Schwungende mittig, im Tiefschnee etwas nach hinten ---- */
  {const ein=cl(Math.abs(dk)*.05,0,.10)+.05*sm(.25,.9,Math.abs(this.lx))*(1-sm(.5,1.1,Math.abs(this.nei))),z=.5+d*(ein-.03*sm(.7,1.1,Math.abs(this.nei))-(hilfe?.055:.0)*pf+.05*this.H-(1-wd)*.17*sm(.5,1.6,this.rutsch)*sm(3,6,v))+.36*this.pr;this.vo+=(z-this.vo)*Math.min(1,dt*7)}
  /* ---- Neun Kontaktstellen ---- */
  const ka=Math.abs(this.kap),sk=Math.sign(this.kap)||1,Rc=S.R*Math.cos(Math.min(ka,78*RAD)),kr=(Rz>Rc?mix(1,Rc/Rz,mix(.985,S.folgt,sm(.05,.4,Math.abs(lenk)))):1)*mix(1,.55,pf)*(1-.8*wd)*(1-Math.min(1,pr*2)),kru=sk*sm(0,.14,ka)/Rc*kr,vor=cl(this.vo,.12,.88),dreiN=[],halb=S.ek/2;let sum=0;
  for(let i=0;i<9;i++){const u=i/4-1,f=Math.exp(-(((u-.42)/.45)**2))*vor+Math.exp(-(((u+.42)/.45)**2))*(1-vor),st=1+(vor-.5)*u*1.6;dreiN[i]=mix(f,.62*Math.max(.05,st),.22+.5*S.flex)*(pr>.02?Math.max(.02,1+u*this.pr*2.4):1);sum+=dreiN[i]}
  let A=0,B1=0,C=0,D=0,H1=0,ru=0;for(let i=0;i<9;i++){const u=i/4-1,y=u*halb+S.sb,ke=this.kap+this.tor_*u*d,e=Math.abs(ke),nl=M*gn*dreiN[i]/sum,sp=vl*(y-S.sb)*kru,vs=vq+this.omY*y-sp,w=Math.abs(vs),sitzt=1-sm(.75,2.4,w),hk=mix(SN.sch*(.16+1.18*Math.sin(e)),SN.mu*S.halt*Math.sin(e)**.8,sitzt),halt=mix(SN.fl*(pr>.3?.5:1),Math.max(hk,SN.fl),sm(.03,.16,e))*(pf>.05?1:1),k=nl*halt*Math.tanh(w/SN.v0)/Math.max(w,1e-3);A+=k;B1+=k*y;C+=k*y*y;D+=k*sp;H1+=k*y*sp;ru+=w*dreiN[i]/sum}
  this.rutsch=ru;
  /* Drehmoment aus Knien, Huefte und Oberkoerper */
  let Md;const Iz=S.Iz;if(this.um_)Md=cl(Iz*(44*wick(this.um_.z-this.yaw)-10*this.omY),-S.mom*3,S.mom*3);else if(pr>.25)Md=cl(Iz*9*(this.lx*5.0*Math.min(1,pr*1.2)*(1-.35*pf)-this.omY),-S.mom*2.4,S.mom*2.4);
  else{const l=S.mom*(1+1.5*wd+.8*sm(6,2,v)+.9*sm(.45,1.6,this.rutsch));Md=cl(Iz*((br>.04?mix(34,62,br):24+20*wd)*wick(gz-g)+(br>.04?14:lenk*d*this.nei<0?15:11)*(wz*(1-.6*wd)*(lenk*d*this.nei<0?1.35:1)-this.omY)),-l,l)}
  /* Beides auf einmal loesen (implizit), dann schwingt nichts auf, egal wie hart die Kante greift */
  const vf=vq+gc*dt,a11=M/dt+A,a22=Iz/dt+C+Iz*1.2,b1=M/dt*vf+D,b2=Iz/dt*this.omY+H1+Md,det=a11*a22-B1*B1,v1=(b1*a22-B1*b2)/det;this.omY=(a11*b2-B1*b1)/det;this.F_=M*(v1-vf)/dt;this.yaw+=this.omY*dt;
  let v2=add(add(this.v,mul(gT,dt)),mul(q,this.F_/M*dt));const vv=len(v2)||1e-6;
  /* Verkanten: die talseitige Kante beisst quer in den Schnee */
  if(this.kap*vq>0&&ka>.07&&Math.abs(vq)>2.6&&!hilfe&&this.landT>.35){this.verk=(this.verk||0)+dt;if(this.verk>.05)return this.stuerz('Verkantet')}else this.verk=0;if(falsch&&hilfe&&Math.abs(vq)>3)this.dfed-=dt*1.5;
  /* auf Eis zu weit hineingelegt */if(!hilfe&&v>7&&Math.abs(this.nei)-Math.atan(Math.abs(this.aI)/gn)>.42)this.wegT+=dt;else this.wegT=Math.max(0,this.wegT-dt*2);if(this.wegT>.4)return this.stuerz('Weggerutscht');
  /* ---- Bremsen in Fahrtrichtung ---- */
  {const lg=len(gT)/G_,ge=1-sm(.22,.55,Math.abs(this.nei)),fz=T.rennen||this.fertig?0:ge*(1-br)*(1-sm(.09,.27,lg));this.ausl=(this.ausl||0)+(fz-(this.ausl||0))*Math.min(1,dt*6);const al=this.ausl,cw=(.50-.25*this.H)*S.luft*(1-LAUF.luft*al),un=sm(S.ruhe,S.ruhe*1.3,v*3.6);this.flat=un*(1-.4*this.H);
   const tf=S.tief*pf*(1-LAUF.tief*al)*cl((this.e-.85*(this.mehr_||0))/.2,0,2.2);let ta=0;/* Trimmung im Tiefschnee: zu viel Gewicht vorne taucht die Nose ein */if(pf>.25){const vor_=d>0?this.vo:1-this.vo;ta=sm(S.trim-.02,S.trim+.16,vor_)*pf*sm(4,10,v);this.nd=Math.max(0,this.nd+dt*(ta*1.7-.55));if(this.nd>1)return this.stuerz('Nose eingetaucht')}else this.nd=Math.max(0,this.nd-dt);this.tauch=(this.tauch||0)+(ta-(this.tauch||0))*Math.min(1,dt*6);
   const w=gn*(SN.gl*S.reib*(1+.45*Math.sin(ka)+.5*un)*(1-LAUF.reib*al)*(this.fertig?3:1)+tf*(.013+.00044*vv*vv)*(1+1.6*ta+.5*Math.max(0,.42-(d>0?this.vo:1-this.vo))))+(T.tief>0?gn*.42*(1-sm(.42,.56,n[2]))*sm(2,7,vv):0)+.5*1.12*cw/M*vv*vv+(this.bel?Math.min(1,this.bel[1])*sm(1.5,6,vv)*7:0);v2=mul(v2,Math.max(0,1-w*dt/vv));
   if(un>.01)this.omY+=un*Math.sin(this.t*21)*Math.sin(this.t*6.7)*1.6*dt*8;
   /* im Flachen schiebt er mit dem hinteren Fuss an */const gf=v>.5?dot(gT,mul(this.v,1/v)):0,will=!this.fertig&&!E.sprung&&br<.05&&pr<.1&&gf<1.1&&!this.wartet&&(E.y>.2?vv<3.6:vv<1.5&&gf<.7);this.stossA+=((will?1:0)-this.stossA)*Math.min(1,dt*(will?4:3));if(this.stossA<.02)this.stossA=0;if(this.stossA>.05){this.anP=(this.anP+dt*.95)%1;const z=Math.max(0,Math.sin(this.anP*2*Math.PI)),r=v>.8?mul(this.v,1/v):mul(b,d);v2=add(v2,mul(r,z*4.6*this.stossA*dt*(1-.4*pf)))}}
  if(this.fertig&&vv<1.2)v2=[0,0,0];if(len(v2)<.75&&(br>.1||this.fertig||hs<.05&&E.y<.2&&!this.stossA)){this.steht=true;this.v=[0,0,0];this.nachher(dt);return}
  /* ---- Weiterfahren und dem Gelaende folgen, oder abheben ---- */
  const p=add(this.p,mul(v2,dt)),zg=T.hoehe(p[0],p[1]),n2=this.normal(p[0],p[1]),frei=x=>p[2]+v2[2]*x-.5*G_*x*x-T.hoehe(p[0]+v2[0]*x,p[1]+v2[1]*x),luft=Math.max(frei(.2),(T.spass||T.rennen)&&v>7?Math.max(frei(.06),frei(.13))-.2:-1),luft2=frei(.1);
  if(E.sprung&&!this.fertig){this.laden=true;this.lad=Math.min(1,Math.max(.32,this.lad)+dt/.5);/* Ausholen: der Oberkoerper dreht gegen die Drehrichtung auf */this.wind+=(cl(E.x,-1,1)-this.wind)*Math.min(1,dt*5)}
  let los=false,warten=false;if(this.laden&&!E.sprung){let tk=9;for(let x=.05;x<.5;x+=.05)if(frei(x)>.06){tk=x;break}
   if(tk>.13&&tk<=.45&&v>5&&this.wart<.5){warten=true;this.wart+=dt}else if((this.pop=(this.pop||0)+dt)<.085&&tk>.09){/* zuerst biegt sich das Tail durch, dann schnellt es */warten=true}
   else{const gut=v>5&&(tk<=.2||this.wart>0);this.oll=E.y>.3?-1:E.y<-.3||!gut?1:0;const ol=this.oll?1.10:1,nv=this.normal(p[0]+v2[0]*.9,p[1]+v2[1]*.9),k=(1.75+2.15*this.lad)*(.82+.18*sm(1,9,v))*(gut?1.12:1)*ol*S.pop*(1-.42*sm(2.5,7,dot(v2,nv)))+(pf>.2?cl(-this.ve*.7,0,.4):0);v2=add(v2,mul(add(mul(n,.6),[0,0,.4]),k));los=true;this.art='aktiv';if(gut&&this.lad>.35)this.meld('kante',{});this.wart=0}}
  const weg_=E.sprung||warten?frei(.06)>.03:luft2>.012,tj=cl(.8/Math.max(v,1),.03,.1),jetzt=!(T.spass||T.rennen)||frei(tj)>-.002;
  if(los||luft>.1&&weg_&&jetzt&&v>7&&!this.klein(p,v2,v,E)){if(!los){this.art='kante';this.spaet=this.laden;this.wart=0;this.oll=0;if(!this.laden)v2=sub(v2,mul(n,Math.min(.026*v,Math.max(0,luft)*2.2+.15)*(.5+.5*this.H)*(T.rennen?.4:1)));if(T.rennen)this.gedr=this.dk0=this.dk}else this.spaet=false;this.hebtAb(p,v2,zg,n,los,E);return}
  if(E.sprung)this.pop=0;if(!E.sprung&&!warten){this.lad=0;this.laden=false;this.wart=this.pop=0;this.wind*=1-Math.min(1,dt*6)}
  const vn=dot(v2,n2),va=sub(v2,mul(n2,vn)),l1=len(v2),l2=len(va);this.v=l2>1e-4?mul(va,(l1*.3+l2*.7)/l2):va;this.p=[p[0],p[1],zg];
  this.N+=((n2[2]+cl(-vn/dt/G_,-1,3.2))-this.N)*Math.min(1,dt*16);if(SN.rau&&v>4)this.N+=SN.rau*sm(4,16,v)*.5*feld(this.p[0]*1.7,this.p[1]*1.7)*Math.min(1,dt*30);this.druck=Math.max(0,this.N)/Math.max(.25,Math.cos(this.nei));this.n=n2;
  this.einsinken(dt,this.druck-.55*sm(.7,2.8,Math.abs(this.dn))*(1-sm(.2,.6,Math.abs(this.nei)))+.5*this.lad*(this.lad<1?1:0));this.federn(dt,-.05*this.lad-.09*this.dk,-(this.N-1)*6*(1-.6*pf));
  /* Presses und Drehungen am Boden */if(pr>.35&&v>2.5){this.prT+=dt;this.prA+=this.omY*dt}else if(this.prT){if(this.prT>.5&&!this.sturz){const g_=Math.round(Math.abs(this.prA)/Math.PI)*180,P=Math.round((25+g_/180*45+Math.min(50,this.prT*22))/5)*5;this.punkte+=P;this.meld('butter',{n:(this.prS>0?'Nosepress':'Tailpress')+(g_?' '+g_:''),p:P})}this.prT=this.prA=0}if(pr>.35)this.prS=this.pr*d;
  this.drift+=(wd*.3-this.drift)*Math.min(1,dt*4);const ruh=Math.abs(this.nei)<.16&&Math.abs(E.x)<.12;this.ruheH+=((ruh?1:0)-this.ruheH)*Math.min(1,dt*3.4);const vE=len(this.v);this.melden(vE);if(vE<.7&&hs>.06&&br<.05&&E.y<=.2&&!this.wartet){/* steht er bergauf, rutscht er von selbst wieder an */this.v=add(this.v,mul([gT[0],gT[1],gT[2]],dt))}
  const y0=this.psi;this.nachher(dt);if(this.psi!=y0)this.yaw+=wick(this.psi-y0)}
 hebtAb(p,v,zg,n,los,E){const P=Math.PI,tv=Math.atan2(v[0],v[1]),g=wick(this.yaw-tv),k=Math.round(g/P),r=g-k*P;Object.assign(this,{psi:tv,gw:k*P,sw:Math.abs(k)%2,sw0:Math.abs(k)%2,gwv:0,q:qa([0,0,1],-r),wt:0,wa:0,wq:0,sumW:[0,0,0],sumL:0,sumK:0,gemeldet:false,ach:null,not:0,notT:0,vorT:0,vorX:0,dm:0,frei_:0,pop:0,tS:0,fg:null,fgG:0,fgV:0,zug:0,gr_:{},ld:null,air:true,ta:0,kn:0,von:p.slice(),absprung:this.lad,laden:false,v,p:[p[0],p[1],Math.max(zg,p[2])],nLuft:n,buP:null,buJ:false,bu:0,um_:null,prT:0,prA:0});
  /* die Drehung entsteht beim Absprung: Ausholen und der Rest der Drehung am Schnee */const wi=los?cl(this.wind*(1.9+2.1*this.absprung)*this.S.dreh,-5.6,5.6):0,w=cl(wi+this.omY*.55*(los?1:.5),-6,6);this.om3=[0,0,-w];this.wt=w;if(Math.abs(w)>1.2){this.ach=[0,0,-Math.sign(w)];this.tS=.12}this.armS=los&&(Math.abs(E.x)>.3||E.y<-.25)?1:0;if(!this.spaet)this.lad=0;this.wind=0;this.kap0_=this.kap;this.nei0_=this.nei*this.d;this.pr=this.prV=0}
 flieg(dt,E){const a=this.air;super.flug(dt,E);if(this.sturz)return;if(this.air){this.yaw=this.psi+this.gw+this.gierQ();this.nei*=Math.exp(-dt*3);this.knick*=Math.exp(-dt*9);this.kap=this.nei+this.knick;this.dn=0;return}
  /* gelandet: das Board steht so, wie es aufgekommen ist */this.yaw=this.psi+this.gw;this.omY=cl(this.gwv||0,-2.6,2.6);this.d=Math.cos(this.gw)<0?-1:1;this.nei*=.8;this.kap=this.nei*.5;this.knick=this.kap-this.nei;this.dn=0;this.F_=this.aI=0;this.gh=0;this.landT=0;this.vo=.5-this.d*.02;this.ds=0;this.gwv=0;if(this.schieneLand?.())return}
 halten(dt,E){const n=this.n,gT=[G_*n[2]*n[0],G_*n[2]*n[1],-G_+G_*n[2]*n[2]],s=Math.sin(this.yaw),c=Math.cos(this.yaw),b=nrm(sub([s,c,0],mul(n,s*n[0]+c*n[1]))),q=crs(b,n),gc=dot(gT,q),z=Math.atan(-gc/(G_*n[2]));this.v=[0,0,0];const f=Math.min(1,dt*5);this.nei+=(z-this.nei)*f;this.dn=0;this.kap+=(Math.sign(z)*Math.max(Math.abs(z)*.95,Math.abs(gc)>.2?.10:0)-this.kap)*f;this.knick=this.kap-this.nei;this.omY*=1-Math.min(1,dt*8);this.N+=(1-this.N)*Math.min(1,dt*6);this.drift*=.95;this.stossA*=.95;this.H*=.95;this.pr*=.9;this.prV=0;this.ruheH+=(1-this.ruheH)*Math.min(1,dt*3);this.F_=this.aI=0;this.vo+=(.5-this.vo)*f;this.lx*=.9;this.federn(dt,0,0);this.einsinken(dt,1);
  /* am Stand mit kleinen Huepfern umdrehen */if(!this.fertig&&Math.abs(E.x)>.35&&!this.wartet)this.omY+=(E.x*1.5-this.omY)*Math.min(1,dt*7);this.yaw+=this.omY*dt;
  if(!this.fertig&&(E.y>.22||E.sprung||this.wartet&&Math.abs(E.x)>.5)&&!(this.T.rennen&&this.T.antauchen&&E.y<=.22)){this.steht=this.wartet=false;const h=Math.hypot(n[0],n[1]),r=h>.05?nrm([gT[0],gT[1],gT[2]]):mul(b,this.d);this.v=mul(r,.95);this.d=Math.cos(wick(this.yaw-Math.atan2(r[0],r[1])))<-.05?-1:1}
  const w=this.wartet;this.melden(0);this.psi=w?this.T.start.psi:this.yaw;this.gw=wick(this.yaw-this.psi);this.beta=w?0:Math.min(1.42,Math.asin(Math.abs(Math.sin(this.yaw-Math.atan2(n[0],n[1])))));this.phi=this.nei;this.nachher(dt)}
 /* welcher Griff ist gemeint: vordere oder hintere Hand, Zehen- oder Fersenkante */
 griffArt(f){if(!f)return null;if(f=='eagle')return'method';if(f=='daffy')return'japan';if(f=='truck')return'doppel';const h=f.at(-1),k=f.slice(0,-1);if(k=='shift')return'shifty'+h;const vorne=(h=='L')==(this.tz>0);return vorne?{safe:'melon',mute:'mute',nose:'nose',tail:'method'}[k]:{safe:'indy',mute:'stale',nose:'crail',tail:'tail'}[k]}
 werten(qe,rueck){const N={melon:'Melon',mute:'Mute',nose:'Nosegrab',method:'Method',indy:'Indy',stale:'Stalefish',crail:'Crail',tail:'Tailgrab',japan:'Japan',doppel:'Double Grab',shiftyL:'Shifty',shiftyR:'Shifty'},PT={method:130,stale:110,japan:120,crail:110,doppel:120,nose:95,tail:95,mute:90,melon:80,indy:75},P2=2*Math.PI,W=len(this.sumW),L=this.sumL>W*1.6?this.sumL:W,um=rueck?Math.round((L-Math.PI)/P2)*2+1:Math.round(L/P2)*2,K=this.sumK,rein=K>2.2&&!rueck&&Math.abs(this.sumW[0])>.955*W,s=K>1.35?Math.max(1,Math.round(Math.abs(this.sumW[0])/P2)):0,g=rein?0:Math.max(0,um)*180,hinten=this.sumW[0]>0,T=[],re=-Math.sign(this.sumW[2]),fs=re*this.tz*(this.sw0?-1:1)<0,sei=fs?'Frontside':'Backside';let p=0;const f=[...new Set(Object.keys(this.gr_).filter(k=>this.gr_[k]>.08).map(k=>this.griffArt(k)))].filter(Boolean),ck=!s&&K>.7&&g>=180;
  if(s&&g>=180)T.push(`${s>1?'Double ':''}${hinten?'Backside Rodeo':'Frontside Misty'} ${g}`);else if(ck)T.push(`${sei} Cork ${g}`);else{if(s)T.push(['','','Double ','Triple '][Math.min(3,s)]+(hinten?'Backflip':'Frontflip'));if(g)T.push(`${sei} ${g}`)}
  p+=g/180*70+(g>=720?80:0)+(g>=1080?120:0)+s*220+(s>1?160:0)+(s&&g>=180?120:0)+(ck?90:0);for(const k of f){T.push(N[k]);const t=Object.keys(this.gr_).filter(q=>this.griffArt(q)==k).reduce((m,q)=>Math.max(m,this.gr_[q]),0);p+=(PT[k]||45)+Math.min(170,t*180)}
  if(!T.length&&this.art=='aktiv'&&this.ta>.32&&this.oll)T.push(this.oll>0?'Ollie':'Nollie'),p+=15;
  p*=Math.abs(qe)<.3?1.15:Math.abs(qe)<.6?1:.75;p=Math.round(p/5)*5;this.trick=T.length?{name:T.join(' '),p,um:Math.max(g/360,s)}:null;if(this.sw0&&this.trick&&p>15){this.trick.name='Switch '+this.trick.name;p=this.trick.p=Math.round(p*1.25/5)*5}if(this.trick){this.punkte+=p;this.beste=Math.max(this.beste||0,p)}}
 stuerz(w){if(this.sturz>0)return;this.schiene=null;const b=this.lb;if(b?.o.beine)b.o.leg=b.o.beine;super.stuerz(w);const P=this.pu;if(P){/* beide Fuesse bleiben am Board, Stoecke hat er keine */P.auf={L:1e9,R:1e9};P.lass={L:1e9,R:1e9};for(const k of'LR'){P.ski[k]={p:[[0,.75,0],[0,-.75,0],[.3,0,0]],v:[[0,0,0],[0,0,0],[0,0,0]],z:[0,0,1],still:9};P.stock[k]={p:[[0,0,0],[0,0,-1.17]],v:[[0,0,0],[0,0,0]],still:9}}}this.dieB=BRETT.s.B.st}
 liegt(dt){super.liegt(dt);const P=this.pu;if(!P||this.auf)return;/* Abstand der Fuesse am Board, die Schienbeine bleiben quer dazu */const a=P.p[14],b=P.p[15],d=sub(b,a),l=len(d)||1e-4,e=(l-this.dieB)/l*.5;for(let j=0;j<3;j++){const x=d[j]*e;a[j]+=x;b[j]-=x;P.p[16][j]+=x*.8;P.p[17][j]-=x*.8;const m=(P.v[14][j]+P.v[15][j])/2;P.v[14][j]+=(m-P.v[14][j])*.5;P.v[15][j]+=(m-P.v[15][j])*.5}}
 aufstehen(w){super.aufstehen(w);if(!this.auf)return;const n=this.n;this.yaw=Math.atan2(n[0],n[1])-this.tz*Math.PI/2*.9;Object.assign(this,{kap:0,nei:0,dn:0,knick:0,omY:0,F_:0,aI:0,pr:0,prV:0,d:1,um_:null,hp:null,landT:0,steht:true,wind:0,gw:wick(this.yaw-this.psi)})}
}
