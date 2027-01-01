/* ================= Sonnbalkon: Huette neben der Zugerbergbahn, aussen nach Fotos, innen begehbar =================
   Rahmen: Ursprung Hausmitte auf dem Fussboden, x zur Bergstation, y ins Tal, z hinauf.
   Oben der Bauplan fuer aussen (huetten.js holt ihn ab), darunter Raum, Waende zum Anstossen und Boeden fuer begehen.js */
const SONNB=(()=>{
const PI=Math.PI,W=28,D=14,H=3.95,G=4.1,NE=G/(D/2),RH=H+G,SN='#eef3f8',
 ALT='#a08468',ALT2='#978069',GRAU='#968a7b',HELL='#d0a468',HELL2='#c29458',DKL='#54402f',B2='#c3c0b8',MET='#3a3f43',FB=.08;
/* Tische am Fenster, dazu die Fenster davor */
const NISCHE=[-12.4,-10.05,-7.7,-5.35,-3,-.65,1.7,4.05,9.4,11.75],TOR={x:6.9,w:1.7},SEIT={y:-1,w:1.9},
 HINT=[-12.2,-9.8,-7.4,6.4,8.9,11.4],GAL={x:-6.5,z:2.98},TREP={a:-6.7,b:-11.3,y:-3.3,w:1.2};
/* Wand mit Oeffnungen. ax y: Wand laeuft laengs x bei y=pos. L: [Mitte, Breite, Unterkante, Hoehe] */
const wand=(b,ax,pos,di,u0,u1,z0,z1,L,f)=>{const k=(a,c,z,Z)=>{if(c-a<.005||Z-z<.005)return;ax=='y'?b.k((a+c)/2,pos,z,c-a,di,Z-z,f):b.k(pos,(a+c)/2,z,di,c-a,Z-z,f)};const X=[u0,u1];for(const[m,w]of L)X.push(m-w/2,m+w/2);X.sort((a,b)=>a-b);for(let i=1;i<X.length;i++){const a=X[i-1],c=X[i],m=(a+c)/2;if(c-a<.005)continue;const O=L.filter(l=>Math.abs(m-l[0])<l[1]/2).sort((p,q)=>p[2]-q[2]);let z=z0;for(const o of O){k(a,c,z,o[2]);z=o[2]+o[3]}k(a,c,z,z1)}},
/* Fenster: Rahmen beidseits, Kaempfer, Scheibe. s Aussenseite */
fenster=(b,ax,pos,s,m,w,z,h,o={})=>{const R=o.r||HELL2,q=(u,v,e,W_,T,H_,f)=>ax=='y'?b.k(m+u,pos+v,e,W_,T,H_,f):b.k(pos+v,m+u,e,T,W_,H_,f),t=.42;for(const e of[-1,1])q(e*(w/2-.03),0,z,.09,t,h,R);q(0,0,z-.05,w+.12,t+.1,.08,R);q(0,0,z+h-.05,w+.06,t,.08,R);const n=o.n||1;for(let i=1;i<n;i++)q(-w/2+w*i/n,0,z,.07,.12,h,R);
 const P=(u,e)=>ax=='y'?[m+u,pos,e]:[pos,m+u,e];b.v(P(-w/2,z),P(w/2,z),P(w/2,z+h),P(-w/2,z+h),'#8fb4c4',true);
 if(o.sn)q(0,s*.27,z+.02,w,.14,.06,SN);
 if(o.l){const F=b.F,lw=Math.min(.5,w*.52),qf=(u,v,e,W_,T,H_,f)=>ax=='y'?F.k(m+u,pos+v,e,W_,T,H_,f):F.k(pos+v,m+u,e,T,W_,H_,f);for(const e of o.l=='halb'?[1]:[-1,1]){const u=e*(w/2+.08+lw/2);q(u,s*.23,z-.03,lw,.03,h+.06,'#6f5a46');for(let i=0;i<7;i++)qf(u,s*.26,z+.01+i*h/7,lw-.05,.03,h/7*.7,'#a08a70')}}},
/* waagrechte Schalung: nahe einzelne Bretter vor der Wand */
bretter=(b,ax,pos,s,u0,u1,z0,z1,L,f,d=.2)=>b.F.senk(2.6,()=>{const F=b.F,c=farbe(f);let i=0;for(let z=z0;z<z1-.02;z+=d){const g=c.clone().multiplyScalar(.82+.3*zuf(++i*3.7+pos));let X=[[u0,u1]];for(const[m,w,a,h]of L)if(z+d*.85>a-.04&&z<a+h+.02)X=X.flatMap(([p,q])=>m+w/2<p||m-w/2>q?[[p,q]]:[[p,m-w/2],[m+w/2,q]]).filter(([p,q])=>q-p>.02);for(const[p,q]of X)ax=='y'?F.k((p+q)/2,pos+s*.018,z,q-p,.035,d*.9,g):F.k(pos+s*.018,(p+q)/2,z,.035,q-p,d*.9,g)}}),
/* Giebeldreieck mit Oeffnungen */
giebel=(b,x,di,L,f)=>{const Y=[-D/2,0,D/2];for(const[m,w]of L)Y.push(m-w/2,m+w/2);Y.sort((a,b)=>a-b);const o=y=>RH-NE*Math.abs(y);for(let i=1;i<Y.length;i++){const a=Y[i-1],c=Y[i];if(c-a<.01)continue;const l=L.find(l=>Math.abs((a+c)/2-l[0])<l[1]/2),p=(z0,z1)=>b.p([[a,z0],[c,z0],...(z1==null?(o(c)>H+.02?[[c,o(c)]]:[]):[[c,z1]]),...(z1==null?(o(a)>H+.02?[[a,o(a)]]:[]):[[a,z1]])],x-di/2,x+di/2,f);if(l){p(H,l[2]);p(l[2]+l[3])}else p(H)}};
const VORNE=[...NISCHE.map(x=>[x,1.62,.95,1.4]),[TOR.x,TOR.w,0,2.35],...Array.from({length:13},(_,i)=>[-12.3+i*2.05,1.72,2.98,.5])],HINTEN=HINT.map(x=>[x,.95,1.05,.95]).concat([[-2.6,.8,1.4,.7],[2.4,.8,1.4,.7]]),
 WEST=[[-4.9,1.1,1,1.1],[3.2,1.1,1,1.1]],OST=[[SEIT.y,SEIT.w,0,2.4],[3.4,1.3,1,1.2]],OBEN=[[-1.7,.95,5.15,.95],[1.7,.95,5.15,.95]];
/* runde Teile bekommen Deckel, einzelne Bretter keine zusaetzlichen Fugen */
const deckel=B=>{if(B.leer)return B;const b0=B.b;B.b=function(a,b,r,f,n=4,r2=r){b0.call(this,a,b,r,f,n,r2);if(n>=7){const u=nrm(sub(b,a)),x=nrm(crs(u,Math.abs(u[2])>.9?[1,0,0]:[0,0,1])),y=crs(x,u),R=(p,i,q)=>{const w=(i+.5)/n*2*PI;return add(p,add(mul(x,Math.cos(w)*q),mul(y,Math.sin(w)*q)))};for(const[p,q]of[[a,r],[b,r2]])if(q>.012)for(let i=0;i<n;i++)this.d(p,R(p,i,q),R(p,i+1,q),f)}return this};return B};
/* ---------- aussen ---------- */
const plan=({teil,terrasse,schi})=>{const b=deckel(new STATION.Bau()),F=deckel(b.F);
 /* Betongeschoss: vorne frei, hinten steckt es im Hang. Tiefe Laibungen mit dunklen Tueren */
 b.k(3.5,2.65,-16,36,19.7,15.6,B2);b.k(3.5,4,-.4,38,22.8,.4,'#a9a59c');
 for(let i=0;i<10;i++){const x=-12.6+i*3.55;fenster_(b,x,12.51,-2.55,1.05,.95)}b.k(-3,12.53,-4.2,15,.1,.95,'#7f8890');for(let i=0;i<15;i++)F.k(-9.9+i,12.6,-4.18,.05,.05,.9,'#6b747b');
 for(const x of[14.6,18.2]){b.k(x,12.5,-5,2.2,.12,2.35,'#2c3033');F.k(x,12.58,-4.9,.05,.05,2.2,'#565c60');F.b([x-.3,12.6,-3.95],[x-.3,12.6,-3.7],.025,'#c3c9ce',6)}
 for(let i=0;i<4;i++)b.k(-14.52,-4+i*4.4,-2.7,.1,.95,1.05,'#22343f');for(const x of[-14,-2,10,21])b.k(x,13.6,-2.4,.5,2.2,2,'#b4b0a7');
 /* Waende */
 wand(b,'y',D/2-.15,.3,-W/2,W/2,0,H,VORNE,'#a97843');wand(b,'y',-D/2+.15,.3,-W/2,W/2,-.6,H,HINTEN,ALT);
 for(const[s,L]of[[-1,WEST],[1,OST]]){wand(b,'x',s*(W/2-.15),.3,-D/2+.3,D/2-.3,-.6,H,L,s<0?ALT2:'#a97843');giebel(b,s*(W/2-.15),.3,OBEN,ALT2)}
 bretter(b,'y',D/2,1,-W/2,W/2,.02,H,VORNE,'#ad7b45');bretter(b,'y',-D/2,-1,-W/2,W/2,-.3,H,HINTEN,ALT);bretter(b,'x',-W/2,-1,-D/2,D/2,-.3,H,WEST,ALT2);bretter(b,'x',W/2,1,-D/2,D/2,.02,H,OST,'#a97843');
 for(const s of[-1,1]){let i=0;for(let z=H;z<RH-.35;z+=.2){const y=(RH-z-.2)/NE,g=farbe(ALT2).multiplyScalar(.82+.3*zuf(++i*5.1+s));const T=z+.2>5.1&&z<6.12?[[-y,-2.18],[-1.22,1.22],[2.18,y]]:[[-y,y]];for(const[p,q]of T)if(q-p>.05)F.k(s*(W/2+.018),(p+q)/2,z,.035,q-p,.18,g)}for(const[m,w,z,h]of OBEN)fenster(b,'x',s*(W/2-.15),s,m,w,z,h,{l:1,r:'#8a7258'})}
 for(const x of NISCHE)fenster(b,'y',D/2-.15,1,x,1.62,.95,1.4,{n:2,sn:1});for(let i=0;i<13;i++)fenster(b,'y',D/2-.15,1,-12.3+i*2.05,1.72,2.98,.5,{r:'#9a6c3a'});
 for(const[x,w,z,h]of HINTEN)fenster(b,'y',-D/2+.15,-1,x,w,z,h,{l:1,sn:1});for(const[y,w,z,h]of WEST)fenster(b,'x',-W/2+.15,-1,y,w,z,h,{l:1,sn:1});fenster(b,'x',W/2-.15,1,3.4,1.3,1,1.2,{n:2});
 /* Tueren stehen offen: Stock und ein Glasfluegel an der Wand */
 for(const e of[-1,1]){b.k(TOR.x+e*(TOR.w/2),D/2-.15,0,.12,.42,2.4,HELL2);b.k(W/2-.15,SEIT.y+e*(SEIT.w/2),0,.42,.12,2.45,HELL2)}b.k(TOR.x,D/2-.15,2.32,TOR.w,.42,.1,HELL2).k(W/2-.15,SEIT.y,2.38,.42,SEIT.w,.1,HELL2);
 {const x=TOR.x+TOR.w/2+.02,y=D/2+.86;b.k(x,D/2+.05,.1,.06,.09,2.2,HELL2).k(x,y,.1,.06,.09,2.2,HELL2).k(x,D/2+.45,.1,.06,.8,.12,HELL2).k(x,D/2+.45,2.2,.06,.8,.1,HELL2);b.v([x,D/2+.05,.2],[x,y,.2],[x,y,2.2],[x,D/2+.05,2.2],'#8fb4c4',true);F.b([x-.05,y-.1,1],[x-.05,y-.1,1.3],.018,'#c3c9ce',6)}
 /* Dach: Sparren unter dem Vordach, Schnee in Bahnen zwischen den Schneefaengern, Blechfirst, Kamin, Luefter */
 const y=D/2+1.7,z=H-1.7*NE;for(const v of[-1,1]){b.p([[0,RH],[v*y,z],[v*y,z+.3],[0,RH+.3]],-W/2-1.7,W/2+1.7,'#5f564c');const e=u=>RH+.3-u*NE;
  for(const[p,q,t]of[[.35,2.95,.3],[3.15,5.75,.27],[5.95,y-.06,.36]]){const X=[];for(let i=0;i<=24;i++)X.push(-W/2-1.55+i*(W+3.1)/24);b.haut(X.map((x,i)=>{const en=i==0||i==24?.1:1,w=i=>(.86+.16*Math.sin(x*.8+p*3)+.08*Math.sin(x*2.3+p))*en;return[[p,.02],[p+.05,.75],[(p+q)/2,1],[q-.12,.98],[q+.02+(q>7?.07*Math.sin(x*1.7):0),.6],[q,.02]].map(([u,h])=>[x,v*u,e(Math.min(u,y))+t*h*w()])}),SN)}
  for(const u of[3.05,5.85]){F.b([-W/2-1.6,v*u,e(u)+.24],[W/2+1.6,v*u,e(u)+.24],.035,MET,6);for(let i=0;i<13;i++)F.k(-W/2-1.2+i*2.5,v*u,e(u),.05,.12,.24,MET)}
  b.b([-W/2-1.7,v*(y+.06),z+.06],[W/2+1.7,v*(y+.06),z+.06],.09,'#4c4a48',6);for(const x of[-W/2-.6,W/2+.6])F.b([x,v*(y+.06),z],[x,v*(D/2+.12),z-.9],.05,'#4c4a48',6).b([x,v*(D/2+.12),z-.9],[x,v*(D/2+.12),0],.05,'#4c4a48',6);
  for(let i=0;i<16;i++)F.p([[v*(D/2-.1),H-.02],[v*(y-.12),z+.05],[v*(y-.12),z-.13],[v*(D/2-.1),H-.24]],-14.9+i*1.985,-14.74+i*1.985,DKL);for(const x of[-W/2-1.66,W/2+1.66])b.p([[0,RH+.34],[v*(y+.02),z+.32],[v*(y+.02),z-.04],[0,RH-.03]],x-.05,x+.05,DKL);
  for(const u of[3.4,6.9])for(const s of[-1,1])b.k(s*(W/2+.8),v*u,RH-NE*u-.32,1.7,.2,.26,DKL)}for(const s of[-1,1])b.k(s*(W/2+.8),0,RH-.36,1.7,.22,.3,DKL);
 b.k(0,0,RH+.2,W+3.5,.5,.2,'#34363a');b.k(-9.5,1.6,RH-1.2,1,1,2.7,'#3f3b38').k(-9.5,1.6,RH+1.5,1.25,1.25,.14,'#2b2d30').k(-9.5,1.6,RH+1.64,1.1,1.1,.22,SN);for(const x of[-2,1.2]){b.b([x,-1.8,RH-1.1],[x,-1.8,RH+.6],.2,'#9aa1a6',10);b.k(x,-1.8,RH+.6,.6,.6,.12,'#9aa1a6')}
 /* ---- Lounge am Giebel: neues, helles Holz, hinten zu, zur Terrasse und zur Bahn offen ---- */
 b.k(19.25,.5,-.4,10.6,13.6,.48,'#94785a');const LF=[[15.75,1.7,.25,2.45]];wand(b,'y',-6.15,.24,14,19.5,0,3.15,LF,HELL);bretter(b,'y',-6.27,-1,14,19.5,.02,3.9,LF,HELL,.24);fenster(b,'y',-6.15,-1,15.75,1.7,.25,2.45,{r:HELL2,sn:1});
 b.k(18.6,.8,3.12,9.2,14.6,.85,HELL2);b.k(18.6,.8,3.97,9.3,14.7,.07,'#34363a');b.k(18.6,.8,4.04,9,14.4,.34,SN);for(let i=0;i<4;i++)for(const[a,w]of[[8.13,9.24]])F.k(18.6,a,3.14+i*.21,w,.04,.19,farbe(HELL).multiplyScalar(.9+.1*(i%2)));for(let i=0;i<4;i++)F.k(23.23,.8,3.14+i*.21,.04,14.64,.19,farbe(HELL).multiplyScalar(.9+.1*(i%2)));for(let i=0;i<30;i++)F.k(18.6,-6.1+i*.48,3.07,9,.44,.05,farbe('#cf9f60').multiplyScalar(.92+.14*zuf(i)));
 for(const[x,y_]of[[22.85,7.75],[14.5,7.75],[22.85,1.2],[22.85,-6],[19.5,-6]])b.k(x,y_,0,.26,.26,3.12,HELL2);b.schild('SONNBALKON',[17.95,-6.33,1.75],.5,0,'#2f3337');F.k(17.95,-6.31,1.52,2.6,.03,.025,'#2f3337');b.schild('SONNBALKON',[18.4,8.2,3.55],.55,PI,'#3f2f20');
 /* Freiluftbar mit Flaschenregal, Glaeserbord und Lautsprechern */
 b.k(18.9,4.9,0,6.2,.7,1.08,'#c99a5e').k(18.9,4.9,1.08,6.5,.9,.07,'#7a4d2c');for(let i=0;i<30;i++)F.k(15.9+i*.206,5.27,.08,.18,.03,.98,farbe('#c99a5e').multiplyScalar(.85+.25*zuf(i*3)));b.k(17.2,2.3,0,5.4,.4,1,'#8a6a46').k(17.2,2.2,1,5.4,.14,1.8,'#a07a50');for(const h of[1.35,1.8,2.25]){b.k(17.2,2.38,h,5.2,.26,.04,'#a9804f');for(let i=0;i<22;i++){const x=14.75+i*.23,f=['#2f5a3c','#7a4d2c','#c9b46a','#8f1f22','#dfe5e2','#23262b'][(i*7+h*20|0)%6];F.b([x,2.4,h+.04],[x,2.4,h+.25],.038,f,7).b([x,2.4,h+.25],[x,2.4,h+.34],.015,f,6)}}
 b.k(18.9,4.9,2.3,5.8,.36,.05,'#7a4d2c');for(const x of[16.2,18.9,21.6])b.b([x,4.9,2.3],[x,4.9,3.1],.02,MET,6);for(let i=0;i<26;i++)F.b([16.2+i*.215,4.9,2.35],[16.2+i*.215,4.9,2.47],.035,'#dfe7ea',7,.045);for(const x of[14.7,22.4])b.k(x,7.4,2.6,.28,.3,.42,'#191b1e');
 /* Baenke mit Fellen */b.k(16.7,-5.7,FB,5,.5,.42,'#7a4d2c').k(16.7,-5.93,.5,5,.1,.6,'#5a2f22');for(let i=0;i<4;i++)F.kappe?.(14.9+i*1.2,-5.68,.5,.6,.42,.07);for(const x of[15.5,17.9]){b.k(x,-4.75,.74,1.7,.75,.07,HELL);b.k(x,-4.75,FB,.12,.5,.68,MET);b.k(x,-3.95,FB+.38,1.7,.32,.06,HELL);for(const e of[-.7,.7])b.k(x+e,-3.95,FB,.06,.28,.38,MET);F.b([x,-4.75,.81],[x,-4.75,.93],.045,'#f3f1ec',8)}
 /* ---- Zugang hinten: breite Bohlen bis in den Schnee ---- */
 b.k(19.3,-7.4,-.5,10.2,2.4,.5,'#8f8371');for(let i=0;i<48;i++)F.k(14.3+i*.212,-7.4,0,.19,2.4,FB,farbe('#a18c72').multiplyScalar(.85+.3*zuf(i*1.3)));b.k(19.3,-7.4,0,10.2,2.4,FB-.02,'#94785a');
 terrasse(b,3.5,11.3,38,8.2,0,{sock:B2,f:GRAU,brett:1,platte:1,fv:0,ti:6,deko:'fell',sch:'#f3f1ec',gross:1,tisch:'#a39684',b:'#8f8371',stahl:1,lehne:1,voll:.85});for(let i=0;i<56;i++)F.k(-15.2+i*.68,11.3,FB,.03,8.1,.008,'#5d5347');
 b.k(-14.8,7.26,0,1.5,.12,1,GRAU).k(-14.8,7.26,1,1.6,.16,.07,'#6b4a32');
 /* Glas ueber der Bruestung im Bereich der Bar, Heizstrahler */b.w([14,15.38],[22.5,15.38],1.08,1.75,4,1,'#b9bec2','#a9d0d8',.025);b.w([22.48,7.4],[22.48,15.3],1.08,1.75,4,1,'#b9bec2','#a9d0d8',.025);b.w([22.6,1.45],[22.6,7.5],.1,1.15,3,1,'#b9bec2','#a9d0d8',.025);
 for(const x of[-6.5,1.5,12.5]){b.b([x,8.05,FB],[x,8.05,2.1],.045,'#8d9499',8).b([x,8.05,FB],[x,8.05,.5],.17,'#8d9499',10);b.b([x,8.05,2.1],[x,8.05,2.2],.1,'#3a3f43',10,.38)}
 /* Dach des Gangs zur Bergstation als Aussichtsplatz mit Liegestuehlen */
 b.k(28.5,-3,-16,8,9,15.6,'#b5b2aa');b.k(27.55,-3,-.4,9.9,9,.48,'#94785a');for(let i=0;i<46;i++)F.k(22.75+i*.213,-3,FB,.19,8.95,.012,farbe('#a18c72').multiplyScalar(.82+.3*zuf(i*2.1)));fenster_(b,27,1.51,-2.8,1.3,1.1);fenster_(b,30,1.51,-2.8,1.3,1.1);b.gel([[24.6,-7.4,FB],[32.4,-7.4,FB],[32.4,1.4,FB],[22.7,1.4,FB]],GRAU);
 const liege=(x,y,w,f)=>teil(b,x,y,w,()=>{for(const e of[-.3,.3]){b.b([e,-.55,FB+.02],[e,.5,FB+.62],.02,HELL2,6).b([e,.45,FB+.02],[e,-.45,FB+.42],.02,HELL2,6)}const R=[[-.62,.30],[-.3,.25],[0,.27],[.3,.42],[.56,.72]].map(([a,h])=>[a,FB+h]);for(let i=0;i<4;i++)for(const[u,c]of[[-.18,f[0]],[0,f[1]],[.18,f[2]]])b.v([u-.09,...R[i]],[u+.09,...R[i]],[u+.09,...R[i+1]],[u-.09,...R[i+1]],c)});
 const BL_=['#2b4a9c','#f2efe8','#c8202b'];[[26,-1,2.6],[27.4,-.7,2.8],[29.6,-.8,3],[31,-1.2,2.7],[26.4,-4.6,2.9],[28.4,-4.8,3.1],[30.4,-4.5,2.8]].forEach(q=>liege(...q,BL_));
 /* ---- vor der Huette: Schistaender aus gekreuzten Staemmen, Fraese ---- */
 for(let j=0;j<3;j++)schi(b,-9.5+j*7.2,-9.3,9,PI);for(let i=1;i<9;i++){const x=-12+i*2.9;F.b([x-.45,-8.55,-.3],[x+.35,-8.55,1.15],.06,GRAU,6).b([x+.45,-8.5,-.3],[x-.35,-8.5,1.15],.06,GRAU,6)}F.b([-9.6,-8.5,.92],[11.9,-8.5,.92],.06,GRAU,6);
 b.k(12.9,-8.1,.12,.75,.8,.5,'#b3202a').k(12.9,-8.7,0,.85,.4,.5,'#c8242e');F.b([12.9,-8.2,.6],[12.9,-8.45,1.15],.1,'#b3202a',8).b([12.6,-7.7,.55],[12.6,-7.2,.95],.025,MET,6).b([13.2,-7.7,.55],[13.2,-7.2,.95],.025,MET,6);for(const e of[-.42,.42])b.b([12.9+e-.06,-7.9,.2],[12.9+e+.06,-7.9,.2],.22,'#1b1d20',10);
 return{b,fest:[[0,0,W,D,9],[18.6,1,9.2,14.4,4],[3.5,11.3,38,8.2,1.2],[27.5,-3,10,9,1.2]],top:14,r:9,lage:'bahn',gang:{x:TOR.x,y:D/2+.25}}},
fenster_=(b,x,y,z,w,h)=>{b.k(x,y+.02,z,w+.2,.1,h+.2,'#8d9499');b.k(x,y+.05,z+.1,w,.1,h,'#22343f')};

/* ---------- innen ---------- */
const HI='#cda276',HI2='#c0946a',BO='#4b4845',POL='#e3d3b0',MA='#e2dfdb',dach=v=>RH-NE*Math.abs(v)-.14;
/* L: Leuchtendes [Geometrie, Farbe, Ort], LA: Lampen fuer die Helligkeit im Raum, S: Waende, GA: Gaeste */
const raum=()=>{const b=deckel(new STATION.Bau()),L=[],LA=[],GA=[],k=(...a)=>b.k(...a),ro=(i,a=.86,c=.28)=>a+c*zuf(i*2.37);
 const xi=W/2-.33,yi=D/2-.33,liner=(ax,pos,s,u0,u1,z0,z1,Lo,f)=>{const c=farbe(f);let i=0;for(let z=z0;z<z1-.02;z+=.24){const Z=Math.min(z+.24,z1),O=Lo.map(([m,w,a,h])=>[m,w,a,h]);let X=[[u0,u1]];for(const[m,w,a,h]of O)if(Z>a+.02&&z<a+h-.02)X=X.flatMap(([p,q])=>m+w/2<p||m-w/2>q?[[p,q]]:[[p,m-w/2],[m+w/2,q]]).filter(([p,q])=>q-p>.02);const g=c.clone().multiplyScalar(ro(++i+pos*3));for(const[p,q]of X)ax=='y'?k((p+q)/2,pos,z,q-p,.05,Z-z,g):k(pos,(p+q)/2,z,.05,q-p,Z-z,g)}};
 b.senk(2.6,()=>{
 /* Boden aus grossen dunklen Platten */k(0,0,.0,W-.5,D-.5,.05,'#2c2a28');for(let i=0;i<23;i++)for(let j=0;j<11;j++){const g=farbe(BO).multiplyScalar(.85+.3*zuf(i*7.1+j*3.3));k(-13.05+i*1.19,-6.1+j*1.22,.04,1.17,1.2,.04,g)}
 liner('y',yi,1,-xi,xi,.08,H-.1,VORNE,HI);liner('y',-yi,-1,-xi,xi,.08,H-.1,HINTEN,HI);liner('x',-xi,-1,-yi,yi,.08,H-.1,WEST,HI);liner('x',xi,1,-yi,yi,.08,H-.1,OST,HI);
 for(const s of[-1,1]){let i=0;for(let z=H-.1;z<RH-.5;z+=.24){const y=(RH-.1-z)/NE,T=z+.24>5.15&&z<6.1?[[-y,-2.18],[-1.22,1.22],[2.18,y]]:[[-y,y]];for(const[p,q]of T)if(q-p>.05)k(s*xi,(p+q)/2,z,.05,q-p,.24,farbe(HI2).multiplyScalar(ro(++i+s)))}}
 /* Decke: Bretter laengs, Sparren und Pfetten sichtbar */
 for(const v of[-1,1]){for(let i=0;i<13;i++){const p=.02+i*.527,q=p+.527,e=u=>RH-NE*u-.02;b.p([[v*p,e(p)],[v*q,e(q)],[v*q,e(q)-.05],[v*p,e(p)-.05]],-xi,xi,farbe('#d6ae80').multiplyScalar(ro(i*1.7+v)))}for(let i=0;i<14;i++){const x=-13+i*2;b.p([[0,RH-.06],[v*6.7,RH-NE*6.7-.06],[v*6.7,RH-NE*6.7-.26],[0,RH-.28]],x-.07,x+.07,'#a9743f')}k(0,v*3.5,RH-NE*3.5-.52,2*xi,.2,.28,'#9c6a38')}k(0,0,RH-.52,2*xi,.22,.3,'#9c6a38');
 const lampe=(x,y,z,o,r=.2)=>{b.b([x,y,z+.3],[x,y,o],.01,'#17191c',4);b.b([x,y,z],[x,y,z+.2],r,'#17191c',14,r*.32).b([x,y,z+.2],[x,y,z+.34],r*.32,'#17191c',10,r*.2);L.push([new THREE.SphereGeometry(.055,10,8),'#ffdf9e',[x,y,z+.05]]);LA.push([x,y,z-.1])};
 /* Tisch mit zwei Baenken, laengs y. pol: gepolsterte Nische mit hoher Lehne */
 const nische=(x,y,z=FB,pol=true,t=1.85,gast=.7)=>{k(x,y,z+.72,.78,t,.06,'#d9b680');k(x,y,z,.1,t*.55,.72,'#a9743f');for(const s of[-1,1]){const u=x+s*.79;k(u,y,z,.44,t,.42,pol?'#c08a50':'#b98048');k(u,y,z+.42,.46,t,.07,pol?POL:'#d2a468');k(x+s*1.06,y,z,.09,t+.06,pol?1.12:.95,pol?'#d8bd8c':'#c08a50');if(pol)k(x+s*1.0,y,z+.5,.06,t-.04,.5,POL)}
  const n=x*7.3+y*3.1;b.b([x+.05,y+t/2-.25,z+.78],[x+.05,y+t/2-.25,z+.9],.05,'#a5562f',8,.065);for(let i=0;i<7;i++){const w=i*.9;b.b([x+.05,y+t/2-.25,z+.9],[x+.05+Math.cos(w)*.1,y+t/2-.25+Math.sin(w)*.1,z+1.03+.03*(i%2)],.012,i%2?'#e07a2a':'#4f7a3a',4,.035)}k(x-.12,y+t/2-.28,z+.78,.02,.15,.22,'#23262b');b.b([x+.2,y+t/2-.45,z+.78],[x+.2,y+t/2-.45,z+.88],.045,'#f1efe9',8);
  for(const s of[-1,1])for(const e of[-.42,.42])if(zuf(n+s*3+e*11)<gast){const yy=y+e*t/1.85-.06;GA.push({x:x+s*.75,y:yy,z:z-FB,w:s>0?PI/2:-PI/2,art:'sitz'});if(zuf(n+s+e)<.7){b.b([x+s*.2,yy,z+.78],[x+s*.2,yy,z+.795],.115,'#f3f1ea',14);b.b([x+s*.2,yy,z+.795],[x+s*.2,yy,z+.83],.08,['#c98a3a','#a8481f','#e8d4a0','#7c2409'][Math.abs(n*5+e*9|0)%4],10,.05)}}};
 for(const x of NISCHE){nische(x,5.55);if(x>-6)lampe(x,5.5,1.95,dach(5.5)+.1);else lampe(x,5.5,1.85,GAL.z-.2,.17)}
 for(const x of[7.4,10.9]){nische(x,-5.0,FB,false,2.1);lampe(x,-5,2,dach(5)+.1)}nische(-12.3,-5.45,FB,true,1.9);nische(-8.6,-5.5,FB,false,1.8);lampe(-12.3,-5.4,1.85,GAL.z-.2,.17);lampe(-8.6,-5.4,1.85,GAL.z-.2,.17);
 /* Stehtische aus Faessern */for(const[x,y,q]of[[-9.6,1,1],[-3.2,2.2,1],[.6,2.2,1],[11.6,1.9,0]]){b.b([x,y,FB],[x,y,.55],.24,'#8a5a30',14,.31).b([x,y,.55],[x,y,1.0],.31,'#8a5a30',14,.24);for(const h of[.25,.8])b.b([x,y,h],[x,y,h+.05],.31,MET,14);b.b([x,y,1.0],[x,y,1.06],.42,'#d9b680',18);b.b([x+.1,y,1.06],[x+.1,y,1.16],.04,'#f1efe9',8);if(q)for(const w of[.4,2.6])GA.push({x:x+Math.sin(w)*.75,y:y+Math.cos(w)*.75,z:0,w:PI-w,art:'steh'})}
 /* ---- Bar: Theke ums Eck, Marmorwand dahinter, Bord mit Glaesern darueber ---- */
 const th=(x,y,w,t)=>{k(x,y,FB,w,t,1.0,'#b98048');k(x,y,1.08,w+.14,t+.16,.07,'#dfbd88')};th(-.5,-1.2,9,.62);th(3.7,-2.9,.62,2.8);k(-4.75,-2.9,FB,.5,2.8,1.05,'#b98048');for(let i=0;i<44;i++)k(-4.9+i*.205,-.875,FB,.19,.03,.99,farbe('#bd8449').multiplyScalar(ro(i,.8,.35)));for(let i=0;i<16;i++)k(4.03,-4.15+i*.205,FB,.03,.19,.99,farbe('#bd8449').multiplyScalar(ro(i+50,.8,.35)));
 b.b([-4.9,-.66,.28],[4.15,-.66,.28],.022,'#b9bec2',8).b([4.2,-.7,.28],[4.2,-4.2,.28],.022,'#b9bec2',8);L.push([new THREE.BoxGeometry(8.8,.02,.03),'#ffb44e',[-.5,-.86,1.05]]);
 k(-.3,-4.42,0,9.4,.26,5.35,MA);{/* Adern im Marmor */let r=3;const z=()=>zuf(r+=1.7);for(let i=0;i<38;i++){let x=-4.8+z()*9,h=.9+z()*4,w=z()*6;for(let j=0;j<5;j++){const x2=cl(x+Math.cos(w)*.42,-4.95,4.35),h2=cl(h+Math.sin(w)*.34,1.1,5.3);b.b([x,-4.285,h],[x2,-4.285,h2],.008+.012*z(),['#a9a6a6','#c0a894','#8f9098'][i%3],3);x=x2;h=h2;w+=(z()-.5)*1.5}}}
 k(-.4,-3.98,FB,8.6,.56,.86,'#2a2c2f');k(-.4,-3.98,.94,8.7,.6,.05,'#8d9499');/* Kaffeemaschine */k(1.6,-3.95,.99,.95,.5,.5,'#b9bec2').k(1.6,-3.72,1.28,.9,.14,.16,'#8d9499').k(1.6,-3.95,1.49,.9,.45,.04,'#4a4f54');for(let i=0;i<10;i++)b.b([1.2+(i%5)*.2,-4.05+(i>4?.18:0),1.53],[1.2+(i%5)*.2,-4.05+(i>4?.18:0),1.6],.04,'#f3f1ea',8,.05);
 k(-1.9,-4.15,1.75,4.6,.24,.04,'#a9743f').k(-1.9,-4.15,2.25,4.6,.24,.04,'#a9743f');for(const h of[1.0,1.79,2.29])for(let i=0;i<20;i++){const x=-4.05+i*.225,f=['#2f5a3c','#7a4d2c','#c9b46a','#8f1f22','#dfe5e2','#23262b','#3d6b8a'][(i*5+h*31|0)%7];b.b([x,-4.15,h],[x,-4.15,h+.21],.036,f,7).b([x,-4.15,h+.21],[x,-4.15,h+.31],.014,f,5)}
 /* Bildschirm */k(3.05,-4.26,2.0,1.5,.07,.88,'#101214');L.push([new THREE.BoxGeometry(1.42,.02,.8),'#6fa3d8',[3.05,-4.215,2.44]],[new THREE.BoxGeometry(1.42,.022,.32),'#e6eef6',[3.05,-4.213,2.2]]);
 /* Glaeserbord */k(-.5,-1.35,2.28,8.6,.62,.06,'#b98048');k(-.5,-1.35,2.62,8.6,.62,.04,'#b98048');for(let i=0;i<5;i++)for(const y of[-1.6,-1.1])b.b([-4.5+i*2,y,2.28],[-4.5+i*2,y,dach(1.3)+.1],.014,'#17191c',5);for(let i=0;i<34;i++)for(const y of[-1.5,-1.22])b.b([-4.6+i*.245,y,2.34],[-4.6+i*.245,y,2.47],.032,'#dfe7ea',6,.042);L.push([new THREE.BoxGeometry(8.4,.03,.02),'#ffb44e',[-.5,-1.35,2.27]]);LA.push([-3,-1.6,2],[1.5,-1.6,2]);
 /* Zapfsaeule, Glaeser und Karten auf der Theke */b.b([-1.4,-1.2,1.15],[-1.4,-1.2,1.55],.05,'#c3c9ce',10).b([-1.7,-1.2,1.55],[-1.1,-1.2,1.55],.05,'#c3c9ce',10);for(let i=0;i<3;i++)b.b([-1.65+i*.25,-1.27,1.53],[-1.65+i*.25,-1.33,1.42],.015,'#8d9499',6).b([-1.65+i*.25,-1.2,1.58],[-1.65+i*.25,-1.2,1.72],.018,'#23262b',6);for(const x of[-4,-2.6,.4,2.3]){k(x,-1.15,1.15,.02,.14,.2,'#23262b');b.b([x+.2,-1.1,1.15],[x+.2,-1.1,1.25],.045,'#f1efe9',8)}
 /* Hocker: runder Sitz, schwarzes Rohr, Fussring */const hocker=(x,y,w,g)=>{b.b([x,y,.76],[x,y,.82],.19,'#d9b680',16);b.b([x,y,FB],[x,y,.76],.035,'#17191c',8).b([x,y,FB],[x,y,.1],.2,'#17191c',14);b.ring(x,y,.36,.17,.014,'#17191c',12);if(g)GA.push({x,y,z:.33,w,art:'sitz'})};for(let i=0;i<10;i++)hocker(-4.6+i*.88,-.42,PI,[1,2,4,5,8].includes(i));for(let i=0;i<3;i++)hocker(4.5,-1.7-i*.9,PI/2,i==1);
 GA.push({x:-2.4,y:-2.5,z:0,w:0,art:'steh',bar:1},{x:2.5,y:-2.7,z:0,w:.5,art:'steh',bar:1});
 /* ---- Kueche hinter der Marmorwand: nur die Tuer ---- */for(const x of[-5,4.4])b.p([[-6.7,FB],[-4.4,FB],[-4.4,dach(4.4)+.05],[-6.7,dach(6.7)+.05]],x-.06,x+.06,HI2);k(4.48,-5.5,FB,.05,.95,2.05,'#8a5c34').k(4.52,-5.15,1.05,.05,.04,.16,'#c3c9ce');k(-.3,-5.6,3.6,9.4,2.3,.08,HI2);
 /* ---- Galerie ---- */
 const gz=GAL.z,plat=(x0,x1,y0,y1)=>{k((x0+x1)/2,(y0+y1)/2,gz-.2,x1-x0,y1-y0,.2,'#b98048')},yG=6.35;plat(-xi,TREP.b,-yG,yG);plat(TREP.b,GAL.x,TREP.y+TREP.w/2,yG);plat(TREP.b,GAL.x,-yG,TREP.y-TREP.w/2);for(let i=0;i<4;i++)k(-13+i*2.05,1.7,gz-.42,.18,9,.22,'#9c6a38');k(GAL.x,.0,gz-.45,.24,2*yi,.45,'#a9743f');
 for(const y of[-4.35,-2.0,4.15]){k(GAL.x,y,FB,.22,.22,gz-.5,'#9c6a38');k(GAL.x,y,gz,.18,.18,dach(y)-gz+.1,'#9c6a38')}
 const gelaender=(p,q)=>{const x=p[0]==q[0];for(const h of[.12,.34,.56,.78])k((p[0]+q[0])/2,(p[1]+q[1])/2,gz+h,x?.03:Math.abs(p[0]-q[0]),x?Math.abs(p[1]-q[1]):.03,.13,'#c08a50');k((p[0]+q[0])/2,(p[1]+q[1])/2,gz+.98,x?.1:Math.abs(p[0]-q[0]),x?Math.abs(p[1]-q[1]):.1,.06,'#d9b680');const l=Math.hypot(p[0]-q[0],p[1]-q[1]),n=Math.max(1,Math.round(l/1.5));for(let i=0;i<=n;i++)k(mix(p[0],q[0],i/n),mix(p[1],q[1],i/n),gz,.07,.07,1,'#9c6a38')};
 gelaender([GAL.x,-yG],[GAL.x,yG]);const ty=[TREP.y-TREP.w/2-.05,TREP.y+TREP.w/2+.05];for(const y of ty)gelaender([TREP.b,y],[GAL.x,y]);
 /* Stiege */const ns=17;for(let i=0;i<ns;i++){const x=mix(TREP.a,TREP.b,(i+.5)/ns),z=FB+(gz-FB)*(i+1)/ns;k(x,TREP.y,z-.05,.31,TREP.w,.05,'#d2a468')}for(const y of ty){const A=[TREP.a+.1,y,FB+.02],E=[TREP.b,y,gz];b.v([A[0],y-.03,A[2]],[E[0],y-.03,E[2]],[E[0],y-.03,E[2]-.36],[A[0]-.5,y-.03,A[2]],'#a9743f').v([A[0],y+.03,A[2]],[E[0],y+.03,E[2]],[E[0],y+.03,E[2]-.36],[A[0]-.5,y+.03,A[2]],'#a9743f').v([A[0],y-.03,A[2]],[A[0],y+.03,A[2]],[E[0],y+.03,E[2]],[E[0],y-.03,E[2]],'#c08a50');b.b([A[0],y,FB+.95],[E[0],y,gz+.95],.03,'#d9b680',8);for(let i=0;i<8;i++){const t=(i+.5)/8,x=mix(A[0],E[0],t),z=mix(FB,gz,t);b.b([x,y,z],[x,y,z+.95],.014,'#17191c',5)}}
 for(const[x,y]of[[-12.2,3.1],[-9.4,3.1]])nische(x,y,gz,false,1.7,.45),lampe(x,y,gz+1.6,dach(y)+.1,.15);k(-10.1,4.95,gz,6.8,.3,1,'#b98048').k(-12.4,-4.95,gz,2.2,.3,1,'#b98048').k(-8.9,-4.95,gz,4.6,.3,1,'#b98048');
 /* ---- Kerzenleuchter ueber dem Eingang ---- */{const x=7.3,y=.4,z=3.75;b.ring(x,y,z,1.05,.05,'#3d2d22',30);b.ring(x,y,z+.07,1.05,.05,'#3d2d22',30);for(const w of[0,2.1,4.2])b.b([x+Math.cos(w)*1.05,y+Math.sin(w)*1.05,z],[x,y,z+1.9],.012,'#17191c',4);b.b([x,y,z+1.9],[x,y,RH-.3],.02,'#17191c',5);for(let i=0;i<14;i++){const w=i/14*2*PI,X=x+Math.cos(w)*1.05,Y=y+Math.sin(w)*1.05;b.b([X,Y,z+.1],[X,Y,z+.3],.035,'#f4ecd6',8);L.push([new THREE.SphereGeometry(.035,8,6),'#ffd684',[X,Y,z+.35]])}LA.push([x,y,z-.2])}
 /* Kleinigkeiten: Notausgang, Garderobe, WC-Tuer, Lautsprecher */
 L.push([new THREE.BoxGeometry(.04,.36,.15),'#3fd07a',[xi-.05,SEIT.y,2.62]]);k(-xi+.04,-1.3,FB,.05,.95,2.05,'#8a5c34').k(-xi+.08,-.95,1.05,.04,.04,.16,'#c3c9ce');for(const[x,y]of[[-6.35,4],[xi-.2,5.6]])k(x,y,2.35,.24,.24,.38,'#17191c');
 k(xi-.1,-3.4,1.65,.06,1.9,.12,'#8a5c34');['#c8202b','#2f6fb0','#e0a030','#23262b','#33a06a'].forEach((f,i)=>{const y=-4.15+i*.38;b.k(xi-.19,y,.88,.16,.3,.78,f).b([xi-.12,y,1.7],[xi-.24,y,1.74],.015,'#17191c',5)});
 });return{b,L,LA,GA}};

/* ---------- Boeden und Waende fuer die Fuesse. Rechtecke [x0,x1,y0,y1], Hoehe ueber dem Hausboden ---------- */
const BODEN=[[-14,14,-7,7.2],[-15.5,22.5,7.2,15.4],[14,22.6,-6.3,7.2],[14.2,24.4,-8.6,-6.3],[22.6,32.5,-7.5,1.5]];
/* z: von wo bis wo die Fuesse sein muessen, damit es im Weg steht; kam: haelt auch die Kamera auf */
const S=[],s=(a,b,c,d,z0=-.9,z1=2.2,kam=0)=>S.push({a,b,c,d,z0,z1,kam});
{const o=9;s(-14,TOR.x-TOR.w/2,6.65,7.05,-16,o,1);s(TOR.x+TOR.w/2,14,6.65,7.05,-16,o,1);s(-14,14,-7.05,-6.65,-16,o,1);s(-14.05,-13.65,-7,7,-16,o,1);s(13.65,14.05,-7,SEIT.y-SEIT.w/2,-16,o,1);s(13.65,14.05,SEIT.y+SEIT.w/2,7,-16,o,1);
 s(-14.5,21.5,-7,12.5,-16,-.9);s(24.5,32.5,-7.5,1.5,-16,-.9);
 /* Lounge */s(14,19.55,-6.3,-6,-.9,4,1);s(15.65,22.15,4.45,5.35);s(14.4,19.95,2,2.6,-.9,2.2,1);s(14,19.4,-6.1,-5.4);for(const x of[15.5,17.9])s(x-.85,x+.85,-5.15,-3.78);for(const[x,y]of[[22.85,1.2],[22.85,-6],[14.5,7.75],[22.85,7.75]])s(x-.13,x+.13,y-.13,y+.13);
 /* Bruestungen */s(-15.7,22.7,15.3,15.7,-.9,1.5);s(-15.8,-15.4,7.1,15.5,-.9,1.5);s(22.4,22.75,7.2,15.5,-.9,1.5);s(-15.6,-14,7.05,7.35,-.9,1.5);s(22.5,22.75,1.4,7.4,-.9,1.5);s(22.6,32.6,1.3,1.6,-.9,1.5);s(32.3,32.6,-7.5,1.5,-.9,1.5);s(24.5,32.6,-7.6,-7.3,-.9,1.5);
 for(const x of[-9.5,-2.3,4.9])s(x-2,x+2,-9.7,-8.9,-1.5,1.5);s(12.4,13.4,-8.9,-7.4,-1.5,1.5);for(const[x,y]of[[26,-1],[27.4,-.7],[29.6,-.8],[31,-1.2],[26.4,-4.6],[28.4,-4.8],[30.4,-4.5]])s(x-.36,x+.36,y-.55,y+.55);
 /* Tische auf der Terrasse */const nx=10,ny=2;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)s(3.5+(i-4.5)*3.4-1.02,3.5+(i-4.5)*3.4+1.02,11.3+(j-.5)*3-.95,11.3+(j-.5)*3+.95);for(const x of[-6.5,1.5,12.5])s(x-.18,x+.18,7.87,8.23);
 /* Raum */const n=(x,y,t,z0=-.9,z1=2)=>s(x-1.1,x+1.1,y-t/2,y+t/2,z0,z1);for(const x of NISCHE)n(x,5.66,2.1);for(const x of[7.4,10.9])n(x,-5,2.1);n(-12.3,-5.45,1.95);n(-8.6,-5.5,1.8);for(const[x,y]of[[-9.6,1],[-3.2,2.2],[.6,2.2],[11.6,1.9]])s(x-.33,x+.33,y-.33,y+.33,-.9,2);
 s(-5.05,4.45,-6.7,-4.25,-.9,3.6,1);s(-5.05,4.1,-1.55,-.6,-.9,2);s(3.35,4.7,-4.3,-1,-.9,2);s(-5.05,-4.45,-4.3,-1.2,-.9,2);
 for(const y of[-4.35,-2.0,4.15])s(GAL.x-.12,GAL.x+.12,y-.12,y+.12,-.9,9);
 /* Stiege: Wangen, Rueckseite, Gelaender oben */for(const e of[-1,1]){const y=TREP.y+e*(TREP.w/2+.05);s(TREP.b,TREP.a+.1,y-.05,y+.05,-.9,9)}s(TREP.b-.05,TREP.b+.05,TREP.y-.6,TREP.y+.6,-.9,1.5);
 s(GAL.x-.06,GAL.x+.06,-7,7,1.9,9);s(-14,GAL.x,4.75,7,1.9,9);s(-14,GAL.x,-7,-4.75,1.9,9);for(const[x,y]of[[-12.2,3.1],[-9.4,3.1]])n(x,y,1.7,1.9,9)}
const inR=(r,x,y)=>x>=r[0]&&x<=r[1]&&y>=r[2]&&y<=r[3],stiege=(x,y)=>x<=TREP.a&&x>=TREP.b&&Math.abs(y-TREP.y)<=TREP.w/2+.05,rampe=x=>FB+(GAL.z-FB)*cl((TREP.a-x)/(TREP.a-TREP.b),0,1);
/* ---- Hang davor, nach Fotos: Lawinenverbauung und aperes Gras unter der Mauer. H gibt die Hoehe ueber dem Hausboden ---- */
const REIHEN=[[8,-24,47],[33,11,62]],/* von u bis u bei v */FELD=4.0;
const verbau=()=>REIHEN.flatMap(([a,b,v])=>{const o=[];for(let u=Math.min(a,b);u<=Math.max(a,b)+.01;u+=1.3)o.push([u,v+.9]);return o});
const hang=H=>{const b=new STATION.Bau(),ZS=['#6f6a63','#7c766d','#625d57'],
  stab=(q,A,B,r,f)=>{const d=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],l=Math.hypot(...d),n=d.map(x=>x/l),h=Math.abs(n[0])>.8?[0,1,0]:[1,0,0],kr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],e=kr(n,h),el=Math.hypot(...e),p=e.map(x=>x/el*r),s=kr(n,p),E=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>[0,1,2].map(k=>p[k]*i+s[k]*j)),P=(C,i)=>C.map((x,k)=>x+E[i][k]);for(let i=0;i<4;i++){const j=(i+1)%4;q.v(P(A,i),P(A,j),P(B,j),P(B,i),f)}q.v(P(B,0),P(B,1),P(B,2),P(B,3),f).v(P(A,3),P(A,2),P(A,1),P(A,0),f)};
 for(const[a,e,v]of REIHEN){const m=Math.min(a,e),n=Math.round(Math.abs(a-e)/FELD),oben=t=>[v+t*2.15,t*2.75];/* der Rost lehnt sich talwaerts, Stuetzen dahinter */
  for(let i=0;i<n;i++){const u0=m+i*FELD+.12,u1=u0+FELD-.24,z0=H(u0,v),z1=H(u1,v);
   for(const t of[.22,.78]){const u=u0+(u1-u0)*t,z=z0+(z1-z0)*t,[y,h]=oben(1.02),[ys,hs]=oben(.72);stab(b,[u,v-.05,z-.4],[u,y,z+h],.075,'#4d4a46');stab(b,[u,ys,z+hs],[u,v+4.5,H(u,v+4.5)-.3],.06,'#4d4a46')}
   for(let k=0;k<8;k++){const t=.09+k*.128,[y,h]=oben(t),f=ZS[(i*3+k*5)%3];stab(b,[u0,y-.12,z0+h+.06],[u1,y-.12,z1+h+.06],.085,f);if(k==7)b.k((u0+u1)/2,y-.1,Math.min(z0,z1)+h+.16+Math.abs(z0-z1)/2,FELD-.5,.2,.07,'#f1f5f9')}}}
 /* aperes Gras: flache Polster, oben am Sockel dicht, weiter unten einzeln */
 const G_=['#8b7a4a','#a08c5a','#77693f','#b09c6c','#6c6538'],T=[];for(let i=0;i<40;i++)T.push([-17+i*1.02+.6*zuf(i*3.1),17.1+2.6*zuf(i*7.7)+(i%3==0?1.6:0),1+1.3*zuf(i*1.9),.5+.6*zuf(i*4.3)]);for(let i=0;i<34;i++){const u=-30+62*zuf(i*5.9+3),v=22+40*Math.pow(zuf(i*2.7+8),1.4);if(Math.abs(u-41.8)<6||REIHEN.some(([a,e,w])=>Math.abs(v-w-2)<4.5&&u>Math.min(a,e)-2&&u<Math.max(a,e)+2))continue;T.push([u,v,.5+1.2*zuf(i*8.3),.35+.6*zuf(i*6.1)])}
 /* eigenes Netz ohne Holzmaserung: duenne Grasnarbe, dicht mit talwaerts liegenden Halmen besetzt */const V=[],C=[],NO=[],c=new THREE.Color(),tri=(p,q,r,f,h)=>{for(const[a,k]of[[p,h],[q,h],[r,1.25]]){V.push(...a);c.set(f);C.push(c.r*k,c.g*k,c.b*k);NO.push(0,.5,.87)}};
 T.forEach(([u,v,ru,rv],i)=>{const N=12,R=[0,.4,.68],rand=w=>1+.34*Math.sin(w*2+i)+.24*Math.sin(w*5+i*2.3),P=(k,j)=>{const w=j/N*6.283,q=R[k]*rand(w),x=u+Math.cos(w)*ru*q,y=v+Math.sin(w)*rv*q;return[x,y,H(x,y)+[.1,.07,-.12][k]]};
  for(let k=0;k<2;k++)for(let j=0;j<N;j++){const f=G_[i%5];tri(P(k,j),P(k+1,j),P(k+1,j+1),f,.8);if(k)tri(P(k,j),P(k+1,j+1),P(k,j+1),f,.8)}
  for(let j=0,n=Math.round(150*ru*rv+45);j<n;j++){const w=zuf(i*17+j*3.3)*6.283,q=Math.sqrt(zuf(i*13+j*5.1))*rand(w)*1.02,x=u+Math.cos(w)*ru*q,y=v+Math.sin(w)*rv*q,z=H(x,y)-.02,l=.28+.34*zuf(j*2.1+i),b_=.035+.045*zuf(j*1.3),dx=(zuf(j*4.7+i)-.5)*.35;const A=[x-b_,y,z],B=[x+b_,y,z],S=[x+dx,y+l,H(x+dx,y+l)+.05+.22*zuf(j*6.1)],f=G_[(j*7+i)%5];tri(A,B,S,f,.68);tri(B,A,S,f,.68)}});
 {const g=new THREE.BufferGeometry();for(const[n,a]of[['position',V],['normal',NO],['color',C]])g.setAttribute(n,new THREE.Float32BufferAttribute(a,3));b.gras=g}
 return b};
