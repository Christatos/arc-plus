/* ---------- Kopf: Form, Haut und Augen ----------
   Alle Koepfe teilen ein Netz nach Googles freiem Kopfmodell GNM Head (Apache 2.0, siehe LIZENZEN.txt). Gespeichert ist nur die rechte Haelfte, die linke ist gespiegelt.
   p0 ist die Lage am Durchschnittskopf: daran haengen Brauen, Haaransatz und Bart, darum wandern sie mit jeder Form mit.
   Die ersten K.m Punkte bilden das grobe Netz fuer die Fahrt unter dem Helm, alle zusammen das feine fuer Editor und Huette */
const KOPFBAU=(()=>{
const K=KOEPFE.neu,S=K.s,by=s=>auspack(s,Uint8Array);
/* gespeichert sind Unterschiede von Punkt zu Punkt, je Spalte; bei 16 Bit untere und obere Bytes getrennt */
const e16=(s,k,vz=1)=>{const b=by(s),n=b.length/2,z=n/k,o=new Int32Array(n);for(let c=0;c<k;c++){let v=0;for(let i=0;i<z;i++){const q=c*z+i;v=v+(b[q]|b[n+q]<<8)&65535;o[i*k+c]=vz?v<<16>>16:v}}return o},
 e8=(s,k,vz=1)=>{const b=by(s),z=b.length/k,o=new Int32Array(b.length);for(let c=0;c<k;c++){let v=0;for(let i=0;i<z;i++){v=v+b[c*z+i]&255;o[i*k+c]=vz?v<<24>>24:v}}return o},
 r8=(s,k)=>{const b=by(s),z=b.length/k,o=new Uint8Array(b.length);for(let c=0;c<k;c++)for(let i=0;i<z;i++)o[i*k+c]=b[c*z+i];return o};
const dek={},hol=(k,f)=>dek[k]||=f();
const B=()=>hol('B',()=>{const q=e16(K.p,3),H=new Float32Array(K.n*3);for(let i=0;i<H.length;i++)H[i]=q[i]*S*2;const mb=by(K.mi),mitte=new Uint8Array(K.n);for(let i=0;i<K.n;i++)mitte[i]=mb[i>>3]>>(7-(i&7))&1;
 return{H,mitte,T:e16(K.t,3,0),TG:e16(K.tg,3,0),U:e16(K.u,2),bi:e16(K.bi,1,0),bw:r8(K.bw,2),ma:e8(K.ma,4,0),mb:e8(K.mb,4,0)}});
/* Nachbarn im feinen Netz, zum Glaetten */
const nachbarn=()=>hol('N',()=>{const N=Array.from({length:K.n},()=>new Set()),T=B().T;for(let i=0;i<T.length;i+=3)for(let j=0;j<3;j++){N[T[i+j]].add(T[i+(j+1)%3]);N[T[i+(j+1)%3]].add(T[i+j])}const st=new Int32Array(K.n+1),ix=[];N.forEach((s,i)=>{ix.push(...s);st[i+1]=ix.length});return{st,ix:Int32Array.from(ix)}});
/* Werte vom groben auf das feine Netz: Lage im Dreieck, dann sechsmal geglaettet. frei: danach auch die groben Punkte mitglaetten */
function fuell(C,frei=0){const{TG,bi,bw,mitte}=B(),{st,ix}=nachbarn(),n=K.n,m=K.m;let X=new Float32Array(n*3),Y=new Float32Array(n*3);X.set(C.subarray(0,m*3));
 for(let i=m;i<n;i++){const t=bi[i-m]*3,a=TG[t]*3,b=TG[t+1]*3,c=TG[t+2]*3,u=bw[(i-m)*2]/255,v=bw[(i-m)*2+1]/255,w=1-u-v;for(let j=0;j<3;j++)X[i*3+j]=C[a+j]*u+C[b+j]*v+C[c+j]*w}
 for(let q=0;q<6+frei;q++){const i0=q<6?m:0;if(i0)Y.set(X.subarray(0,m*3));for(let i=i0;i<n;i++){let x=0,y=0,z=0;const a=st[i],b=st[i+1],f=.5/(b-a);for(let k=a;k<b;k++){const o=ix[k]*3;x+=X[o];y+=X[o+1];z+=X[o+2]}Y[i*3]=mitte[i]?0:X[i*3]*.5+x*f;Y[i*3+1]=X[i*3+1]*.5+y*f;Y[i*3+2]=X[i*3+2]*.5+z*f}[X,Y]=[Y,X]}return X}
/* beide Haelften: ref nennt zu jedem Punkt den der rechten Haelfte, sp zu jedem der rechten den gespiegelten */
const ganz=fein=>hol('G'+fein,()=>{const b=B(),n=fein?K.n:K.m,T=fein?b.T:b.TG,sp=new Int32Array(n),ref=[];let N=n;for(let i=0;i<n;i++){ref.push(i);sp[i]=b.mitte[i]?i:-1}for(let i=0;i<n;i++)if(sp[i]<0){sp[i]=N++;ref.push(i)}
 const I=new Uint16Array(T.length*2);I.set(T);for(let i=0;i<T.length;i+=3){I[T.length+i]=sp[T[i+1]];I[T.length+i+1]=sp[T[i]];I[T.length+i+2]=sp[T[i+2]]}
 const P=new Float32Array(N*3),U=new Float32Array(N*2),A=new Uint8Array(N*4),M=new Uint8Array(N*4);for(let i=0;i<N;i++){const r=ref[i],s=i<n?1:-1;P[i*3]=b.H[r*3]*s;P[i*3+1]=b.H[r*3+1];P[i*3+2]=b.H[r*3+2];U[i*2]=b.U[r*2]/30000*s;U[i*2+1]=b.U[r*2+1]/30000;for(let j=0;j<4;j++){A[i*4+j]=b.ma[r*4+j];M[i*4+j]=b.mb[r*4+j]}}return{n,N,I,ref,sp,P,U,A,M}});
const spiegel=(Q,G)=>{const P=new Float32Array(G.N*3);for(let i=0;i<G.N;i++){const r=G.ref[i]*3;P[i*3]=i<G.n?Q[r]:-Q[r];P[i*3+1]=Q[r+1];P[i*3+2]=Q[r+2]}return P};
/* ---- Form: Kopf g und Regler r (0 bis 100, 50 ist unveraendert; Alter beginnt bei 0) ---- */
const REGLER=K.r.map(r=>({k:r.k,n:r.n,alt:!r.m}));
/* Grundausdruck: Mundwinkel und Wangen eine Spur gehoben, damit die Ruhe freundlich wirkt. Frauen: Augen etwas groesser, Kiefer, Nase und Mund schmaler */
const nett=(Q,H,n,a,mann)=>{if(!mann){const r=a[3];a[3]=r*1.07;a[1]-=r*.07}for(let i=0;i<n;i++){const k=i*3,x=H[k],y=H[k+1],z=H[k+2];if(y<-.01||z>.05||z<-.105)continue;const v=sm(.045,.065,y),m=v*Math.exp(-(((x-.0255)/.0085)**2)-(((z+.0500)/.0080)**2)),w=v*Math.exp(-(((x-.036)/.013)**2)-(((z+.030)/.013)**2));Q[k]+=.0005*m;Q[k+1]+=.0007*w-.0002*m;Q[k+2]+=.0017*m+.0009*w;
 if(!mann){const d=Math.hypot(x-.0277,z-.01245),e=.075*sm(.026,.013,d)*sm(.045,.055,y);Q[k]+=(Q[k]-a[0])*e;Q[k+2]+=(Q[k+2]-a[2])*e;const l=v*sm(.031,.022,x)*sm(-.066,-.058,z)*sm(-.036,-.043,z),na=sm(.024,.016,x)*sm(-.038,-.030,z)*sm(.004,-.008,z)*v;Q[k]*=1-.05*l-.06*na-.055*sm(-.036,-.074,z)*sm(-.01,.03,y)*(1-l)}}};
function form(g,r,fein=true,mann=1){const q=K.k[g],n=fein?K.n:K.m,b=B(),Q=b.H.slice(0,n*3),a=q.a.slice(),c=hol('c'+g,()=>{const d=e16(q.c,3),f=new Float32Array(d.length);for(let i=0;i<f.length;i++)f[i]=d[i]*S;return f});
 const V=fein?hol('v'+g,()=>{const X=fuell(c),R=e8(q.r,3);for(let i=0;i<R.length;i++)X[K.m*3+i]+=R[i]*2e-5;return X}):c;for(let i=0;i<n*3;i++)Q[i]+=V[i];
 let M=null;for(const R of K.r){const v=r?.[R.k]??(R.m?50:0),f=R.m?(v-50)/50:v/100;if(Math.abs(f)<.01)continue;const z=f>0?R.p:R.m,h=Math.abs(f),D=hol(R.k+(f>0),()=>e8(z.d,3));M||=new Float32Array(K.m*3);for(let i=0;i<M.length;i++)M[i]+=D[i]*z.s*h;for(let j=0;j<3;j++)a[j]+=z.a[j]*h}
 if(M){const X=fein?fuell(M,2):M;for(let i=0;i<n*3;i++)Q[i]+=X[i]}nett(Q,b.H,n,a,mann);for(let i=0;i<n;i++)if(b.mitte[i])Q[i*3]=0;
 /* die Lider liegen auf dem Augapfel, auch wenn ein Regler sie verschiebt. Vorne steht die Hornhaut etwas vor */if(fein)for(const i of lidnah()){const x=Q[i*3]-a[0],y=Q[i*3+1]-a[1],z=Q[i*3+2]-a[2],d=Math.hypot(x,y,z),w=apfel(a[3],y/d)+.00028;if(d<w){const f=w/d;Q[i*3]=a[0]+x*f;Q[i*3+1]=a[1]+y*f;Q[i*3+2]=a[2]+z*f}}
 return{Q,a}}
/* Punkte der Lider aussen am Augapfel, ohne die Tasche dahinter */const lidnah=()=>hol('L',()=>{const H=B().H,a=K.k.reduce((s,k)=>s.map((v,j)=>v+k.a[j]/K.k.length),[0,0,0,0]),o=[];for(let i=0;i<K.n;i++){const x=H[i*3]-a[0],y=H[i*3+1]-a[1],z=H[i*3+2]-a[2],d=Math.hypot(x,y,z);if(d>a[3]*.997&&d<a[3]+.005&&y>.2*d)o.push(i)}return o});
/* Augapfel mit Hornhaut: Abstand von der Mitte je nach Winkel zur Blickrichtung (c Kosinus) */
const apfel=(r,c)=>r*(1+.112*sm(.885,.992,c)*(1-.25*sm(.97,1,c)));
/* ---- Wo Haare wachsen, am Durchschnittskopf: Abstand zum Haaransatz in Metern, innen positiv ----
   Der Ansatz ist ein Zug aus Punkten: Winkel um den Kopf (0 vorne, 180 hinten) und Hoehe. Stirn, Geheimratsecke, Schlaefe, Kotelette, um das Ohr herum, Nacken */
const ZUG={m:[[0,.0765],[14,.0775],[27,.0815],[37,.0785],[44,.068],[49,.052],[52,.036],[55,.020],[58.5,.004],[60,-.014],[61.5,-.0215],[70.5,-.0215],[72,-.010],[73,.008],[77,.0195],[90,.0245],[100,.0205],[107,.008],[111,-.012],[116,-.034],[126,-.055],[142,-.069],[180,-.075]],
 w:[[0,.0735],[14,.0735],[27,.0735],[37,.0675],[44,.057],[49,.044],[52,.030],[56,.016],[60,.004],[64,-.008],[68,-.0125],[71,-.009],[73,.006],[77,.0185],[90,.0235],[100,.0195],[107,.006],[111,-.012],[116,-.032],[126,-.050],[142,-.064],[180,-.070]]},RZ=.080;
const winkel=(x,y)=>Math.atan2(Math.abs(x),y+.005)*180/Math.PI;
const ansatz=(x,y,z,mann)=>{const L=ZUG[mann?'m':'w'],w=winkel(x,y),k=RZ*Math.PI/180*(z>.05?Math.max(.35,1-(z-.05)*11):1);let d=1,H=0;for(let i=1;i<L.length;i++){const[a,h]=L[i-1],[b,g]=L[i];if(w>=a&&w<=b)H=h+(g-h)*(w-a)/(b-a);const vx=(b-a)*k,vz=g-h,px=(w-a)*k,pz=z-h,t=cl((px*vx+pz*vz)/(vx*vx+vz*vz),0,1);d=Math.min(d,Math.hypot(px-vx*t,pz-vz*t))}return z>H?d:-d};
/* Bartzonen am Durchschnittskopf: Schnauzer, Kinn, Wangen. li: Lippe an dieser Stelle (0 bis 1) */
const zonen=(x,y,z,li=0)=>{const a=Math.abs(x);if(y<-.004||z>.006)return[0,0,0];const fr=1-sm(.25,.75,li),w=winkel(x,y);
 /* Unterkante der Nase und Falte zur Wange begrenzen den Schnauzer */const s=sm(-.0335,-.0370,z+.42*Math.max(0,a-.010))*sm(.0335,.0255,a)*sm(-.0585,-.052,z)*sm(.058,.070,y),
 k=sm(.0345,.026,a)*sm(-.0555,-.0605,z-.10*Math.max(0,a-.012))*sm(.012,.036,y),win=sm(.0235,.0262,a)*sm(.0365,.031,a)*sm(-.046,-.050,z)*sm(-.066,-.058,z)*sm(.05,.06,y),
 /* Wange: die Linie laeuft in einem Bogen von der Kotelette zum Mundwinkel */ob=mix(-.0055,-.0415,sm(62,17,w)**.8),b=sm(.0055,-.0035,z-ob)*sm(.020,.029,a)*sm(74,69,w),
 /* Hals: hoert ueber dem Kehlkopf weich auf */hu=sm(-.104,-.092,z+.10*sm(.055,.0,y)*0)*sm(78,64,w);return[s*fr,Math.max(k,win*.9)*fr*hu,b*fr*hu]};
/* ---- Netze ---- */
const LAGER=new Map(),merk=(k,f)=>{let g=LAGER.get(k);if(g){LAGER.delete(k);LAGER.set(k,g);return g}g=f();g.dispose=()=>{};LAGER.set(k,g);if(LAGER.size>26){const[a,b]=LAGER.entries().next().value;LAGER.delete(a);THREE.BufferGeometry.prototype.dispose.call(b)}return g};
const geoVon=(P,T)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(P.length/3>65535?Uint32Array.from(T):Uint16Array.from(T),1));g.computeVertexNormals();return g};
/* kein Gesicht ist gleich auf beiden Seiten: Nase, Mund, Brauen und Kiefer sitzen um Bruchteile eines Millimeters schief, jeder Kopf anders */
const schief=(P,Q,g)=>{const h=i=>{const x=Math.sin((g+1)*127.1+i*311.7)*43758.5453;return(x-Math.floor(x))*2-1},a=.0007*h(1),b=.0008*h(2),c=.0007*h(3),d=.0009*h(4),e=.0005*h(5);for(let i=0;i<P.length;i+=3){const x=Q[i],y=Q[i+1],z=Q[i+2];if(y<.01||z<-.10||z>.07)continue;const v=sm(.01,.06,y),t=x/.04;
 P[i]+=v*(a*Math.exp(-(x*x+(z+.022)**2)/.0003)+b*sm(-.045,-.08,z)+e*Math.exp(-(((z+.05)/.012)**2)));P[i+2]+=v*t*(c*Math.exp(-(((z-.026)/.009)**2)-(t*t)*.3)+d*.7*Math.exp(-(((z+.051)/.010)**2)-(t*t)))}};
