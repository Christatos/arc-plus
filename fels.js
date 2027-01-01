/* ---------- Felsbloecke ----------
   Bruchflaechen statt runder Steine: Koerper aus Schnittebenen, dazu Kerben. Farbe, Risse und Schneehaube rechnet die Grafikkarte je nach Lage und Neuschnee */
const FELS=(()=>{/* genaue Form fuer die Naehe: viele Bruchebenen in drei Groessen, Baenke, Kluefte, Schneehaube */
 const genau=s=>{const g=new THREE.IcosahedronGeometry(1,grob?9:12),p=g.attributes.position,E=[],eb=(n,a,b,t)=>{for(let i=0;i<n;i++){const w=i*2.39996+s*t,z=1-2*(i+.5)/n+(zuf(s+i*t)-.5)*.3,q=Math.sqrt(Math.max(.02,1-z*z));E.push([Math.cos(w)*q,Math.sin(w)*q,z,a+b*zuf(s*t+i*3.7)])}};eb(15,.62,.42,1);eb(30,.86,.22,2.3);for(let i=0;i<4;i++){const w=zuf(s+i*7.7)*6.3,z=.1+.6*zuf(s+i*2.3),q=Math.sqrt(1-z*z);E.push([Math.cos(w)*q,Math.sin(w)*q,z,.44+.2*zuf(s+i*9.1)])}
  const kl=[0,1,2].map(i=>{const w=zuf(s*1.3+i*4.1)*6.3;return[Math.cos(w),Math.sin(w),(zuf(s+i)-.5)*.7,(zuf(s*2+i)-.5)*.7]});
  for(let i=0;i<p.count;i++){const d=nrm([p.getX(i),p.getY(i),p.getZ(i)]);let r=1.3,r2=1.3;for(const e of E){const c=d[0]*e[0]+d[1]*e[1]+d[2]*e[2];if(c>.05){const q=e[3]/c;if(q<r){r2=r;r=q}else if(q<r2)r2=q}}
   /* Kanten leicht abgeschlagen */r-=.035*(1-sm(0,.07,r2-r));r*=1+.13*feld(d[0]*3.1+s,d[1]*3.1+d[2]*2.7)+.08*feld(d[0]*7+d[2]*5,d[1]*7+s)+.03*feld(d[0]*13+d[2]*9,d[1]*13-d[2]*7+s);
   /* schraege Schichten als Absaetze */const t=(d[2]*r+d[0]*.3+s)*2.7+.6*feld(d[0]*3+s,d[1]*3),k=t-Math.floor(t);r*=1-(.03+.06*zuf(Math.floor(t)+s))*sm(.45,.95,k);
   for(const c of kl){const a=Math.abs(d[0]*c[0]+d[1]*c[1]+d[2]*c[2]-c[3]+.12*feld(d[2]*4+s,d[0]*4));r*=1-.1*(1-sm(.0,.1,a))}
   let x=d[0]*r,y=d[1]*r,z=d[2]*r;if(d[2]>.35)z+=.05*sm(.35,.85,d[2])*(1+.8*feld(x*3+s,y*3));p.setXYZ(i,x,y,z)}g.computeVertexNormals();
  /* Normalen ueber gemeinsame Ecken mitteln, sonst haette der Schnee dreieckige Raender */{const N=g.attributes.normal,M_=new Map(),K=new Array(p.count);for(let i=0;i<p.count;i++){const k=K[i]=Math.round(p.getX(i)*4e3)+'_'+Math.round(p.getY(i)*4e3)+'_'+Math.round(p.getZ(i)*4e3),a=M_.get(k);if(a){a[0]+=N.getX(i);a[1]+=N.getY(i);a[2]+=N.getZ(i)}else M_.set(k,[N.getX(i),N.getY(i),N.getZ(i)])}for(let i=0;i<p.count;i++)N.setXYZ(i,...nrm(M_.get(K[i])))}return g};let gen=null,mf=null,mw=null;
 const bau=(s,fein)=>{const g=new THREE.IcosahedronGeometry(1,fein?2:1),p=g.attributes.position,E=[];for(let i=0;i<15;i++){const w=i*2.39996+s,z=1-2*(i+.5)/15+(zuf(s+i)-.5)*.35,q=Math.sqrt(Math.max(.02,1-z*z));E.push([Math.cos(w)*q,Math.sin(w)*q,z,.62+.42*zuf(s+i*3.7)])}
  /* zwei, drei tiefe Schnitte geben Kanten und schiefe Platten */for(let i=0;i<3;i++){const w=zuf(s+i*7.7)*6.3,z=.15+.6*zuf(s+i*2.3),q=Math.sqrt(1-z*z);E.push([Math.cos(w)*q,Math.sin(w)*q,z,.42+.2*zuf(s+i*9.1)])}
  for(let i=0;i<p.count;i++){const d=nrm([p.getX(i),p.getY(i),p.getZ(i)]);let r=1.3;for(const e of E){const c=d[0]*e[0]+d[1]*e[1]+d[2]*e[2];if(c>.05)r=Math.min(r,e[3]/c)}
   if(fein){r*=1+.16*feld(d[0]*3.1+s,d[1]*3.1+d[2]*2.7)+.09*feld(d[0]*7+d[2]*5,d[1]*7+s);const t=(d[2]*r+d[0]*.3+s)*3.2,k=t-Math.floor(t);r*=1-.07*sm(.82,1,k)}p.setXYZ(i,d[0]*r,d[1]*r,d[2]*r)}g.computeVertexNormals();return g};
 const L=new Map(),D=new Map();let m=null;
 return{nah:[3,17,29,41].map(s=>bau(s,true)),fern:[3,17,29,41].map(s=>bau(s,false)),
  /* o liegt je nach Neuschnee tiefer oder hoeher */sinkt(o,k=1){L.set(o,k);o.position.z=-NEUS.senk*k},/* l ist nach deck fallend sortiert: nur zeichnen, was noch herausschaut */deckt(o,l){D.set(o,l);let n=0;while(n<l.length&&(l[n].deck??999)>NEUS.cm)n++;o.count=n},weg(o){L.delete(o);D.delete(o)},stell(){if(this.cm===NEUS.cm)return;this.cm=NEUS.cm;NAHWALD.fotoNeu();for(const[o,k]of L)o.position.z=-NEUS.senk*k;for(const[o,l]of D)this.deckt(o,l)},leer(){L.clear()},
  /* FEIN: eigene Fassung mit Rissen, Koernung und Flechten bis auf wenige Zentimeter *//* kleines Stueck Wand, damit ihr Shader schon beim Laden uebersetzt wird */wandVor(){const g=new THREE.BufferGeometry();for(const[n,k]of[['position',3],['normal',3],['fe',1]])g.setAttribute(n,new THREE.BufferAttribute(new Float32Array(3*k),k));const o=new THREE.Mesh(g,this.wand());o.receiveShadow=true;return o},/* WAND: grosse Flaechen im Gelaende. Runde Normalen aus dem Netz, dazu Schichten, Kluefte und Schnee auf den Absaetzen */wand(){if(!mw){const alt=m;m=null;this.stoff();mw=m;mw.defines={...mw.defines,WAND:1};m=alt}return mw},feinst(){if(!mf){const alt=m;m=null;this.stoff();mf=m;mf.defines={...mf.defines,FEIN:1};m=alt}return mf},genau(){return gen||=[3,17,29,41].map(genau)},
  /* ---- Felsen als Hindernis: dieselbe Form, die man aus der Naehe sieht. tab: Abstand der Oberflaeche von der Mitte je Richtung */
  tab_:[],tab(k){let T=this.tab_[k];if(T)return T;const p=this.genau()[k].attributes.position,n=p.count,X=new Float32Array(n*4);for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),l=Math.hypot(x,y,z)||1;X[i*4]=x/l;X[i*4+1]=y/l;X[i*4+2]=z/l;X[i*4+3]=l}T=this.tab_[k]=new Float32Array(33*17);for(let a=0;a<17;a++)for(let b=0;b<33;b++){const z=a/8-1,q=Math.sqrt(1-z*z),w=b/32*2*Math.PI,x=Math.cos(w)*q,y=Math.sin(w)*q;let m=-2,r=1;for(let i=0;i<n;i++){const d=x*X[i*4]+y*X[i*4+1]+z*X[i*4+2];if(d>m){m=d;r=X[i*4+3]}}T[a*33+b]=r}return T},
  /* Lage eines Blocks am Arlberg: Zeichnung und Hindernis nehmen dieselbe */
  lage(t){if(t.voll)return t.voll;const u=zuf(t.x*1.9),v=zuf(t.y*1.7),q=new THREE.Quaternion().setFromEuler(new THREE.Euler((u-.5)*.6,(v-.5)*.6,t.dreh));return t.voll=new THREE.Matrix4().compose(new THREE.Vector3(t.x,t.y,t.z-t.b*(.02+.22*sm(.45,1.1,t.st))),q,new THREE.Vector3(t.b*(.9+.4*u),t.b*(.85+.3*v),t.b*(t.st>1?1.15:.8+.3*zuf(t.x+t.y))))},
  /* Raster aus allen Bloecken, jeder in allen Feldern, die er beruehrt */
  feld(L){const m=new Map(),D=8;for(const t of L){const e=(t.voll||t.m||this.lage(t)).elements,R=1.12*Math.max(Math.hypot(e[0],e[1],e[2]),Math.hypot(e[4],e[5],e[6]),Math.hypot(e[8],e[9],e[10]))+.3;t.fe_={i:new THREE.Matrix4().fromArray(e).invert().elements,c:[e[12],e[13],e[14]],R,k:t.form??t.art};for(let a=Math.floor((t.x-R)/D);a<=Math.floor((t.x+R)/D);a++)for(let b=Math.floor((t.y-R)/D);b<=Math.floor((t.y+R)/D);b++){const k=a*100003+b;(m.get(k)||m.set(k,[]).get(k)).push(t)}}return(x,y)=>m.get(Math.floor(x/D)*100003+Math.floor(y/D))},
  /* wie tief steckt der Punkt im Block, in Metern. Unter 0: draussen */
  tief(t,p){const f=t.fe_,c=f.c,x=p[0]-c[0],y=p[1]-c[1],z=p[2]-c[2]+NEUS.senk,l=Math.hypot(x,y,z);if(l>f.R)return f.R-l<-1?-9:f.R-l-.5;if(l<1e-4)return f.R*.6;const i=f.i,X=i[0]*x+i[4]*y+i[8]*z,Y=i[1]*x+i[5]*y+i[9]*z,Z=i[2]*x+i[6]*y+i[10]*z,q=Math.hypot(X,Y,Z)||1e-6,a=(Z/q+1)*8,w=(Math.atan2(Y,X)/(2*Math.PI)+1)%1*32,A=Math.min(15,Math.floor(a)),W=Math.min(31,Math.floor(w)),u=a-A,v=w-W,T=this.tab(f.k),o=A*33+W;return l*(((T[o]*(1-v)+T[o+1]*v)*(1-u)+(T[o+33]*(1-v)+T[o+34]*v)*u)/q-1)},
  /* Richtung aus dem Block hinaus */
  aus(t,p){const e=.18,n=[0,1,2].map(i=>{const a=p.slice(),b=p.slice();a[i]-=e;b[i]+=e;return this.tief(t,a)-this.tief(t,b)}),l=Math.hypot(...n);return l>1e-5?n.map(v=>v/l):[0,0,1]},
  /* tiefster Treffer eines Punkts mit Halbmesser r: [Tiefe, Block] */
  stich(T,p,r){const L=T.fb(p[0],p[1]);let b=null,m=0;if(L)for(const t of L){const d=this.tief(t,p)+r;if(d>m){m=d;b=t}}return b&&[m,b]},
  stoff(){if(m)return m;m=new THREE.MeshLambertMaterial({color:'#fff'});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{rn:RAUSCH,nes:NES,sart:SART,sonne:SONNE,kon:KON,gebK:GEBK});s.vertexShader='#if defined(FEIN)||defined(WAND)\nvarying vec3 vN2_;\n#endif\n#ifdef WAND\nattribute float fe;varying float vF_;\n#endif\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 #ifdef WAND
 vF_=fe;
 #endif
 #if defined(FEIN)||defined(WAND)
 vN2_=normal;
 #ifdef USE_INSTANCING
 vN2_=mat3(instanceMatrix)*normal;
 #endif
 #endif`);s.fragmentShader='#if defined(FEIN)||defined(WAND)\nvarying vec3 vN2_;\n#endif\n#ifdef WAND\nvarying float vF_;\n#endif\nuniform vec3 sonne;uniform float kon;uniform sampler2D rn;uniform float nes,sart;vec3 fn_;float fs_;uniform vec4 gebK[8];\nvec3 gk_(vec2 p_){vec3 r_=vec3(0.);if(gebK[0].w>.5)for(int i=0;i<8;i++){vec4 g_=gebK[i];if(g_.z<1.)continue;float q_=1.-smoothstep(.72,1.05,distance(p_,g_.xy)/g_.z);if(g_.w>1.5)r_.y=max(r_.y,q_);else r_.x=max(r_.x,q_);}return r_;}\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {/* Flaechennormale aus der Lage im Raum: scharfe Kanten ohne eigene Eckpunkte */fn_=normalize(cross(dFdx(vP_),dFdy(vP_)));if(dot(fn_,cameraPosition-vP_)<0.)fn_=-fn_;float ds_=distance(cameraPosition,vP_),na_=1.-smoothstep(14.,70.,ds_);
  vec3 an_=abs(fn_);an_/=an_.x+an_.y+an_.z;
  #define FR(S) (texture2D(rn,vP_.yz/S)*an_.x+texture2D(rn,vP_.xz/S)*an_.y+texture2D(rn,vP_.xy/S)*an_.z)
  vec4 a_=FR(6.3),b_=FR(1.7),d_=FR(.52);float zz=vP_.z+vP_.x*.23-vP_.y*.15+(a_.r-.5)*1.4;vec4 t_=texture2D(rn,vec2(zz/5.2,.3));
  float v_=clamp(.5+(a_.r-.5)*1.2+(t_.r-.5)*.8+(b_.r-.5)*.7+(d_.r-.5)*.6*na_,0.,1.);
  float kalk=clamp(smoothstep(.36,.64,texture2D(rn,vP_.xy/5900.+.21).r)*.5+sart*smoothstep(-900.,4200.,vP_.y)*.62+(1.-sart)*.2,0.,1.);
  vec3 fa=mix(mix(vec3(.10,.096,.10),vec3(.29,.265,.24),v_),mix(vec3(.21,.20,.19),vec3(.50,.465,.415),v_),kalk);{/* Gebiete mit eigenem Gestein: rötlicher Dolomit, blaues Gletschereis (gebK, siehe welt.js) */vec3 gk=gk_(vP_.xy);fa=mix(fa,mix(vec3(.25,.175,.135),vec3(.62,.455,.36),v_),gk.x*.85);fa=mix(fa,mix(vec3(.05,.24,.38),vec3(.55,.80,.90),v_),gk.y*.92);}
  fa*=1.-.55*(1.-smoothstep(0.,.045,abs(b_.r-.5)))*(.4+.6*na_);fa*=1.-.35*(1.-smoothstep(0.,.07,abs(d_.r-.5)))*na_;fa*=1.-.3*smoothstep(.42,.34,t_.r);
  #ifdef FEIN
  float nn_=1.-smoothstep(5.,26.,ds_);vec4 e_=FR(.19),g_=FR(.067);float zf=vP_.z*1.9+vP_.x*.5-vP_.y*.3+(b_.r-.5)*.9;vec4 u_=texture2D(rn,vec2(zf/1.4,.7));
  fa*=1.+((e_.r-.5)*.75+(g_.r-.5)*.6)*nn_;fa*=1.-.5*(1.-smoothstep(0.,.035,abs(e_.r-.5)))*nn_*smoothstep(.45,.6,b_.g);fa*=1.-.38*smoothstep(.44,.36,u_.r);
  fa=mix(fa,fa*vec3(1.5,.98,.62),smoothstep(.58,.7,a_.b)*.45);/* helle Kristalle im Gestein */fa+=vec3(.16)*smoothstep(.93,.97,g_.a)*nn_;
  fa=mix(fa,vec3(.42,.43,.36),smoothstep(.62,.66,b_.b*.6+e_.r*.4)*.55*nn_);
  #endif
  if(sart<.5)fa*=mix(vec3(1.5,1.47,1.4),vec3(1.9,1.55,1.1),smoothstep(.55,.72,a_.b)*.6);/* am freien Berg heller, passend zu den Waenden */
  /* gelbgruene und rostige Flechten */fa=mix(fa,vec3(.30,.27,.10),smoothstep(.62,.72,a_.g*.5+b_.r*.5)*.45*na_);
  vec3 sn_=fn_;
  #ifdef FEIN
  sn_=normalize(mix(fn_,normalize(vN2_),.94));
  #endif
  #ifdef WAND
  vec3 wn_=normalize(vN2_);sn_=normalize(mix(fn_,wn_,.72));
  #endif
  fs_=smoothstep(.60,.74,sn_.z+(b_.r-.5)*.45+(d_.r-.5)*.2*na_+nes*(nes>0.?.32:.26));
  #ifdef WAND
  fs_=max(fs_,smoothstep(.36,.53,sn_.z+(b_.r-.5)*.55+(a_.r-.5)*.5+nes*.2));
  #endif
  diffuseColor.rgb=mix(fa,vec3(.90,.925,.955),fs_);
  fn_=normalize(fn_-(1.-fs_)*vec3((b_.g-.5)*.8+(d_.g-.5)*.8*na_,(b_.b-.5)*.8+(d_.b-.5)*.8*na_,(a_.g-.5)*.5));
  #ifdef WAND
  {/* Baenke: schmale dunkle Fugen entlang der Schichten, dazwischen glattere Platten. Kluefte senkrecht dazu */
   float zs=vP_.z*1.02+vP_.x*.22-vP_.y*.14+(a_.r-.5)*2.6,f1_=abs(fract(zs/1.9+(b_.r-.5)*.5)-.5),f2_=abs(fract(zs/.62+(d_.r-.5)*.6)-.5);
   float k_=smoothstep(.0,.055,abs(b_.r*.6+a_.g*.4-.5)),fu_=smoothstep(.02,.14,f1_)*mix(1.,smoothstep(.02,.2,f2_),.6*na_);
   vec3 fr=fa*(.62+.38*fu_)*(.72+.28*k_)*(.86+.28*smoothstep(.2,.8,v_));fs_*=(.82+.18*fu_)*mix(1.,max(smoothstep(.70,.86,sn_.z+(b_.r-.5)*.3),.9*smoothstep(.36,.53,sn_.z+(b_.r-.5)*.55+(a_.r-.5)*.5)),vF_);
   diffuseColor.rgb=mix(fr,vec3(.86,.89,.93)*(.95+.10*(b_.r-.5)+.06*(d_.r-.5)*na_),fs_);
   vec3 g1_=vec3((a_.g-.5)*.9+(b_.g-.5)*1.0+(d_.g-.5)*.9*na_,(a_.b-.5)*.9+(b_.b-.5)*1.0+(d_.b-.5)*.9*na_,(b_.g-b_.b)*.5+(.5-fu_)*.35);
   fn_=normalize(mix(fn_,wn_,.66)-g1_*mix(1.,.28,fs_));}
  #endif
  #ifdef FEIN
  fn_=normalize(fn_-(1.-fs_*.75)*nn_*vec3((e_.g-.5)*1.1+(g_.g-.5)*.8,(e_.b-.5)*1.1+(g_.b-.5)*.8,(e_.g-.5)*.6));fn_=normalize(mix(fn_,normalize(vN2_)-(1.-fs_*.75)*vec3((b_.g-.5)*.9+(d_.g-.5)*.9*na_+(e_.g-.5)*1.1*nn_,(b_.b-.5)*.9+(d_.b-.5)*.9*na_+(e_.b-.5)*1.1*nn_,(d_.g-.5)*.5),.62));
  #endif
  }`).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n normal=normalize((viewMatrix*vec4(fn_,0.)).xyz);').replace('#include <aomap_fragment>','#include <aomap_fragment>\n#ifdef WAND\n{float fels_=1.-fs_;vec3 N0=normalize(vN2_);'+RELIEF_+'}\n#endif')};return schattig(m)}}})();
