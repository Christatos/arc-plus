'use strict';
/* ---------- Kicker: selbst gebaute Schanzen im freien Gelaende ----------
   Der Spieler waehlt Form, Groesse, Platz und Richtung. Anfahrt und Landung entstehen von selbst aus dem Gelaende darunter.

   Ein Punktgitter je Kicker traegt alles: aus seinen Dreiecken entsteht das Bild, und dieselben Dreiecke liefern T.hoehe fuer die Fahrphysik.
   Sichtbare Form und Kollision koennen deshalb nicht auseinanderlaufen. Die Fahrphysik selbst bleibt, wie sie ist: es gibt keinen Schub und keinen
   Absprungimpuls, der Kicker ist nur Gelaende. Solange kein Kicker steht, gibt T.hoehe genau das zurueck, was es immer zurueckgegeben hat.

   Rahmen eines Kickers: s laengs in Fahrtrichtung (0 an der Kante, davor negativ), q quer nach rechts. w ist die Richtung wie F.psi. Mehr in KICKER.md */
const KICKER=(()=>{
/* h Hoehe von, normal, bis; st Steigung der Kante gegen den Hang (tan); ge gerades Stueck vor der Kante; b Breite oben; v Tempo an der Kante in m/s, auf das die Anfahrt ausgelegt ist;
   fall so viel Fallhoehe darf die Landung haben, sonst wird sie steiler gebaut; lb halbe Breite der Landung */
const FORM={s:{n:'Small',h:[.6,.9,1.3],st:.36,ge:.8,b:3.2,v:9,fall:1.0,lb:4.2},
 m:{n:'Medium',h:[1.1,1.6,2.2],st:.44,ge:1.1,b:4.2,v:11.8,fall:1.7,lb:5},
 l:{n:'Large',h:[2,2.7,3.6],st:.50,ge:1.4,b:5.2,v:15,fall:2.5,lb:6},
 h:{n:'Hip',h:[1.2,1.7,2.4],st:.46,ge:1.1,b:4.4,v:11.5,fall:1.7,lb:7.5,hip:true}},
 REIHE=['s','m','l','h'],G9=9.81,CW=.0033,MU=.031,LMAX=60,LMIN=9;
const grund=k=>FORM[k.f]||FORM.m,/* Groesse 0 bis 1 auf die Hoehe */hoehe_=k=>{const h=grund(k).h;return k.g<.5?mix(h[0],h[1],k.g*2):mix(h[1],h[2],k.g*2-1)},
 /* groessere Kicker sind fuer mehr Tempo gebaut */tempo_=k=>grund(k).v*(.9+.2*k.g);
/* Rampe: runder Uebergang, die letzten Meter gerade. r(s) Hoehe ueber dem Hang, s<=0 */
/* steil: so stark faellt der Hang (tan). Dort richtet sich die Rampe weiter auf, sonst schaute sie noch immer bergab */
const rampe=(k,steil=0)=>{const F=grund(k),h=hoehe_(k),st=F.st*(.94+.12*k.g)+.5*cl(steil-.38,0,.32),Lb=Math.max(1.6,2*(h/st-F.ge)),/* kleine, steile Rampe: das gerade Stueck wird kuerzer, damit sie bis zur Kante steigt */ge=Math.max(.2,h/st-Lb/2),L=Lb+ge;return{h,st,L,b:F.b*(.92+.16*k.g),r:s=>s<=-L?0:s<-ge?st*(s+L)**2/2/Lb:Math.min(h,st*Lb/2+st*(s+ge))}};
const glatt=(A,sg)=>{const n=A.length,B=new Float64Array(n),R=Math.ceil(sg*2.6),K=[];for(let i=-R;i<=R;i++)K.push(Math.exp(-i*i/2/sg/sg));for(let i=0;i<n;i++){let a=0,w=0;for(let j=-R;j<=R;j++){const q=i+j;if(q<0||q>=n)continue;a+=A[q]*K[j+R];w+=K[j+R]}B[i]=a/w}return B};
/* ================= Form rechnen =================
   T Berg, roh Gelaendehoehe ohne diesen Kicker, k {f Form, g Groesse 0..1, x, y, w}. Ergebnis: Gitter und Kennzahlen. frei(s,q) sagt, was im Weg steht */
function rechne(k,roh,weg){const F=grund(k),sw=Math.sin(k.w),cw=Math.cos(k.w),X=(s,q)=>k.x+s*sw+q*cw,Y=(s,q)=>k.y+s*cw-q*sw,
 /* Laengsprofil des Hangs, ueber die Breite gemittelt, dazu die Querneigung. Ein Punkt je Meter */
 A0=-LMAX-16,A1=78,n=A1-A0+1,a=new Float64Array(n),c=new Float64Array(n);
 for(let i=0;i<n;i++){const s=A0+i;let m=0,z=0;for(const q of[-2.6,-1.3,0,1.3,2.6]){const h=roh(X(s,q),Y(s,q));m+=h;z+=h*q}a[i]=m/5;c[i]=z/16.9}
 const ag=glatt(a,3.2),cg=glatt(c,4.5),an=(A,s)=>{const u=cl(s-A0,0,n-1.001),i=Math.floor(u);return A[i]+(A[i+1]-A[i])*(u-i)},grd=s=>an(ag,s),R=rampe(k,(grd(-9)-grd(3))/12),
 /* Laengslinie samt Rampe */lin=s=>grd(s)+(s<=0?R.r(s):0),dl=s=>(lin(Math.min(0,s+.25))-lin(Math.min(0,s+.25)-.5))/.5;
 /* ---- Anfahrt: von der Kante bergauf zurueckrechnen, bis das Tempo auf null ist. Reibung und Luft wie auf harter Piste ---- */
 let L=LMAX,sperr=null;if(weg)for(let s=-1;s>=-LMAX;s-=1){let g=null;for(const q of[-2.2,-1.1,0,1.1,2.2])if(g=weg(X(s,q),Y(s,q)))break;if(g){sperr=g;L=Math.min(L,-s-3);break}}
 const vz=tempo_(k),vor=(von,v0)=>{/* von oben herunter: Tempo an der Kante */let v2=v0*v0;for(let s=-von;s<0;s+=.5){const m=dl(s+.25),e=Math.hypot(1,m);v2+=2*.5*(-G9*m-MU*G9-CW*v2*e);if(v2<1.2)v2=1.2}return Math.sqrt(v2)};
 let La=LMIN;while(La<L&&vor(La,2.2)<vz)La+=1;La=Math.min(La,Math.max(L,0));const v=vor(La,2.2),
 /* ---- Flug von der Kante, ohne Zutun ---- */
 wk=Math.atan(dl(-.3)),z0=lin(-.8),flug=(v,H)=>{const sl=Math.min(.026*v,.3)*.5;let x=-.8,z=z0,vx=v*Math.cos(wk)+sl*Math.sin(wk),vy=v*Math.sin(wk)-sl*Math.cos(wk),t=0,zv=z,P=[[x,z]],hoch=0;while(x<72&&t<6){const V=Math.hypot(vx,vy),d=.0026*V;vx-=vx*d*.02;vy-=(vy*d+G9)*.02;x+=vx*.02;zv=z;z+=vy*.02;t+=.02;P.push([x,z]);const g=x<0?lin(x):H(x);hoch=Math.max(hoch,z-g);if(x>.9&&z<=g){const m=(H(x+1)-H(x-1))/2,e=Math.hypot(1,m),vn=(vx*m-vy)/e;return{x,z:g,t,v:Math.hypot(vx,vy),vn:Math.max(0,vn),fall:vn*vn/2/G9,P,hoch,m}}}return{x,z,t,vn:99,fall:99,P,hoch,m:0}},
 /* Keil: macht die Landung steiler. Er steigt vor dem Kamm an und laeuft unten in den Hang aus. e Entfernung des Aufsprungs */
 keil=(s,o)=>!o.H||s<=o.a||s>=o.e?0:s<o.k?o.H*sm(o.a,o.k,s):o.H*(1-(s-o.k)/(o.e-o.k))*(1+.28*Math.sin(Math.PI*(s-o.k)/(o.e-o.k)));
 let Fl=flug(v,grd),K={H:0};const x0=Fl.x;if(!F.hip)for(let H=.3;Fl.fall>F.fall&&H<=2.4;H+=.3){const o={H,a:x0*.30,k:x0*.62,e:x0*1.55+7},N=flug(v,s=>grd(s)+keil(s,o));/* er muss ueber den Kamm kommen, sonst lieber flacher landen */if(N.x<o.k+.8||N.fall>=Fl.fall-.01)break;K=o;Fl=N}
 /* Hip: neben der Verlaengerung der Rampe steigt ein Ruecken, der zur Seite des Hangs hin abfaellt */
 const qn=an(cg,x0*.8),se=k.se||(qn>0?-1:1),hip=F.hip?{H:mix(1.3,2.3,k.g),a:x0*.28,k:x0*.60,e:x0*1.5+8}:null;if(hip)Fl=flug(v,s=>grd(s)+keil(s,hip)*.87);
 const LA=F.lb,x_=Fl.x,E=Math.min(A1-4,Math.max(x_*1.42+7,(hip||K).e?((hip||K).e)+3:0)),BA=R.b/2+.9,B=LA+4.2+(hip?2:0),s0=-La-5,s1=E+5;
 /* halbe Breite des bearbeiteten Schnees */const hb=s=>s<0?BA:mix(BA,LA,sm(0,Math.max(5,x_*.5),s)),W=(s,q)=>(1-sm(hb(s),hb(s)+(s<0?2.4:3.2),Math.abs(q)))*sm(s0+.8,-La+1,s)*(1-sm(E-6,s1-.8,s)),
 /* quer: die Spur vor dem Kicker fast eben, an der Kante ganz eben, die Landung mit dem Hang */qu=s=>an(cg,s)*(s<-R.L-4?.28:s<0?mix(.10,.28,sm(-1.5,-R.L-4,s)):mix(.10,1,sm(0,Math.max(5,x_*.55),s))),
 hipZ=(s,q)=>{if(!hip)return 0;const u=q*se;/* u>0: Seite, auf der gelandet wird */return keil(s,hip)*(u<-1.8?Math.max(0,1-(-1.8-u)/2.6):1-cl((u+1.8)/(LA+3.4),0,1)**1.15)},
 /* Rampe quer: oben eben, seitlich mit rund 58 Grad geboescht, hinten steil */kz=(s,q)=>{const z=s<=0?R.r(s):R.h-s/.42;if(z<=0)return 0;const u=Math.abs(q)-R.b/2;/* Flanken und Rueckseite sind mit der Schaufel abgestochen, nicht gegossen */const r=u>.1||s>.12?(feld(X(s,q)*2.3,Y(s,q)*2.3)*.13+feld(X(s,q)*.9+5,Y(s,q)*.9)*.10)*Math.min(1,z*1.4)*Math.min(1,Math.max(u-.1,s-.12)*3):0;return u<=0?z+r:Math.max(0,z-u/.62+r)};
 /* ---- Gitter ---- */
 const S=[],Q=[],reihe=(L,a,b,d)=>{const n=Math.max(1,Math.round((b-a)/d));for(let i=0;i<n;i++)L.push(a+(b-a)*i/n)};
 const tr=R.h*.42;reihe(S,s0,-R.L-1,.9);reihe(S,-R.L-1,0,.28);reihe(S,0,tr,.17);reihe(S,tr,tr+1.4,.35);reihe(S,tr+1.4,s1,.9);S.push(s1);
 const qb=R.b/2,qf=qb+R.h*.62+.3;reihe(Q,-B,-qf,.9);reihe(Q,-qf,-qb,.22);reihe(Q,-qb,qb,.45);reihe(Q,qb,qf,.22);reihe(Q,qf,B,.9);Q.push(B);
 const ns=S.length,nq=Q.length,Z=new Float64Array(ns*nq),N0=new Float32Array(ns*nq),KZ=new Float32Array(ns*nq);let ab=0,auf=0;
 for(let i=0;i<ns;i++){const s=S[i],g=grd(s),q0=qu(s),kl=keil(s,K);for(let j=0;j<nq;j++){const q=Q[j],w=W(s,q),h=roh(X(s,q),Y(s,q));N0[i*nq+j]=h;let z=h;if(w>0){const d=g+q0*q-h;if(w>.9){ab=Math.min(ab,d);auf=Math.max(auf,d)}const u=(kl+hipZ(s,q))*w;z=h+d*w+u;KZ[i*nq+j]=u}const e=kz(s,q);KZ[i*nq+j]+=e;Z[i*nq+j]=z+e}}
 const G={k,x:k.x,y:k.y,sw,cw,S,Q,ns,nq,Z,N0,KZ,grd,vz,quer:s=>an(cg,s),s0,s1,B,R,La,v,Fl,wk,E,ab,auf,sperr,x_,LA,hb,K,hip,se,/* Teil, der ganz genau gezeichnet wird: Rampe und Kante */ks:-R.L-1.4,ke:tr+1.1,kb:qf+.9,r:Math.hypot(Math.max(-s0,s1),B)+1};
 /* Zeile und Spalte ohne Suchen finden */const tab=(L,a,b)=>{const n=Math.ceil((b-a)*20)+2,I=new Uint16Array(n);let j=0;for(let i=0;i<n;i++){const t=a+i/20;while(j<L.length-2&&L[j+1]<=t)j++;I[i]=j}return I};G.li=tab(S,s0,s1);G.lj=tab(Q,-B,B);
 return G}
/* Hoehe aus dem Gitter, null ausserhalb. Dieselben zwei Dreiecke je Masche wie im Netz */
const dort=(G,s,q)=>{if(s<=G.s0||s>=G.s1||q<=-G.B||q>=G.B)return null;const{S,Q,Z,nq}=G;let i=G.li[(s-G.s0)*20|0],j=G.lj[(q+G.B)*20|0];while(S[i+1]<s)i++;while(Q[j+1]<q)j++;const u=(s-S[i])/(S[i+1]-S[i]),v=(q-Q[j])/(Q[j+1]-Q[j]),o=i*nq+j,b=Z[o+1],c=Z[o+nq];if(u+v<=1){const a=Z[o];return a+(b-a)*v+(c-a)*u}const d=Z[o+nq+1];return d+(c-d)*(1-v)+(b-d)*(1-u)},
 lage=(G,x,y)=>{const X=x-G.x,Y=y-G.y;return[X*G.sw+Y*G.cw,X*G.cw-Y*G.sw]},welt=(G,s,q)=>[G.x+s*G.sw+q*G.cw,G.y+s*G.cw-q*G.sw];
/* ================= Am Berg einhaengen ================= */
let T_=null,roh=null,L=[],F_=new Map();const RA=64,schl=(a,b)=>a*100003+b;
/* welcher Kicker liegt hier? Verzeichnis in Feldern von 64 m, leer kostet es nichts */
const ein=e=>{const G=form(e),r=G.r;for(let a=Math.floor((e.x-r)/RA);a<=Math.floor((e.x+r)/RA);a++)for(let b=Math.floor((e.y-r)/RA);b<=Math.floor((e.y+r)/RA);b++){const s=schl(a,b);(F_.get(s)||F_.set(s,[]).get(s)).push(e)}},ordne=()=>{F_=new Map();for(const e of L)if(!e.aus)ein(e)},
 form=e=>e.G||(e.G=rechne(e,roh,null)),
 bei=(x,y)=>{const l=F_.get(schl(Math.floor(x/RA),Math.floor(y/RA)));if(!l)return null;for(const e of l){const G=e.G,X=x-G.x,Y=y-G.y,s=X*G.sw+Y*G.cw;if(s<=G.s0||s>=G.s1)continue;const q=X*G.cw-Y*G.sw;if(q>-G.B&&q<G.B)return[G,s,q]}return null};
/* der Rand geht auf 80 cm in das echte Gelaende ueber: auch zwischen den Gitterpunkten keine Stufe */
const hoch=(x,y)=>{if(!F_.size)return null;const e=bei(x,y);if(!e)return null;const[G,s,q]=e,z=dort(G,s,q);if(z==null)return null;const r=Math.min(s-G.s0,G.s1-s,q+G.B,G.B-q);return r<.8?mix(roh(x,y),z,r/.8):z};
/* wie fest ist der Schnee? 0 getreten (Anfahrt und Rampe), 1 wie er lag */
const locker=(G,s,q)=>{const w=1-sm(G.hb(s)-.2,G.hb(s)+2,Math.abs(q)),l=sm(-G.La-4,-G.La+1,s)*(1-sm(G.E-4,G.s1-1,s));return 1-w*l*(s<1?.96:mix(.96,.42,sm(1,Math.max(4,G.x_*.5),s)))};
function flicke(G){const n=G.n,a=G.pos;let da=false;const x0=a[0],y0=a[1],x1=a[(n*n-1)*3],y1=a[(n*n-1)*3+1],t=new Set();for(let i=Math.floor(x0/RA);i<=Math.floor(x1/RA);i++)for(let j=Math.floor(y0/RA);j<=Math.floor(y1/RA);j++)for(const e of F_.get(schl(i,j))||[])t.add(e.G);if(!t.size)return;
 for(let k=0;k<n*n;k++){const x=a[k*3],y=a[k*3+1];for(const g of t){const[s,q]=lage(g,x,y),z=dort(g,s,q);if(z==null)continue;const r=Math.min(s-g.s0,g.s1-s,q+g.B,g.B-q),f=r<.8?mix(a[k*3+2],z,r/.8):z;a[k*3+2]=f;const i=Math.min(s-g.ks,g.ke-s,g.kb-Math.abs(q));G.ft[(k)*4]=f;if(i>1.15)a[k*3+2]=f-.6*Math.min(1,(i-1.15)/.5);da=true}}
 if(!da)return;const N=G.g.attributes.normal,h=(i,j)=>G.ft[(cl(i,0,n-1)*n+cl(j,0,n-1))*4];for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=i*n+j,dx=(h(i,j+1)-h(i,j-1))/(j&&j<n-1?2:1),dy=(h(i+1,j)-h(i-1,j))/(i&&i<n-1?2:1),l=1/Math.sqrt(dx*dx+dy*dy+1);N.array[k*3]=-dx*l;N.array[k*3+1]=-dy*l;N.array[k*3+2]=l;G.ft[k*4+1]=-dx*l;G.ft[k*4+2]=-dy*l}}
function haenge(T){if(T.kante){roh=T.ohneK;return}const a=roh=T.ohneK=T.hoehe,sn=T.schnee,fe=T.fels;T.hoehe=(x,y)=>{const z=hoch(x,y);return z==null?a(x,y):z};
 if(sn)T.schnee=function(x,y){const z=sn.call(this,x,y);if(!F_.size||!z)return z;const e=bei(x,y);return e?z*locker(...e):z};
 if(fe)T.fels=function(x,y){return F_.size&&bei(x,y)?0:fe.call(this,x,y)};
 /* feines Stueck um den Fahrer (1-m-Gitter): im bearbeiteten Schnee dieselbe Hoehe. Unter der Rampe liegt es tiefer, dort ist es ausgeschnitten und soll keinen Schatten werfen */const fl=T.fleck;T.fleck=function(p,G){const r=fl.call(this,p,G);if(F_.size)flicke(G);return r};
 T.netzK=(x,y)=>{if(!F_.size)return null;const e=bei(x,y);return e&&e[1]>e[0].ks&&e[1]<e[0].ke&&Math.abs(e[2])<e[0].kb?dort(...e):null};
 /* Abheben wie am freien Berg: erst wenn der Boden wirklich weg ist. Siehe scharf in fahrt.js */T.kante=p=>{if(!F_.size)return false;const e=bei(p[0],p[1]);return!!e&&e[1]>-e[0].R.L-1&&e[1]<3.2&&Math.abs(e[2])<e[0].R.b/2+1.6}}
const R_={FORM,REIHE,rechne,dort,lage,welt,rampe,hoehe_,tempo_,hoch,bei,form,ordne,haenge,get L(){return L},set L(x){L=x},get roh(){return roh},get T(){return T_},
 auf(T){T_=T;roh=null;L=[];F_=new Map();haenge(T)}};
return R_})();window.KICKER=KICKER;