/* Haut. fein: Editor und Huette, sonst das grobe Netz unter dem Helm */
function haut(g,r,helm,fein,mann){return merk(['h',g,JSON.stringify(r||0),helm,fein,mann].join(),()=>{const G=ganz(!!fein),F=form(g,r,!!fein,mann),P=spiegel(F.Q,G),Z=G.P;schief(P,Z,g);
 for(let i=0;i<P.length;i+=3){let x=P[i],y=P[i+1],z=P[i+2];
  /* Hals: laeuft schlank in den Kragen, die Schultern gehoeren zur Jacke */const h=sm(-.098,-.132,z);if(h>0){const cy=mix(-.006,-.030,sm(-.10,-.17,z)),d=Math.hypot(x,(y-cy)*1.02)||1e-4,R=Math.min(d,.0505+.002*Math.sin(3*Math.atan2(x,y))),f=mix(1,R/d,h);x*=f;y=cy+(y-cy)*f}
  if(helm){/* unter dem Helm sitzt bei allen derselbe Schaedel */const e=Math.max(sm(.022,.045,Z[i+2]),sm(.012,-.02,Z[i+1])*sm(-.07,-.045,Z[i+2]));x=mix(x,Z[i],e);y=mix(y,Z[i+1],e);z=mix(z,Z[i+2],e);
   const s=sm(-.07,-.03,z);x=mix(x,Math.sign(x)*Math.min(Math.abs(x),.070+.1*Math.max(0,Math.abs(x)-.070)),s);if(y<-.02)y=mix(y,y*.93,s);/* die Nase bleibt hinter der Brille */const ny=mix(.1215,.1035,sm(-.031,-.013,z));if(y>ny-.004&&z>-.04)y=ny-.004+.004*Math.tanh((y-ny+.004)/.012)}P[i]=x;P[i+1]=y;P[i+2]=z}
 const o=geoVon(P,G.I),N=G.N,hz=new Float32Array(N*4);for(let i=0;i<N;i++){const x=Z[i*3],y=Z[i*3+1],z=Z[i*3+2],b=zonen(x,y,z,G.A[i*4+2]/255);hz[i*4]=ansatz(x,y,z,mann);hz[i*4+1]=b[0];hz[i*4+2]=b[1];hz[i*4+3]=b[2]}
 o.setAttribute('p0',new THREE.BufferAttribute(Z,3));o.setAttribute('gu',new THREE.BufferAttribute(G.U,2));o.setAttribute('ma',new THREE.BufferAttribute(G.A,4,true));o.setAttribute('mb',new THREE.BufferAttribute(G.M,4,true));o.setAttribute('hz',new THREE.BufferAttribute(hz,4));
 if(fein){/* entspannter Blick: das Oberlid liegt ein Stueck ueber der Regenbogenhaut */const L=lidschluss(G,P,F.a),mi=K.lr.map(R=>R.reduce((s,i)=>Math.abs(P[i*3]-F.a[0])<Math.abs(P[s*3]-F.a[0])?i:s)),sp=P[mi[0]*3+2]-P[mi[1]*3+2],q=cl((sp-(mann?.0070:.0086))/sp,0,.20);for(let i=0;i<L.length;i++){P[i]+=L[i]*q;L[i]*=1-q}o.setAttribute('bl',new THREE.BufferAttribute(L,3));o.userData.lider=K.lr.map(L=>[1,-1].map(s=>L.map(i=>s>0?i:G.sp[i])))}o.userData.a=F.a;return o})}
