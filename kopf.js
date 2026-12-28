/* ---------- Kopf: Gesicht, Haut, Augen, Haare und Bart ----------
   Alle Koepfe teilen ein Netz nach den freien Daten von MakeHuman (CC0). Gespeichert ist nur die linke Haelfte, die rechte ist gespiegelt.
   p0 ist die Lage am Durchschnittskopf: daran haengen Lippen, Brauen, Haaransatz und Bart, darum wandern sie mit jeder Form mit.
   Kurzes Haar und Bart sind viele duenne Schichten uebereinander, in jeder sind die Haare etwas duenner. Das Hinterhaupt ist bei allen gleich, damit Helm und Frisuren passen */
const KOPFBAU=(()=>{
const K=KOEPFE.neu,NG=K.n,NW=K.nw;
let GR=null;const grund=()=>GR||=(()=>{const q=auspack(K.p,Uint16Array),A=new Float32Array(NG*3);for(let i=0;i<NG*3;i++)A[i]=K.lo[i%3]+q[i]*K.s;const sp=new Int32Array(NG),ref=[];let N=NG;for(let i=0;i<NG;i++){ref.push(i);if(Math.abs(A[i*3])<2e-5)A[i*3]=0}for(let i=0;i<NG;i++)if(A[i*3]<0){sp[i]=N++;ref.push(i)}else sp[i]=i;
 const beide=t=>{const o=[...t];for(let i=0;i<t.length;i+=3)o.push(sp[t[i+1]],sp[t[i]],sp[t[i+2]]);return o},T=beide(auspack(K.t,Uint16Array)),WT=beide(auspack(K.wt,Uint16Array)),l=auspack(K.l,Uint8Array),wu=auspack(K.wu,Uint8Array),ao=new Float32Array(N),W=new Float32Array(N*3);for(let i=0;i<N;i++){ao[i]=l[ref[i]]/255;const j=ref[i]-K.nv;if(j>=0&&ref[i]<NW){W[i*3]=wu[j*3]/255;W[i*3+1]=wu[j*3+1]/255;W[i*3+2]=wu[j*3+2]}}
 return{A,N,ref,T,WT,ao,W,teil:teilung(T,N)}})();
/* gespiegelt auf beide Seiten */
const ganz=Q=>{const{N,ref}=grund(),P=new Float32Array(N*3);P.set(Q);for(let i=NG;i<N;i++){const r=ref[i]*3;P[i*3]=-Q[r];P[i*3+1]=Q[r+1];P[i*3+2]=Q[r+2]}return P};
/* einmal feiner teilen und dabei runden (Loop). Ergebnis: neue Dreiecke und die Vorschrift, nach der Werte gemischt werden */
function teilung(T,N){const E=new Map(),nb=Array.from({length:N},()=>new Set()),rand=Array.from({length:N},()=>[]);const kk=(a,b)=>a<b?a*65536+b:b*65536+a;for(let i=0;i<T.length;i+=3)for(let j=0;j<3;j++){const a=T[i+j],b=T[i+(j+1)%3],c=T[i+(j+2)%3],k=kk(a,b);let e=E.get(k);if(!e)E.set(k,e={i:0,a,b,o:[]});e.o.push(c);nb[a].add(b);nb[b].add(a)}
 let M=N;for(const e of E.values()){e.i=M++;if(e.o.length<2){rand[e.a].push(e.b);rand[e.b].push(e.a)}}const st=[0],ix=[],w=[],z=L=>{for(const[i,g]of L){ix.push(i);w.push(g)}st.push(ix.length)};
 for(let i=0;i<N;i++){const r=rand[i],n=nb[i].size;if(!n)z([[i,1]]);else if(r.length>=2)z([[i,.75],[r[0],.125],[r[1],.125]]);else{const b=n==3?3/16:3/(8*n);z([[i,1-n*b],...[...nb[i]].map(j=>[j,b])])}}
 for(const e of E.values())z(e.o.length<2?[[e.a,.5],[e.b,.5]]:[[e.a,.375],[e.b,.375],[e.o[0],.125],[e.o[1],.125]]);
 const T2=[];for(let i=0;i<T.length;i+=3){const a=T[i],b=T[i+1],c=T[i+2],x=E.get(kk(a,b)).i,y=E.get(kk(b,c)).i,v=E.get(kk(c,a)).i;T2.push(a,x,v,x,b,y,v,y,c,x,y,v)}
 return{N:M,T:T2,auf(P,d){const o=new Float32Array(M*d);for(let i=0;i<M;i++)for(let q=st[i];q<st[i+1];q++)for(let j=0;j<d;j++)o[i*d+j]+=P[ix[q]*d+j]*w[q];return o}}}
/* ---- Form: Kopf g und Regler r (0 bis 100, 50 ist unveraendert; Alter beginnt bei 0) ---- */
const REGLER=K.r.map(r=>({k:r.k,n:r.n,alt:!r.m}));
const dek={},hol=(k,f)=>dek[k]||=f();
function form(g,r){const q=K.k[g],d=hol('k'+g,()=>auspack(q.d,Int16Array)),Q=grund().A.slice(0,NG*3),a=q.a.slice();for(let i=0;i<d.length;i++)Q[i]+=d[i]*K.s;
 for(const R of K.r){const v=r?.[R.k]??(R.m?50:0),f=R.m?(v-50)/50:v/100;if(Math.abs(f)<.01)continue;const S=f>0?R.p:R.m,h=Math.abs(f),I=hol(R.k+(f>0),()=>auspack(S.i,Uint16Array)),D=hol(R.k+(f>0)+'d',()=>auspack(S.d,Int8Array));for(let i=0;i<I.length;i++)for(let j=0;j<3;j++)Q[I[i]*3+j]+=D[i*3+j]*S.s*h;for(let j=0;j<3;j++)a[j]+=S.a[j]*h}
 for(let i=0;i<NG;i++)if(grund().A[i*3]==0)Q[i*3]=0;return{Q,a}}
/* ---- Wo Haare wachsen, am Durchschnittskopf. Dasselbe steht unten noch einmal fuer die Grafikkarte ---- */
const ansatz=(x,y,z,mann)=>{const a=Math.abs(x);let H;if(y>.050)H=mix(.046,.066,sm(.050,.096,y))+(mann?.009*sm(.016,.040,a)*sm(.055,.078,y):0);else{const o=-.004+Math.sqrt(Math.max(0,.00102-(y+.003)**2));if(y>.012)H=mix(mix(o,-.017+.5*Math.abs(y-.0235),sm(.014,.0185,y)),.046,sm(.029,.050,y));else if(y>-.036)H=mix(-.050,o,sm(-.037,-.030,y));else H=mix(-.078,-.050,sm(-.062,-.036,y))}return z-H};
const lOben=a=>mix(-.0466,-.0536,Math.min(1,a/.0268)**2.2),lUnten=a=>mix(-.0605,-.0541,Math.min(1,a/.0268)**2.4);
/* Bartzonen: Schnauzer, Kinn, Wangen */
const zonen=(x,y,z)=>{const a=Math.abs(x);if(y<.004||z>.004)return[0,0,0];const li=sm(-.0006,.0008,lOben(a)-z)*sm(-.0006,.0008,z-lUnten(a))*sm(.0275,.0255,a),fr=1-li;
 const s=sm(0,.003,-.0385-.60*Math.max(0,a-.010)-z)*(a<.0255?sm(-.0006,.0010,z-lOben(a)):1)*sm(.0365,.026,a)*sm(-.0615,-.053,z)*sm(.066,.074,y),
 k=Math.max(sm(0,.003,lUnten(a)-mix(.0005,.004,sm(.003,.008,a))-z)*sm(.036,.027,a),sm(.0265,.029,a)*sm(.040,.034,a)*sm(-.046,-.052,z))*sm(.034,.056,y)*sm(-.112,-.100,z),
 b=sm(0,.006,mix(-.010,-.050,sm(.015,.088,y))-z)*sm(.008,.018,y)*sm(-.124,-.108,z)*sm(.024,.034,a);return[s*fr,k*fr,b*fr]};
/* ---- Netze ---- */
const LAGER=new Map(),merk=(k,f)=>{let g=LAGER.get(k);if(g){LAGER.delete(k);LAGER.set(k,g);return g}g=f();g.dispose=()=>{};LAGER.set(k,g);if(LAGER.size>26){const[a,b]=LAGER.entries().next().value;LAGER.delete(a);THREE.BufferGeometry.prototype.dispose.call(b)}return g};
const geoVon=(P,T)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(P.length/3>65535?Uint32Array.from(T):Uint16Array.from(T),1));g.computeVertexNormals();return g};
/* Haut. zopf: zurueckgebundenes Haar traegt etwas auf */
function haut(g,r,helm,fein,zopf){return merk(['h',g,JSON.stringify(r||0),helm,fein,zopf].join(),()=>{const G=grund(),P=ganz(form(g,r).Q);
 for(let i=0;i<P.length;i+=3){let x=P[i],y=P[i+1],z=P[i+2];
  /* Hals: laeuft schlank in den Kragen, die Schultern gehoeren zur Jacke */const h=sm(-.098,-.132,z);if(h>0){const cy=mix(-.006,-.030,sm(-.10,-.17,z)),d=Math.hypot(x,(y-cy)*1.02)||1e-4,R=Math.min(d,.0505+.002*Math.sin(3*Math.atan2(x,y))),f=mix(1,R/d,h);x*=f;y=cy+(y-cy)*f}
  if(helm){const s=sm(-.07,-.03,z);x=mix(x,Math.sign(x)*Math.min(Math.abs(x),.070+.1*Math.max(0,Math.abs(x)-.070)),s);if(y<-.02)y=mix(y,y*.93,s);/* die Nase bleibt hinter der Brille */const ny=mix(.1215,.1035,sm(-.031,-.013,z));if(y>ny-.004&&z>-.04)y=ny-.004+.004*Math.tanh((y-ny+.004)/.012)}P[i]=x;P[i+1]=y;P[i+2]=z}
 const p=fein?G.teil.auf(P,3):P,q=fein?hol('p0f',()=>G.teil.auf(ganz(G.A),3)):hol('p0',()=>ganz(G.A)),ao=fein?hol('aof',()=>G.teil.auf(G.ao,1)):G.ao,o=geoVon(p,fein?G.teil.T:G.T);
 if(zopf&&!helm){const N=o.attributes.normal;for(let i=0;i<p.length/3;i++){const d=.006*sm(-.002,.012,ansatz(q[i*3],q[i*3+1],q[i*3+2],0));p[i*3]+=N.getX(i)*d;p[i*3+1]+=N.getY(i)*d;p[i*3+2]+=N.getZ(i)*d}o.computeVertexNormals()}
 o.setAttribute('p0',new THREE.BufferAttribute(q,3));o.setAttribute('ao',new THREE.BufferAttribute(ao,1));return o})}
