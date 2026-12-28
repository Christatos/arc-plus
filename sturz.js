/* ---------- Stuerze ----------
   Beim Sturz uebernimmt die Physik den Koerper: 18 Massepunkte an echten Knochenlaengen mit Gelenkgrenzen, dazu Skier und Stoecke, die sich loesen koennen.
   Er schlaegt auf, ueberschlaegt sich, rutscht und bleibt so liegen, wie es sich ergibt. Danach rappelt er sich an Ort und Stelle auf */
const STURZ=(()=>{
const N=['hL','hR','W','C','sL','sR','nk','ko','eL','eR','gL','gR','kL','kR','aL','aR','tL','tR','pL','pR'],I={};N.forEach((n,i)=>I[n]=i);
/* Masse und Radius je Punkt */
const MA=[13,13,8,11,8,8,4,6,2.2,2.2,1.5,1.5,6,6,4.5,4.5,2.2,2.2,.25,.25],RA=[.1,.1,.1,.11,.09,.09,.08,.135,.05,.05,.05,.05,.065,.065,.06,.06,0,0,.01,.01],WI=MA.map(m=>1/m),TL=.3;
const mid=(a,b)=>mul(add(a,b),.5),ab=(a,b)=>len(sub(a,b)),orth=(a,n)=>nrm(sub(a,mul(n,dot(a,n)))),lerp=(a,b,f)=>[0,1,2].map(i=>a[i]+(b[i]-a[i])*f);
/* Rahmen aus zwei Richtungen, Spalten x, y, z */
const rah=(x,z)=>{x=nrm(x);z=orth(z,x);const y=crs(z,x);return[0,1,2].map(i=>[x[i],y[i],z[i]])},mm=(A,B)=>[0,1,2].map(i=>[0,1,2].map(j=>A[i][0]*B[0][j]+A[i][1]*B[1][j]+A[i][2]*B[2][j])),tr=A=>[0,1,2].map(i=>[A[0][i],A[1][i],A[2][i]]);
const vonM=m=>{const t=m[0][0]+m[1][1]+m[2][2];let q;if(t>0){const s=Math.sqrt(t+1)*2;q=[s/4,(m[2][1]-m[1][2])/s,(m[0][2]-m[2][0])/s,(m[1][0]-m[0][1])/s]}else if(m[0][0]>m[1][1]&&m[0][0]>m[2][2]){const s=Math.sqrt(1+m[0][0]-m[1][1]-m[2][2])*2;q=[(m[2][1]-m[1][2])/s,s/4,(m[0][1]+m[1][0])/s,(m[0][2]+m[2][0])/s]}else if(m[1][1]>m[2][2]){const s=Math.sqrt(1+m[1][1]-m[0][0]-m[2][2])*2;q=[(m[0][2]-m[2][0])/s,(m[0][1]+m[1][0])/s,s/4,(m[1][2]+m[2][1])/s]}else{const s=Math.sqrt(1+m[2][2]-m[0][0]-m[1][1])*2;q=[(m[1][0]-m[0][1])/s,(m[0][2]+m[2][0])/s,(m[1][2]+m[2][1])/s,s/4]}const l=Math.hypot(...q);return q.map(x=>x/l)};
const slerp=(a,b,f)=>{let d=0;for(let i=0;i<4;i++)d+=a[i]*b[i];const s=d<0?-1:1;d=Math.min(1,Math.abs(d));let u=1-f,v=f;if(d<.9995){const w=Math.acos(d),z=Math.sin(w);u=Math.sin(u*w)/z;v=Math.sin(v*w)/z}const q=a.map((x,i)=>x*u+b[i]*v*s),l=Math.hypot(...q);return q.map(x=>x/l)};
/* Ruhelage: Becken und Brustkorb sind starr */
const WR=KP.spt[1],CR=KP.spt[2],NR=KP.spt[4],HR_=mid(KP.hip.L,KP.hip.R),SR_=mid(KP.sho.L,KP.sho.R),KO=[0,.05,.17],
 iB=tr(rah(sub(KP.hip.R,KP.hip.L),sub(WR,HR_))),iC=tr(rah(sub(KP.sho.R,KP.sho.L),sub(SR_,CR))),iK=tr(rah([1,0,0],KO));
/* Verbindungen: a, b, kleinste und groesste Laenge */
const V=[],fest=(a,b,l)=>V.push([I[a],I[b],l,l]),grenz=(a,b,l,m=99)=>V.push([I[a],I[b],l,m]);
fest('hL','hR',ab(KP.hip.L,KP.hip.R));for(const k of'LR')fest('h'+k,'W',ab(KP.hip[k],WR));
fest('sL','sR',ab(KP.sho.L,KP.sho.R));for(const k of'LR'){fest('s'+k,'C',ab(KP.sho[k],CR));fest('s'+k,'nk',ab(KP.sho[k],NR))}fest('C','nk',ab(CR,NR));fest('W','C',ab(WR,CR));fest('nk','ko',len(KO));grenz('C','ko',.41);
const knieT=w=>Math.sqrt(KP.LSH**2+TL*TL-2*KP.LSH*TL*Math.cos(w*RAD));
for(const k of'LR'){const g=k=='L'?'R':'L';grenz('s'+k,'ko',.235,.42);grenz('s'+k,'h'+k,.36,.535);grenz('s'+k,'h'+g,.45,.635);
 fest('h'+k,'k'+k,KP.LTH);fest('k'+k,'a'+k,KP.LSH);grenz('h'+k,'a'+k,.43,.874);fest('a'+k,'t'+k,TL);grenz('k'+k,'t'+k,knieT(66),knieT(84));
 fest('s'+k,'e'+k,KP.LUA);fest('e'+k,'g'+k,KP.LFA);grenz('s'+k,'g'+k,.2,.522);grenz('g'+k,'p'+k,1.09,1.1);
 grenz('e'+k,'C',.23);grenz('g'+k,'C',.23);grenz('g'+k,'W',.22);grenz('g'+k,'ko',.21);grenz('e'+k,'ko',.2);grenz('g'+k,'h'+g,.2);grenz('k'+k,'C',.25);grenz('k'+k,'nk',.24);grenz('k'+k,'ko',.24);grenz('a'+k,'ko',.42);grenz('a'+k,'C',.36);grenz('g'+k,'k'+k,.1)}
grenz('kL','kR',.17,.72);grenz('aL','aR',.21,1.05);grenz('aL','kR',.17);grenz('aR','kL',.17);grenz('tL','tR',.2);grenz('gL','gR',.1);grenz('nk','hL',.44);grenz('nk','hR',.44);

/* Welt aus einem Bild des Fahrers: Lage aller Teile, unabhaengig vom Rahmen */
function lage(b,O){const[r,f,u,p]=b.basis,o=b.o,B=[0,1,2].map(i=>[r[i],f[i],u[i]]),W=q=>sub(add(p,mv(B,q)),O),D=q=>mv(B,q),K={P:W(o.P),qp:vonM(mm(B,o.Rp)),qc:vonM(mm(B,o.Rc)),qh:vonM(mm(B,o.Rh)),A:{},qf:{},kp:{},g:{},ep:{},di:{}};for(const k of'LR'){const l=o.leg[k],a=o.arm[k];K.A[k]=W(l.ank);K.qf[k]=vonM(mm(B,l.M));K.kp[k]=D(sub(l.kn,mid(o.hip[k],l.ank)));K.g[k]=W(a.wr);K.ep[k]=D(sub(a.el,mid(a.sh,a.wr)));K.di[k]=D(a.di)}return K}
/* daraus wieder die Gelenke, wie gelenke() in figur.js */
function bau(K){const Rp=toM(K.qp),Rc=toM(K.qc),Rh=toM(K.qh),P=K.P,hip={},leg={},arm={},sp=[],Rs=[];let p=add(P,mv(Rp,sub(KP.sph[0],KP.PC0)));for(let i=0;i<5;i++){const R=i<4?toM(slerp(K.qp,K.qc,(i+.6)/5)):Rc;sp.push(p);Rs.push(R);p=add(p,mv(R,sub(KP.spt[i],KP.sph[i])))}const neck=p,head=add(neck,mv(Rh,KO));
 for(const k of'LR'){const H=hip[k]=add(P,mv(Rp,sub(KP.hip[k],KP.PC0))),[kn,ank]=ik(H,K.A[k],KP.LTH,KP.LSH,K.kp[k],.995),M=toM(K.qf[k]),f=colm(M,1),z=colm(M,2);leg[k]={M,f,n:colm(M,0),e:0,bg:0,ank,kn,cen:add(sub(ank,mul(z,KP.SOLE)),mul(f,.06))};
  const sh=add(sp[4],mv(Rc,sub(KP.sho[k],KP.sph[4]))),[el,wr]=ik(sh,K.g[k],KP.LUA,KP.LFA,K.ep[k]);arm[k]={sh,el,wr,grip:add(wr,mul(nrm(sub(wr,el)),.075)),di:K.di[k]}}
 return{P,Rp,Rc,Rh,Rs,hip,leg,sp,neck,head,arm}}
const misch_=(a,b,f,fF=f,fA=f)=>{const o={P:lerp(a.P,b.P,f),qp:slerp(a.qp,b.qp,f),qc:slerp(a.qc,b.qc,f),qh:slerp(a.qh,b.qh,f),A:{},qf:{},kp:{},g:{},ep:{},di:{}};for(const k of'LR'){o.A[k]=lerp(a.A[k],b.A[k],fF);o.qf[k]=slerp(a.qf[k],b.qf[k],fF);o.kp[k]=lerp(nrm(a.kp[k]),nrm(b.kp[k]),fF);o.g[k]=lerp(a.g[k],b.g[k],fA);o.ep[k]=lerp(nrm(a.ep[k]),nrm(b.ep[k]),fA);o.di[k]=nrm(lerp(a.di[k],b.di[k],fA))}return o};

class Puppe{
 /* b letztes Bild, v Tempo, om Drehung in der Welt, art Grund */
 constructor(F,b,v,om,{bremsF=1,wucht=0}){this.F=F;this.t=0;const K=lage(b,[0,0,0]),o=bau(K),p=this.p=[],z=Math.random;
  const f={L:colm(o.leg.L.M,1),R:colm(o.leg.R.M,1)};for(const q of[o.hip.L,o.hip.R,add(o.P,mv(o.Rp,sub(WR,KP.PC0))),add(o.sp[4],mv(o.Rc,sub(CR,KP.sph[4]))),o.arm.L.sh,o.arm.R.sh,o.neck,o.head,o.arm.L.el,o.arm.R.el,o.arm.L.wr,o.arm.R.wr,o.leg.L.kn,o.leg.R.kn,o.leg.L.ank,o.leg.R.ank,add(o.leg.L.ank,mul(f.L,TL)),add(o.leg.R.ank,mul(f.R,TL)),add(o.arm.L.wr,mul(o.arm.L.di,1.1)),add(o.arm.R.wr,mul(o.arm.R.di,1.1))])p.push(q.slice());
  const m=o.P;this.v=p.map((q,i)=>{const w=i>=14&&i<18?bremsF:i==12||i==13?mix(1,bremsF,.5):1,a=add(v,crs(om,sub(q,m)));return[a[0]*w+(z()-.5)*.5,a[1]*w+(z()-.5)*.5,a[2]+(z()-.5)*.5]});
  this.ko=p.map(()=>[0,0]);this.st=[];this.ruhe=0;this.boden=0;const l=len(v),s=this.sev=cl((l-5)/13+wucht*.06,0,1);this.ph=z()*9;
  /* Bindung: bei Tempo gehen beide Ski auf, langsam oft nur einer oder keiner */const a=z()<.5?'L':'R',b2=a=='L'?'R':'L';this.auf={[a]:s>.12?.1+.35*z():99,[b2]:s>.42?.28+.6*z():99};this.lass={[a]:z()<s*.85?.25+.5*z():99,[b2]:z()<s*.4?.5+.8*z():99};this.ski={L:null,R:null};this.stock={L:null,R:null}}
 g(n){return this.p[I[n]]}
 fuss(k){const a=this.g('a'+k),y=nrm(sub(this.g('t'+k),a)),z=orth(sub(this.g('k'+k),a),y);return[crs(y,z),y,z]}
 /* Punkt gegen den Schnee: Ort auf der Flaeche darunter */
 hoehe(q){const T=this.F.T;/* in der Felswand das glatte Gelaende darunter, die Zacken selbst druecken ihn zur Seite statt hinauf */if(!T.roh_)return T.hoehe(q[0],q[1]);return T.WG?.deck?.(q[0],q[1],q[2])??T.roh_(q[0],q[1])}
 schritt(dt){const F=this.F,T=F.T,{p,v}=this,n=F.n,fe=this.felsig_(dt),t=this.t=fe>.3?Math.min(1,this.t+dt):this.t+dt,alt=p.map(q=>q.slice()),nz=n[2],sink=this.sink=cl((F.tiefe||0)*.5*(1-fe),.015,.3),C_=[],nass=F.grund=='Ins Wasser gefahren';let vm=0;
  const vP=this.vP=mul(add(add(v[0],v[1]),add(v[2],v[3])),.25),tempo=len(vP),luft=!this.boden;
  /* Bindungen und Stoecke loesen sich, sobald etwas anschlaegt */
  for(const k of'LR'){if(!this.ski[k]&&t>this.auf[k]&&!luft){const[x,y,z]=this.fuss(k),c=add(sub(this.g('a'+k),mul(z,KP.SOLE)),mul(y,.06)),w=v[I['a'+k]],zu=()=>(Math.random()-.5),d=add(mul(w,.72),add(mul(n,.4+1.0*Math.random()*this.sev),[zu()*1.8,zu()*1.8,0])),o=add(mul(x,zu()*4),add(mul(z,zu()*5),mul(y,zu()*4)));const q=[add(c,mul(y,.8)),sub(c,mul(y,.7)),add(add(c,mul(y,.05)),mul(x,.3))];this.ski[k]={p:q,v:q.map(e=>add(d,crs(o,sub(e,c)))),z};this.st.push([c,3,w])}
   if(!this.stock[k]&&t>this.lass[k]){const a=this.griff(k),e=this.g('p'+k),w=v[I['g'+k]],q=[a.slice(),add(a,mul(nrm(sub(e,a)),1.17))];this.stock[k]={p:q,v:q.map(()=>add(mul(w,.8),[(Math.random()-.5)*3,(Math.random()-.5)*3,1+2*Math.random()]))}}}
  /* Schwerkraft, Luft, Muskeln */
  const lw=.008*tempo*dt;for(let i=0;i<20;i++){const q=v[i];q[2]-=G_*dt;for(let j=0;j<3;j++)q[j]-=vP[j]*lw}
  /* im Fels gibt es kein Halten: es zieht ihn weiter hinunter, bis er im Schnee ist */if(fe>.25){const a=this.ab_,s=(1-sm(3,8,tempo))*7*fe*dt;let x=a[0]*s,y=a[1]*s,z=0;this.klemm=tempo<1.4?(this.klemm||0)+dt:0;if(this.klemm>.35){this.klemm=0;const k=2.2+1.2*Math.random();x+=a[0]*k;y+=a[1]*k;z=.6}for(let i=0;i<20;i++){v[i][0]+=x;v[i][1]+=y;v[i][2]+=z}}
  /* bei Tempo verhakt sich immer wieder etwas im Schnee: es hebt ihn aus und er ueberschlaegt sich noch einmal */
  this.hak=(this.hak||0)+(luft?0:dt);if(fe<.25&&tempo>12&&this.boden>2&&this.hak>.3&&t<2.2&&(this.nh||0)<(tempo>20?2:1)&&Math.random()<dt*(.35+.045*tempo)){this.hak=-.7;this.nh=(this.nh||0)+1;const z=Math.random,vh=nrm(sub(vP,mul(n,dot(vP,n)))),om=add(mul(crs(n,vh),1.4+tempo*.07+1.2*z()),add(mul(vh,(z()-.5)*5),mul(n,(z()-.5)*3))),m=mul(add(add(p[0],p[1]),add(p[2],p[3])),.25),ho=.3+tempo*(.01+.02*z());for(let i=0;i<20;i++)v[i]=add(add(mul(v[i],.94),mul(n,ho)),mul(crs(om,sub(p[i],m)),.8))}
  {/* zuerst faengt er sich mit den Haenden ab, im Ueberschlag macht er sich klein, beim Rutschen streckt er sich und bremst */
   const x=nrm(sub(p[5],p[4])),z=nrm(sub(mid(p[4],p[5]),p[3])),vor=crs(z,x),auf=Math.exp(-t/.35),klein=sm(4,11,tempo)*(1-auf)*(1-sm(.9,1.7,t)),wn=(a,b)=>Math.sin(t*a+this.ph*b),kraft=1-sm(1.2,3,t)*.5;
   const zieh=(a,b,l,k)=>{const i=I[a],j=I[b],d=sub(p[j],p[i]),L=len(d)||1,c=cl((l-L)*k,-16,16)*dt/L*kraft;for(let h=0;h<3;h++){v[i][h]-=d[h]*c*WI[i]*5;v[j][h]+=d[h]*c*WI[j]*5}};
   const Zb=nrm(sub(p[2],mid(p[0],p[1]))),xb=nrm(sub(p[1],p[0])),vb=crs(Zb,xb);
   ['L','R'].forEach((k,i)=>{const s=i?1:-1;zieh('h'+k,'a'+k,mix(.79,.56,klein)+.08*wn(5.1+i,1+i),60);zieh('s'+k,'g'+k,mix(.47,.33,klein)+.05*wn(6.3-i,2+i),46);
    /* Haende vor die Brust und zum Schnee */const g=v[I['g'+k]],e=add(add(mul(vor,mix(7,11,auf)),mul(x,s*mix(7,2,klein))),mul(n,-9*auf));for(let h=0;h<3;h++){const q=e[h]*dt*kraft;g[h]+=q;v[3][h]-=q*WI[3]/WI[10]}
    const kn=v[I['k'+k]];for(let h=0;h<3;h++){const q=(vb[h]*7+x[h]*s*3)*dt*kraft;kn[h]+=q;v[i][h]-=q*WI[i]/WI[12]}})}
  this.ruhig(dt,luft,tempo);const E0=this.kraft();for(let i=0;i<20;i++)for(let j=0;j<3;j++)p[i][j]+=v[i][j]*dt;
  {/* verheddern sich die Beine, zieht er sie wieder in eine normale Lage, statt verklemmt weiterzukugeln */
   const xb=nrm(sub(p[1],p[0])),zb=orth(sub(p[2],p[0]),xb),yb=crs(zb,xb);['L','R'].forEach((k,q)=>{const h=p[q],kn=p[12+q],a=p[14+q],f=Math.max(Math.abs(len(sub(kn,h))-KP.LTH),Math.abs(len(sub(a,kn))-KP.LSH)),J=this.jam||(this.jam=[0,0]);J[q]=cl(J[q]+(f>.022?dt*6:-dt*3),0,1);
    if(J[q]>.35){const s_=q?1:-1,K=add(h,add(mul(zb,-KP.LTH*.72),add(mul(yb,KP.LTH*.68),mul(xb,s_*.07)))),A=add(K,add(mul(zb,-KP.LSH*.85),mul(yb,-KP.LSH*.5))),Z=add(A,add(mul(yb,TL*.92),mul(zb,-TL*.05))),w=Math.min(.2,dt*14*J[q]);for(const[i,z]of[[12+q,K],[14+q,A],[16+q,Z]])for(let j=0;j<3;j++){const d=(z[j]-p[i][j])*w;p[i][j]+=d;alt[i][j]+=d}}})}
  /* Beruehrungen: Koerperpunkte, dazu Spitze und Ende der Ski oder Zehe und Ferse der Schuhe */
  const mu=cl(.38+.27*t,0,1.3)*(nass?1.5:1)*mix(1,.42,fe),tief=(q,r)=>(this.hoehe(q)-q[2])*nz+r;
  for(let i=0;i<20;i++){if(i==16||i==17)continue;C_.push({i:[i],w:[1],r:RA[i]-(i<8?sink:sink*.75),o:null,m:mu,h:0,l:0,q:i})}
  for(const k of'LR'){const f=this.fuss(k),dr=!this.ski[k],a=I['a'+k],b=I['t'+k];for(const s of dr?[.93,.4,-.72]:[.2,-.12])C_.push({i:[a,b],w:[1-s/TL,s/TL],r:-sink*.7,o:mul(f[2],-KP.SOLE),m:dr?.22+.2*t:mu,h:0,l:0,q:a})}
  const ort=c=>{let q=[0,0,0];c.i.forEach((j,m)=>{for(let h=0;h<3;h++)q[h]+=p[j][h]*c.w[m]});return c.o?add(q,c.o):q};
  for(const c of C_){const q=ort(c);c.d0=this.hoehe(q);c.x=q[0];c.y=q[1]}
  for(let it=0;it<9;it++){
   for(let e=0;e<V.length;e++){const c=V[e],i=c[0],j=c[1];if(this.stock.L&&j==18||this.stock.R&&j==19)continue;const a=p[i],b=p[j],x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],L=Math.sqrt(x*x+y*y+z*z)||1e-5,zl=L<c[2]?c[2]:L>c[3]?c[3]:L;if(zl==L)continue;const k=(L-zl)/L/(WI[i]+WI[j])*(c[2]==c[3]?1:.6),u=k*WI[i],w=k*WI[j];a[0]+=x*u;a[1]+=y*u;a[2]+=z*u;b[0]-=x*w;b[1]-=y*w;b[2]-=z*w}
   if(it%2==0){/* Gelenke biegen nur in ihre Richtung */
    /* der mittlere Punkt weicht gegen die beiden aeusseren aus, so entsteht kein Drall aus dem Nichts */
    const bieg=(i,m,j,d,x)=>{const k=x*.7/(WI[m]+.25*(WI[i]+WI[j]));for(let h=0;h<3;h++){p[m][h]+=d[h]*k*WI[m];p[i][h]-=d[h]*k*WI[i]*.5;p[j][h]-=d[h]*k*WI[j]*.5}},aus=(i,m,j,d)=>dot(sub(p[m],mid(p[i],p[j])),d),xb=nrm(sub(p[1],p[0])),zb=orth(sub(p[2],p[0]),xb),yb=crs(zb,xb);
    {const a=aus(6,2,0,yb);if(a>.1)bieg(6,2,0,yb,.1-a);const b=aus(6,2,1,yb);if(b>.1)bieg(6,2,1,yb,.1-b)}
    for(let q=0;q<2;q++){const h=q,kn=12+q,a=14+q,s=q?1:-1,vb=aus(kn,h,2,yb);if(vb>.05)bieg(kn,h,2,yb,.05-vb);const se=aus(kn,h,2,xb)*s;if(se>.085)bieg(kn,h,2,xb,s*(.085-se));else if(se<-.1)bieg(kn,h,2,xb,s*(-.1-se));
     /* Knie: beugt nur nach hinten, der Schuh zeigt nach vorne */const z=nrm(sub(p[kn],p[a])),y=orth(sub(p[16+q],p[a]),z),x=crs(y,z),v_=aus(h,kn,a,y);if(v_<.03)bieg(h,kn,a,y,.03-v_);const q_=aus(h,kn,a,x);if(Math.abs(q_)>.04){const e=(Math.abs(q_)-.04)*Math.sign(q_);bieg(h,kn,a,x,-e*.35);/* der Schuh dreht mit */const w=e*.5;for(let j=0;j<3;j++){p[16+q][j]+=x[j]*w;p[a][j]-=x[j]*w*WI[a]/WI[16+q]*.5}}}}
   for(const c of C_){const q=ort(c),e=(c.d0-(q[0]-c.x)*n[0]/nz-(q[1]-c.y)*n[1]/nz-q[2])*nz+c.r;if(e<=0)continue;let w=0;c.i.forEach((j,m)=>w+=WI[j]*c.w[m]**2);const k=e/w;c.i.forEach((j,m)=>{const s=k*WI[j]*c.w[m];p[j][0]+=n[0]*s;p[j][1]+=n[1]*s;p[j][2]+=n[2]*s});c.l+=e}}
  /* Reibung und Aufprall */let am=0;
  for(const c of C_){if(!c.l)continue;am++;const i=c.q,d=sub(p[i],alt[i]),dn=dot(d,n),t_=sub(d,mul(n,dn)),l=len(t_);const br=Math.min(l,c.m*Math.min(c.l,.0034)+(.03+.09*sink)*l*l);if(l>1e-7){const k=br/l;for(const j of c.i)for(let h=0;h<3;h++)p[j][h]-=t_[h]*k/c.i.length}
   const K=this.ko[i];K[0]=Math.max(K[0],l/dt);const auf=-dot(v[i],n);if(auf>2.2&&!c.auf_)K[1]=Math.max(K[1],auf*(i<8?1:.45));if(i<8&&auf>vm)vm=auf}
  /* lockerer Schnee bremst schon, bevor er traegt */
  for(let i=0;i<20;i++){const q=p[i],d=this.hoehe(q)-q[2]+RA[i];if(d>0&&sink>.03){const k=1-Math.min(.25,dt*(1.2+5*Math.min(1,d/sink)));for(let j=0;j<3;j++)q[j]=alt[i][j]+(q[j]-alt[i][j])*k}}
  for(let i=0;i<20;i++)for(let j=0;j<3;j++)v[i][j]=(p[i][j]-alt[i][j])/dt;this.ruhig(dt,luft&&!am,tempo,1);
  this.boden=am;const dae=Math.exp(-dt*(am>2&&tempo<1.2&&fe<.25?3.5:(am?.2:0)*(1-fe)+.9*sm(3.6,5,t)));for(let i=0;i<20;i++)for(let j=0;j<3;j++)v[i][j]=cl((p[i][j]-alt[i][j])/dt*dae,-60,60);
  {/* Der Schnee schluckt, er schleudert nicht: weder Gelenke noch Aufprall duerfen Schwung erfinden. Was der Koerper vorne an Tempo verliert, wird nur zum kleinen Teil zu Drehung */
   const E1=this.kraft(),hoch=dot(E1.u,n),d=hoch-Math.max(dot(E0.u,n),.3+.035*tempo),q=E1.e>1e-6?Math.sqrt(Math.min(1,(E0.e+.22*Math.max(0,dot(E0.u,E0.u)-dot(E1.u,E1.u)))/E1.e)):1;
   if(d>0||q<1)for(let i=0;i<20;i++)for(let j=0;j<3;j++)v[i][j]=E1.u[j]+(v[i][j]-E1.u[j])*q-(d>0?n[j]*d:0)}
  /* Fels gibt nicht nach: harter Schlag, er prallt ab und wird herumgerissen */this.pr=(this.pr||0)-dt;{const st=-dot(E0.u,n);if(fe>.3&&am&&st>1.6&&this.pr<=0){this.pr=.14;const z=Math.random,vt=sub(E0.u,mul(n,-st)),l=len(vt),m=mul(add(add(p[0],p[1]),add(p[2],p[3])),.25),om=add(l>.5?mul(crs(n,vt),Math.min(5.5,1.2+l*.28+st*.2)/l):[0,0,0],[(z()-.5)*4,(z()-.5)*4,(z()-.5)*4]),ho=Math.min(1.8,st*(.08+.08*z()))*fe;for(let i=0;i<20;i++)v[i]=add(add(v[i],mul(n,ho)),mul(crs(om,sub(p[i],m)),.55*fe));vm=Math.max(vm,st*1.25);this.schlag=1}}
  /* Baeume, Fels, Haeuser */
  let bu=0;/* die Felswand steht aus dem Gelaende heraus: zuerst den ganzen Koerper auf ihre Oberflaeche heben, danach die Glieder einzeln */let wn_=0;if(T.fwand&&(fe>.05||T.fels(p[0][0],p[0][1])>.05)){let b=null;for(const i of[0,3,7,12,13]){const w=T.fwand(p[i]);if(w){wn_=1;if(w.t+.12>(b?b.t:0))b={t:w.t+.12,n:w.n}}}if(b){this.amF=.35;const u=[0,1,2].map(j=>(v[0][j]+v[1][j]+v[2][j]+v[3][j])/4),w=-dot(u,b.n),d=Math.min(b.t,.3);for(let i=0;i<20;i++)for(let j=0;j<3;j++){p[i][j]+=b.n[j]*d;if(w>0)v[i][j]+=b.n[j]*w*(w>2?1.1:1)}if(w>1.6){bu=w*1.2;this.schlag=1;const vt=add(u,mul(b.n,w)),l=len(vt);if(l>.5&&this.pr<=0){this.pr=.14;const om=mul(crs(b.n,vt),Math.min(5,1+l*.25+w*.2)/l),m=mul(add(add(p[0],p[1]),add(p[2],p[3])),.25);for(let i=0;i<20;i++)v[i]=add(v[i],mul(crs(om,sub(p[i],m)),.5))}}}}
  for(const i of[2,3,6,7,0,1,12,13,14,15,10,11]){const q=p[i];/* Felsen mit ihrer sichtbaren Form */if(T.fb){let s=FELS.stich(T,q,i<8?.12:.06);if(!s&&wn_){const w=T.fwand(q),r=i<8?.11:.06;if(w&&w.t+r>0)s=[w.t+r,null,w.n]}if(s){this.amF=.35;const n=s[2]||FELS.aus(s[1],q),w=dot(v[i],n);for(let j=0;j<3;j++)q[j]+=n[j]*Math.min(s[0],.25);if(w<0){bu=Math.max(bu,-w);if(w<-2.5)this.schlag=1;v[i]=add(mul(add(v[i],mul(n,-w)),.9),mul(n,-w*.14))}}}const b=T.hindernis(q[0],q[1]);if(b&&!(b.fels&&T.fb)){const top=b.z+(b.fels?(b.top??b.r*.8)-NEUS.senk:b.h*.8);if(q[2]>top)continue;const d=nrm([q[0]-b.x,q[1]-b.y,0]),r=b.r+(i<8?.2:.08),a=Math.hypot(q[0]-b.x,q[1]-b.y);if(a<r){q[0]=b.x+d[0]*r;q[1]=b.y+d[1]*r;const w=dot(v[i],d);if(w<0){bu=Math.max(bu,-w);v[i]=add(mul(add(v[i],mul(d,-w)),.8),mul(d,-w*.22))}if(-w>4&&b!=this.baum){this.baum=b;this.holz=b.fels||b.haus||b.mast||b.text?null:b}}}}
  /* Netze geben nach und fangen ihn auf */for(const i of[0,1,3,7,14,15]){const w=T.wand(p[i]);if(w&&w.d>0){const q=dot(v[i],w.n);v[i]=add(v[i],mul(w.n,Math.min(w.d,1.2)*(w.weich?20:95)*dt-Math.min(0,q)*dt*7));for(let j=0;j<3;j++)v[i][j]*=1-dt*2.5}}
  for(const k of'LR'){if(this.ski[k])this.ding(this.ski[k],dt,n,nz,sink,true);if(this.stock[k])this.ding(this.stock[k],dt,n,nz,sink,false)}
  {/* ein schlaffer Koerper huepft nicht: nach einem Aufprall geht es hoechstens eine Handbreit hinauf, der Schwung bleibt nach vorne und unten */const u=[0,1,2,3].reduce((s,i)=>s+v[i][2],0)/4,m=Math.max(Math.min(this.uz_??0,3.5)-G_*dt*.8,.55+.03*Math.min(tempo,20));if(u>m)for(let i=0;i<20;i++)v[i][2]-=u-m;this.uz_=Math.min(u,m);/* verkeilte Glieder duerfen ihn weder versetzen noch wegschleudern: Weg und Tempo je Schritt bleiben im Rahmen dessen, was er mitgebracht hat */const w0=len(E0.u),e=[0,1,2].map(j=>(v[0][j]+v[1][j]+v[2][j]+v[3][j])/4),l=len(e),g=w0+.6+12*dt;if(l>g)for(let i=0;i<20;i++)for(let j=0;j<3;j++)v[i][j]-=e[j]*(1-g/l);const dz=[0,1,2,3].reduce((s,i)=>s+p[i][2]-alt[i][2],0)/4-Math.max(0,E0.u[2])*dt-1.6*dt;if(dz>0)for(let i=0;i<20;i++)p[i][2]-=dz}
  this.ruhe=tempo<.75&&am>1&&fe<.25?this.ruhe+dt:0;return Math.max(vm,bu)}
 /* wie felsig ist es unter ihm, 0 bis 1, und wohin geht es hinunter? Kurze Schneeflecken in der Wand zaehlen noch zum Fels */
 felsig_(dt){const T=this.F.T,q=this.p[0],x=q[0],y=q[1];this.amF=Math.max(0,(this.amF||0)-dt);let f=T.fels?T.fels(x,y):0;if(T.fels||T.fb){const e=5,gx=T.hoehe(x+e,y)-T.hoehe(x-e,y),gy=T.hoehe(x,y+e)-T.hoehe(x,y-e),l=Math.hypot(gx,gy);this.ab_=l>.3?[-gx/l,-gy/l]:[0,0];if(f<.5&&T.fels&&l>8.5)for(const d of[2.5,5])f=Math.max(f,.8*T.fels(x+this.ab_[0]*d,y+this.ab_[1]*d));if(this.amF>0&&l>3)f=Math.max(f,.8)}else this.ab_=[0,0];const k=f>(this.fe||0)?14:5;return this.fe=(this.fe||0)+(f-(this.fe||0))*Math.min(1,dt*k)}
 /* Ein Koerper ist kein Seil: Muskeln und Gelenke bremsen, was gegen die gemeinsame Drehung schlenkert, und er wirbelt nie schneller als ein Turner.
    Aus allen Punkten Schwerpunkt, Drehimpuls und daraus die gemeinsame Drehung, der Rest wird gedaempft. Der Schwung nach vorne bleibt */
 kraft(){const v=this.v;let M=0,u=[0,0,0],e=0;for(let i=0;i<18;i++){const m=MA[i];M+=m;for(let j=0;j<3;j++){u[j]+=m*v[i][j];e+=m*v[i][j]*v[i][j]}}for(let j=0;j<3;j++)u[j]/=M;return{u,e:Math.max(0,e/M-dot(u,u))}}
 ruhig(dt,luft,tempo,nach){const{p,v}=this;let M=0,c=[0,0,0],u=[0,0,0];for(let i=0;i<18;i++){const m=MA[i];M+=m;for(let j=0;j<3;j++){c[j]+=m*p[i][j];u[j]+=m*v[i][j]}}for(let j=0;j<3;j++){c[j]/=M;u[j]/=M}
  let L=[0,0,0],a=.4,b=.4,d=.4,e=0,f=0,g=0;for(let i=0;i<18;i++){const m=MA[i],x=sub(p[i],c),w=sub(v[i],u),h=crs(x,w);for(let j=0;j<3;j++)L[j]+=m*h[j];a+=m*(x[1]*x[1]+x[2]*x[2]);b+=m*(x[0]*x[0]+x[2]*x[2]);d+=m*(x[0]*x[0]+x[1]*x[1]);e-=m*x[0]*x[1];f-=m*x[0]*x[2];g-=m*x[1]*x[2]}
  const D=a*(b*d-g*g)-e*(e*d-g*f)+f*(e*g-b*f);if(!(Math.abs(D)>1e-6))return;const W=[(L[0]*(b*d-g*g)-e*(L[1]*d-g*L[2])+f*(L[1]*g-b*L[2]))/D,(a*(L[1]*d-g*L[2])-L[0]*(e*d-g*f)+f*(e*L[2]-L[1]*f))/D,(a*(b*L[2]-L[1]*g)-e*(e*L[2]-L[1]*f)+L[0]*(e*g-b*f))/D];
  const l=len(W),mx=(luft?7:5.2)*(1-.78*sm(.8,2.1,this.t)),/* nach gut einer Sekunde streckt er alles weg und hoert auf zu rollen */k=(l>mx?1-(1-mx/l)*(nach?1:Math.min(1,dt*16)):1)*(nach?1:Math.exp(-dt*(luft?.15:mix(1.7,.6,sm(3,14,tempo))))),q=nach?1:Math.exp(-dt*(luft?4.5:6.5));if(nach&&l<=mx)return;
  for(let i=0;i<20;i++){const x=sub(p[i],c),r=crs(W,x);let z=[0,1,2].map(j=>(v[i][j]-u[j]-r[j])*q);const n=len(z),m=i>17?14:6.5;if(n>m)z=mul(z,m/n);for(let j=0;j<3;j++)v[i][j]=u[j]+r[j]*k+z[j];/* verklemmte Gelenke duerfen ihn nicht wie einen Kreisel antreiben: auch die Lage zurueckdrehen */if(nach)for(let j=0;j<3;j++)p[i][j]-=r[j]*(1-k)*dt}}
 griff(k){const g=this.g('g'+k);return add(g,mul(nrm(sub(g,this.g('e'+k))),.075))}
 /* verlorener Ski oder Stock */
 ding(s,dt,n,nz,sink,ski){const{p,v}=s,a=p.map(q=>q.slice()),r=ski?.02:.012,L=ski?[[0,1,1.5],[0,2,Math.hypot(.75,.3)],[1,2,Math.hypot(.75,.3)]]:[[0,1,1.17]];if(s.still>.5)return;
  for(let i=0;i<p.length;i++){v[i][2]-=G_*dt;for(let j=0;j<3;j++)p[i][j]+=v[i][j]*dt}const l=p.map(()=>0);
  for(let it=0;it<4;it++){for(const[i,j,m]of L){const d=sub(p[j],p[i]),e=(len(d)-m)/len(d)/2;for(let h=0;h<3;h++){p[i][h]+=d[h]*e;p[j][h]-=d[h]*e}}
   for(let i=0;i<p.length;i++){const e=(this.hoehe(p[i])-p[i][2])*nz+r-sink*.35;if(e>0){p[i]=add(p[i],mul(n,e));l[i]+=e}}
   if(ski){/* andere Kante */const q=sub(add(p[0],p[1]),p[2]),e=((this.hoehe(q)-q[2])*nz+r-sink*.35)/3;if(e>0){p[0]=add(p[0],mul(n,e));p[1]=add(p[1],mul(n,e));p[2]=sub(p[2],mul(n,e));l[2]+=e}}}
  let vm=0;for(let i=0;i<p.length;i++){let d=sub(p[i],a[i]);if(l[i]){const dn=dot(d,n),t=sub(d,mul(n,dn)),q=len(t),k=q>1e-7?Math.max(0,1-(ski?.62:.7)*(l[i]+G_*dt*dt)/q-dt*(.6+3*sink)):0;p[i]=add(a[i],add(mul(t,k),mul(n,dn*(dn>0?.6:1))));d=sub(p[i],a[i])}v[i]=mul(d,1/dt);vm=Math.max(vm,len(v[i]))}
  s.still=vm<.35?(s.still||0)+dt:0;s.vt=vm}
 /* Lage der verlorenen Teile fuer das Zeichnen, O Bezugspunkt, h Zeit seit dem letzten Rechenschritt */
 skiOrt(k,O,h=0){const s=this.ski[k];if(!s)return null;if(s.still>.5)h=0;const[a,b,c]=s.p.map((q,i)=>sub(add(q,mul(s.v[i],h)),O)),y=nrm(sub(a,b)),m=add(b,mul(sub(a,b),.7/1.5)),x=orth(sub(c,m),y);return{x,y,z:crs(x,y),c:m}}
 stockOrt(k,O,h=0){const s=this.stock[k];if(!s)return null;if(s.still>.5)h=0;const[a,b]=s.p.map((q,i)=>sub(add(q,mul(s.v[i],h)),O));return{p:a,d:nrm(sub(b,a))}}
 /* Haltung aus den Punkten */
 haltung(O,h=0){const q=this.p.map((x,i)=>sub(add(x,mul(this.v[i],h)),O)),Rp=mm(rah(sub(q[1],q[0]),sub(q[2],mid(q[0],q[1]))),iB),Rc=mm(rah(sub(q[5],q[4]),sub(mid(q[4],q[5]),q[3])),iC),Rh=mm(rah(sub(q[5],q[4]),sub(q[7],q[6])),iK),K={P:mid(q[0],q[1]),qp:vonM(Rp),qc:vonM(Rc),qh:vonM(Rh),A:{},qf:{},kp:{},g:{},ep:{},di:{}};
  ['L','R'].forEach((k,i)=>{const a=q[14+i],y=nrm(sub(q[16+i],a)),z=orth(sub(q[12+i],a),y),x=crs(y,z);K.A[k]=a;K.qf[k]=vonM([0,1,2].map(j=>[x[j],y[j],z[j]]));const m=sub(q[12+i],mid(q[i],a));/* fast gestreckt: der Schuh sagt, wo vorne ist */K.kp[k]=add(m,mul(y,.04));K.g[k]=q[10+i];K.ep[k]=add(sub(q[8+i],mid(q[4+i],q[10+i])),mul(colm(Rc,1),-.02));const ha=nrm(sub(q[10+i],q[8+i]));K.di[k]=this.stock[k]?nrm(add(mul(colm(Rc,2),-1),mul(colm(Rc,1),-.4))):nrm(sub(q[18+i],add(q[10+i],mul(ha,.075))))});return K}
}
return{Puppe,lage,bau,misch:misch_,lerp,slerp,vonM,orth}})();

