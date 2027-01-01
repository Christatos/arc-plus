'use strict';
/* ---------- Snowboard: Koerperhaltung ----------
   Eigene Haltungen, nichts davon stammt vom Ski. Beide Fuesse sitzen in der Bindung und wandern mit dem Board, daraus ergeben sich Knie und Becken.
   Gerechnet wird fuer Regular: x zeigt zur Zehenseite, y zur Nose, z vom Schnee weg. Goofy ist gespiegelt.
   Eine Haltung sind 35 Zahlen: Becken x y z, dann Becken, Brust und Kopf je Blickrichtung (Grad im Uhrzeigersinn ab Nose), Beugung nach vorne, Neigung zur Zehenseite und zur Nose,
   Haende ab Schulter im Rahmen der Brust, Ellbogen, Lage der Faust, Knie nach aussen */
const BH=(()=>{
const D=Math.PI/180,mm=(a,b)=>[0,1,2].map(i=>[0,1,2].map(j=>a[i][0]*b[0][j]+a[i][1]*b[1][j]+a[i][2]*b[2][j])),mp=(a,b,f)=>f<=0?a:f>=1?b:a.map((x,i)=>x+(b[i]-x)*f),
/* Lage des Boards: kap Kante (rechts hinunter), pi Nose hoch, gi verdreht gegen den Koerper (im Uhrzeigersinn) */
rahmen=(kap,pi=0,gi=0)=>mm(rot([0,0,1],-gi),mm(rot([1,0,0],pi),rot([0,1,0],kap)));
/* Grundhaltungen. Reihenfolge: Becken x,y,z | Becken gier,nick,neig,seit | Brust ebenso | Kopf ebenso | Hand vorne 3 | Hand hinten 3 | Ellbogen 3+3 | Faust 3+3 | Knie 2 */
const P=(b,B,C,K,hv,hh,ev=[-.55,-.55,-.6],eh=[.55,-.55,-.6],fv=[-.15,-.8,-.5],fh=[.15,-.8,-.5],kn=[.22,-.22])=>[...b,...B,...C,...K,...hv,...hh,...ev,...eh,...fv,...fh,...kn];
const G={
 /* neutral: weich in den Knien, Schultern fast entlang des Boards, Blick nach vorne */
 mitte:P([-.055,0,.90],[74,11,0,0],[61,18,0,0],[14,3,0,0],[-.36,.13,-.25],[.35,.09,-.27]),
 /* Zehenseite: Huefte vor ueber die Kante, Brust auf, Knie druecken zum Schnee */
 zehe:P([.05,.01,.895],[70,3,0,0],[56,6,0,0],[26,1,0,0],[-.38,.12,-.21],[.37,.07,-.21],[-.6,-.5,-.6],[.62,-.5,-.55],[-.2,-.8,-.45],[.25,-.8,-.4],[.12,-.12]),
 /* Fersenseite: sitzt wie auf einem Sessel, Oberkoerper kommt ueber die Zehen, Schultern oeffnen in den Schwung */
 ferse:P([-.17,.0,.70],[64,20,0,0],[46,31,0,0],[-10,3,0,0],[-.37,.17,-.18],[.36,.17,-.20],[-.6,-.5,-.55],[.6,-.45,-.6],[-.2,-.8,-.45],[.2,-.75,-.55],[.26,-.26]),
 /* Rennen mit Hartschuhen: Huefte und Schultern zeigen nach vorne, beide Haende vor dem Koerper */
 mitteR:P([-.05,.0,.86],[46,13,0,0],[34,22,0,0],[6,4,0,0],[-.26,.29,-.24],[.25,.30,-.25],[-.6,-.55,-.55],[.6,-.55,-.55],[-.15,-.8,-.5],[.15,-.8,-.5],[.02,.06]),
 zeheR:P([.03,.03,.81],[44,8,0,0],[34,12,0,0],[24,2,0,0],[-.25,.31,-.18],[.33,.22,-.20],[-.6,-.55,-.55],[.65,-.45,-.55],[-.15,-.8,-.5],[.25,-.75,-.5],[.0,.08]),
 ferseR:P([-.15,.03,.62],[38,20,0,0],[24,29,0,0],[-14,4,0,0],[-.33,.22,-.19],[.22,.37,-.16],[-.65,-.45,-.55],[.6,-.5,-.6],[-.25,-.75,-.5],[.15,-.8,-.5],[.04,.04]),
 /* Tiefschnee: aufrecht, tief in den Knien, Haende offen und ruhig */
 pulver:P([-.07,-.035,.82],[72,12,0,0],[58,19,0,0],[13,2,0,0],[-.38,.14,-.18],[.37,.10,-.21],[-.6,-.5,-.6],[.62,-.5,-.55]),
 /* Hocke im Schuss: tief in den Knien, Oberkoerper flach ueber den Oberschenkeln, Schultern laengs zum Board, nur der Kopf schaut nach vorne. Die Arme liegen eng an, Unterarme auf den Schenkeln */
 hocke:P([-.12,0,.46],[84,50,0,0],[82,66,0,0],[8,15,0,0],[-.06,.02,-.13],[.11,0,-.19],[-.11,-1.12,-.48],[.53,-1.28,-1.18],[-.93,-.10,-.35],[.93,-.10,-.35],[.10,-.09]),
 /* Stand */
 stand:P([-.03,0,.965],[80,6,0,0],[74,8,0,0],[40,2,0,0],[-.15,.14,-.42],[.15,.14,-.42],[-.5,-.75,-.3],[.5,-.75,-.3],[-.1,-.6,-.75],[.1,-.6,-.75],[.10,-.10]),
 /* zusammengezogen vor dem Absprung */
 laden:P([-.12,-.02,.70],[76,26,0,0],[66,40,0,0],[16,2,0,0],[-.28,.10,-.36],[.28,.10,-.36],[-.6,-.7,-.3],[.6,-.7,-.3],[-.2,-.8,-.4],[.2,-.8,-.4]),
 /* durchgestreckt im Absprung, Arme ziehen hoch */
 los:P([-.01,.02,1.0],[76,2,0,0],[66,4,0,0],[14,-2,0,0],[-.36,.24,.06],[.34,.24,.04],[-.6,-.4,-.6],[.6,-.4,-.6]),
 /* Landung: weich und tief, Gewicht mittig, Arme breit */
 land:P([-.13,0,.57],[76,22,0,0],[68,30,0,0],[18,2,0,0],[-.38,.20,-.06],[.38,.20,-.08],[-.6,-.5,-.6],[.6,-.5,-.6],[-.3,-.75,-.4],[.3,-.75,-.4],[.30,-.30]),
 /* Flug: Knie zieht er mit dem Board an (die Hoehe des Boards kommt extra) */
 flug:P([-.06,0,.90],[76,14,0,0],[68,17,0,0],[18,6,0,0],[-.37,.17,-.05],[.36,.15,-.07],[-.6,-.5,-.6],[.6,-.5,-.6],[-.35,-.75,-.3],[.35,-.75,-.3],[.30,-.30]),
 dreh:P([-.05,0,.90],[78,12,0,0],[74,14,0,0],[24,6,0,0],[-.14,.33,-.18],[.14,.33,-.18],[-.7,-.4,-.5],[.7,-.4,-.5],[-.3,-.8,-.3],[.3,-.8,-.3],[.26,-.26])};
/* Griffe. b: Board gegen den Koerper [kap, nose hoch, verdreht, x, y, z], h: Haltung, hand v vorne h hinten, y Stelle laengs (Anteil der Laenge ab Mitte), s 1 Zehenkante -1 Fersenkante 0 Ende */
const GR={
 indy:{b:[-0.01,-0.02,0.02,0.02,-0.02,0.49],h:P([-0.16,0.02,0.9],[77,41,3,1],[85,61,7,-8],[34,-4,0,0],[-.40,.10,.10],[.05,.10,-.5]),z:[{k:'h',y:-.02,s:1}]},
 melon:{b:[0.47,0.08,-0.07,0.01,0.07,0.49],h:P([-0.16,-0.07,0.9],[71,35,2,7],[54,52,2,18],[22,-4,0,0],[-.2,.0,-.5],[.42,.10,.10]),z:[{k:'v',y:.03,s:-1}]},
 mute:{b:[-0.05,0.09,0.1,-0.02,0.03,0.46],h:P([-0.12,0.01,0.9],[87,40,3,2],[90,61,7,9],[30,-4,0,0],[-.05,.10,-.5],[.42,.06,.12]),z:[{k:'v',y:.10,s:1}]},
 stale:{b:[0.38,-0.08,0.1,0.03,-0.05,0.52],h:P([-0.15,0.03,0.9],[95,32,2,-6],[118,45,3,-21],[40,-2,0,0],[-.42,.12,.12],[.15,-.12,-.5]),z:[{k:'h',y:-.07,s:-1}]},
 method:{b:[1.09,0.23,-0.37,-0.34,0.02,0.54],h:P([0,0.02,0.86],[67,-11,-5,0],[48,-16,-9,11],[14,-14,0,0],[-.2,-.3,-.35],[.34,.10,.36],[-.6,-.6,.1],[.6,-.4,-.4]),z:[{k:'v',y:.13,s:-1}]},
 nose:{b:[.06,.52,0,-.02,-.12,.30],h:P([-.12,.0,.86],[66,32,0,12],[48,46,0,18],[10,-6,0,0],[-.2,.35,-.3],[.42,.10,.14]),z:[{k:'v',y:.45,s:0}]},
 tail:{b:[.06,-.52,0,-.02,.12,.30],h:P([-.12,.0,.86],[92,30,0,-12],[112,42,0,-18],[30,-2,0,0],[-.42,.10,.14],[.2,.3,-.3]),z:[{k:'h',y:-.45,s:0}]},
 crail:{b:[0.13,0.36,0.1,0,-0.07,0.37],h:P([-0.13,0.04,0.84],[66,41,1,10],[44,59,1,16],[14,-8,0,0],[-.44,-.06,.12],[.0,.42,-.3]),z:[{k:'h',y:.31,s:1}]},
 japan:{b:[.70,.47,-.09,-.22,.06,.56],h:P([-.10,0,.84],[69,-2,-3,6],[60,12,-5,29],[18,-12,0,0],[-.1,.1,-.5],[.40,.06,.28]),z:[{k:'v',y:.19,s:1}]},
 doppel:{b:[-0.06,0,-0.04,0,0,0.44],h:P([-0.16,0.01,0.86],[81,47,3,0],[86,69,4,0],[26,-10,0,0],[-.1,.2,-.5],[.1,.2,-.5]),z:[{k:'v',y:.20,s:1},{k:'h',y:-.14,s:1}]},
 shiftyL:{b:[0,0,-1.05,0,0,.16],h:P([-.03,0,.90],[62,12,0,0],[84,12,0,0],[14,4,0,0],[-.40,.10,.02],[.40,.12,.02]),z:[]},
 shiftyR:{b:[0,0,1.05,0,0,.16],h:P([-.03,0,.90],[92,12,0,0],[50,14,0,0],[14,4,0,0],[-.40,.10,.02],[.40,.12,.02]),z:[]}};
/* eine ganze Haltung fuer Switch: Becken, Brust und Kopf drehen um die Zehenrichtung zur anderen Seite. nur: bloss der Kopf */
const sw=(Q,m,nur)=>{if(m<.02)return Q;Q=Q.slice();if(!nur)for(const i of[3,7])Q[i]=mix(Q[i],180-Q[i],m);Q[11]=mix(Q[11],mix(180-Q[11],166,.5),m);return Q};
/* aus den 35 Zahlen die 47 des Fahrers */
const q3=(gier,nick,neig,seit)=>qm(qa([0,1,0],neig*D),qm(qa([1,0,0],-seit*D),qm(qa([0,0,1],-gier*D),qa([1,0,0],-nick*D))));
function zuH(p){const h=new Array(47).fill(0);h[0]=p[0];h[1]=p[1];h[2]=p[2];for(let j=0;j<3;j++){const q=q3(p[3+4*j],p[4+4*j],p[5+4*j],p[6+4*j]);for(let i=0;i<4;i++)h[3+4*j+i]=q[i]}
 const M=toM(qm(qa([0,1,0],p[9]*.6*D),qm(qa([1,0,0],-p[10]*.6*D),qa([0,0,1],-p[7]*D)))),t=(i,j)=>{const v=mv(M,[p[i],p[i+1],p[i+2]]);h[j]=v[0];h[j+1]=v[1];h[j+2]=v[2]};
 t(15,29);t(18,32);t(21,35);t(24,38);t(27,41);t(30,44);h[24]=p[33];h[27]=p[34];return h}
/* Gelenke: Fuesse fest am Board (o.M, o.c), Becken rueckt nach, bis beide Beine reichen. Arme, Haende und Ruecken rechnet die gemeinsame Figur */
/* Fuss in der Bindung: vo vorderer */
function fussB(M,c,S,tz,vo){const X=colm(M,0),Y=colm(M,1),Z=colm(M,2),w=(vo?S.B.wv:S.B.wh)*D,f=nrm(add(mul(X,tz*Math.cos(w)),mul(Y,Math.sin(w)))),n=crs(f,Z);return{M:[0,1,2].map(i=>[n[i],f[i],Z[i]]),n,f,cen:sub(add(c,mul(Y,(vo?.5:-.5)*S.B.st)),mul(f,.018)),e:0}}
function gelenkeB(h,o){const{M,c,S,tz}=o,Y=colm(M,1),V=tz>0?'L':'R',Rp=toM([h[3],h[4],h[5],h[6]]),F={},Lx=(KP.LTH+KP.LSH)*(o.voll||.988),mi_=o.eng||.40;let Q=[h[0],h[1],h[2]];
 for(const k of'LR'){const vo=k==V;let fr=o.F?.[k]||fussB(M,c,S,tz,vo);
  fr.ank=sub(add(fr.cen,mul(colm(fr.M,2),KP.SOLE)),mul(fr.f,.06));/* Knie ueber den Zehen, etwas nach aussen */fr.po=o.po?.[k]||add(fr.f,mul(Y,(k=='L'?h[24]:h[27])));F[k]=fr}
 const hu=k=>add(Q,mv(Rp,sub(KP.hip[k],KP.PC0)));
 for(let it=0;it<10;it++)for(const k of'LR'){const x=sub(F[k].ank,hu(k)),l=len(x),g=l>Lx?l-Lx:l<mi_?l-mi_:0;if(g)Q=add(Q,mul(x,g/l))}
 const hip={L:hu('L'),R:hu('R')},h2=h.slice(),fuss={};h2[0]=Q[0];h2[1]=Q[1];h2[2]=Q[2];for(const k of'LR'){const i=k=='L'?15:18;h2[i]=hip[k][0];h2[i+1]=hip[k][1]+.06;h2[i+2]=0;fuss[k]=hip[k][2]-.80-KP.SOLE}for(let i=23;i<29;i++)h2[i]=i%3==0?1:0;h2[23]=h2[26]=0;h2[24]=h2[27]=1;h2[25]=h2[28]=0;
 const g=gelenke(h2,{feder:0,H:0,fuss,hs:o.hs,hm:o.hm,ho:o.ho||{L:1,R:1},frei:o.frei});g.hip=hip;g.leg={};for(const k of'LR'){const f=F[k];g.leg[k]={...f,kn:ik(hip[k],f.ank,KP.LTH,KP.LSH,f.po,.988)[0]}}return g}
return{G,GR,P,sw,mm,mp,rahmen,zuH,gelenkeB,fussB,D}})();
{const D=Math.PI/180,G=BH.G,mp=BH.mp,ST={am:{pz:0,by:0,ar:0},fr:{pz:-.01,by:-3,ar:.5},fs:{pz:.012,by:6,ar:1},rc:{pz:0,by:0,ar:0}};
const H_=(x,y,T)=>{if(T.eben)return T.hoehe(x,y);try{return netzH(x,y)}catch(e){return T.hoehe(x,y)}};
/* Die Haltung am Schnee aus der Fahrt: t Lage zur Zehenseite, ka Kante zur Zehenseite, ze Richtung der Fahrt gegen das Board, alles im Rahmen fuer Regular */
Brett.prototype.pose=function(dt,Z){const S=this.S,tz=this.tz,v=this.tempo(),rc=S.hart?1:0,{t,ze,ly}=Z,b=this.bh,we=x=>1-Math.exp(-dt/x),a=Math.min(1,Math.abs(t)/.80),pf=this.pf,sst=ST[BRETT.w?.stil]||ST.am;
 /* Blick: ueber die Schulter, die vorausfaehrt. Quer auf der Fersenkante sieht er ins Tal, quer auf der Zehenkante ueber die vordere Schulter */
 const sZ=ze>=0?Math.cos(ze):ze>-2.0||ze>-2.5&&b.s>0?1:-1;b.s+=(sZ-b.s)*we(.13);const s=b.s,br=Math.abs(Math.sin(ze))*sm(1,4,v);b.br+=(br-b.br)*we(.09);
 let p=rc?G.mitteR:G.mitte;const tz_=sm(.02,.70,t)*.98,tf=sm(.02,.70,-t)*.98;p=mp(p,rc?G.zeheR:G.zehe,tz_);p=mp(p,rc?G.ferseR:G.ferse,tf);if(pf>.02&&!rc)p=mp(p,G.pulver,.55*pf*(1-.5*a));
 const st=(1-sm(.6,4,v))*(1-this.hopA);if(st>.01)p=mp(p,G.stand,st*.9);p=p.slice();
 /* Switch und quer: Becken und Brust drehen um die Zehenrichtung herum mit */
 const m=(1-s)/2,W=rc?.55:1;for(const[i,k]of[[3,W],[7,W]])p[i]=mix(p[i],180-p[i],m*k);p[11]=mix(p[11],mix(180-p[11],ze>0?ze/D:166,.5),m);
 if(m>.02)/* die Haende tauschen die Rollen */for(let i=0;i<3;i++){const x=p[15+i],y=p[18+i],z=i?1:-1;p[15+i]=mix(x,y*z,m);p[18+i]=mix(y,x*z,m)}
 {/* beim Querstellen: tiefer, Haende breit, beide Knie federn */const q=b.br*(1-st);p[2]-=.07*q;p[0]-=(t<0?.05:-.03)*q;p[15]-=.06*q;p[18]+=.06*q;p[17]+=.05*q;p[20]+=.07*q;p[4]+=5*q}
 /* Oberkoerper fuehrt in den Schwung, der Blick ist schon beim naechsten */const om=cl(this.omY*tz,-2.4,2.4)*(1-b.br);b.om+=(om-b.om)*we(.11);p[7]+=b.om*(rc?7:10);p[11]+=b.om*(rc?16:21)+cl(this.lx*tz,-1,1)*14*sm(1,5,v)*(1-m);
 p[3]-=sst.by*(1-m*2);p[7]-=sst.by*.6*(1-m*2);p[2]+=sst.pz*(1-a);if(sst.ar==1){/* Freestyle: Arme locker und tiefer */p[17]-=.05*(1-a);p[20]-=.07*(1-a);p[18]+=.03}else if(sst.ar==.5){/* Freeride: die hintere Hand laeuft ruhig hinterher */p[19]-=.08;p[18]+=.03}
 /* Gewicht zwischen den Fuessen */p[1]+=(this.vo-.5)*.42;p[6]+=(this.vo-.5)*14;p[10]+=(this.vo-.5)*10;
 if(this.H>.01)p=mp(p,BH.sw(G.hocke,m),this.H*(1-a*.55)*(1-m*.6)).slice();
 /* Presse: Koerper ueber das Ende schieben, das andere Bein streckt sich */{const x=this.pr;if(Math.abs(x)>.01){const q=Math.abs(x);p[1]+=.24*x;p[2]-=.06*q;p[6]+=-8*x;p[10]+=-6*x;p[4]+=5*q;p[15]-=.06*q;p[18]+=.06*q;p[17]+=.12*q;p[20]+=.12*q;p[33]+=.06*q;p[34]-=.06*q;p[7]+=cl(this.omY*tz,-4,4)*7*q}}
 /* Laden und Ausholen */b.la+=((this.laden?(.35+.65*this.lad)*mix(.15,1,this.nach??1):0)-b.la)*we(this.laden?.075:this.auf_>0?.16:.03);if(b.la>.01)p=mp(p,BH.sw(G.laden,m),b.la*(1-.35*a)).slice();b.wi+=((this.laden?this.wind*tz:0)-b.wi)*we(this.laden?.10:.05);if(Math.abs(b.wi)>.01){p[3]-=9*b.wi;p[7]-=40*b.wi;p[11]-=9*b.wi;/* die Arme holen mit aus */p[15]-=.05*b.wi;p[18]-=.05*b.wi;p[16]-=.08*b.wi;p[19]+=.08*b.wi}
 /* zuerst streckt sich das Bein, auf dem er abspringt: Ollie ueber das Tail, Nollie ueber die Nose */{const x=this.pop>0&&!(this.air&&!this.schiene)?sm(0,.08,this.pop):0;b.po+=(x-b.po)*we(.02);if(b.po>.01){p[1]-=.14*b.po*this.d*(this.stX===undefined?1:1);p[2]+=.10*b.po;p[4]-=12*b.po;p[8]-=16*b.po}}
 return p};
/* Hoppeln: aufs Tail zuruecklehnen, die Nose kommt hoch, vom gebogenen Tail nach vorne abspringen, auf der Nose landen und durchfedern. s ist das Ende, das vorausfaehrt */
Brett.prototype.hopBild=function(P,L2){const A=sm(0,.7,this.hopA),u=this.hopP,s=this.d,lad=sm(.02,.26,u)*(1-sm(.33,.45,u)),fl=u>.36&&u<.80?Math.sin(Math.PI*(u-.36)/.44):0,q=cl((u-.36)/.44,0,1),land=sm(.74,.84,u)*(1-sm(.88,1.0,u)),zug=sm(.32,.42,u)*(1-sm(.46,.66,u)),
 vorn=(.33*lad+fl*mix(.26,-.20,q)-.11*land)*A,hoch=(.21+.07*(this.tbA||0))*fl*A,auf=Math.sin(Math.abs(vorn))*L2*(1-Math.min(1,fl*3))*.86;
 P[1]+=s*(-.19*lad+.05*zug+.09*fl+.10*land)*A;P[2]+=(-.15*lad+.09*zug+.10*fl-.13*land)*A+auf*.45;P[0]-=.03*lad*A;P[4]+=(12*lad-9*zug+7*land)*A;P[8]+=(17*lad-13*zug+10*land)*A;P[6]+=s*(-10*lad+7*zug+4*land)*A;P[10]+=s*(-7*lad+6*zug)*A;
 /* die Arme holen Schwung: hinunter und zurueck, dann nach vorne oben */const sw=(-.9*lad+1.0*zug+.75*fl)*A;for(const i of[15,18]){P[i+2]+=.20*sw;P[i+1]+=.05*sw}P[15]-=.07*fl*A;P[18]+=.07*fl*A;P[7]+=s*(13*lad-12*zug-6*fl)*A;P[3]+=s*(5*lad-5*zug)*A;P[33]+=.05*lad*A;P[34]-=.05*lad*A;
 return[s*vorn,hoch+auf,(.10*lad+.06*land)*A,hoch]};
Brett.prototype.bild=function(dt=0){if(this.sturz>0&&this.pu)return this.bildS(dt);
 const air_=this.air&&!this.schiene,S=this.S,T=this.T,tz=this.tz,v=this.tempo(),we=x=>1-Math.exp(-dt/x),b=this.bh&&this.hf?this.bh:(this.bh={s:Math.cos(this.gw)>=0?1:-1,br:0,om:0,la:0,wi:0,po:0,lu:air_?1:0,cz:0,kn:0,gf:0,ha:0,pi:0,ho:0,bg:0,fl:0,sch:0,kf:0,ldx:0}),D3=(q,m)=>[dot(q,m[0]),dot(q,m[1]),dot(q,m[2])];
 /* Rahmen: der Koerper folgt dem Hang ueber gut zwei Meter */
 if(!this.hf||!this.nB)this.nB=this.n;else{let N=this.n;if(!air_&&v>2.5){const q=1/Math.max(.1,Math.hypot(this.v[0],this.v[1])),x=this.v[0]*q,y=this.v[1]*q,B=cl(.7+.06*v,.85,1.7),H=T.hoehe,g=(H(this.p[0]+x*B,this.p[1]+y*B)-H(this.p[0]-x*B,this.p[1]-y*B))/2/B,gx=-N[0]/N[2],gy=-N[1]/N[2],d=(g-gx*x-gy*y)*sm(2.5,5,v);N=nrm([-gx-d*x,-gy-d*y,1])}this.nB=nrm(add(this.nB,mul(sub(N,this.nB),we(.075))))}
 const n=this.nB,s=Math.sin(this.psi),c=Math.cos(this.psi),fT=nrm(sub([s,c,0],mul(n,s*n[0]+c*n[1]))),rT=crs(fT,n),cg=Math.cos(this.gw),sg=Math.sin(this.gw);let f=add(mul(fT,cg),mul(rT,sg)),r=crs(f,n),u=n,p=sub(this.p,mul(n,this.e));
 const ze=wick(-this.gw)*tz,ly=f[2]/u[2],lu0=b.lu;b.lu+=((air_?1:0)-b.lu)*we(air_?.06:.045);const lu=b.lu;
 const t=(this.nei+(air_||this.steht?0:cl(this.dn,-8,8)*(this.vt||0)))*tz,Z={t,ze,ly};let P=this.pose(dt,Z).slice();
 /* Landung: wie eine gedaempfte Feder, der Oberkoerper kommt einen Moment spaeter */
 let ld=0;if(this.ld&&!air_){const l=this.ld,W=l.w||0,en=1.3+.5*W;l.t+=dt;for(let q=dt;q>1e-6;q-=.01){const d=Math.min(q,.01);if(l.xv<0&&l.x>0)l.auf=Math.min(1,l.auf+d*6);const o=l.om*mix(1,.5,l.auf),z=mix(.62,.84,l.auf);l.xv+=(-o*o*l.x-2*z*o*l.xv)*d;l.x+=l.xv*d;l.y+=(l.x-l.y)*Math.min(1,d/.055)}ld=cl(l.x,-.25,1.1)*(1-sm(.6,en,l.t));const y=cl(l.y,-.25,1.1)*(1-sm(.6,en,l.t));if(ld>0){const GL=BH.sw(G.land,(1-b.s)/2),q=mp0(P,GL,ld);for(let i=0;i<35;i++)P[i]=i<7||i>32?q[i]:mix(P[i],GL[i],Math.max(0,y))}else P[2]-=.10*ld;if(l.t>en)this.ld=null}
 /* Hoehe ueber dem Schnee: Federung */P[2]+=cl(this.feder||0,-.12,.10)*(1-lu);
 /* ---- Board: Kante, Neigung, Hoehe ---- */
 const ka=this.kap;let M,cen=[0,0,0],kap=ka,pi=0,gi=0,bg=0;const L2=S.F.ek/2;
 if(air_||lu>.98&&air_){const z=this.ta<.10?0:this.bis<.30?.10:this.art=='aktiv'?mix(.35,1,sm(.5,1.2,this.ta+this.bis)):.45*sm(.3,1,this.ta+this.bis);b.kn+=(z-b.kn)*we(z>b.kn?.12:.085)}else b.kn*=1-we(.04);
 {const sa=Math.min(1,(this.wq||0)/5),dr=Math.min(1,Math.abs(this.wt||0)/6),act=Math.max(dr,sa),Fl=G.flug.slice();b.kn=Math.max(b.kn,air_?.9*sa*sm(.1,.3,this.ta):0);if(lu>.003){const kn=b.kn;let Q=mp(Fl,G.dreh,Math.min(1,act)*.85).slice();Q[2]=mix(.955,.885,kn);Q[4]+=12*kn+16*sa;Q[8]+=8*kn+26*sa;Q[12]+=6*sa;const m=(1-b.s)/2;for(const i of[3,7])Q[i]=mix(Q[i],180-Q[i],m);Q[11]=mix(Q[11],168-Q[11],m);
   /* Absprung: ganz lang, die Arme ziehen hoch */const ab=this.art=='aktiv'?1-sm(.06,.30,this.ta):0;if(ab>.01)Q=mp(Q,BH.sw(G.los,m),ab).slice();
   /* Schultern fuehren die Drehung, der Kopf sucht die Landung */if(air_){const d=Math.sign(this.wt||1)*tz;Q[7]+=d*dr*26;Q[3]+=d*dr*8;Q[11]+=d*dr*52;/* vor dem Aufkommen Blick und Schultern zurueck in die Fahrt */const q=sm(.45,.12,this.bis);Q[7]-=d*dr*16*q}
   /* Beine strecken sich dem Schnee entgegen */if(air_&&this.bis<.5){const q=sm(.42,.10,this.bis)*(1-.5*sa);Q[2]=mix(Q[2],.955,q);Q[15]=mix(Q[15],-.38,q);Q[18]=mix(Q[18],.38,q)}
   P=mp(P,Q,lu).slice();cen[2]+=.30*b.kn*lu}
  /* Griff */const g=air_&&this.fg&&this.fgG>.01?this.griffArt(this.fg):null;if(g)b.gr=g;const gz=g?this.fgG:0;b.gf+=(gz-b.gf)*we(g?.03:.07);if(b.gf<.004){b.gf=0;b.gr=null}}
 const GR=b.gr?BH.GR[b.gr]:null,gf=GR?sm(0,1,b.gf):0;if(GR){const zu=1,q=GR.b;P=mp(P,BH.sw(GR.h,(1-b.s)/2,1),gf).slice();const f_=gf*lu;kap=mix(kap,q[0]*zu*tz,f_);pi=mix(pi,q[1]*zu,f_);gi=mix(gi,q[2]*zu*tz,f_);cen=[mix(cen[0],q[3]*zu*tz,f_),mix(cen[1],q[4]*zu,f_),mix(cen[2],q[5],f_)]}
 /* eigener Fahrstil, nur fuer den Spieler selbst. In der Hocke, beim Griff und beim Ausholen gilt die Haltung von dort */const eig=!this.S_,le_=eig?STIL.SB.lage():0;if(eig){const z=(1-gf)*(1-.9*this.H)*(1-.6*b.la)*(1-.5*Math.min(1,Math.abs(this.pr)));STIL.SB.pose(P,z*(1-.55*lu),z*(1-.35*lu)*(1-.6*sm(.05,.3,this.hopA||0))*mix(.4,1,Math.max(lu,sm(.6,4,v))),(1-b.s)/2,t*(1-lu))}
 /* Lage: Beine unter dem Koerper hinaus, Becken neigt mit, Brust weniger, der Kopf bleibt aufrecht */
 const kt=ka*tz,wb=S.B.b/2000,am=1-lu,ho0=wb*Math.abs(Math.sin(ka))*Math.tanh(Math.abs(ka)/.05)-.006*Math.min(1,Math.abs(ka)/.15)*(1-this.pf),tt=t;
 const hart=S.hart,lz=P[2],lx=P[0],ct=Math.cos(tt),st_=Math.sin(tt);P[0]=st_*lz+lx*ct*mix(.9,1,lu)+wb*.75*Math.tanh(kt/.12)*Math.cos(kt)*am;P[2]=ct*lz-lx*st_*.55+ho0*.6;cen[2]+=ho0;
 const tg=tt/BH.D;P[5]+=tg*(tt>0?.86:.78);P[9]+=tg*((hart?.80:tt>0?.68:.60)+.30*le_);P[13]+=tg*((hart?.42:.30)+.22*le_);
 /* am Stand und langsam steht er lotrecht, nicht senkrecht zum Hang */{const w=(1-sm(1.5,7,v))*am,al=Math.atan(cl(ly,-.6,.6))/BH.D*w;P[1]+=Math.sin(al*BH.D)*P[2]*.9;P[6]+=al*.9;P[10]+=al*.9;P[14]+=al*.8}
 /* Blick zur Landung: kurz vor dem Aufkommen sucht er die Stelle, auf die er zufaehrt, und laesst sie nicht los, bis er wieder steht. Gilt auch gedreht, im Salto und im Switch.
    Weiter als ueber die Schulter dreht sich der Hals nicht; liegt das Ziel genau im Ruecken, bleibt der Kopf, wo er ist */
 {const zi=air_?sm(.80,.30,this.bis??9):this.ld?1-sm(.45,1.15,this.ld.t):0;b.bl=(b.bl||0)+(zi-(b.bl||0))*we(air_?.06:.10);if(b.bl<=.01)b.bw=0;if(b.bl>.01&&!this.schiene){let R_=null;if(Math.abs(this.q[0])<.99999)R_=toM(this.q);const D_=w=>{if(!R_)return w;const c=[dot(w,rT),dot(w,fT),dot(w,n)],x=i=>dot(R_[i],c);return add(add(mul(rT,x(0)),mul(fT,x(1))),mul(n,x(2)))},V=nrm([this.v[0],this.v[1],this.v[2]*.7]),x=dot(V,D_(r))*tz,y=dot(V,D_(f)),z=dot(V,D_(u)),ws=a=>a-360*Math.round(a/360),
   g=Math.atan2(x,y)/BH.D,rel=ws(g-P[7]),/* dreht er sich gerade von der Stelle weg, fuehrt der Kopf weiter die Drehung, statt zurueckzuschauen */dw=air_?Math.min(1,Math.abs(this.wt||0)/3)*sm(15,65,-rel*Math.sign(this.wt||1)*tz):0,w1=b.bl*sm(.25,.60,Math.hypot(x,y))*(1-sm(125,170,Math.abs(rel)))*(1-dw);b.bw=(b.bw||0)+(w1-(b.bw||0))*we(.07);const w=b.bw;P[11]+=ws(P[7]+cl(rel,-84,84)-P[11])*w;P[12]=mix(P[12],cl(-Math.asin(cl(z,-1,1))/BH.D*.6,-25,30),w)}}
 /* ---- Am Schnee liegt die belastete Kante genau auf der gezeichneten Flaeche ---- */
 if(this.schiene){b.ho*=1-we(.05);b.fl*=1-we(.05);b.bg*=1-we(.05);b.pi*=1-we(.05);const pr=this.pr;pi=b.pi-pr*.20;cen[2]+=b.ho+Math.sin(Math.abs(pr)*.20)*L2*.95;P[2]+=b.ho;bg=Math.abs(pr)*.12}
 else if(!air_){const xe=wb*Math.tanh(ka/.09)*Math.cos(ka),W=q=>add(add(p,mul(r,q[0])),add(mul(f,q[1]),mul(u,q[2]))),ys=[-.95,-.45,0,.45,.95].map(y=>y*L2+S.B.sb/1000),g=ys.map(y=>{const q=W([xe,y,0]);return(H_(q[0],q[1],T)-q[2])*u[2]-this.e});let m=0,k1=0,k2=0,sy=0,sq=0;const y0=S.B.sb/1000,w5=[.7,1,1.2,1,.7];let sw=0;for(let i=0;i<5;i++){m+=g[i]*w5[i];sw+=w5[i]}m/=sw;for(let i=0;i<5;i++){const y=ys[i]-y0;k1+=(g[i]-m)*y*w5[i];sy+=y*y*w5[i]}k1/=sy;k2=((g[0]+g[4])/2-g[2])/(L2*.95)**2*2;const q=this.hf?we(mix(.06,.022,sm(.05,.35,this.landT))):1,frei=1-Math.min(1,Math.abs(this.pr)*1.6);b.ho+=(cl(m,-1.2,1.2)-b.ho)*q;b.pi+=(cl(Math.atan(k1),-.42,.42)-b.pi)*q;b.bg+=(cl(k2,-.3,.3)*frei-b.bg)*q;
  /* Tiefschnee: die Nose schwimmt auf. Gemessen wird, wie tief ihre Spitze steckt */
  let fl=0;const nose=cg>=0?1:-1;if(this.pf>.03&&Math.abs(cg)>.3){const yn=nose>0?S.F.v*.96:-S.F.h*.96,zn=S.F.an(yn)[1],P0=b.pi*nose,tief=this.e-zn-Math.sin(P0)*0*yn,raus=mix(.10,.05,sm(.2,.8,Math.abs(this.nei)))-.10*(this.tauch||0);fl=cl((tief+raus)/Math.abs(yn),0,.30)*this.pf*sm(.6,3.5,v)*(1-sm(.5,1.1,this.beta))}b.fl+=(fl*nose-b.fl)*we(.075);
  const pr=this.pr;pi=b.pi+b.fl-pr*.235;/* Presse: das belastete Ende liegt auf, die Mitte hebt sich */cen[2]+=b.ho+Math.abs(pr)*.235*L2*.62;bg=b.bg+Math.abs(pr)*.10+Math.abs(b.fl)*.2;P[2]+=b.ho*.9+Math.abs(pr)*.05;P[6]+=-(b.pi+b.fl*.35)/BH.D*.25;this.hub_=b.ho;/* Verwindung */}
 else{b.ho*=1-we(.08);b.pi*=1-we(.10);b.fl*=1-we(.12);b.bg*=1-we(.05);pi+=b.pi+b.fl;cen[2]+=b.ho;/* im Absprung zieht zuerst die Nose hoch */if(this.oll&&this.ta<.4)pi+=.30*this.oll*(cg>=0?1:-1)*Math.sin(Math.PI*cl(this.ta/.34,0,1))*(1-gf);P[2]+=b.ho}
 if(this.schiene)this.schienenPose?.(P,b,dt);else if(!air_&&this.hopA>.01){const q=this.hopBild(P,L2);pi+=q[0];cen[2]+=q[1];bg+=q[2];this.hub_=(this.hub_||0)+q[3]}
 M=BH.rahmen(kap,pi,gi);let h=BH.zuH(P);if(tz<0)h=spiegel(h);/* spiegel vertauscht auch die Knie nach aussen */if(tz<0){const x=BH.zuH(P);h[24]=x[27];h[27]=x[24]}
 if(h.some(x=>x!==x))h=this.hf||BH.zuH(G.mitte);if(this.hf){const k=we(this.ueber>0?.14:air_?.05:.042),z2=h[2],a2=this.hf[2];h=misch(this.hf,h,k);if(this.ld&&!air_)h[2]=mix(h[2],mix(a2,z2,we(.014)),1-sm(.1,.4,this.ld.t))}if(this.ueber>0)this.ueber=Math.max(0,this.ueber-dt/.7);this.hf=h;
 if(this.gefuehl&&!air_&&typeof this.wellen=='function'&&dt){/* kleine Unruhe aus dem Schnee, wie bei jedem Fahrer */const z=sm(4,18,v)*(1-lu)*.006,t_=this.t;h=h.slice();h[2]+=z*Math.sin(t_*19)*(1+this.flat*2);h[0]+=z*.5*Math.sin(t_*13+1)}
 const opt={M,c:cen,S,tz,eng:mix(.40,.31,gf),hs:this.hs_,hm:dt?12*dt:9,ho:GR&&gf>.5?Object.fromEntries(['L','R'].map(k=>[k,GR.z.some(z=>(z.k=='v')==(tz>0)==(k=='L'))?0:2])):{L:2,R:2}};opt.frei={L:opt.ho.L==2,R:opt.ho.R==2};let o=BH.gelenkeB(h,opt);
 /* die Hand genau an die Kante fuehren */
 if(GR&&gf>.05&&GR.z.length){h=h.slice();const vor=tz>0?'L':'R',hin=tz>0?'R':'L';for(let it=0;it<2;it++){for(const z of GR.z){const k=z.k=='v'?vor:hin,y=z.y*S.F.L,[hw,zz]=S.F.an(y),q=z.s?[z.s*tz*(hw+.012),y,zz+.012]:[0,(y>0?S.F.v:-S.F.h)-.012*Math.sign(y),S.F.an(y>0?S.F.v-.02:-S.F.h+.02)[1]+.01],zi=add(cen,mv(M,q)),a=o.arm[k],d=sub(zi,a.sh),l=len(d),w=mul(d,Math.max(.12,Math.min(l-.070,.520))/l),j=k=='L'?29:32,g=sm(.25,.95,gf);for(let i=0;i<3;i++)h[j+i]=mix(h[j+i],w[i],it?1:g);const di=mv(M,z.s?[0,-(z.k=='v'?1:-1)*1,.15]:[z.k=='v'?-tz:tz,0,.1]);for(let i=0;i<3;i++)h[(k=='L'?41:44)+i]=mix(h[(k=='L'?41:44)+i],di[i],g);const e=nrm([mix(0,0,1),0,0]);this.griffAb=l-.07}if(gf<.9)break;o=BH.gelenkeB(h,opt)}o=BH.gelenkeB(h,opt)}
 this.hs_={L:o.arm.L.H,R:o.arm.R.H};this.gr={L:o.arm.L.grip,R:o.arm.R.grip};this.sh={L:o.arm.L.sh,R:o.arm.R.sh};this.kx_=kap;
 this.legen(o,M,cen,kap,bg);
 /* Flug: der ganze Koerper dreht um seine Mitte */
 if((Math.abs(this.q[0])<.99999)&&!this.sturz){const lw=len(this.om3),R=toM(air_&&this.vt&&lw>1e-4?qm(qa(mul(this.om3,1/lw),lw*this.vt),this.q):this.q),m=.72,mitte=add(p,mul(u,m)),D=w=>{const c=[dot(w,rT),dot(w,fT),dot(w,n)],x=i=>R[i][0]*c[0]+R[i][1]*c[1]+R[i][2]*c[2];return add(add(mul(rT,x(0)),mul(fT,x(1))),mul(n,x(2)))};r=D(r);f=D(f);u=D(u);p=sub(mitte,mul(u,m))}
 /* beim Abheben und Aufkommen springt nichts: der Rest der alten Lage klingt aus */
 if(dt){const B=[r,f,u],w=air_?1:0,rel=sub(p,this.p);if(b.luft!==undefined&&b.luft!=w&&b.B0){const A=b.B0,O=[0,1,2].map(i=>[0,1,2].map(j=>A[0][i]*r[j]+A[1][i]*f[j]+A[2][i]*u[j])),c_=cl((O[0][0]+O[1][1]+O[2][2]-1)/2,-1,1),al=Math.acos(c_);let ax=[O[2][1]-O[1][2],O[0][2]-O[2][0],O[1][0]-O[0][1]];const l=len(ax);b.off=al>.004&&l>1e-6&&al<2.6?[mul(ax,1/l),al]:null;b.pof=sub(b.p0,rel);if(len(b.pof)>1)b.pof=[0,0,0]}b.luft=w;
  if(b.off){b.off[1]*=1-we(.085);if(b.off[1]<.004)b.off=null;else{const O=rot(b.off[0],b.off[1]);r=mv(O,r);f=mv(O,f);u=mv(O,u)}}if(b.pof){b.pof=mul(b.pof,1-we(.05));p=add(p,b.pof);if(len(b.pof)<.002)b.pof=null}b.B0=[r,f,u];b.p0=sub(p,this.p)}
 const erg={o,basis:[r,f,u,p],fahrt:[rT,fT],cg:cg>=0?Math.max(.36,cg):Math.min(-.36,cg),h};this.lb={...erg,o:{...o,leg:o.beine}};this.lbp=this.p.slice();return erg};
const mp0=(a,b,f)=>a.map((x,i)=>x+(b[i]-x)*f),W0=(p,r,f,u,q)=>add(add(p,mul(r,q[0])),add(mul(f,q[1]),mul(u,q[2])));
/* o bekommt die echten Beine (beine), das Board (brett) und fuer Spur und Staub zwei Beine, an denen das Board haengt */
Brett.prototype.legen=function(o,M,cen,kap,bg){const Y=colm(M,1),X=colm(M,0);o.beine={L:o.leg.L,R:o.leg.R};o.brett={M,c:cen,bg};const m={};for(const k of'LR'){let z=0;m[k]={...o.beine[k],cen,M,f:Y,n:X,e:kap,get bg(){return z+bg},set bg(x){z=x-bg*0}}}o.leg=m;return o};
/* Board aus den beiden Knoecheln, nach einem Sturz und beim Aufstehen */
Brett.prototype.ausFuessen=function(o){const S=this.S,tz=this.tz,V=tz>0?'L':'R',H=tz>0?'R':'L',a=o.leg[V].ank,b=o.leg[H].ank,Y=nrm(sub(a,b));let x=add(o.leg.L.f,o.leg.R.f);x=sub(x,mul(Y,dot(x,Y)));{const kn=mul(add(sub(o.leg.L.kn,o.leg.L.ank),sub(o.leg.R.kn,o.leg.R.ank)),.5),z=nrm(sub(kn,mul(Y,dot(kn,Y))));/* die Schienbeine stehen quer aus dem Board */const xz=mul(crs(Y,z),tz);x=add(mul(nrm(x),.35),mul(xz,1))}const X=mul(nrm(sub(x,mul(Y,dot(x,Y)))),tz),Z=crs(X,Y),M=[0,1,2].map(i=>[X[i],Y[i],Z[i]]),fv=S.B.wv*D,fh=S.B.wh*D,F={};
 for(const k of'LR'){const w=k==V?fv:fh,f=nrm(add(mul(X,tz*Math.cos(w)),mul(Y,Math.sin(w)))),n=crs(f,Z),l=o.leg[k];F[k]={...l,M:[0,1,2].map(i=>[n[i],f[i],Z[i]]),n,f,cen:add(sub(l.ank,mul(Z,KP.SOLE)),mul(f,.06))}}
 const c=mul(add(add(F.L.cen,mul(F.L.f,.018)),add(F.R.cen,mul(F.R.f,.018))),.5);o.leg=F;o.los=null;return this.legen(o,M,c,0,0)};
Brett.prototype.bildS=function(dt){const S=STURZ,O=this.p;if(!this.auf){const b=Fahrt.prototype.bildLiegt.call(this);this.ausFuessen(b.o);return b}
 const a=this.auf,u=cl((a.t+(this.vt||0))/1.45,0,1),s=this.sturz,n=this.n,tz=this.tz;this.sturz=0;const b=this.bild(dt);this.sturz=s;const Z=S.lage({o:{...b.o,leg:b.o.beine},basis:b.basis},[0,0,0]),T=this.T,B=this.S.B;
 /* Zwischenstellung: er sitzt bergseitig im Schnee, das Board quer vor sich, und drueckt sich mit der hinteren Hand hoch */
 if(!a.K2){const[r,f,U,p0]=b.basis,W=(x,y,z)=>add(add(p0,mul(r,x*tz)),add(mul(f,y),mul(U,z))),V=tz>0?'L':'R',H=tz>0?'R':'L',qB=q=>{const m=toM(q);return S.vonM([0,1,2].map(i=>[0,1,2].map(j=>r[i]*m[0][j]+f[i]*m[1][j]+U[i]*m[2][j])))},Q=(g,nk,ne)=>{let q=qm(qa([0,1,0],ne*tz),qm(qa([0,0,1],-g*tz),qa([1,0,0],-nk)));return qB(q)};
  const K=a.K2={P:W(-.44,0,.20),qp:Q(1.45,.05,-.25),qc:Q(1.35,.62,0),qh:Q(1.2,.1,0),A:Z.A,qf:Z.qf,kp:{},g:{},ep:{},di:{}};for(const k of'LR'){K.kp[k]=add(mul(U,1),mul(r,.25*tz))}K.g[H]=W(-.62,-.30,.06);K.g[V]=W(.02,.30,.46);K.ep[H]=add(mul(f,-.6),mul(r,-.6*tz));K.ep[V]=add(mul(f,.5),mul(U,-.5));K.di[H]=mul(f,-1);K.di[V]=nrm(add(mul(U,-1),mul(r,.3*tz)))}
 const K1={...a.K2,A:Z.A,qf:Z.qf},e1=sm(0,.46,u),e2=sm(.44,1,u);let K=S.misch(a.K0,K1,e1,sm(0,.40,u));if(e2>0)K=S.misch(K,Z,e2,sm(.44,.7,u),sm(.5,.97,u));{const ho=(q,r_)=>{const d=(T.hoehe(q[0],q[1])-q[2])*n[2]+r_;return d>0?add(q,mul(n,d)):q};K.P=ho(K.P,.15);for(const k of'LR'){if(u<.4)K.A[k]=ho(K.A[k],.08*(1-u/.4));K.g[k]=ho(K.g[k],.03)}}
 K.P=sub(K.P,O);for(const k of'LR'){K.A={...K.A,[k]:sub(K.A[k],O)};K.g={...K.g,[k]:sub(K.g[k],O)}}const o=S.bau(K);o.los=null;this.ausFuessen(o);return{o,basis:[[1,0,0],[0,1,0],[0,0,1],O.slice()],fahrt:b.fahrt,cg:1,h:b.h}}}