/* Lidschluss: wie weit jeder Punkt beim Zwinkern wandert, so bemessen, dass sich Ober- und Unterlid bei diesem Gesicht gerade treffen */
function lidschluss(G,P,a){const L=K.li,ix=e16(L.i,1,0),D=e8(L.d,3),o=new Float32Array(G.N*3),[ob,un]=K.lr,m=q=>q.reduce((s,i)=>Math.abs(Math.abs(P[i*3])-a[0])<Math.abs(Math.abs(P[s*3])-a[0])?i:s),A=m(ob),U=m(un),z=i=>{for(let k=0;k<ix.length;k++)if(ix[k]==i)return D[k*3+2]*L.s;return 0},f=cl((P[A*3+2]-P[U*3+2]-.0002)/Math.max(.001,z(U)-z(A)),.4,1.9);
 for(let k=0;k<ix.length;k++){const i=ix[k];for(const s of[1,-1]){const j=s>0?i:G.sp[i],q=[P[j*3]+D[k*3]*L.s*f*s,P[j*3+1]+D[k*3+1]*L.s*f,P[j*3+2]+D[k*3+2]*L.s*f],v=[q[0]-a[0]*s,q[1]-a[1],q[2]-a[2]],d=Math.hypot(...v),w=apfel(a[3],v[1]/d)+.0003;if(d<w&&v[1]>.2*d)for(let c=0;c<3;c++)q[c]=[a[0]*s,a[1],a[2]][c]+v[c]*w/d;for(let c=0;c<3;c++)o[j*3+c]=q[c]-P[j*3+c]}}return o}
