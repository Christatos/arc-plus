'use strict';
/* ---------- Fahrstil: eigener Hang zum Anschauen ----------
   Ein erfundener, frisch gewalzter Hang mit eigenem Himmel, unabhaengig vom geladenen Berg. Dort faehrt eine eigene Figur ohne Ende bergab,
   dahinter bleiben Spur und Standbilder des ganzen Schwungs stehen. Offen ist er im Menue unter "Mein Fahrer, Fahrstil" und in der Pause:
   die echte Fahrt steht unterdessen still und wird nicht angefasst, "Weiterfahren" setzt sie genau dort fort */
const STUDIO=window.STUDIO=(()=>{
const NE=.34,V=STIL.V,N_=nrm([0,NE,1]),TAL=nrm([0,1,-NE]),OBEN=52,UNTEN=70,LI=nrm([.75,.42,.58]);/* Richtung zur Sonne */
let S=null,C=null,T=null,F=null,fig=null,fk='',offen=false,an_=false,bd=null,sp=null,st=null,sky=null,baum=null,env=null,so=null,mi=null,fang=null,skel=null,C2=null,sig='',brS='',t_=0,neuAn=true;
const G=[],K={},cam={};let dreh=0,rest=0,letztP=null,phasenT=0;
/* hinter der Kuppe und weit unten faellt der Hang weg, so hat er oben und unten eine Kante */
const biege=w=>{const a=Math.max(-w-OBEN,0),b=Math.max(w-UNTEN,0);return -.010*a*a-.0042*b*b},
 BIEGE=`uniform vec3 mi;float biege_(float w){float a=max(-w-${OBEN}.,0.),b=max(w-${UNTEN}.,0.);return -.010*a*a-.0042*b*b;}float steig_(float w){float a=max(-w-${OBEN}.,0.),b=max(w-${UNTEN}.,0.);return .020*a-.0084*b;}\n`;
/* ---- Szene ---- */
function szene(){/* der Nebel ueber unentdecktem Gelaende gilt hier nicht */if(window.NEBEL){const v=NEBEL.vorBild;NEBEL.vorBild=function(c){if(c===C){BILD.nebel.nebA.value=0;return}return v.call(this,c)}}
 S=new THREE.Scene();C=new THREE.PerspectiveCamera(20,1,.3,900);C.up.set(0,0,1);C2=new THREE.PerspectiveCamera(10,1,1,200);C2.up.set(0,0,1);S.fog=new THREE.Fog('#c0d8ef',60,560);mi={value:new THREE.Vector3(0,0,NE)};
 const L=new THREE.Vector3(...LI),grau=x=>new THREE.Color(x);
 /* dieselbe Art und Zahl von Lichtern wie am Berg: so passen die fertigen Shader der Figur, und beim Oeffnen stockt nichts */
 const hi=new THREE.HemisphereLight('#b4d0ff','#ffffff',.62);so=new THREE.DirectionalLight('#fffaf5',4.3);hi.groundColor.copy(grau('#8fabd0')).multiplyScalar(.75).add(grau('#fffaf5').multiplyScalar(4.3*.56*.62));
 so.castShadow=true;so.shadow.mapSize.set(1024,1024);{const k=so.shadow.camera;k.left=k.bottom=-2.4;k.right=k.top=2.4;k.near=1;k.far=60}so.shadow.bias=-.0004;so.shadow.normalBias=.02;so.up.set(0,0,1);
 const zwei=new THREE.DirectionalLight('#000',1);zwei.castShadow=true;zwei.shadow.mapSize.set(16,16);zwei.position.set(0,0,-900);zwei.target.position.set(0,0,-950);{const k=zwei.shadow.camera;k.left=k.bottom=-1;k.right=k.top=1;k.near=1;k.far=9}zwei.shadow.autoUpdate=false;zwei.shadow.needsUpdate=true;S.add(hi,so,so.target,zwei,zwei.target);S.userData.zwei=zwei;
 /* Himmel mit drei Reihen erfundener Gipfel. Bergauf ragen sie hoeher hinter der Kuppe auf */
 const F_=x=>new THREE.Color(x);sky=new THREE.Mesh(new THREE.SphereGeometry(700,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,depthTest:false,fog:false,uniforms:{rn:RAUSCH,so:{value:L},oben:{value:F_('#1f60b4')},unten:{value:F_('#b3d3ef')},warm:{value:F_('#fff0d2')},dunst:{value:F_('#c0d8ef')}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform sampler2D rn;uniform vec3 so,oben,unten,warm,dunst;
 float w_(vec2 p){return texture2D(rn,p).r*.5+texture2D(rn,p*2.13+.31).r*.27+texture2D(rn,p*4.7+.7).r*.15+texture2D(rn,p*10.3).r*.08;}
 /* Grat: 0 bis 1, a Himmelsrichtung 0 bis 1 */
 float grat_(float a,float s){float n=0.,k=.5,f=3.;for(int i=0;i<6;i++){float x=textureLod(rn,vec2(a*f+s*.37,s*.61+float(i)*.173),0.).r;n+=k*max(0.,1.-abs(x*2.-1.)*2.4);k*=.5;f=floor(f*2.1);}return n;}
 void main(){vec3 e=normalize(d);float ey_=e.y/max(length(e.xy),1e-3),auf=smoothstep(.15,-.75,ey_),/* 1 bergauf. Bergab schaut man ins Tal, dort liegt alles tiefer */g=asin(clamp(e.z,-1.,1.))*57.296+15.*smoothstep(-.35,.9,ey_),h=clamp(sin(g/57.296),0.,1.),s=max(dot(e,so),0.);vec3 c=mix(unten,oben,1.-exp(-h*3.2));c=mix(c,unten*1.10,exp(-h*15.)*.6);c+=warm*(pow(s,6.)*.10+pow(s,40.)*.25);
  vec2 q=e.xy/(h+.16);float n=w_(vec2(q.x*.045+q.y*.03,q.y*.12-q.x*.05)+.11),m=w_(q*.021+.17);float k=smoothstep(.50,.82,n*.62+m*.52)*smoothstep(.04,.25,h);c=mix(c,unten*1.55,k*.45);
  float a=atan(e.x,e.y)/6.2832+.5,li=sign(so.y*e.x-so.x*e.y);
  for(int i=0;i<3;i++){float fi=float(i),r=mix(3.2-fi*1.3,13.6-fi*2.0,auf)+grat_(a,3.+fi*2.3)*mix(4.6-fi*.9,7.5-fi*1.4,auf);
   if(g<r+.05){/* Flanken: Licht- und Schattenseite aus dem Gefaelle des Rauschens, unter dem Grat Fels */vec2 u=vec2(a*(14.-fi*2.5),(r-g)*(.040-.006*fi)+fi*.4);u+=(textureLod(rn,u*.5+.3,0.).rg-.5)*vec2(.09,.05);vec4 t=textureLod(rn,u,0.),t2=textureLod(rn,u*2.3+.3,1.);
    float lit=smoothstep(-.12,.16,((t.g-.5)*1.0+(t.b-.5)*.35+(t2.g-.5)*.5)*-li),fels=smoothstep(.47,.64,t.r*.6+t2.r*.4+.06*exp(-(r-g)*.8))*smoothstep(8.,1.,r-g);
    vec3 z=mix(mix(vec3(.23,.35,.56),vec3(.86,.85,.82),lit),mix(vec3(.08,.11,.17),vec3(.25,.24,.24),lit),fels*.8);z=mix(z,dunst*.95,mix(.36,.10,fi*.5)+.42*smoothstep(.5,9.,r-g));c=mix(c,z,smoothstep(.05,-.03,g-r));}}
  if(g<1.5)c=mix(c,mix(dunst*.86,vec3(.20,.31,.45),smoothstep(-1.,-16.,g)*.6),smoothstep(1.5,-2.5,g));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}));sky.frustumCulled=false;sky.renderOrder=-9;S.add(sky);
 /* Schnee: gewalzte Rillen den Hang hinunter, Bahnen mit Naht, am Rand unberuehrt. Alles haengt am Ort, darum zieht es beim Fahren vorbei */
 /* zwischen -13 und 13 ganz eben, dort faehrt er */const xs=[-120,-60,-38,-26,-18,-13,13,18,26,38,60,120],ys=[];for(let y=-104;y<=190;y+=y<-48||y>66?4:14)ys.push(y);const g=new THREE.BufferGeometry(),P=[],I=[];for(const y of ys)for(const x of xs)P.push(x,y,0);for(let j=0;j<ys.length-1;j++)for(let i=0;i<xs.length-1;i++){const o=j*xs.length+i;I.push(o,o+1,o+xs.length,o+1,o+xs.length+1,o+xs.length)}g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(P.map((_,i)=>i%3==2?1:0),3));g.setIndex(I);
 const bm=new THREE.MeshLambertMaterial();bm.defines={...bm.defines,SCHNEE_:1};bm.onBeforeCompile=s=>{Object.assign(s.uniforms,{mi,rn:RAUSCH,sonne:{value:L}});s.vertexShader=BIEGE+'varying vec3 vP_,vN_;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(vec3(0.,mi.z-steig_(position.y),1.));vN_=objectNormal;').replace('#include <begin_vertex>','vec3 transformed=vec3(position.x,position.y+mi.y,-mi.z*(position.y+mi.y)+biege_(position.y));{float r_=max(abs(position.x)-13.,0.);transformed.z+=r_*.10+r_*r_*.0016;}vP_=transformed;');
  s.fragmentShader='varying vec3 vP_,vN_;uniform sampler2D rn;uniform vec3 sonne;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec2 p_=vP_.xy;float di_=distance(cameraPosition,vP_),fw_=length(fwidth(p_))*.7;vec4 g_=texture2D(rn,p_/46.),m_=texture2D(rn,vec2(p_.x*.94-p_.y*.34,(p_.x*.34+p_.y*.94)*.36)/7.5),f_=texture2D(rn,p_.yx/1.9);
  float tief_=smoothstep(9.6,10.8,abs(p_.x)+(m_.r-.5)*2.4+(g_.r-.5)*3.),r1_=1.-smoothstep(.006,.075,fw_),r2_=1.-smoothstep(.10,.5,fw_),nah_=1.-smoothstep(12.,60.,di_);
  float b_=p_.x/5.4+.5,q_=fract(b_)*5.4,na_=min(q_,5.4-q_),wu_=exp(-na_*na_*90.),ph_=p_.x*52.36+(g_.r-.5)*1.5;
  vec2 sl_=(g_.gb-.5)*mix(.16,.42,tief_)+(m_.gb-.5)*vec2(1.,.5)*mix(.10,.55,tief_)+(f_.gb-.5)*mix(.07,.22,tief_)*nah_;sl_.x+=(cos(ph_)*.055*r1_+(q_<2.7?1.:-1.)*wu_*.07*r2_)*(1.-tief_);
  vec3 nW_=normalize(normalize(vN_)+vec3(-sl_,0.));float ne_=dot(nW_,sonne)-dot(normalize(vN_),sonne);
  diffuseColor.rgb*=vec3(.93,.942,.955)*(1.+(sin(ph_)*.022*r1_-wu_*.02*r2_+(mod(floor(b_),2.)<.5?.018:-.018))*(1.-tief_)+(m_.r-.5)*.10*mix(.5,1.,tief_)+(g_.r-.5)*.09);diffuseColor.rgb*=exp(clamp(ne_*1.5,-.8,.22)*vec3(1.12,1.,.82));`)
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n normal=normalize((viewMatrix*vec4(nW_,0.)).xyz);')};bm.customProgramCacheKey=()=>'studioschnee';
 bd=new THREE.Mesh(g,bm);bd.frustumCulled=false;bd.receiveShadow=true;bd.renderOrder=-8;S.add(bd);
 baeume();spur();spray();
 fang=new THREE.Mesh(new THREE.PlaneGeometry(9,9),new THREE.ShadowMaterial({color:'#1a355f',opacity:.42,fog:false}));fang.receiveShadow=true;fang.visible=false;fang.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(...N_));S.add(fang);
 /* Himmel und Schnee spiegeln sich in Helm, Brille und Ski */{const Z=new THREE.Scene(),k=sky.clone();k.geometry=new THREE.SphereGeometry(20,24,16);const b=new THREE.Mesh(new THREE.CircleGeometry(19,24),new THREE.MeshBasicMaterial({color:grau('#dfe9f4').multiplyScalar(1.0),toneMapped:false,side:THREE.DoubleSide}));b.position.z=-1.2;Z.add(k,b);env=UMGEB.bild(Z);S.environment=env.texture;k.geometry.dispose()}}
/* ---- Fichten am Rand: ein Netz, viele Plaetze. Wer hinten hinausfaellt, kommt unten wieder herein ---- */
function baeume(){const P=[],C_=[],N=[],I=[],n=grob?11:13,ET=grob?10:12;let sd=5;const z=()=>zuf(sd+=1.7);
 /* je Etage drei Ringe: innen dunkel, darueber Schnee, aussen haengen gruene Zweigspitzen heraus */
 for(let e=0;e<ET;e++){const y=e/ET,z0=.05+y*.86,h=.19-y*.05,r=.18*(1-y*.93)*(.92+.16*z())+.010,o=P.length/3,R=n*2;for(let j=0;j<2;j++)for(let i=0;i<R;i++){const a=(i+e*.7)/n*Math.PI,l=j?i%2?1:.66+.10*z():.50,q=r*l*(.9+.2*z()),s=j?.16*z()*z():.08+.62*z()*z();P.push(Math.sin(a)*q,Math.cos(a)*q,j?z0-(i%2?.030:.004)*(1+.7*z()):z0+h*.42);C_.push(mix(.022,.80,s),mix(.046,.84,s),mix(.030,.91,s));N.push(Math.sin(a)*.86,Math.cos(a)*.86,j?.30:.55)}
  P.push(0,0,z0+h);C_.push(...(e>ET-2?[.66,.71,.80]:[.022,.04,.028]));N.push(0,0,1);for(let i=0;i<R;i++){const k=(i+1)%R;I.push(o+i,o+k,o+R*2,o+R+i,o+k,o+i,o+R+i,o+R+k,o+k)}}
 {const o=P.length/3;for(let i=0;i<5;i++)for(const y of[-.03,.16]){const a=i/5*2*Math.PI;P.push(Math.sin(a)*.014,Math.cos(a)*.014,y);C_.push(.05,.036,.028);N.push(Math.sin(a),Math.cos(a),0)}for(let i=0;i<5;i++){const a=o+i*2,b=o+((i+1)%5)*2;I.push(a,a+1,b,b,a+1,b+1)}}
 const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C_,3));g.setIndex(I);
 const n_=grob?74:120,A=new Float32Array(n_*4);for(let i=0;i<n_;i++){const s=i%2?1:-1,u=z();A.set([s*(14.5+34*u*u+2.5*z()),(i+.8*z())*180/n_,(7+8*z())*(1+.25*u),z()*6.28],i*4)}g.setAttribute('ba',new THREE.InstancedBufferAttribute(A,4));g.instanceCount=n_;
 const LAGE=`attribute vec4 ba;vec3 baum_(vec3 p,out vec3 fu){float w=mod(ba.y-mi.y+96.,180.)-96.,c=cos(ba.w),s=sin(ba.w),r=max(abs(ba.x)-13.,0.);fu=vec3(ba.x,mi.y+w,-mi.z*(mi.y+w)+biege_(w)+r*.10+r*r*.0016-.1);return fu+vec3(mat2(c,s,-s,c)*p.xy*ba.z,p.z*ba.z);}\n`;
 const m=new THREE.MeshLambertMaterial({vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.mi=mi;s.vertexShader=BIEGE+LAGE+s.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(vec3(mat2(cos(ba.w),sin(ba.w),-sin(ba.w),cos(ba.w))*normal.xy,normal.z));').replace('#include <begin_vertex>','vec3 fu_;vec3 transformed=baum_(position,fu_);')};m.customProgramCacheKey=()=>'studiobaum';
 baum=new THREE.Mesh(g,m);baum.frustumCulled=false;baum.renderOrder=-4;S.add(baum);
 /* ihr Schatten: dasselbe Netz, laengs der Sonne auf den Hang gelegt. Es zaehlt immer der dunklere Wert, so entstehen keine Flecken */
 const sm=new THREE.MeshBasicMaterial({color:new THREE.Color(.235,.345,.56),side:THREE.DoubleSide,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.MinEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8});sm.onBeforeCompile=s=>{Object.assign(s.uniforms,{mi,li_:{value:new THREE.Vector3(...LI)}});s.vertexShader=BIEGE+LAGE+'uniform vec3 li_;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 fu_;vec3 transformed=baum_(position,fu_);{vec3 n_=normalize(vec3(-sign(ba.x)*.13,mi.z,1.));transformed-=li_*(dot(transformed-fu_,n_)/dot(li_,n_));transformed+=n_*.08;}')};sm.customProgramCacheKey=()=>'studioschatten';
 const x=new THREE.Mesh(g,sm);x.frustumCulled=false;x.renderOrder=-7;S.add(x)}
/* ---- Spur: je Ski ein Band mit aufgeworfenen Raendern. Gleitet er sauber, ist es schmal, rutscht er, wird es so breit wie der quer gestellte Ski ---- */
function spur(){const N=grob?420:640,Q=8,g=new THREE.BufferGeometry(),X=N*Q*2*2,pos=new Float32Array(X*3),nor=new Float32Array(X*3),col=new Float32Array(X*4),idx=[];for(let i=0;i<N*2;i++)for(let j=0;j<Q-1;j++){const o=i*Q*2+j;idx.push(o,o+1,o+Q,o+1,o+Q+1,o+Q)}
 for(const[n,a,k]of[['position',pos,3],['normal',nor,3],['color',col,4]]){const b=new THREE.BufferAttribute(a,k);b.setUsage(THREE.DynamicDrawUsage);g.setAttribute(n,b)}g.setIndex(idx);
 const m=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,depthWrite:false,blending:THREE.CustomBlending,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6});m.defines={...m.defines,SCHNEE_:1};m.onBeforeCompile=s=>{s.uniforms.mi=mi;s.vertexShader=BIEGE+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;transformed.z+=biege_(position.y-mi.y);')};m.customProgramCacheKey=()=>'studiospur';
 const x=new THREE.Mesh(g,m);x.frustumCulled=false;x.receiveShadow=true;x.renderOrder=-6;S.add(x);
 /* Querschnitt: Lage, Neigung der Normalen, Helligkeit, Deckung */const P=[[-1.7,-.05,1,0],[-1.18,-.42,1.05,.9],[-.92,.55,.78,1],[-.35,.10,.74,1],[.35,-.10,.74,1],[.92,-.55,.78,1],[1.18,.42,1.05,.9],[1.7,.05,1,0]];
 const reihe=(o,z)=>{const[c,q,b,k]=z;for(let j=0;j<Q;j++){const[l,ne,he,de]=P[j],r=.75+.5*feld(c[0]*3+j*7,c[1]*2.3),w=l*b+(Math.abs(l)>1?Math.sign(l)*.045*r:0),i=o+j,X_=c[0]+q[0]*w,Y=c[1]+q[1]*w;pos[i*3]=X_;pos[i*3+1]=Y;pos[i*3+2]=-NE*Y+.004;const v=nrm(add(N_,mul(q,ne*(.45+.55*k))));nor[i*3]=v[0];nor[i*3+1]=v[1];nor[i*3+2]=v[2];const h=1-(1-he)*(.5+.5*k);col[i*4]=.92*h**1.3;col[i*4+1]=.935*h**1.1;col[i*4+2]=.952*h**.85;col[i*4+3]=de*k}};
 sp={m:x,i:{L:0,R:0},a:{L:null,R:null},leer(){pos.fill(0);col.fill(0);this.a.L=this.a.R=null;for(const a in g.attributes)g.attributes[a].needsUpdate=true},
  zieh(k,z){const a=this.a[k];if(!z){this.a[k]=null;return}if(!a){this.a[k]=z;return}const d=Math.hypot(z[0][0]-a[0][0],z[0][1]-a[0][1]);if(d>4){this.a[k]=z;return}if(d<.02)return;const o=(this.i[k]+(k=='L'?0:N))*Q*2;reihe(o,a);reihe(o+Q,z);if(d>.24){this.a[k]=z;this.i[k]=(this.i[k]+1)%N}for(const n in g.attributes)g.attributes[n].needsUpdate=true}}}
/* ---- Schnee, der von der Kante spritzt: dieselbe Zeichnung wie am Berg, eigene Teilchen ---- */
function spray(){const n=grob?260:520,s=staubNetz(n);SZ.remove(s.m);const u=s.m.material.uniforms,eins=weiss();s.m.material.uniforms={...u,sha:{value:eins},shb:{value:new THREE.Vector4(-1e5,1e5,2e5,2e5)},ls:{value:new THREE.Vector3()},so:{value:new THREE.Color('#fffaf5')},sch:{value:new THREE.Color('#d9e7ff')},sk:{value:eins},sm:{value:new THREE.Matrix4()},skA:{value:0},vr:{value:new THREE.Vector3()},h:{value:600},...LAMPE_()};
 const a=s.g.attributes,v=new Float32Array(n*3),l=new Float32Array(n),L=new Float32Array(n),g0=new Float32Array(n),dk=new Float32Array(n),de=new Float32Array(n),wa=new Float32Array(n);let i=0;s.m.renderOrder=3;S.add(s.m);
 st={m:s.m,u:s.m.material.uniforms,leer(){l.fill(0);s.al.fill(0);a.al.needsUpdate=true},neu(p,q,leb,gr,k,d,w,ty=0){i=(i+1)%n;s.pos.set(p,i*3);v.set(q,i*3);l[i]=L[i]=leb;g0[i]=gr;dk[i]=k;de[i]=d;wa[i]=w;a.ty.array[i]=ty},
  weiter(dt){for(let j=0;j<n;j++){if(l[j]<=0){s.al[j]=0;continue}l[j]-=dt;const o=j*3,e=Math.exp(-dk[j]*dt);v[o]*=e;v[o+1]*=e;v[o+2]=v[o+2]*e-(a.ty.array[j]?9.81:3.2)*dt;for(let q=0;q<3;q++)s.pos[o+q]+=v[o+q]*dt;const b=-NE*s.pos[o+1]+.02;if(s.pos[o+2]<b){s.pos[o+2]=b;v[o+2]=0;if(a.ty.array[j])l[j]=0}const x=Math.max(0,l[j]/L[j]);s.al[j]=de[j]*Math.min(1,x*1.7)*Math.min(1,(1-x)*9);s.gr[j]=g0[j]*(1+wa[j]*(1-x));a.ve.array[o]=v[o];a.ve.array[o+1]=v[o+1];a.ve.array[o+2]=v[o+2]}for(const k of['position','al','gr','ty','ve'])a[k].needsUpdate=true}}}
/* ---- Gelenke und Achsen, durch die Kleidung hindurch zu sehen: Knochen hell, Schulterachse orange, Hueftachse blau ---- */
function skelett(o,W){if(!skel){skel={g:new THREE.Group(),n:[]};const s=new THREE.CylinderGeometry(1,1,1,10);s.rotateX(Math.PI/2);const ku=new THREE.SphereGeometry(1,14,10),M=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthTest:false,depthWrite:false,fog:false,toneMapped:false}),m={k:M('#ffffff',.5),j:M('#10233c',.62),s:M('#ff6a00',.72),h:M('#1f6fff',.72)};skel.neu=(a,c)=>{const x=new THREE.Mesh(a?ku:s,m[c]);x.matrixAutoUpdate=false;x.frustumCulled=false;x.renderOrder=c=='k'?900:c=='j'?901:902;skel.g.add(x);skel.n.push(x);return x};skel.g.matrixAutoUpdate=false;S.add(skel.g)}
 skel.g.visible=true;let i=0;const teil=(a,c)=>{let x=skel.n[i];if(!x)x=skel.neu(a,c);i++;return x},stab=(p,q,c,r)=>{const x=teil(0,c),a=W(p),b=W(q),d=sub(b,a),n=nrm(d),u=nrm(crs(n,Math.abs(n[2])<.9?[0,0,1]:[1,0,0])),v=crs(n,u),m=mul(add(a,b),.5);x.matrix.set(u[0]*r,v[0]*r,d[0],m[0],u[1]*r,v[1]*r,d[1],m[1],u[2]*r,v[2]*r,d[2],m[2],0,0,0,1);x.matrixWorldNeedsUpdate=true},kugel=(p,c,r)=>{const x=teil(1,c),a=W(p);x.matrix.set(r,0,0,a[0],0,r,0,a[1],0,0,r,a[2],0,0,0,1);x.matrixWorldNeedsUpdate=true},achse=(l,r,c)=>{const n=nrm(sub(r,l));stab(sub(l,mul(n,.16)),add(r,mul(n,.16)),c,.009);kugel(l,c,.024);kugel(r,c,.024)};
 const w_=[...o.sp,o.neck,o.head];for(let k=1;k<w_.length;k++)stab(w_[k-1],w_[k],'k',.010);for(const p of w_.slice(1))kugel(p,'j',.015);
 for(const k of'LR'){const a=o.arm[k],l=(o.beine||o.leg)[k];stab(o.neck,a.sh,'k',.008);stab(a.sh,a.el,'k',.012);stab(a.el,a.wr,'k',.010);stab(o.hip[k],l.kn,'k',.014);stab(l.kn,l.ank,'k',.012);for(const p of[a.el,a.wr,l.kn,l.ank])kugel(p,'j',.020)}
 achse(o.arm.L.sh,o.arm.R.sh,'s');achse(o.hip.L,o.hip.R,'h');const w=(a,b)=>{const d=sub(b,a);return[Math.atan2(d[2],Math.hypot(d[0],d[1]))*57.3,Math.atan2(d[1],d[0])*57.3].map(x=>Math.round(Math.abs(x)))};V.w=[w(o.arm.L.sh,o.arm.R.sh),w(o.hip.L,o.hip.R)]}
/* ---- Fahrt und Figur ---- */
/* Ski oder Snowboard: in der Pause das, womit er faehrt, im Menue nach Wahl */
const brett=()=>SP.z!='menu'&&SP.F?!!SP.F.brett:V.sp??BRETT.w.sport=='brett',art=()=>brett()?'fr':wS,schluessel=()=>JSON.stringify([art(),KLEID,FARBEN,RENN.w,AUSSEHEN.w,brett()?BRETT.w:0],(k,v)=>k=='st'||k=='br'||k=='fs'||k=='kauf'?undefined:v);
function figur(){const s=schluessel();if(fig&&s==fk)return;fk=s;figWeg();const alt=AUSR.skiVon(KLEID);fig=new Fahrer(art(),KLEID,FARBEN,{w:AUSSEHEN.w,k:RENN.w.k,bloss:false});AUSR.setzSki(alt);if(brett())BRETT.zieh(fig);fig.fein(true);fig.g.traverse(o=>{for(const m of[].concat(o.material||[])){schattig(m);if(m.isMeshStandardMaterial)m.envMapIntensity=.72}});S.add(fig.g)}
function figWeg(){if(!fig)return;S.remove(fig.g);weg(fig.g);fig.haut.skeleton.dispose();fig=null}
function start(){const k=art(),D={/* die Hoehe kommt von hier, nicht vom Netz des Bergs */eben:true,start:{p:[0,0,0],psi:0},hoehe:(x,y)=>-NE*y,normal:()=>N_,hindernis:()=>null,wand:()=>null,schnee:()=>0,tief:k=='fr'?1:0,rennen:false,spass:null,antauchen:false,fels:null,fb:null,fwand:null,latsche:null,frei:null,tore:[],fertig:()=>false,belag:()=>[0,0],weiter:null,netz:null,setz(){},ort:()=>0,ortQ:()=>[0,0]};
 T=Object.create(SP.T);for(const q in D)Object.defineProperty(T,q,{value:D[q],writable:true,configurable:true});if(brett()){F=new Brett(T);F.yaw=F.psi=F.gw=0;F.d=1;F.steht=false;F.t=5}else{F=new Fahrt(T,k);F.S=fahrwerte(k)}F.wartet=false;F.v=[0,11,-NE*11];F.n=F.nB=N_;rest=t_=0;V.bk=null;letztP=null;sp.leer();st.leer();while(G.length)bildWeg(G.pop());neuAn=true}
/* ---- Standbilder des Schwungs: an jeder Phase ein Bild der Figur samt Schatten, das im Hang stehen bleibt ---- */
const PX=grob?384:512,BM=4.7,MV=mul(nrm(sub(LI,mul(N_,dot(LI,N_)))),-.95),frei_=[];
function bildNeu(o,B,c){const e=GRAFIK.stufe<2,g=frei_.find(x=>x.e==e)||{};if(g.rt)frei_.splice(frei_.indexOf(g),1);else{g.e=e;const rt=g.rt=new THREE.WebGLRenderTarget(PX,PX,{type:e?THREE.UnsignedByteType:THREE.HalfFloatType,samples:4,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});/* einfache Stufe: genau so zeichnen wie auf die Leinwand, sonst braucht die Figur eigene Shader */if(e){rt.isXRRenderTarget=true;rt.texture.colorSpace=THREE.SRGBColorSpace;rt.texture.internalFormat='RGBA8'}
  g.m=new THREE.Mesh(BE||=new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({uniforms:{t:{value:rt.texture},k:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;uniform float k;varying vec2 u;void main(){gl_FragColor=texture2D(t,u)*k;}',depthTest:false,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,toneMapped:false}));g.m.frustumCulled=false}
 Object.assign(g,{o,B,c,t:0,ri:null,alt:false});g.m.visible=false;S.add(g.m);G.unshift(g);if(G.length>9)bildWeg(G.pop())}
let BE=null;const bildWeg=g=>{S.remove(g.m);g.o=g.B=g.F=null;if(frei_.length<10)frei_.push(g);else{g.rt.dispose();g.m.material.dispose()}};
/* ein Standbild aufnehmen: dieselbe Blickrichtung wie die Kamera, eng um die Figur */
const cF=new THREE.Color();function aufnehmen(g){const c=[g.c[0],g.c[1],g.c[2]+biege(g.c[1]-mi.value.y)],D=sub(c,C.position.toArray()),d=len(D);g.ri=mul(D,1/d);fig.zeige(g.o,g.B);licht(sub(g.c,MV));C2.position.copy(C.position);C2.position.z-=biege(g.c[1]-mi.value.y);C2.fov=2*Math.atan(BM/2/d)*180/Math.PI;C2.near=Math.max(.3,d-9);C2.far=d+14;C2.updateProjectionMatrix();C2.lookAt(...g.c);C2.updateMatrixWorld(true);
 fang.position.set(g.c[0],g.c[1],-NE*g.c[1]);const sicht=[bd,baum,sky,sp.m,st.m,...G.map(x=>x.m)],alt=sicht.map(x=>x.visible);S.children.forEach(x=>{if(x.isMesh&&x.renderOrder==-7)sicht.push(x)&&alt.push(x.visible)});if(skel){sicht.push(skel.g);alt.push(skel.g.visible)}for(const x of sicht)x.visible=false;fang.visible=true;const ca=R3.getClearAlpha(),rt=R3.getRenderTarget();R3.getClearColor(cF);R3.setClearColor(0x000000,0);R3.setRenderTarget(g.rt);R3.clear();R3.render(S,C2);R3.setRenderTarget(rt);R3.setClearColor(cF,ca);fang.visible=false;sicht.forEach((x,i)=>x.visible=alt[i]);g.q=C2.quaternion.clone()}
const licht=c=>{const p=add(c,mul(N_,.2));so.target.position.set(...p);so.position.set(p[0]+LI[0]*30,p[1]+LI[1]*30,p[2]+LI[2]*30);so.target.updateMatrixWorld();so.updateMatrixWorld()};
/* ---- Steuerung der gedachten Fahrt ---- */
const TEMPO={lang:10,kurz:9.5,carv:17};
function fahre(d){rest=Math.min(.1,rest+d);const a=V.art;while(rest>=1/120){rest-=1/120;t_+=1/120;const t=t_,z=t%3.4,E={x:0,y:0,kante:0,sprung:false};
  if(a=='lang')E.x=cl(1.1*Math.cos(t*2.05),-1,1);else if(a=='kurz')E.x=cl(1.1*Math.cos(t*3),-1,1);else if(a=='carv'){E.x=cl(1.6*Math.cos(t*2.5),-1,1);E.kante=.35}else if(a=='sprung')E.sprung=z>.7&&z<1.35;else if(a=='steh')E.y=-1;
  if(a!='steh'){E.x=cl(E.x-F.psi*.35-cl(F.p[0]*.03,-.2,.2),-1,1);const v=F.tempo(),f=1+cl(((TEMPO[a]||11)/Math.max(v,.5)-1),-.5,2)*.02;F.v=mul(F.v,f);if(v<1.5&&!F.air)F.v=mul(nrm([Math.sin(F.psi),Math.cos(F.psi),-NE*Math.cos(F.psi)]),3)}
  F.schritt(1/120,E);if(F.sturz||!F.p.every(isFinite)||F.p[1]>2600){start();return false}F.ereignis=null;F.stiche.length=0;phase()}return true}
/* Phasen: Scheitel jedes Bogens und Umkanten, beim Sprung Absprung, hoechster Punkt und Landung */
function phase(){const P=letztP,j=letztP={phi:F.phi,d:F.dphi,air:F.air,vz:F.v[2]+NE*F.v[1],y:F.p[1]};if(!P||V.art=='steh'||V.art=='gerade'&&Math.floor(P.y/11)==Math.floor(j.y/11))return;const n=G[0];let k=V.art=='gerade';
 if(V.art=='sprung')k=P.air!=j.air||j.air&&P.vz>0&&j.vz<=0;else if(V.art!='gerade')k=Math.sign(P.phi)!=Math.sign(j.phi)||Math.abs(j.phi)>.2&&Math.sign(P.d)!=Math.sign(j.d)&&Math.sign(P.d)==Math.sign(P.phi);
 if(k&&(!n||Math.hypot(n.c[0]-F.p[0],n.c[1]-F.p[1])>(V.art=='sprung'?1.2:2.6)))V.foto=true}
/* ---- Kamera ---- */
const SICHTEN=[['Ganzer Schwung',null],['Schräg',.75],['Vorne',0],['Seite',Math.PI/2],['Hinten',Math.PI]],/* je Bewegung: wie weit die Kamera seitlich mitgeht, Breite in Metern und Hoehe in Grad, die ins Bild passen, wie weit zurueck die Standbilder stehen */WEITE={lang:[.62,4.7,13,31],kurz:[.5,4.3,12.6,20],carv:[.72,5.9,14.6,41],gerade:[1,3.9,12.4,24],sprung:[1,4.4,14.4,26],steh:[1,3.4,12,0]};
const ganz=()=>V.an==SICHTEN[0][0];V.an=SICHTEN[0][0];V.gel=!!speich.lies('gelenke',false);
function kamera(dt){const g=ganz(),[fo,br,ho]=WEITE[V.art]||WEITE.lang,W=innerWidth,H=innerHeight,e=offen?$('stilT'):$('tafel'),q=e.getBoundingClientRect(),voll=q.width>W*.95,py=voll?(H-q.top)/H:0,px=voll?0:(q.left>W*.3?-1:1)*q.width/W,wf=Math.max(.2,1-Math.abs(px)),hf=Math.max(.2,1-py);
 const h=(F.p[2]+NE*F.p[1])*N_[2],s=V.art=='steh',Z=g?{az:.10,dh:s?9:19,hc:s?1.9:4.5,vor:s?0:12.5,vz:s?.85:0,fo,hl:.35}:{az:SICHTEN.find(x=>x[0]==V.an)?.[1]??.75,dh:6.4,hc:.75,vor:0,vz:.86,fo:1,hl:1};
 const fv=g?Math.max(ho*RAD/hf,2*Math.atan(br/2/Z.dh)/wf*H/W):Math.max(2*Math.atan(1.24/Z.dh)/hf,2*Math.atan(1.18/Z.dh)/wf*H/W);Z.fov=Math.min(1.2,fv);Z.px=px;Z.py=py;
 const k=neuAn?1:1-Math.exp(-dt*5);for(const n in Z)cam[n]=neuAn||cam[n]==null?Z[n]:cam[n]+(Z[n]-cam[n])*k;neuAn=false;
 const mx=F.p[0]*cam.fo,Q=add([mx,F.p[1],-NE*F.p[1]],mul(N_,h*cam.hl)),a=cam.az+dreh,dir=add(mul(TAL,Math.cos(a)),[Math.sin(a),0,0]),P=add(add(Q,mul(dir,cam.dh)),mul(N_,cam.hc)),Zi=add(add(Q,mul(dir,-cam.vor)),mul(N_,cam.vz));
 mi.value.set(mx,F.p[1],NE);const b=-NE*P[1]+biege(P[1]-F.p[1])+.3;if(P[2]<b)P[2]=b;C.aspect=W/H;C.fov=cam.fov/RAD;C.position.set(...P);C.updateProjectionMatrix();C.lookAt(...Zi);C.projectionMatrix.elements[8]=-cam.px;C.projectionMatrix.elements[9]=-cam.py;C.projectionMatrixInverse.copy(C.projectionMatrix).invert();C.updateMatrixWorld(true);sky.position.copy(C.position)}
/* ---- ein Bild ---- */
function bild(dt){if(!S)szene();figur();if(!F||F.k!=art()||!!F.brett!=brett()||sig!=V.art){sig=V.art;start();if(V.art!='steh')for(let i=0;i<150;i++){fahre(1/30);if(V.foto)merkBild(F.bild(1/30));else if(i%2==0)spuren(F.bild(1/30),0)}}
 /* Regler bewegt: auch die Standbilder nehmen gleich die neue Haltung an. Dafuer hat jedes den Stand der Fahrt in diesem Augenblick */
 const s_=JSON.stringify([RENN.w.st,RENN.w.br,BRETT.w.fs]);if(brS!=s_){brS=s_;F.S=fahrwerte(art());for(const g of G){g.F.S=F.S;const q=V.bk;V.bk=g.bk;const b=abschrift(g.F).bild(0);bieg(b,0);V.bk=q;g.o=b.o;g.B=b.basis;g.alt=true}}
 const d=dt*(V.lang?.3:1);fahre(d);const b=F.bild(d);if(V.foto)merkBild(b);spuren(b,d);st.weiter(d);
 const W=welt(b);fig.lebt(d);kamera(dt);
 /* Standbilder: neu aufnehmen, sobald die Kamera merklich anders darauf schaut, hoechstens eines je Bild */
 const g=ganz()&&V.art!='steh';let auf=0;for(const x of G){x.t+=d;const c=[x.c[0],x.c[1],x.c[2]+biege(x.c[1]-mi.value.y)],D=sub(c,C.position.toArray()),l=len(D),ab=mi.value.y-x.c[1],E_=(WEITE[V.art]||WEITE.lang)[3];if(g&&!auf&&ab>.3&&ab<E_+5&&(!x.ri||x.alt||dot(x.ri,mul(D,1/l))<.9975)){aufnehmen(x);x.alt=false;auf++}x.m.position.set(...c);if(x.q)x.m.quaternion.copy(x.q);x.m.scale.setScalar(BM*l/Math.max(1,l));x.m.material.uniforms.k.value=(1-sm(E_,E_+5,ab))*sm(1.2,4,ab)*(GRAFIK.stufe<2?mix(.95,.70,sm(4,E_,ab)):mix(1,.86,sm(4,E_,ab)));x.m.visible=g&&!!x.ri&&!!x.q&&x.m.material.uniforms.k.value>.01;x.m.renderOrder=-3-ab*.01}
 fig.zeige(b.o,b.basis);licht(add(F.p,mul(N_,.8)));const S_=so.castShadow=SO.castShadow;S.userData.zwei.visible=S_;
 if(V.gel){skelett(b.o,W);V.wt=(V.wt||0)+dt;const e=(offen?$('stilI'):$('profil'))?.querySelector('.pAchs');if(e&&V.wt>.12){V.wt=0;e.children[0].lastChild.textContent=` ${V.w[0][0]}° geneigt, ${V.w[0][1]}° gedreht`;e.children[1].lastChild.textContent=` ${V.w[1][0]}° geneigt, ${V.w[1][1]}° gedreht`}}else if(skel)skel.g.visible=false;
 st.u.ls.value.set(...LI).transformDirection(C.matrixWorldInverse);st.u.h.value=R3.domElement.height/(2*Math.tan(C.fov*RAD/2));
 zeichnen()}
const welt=b=>q=>add(add(b.basis[3],mul(b.basis[0],q[0])),add(mul(b.basis[1],q[1]),mul(b.basis[2],q[2])));
/* Abschrift der Fahrt: Zahlen und Listen eigen, Gelaende und Fahrwerte gemeinsam */
const kopie=(v,t=0)=>t>4||!v||typeof v!='object'?v:Array.isArray(v)?v.map(x=>kopie(x,t+1)):Object.getPrototypeOf(v)===Object.prototype?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,kopie(x,t+1)])):v,
 abschrift=F=>{const o=Object.create(Object.getPrototypeOf(F));for(const k of Object.keys(F))o[k]=k=='T'||k=='S'?F[k]:kopie(F[k]);return o};
function merkBild(b){V.foto=false;bieg(b,1/60);const k=abschrift(F);bildNeu(b.o,b.basis,add(add(F.p,mul(N_,.95)),MV));Object.assign(G[0],{F:k,bk:{...V.bk}})}
/* Ski biegen sich mit Kantwinkel und Radius durch */
function bieg(b,d){if(b.o.brett)return;const kt=F.air?0:Math.abs(F.om||0)/Math.max(F.tempo(),4);for(const k of'LR'){const l=b.o.leg[k],B=V.bk||(V.bk={L:0,R:0});B[k]+=(Math.max(cl(kt/Math.max(.4,Math.abs(Math.sin(l.e||0))),0,.13),F.biegung?.(k,l.e)||0)-B[k])*Math.min(1,d*12);l.bg=B[k]}}
/* Spur und Spray. Eigene Zufallsreihe: die gemeinsame gehoert der echten Fahrt */
let ws=77;const wz=()=>zuf(ws=(ws+1.37)%9973);
function spuren(b,d){bieg(b,d||1/60);const W=welt(b),v=F.tempo();if(F.air||V.art=='steh'){sp.zieh('L',null);sp.zieh('R',null)}else{const f=v>.5?nrm([F.v[0],F.v[1],0]):[0,1,0],q=[f[1],-f[0],0];for(const k of b.o.brett?'L':'LR'){const l=b.o.leg[k],c=W(l.cen),y=colm(l.M,1),a=nrm([0,1,2].map(i=>b.basis[0][i]*y[0]+b.basis[1][i]*y[1]+b.basis[2][i]*y[2])),qu=Math.abs(a[0]*q[0]+a[1]*q[1]);sp.zieh(k,[c,q,Math.min(.62,.045+.62*Math.max(0,qu-.02)),.45+.55*sm(.05,.5,Math.abs(F.phi)+qu)])}}
 if(!d||F.air)return;const z=wz,s_=(sm(.25,.95,Math.abs(F.phi))*.9+F.drift*3+F.beta*1.4)*sm(4,17,v),au=F.phi>0?'L':'R',r=b.fahrt?b.fahrt[0]:b.basis[0],vz=Math.sign(F.phi)||1;V.gi=(V.gi||0)+s_*d*(grob?120:230);
 while(V.gi>1){V.gi--;const k=z()<.72?au:au=='L'?'R':'L',l=b.o.leg[k],c=W(add(l.cen,mul(l.f||[0,1,0],(z()-.75)*1.0))),qu=-vz*(1+3.6*z())*(.5+s_*.7),vk=.55-.2*z(),br=z()<.22;st.neu([c[0],c[1],c[2]+.04],[F.v[0]*vk+r[0]*qu+(z()-.5)*1.2,F.v[1]*vk+r[1]*qu+(z()-.5)*1.2,F.v[2]*vk+(.6+2.9*z())*(.45+s_*.8)],br?.9:.45+.65*z(),br?.012+.03*z()*z():.12+.18*z(),br?.6:4.6,br?1:.34,br?0:1.3,br?1:0)}}
/* Zeichnen mit eigenem Licht. Bergschatten, Wolken und Nebel des geladenen Bergs gelten hier nicht und werden danach zurueckgesetzt */
const W1=weiss(),SQ=new THREE.Vector4(-1e5,1e5,2e5,2e5),LV=new THREE.Vector3(...LI);
function mitLicht(f){const a=[SHA.value,SHB.value,WETT.w.w,WETT.n.w,WETT.t.x,SP.licht,R3.toneMappingExposure,BILD.nebel.gra.value,LAMPE.p.w,SPM.value.w];SHA.value=W1;SHB.value=SQ;WETT.w.w=WETT.n.w=WETT.t.x=0;SP.licht=LV;R3.toneMappingExposure=2.15;BILD.nebel.gra.value=0;LAMPE.p.w=0;SPM.value.w=0;try{return f()}finally{[SHA.value,SHB.value,WETT.w.w,WETT.n.w,WETT.t.x,SP.licht,R3.toneMappingExposure,BILD.nebel.gra.value,LAMPE.p.w,SPM.value.w]=a}}
const zeichnen=()=>BILD.zeig(S,C);
/* ---- Offen in der Pause: eigene Tafel, die Fahrt steht ---- */
document.body.insertAdjacentHTML('beforeend',`<style>
#stilT{position:fixed;left:0;right:0;bottom:0;max-height:56%;display:flex;flex-direction:column;background:rgba(255,255,255,.96);border-radius:16px 16px 0 0;overflow:hidden}
#stilO{flex:none;display:flex;align-items:center;gap:6px;padding:10px calc(20px + var(--r)) 8px calc(10px + var(--l))}#stilO h1{flex:1;margin:0;font-size:34px;line-height:1;font-weight:700;color:var(--rot);color:var(--ink)}
#stilZ{flex:none;width:44px;height:50px;display:grid;place-items:center}#stilZ::before{content:"";width:12px;height:12px;margin-left:5px;border:solid var(--ink);border-width:0 0 2.6px 2.6px;transform:rotate(45deg)}
#stilF{flex:none;min-height:50px;padding:0 20px;border-radius:8px;background:var(--rot);color:#fff;font:700 23px/1 "Barlow Condensed",sans-serif}
#stilI{flex:1 1 auto;overflow-y:auto;padding:2px calc(20px + var(--r)) calc(18px + var(--u)) calc(20px + var(--l));-webkit-overflow-scrolling:touch}#stilI h2{font-size:21px;line-height:1.1;margin:14px 0 6px;font-weight:600}#stilI .reihe{margin-top:0}#stilI p{margin:8px 0 0;font-size:14px}
#stilI .wahl_{outline:3px solid #ffb000;outline-offset:3px;border-radius:6px}
@media (max-width:759px) and (orientation:portrait){#stilI .reihe{margin-right:-20px}}
@media (min-width:760px),(max-height:480px){#stilT{right:auto;top:0;max-height:none;width:min(460px,55%);border-radius:0;padding-top:var(--o)}}
@media (max-height:480px){#stilO{padding-top:6px;padding-bottom:4px}#stilO h1{font-size:28px}#stilF,#stilZ{min-height:44px;height:44px}}
</style><div id="stilT" role="dialog" aria-label="Fahrstil einstellen" hidden><div id="stilO"><button id="stilZ" aria-label="Zurück zur Pause"></button><h1>Fahrstil</h1><button id="stilF">Weiterfahren</button></div><div id="stilI"></div></div>`);
const I=$('stilI');let li=0;for(const n of['keydown','keyup'])I.addEventListener(n,e=>{if(e.key!='Escape')e.stopPropagation()});
const o={get offen(){return offen},SICHTEN,ganz,get S(){return S},get F(){return F},get C(){return C},get G(){return G},get fig(){return fig},
 /* gilt der Hang gerade als Bild? */an(){return offen||SP.z=='menu'&&!UMK.an&&HAUS.seite=='profil'&&PROFIL.stilAn()&&!FUSS.an},
 brett,kann:()=>!!SP.F,
 vor(){dreh=0;F=null},
 auf(){if(offen||SP.z!='pause'||!this.kann()||!SP.bereit)return;this.vor();offen=true;li=0;$('menu').hidden=true;$('stilT').hidden=false;this.bau();I.scrollTop=0;if(!grob)$('stilF').focus({preventScroll:true})},
 /* weiter: gleich fahren, sonst zurueck in die Pause */zu(weiter){if(!offen)return;offen=false;$('stilT').hidden=true;this.aus();DRUCK.pause=DRUCK.neu=DRUCK.air=0;zustand(weiter?'faehrt':'pause')},
 aus(){an_=false;F=T=null;figWeg();fk='';if(S)while(G.length)bildWeg(G.pop());while(frei_.length){const g=frei_.pop();g.rt.dispose();g.m.material.dispose()}},
 bau(){if(!offen){PROFIL.zeig();return}const y=I.scrollTop,sx=[...I.querySelectorAll('.reihe')].map(e=>[e.getAttribute('aria-label'),e.scrollLeft]);I.replaceChildren(...PROFIL.stil(()=>this.bau()));for(const[l,x]of sx)for(const e of I.querySelectorAll('.reihe'))if(e.getAttribute('aria-label')==l)e.scrollLeft=x;I.scrollTop=y},
 dreh(x){dreh+=x},mitte(){dreh=0},
 pad(){const L=[...I.querySelectorAll('.reihe,.pReg label')],n=L.length;if(PJ.auf||PJ.ab){li=(li+(PJ.ab?1:n-1))%n;L.forEach((e,i)=>e.classList.toggle('wahl_',i==li));L[li]?.scrollIntoView({block:'nearest'})}if((PJ.li||PJ.re)&&L[li]){const r=L[li].querySelector('input');if(r){r.value=+r.value+(PJ.re?5:-5);r.oninput();r.onchange()}else{const B=[...L[li].querySelectorAll('button')],i=B.findIndex(b=>b.getAttribute('aria-pressed')=='true');B[(i+(PJ.re?1:B.length-1)+B.length)%B.length]?.click()}[...I.querySelectorAll('.reihe,.pReg label')][li]?.classList.add('wahl_')}dreh+=(PJ.kx||0)*.04},
 /* ein Bild der Hauptschleife. false: der Hang ist gerade nicht zu sehen, der Berg zeichnet wie immer */laeuft(dt){if(!this.an()){if(an_)this.aus();return false}this.takt(dt);return true},
 takt(dt){lies(dt);if(offen){if(PJ){this.pad();if(PJ.kreuz||PJ.kreis){this.zu(!!PJ.kreuz);return}}if(DRUCK.pause){this.zu(false);return}DRUCK.neu=DRUCK.air=DRUCK.ski=DRUCK.trag=0;/* ein Finger am Bild blendet sonst die Fahrknoepfe ein */if(!$('touch').hidden)$('touch').hidden=true}else{dreh+=(PJ?.kx||0)*.04;menueTakt();if(!this.an()){return}}
  if(!an_){an_=true;this.vor()}mitLicht(()=>bild(dt))}};
$('stilF').onclick=()=>o.zu(true);$('stilZ').onclick=()=>o.zu(false);
/* am Bild ziehen dreht die Ansicht */{const c=$('c');let i=null,x=0;c.addEventListener('pointerdown',e=>{if(o.an()){i=e.pointerId;x=e.clientX}});c.addEventListener('pointermove',e=>{if(e.pointerId===i&&o.an()){dreh-=(e.clientX-x)*.008;x=e.clientX}});for(const n of['pointerup','pointercancel'])c.addEventListener(n,()=>i=null)}
/* Knopf in der Pause */{const b=document.createElement('button');b.id='stilK';b.textContent='Fahrstil einstellen';b.onclick=()=>o.auf();$('kamera').after(b);const z=zustand;zustand=function(q){/* jemand anderer schaltet um, etwa Freunde: Tafel zu */if(offen){offen=false;$('stilT').hidden=true;o.aus()}z(q);b.hidden=q!='pause'||!o.kann()};
 const m=menueTakt;menueTakt=function(){if(SP.z=='pause'&&!KT.offen&&!HAUS.seite&&PJ?.r1&&o.kann()){o.auf();return}return m()}}
return o})();
