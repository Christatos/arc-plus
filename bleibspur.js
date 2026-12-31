/* ---------- Spuren, die liegen bleiben ----------
   Das Spurenfeld reicht nur 27 m weit und wandert mit dem Fahrer. Hier merkt sich das Spiel die eigenen Fahrten und legt ein paar Spuren anderer Leute dazu:
   - in der Ferne als schmale Baender, die den Schnee nur abdunkeln und aufhellen. Vom Lift aus sieht man so die eigene Abfahrt
   - kommt man wieder hin, werden sie ins Spurenfeld gedrueckt und liegen dort als echte Rinnen
   Die Spuren anderer entstehen im Lauf des Tages: in der Frueh ist der Hang fast leer, am Nachmittag verspurt. Faellt Neuschnee, sind die eigenen weg.
   Auf die Fahrt hat das keinen Einfluss, es wird nur gezeichnet. */
const BLEIB=(()=>{const N=256,EIG=grob?22:44,Z=8,STR=20,UN={rn:RAUSCH,sha:SHA,shb:SHB,spm:SPM,pxw:PXW,so:SONNE,uhr:{value:14},ohne:{value:1e9},neb:{value:new THREE.Vector2(500,8200)},tk:{value:1}};
 const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.ZeroFactor,blendDst:THREE.SrcColorFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,toneMapped:false,uniforms:UN,
  vertexShader:`attribute vec4 a,b,c,d,e;uniform sampler2D sha;uniform vec4 shb,spm;uniform vec3 so;uniform float pxw,uhr,ohne,tk;uniform vec2 neb;varying vec2 P_;varying vec4 K_;varying vec3 L_;varying float S_;
   void main(){/* a, b: Mitte der Spur und halber Abstand der Ski. c, d: quer dazu und Tiefe. e: wie weit quer gerutscht, Uhrzeit, Fahrt, welche Seite den Wall hat */
   vec4 p=mix(a,b,position.y),q=mix(c,d,position.y);float t=q.w*(e.y<30.?tk:1.),ha=p.w+e.x+.34+.3*t;vec4 mv=viewMatrix*vec4(p.xyz,1.);float w=-mv.z,mi=pxw*w*.8,f=max(1.,mi/ha);
   /* nur wenn beide Enden hinter der Kamera liegen: fiele eines allein weg, spannte sich das Stueck quer uebers Bild */if(e.y<30.&&e.y>uhr||e.y>30.&&e.z>=ohne||max(-(viewMatrix*vec4(a.xyz,1.)).z,-(viewMatrix*vec4(b.xyz,1.)).z)<.1){gl_Position=vec4(2.,2.,2.,1.);return;}
   float x=position.x*ha*f;vec3 P=p.xyz+q.xyz*x;P_=P.xy;K_=vec4(x,p.w,.055+e.x+.10*t,t);S_=e.w;
   float sh=texture2D(sha,(P.xy-shb.xy)/shb.zw).r;L_=vec3(dot(normalize(q.xyz),so),sh,pow(1./f,.6)*(1.-smoothstep(neb.x,neb.y*.62,w)));
   mv=viewMatrix*vec4(P,1.);/* das Gelaende ist in der Ferne groeber als die Spur: ein Stueck zum Auge ruecken, am Bild aendert sich die Lage nicht */mv.xyz*=1.-(.05+min(w*.022,7.)+clamp((w-320.)*.014,0.,14.))/max(w,1.);gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`varying vec2 P_;varying vec4 K_;varying vec3 L_;varying float S_;uniform vec4 spm;uniform sampler2D rn;
   vec2 rinne(float x,float r,float E,float seite){float i=1.-smoothstep(r-.03-E*.5,r+.03+E,abs(x)),n=clamp(x/(r+E),-1.,1.),o=(abs(x)-r-.075)/(.075+E*.5);/* x: Licht und Schatten der Waende, y: wie viel dunkler */return vec2(-n*i*1.25+sign(x)*clamp(o,-1.,1.)*exp(-o*o)*.55*(1.+seite*sign(x)),i*min(1.,r/(r+E*.35)));}
   void main(){vec2 m=abs(P_-spm.xy);float nah=spm.w>.5?smoothstep(spm.z-5.,spm.z-1.,max(m.x,m.y)):1.,f=nah*L_.z;if(f<.01)discard;
    float E=max(fwidth(K_.x)*.8,.004),t=K_.w,T=smoothstep(.0,.22,t),n=texture2D(rn,P_/1.9).r*.6+texture2D(rn,P_.yx/.43).r*.4;
    /* flach zwei Schnitte, im tiefen Schnee eine gemeinsame Mulde */vec2 v=mix(rinne(K_.x-K_.y,K_.z*(.8+.4*n),E,S_)+rinne(K_.x+K_.y,K_.z*(1.2-.4*n),E,S_),rinne(K_.x,K_.y+K_.z*(1.+.5*n),E,S_),smoothstep(.07,.17,t));float rau=mix(.75+.5*n,1.,smoothstep(.1,.5,E));
    float l=v.x*L_.x*(.16+1.05*T)*mix(.2,1.,L_.y)*rau,d=min(1.,v.y)*(.05+.20*T)*rau*mix(1.,.55,smoothstep(.2,.5,K_.z))*mix(.55,1.,L_.y);l=l>0.?l*.42:l;
    float g=clamp(l-d,-.60,.18);vec3 k=vec3(1.)+g*(g<0.?vec3(1.08,1.,.86):vec3(1.,.97,.9));gl_FragColor=vec4(mix(vec3(1.),k,f),1.);}`});
 const quad=new THREE.BufferAttribute(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3),ix=new THREE.BufferAttribute(new Uint16Array([0,1,2,1,3,2]),1),G=new THREE.Group();G.name='bleibspur';SZ.add(G);
 /* ein Stueck von bis zu n Abschnitten mit eigener Huellkugel: was nicht im Blick ist, kostet nichts */
 const stueck=n=>{const D=new Float32Array(n*STR),g=new THREE.InstancedBufferGeometry(),I=new THREE.InstancedInterleavedBuffer(D,STR,1);I.setUsage(THREE.DynamicDrawUsage);g.setAttribute('position',quad);g.setIndex(ix);'abcde'.split('').forEach((k,i)=>g.setAttribute(k,new THREE.InterleavedBufferAttribute(I,4,i*4)));g.instanceCount=0;g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),-1);const m=new THREE.Mesh(g,mat);m.renderOrder=1;m.visible=false;G.add(m);
  return{D,g,I,m,n:0,gen:0,box:new THREE.Box3().makeEmpty(),max:n}};
/* ab welcher Fahrt nichts mehr liegt */const grenze=()=>SP.z=='film'?WER.get(FILM.R)??0:1e9;
 const v3=new THREE.Vector3();let zellen=new Map();const key=(i,j)=>i*100003+j;
 /* Abschnitt eintragen: ins Band und in das Verzeichnis der Felder, damit er spaeter gefunden wird */
 const eintrag=(S,n)=>{const D=S.D,o=n*STR,r=1.1+D[o+3]+D[o+16],x0=Math.floor((Math.min(D[o],D[o+4])-r)/Z),x1=Math.floor((Math.max(D[o],D[o+4])+r)/Z),y0=Math.floor((Math.min(D[o+1],D[o+5])-r)/Z),y1=Math.floor((Math.max(D[o+1],D[o+5])+r)/Z);for(let i=x0;i<=x1;i++)for(let j=y0;j<=y1;j++){const k=key(i,j);let L=zellen.get(k);if(!L)zellen.set(k,L=[]);L.push(S,n)}};
 const setz=(S,A,B,quer,zeit,lauf,seite)=>{const o=S.n*STR,D=S.D;/* A, B: x, y, z, halber Abstand, quer x, y, z, Tiefe */D[o]=A[0];D[o+1]=A[1];D[o+2]=A[2];D[o+3]=A[3];D[o+4]=B[0];D[o+5]=B[1];D[o+6]=B[2];D[o+7]=B[3];for(let i=0;i<4;i++){D[o+8+i]=A[4+i];D[o+12+i]=B[4+i]}D[o+16]=quer;D[o+17]=zeit;D[o+18]=lauf;D[o+19]=seite;S.box.expandByPoint(v3.set(A[0],A[1],A[2]));S.box.expandByPoint(v3.set(B[0],B[1],B[2]));eintrag(S,S.n);S.n++;return o};
 const huelle=S=>{S.box.getBoundingSphere(S.g.boundingSphere);S.g.boundingSphere.radius+=2;S.g.instanceCount=S.n;S.m.visible=S.n>0};

 /* ---- eigene Fahrten: ein Ring aus Stuecken, das aelteste wird ueberschrieben ---- */
 let E=[],ei=0,alt=null,lauf=0,berg=null,cm=null;/* Spur im Film: waechst mit der Szene, eigener Ring */const EF={E:[],ei:0,alt:null},WER=new WeakMap();
 const neuesVerzeichnis=()=>{zellen=new Map();for(const S of[...E,...F,...EF.E])for(let i=0;i<S.n;i++)eintrag(S,i)};
 const leerS=S=>{S.n=0;S.box.makeEmpty();S.g.instanceCount=0;S.m.visible=false};
 const vergiss=()=>{for(const S of E)leerS(S);ei=0;alt=null;neuesVerzeichnis()};
 const merk=(...a)=>{const r=ring({E,ei,alt},lauf,...a);ei=r.ei;alt=r.alt},filmMerk=(...a)=>{ring(EF,-1,...a)},filmNeu=()=>{if(!EF.E.some(S=>S.n)&&!EF.alt)return;for(const S of EF.E)leerS(S);EF.ei=0;EF.alt=null;neuesVerzeichnis()};
 function ring(o_,lauf,p,q,halb,tief,quer,seite){let{E,ei,alt}=o_;const zurueck=()=>{o_.ei=ei;o_.alt=alt;return o_};if(!berg)return o_;if(!p){alt=null;return zurueck()}const A=[p[0],p[1],SP.T.hoehe(p[0],p[1]),halb,q[0],q[1],q[2],tief];
  if(!alt){alt=A;return zurueck()}const d=Math.hypot(p[0]-alt[0],p[1]-alt[1]);if(d>8){alt=A;return zurueck()}/* in der Kurve dichter als geradeaus */const k=Math.hypot(q[0]-alt[4],q[1]-alt[5]);if(d<.7||d<2.4&&k<.13&&Math.abs(quer-(alt.q||0))<.08)return o_;
  let S=E[ei];if(!S){S=E[ei]=stueck(N)}if(S.n>=S.max){huelle(S);ei=(ei+1)%EIG;S=E[ei]||(E[ei]=stueck(N));if(S.n){leerS(S);neuesVerzeichnis()}}
  const o=setz(S,alt,A,Math.max(quer,alt.q||0),99,lauf,seite);S.I.addUpdateRange(o,STR);S.I.needsUpdate=true;huelle(S);A.q=quer;alt=A;return zurueck()}

 /* ---- Spuren anderer: Gruppen, die nebeneinander Schwung an Schwung hinunterfahren, dazu einzelne, die queren ---- */
 let F=[],bau=null;const SP_=1.5;
 const frei=(T,x,y)=>!T.hindernis(x,y)&&!T.hindernis(x+1.3,y)&&!T.hindernis(x-1.3,y)&&!T.hindernis(x,y+1.3)&&!T.hindernis(x,y-1.3)&&!(T.pist&&T.pist(x,y)>.12)&&!(T.wald&&T.wald(x,y)>=2)&&T.schnee(x,y)>.1&&T.fels(x,y)<.12;
 /* Mittellinie einer Gruppe: folgt der Falllinie, bis es flach, felsig oder praepariert wird */
 const linie=function*(T,x,y,maxL){const P=[];let fx=0,fy=0,s=0;const g=7;for(;s<maxL;s+=SP_){if((P.length&7)==7)yield;const hx=(T.hoehe(x+g,y)-T.hoehe(x-g,y))/2/g,hy=(T.hoehe(x,y+g)-T.hoehe(x,y-g))/2/g,st=Math.hypot(hx,hy);if(st<.13||st>1.0)break;const ax=-hx/st,ay=-hy/st;if(!P.length){fx=ax;fy=ay}else{fx+=(ax-fx)*.10;fy+=(ay-fy)*.10;const l=Math.hypot(fx,fy)||1;fx/=l;fy/=l}if(!frei(T,x,y))break;P.push([x,y,fx,fy]);x+=fx*SP_;y+=fy*SP_}return P};
 /* Querneigung und Hoehe je Punkt */
 const quert=function*(T,P){for(let i=0;i<P.length;i++){if((i&15)==15)yield;const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,p=P[i],qx=(b[1]-a[1])/l,qy=-(b[0]-a[0])/l,qz=(T.hoehe(p[0]+qx*.4,p[1]+qy*.4)-T.hoehe(p[0]-qx*.4,p[1]-qy*.4))/.8,n=Math.hypot(1,qz);p[2]=T.hoehe(p[0],p[1]);p[4]=qx/n;p[5]=qy/n;p[6]=qz/n}return P};
 /* Querung vom Start oder Lift zum Einstieg: sonst fingen die Spuren mitten im Hang an */
 const zugang=function*(T,sx,sy,x,y,z){const d=Math.hypot(sx-x,sy-y),n=Math.round(d/2.5),P=[];if(T.hoehe(sx,sy)<T.hoehe(x,y)+.04*d)return P;for(let i=0;i<=n;i++){if((i&7)==7)yield;const t=i/n,o=Math.sin(t*3.1416)*d*.10*(z-.5),X=x+(sx-x)*t-(sy-y)/d*o,Y=y+(sy-y)*t+(sx-x)/d*o;if(!frei(T,X,Y))break;P.push([X,Y,0,.15,0,0,0,.14,.03,1])}P.reverse();return yield*quert(T,P)};
 /* einer aus der Gruppe: u Meter neben der Mitte, eigene Schwuenge. A: wie weit er ausholt, L: Laenge eines Doppelschwungs */
 const faehrte=function*(T,M,u,A,L,ph,von,nr){const P=[],z=zuf(nr*7.13+1),z2=zuf(nr*7.13+2);for(let i=von;i<M.length;i++){if((P.length&7)==7)yield;const s=i*SP_,w=6.283*s/L+ph+1.1*Math.sin(s*.017+nr),a=A*(.75+.25*Math.sin(s*.043+nr*2)),/* alle steigen an derselben Stelle ein */ein=sm(0,26,s),o=(u+a*Math.sin(w)+.9*Math.sin(s*.013+nr*3))*ein,m=M[i],x=m[0]+m[3]*o,y=m[1]-m[2]*o;if(!frei(T,x,y))break;P.push([x,y,0,.12+.05*z,0,0,0,.15+.11*Math.abs(Math.sin(w)),.02+.06*Math.abs(Math.sin(w))*z2,Math.sin(w)>0?1:-1])}
  return yield*quert(T,P)};
 const verspuren=function*(T,b){const zahl=b=='frei'?3:2,voll=grob?.6:1,ST=T.starts.map((s,i)=>[s.x,s.y,i]).filter(s=>Number.isFinite(s[0]));if(GEBIET.echt(b))(T.LI||[]).forEach((l,i)=>{if(l.g&&!l.zu)ST.push([l.g[0],l.g[1],40+i])});
  const RAUM=new Map(),nimm=(P,zeit,nr)=>{for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],k=Math.floor(A[0]/900)*1003+Math.floor(A[1]/900);let L=RAUM.get(k);if(!L)RAUM.set(k,L=[]);L.push([A,B,zeit,-2-nr])}};let n=0,m=0;const M=grob?9500:20000;
  for(let r=0;r<zahl&&m<M;r++)for(const[sx,sy,i]of ST){if(m>M)break;if(zuf(i*3.7+r*17.1)>voll+.15)continue;yield;/* ein Stueck neben Start oder Bergstation, wo kein Praeparierter ist */let x=0,y=0,ok=false;for(let v=0;v<9&&!ok;v++){const a=zuf(i*5.3+r*2.9+v*1.7)*6.283,d=18+zuf(i*1.9+r*4.1+v)*(b=='frei'?90:170);x=sx+Math.cos(a)*d;y=sy+Math.sin(a)*d;const h=6,st=Math.hypot(T.hoehe(x+h,y)-T.hoehe(x-h,y),T.hoehe(x,y+h)-T.hoehe(x,y-h))/2/h;ok=st>.22&&st<.8&&frei(T,x,y);yield}if(!ok)continue;
   const nr=i*31+r*7+1,k=1+Math.floor(zuf(nr*1.3)*(grob?3.4:4.6)),A=zuf(nr*2.1)<.14?.3:1.5+1.5*zuf(nr*2.7),L=15+12*zuf(nr*3.3),zeit=8.3+7.4*Math.pow(zuf(nr*4.7),.8),ab=(A<1?3:A*1.5)+2.4*zuf(nr*5.1),MI=yield*linie(T,x,y,160+430*zuf(nr*7.7));if(MI.length*SP_<45)continue;
   let da_=false;for(let j=0;j<k;j++){const u=(j-(k-1)/2)*ab*(.85+.3*zuf(nr+j)),P=yield*faehrte(T,MI,u,A*(.85+.3*zuf(nr*6.1+j)),L*(.94+.12*zuf(nr*8.3+j)),1.1*zuf(nr*9.1+j),0,nr*11+j);if(P.length*SP_<38)continue;if(!da_){da_=true;const Q=yield*zugang(T,sx,sy,x,y,zuf(nr*3.9));nimm(Q,zeit,n++);m+=Q.length}nimm(P,zeit+j*.03,n++);m+=P.length}}
  yield;const neu=[];for(const L of RAUM.values()){const S=stueck(L.length);let i=0;for(const[A,B,ze,la]of L){setz(S,A,B,A[8],ze,la,A[9]);if(!(++i&127))yield}S.I.needsUpdate=true;huelle(S);neu.push(S);yield}F=neu};
 const weg=S=>{G.remove(S.m);S.g.dispose()};

 /* ---- frisch ins Blickfeld gerueckte Felder der Spurkarte bekommen ihre alten Spuren zurueck ---- */
 const druecken=(K,B,BL)=>{if(!berg||!zellen.size)return;const da=new Set(),gr_=grenze();for(let n=0;n<B.length;n+=2){const x0=Math.floor(B[n]*BL/Z),x1=Math.floor((B[n]+1)*BL/Z-1e-6),y0=Math.floor(B[n+1]*BL/Z),y1=Math.floor((B[n+1]+1)*BL/Z-1e-6);for(let i=x0;i<=x1;i++)for(let j=y0;j<=y1;j++){const k=key(i,j);if(da.has(k))continue;da.add(k);const L=zellen.get(k);if(!L)continue;for(let m=0;m<L.length;m+=2){const S=L[m],s=L[m+1],D=S.D,o=s*STR;if(s>=S.n||D[o+17]<30&&D[o+17]>UHR||D[o+17]>30&&D[o+18]>=gr_)continue;/* jeder Abschnitt nur einmal je Durchgang */const id=(S.id||(S.id=++zid))*4096+s;if(da.has(-id))continue;da.add(-id);
    const f=D[o+17]<30?UN.tk.value:1,ta=D[o+11]*f,tb=D[o+15]*f,r=.055+D[o+16],hart=Math.max(ta,tb)<.05,k_=hart?6:1.75,ra=(hart?.012:.03+.09*Math.min(.6,ta)),se=D[o+19];
    for(const v of[-1,1])K.druck([D[o]+D[o+8]*D[o+3]*v,D[o+1]+D[o+9]*D[o+3]*v],ta,[D[o+4]+D[o+12]*D[o+7]*v,D[o+5]+D[o+13]*D[o+7]*v],tb,r,k_,ra,D[o+8]*se*.6,D[o+9]*se*.6,0,0,0,k_)}}}};let zid=0;

 return{merk,filmMerk,filmNeu,druecken,G,mat,get an(){return!!berg},/* neue Fahrt: die alte bleibt liegen */neu(){lauf++;alt=null},vergiss,/* Spuren verschwinden dort, wo der Schnee umgebaut wird. f(x,y): liegt es dort? Eine Uhrzeit nach Betriebsschluss blendet sie ueberall aus */raus(f){for(const S of[...E,...F]){let d=false;for(let i=0;i<S.n;i++){const o=i*STR,D=S.D;if(D[o+17]!=29.9&&(f(D[o],D[o+1])||f(D[o+4],D[o+5]))){D[o+17]=29.9;S.I.addUpdateRange(o,STR);d=true}}if(d)S.I.needsUpdate=true}},get lauf(){return lauf},stand:()=>({eigen:E.reduce((a,S)=>a+S.n,0),fremd:F.reduce((a,S)=>a+S.n,0),stuecke:E.length+F.length,baut:!!bau}),fertig:()=>!bau,
  /* vor jedem Bild. ms: so lange darf an fremden Spuren gebaut werden */takt(ms){const b=SP.T?SP.berg:null;if(b!==berg||b&&this.T!==SP.T){for(const S of F)weg(S);F=[];berg=b;this.T=SP.T;vergiss();cm=NEUS.cm;bau=b?verspuren(SP.T,b):null}const film=SP.z=='film';G.visible=!!b;GRAB.m.visible=SPUR.m.visible=!b;if(!b)return;{const A=AUFN.jetzt;if(A&&!WER.has(A))WER.set(A,lauf)}if(!film&&this.f_)filmNeu();this.f_=film;
   if(NEUS.cm!==cm){if(NEUS.cm>cm+4)vergiss();cm=NEUS.cm}UN.tk.value=cl(.45+NEUS.cm/60,.45,1.9);UN.uhr.value=UHR;/* im Film liegt nur, was er bis dahin gefahren ist. Fruehere Fahrten bleiben, spaetere gab es noch nicht */UN.ohne.value=grenze();UN.neb.value.set(SZ.fog.near,SZ.fog.far);
   if(bau&&!LADER.an){const t=performance.now();while(performance.now()-t<ms){if(bau.next().done){bau=null;break}}}}}})();