/* Schichten aus Haaren ueber dem Netz h. laenge(p0) in m, kamm(p0,n) Richtung, in die es faellt, S Schichten, e Eigenheiten */
function schichten(key,h,laenge,kamm,S,e={}){return merk('s'+key,()=>{let P=h.attributes.position.array,N=h.attributes.normal.array;const Q=h.attributes.p0.array,I=h.index.array,n=P.length/3;/* langer Bart: der Koerper des Barts haengt als Ganzes herunter, die Schichten machen nur die Oberflaeche */if(e.lang){P=P.slice();for(let i=0;i<n;i++){const x=Q[i*3],y=Q[i*3+1],z=Q[i*3+2],c=e.lang.m(x,y,z)*sm(.060,.014,Math.abs(x))*sm(-.058,-.094,z)*sm(.018,.062,y);if(c>0){P[i*3]*=1-.34*c;P[i*3+1]+=.020*c;P[i*3+2]-=e.lang.l*c*(1-.25*(x/.05)**2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(h.index);g.computeVertexNormals();N=g.attributes.normal.array}const L=new Float32Array(n),M=new Int32Array(n).fill(-1),nr=[];let max=0;for(let i=0;i<n;i++){L[i]=laenge(Q[i*3],Q[i*3+1],Q[i*3+2]);max=Math.max(max,L[i])}
 const T=[];for(let i=0;i<I.length;i+=3){const t=[I[i],I[i+1],I[i+2]];if(L[t[0]]>2e-4||L[t[1]]>2e-4||L[t[2]]>2e-4)T.push(t)}for(const t of T)for(const v of t)if(M[v]<0){M[v]=nr.length;nr.push(v)}
 const m=nr.length,p=new Float32Array(m*S*3),q=new Float32Array(m*S*3),nn=new Float32Array(m*S*3),la=new Float32Array(m*S*2),ix=[];
 const K_=nr.map(v=>kamm([Q[v*3],Q[v*3+1],Q[v*3+2]],[N[v*3],N[v*3+1],N[v*3+2]]));
 for(let s=0;s<S;s++){const t=s/(S-1);for(let a=0;a<m;a++){const v=nr[a],i=(s*m+a)*3,l=max*t,k=K_[a],st=e.steil??.75,c=t*t*(e.fall??.7);let x=P[v*3]+N[v*3]*l*st*(1-.35*t)+k[0]*l*c+N[v*3]*2e-4,y=P[v*3+1]+N[v*3+1]*l*st*(1-.35*t)+k[1]*l*c+N[v*3+1]*2e-4,z=P[v*3+2]+N[v*3+2]*l*st*(1-.35*t)+k[2]*l*c+N[v*3+2]*2e-4;if(e.spitz)x*=1-e.spitz*t*t;p[i]=x;p[i+1]=y;p[i+2]=z;for(let j=0;j<3;j++){q[i+j]=Q[v*3+j];nn[i+j]=N[v*3+j]}la[(s*m+a)*2]=t;la[(s*m+a)*2+1]=max}for(const t_ of T)ix.push(s*m+M[t_[0]],s*m+M[t_[1]],s*m+M[t_[2]])}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(nn,3));g.setAttribute('p0',new THREE.BufferAttribute(q,3));g.setAttribute('la',new THREE.BufferAttribute(la,2));g.setIndex(m*S>65535?ix:new THREE.BufferAttribute(Uint16Array.from(ix),1));return g})}
/* Haare von oben gesehen: r Naehe zur Mitte eines Haars, g Laenge, b Ton. 32 mal 32 Haare, nahtlos */
let FT=null;const punkte=()=>FT||=(()=>{const n=32,z=8,s=n*z,D=new Uint8Array(s*s*4),H=(a,b,c)=>{const x=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return x-Math.floor(x)};for(let y=0;y<s;y++)for(let x=0;x<s;x++){const u=(x+.5)/z,v=(y+.5)/z;let d=9,g=0,b=0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const a=((Math.floor(u)+i)%n+n)%n,c=((Math.floor(v)+j)%n+n)%n,e=Math.hypot(Math.floor(u)+i+.5+.7*(H(a,c,1)-.5)-u,Math.floor(v)+j+.5+.7*(H(a,c,2)-.5)-v);if(e<d){d=e;g=H(a,c,3);b=H(a,c,4)}}const k=(y*s+x)*4;D[k]=255*Math.max(0,1-d/.72);D[k+1]=255*g;D[k+2]=255*b;D[k+3]=255}const t=new THREE.DataTexture(D,s,s);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;t.dispose=()=>{};return t})();
/* ---- Zeichnen ---- */
const ZONEN=`
float anz_(vec3 p,float mann){float a=abs(p.x),y=p.y,H;if(y>.050)H=mix(.046,.066,smoothstep(.050,.096,y))+mann*.009*smoothstep(.016,.040,a)*smoothstep(.055,.078,y);else{float o=-.004+sqrt(max(0.,.00102-(y+.003)*(y+.003)));if(y>.012)H=mix(mix(o,-.017+.5*abs(y-.0235),smoothstep(.014,.0185,y)),.046,smoothstep(.029,.050,y));else if(y>-.036)H=mix(-.050,o,smoothstep(-.037,-.030,y));else H=mix(-.078,-.050,smoothstep(-.062,-.036,y));}return p.z-H+.0045*(vn_(p*vec3(210.,210.,60.))-.5)+.004*(vn_(p*vec3(620.,620.,120.))-.5);}
float lo_(float a){return mix(-.0466,-.0536,pow(min(1.,a/.0268),2.2))-.0006*exp(-dot(a/.0022,a/.0022));}
float lu_(float a){return mix(-.0605,-.0541,pow(min(1.,a/.0268),2.4));}
float lip_(vec3 p){float a=abs(p.x);return smoothstep(-.0005,.0007,lo_(a)-p.z)*smoothstep(-.0005,.0007,p.z-lu_(a))*smoothstep(.0275,.0255,a)*step(.072,p.y);}
vec3 bz_(vec3 p){float a=abs(p.x),y=p.y,z=p.z;if(y<.004||z>.004)return vec3(0.);float fr=1.-lip_(p);
 float s=smoothstep(0.,.003,-.0385-.60*max(0.,a-.010)-z)*(a<.0255?smoothstep(-.0004,.0012,z-lo_(a)):1.)*smoothstep(.0365,.026,a)*smoothstep(-.0615,-.053,z)*smoothstep(.066,.074,y);
 float k=max(smoothstep(0.,.003,lu_(a)-mix(.0005,.004,smoothstep(.003,.008,a))-z)*smoothstep(.036,.027,a),smoothstep(.0265,.029,a)*smoothstep(.040,.034,a)*smoothstep(-.046,-.052,z))*smoothstep(.034,.056,y)*smoothstep(-.112,-.100,z);
 float b=smoothstep(0.,.006,mix(-.010,-.050,smoothstep(.015,.088,y))-z)*smoothstep(.008,.018,y)*smoothstep(-.124,-.108,z)*smoothstep(.024,.034,a);return vec3(s,k,b)*fr;}
`;
const F=x=>({value:new THREE.Color(x)});
/* o: {ton, haar, bart, braue, glatt, zone, stoppel, helm, mann, alter, flecken, gebunden} */
function hautMat(u,o){const m=new THREE.MeshStandardMaterial({color:'#fff',roughness:.5});if(o.gebunden)m.defines.GEBUNDEN=1;
 return AUSR.belegt(m,u,{art:'haut'+(o.gebunden?'z':''),dick:.35,vk:'attribute vec3 p0;attribute float ao;varying vec3 p0_;varying float ao_;\n',vm:'p0_=p0;ao_=ao;',u:{ht_:F(o.ton),hf_:F(o.haar),bf_:F(o.bart),br_:F(o.braue),bz_a:{value:new THREE.Vector3(...o.zone)},ar_:{value:new THREE.Vector4(o.glatt?1:0,o.stoppel,o.helm?1:0,o.mann?1:0)},as_:{value:new THREE.Vector3(o.alter,o.flecken,o.tiefer||0)}},
 fk:'varying vec3 p0_;varying float ao_;uniform vec3 ht_,hf_,bf_,br_,bz_a;uniform vec4 ar_;uniform vec3 as_;\n'+ZONEN,
 fm:`if(ar_.z>.5&&(vp_.z>.040||vp_.z<-.107||vp_.z<-.074&&vp_.y<.012||vp_.z<-.098&&vp_.y<.025))discard;
 {vec3 p=p0_,c=ht_;float a=abs(p.x),hell=clamp((c.r-.06)*2.2,0.,1.);
  /* Haut: fleckig, an Wangen, Nase und Ohren roeter, unter den Augen und am Kiefer kuehler */
  float n0=vn_(p*34.),n1=vn_(p*95.),n2=vn_(p*760.),n3=vn_(p*2100.);c*=.93+.09*n0+.05*n1;c*=.965+.07*n2;
  float wa=exp(-(dot((a-.043)/.019,(a-.043)/.019)+dot((p.z+.026)/.018,(p.z+.026)/.018)))*step(.03,p.y)+.8*exp(-(dot(a/.013,a/.013)+dot((p.z+.026)/.012,(p.z+.026)/.012)))*step(.092,p.y)+.55*step(.068,a)*smoothstep(.030,.010,p.y);
  c*=mix(vec3(1.),vec3(1.05,.76,.70),clamp(wa,0.,1.)*(ar_.z>.5?.75:.42)*(.4+.6*hell));
  float au=exp(-(dot((a-.029)/.017,(a-.029)/.017)+dot((p.z-.000)/.006,(p.z-.000)/.006)))*step(.06,p.y);c*=mix(vec3(1.),vec3(.86,.80,.84),au*(.45+.4*as_.x));
  /* Lippen */float li=lip_(p);vec3 lc=mix(c*vec3(.92,.60,.60),c*vec3(.80,.46,.42),hell*.5);c=mix(c,lc*(.92+.16*vn_(vec3(p.x*1500.,p.y*200.,p.z*260.))),li*.88);ro_=mix(.54+.10*n1,.36,li);
  c*=mix(vec3(1.),vec3(.52,.36,.34),smoothstep(.0011,.0,abs(p.z+.0515+.0026*dot(a/.0268,a/.0268)))*smoothstep(.0285,.026,a)*step(.078,p.y));
  /* in Falten und Mulden kommt weniger Licht */c*=mix(vec3(.30,.17,.14),vec3(1.),smoothstep(-.05,.80,ao_));
  /* Poren und feine Linien */hh_+=.00006*n3+.00010*n2;hh_-=as_.x*.00055*smoothstep(.55,.95,1.-abs(2.*vn_(vec3(p.x*60.,p.y*60.,p.z*420.))-1.))*(smoothstep(.030,.050,p.z)+1.1*smoothstep(.034,.046,a)*smoothstep(.02,.0,abs(p.z-.008)))*step(.04,p.y);
  /* Sommersprossen */if(as_.y>0.){float s=vn_(p*430.),s2=vn_(p*250.+9.);float f=smoothstep(.70,.80,s)*smoothstep(.35,.6,s2)*exp(-(dot((a-.022)/.030,(a-.022)/.030)+dot((p.z+.014)/.022,(p.z+.014)/.022)))*step(.05,p.y);c=mix(c,c*vec3(.62,.46,.36),f*as_.y);}
  /* Augenbrauen aus einzelnen Haerchen: innen aufrecht, aussen liegend */
  {float s=clamp((a-.0105)/.0385,0.,1.),zb=mix(.0245,.0300,smoothstep(0.,.62,s))-.0062*smoothstep(.62,1.05,s),d=p.z-zb,br=mix(.0042,.0014,smoothstep(.15,1.,s))*mix(.72,1.12,ar_.w);float w=mix(1.25,.18,smoothstep(0.,.45,s));vec2 q=vec2(a*cos(w)+d*sin(w),-a*sin(w)+d*cos(w));float h1=vn_(vec3(q.x*260.,q.y*2600.,3.)),h2=vn_(vec3(q.x*420.+7.,q.y*4200.,9.));float k=smoothstep(1.25,.35,abs(d)/br)*smoothstep(.0085,.0135,a)*smoothstep(.0515,.045,a)*step(.05,p.y);c=mix(c,br_*(.6+.5*h2),clamp(k*(.35+1.0*smoothstep(.30,.72,.55*h1+.45*h2)),0.,1.)*.92);hh_+=k*.00025*h1;}
  /* Haaransatz und Haut unter dem Haar */
  float an=anz_(p,ar_.w),kh=ar_.x*smoothstep(-.005,.006,an+as_.z+.008*(vn_(vec3(p.x*900.,p.y*900.,p.z*220.))-.5));
#ifdef GEBUNDEN
  {float g1=vn_(vec3(p.x*760.,p.y*40.,p.z*40.)),g2=vn_(vec3(p.x*240.,p.y*18.,p.z*18.)+5.);c=mix(c,hf_*(.34+.62*g1+.42*g2),smoothstep(.25,.6,kh+.2*(g1-.5)));hh_+=kh*.0006*g1;ro_=mix(ro_,.5,kh);}
#else
  c=mix(c,hf_*(.40+.35*n2),kh*.80);
#endif
  /* Bartschatten und Haut unter dem Bart */{vec3 z=bz_(p)*bz_a;float k=max(z.x,max(z.y,z.z));float s=vn_(p*1900.),t=vn_(p*vec3(1300.,1300.,900.)+3.);c=mix(c,min(bf_*.8,c*.55),k*(ar_.y*(.26+.74*smoothstep(.50,.70,.5*s+.5*t))));}
  diffuseColor.rgb=c;}`})}
/* Haarschichten. o.art 0 Kopfhaar, 1 Bart */
function haarMat(u,o){const m=new THREE.MeshStandardMaterial({color:'#fff',roughness:.62,side:THREE.DoubleSide});m.defines.FELL=o.art;
 return AUSR.belegt(m,u,{art:'fell'+o.art,dick:.2,vk:'attribute vec3 p0;attribute vec2 la;varying vec3 p0_;varying vec2 la_;\n',vm:'p0_=p0;la_=la;',u:{ft_:{value:punkte()},hf_:F(o.farbe),bz_a:{value:new THREE.Vector3(...(o.zone||[0,0,0]))},fe_:{value:new THREE.Vector4(...(o.fell||[1,1,0,1]))},ze_:{value:new THREE.Vector4(o.zelle||.0011,o.helm?1:0,o.mann?1:0,o.kraus||0)}},
 fk:'varying vec3 p0_;varying vec2 la_;uniform sampler2D ft_;uniform vec3 hf_,bz_a;uniform vec4 fe_,ze_;\n'+ZONEN,
 fm:`{vec3 p=p0_,a=abs(vq_);
#if FELL==1
  vec3 z=bz_(p)*bz_a;float len=max(z.x,max(z.y,z.z));
#else
  float an=anz_(p,ze_.z),t=smoothstep(.030,.082,p.z+.12*max(0.,p.y-.02)),len=mix(mix(fe_.z,fe_.x,smoothstep(-.070,.034,p.z)),fe_.y,t)*smoothstep(-.003,.009,an);
#endif
  if(ze_.y>.5&&(vp_.z>.03||vp_.y>.062&&vp_.z>-.026))discard;
  vec2 q=a.x>a.y&&a.x>a.z?p.yz:a.y>a.z?p.xz:p.xy;q/=ze_.x;q+=ze_.w*la_.x*vec2(sin(la_.x*9.+vn_(p*70.)*12.),cos(la_.x*9.+vn_(p*70.+5.)*12.));vec4 d=texture2D(ft_,q/32.);float f=max(length(dFdx(q)),length(dFdy(q)));
  float bu=vn_(p*vec3(95.,60.,60.)),bv=vn_(p*vec3(230.,120.,120.)+4.);len*=(.60+.40*d.g)*(.62+.48*bu+.26*bv);float h=la_.x/max(len,1e-3);if(len<.02||h>1.)discard;float R=mix(d.r,.62,smoothstep(.45,1.1,f));if(la_.x>0.?R<.16+.70*h*h:len<.12+.25*d.r)discard;
  vec3 c=hf_*mix(.22,1.15,pow(min(1.,la_.x/max(.2,len)),.9))*(.70+.45*d.b+.28*bv);diffuseColor.rgb=c;ro_=.74;hh_+=.0011*d.r+.0034*bv+.0040*bu;}`})}
function augeMat(u,a,f){const m=new THREE.MeshStandardMaterial({color:'#fff',roughness:.1});return AUSR.belegt(m,u,{art:'auge',dick:0,u:{ac_:{value:new THREE.Vector3(...a)},if_:F(f)},fk:'uniform vec3 ac_,if_;\n',
 fm:`{float s=vp_.x<0.?-1.:1.;vec3 d=normalize(vp_-vec3(ac_.x*s,ac_.yz)),x=normalize(vec3(.015*s,1.,.055));float r=length(d-x*dot(d,x)),w=atan(d.z-x.z,d.x-x.x);vec3 we=mix(vec3(.66,.62,.58),vec3(.56,.32,.27),smoothstep(.55,.95,r)*.6);we*=1.-.10*smoothstep(.55,.8,vn_(d*vec3(9.,9.,40.)));
  float fa=vn_(vec3(cos(w)*7.,sin(w)*7.,r*9.)),fb=vn_(vec3(cos(w)*26.,sin(w)*26.,r*5.));vec3 ir=if_*(.30+.42*fa)*(.70+.55*fb);ir=mix(ir,ir*1.35+vec3(.018,.011,.002),smoothstep(.25,.16,r));ir*=mix(1.,.22,smoothstep(.30,.40,r));ir=mix(vec3(.005),ir,smoothstep(.140,.165,r));vec3 c=mix(ir,we,smoothstep(.388,.412,r));
  c*=mix(1.,.26,smoothstep(.04,.40,d.z));c*=mix(1.,.72,smoothstep(-.20,-.42,d.z));diffuseColor.rgb=c;ro_=mix(.06,.22,smoothstep(.38,.44,r));}`})}
function wimperMat(u,f,frau){const m=new THREE.MeshStandardMaterial({color:'#fff',roughness:.7,side:THREE.DoubleSide});return AUSR.belegt(m,u,{art:'wimper',dick:0,vk:'attribute vec3 wu;varying vec3 wu_;\n',vm:'wu_=wu;',u:{hf_:F(f),wl_:{value:frau?1:.62}},fk:'varying vec3 wu_;uniform vec3 hf_;uniform float wl_;\n',
 fm:`{float un=step(.5,wu_.z),v=(un>.5?1.-wu_.y:wu_.y)/(wl_*mix(1.,.34,un));if(v>1.)discard;float n=mix(34.,18.,un),s=wu_.x*n+v*v*.9*(wu_.x-.5)*2.,f=fwidth(s),k=abs(fract(s)-.5)*2.;if(f<.8?k>mix(1.,.30,un)*(1.-.92*v):v>.45-.35*un||un>.5&&fract(wu_.x*9.)>.35)discard;diffuseColor.rgb=min(hf_*.35,vec3(.05));}`})}
return{K,REGLER,grund,ganz,form,haut,schichten,ansatz,zonen,hautMat,haarMat,augeMat,wimperMat,geoVon,merk,koepfe:K.k}})();