return{plan,hang,verbau,raum,S,FB,GAL,
 /* Boden an der Stelle x, y fuer jemanden, der bei e=[x,y,z] steht. null: dort ist keiner */
 boden(x,y,e){if(e[2]<-.9)return null;if(stiege(e[0],e[1]))return rampe(x);if(!BODEN.some(r=>inR(r,x,y)))return null;if(x<GAL.x&&Math.abs(y)<7&&x>-14&&e[2]>1.7)return GAL.z;return FB},
 /* aus der Wand schieben; r Halbmesser */
 raus(x,y,z,r){let d=false;for(let n=0;n<4;n++){let b=null,m=1e9;for(const q of S){if(z<q.z0||z>q.z1)continue;const nx=cl(x,q.a,q.b),ny=cl(y,q.c,q.d),dx=x-nx,dy=y-ny,l=Math.hypot(dx,dy);if(l>=r-1e-6)continue;let X,Y,t;if(l>1e-6){X=nx+dx/l*r;Y=ny+dy/l*r;t=r-l}else{const w=[x-q.a,q.b-x,y-q.c,q.d-y],i=w.indexOf(Math.min(...w));X=x;Y=y;if(i==0)X=q.a-r;if(i==1)X=q.b+r;if(i==2)Y=q.c-r;if(i==3)Y=q.d+r;t=w[i]+r}if(t<m){m=t;b=[X,Y]}}if(!b)break;[x,y]=b;d=true}return d?[x,y]:null},
 /* steht dort etwas Undurchsichtiges? fuer die Kamera */
 dicht(x,y,z){const p=.16;for(const q of S)if(q.kam&&z<q.z1+p&&z>q.z0-p&&x>q.a-p&&x<q.b+p&&y>q.c-p&&y<q.d+p)return true;if(Math.abs(x)<15.7&&Math.abs(y)<8.8){const r=RH-NE*Math.abs(y);if(z>r-.3&&z<r+.7)return true}
  if(x>-14&&x<GAL.x+.1&&Math.abs(y)<7&&z>GAL.z-.5&&z<GAL.z+.14&&!stiege(x,y))return true;return x>14&&x<23.3&&y>-6.5&&y<8.2&&z>2.95&&z<4.2}}})();