/* ---------- Anschluss an die Fahrt ---------- */
{const S=STURZ,P=Fahrt.prototype,bild=P.bild,stuerz=P.stuerz,DA=1.45;
/* letztes Bild merken, daraus faellt er weiter */
P.bild=function(dt=0){if(!(this.sturz>0&&this.pu)){const b=bild.call(this,dt);this.lb=b;this.lbp=this.p.slice();return b}return this.auf?this.bildAuf(dt):this.bildLiegt()};
P.stuerz=function(warum){if(this.sturz>0)return;const flug=this.air||this.ta>.05&&/andung|landet|dreht|Salto/.test(warum);let b=this.lb;if(!b||len(sub(this.lbp,this.p))>4){b=bild.call(this,0);this.lbp=this.p.slice()}
 stuerz.call(this,warum);const n=this.normal(this.p[0],this.p[1]),d=sub(this.p,this.lbp),bb={o:b.o,basis:[...b.basis.slice(0,3),add(b.basis[3],d)]},v=this.v.slice(),l=len(v),z=Math.random,vn=flug?cl(this.vnz||0,0,20):0;
 /* im Fallen steckt schon Drehung: aus dem Flug, aus der Kurvenlage und nach vorne ueber die gebremsten Ski */
 const[rT,fT]=b.fahrt,q=this.om3,vh=nrm(sub(v,mul(n,dot(v,n)))),vor=crs(n,vh),pr=/troffen|Netz|Fels/.test(warum);let om=add(add(mul(rT,q[0]),mul(fT,q[1])),mul(n,q[2]));if(len(om)>8)om=mul(om,8/len(om));/* Wie er faellt, haengt vom Grund ab: rutschen die Ski quer weg, setzt er sich auf die Huefte und rutscht. Nach einer harten Landung knickt er ein und kippt
    zur Seite. Nur wenn die Spitzen einstechen oder die Kante bei Tempo greift, geht es ueber die Ski nach vorne */
 const quer=/Quer|Schief/.test(warum),hart=/harte/.test(warum),vorn=/Spitzen/.test(warum),se=(z()<.5?-1:1)*(.6+.4*z()),kante=quer&&l>13&&z()<.28,A=pr?[.7,.6,.6]:kante||vorn?[1.7+Math.min(1.8,l*.07),1,.75]:quer?[-1.1-.03*l,.7,1]:hart?[z()<.45?-.9:.8+Math.min(1.2,vn*.07),1.7,.9]:[.7+Math.min(1.3,l*.05),1.3,.9],lage_=quer&&!kante?0:this.phi;om=mul(om,.8);
 om=add(om,add(mul(vor,A[0]),add(mul(vh,cl(lage_,-1,1)*2+se*A[1]),mul(n,(z()-.5)*2))));
 const w=sub(v,mul(n,vn*.55));if(l<3)for(let i=0;i<3;i++)w[i]+=vh[i]*1.5;this.n=this.nB=n;this.pu=new S.Puppe(this,bb,add(w,mul(n,pr?.5:.2+.015*l)),om,{bremsF:A[2],wucht:vn});this.auf=null;this.frei_=false;this.e=this.ve=this.pf=0;this.stock=this.tip=null;this.letztS=0;this.felsT=0};
const setz=F=>{const p=F.pu.p,c=mul(add(p[0],p[1]),.5),g=F.T.hoehe(c[0],c[1]);F.p=[c[0],c[1],g+Math.max(0,c[2]-g-1.3)]};
P.liegt=function(dt){this.sturz+=dt;const T=this.T;if(!this.pu){this.sturz=0;return}
 const D0=this.pulver()*sm(.5,.64,this.n[2]);this.tiefe=D0<.32?D0:.32+.42*(1-Math.exp(-(D0-.32)/.55));
 if(this.auf){const a=this.auf,u=(a.t+=dt)/DA;this.v=mul(a.f,2.6*sm(.72,1,u));this.p=add(this.p,mul(this.v,dt));this.p[2]=T.hoehe(this.p[0],this.p[1]);this.n=this.normal(this.p[0],this.p[1]);this.v=sub(this.v,mul(this.n,dot(this.v,this.n)));T.ort(this.p);
  if(u>=1){this.sturz=0;this.pu=this.auf=null;this.s_=T.ort(this.p);while(this.tor<T.tore.length&&this.s_>=T.tore[this.tor].s)this.tor++}return}
 const P_=this.pu,hart=P_.schritt(dt);if(!P_.p.every(q=>Number.isFinite(q[0]+q[1]+q[2])))return this.aufstehen(true);
 setz(this);this.n=this.nB=nrm(add(mul(this.n,.8),mul(this.normal(this.p[0],this.p[1]),.2)));this.v=P_.vP.slice();this.phi*=1-dt*4;this.dphi=0;this.rollt+=len(this.v)*dt;T.ort(this.p);const l=len(this.v);if(l>3){const d=mul(this.v,1/l);this.kopfv=nrm(add(this.kopfv,mul(sub(d,this.kopfv),Math.min(1,dt*1.6))))}
 const imF=P_.fe>.25;if(imF)this.felsT=this.sturz;const s_=this.sturz-(this.felsT||0);if(hart>(imF?2.2:3.2)&&this.sturz-this.letztS>.16&&!this.ereignis){this.letztS=this.sturz;const f=P_.schlag;P_.schlag=0;this.meld('stoss',f?{vn:Math.min(13,hart*1.3),fels:1}:{vn:Math.min(9,hart)})}
 if(!EIN.sprung)this.frei_=true;/* solange er im Fels faellt, gibt es kein Aufstehen, erst unten im Schnee */const zF=this.sturz>45;this.kannAuf=(!imF||zF)&&s_>(this.felsT?.6:.9)&&l<7&&this.frei_;if(P_.ruhe>.45||(!imF||zF)&&(s_>5.5&&l<4||s_>9)||this.kannAuf&&EIN.sprung||this.sturz>60)this.aufstehen(s_>9||zF)};
/* naechste Stelle ohne Fels, von der man auch wieder wegfahren kann, am liebsten weiter unten */
const FREI_=(T,p)=>{const sauber=(x,y)=>!((T.fels?.(x,y)||0)>.15||T.hindernis(x,y)||T.wand([x,y,p[2]])||T.fb&&FELS.stich(T,[x,y,T.hoehe(x,y)+.6],.5)||(T.belag?.(x,y)?.[1]||0)>.1),geht=(x,y)=>{if(!sauber(x,y))return false;const gx=T.hoehe(x+3,y)-T.hoehe(x-3,y),gy=T.hoehe(x,y+3)-T.hoehe(x,y-3),l=Math.hypot(gx,gy);if(l>7)return false;if(l<.2)return true;return[4,8,13].every(d=>sauber(x-gx/l*d,y-gy/l*d))};if(geht(p[0],p[1]))return[p[0],p[1],T.hoehe(p[0],p[1])];let b=null,m=1e9;for(let r=2.5;r<130&&r<m+20;r+=r<20?2.5:6)for(let i=0;i<16;i++){const x=p[0]+r*Math.cos(i*.3927+r),y=p[1]+r*Math.sin(i*.3927+r),z=T.hoehe(x,y),k=r+Math.max(0,z-p[2])*2.5;if(k<m&&geht(x,y)){m=k;b=[x,y,z]}}return b};
/* Dort aufstehen, wo er liegt. Nur wo man nicht stehen kann (Baum, Netz, Wand, Bach), geht es daneben weiter */
P.aufstehen=function(weg){const T=this.T,p=this.p,n=this.normal(p[0],p[1]),r=T.rueck(p);let gut=!weg&&n[2]>.64&&!T.belag?.(p[0],p[1])?.[0]&&p.every(Number.isFinite);if(gut&&T.belag)gut=!(T.belag(p[0],p[1])?.[1]>.1);if(gut)for(let i=0;i<8;i++){const x=p[0]+1.1*Math.cos(i*.785),y=p[1]+1.1*Math.sin(i*.785);if(T.hindernis(x,y)||T.wand([x,y,p[2]]))gut=false}if(T.wand(p))gut=false;let ort=null;if(gut&&/Fels/.test(this.grund||'')||(T.fels?.(p[0],p[1])||0)>.15){ort=FREI_(T,p);if(ort){r.psi=T.rueck(ort).psi;gut=Math.hypot(ort[0]-p[0],ort[1]-p[1])<.1}}this.pr_=null;this.fz_=this.fl_=0;
 const q=ort||(gut?[p[0],p[1],T.hoehe(p[0],p[1])]:r.p),nah=len(sub(q,p))<2.5;let K0=this.pu.haltung([0,0,0]);const sprung=!gut&&!nah;this.p=q;this.psi=r.psi;this.n=this.nB=this.normal(q[0],q[1]);const n2=this.n,s=Math.sin(r.psi),c=Math.cos(r.psi),f=nrm(sub([s,c,0],mul(n2,s*n2[0]+c*n2[1]))),x=crs(f,n2);
 Object.assign(this,{v:[0,0,0],kopfv:f,q:[1,0,0,0],om3:[0,0,0],sw:0,gw:0,gwv:0,gz:0,gh:0,ld:null,fg:null,fgG:0,hf:null,steht:false,air:false,luftG:0,bs:0,phi:0,dphi:0,beta:0,drift:0,feder:0,dfed:0,ruheH:1,N:1,lad:0,laden:false,la:0,kn:0,stossA:0,H:0,wt:0,wa:0,wq:0,ko:null,fu:null,stw:null,vt:0});
 /* Zwischenstellung: hockt seitlich, eine Hand im Schnee, die andere am Knie */
 const hin=sub(K0.P,q),sei=dot(hin,x)>=0?1:-1,qB=S.vonM([0,1,2].map(i=>[x[i],f[i],n2[i]])),Q=(nick,seit,gier)=>S.vonM(toM(qm(qB,qm(qm(qa([0,0,1],-gier),qa([0,1,0],seit)),qa([1,0,0],-nick*RAD))))),W=(a,b,h)=>add(add(add(q,mul(x,a)),mul(f,b)),mul(n2,h)),K1={P:W(sei*.2,-.2,.36),qp:Q(24,sei*.42,-sei*.15),qc:Q(48,sei*.5,sei*.25),qh:Q(10,sei*.1,0),A:{},qf:{},kp:{},g:{},ep:{},di:{}};
 for(const k of'LR'){const s_=SG[k],i=s_==sei;K1.A[k]=W(s_*.15,-.06+(i?-.05:.05),KP.SOLE+.005);K1.qf[k]=Q(0,0,0);K1.kp[k]=add(mul(f,1),mul(x,s_*.25));K1.g[k]=i?W(sei*.66,.12,.07):W(-sei*.12,.36,.5);K1.ep[k]=add(mul(x,s_*.6),mul(f,-.6));K1.di[k]=nrm(add(add(mul(x,s_*.5),mul(f,i?.7:-.75)),mul(n2,i?.12:-.2)))}
 const e=this.auf={t:0,f,K0:sprung?K1:K0,K1,sprung,ski:{},stock:{}};for(const k of'LR'){let a=this.pu.skiOrt(k,[0,0,0]);if(a){const d=sub(a.c,q),l=len(d);if(sprung||l>11)a.c=add(q,mul(sprung?x:mul(d,1/l),sprung?SG[k]*1.4:11));a.c[2]=T.hoehe(a.c[0],a.c[1])+.03;a.q=sprung?K1.qf[k]:S.vonM([0,1,2].map(i=>[a.x[i],a.y[i],a.z[i]]));e.ski[k]=a}let b=this.pu.stockOrt(k,[0,0,0]);if(b){const d=sub(b.p,q),l=len(d);if(sprung||l>9){b.p=add(q,mul(sprung?f:mul(d,1/l),sprung?1.5:9));b.p[2]=T.hoehe(b.p[0],b.p[1])+.04}e.stock[k]=b}}};
const fertig=(F,K,h,los)=>{const o=S.bau(K);o.los=los;const n=F.n,s=Math.sin(F.psi),c=Math.cos(F.psi),fT=nrm(sub([s,c,0],mul(n,s*n[0]+c*n[1])));return{o,basis:[[1,0,0],[0,1,0],[0,0,1],F.p.slice()],fahrt:[crs(fT,n),fT],cg:1,h:F.lb?.h}};
P.bildLiegt=function(){const h=this.vt||0,O=this.p,l={};for(const k of'LR')l[k]={ski:this.pu.skiOrt(k,O,h),stock:this.pu.stockOrt(k,O,h)};return fertig(this,this.pu.haltung(O,h),0,l)};
P.bildAuf=function(dt){const a=this.auf,O=this.p,u=cl((a.t+(this.vt||0))/DA,0,1),s=this.sturz;this.sturz=0;const b=bild.call(this,dt);this.sturz=s;const Z=S.lage(b,[0,0,0]),T=this.T,l={};
 const e1=sm(0,.42,u),e2=sm(.36,1,u);let K=e2>0?S.misch(S.misch(a.K0,a.K1,e1,sm(0,.36,u)),Z,e2,sm(.34,.6,u),sm(.42,.95,u)):S.misch(a.K0,a.K1,e1,sm(0,.36,u));
 /* nichts verschwindet auf dem Weg im Schnee */{const n=this.n,ho=(q,r)=>{const d=(T.hoehe(q[0],q[1])-q[2])*n[2]+r;return d>0?add(q,mul(n,d)):q};K.P=ho(K.P,.16);for(const k of'LR'){K.A[k]=ho(K.A[k],u>.3?0:.08);K.g[k]=ho(K.g[k],.03)}}
 const o=S.bau(K);/* Ski rutschen zu ihm zurueck und rasten ein */
 for(const k of'LR'){const A=o.leg[k],M=A.M,i=k=='L'?0:1,q=a.ski[k],p=a.stock[k];l[k]={ski:null,stock:null};if(q){const w=sm(.02+.05*i,.44+.08*i,u);if(w<1){const c=S.lerp(q.c,A.cen,w),h=T.hoehe(c[0],c[1])+.03;c[2]=Math.max(c[2]+.4*Math.sin(Math.PI*w),h+.3*sm(0,.08,w)*(1-sm(.9,1,w)));const R=toM(S.slerp(q.q,K.qf[k],w));l[k].ski={x:colm(R,0),y:colm(R,1),z:colm(R,2),c:sub(c,O),w}}}
  if(p){const w=sm(.1+.06*i,.5+.06*i,u);if(w<1){const c=S.lerp(p.p,o.arm[k].grip,w);c[2]+=.35*Math.sin(Math.PI*w);l[k].stock={p:sub(c,O),d:nrm(S.lerp(p.d,o.arm[k].di,w))}}}}
 for(const q of['P'])K[q]=sub(K[q],O);for(const k of'LR'){K.A[k]=sub(K.A[k],O);K.g[k]=sub(K.g[k],O)}return fertig(this,K,0,l)};
/* der Baum wirft seinen Schnee ab, k wie fest er getroffen wurde */
window.baumSchnee=baumSchnee;function baumSchnee(b,k=1){const z=Math.random,h=Math.min(b.h||6,14),n=(NEUS.cm>4?1:.3)*110*(grob?.5:1)*k;for(let i=0;i<n;i++){const a=z()*6.283,q=z()**.5*Math.max(.8,h*.2),e=[b.x+Math.cos(a)*q,b.y+Math.sin(a)*q,b.z+h*(.25+.6*z())];if(z()<.75)GI.neu(e,[Math.cos(a)*.6,Math.sin(a)*.6,-1.5*z()],1+1.1*z(),.25+.4*z(),1.6,.5,1.4);else GI.brocken(e,[Math.cos(a)*.5,Math.sin(a)*.5,-z()],.03+.07*z())}}
/* Schnee: jeder Koerperteil staubt dort, wo er den Schnee trifft, je nach Tempo und Tiefe */
P.fetzen=function(dt){const z=Math.random,w=cl((this.tiefe||0)/.35,0,1),st=grob?.5:1;if(this.auf){const a=this.auf,u=a.t/DA;if(a.sprung){a.sprung=false;for(let i=0;i<40*st;i++)GI.neu(add(this.p,[z()*2-1,z()*2-1,z()*1.2]),[z()*3-1.5,z()*3-1.5,1+2*z()],.6+.5*z(),.3+.3*z(),2.5,.5,1.3)}
  for(const k of'LR'){const s=a.ski[k];if(s&&u<.45&&z()<dt*40){const c=S.lerp(s.c,this.p,sm(.02,.46,u));c[2]=this.T.hoehe(c[0],c[1])+.05;GI.neu(c,[z()-.5,z()-.5,.8+z()],.5+.3*z(),.12+.14*z(),3,.4,.8)}}return}
 const P_=this.pu;if(!P_)return;const T=this.T;
 if(P_.holz){baumSchnee(P_.holz);P_.holz=null}
 for(const[c,m,v]of P_.st.splice(0))for(let i=0;i<14*st;i++)GI.neu(c,[v[0]*.5+(z()-.5)*m,v[1]*.5+(z()-.5)*m,v[2]*.4+m*z()],.4+.4*z(),.1+.15*z(),3,.45,.8);
 P_.ko.forEach((K,i)=>{const[l,a]=K;K[0]=K[1]=0;if(i>=18)return;const q=P_.p[i],v=P_.v[i],gr=i<8?1:.5,g=[q[0],q[1],T.hoehe(q[0],q[1])+.04];
  if(a>2.2){/* Aufschlag: Ring nach aussen, Brocken */const n=Math.min(46,a*(3.2+4*w))*gr*st;for(let j=0;j<n;j++){const x=z()*6.283,c=Math.cos(x),s=Math.sin(x),e=(1+.36*a*z());if(z()<.72)GI.neu([g[0]+c*.2,g[1]+s*.2,g[2]],[v[0]*.6+c*e,v[1]*.6+s*e,v[2]*.4+(.8+a*.36*z())*(.7+.6*w)],.55+.75*z(),(.16+.26*z())*(.8+.7*w),2.8,.5,1.2+w);else GI.brocken([g[0]+c*.2,g[1]+s*.2,g[2]],[v[0]*.7+c*e,v[1]*.7+s*e,v[2]*.4+1+a*.4*z()],.015+.035*z()+.05*w*z()**2)}}
  if(l>1.6){const f=Math.min(l,20);P_.em=(P_.em||0)+f*dt*(5.5+9*w)*gr*st;while(P_.em>1){P_.em--;const s=(z()-.5)*2;if(z()<.8)GI.neu([g[0]+(z()-.5)*.25,g[1]+(z()-.5)*.25,g[2]],[v[0]*(.35+.45*z())-v[1]*.22*s,v[1]*(.35+.45*z())+v[0]*.22*s,v[2]*.5+(.5+f*.16*z())*(.8+.7*w)],.45+.7*z(),(.14+.24*z())*(.8+.7*w),3,.45,1.2+.6*w);else GI.brocken(g,[v[0]*(.6+.4*z())+(z()-.5)*2,v[1]*(.6+.4*z())+(z()-.5)*2,v[2]*.6+1+f*.13*z()],.012+.03*z()+.05*w*z()**3)}}});
 for(const k of'LR'){const s=P_.ski[k];if(s&&s.vt>2&&!(s.still>.1)&&z()<dt*s.vt*4*st){const q=s.p[1];GI.neu([q[0],q[1],T.hoehe(q[0],q[1])+.04],[s.v[1][0]*.5,s.v[1][1]*.5,1+z()],.4+.4*z(),.1+.16*z(),3,.4,.9)}}};
/* neu starten raeumt auf */const neu=P.neu;P.neu=function(){this.pu=this.auf=this.lb=null;this.kannAuf=false;return neu.call(this)};
/* Verlorene Ski und Stoecke zeichnen: die Teile bekommen ihre eigene Lage, auch fuer Abdruecke und Schatten */
const zeige=Fahrer.prototype.zeige;Fahrer.prototype.zeige=function(o,basis){zeige.call(this,o,basis);if(!o.los)return;for(const k of'LR'){const t=this.t[k],{ski:s,stock:q}=o.los[k];
 if(s){const c=add(s.c,mul(s.z,.004)),F=[s.x,s.y,s.z,c];this.mat(t.ski.matrix,F);for(const m of this.frei?[t.fuss[2]]:t.fuss.slice(2))this.mat(m.matrix,F);o.leg[k]={...o.leg[k],cen:s.c,f:s.y,M:[0,1,2].map(i=>[s.x[i],s.y[i],s.z[i]])}}
 if(q){const d=q.d,G=add(q.p,mul(d,.065)),mi=add(q.p,mul(d,.62)),e=add(q.p,mul(d,1.17));this.stab(t.griff,sub(q.p,mul(d,.075)),G);this.stab(t.st1,G,mi);this.stab(t.st2,mi,e);t.tel.matrix.compose(this.a.set(...add(q.p,mul(d,1.105))),this.q.setFromUnitVectors(this.oben,this.b.set(-d[0],-d[1],-d[2])),this.s.set(1,1,1));o.arm[k]={...o.arm[k],grip:q.p,di:d}}}}}