/* ---- Bilder ---- H: Zufall aus der Stelle, unabhaengig von Math.random */
const H=(a,b,c=0)=>{const x=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return x-Math.floor(x)};
/* Haut aus der Naehe, nahtlos: R Poren und feine Linien als Hoehe, G Flecken, B Stoppeln als kurze Striche, A Aederchen */
let HT=null;const hautbild=()=>HT||=(()=>{const n=grob?256:512,D=new Uint8Array(n*n*4),f=n/256,h=new Float32Array(n*n).fill(.62),st=new Float32Array(n*n),W=(x)=>((x%n)+n)%n;
 const tupf=(A,x,y,r,s,d)=>{const q=Math.ceil(r*2);for(let j=-q;j<=q;j++)for(let i=-q;i<=q;i++){const e=(i*i+j*j*d)/(r*r);if(e<4){const k=W(Math.round(y)+j)*n+W(Math.round(x)+i);A[k]+=s*Math.exp(-e*1.6)}}};
 const g=34;for(let j=0;j<g;j++)for(let i=0;i<g;i++){const x=(i+.5+.85*(H(i,j,1)-.5))*n/g,y=(j+.5+.85*(H(i,j,2)-.5))*n/g,s=H(i,j,3);tupf(h,x,y,(1.0+.9*s)*f,-(.16+.30*s),.75);/* von Pore zu Pore laufen feine Linien */for(const[a,b]of[[1,0],[0,1],[1,1]]){if(H(i,j,5+a*2+b)<.35)continue;const X=(i+a+.5+.85*(H((i+a)%g,(j+b)%g,1)-.5))*n/g,Y=(j+b+.5+.85*(H((i+a)%g,(j+b)%g,2)-.5))*n/g,m=Math.ceil(9*f);for(let k=1;k<m;k++)tupf(h,x+(X-x)*k/m,y+(Y-y)*k/m,.75*f,-.035,1)}}
 /* Stoppeln wachsen nach unten, jede etwas anders */for(let k=0;k<620;k++){const x=H(k,1,9)*n,y=H(k,2,9)*n,w=(H(k,3,9)-.5)*1.3,l=(4+5*H(k,4,9))*f,s=.55+.45*H(k,5,9);for(let t=0;t<l;t+=.5)tupf(st,x+Math.sin(w)*t,y-Math.cos(w)*t,.62*f,s*.42*(1-.45*t/l),1)}
 const R=(x,y,p,s)=>{const a=x/n*p,b=y/n*p,i=Math.floor(a),j=Math.floor(b),u=a-i,v=b-j,U=u*u*(3-2*u),V=v*v*(3-2*v),z=(q,r)=>H((q+p)%p,(r+p)%p,s);return mix(mix(z(i,j),z(i+1,j),U),mix(z(i,j+1),z(i+1,j+1),U),V)};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=y*n+x,a=R(x,y,4,21)*.45+R(x,y,9,22)*.33+R(x,y,22,23)*.22,v=1-Math.abs(2*(R(x,y,5,31)*.6+R(x,y,12,32)*.4)-1);D[k*4]=255*cl(h[k]+.10*(R(x,y,64,24)-.5),0,1);D[k*4+1]=255*cl((a-.5)*1.7+.5,0,1);D[k*4+2]=255*cl(st[k],0,1);D[k*4+3]=255*sm(.86,.985,v)*R(x,y,7,33)}
 const t=new THREE.DataTexture(D,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;t.dispose=()=>{};return t})();
/* ---- Zeichnen ---- */
const F=x=>({value:new THREE.Color(x)});
/* Zwinkern und Blick: z ist 0 offen bis 1 zu, x und y sind kleine Drehungen des Auges. Die Uhr laeuft mit der Bildzeit, der Zufall kommt aus eigener Reihe */
const LEBT={value:new THREE.Vector3()};let lz=-1,naechst=1600,nr=0,blick=[0,0],bn=0;const lebe=()=>{const t=performance.now();if(t==lz)return;lz=t;nr=Math.floor(t/50);if(t>naechst+260){naechst=t+1800+4200*H(nr,1,77);if(H(nr,2,77)<.16)naechst=t+120}
 const d=t-naechst,z=d<0?0:d<75?sm(0,75,d):d<110?1:1-sm(110,260,d);if(t>bn){bn=t+700+2600*H(nr,3,77);blick=H(nr,4,77)<.45?[0,0]:[(H(nr,5,77)-.5)*.15,(H(nr,6,77)-.5)*.07]}const v=LEBT.value,f=.35;v.x+=(blick[0]-v.x)*f;v.y+=(blick[1]-v.y)*f;v.z=z};
/* Licht auf Haut: es dringt ein und tritt daneben wieder aus, rot am weitesten. Darum laeuft die Schattengrenze weich und warm aus, und duenne Stellen wie Ohren leuchten im Gegenlicht.
   Der Glanz hat zwei Anteile, einen breiten matten und einen schmalen vom Fett der Haut */
const HAUTLICHT=`
void RE_Direct_Haut(const in IncidentLight l,const in vec3 gp,const in vec3 gn,const in vec3 gv,const in vec3 gc,const in PhysicalMaterial m,inout ReflectedLight r){
 float a=dot(nw_,l.direction),b=dot(gn,l.direction);vec3 w=mix(vec3(.30,.13,.08),vec3(.20,.12,.09),dunk_)*(.55+.9*durch_),nl=mix(vec3(a),vec3(b),vec3(.25,.6,.75)),d=clamp((nl+w)/((1.+w)*(1.+w)),0.,1.);
 r.directDiffuse+=l.color*d*BRDF_Lambert(m.diffuseColor);
 float t=durch_*(clamp(dot(-l.direction,gv)*.6+.4,0.,1.)*.75+.25)*clamp(.35-a*.9,0.,1.);r.directDiffuse+=l.color*t*vec3(.85,.16,.07)*(.25+m.diffuseColor)*.62;
 vec3 ir=clamp(b,0.,1.)*l.color*ao_.x*hau_;PhysicalMaterial q=m;r.directSpecular+=ir*BRDF_GGX(l.direction,gv,gn,q)*.58;q.roughness=max(.2,m.roughness*.66);r.directSpecular+=ir*BRDF_GGX(l.direction,gv,gn,q)*.13;}
#undef RE_Direct
#define RE_Direct RE_Direct_Haut
`,HAUTENDE=`
 {/* Mulden: wenig Licht vom Himmel, und was ankommt, ist von Haut zu Haut gesprungen und roetlich */vec3 k=pow(vec3(clamp(ao_.x,0.02,1.)),mix(vec3(.78,1.02,1.12),vec3(.92,1.,1.04),dunk_));reflectedLight.indirectDiffuse*=k;reflectedLight.indirectSpecular*=ao_.x*ao_.x*hau_;}
`;
const licht=(m,a,e)=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_pars_fragment>','#include <lights_physical_pars_fragment>\n'+a).replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+e)};return m};
/* o: {ton, haar, bart, glatt: wie viel Haar auf dem Kopf (0 Glatze, 1 dicht), kurz: geschoren, zone, stoppel, helm, mann, alter, flecken, gebunden} */
function hautMat(u,o){const m=licht(new THREE.MeshStandardMaterial({color:'#fff',roughness:.5}),HAUTLICHT,HAUTENDE),c=o.ton,l=.3*c.r+.6*c.g+.1*c.b;if(o.helm)m.defines.HELM=1;if(!o.helm)m.defines.LEBT=1;
 return AUSR.belegt(m,u,{art:'haut'+(o.helm?'h':'b'),dick:.35,vk:`attribute vec3 p0,bl;attribute vec4 ma,mb,hz;attribute vec2 gu;varying vec3 p0_;varying vec4 ma_,mb_,hz_;varying vec2 gu_;uniform vec3 le_;\n`,vm:`p0_=p0;ma_=ma;mb_=mb;hz_=hz;gu_=gu;
#ifdef LEBT
transformed+=bl*le_.z;
#endif
`,u:{hb_:{value:hautbild()},le_:LEBT,ht_:F(c),hf_:F(o.haar),bf_:F(o.bart),bz_a:{value:new THREE.Vector3(...o.zone)},ar_:{value:new THREE.Vector4(o.glatt,o.stoppel,o.kurz||0,o.mann?1:0)},as_:{value:new THREE.Vector3(o.alter,o.flecken,sm(.32,.06,l))}},
 fk:'varying vec3 p0_;varying vec4 ma_,mb_,hz_;varying vec2 gu_;uniform sampler2D hb_;uniform vec3 ht_,hf_,bf_,bz_a;uniform vec4 ar_;uniform vec3 as_;vec2 ao_=vec2(1.);float durch_=0.,dunk_=0.,hau_=1.;vec3 nw_;\n',
 fm:`
#ifdef HELM
 if(vp_.z>.040||vp_.z<-.107||vp_.z<-.074&&vp_.y<.012||vp_.z<-.098&&vp_.y<.025)discard;
#endif
 {nw_=normalize(vNormal)*(gl_FrontFacing?1.:-1.);vec3 p=p0_,c=ht_*mix(vec3(1.),vec3(.975,.905,.845),smoothstep(.34,.58,dot(ht_,vec3(.3,.6,.1))));float a=abs(p.x);dunk_=as_.z;
  vec4 t1=texture2D(hb_,gu_*vec2(16.,15.)),t2=texture2D(hb_,gu_*vec2(4.,4.)+.37),t3=texture2D(hb_,gu_*vec2(29.,27.)+.11);
  float ao=ma_.x,li=smoothstep(.30,.72,ma_.z+.10*(t1.y-.5)),bl=ma_.w,oel=mb_.w;/* nur die Ohren leuchten durch, Nasenfluegel ein wenig: in Mund und Augen steckt kein Licht */durch_=ma_.y*ma_.y*(1.-.75*dunk_)*mix(.10,.60,smoothstep(.054,.066,abs(p0_.x)));ao_=vec2(mix(ao,1.,.06),1.);
  /* Farbe: Flecken, darunter Blut. Wangen, Nase und Ohren sind von der Kaelte rot, die Augenhoehlen kuehler und dunkler */
  float fl=t2.y*.62+t1.y*.38;c*=mix(vec3(.86,.80,.77),vec3(1.10,1.13,1.15),fl);c*=mix(vec3(1.),vec3(1.02,.99,.90),smoothstep(.035,.06,p.z)*step(.02,p.y)*.6);
  float rot=clamp(bl*(.72+.75*(t2.y-.35))+.10*t2.w*bl,0.,1.);c*=mix(vec3(1.),mix(vec3(1.07,.70,.64),vec3(1.10,.82,.76),dunk_),rot*.64);c*=mix(vec3(1.),vec3(1.05,.84,.80),t2.w*.20*(1.-dunk_)*smoothstep(.02,.05,p.y));
  c*=mix(vec3(1.),mix(vec3(.84,.735,.75),vec3(.80,.76,.76),dunk_),mb_.x*(.62+.35*as_.x));c*=mix(vec3(1.),vec3(.90,.60,.56),mb_.y*.62);c*=1.-.07*mb_.z-.10*mb_.z*as_.x;
  /* Kinn und Oberlippe des Mannes: unter der Haut scheint der Bartwuchs durch */float bw=max(hz_.y,max(hz_.z,hz_.w));c*=mix(vec3(1.),vec3(.90,.93,.965),bw*ar_.w*.95*(1.-dunk_));
  /* Lippen: zur Mitte dunkler und feuchter, mit feinen Laengsfalten */{float fa=texture2D(hb_,vec2(p.x*46.,p.z*5.)).x;vec3 lc=c*mix(vec3(.80,.47,.485),vec3(.84,.64,.65),dunk_);float inn=smoothstep(.0045,.0,abs(p.z+.0505+.6*a*a));lc*=mix(1.,.70,inn);c=mix(c,lc*(.90+.20*fa),li*.94);hh_+=li*.00010*fa;}
  /* in Falten und Loechern kommt fast nichts an */c*=mix(vec3(.42,.24,.20),vec3(1.),smoothstep(-.04,.42,ao));
  /* Sommersprossen */if(as_.y>0.){float s=texture2D(hb_,gu_*vec2(9.,9.)+.5).x,q=texture2D(hb_,gu_*vec2(6.,7.)+.2).x;float f=smoothstep(.52,.36,min(s,q+.08))*exp(-(dot((a-.026)/.030,(a-.026)/.030)+dot((p.z+.014)/.022,(p.z+.014)/.022)))*step(.05,p.y);c=mix(c,c*vec3(.66,.49,.38),f*as_.y*.9);}
  /* Poren, feine Linien, Falten */float po=.55+.7*oel+.5*bl;hh_+=(1.-li)*(.00019*po*t1.x+.00008*t3.x);
  hh_-=as_.x*(.00060*smoothstep(.35,.85,1.-abs(2.*vn_(vec3(p.x*22.,p.y*22.,p.z*230.+2.*sin(p.x*70.)))-1.))*smoothstep(.030,.044,p.z)*smoothstep(.078,.066,p.z)*step(a,.05)+.00050*smoothstep(.4,.9,1.-abs(2.*vn_(vec3(a*70.,3.,(p.z-.009)*330.+(a-.04)*260.*sign(p.z-.009)))-1.))*smoothstep(.039,.044,a)*smoothstep(.058,.050,a)*smoothstep(.022,.010,abs(p.z-.009)))*step(.03,p.y);
  /* Glanz je Bereich: Stirn, Nase und Kinn fettiger, Wangen matt, Lidrand feucht */
  ro_=mix(.72,.54,oel)+.12*(t1.y-.5)+.08*(1.-t1.x);ro_=mix(ro_,.46,li);ro_=mix(ro_,.24,smoothstep(.55,.95,mb_.y));
  /* Haaransatz: die Haare stehen erst einzeln, dann dicht. Darunter schimmert die Kopfhaut */
  {float an=hz_.x,rau=(t2.y-.5)*.010+(t1.y-.5)*.006,st=texture2D(hb_,gu_*vec2(13.,12.)).z,st2=texture2D(hb_,gu_*vec2(19.,17.)+.31).z;
   float d=smoothstep(-.003,.013,an+rau)*ar_.x;vec3 hc=hf_*mix(.30,.60,smoothstep(.30,.65,dot(hf_,vec3(.3,.6,.1))));float strich=clamp(st*.9+st2*.7,0.,1.);
   /* geschoren: Stoppeln, die Haut bleibt sichtbar */float k1=d*mix(1.0,.95,ar_.z)*mix(1.,mix(.30,.86,ar_.z)+.5*strich,mix(1.-smoothstep(.2,1.,d),.75,ar_.z)*.9);c=mix(c,mix(c*hf_*.9,hc,mix(.75,.45,ar_.z)),clamp(k1,0.,.97));ro_=mix(ro_,.62,d);ao_.x*=mix(1.,.72,d*(1.-ar_.z));hau_=1.-.92*d*(1.-.65*ar_.z);
   /* Glatze: glatter, wo nie Haare standen; wo sie einmal wuchsen, liegt ein Hauch Schatten */float gl=smoothstep(.0,.02,an)*(1.-min(1.,ar_.x*4.));ro_=mix(ro_,.40+.08*t2.y,gl);c*=mix(vec3(1.),vec3(.955,.955,.965),gl*(.6+.8*st)*(1.-dunk_*.5));
   /* Schatten der Frisur auf der Haut davor */ao_.x*=mix(1.,.80,ar_.x*(1.-ar_.z)*smoothstep(-.012,-.001,an)*(1.-d));}
  /* Bartschatten, Stoppeln und Haut unter dem Bart */{vec3 z=hz_.yzw*bz_a;float k=max(z.x,max(z.y,z.z)),rau=(t2.y-.5)*.5+(t1.y-.5)*.35;k=clamp(k*1.25+rau*k*(1.-k)*2.4,0.,1.);float s=texture2D(hb_,gu_*vec2(15.,13.)+.5).z,s2=texture2D(hb_,gu_*vec2(21.,19.)+.77).z,e=clamp(s+.8*s2,0.,1.);
   vec3 bc=mix(min(bf_*.42,c*.5),bf_*.62,smoothstep(.30,.65,dot(bf_,vec3(.3,.6,.1))));c=mix(c,mix(c*vec3(.74,.76,.80),bc,.45),k*min(1.,ar_.y)*.50);c=mix(c,bc,k*min(1.,ar_.y)*e*.90);hh_+=k*min(1.,ar_.y)*e*.00012;ro_=mix(ro_,.62,k*min(1.,ar_.y)*.6);/* unterm Helm wachsen weniger Haare, die Haut traegt die Farbe des Barts */float vo=max(0.,ar_.y-1.);c=mix(c,bf_*(.52+.35*e),vo*smoothstep(.12,.75,k)*.92);}
  diffuseColor.rgb=c;}`})}
/* Augen: Kugel mit Hornhaut, beide in einem Netz. Die Regenbogenhaut liegt hinter der Hornhaut, der Blickstrahl wird dorthin gebrochen */
const augeGeo=(key,a)=>merk('au'+key,()=>{const nr=26,nw=36,p=[],m=[],ix=[];for(const s of[1,-1]){const b=p.length/3;for(let i=0;i<=nr;i++){const w=(i/nr)**1.25*1.75,c=Math.cos(w),r=apfel(a[3],c);for(let j=0;j<=nw;j++){const v=j/nw*2*Math.PI;p.push(Math.sin(w)*Math.cos(v)*r,c*r,Math.sin(w)*Math.sin(v)*r);m.push(a[0]*s,a[1],a[2]);if(i&&j){const q=b+i*(nw+1)+j,o=q-nw-1;ix.push(o-1,q,q-1,o-1,o,q)}}}}
 const g=geoVon(Float32Array.from(p),ix);g.setAttribute('em',new THREE.BufferAttribute(Float32Array.from(m),3));return g});
const AUGLICHT=`
void RE_Direct_Auge(const in IncidentLight l,const in vec3 gp,const in vec3 gn,const in vec3 gv,const in vec3 gc,const in PhysicalMaterial m,inout ReflectedLight r){
 float b=dot(gn,l.direction);vec3 w=mix(vec3(.26,.16,.13),vec3(.0),iris_),d=clamp((b+w)/((1.+w)*(1.+w)),0.,1.);
 /* in der Regenbogenhaut sammelt sich das Licht auf der Seite gegenueber */d*=mix(1.,.55+1.5*clamp(dot(irn_,-l.direction+gn*dot(gn,l.direction)*1.0)*.9+.25,0.,1.),iris_);r.directDiffuse+=l.color*d*lid_*BRDF_Lambert(m.diffuseColor);
 r.directSpecular+=clamp(b,0.,1.)*l.color*lid_*BRDF_GGX(l.direction,gv,gn,m);}
#undef RE_Direct
#define RE_Direct RE_Direct_Auge
`;
function augeMat(u,a,f){const m=licht(new THREE.MeshStandardMaterial({color:'#fff',roughness:.1}),AUGLICHT,'\n reflectedLight.indirectDiffuse*=lid_*lid_;reflectedLight.indirectSpecular*=lid_*mix(.55,1.,iris_);\n {/* im feuchten Auge spiegelt sich ein Stueck heller Himmel, schraeg ueber der Pupille */vec3 o=normalize((viewMatrix*vec4(0.,0.,1.,0.)).xyz),q=reflect(-geometryViewDir,geometryNormal),s=normalize(cross(o,geometryViewDir));float h=dot(q,o),k=dot(q,s),g=dot(reflectedLight.indirectDiffuse,vec3(.33))/max(.00002,dot(diffuseColor.rgb,vec3(.33))*lid_*lid_);reflectedLight.indirectSpecular+=vec3(.92,.97,1.)*g*mix(.6,1.,lid_)*(.50*smoothstep(-.12,-.04,h)*(1.-smoothstep(.28,.40,h))*smoothstep(-.50,-.42,k)*(1.-smoothstep(-.14,-.06,k))+.010*(1.-smoothstep(-.30,-.12,h)));}\n');
 return AUSR.belegt(m,u,{art:'auge',dick:0,vk:'attribute vec3 em;varying vec3 ek_,ev_;varying float es_;uniform vec3 le_;\n',vm:`{vec3 q=position;vec2 w=vec2(le_.x+sign(em.x)*.045,le_.y-.01);vec3 X=normalize(vec3(cos(w.x),-sin(w.x),0.)),Y=normalize(vec3(sin(w.x)*cos(w.y),cos(w.x)*cos(w.y),sin(w.y))),Z=cross(X,Y);transformed=em+X*q.x+Y*q.y+Z*q.z;objectNormal=normalize(X*normal.x+Y*normal.y+Z*normal.z);ek_=q/length(q);vec3 cp=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-transformed;ev_=vec3(dot(cp,X),dot(cp,Y),dot(cp,Z));es_=(transformed.z-em.z)/length(q);vp_=transformed;vNormal=normalize(normalMatrix*objectNormal);}`,
 u:{le_:LEBT,if_:F(f)},fk:'varying vec3 ek_,ev_;varying float es_;uniform vec3 if_,le_;float iris_=0.,lid_=1.;vec3 irn_;\n',
 fm:`{vec3 d=normalize(ek_),v=normalize(ev_);
  /* Blickstrahl an der Hornhaut brechen und bis zur Ebene der Regenbogenhaut verfolgen */vec3 rf=refract(-v,d,1./1.34);float t=(d.y*1.09-.905)/max(.12,-rf.y);vec3 q=d*1.09+rf*t;float r0=length(d.xz),r=mix(length(q.xz),r0,smoothstep(.40,.46,r0))/.392,w=atan(q.z,q.x);irn_=normalize(vNormal);
  float lim=smoothstep(1.06,.90,r);iris_=lim;
  /* Lederhaut: gebrochenes Weiss, zu den Winkeln roetlich, mit feinen Aederchen */float ad=texture2D(hb_e,vec2(w*1.6,r0*2.2)).w,au=smoothstep(.42,.95,r0);vec3 we=mix(vec3(.70,.665,.625),vec3(.56,.36,.31),au*.62);we=mix(we,vec3(.52,.20,.16),ad*smoothstep(.45,.8,r0)*.42);we*=mix(.80,1.,smoothstep(.98,1.32,r));
  /* Regenbogenhaut: Fasern laufen zur Pupille, innen ein hellerer Kranz, aussen ein dunkler Ring */
  float f1=vn_(vec3(cos(w)*9.,sin(w)*9.,r*3.)),f2=vn_(vec3(cos(w)*31.,sin(w)*31.,r*5.+4.)),f3=vn_(vec3(cos(w)*5.,sin(w)*5.,r*11.+9.)),kr=smoothstep(.62,.36,r);
  vec3 ib=mix(vec3(dot(if_,vec3(.3,.5,.2))),if_,.72);vec3 ir=ib*(.26+.52*f1)*(.50+.80*f2);ir=mix(ir,ir*1.25+vec3(.030,.017,.004)*(.5+f2),kr*(.6+.4*f3));ir*=1.-.35*smoothstep(.55,.85,f3)*smoothstep(.3,.6,r);ir*=mix(1.,.22,smoothstep(.74,1.,r));ir=mix(vec3(.004),ir,smoothstep(.315,.365,r+.02*f2));
  vec3 c=mix(we,ir,lim);
  /* das Oberlid wirft Schatten, am staerksten knapp darunter; auch unten und in den Winkeln wird es dunkler */float ob=.41-le_.z*.6;lid_=mix(1.,.30,smoothstep(ob-.42,ob+.03,es_))*mix(1.,.62,smoothstep(-.24,-.47,es_))*mix(1.,.60,smoothstep(.62,.92,r0));
  diffuseColor.rgb=c;ro_=mix(.17,.045,smoothstep(1.25,1.0,r));}`.replace('texture2D(hb_e,vec2(w*1.6,r0*2.2)).w','smoothstep(.62,.80,vn_(vec3(d.x*9.,d.z*26.+3.*vn_(d*7.),d.y*7.)))')})}
return{K,REGLER,ganz,form,haut,ansatz,zonen,winkel,apfel,hautMat,hautbild,augeGeo,augeMat,licht,geoVon,merk,H,LEBT,lebe,koepfe:K.k}})();
