/* ================= Hineingehen: Huetten mit echten Boeden, Waenden und Innenraum =================
   Zu Fuss traegt der Holzboden statt des Schnees, Waende und Moebel halten auf, die Ski bleiben draussen am Staender.
   Bauplan, Boeden und Waende kommen aus sonnbalkon.js. Rahmen dort: x laengs, y ins Tal, z ab Hausboden */
const BEGEH=(()=>{
const B={T:null,h:null,G:null,innen:false,geht:false,gaeste:[],wart:[],
 lok(x,y){const h=this.h,X=x-h.x,Y=y-h.y;return[this.c*X-this.s*Y,this.s*X+this.c*Y]},
 welt(u,v){const h=this.h;return[h.x+this.c*u+this.s*v,h.y-this.s*u+this.c*v]},
 /* Standort des Fahrers im Haus */
 ich(){const p=FUSS.an&&FUSS.p||SP.F.p;return[...this.lok(p[0],p[1]),p[2]-this.h.z]},
 neu(T){this.verlasse();if(this.G){SZ.remove(this.G);this.G.traverse(o=>{if(!o.userData.volk)o.geometry?.dispose();o.material?.dispose?.()})}this.G=null;this.gaeste=[];this.wart=[];this.T=T;const h=this.h=T?.HU?.find?.(h=>h.o.gang)||null;if(!h)return;this.c=Math.cos(h.psi);this.s=Math.sin(h.psi);if(T.begeh)return;T.begeh=true;
  const nah=(x,y)=>B.geht&&B.T==T&&Math.abs(x-h.x)+Math.abs(y-h.y)<70,a=T.hoehe,be=T.belag,sn=T.schnee,hi=T.hindernis,wa=T.wand,fe=T.fest,boden=(x,y,e)=>SONNB.boden(...B.lok(x,y),e);
  T.hoehe=(x,y)=>{if(!nah(x,y))return a(x,y);const e=B.ich(),b=boden(x,y,e);if(b!=null)return h.z+b;const z=a(x,y);if(!B.innen)return z;/* neben dem Boden geht es nicht gleich in die Tiefe: Fuesse und Neigung bleiben ruhig */return Math.abs(z-h.z-e[2])>.4?h.z+e[2]:z};
  T.belag=(x,y)=>nah(x,y)&&B.innen?[0,0,0,1]:be(x,y);T.schnee=(x,y)=>nah(x,y)&&B.innen?0:sn(x,y);
  T.hindernis=(x,y,r)=>{const q=hi(x,y,r);return q?.haus&&nah(x,y)&&Math.abs(B.lok(x,y)[0]-4)<34&&Math.abs(B.lok(x,y)[1]-3)<17?null:q};
  T.wand=p=>{if(nah(p[0],p[1])){const l=B.lok(p[0],p[1]),e=B.ich(),q=SONNB.raus(l[0],l[1],e[2],.27);if(q){const w=B.welt(...q),x=w[0]-p[0],y=w[1]-p[1],d=Math.hypot(x,y);if(d>1e-5)return{d,n:[x/d,y/d,0]}}}return wa?.call(T,p)};
  T.fest=p=>nah(p[0],p[1])&&B.innen||!!fe?.call(T,p)},
 betritt(){if(this.innen)return;this.innen=FUSS.innen=true;this.art=FUSS.art=='frei'?'schulter':FUSS.art;FUSS.art='frei';FUSS.tL=FUSS.tR=null;ruf('Ski stehen am Ständer',this.gesagt?'':'Schau dich um, hinten geht es zur Bar');this.gesagt=1},
 verlasse(){if(!this.innen)return;this.innen=FUSS.innen=false;if(FUSS.art=='frei')FUSS.art=this.art||'schulter';this.zeig(true)},
 zeig(an){const f=SP.fig;if(!f?.t)return;for(const k of'LR'){const t=f.t[k];for(const m of[...(f.frei?[t.fuss[1],t.fuss[2]]:t.fuss.slice(1,4)),t.griff,t.st1,t.st2,t.tel])if(m)m.visible=an}},
 /* ---- Innenraum: entsteht, wenn man in die Naehe kommt ---- */
 baue(){const h=this.h,G=this.G=new THREE.Group(),R=SONNB.raum();G.position.set(h.x,h.y,h.z);G.rotation.z=-h.psi;
  const m=HUETTE.echt(new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})),vor=m.onBeforeCompile,n=R.LA.length;
  /* warmes Licht: Lampen hellen Holz und Tische in ihrer Naehe auf, ohne zusaetzliche Lichter in der Szene */
  m.onBeforeCompile=(s,r)=>{vor.call(m,s,r);s.uniforms.la_={value:R.LA.map(p=>new THREE.Vector3(...p))};s.fragmentShader=`uniform vec3 la_[${n}];\n`+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>\n{float w_=0.;vec3 N_=normalize(ln_);for(int i=0;i<${n};i++){vec3 d_=la_[i]-lp_;float q_=dot(d_,d_);w_+=(.35+.65*abs(dot(N_,d_)/sqrt(q_+.01)))/(.9+q_);}totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.86,.68)*(.13+min(.8,.40*w_));}`)};m.customProgramCacheKey=()=>'stube'+n;
  const o=new THREE.Mesh(R.b.geo(R.b.s),m);o.castShadow=false;o.receiveShadow=true;G.add(o);
  const P=[],C=[];for(const[g,f,p]of R.L){const q=g.index?g.toNonIndexed():g,c=new THREE.Color(f),a=q.attributes.position;for(let i=0;i<a.count;i++){P.push(a.getX(i)+p[0],a.getY(i)+p[1],a.getZ(i)+p[2]);C.push(c.r*1.6,c.g*1.6,c.b*1.6)}g.dispose()}const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));lg.setAttribute('color',new THREE.Float32BufferAttribute(C,3));G.add(new THREE.Mesh(lg,new THREE.MeshBasicMaterial({vertexColors:true})));
  SZ.add(G);this.wart=R.GA.slice();if(grob)this.wart=this.wart.filter((g,i)=>g.bar||i%2==0)},
 gast(){const w=this.wart.shift(),z=s=>zuf(w.x*5.17+w.y*3.31+w.z*9+s),t=w.bar?[4,1][w.x>0?1:0]:(Math.floor(z(1)*11)+this.gaeste.length*4)%11,F=MENGE.FARBEN,f=i=>F[Math.floor(z(i)*F.length)%F.length],k=w.bar?{jacke:'#1c1e21',streif:'#1c1e21',hose:'#1c1e21',muetze:'#6b5f50',schnitt:3}:{jacke:f(2),streif:f(3),hose:MENGE.HOSEN[Math.floor(z(4)*MENGE.HOSEN.length)%MENGE.HOSEN.length],muetze:f(5),m2:f(6),schnitt:Math.floor(z(7)*4)%4},m=new THREE.Mesh(VOLK.form(t,w.art),VOLK.stoff(t,k)),g=VOLK.GROSS[t];m.material.emissive=new THREE.Color('#2a1c10');m.userData.volk=true;m.receiveShadow=true;m.scale.set(g,g,g);m.position.set(w.x,w.y,w.z+.06);m.rotation.z=w.w;m.morphTargetInfluences=[0];this.G.add(m);this.gaeste.push({...w,m,ph:z(9)*6.28,takt:4+5*z(10)})},
 takt(dt){const T=SP.T;if(T!=this.T)this.neu(T);if(!this.h||!SP.F)return;const p=SP.F.p,d=Math.hypot(p[0]-this.h.x,p[1]-this.h.y),kd=Math.hypot(KA.position.x-this.h.x,KA.position.y-this.h.y);
  this.geht=!!FUSS.an&&d<60;if(d<95&&!this.G)this.baue();if(this.G){this.G.visible=kd<(grob?110:170);if(this.G.visible&&d<70&&this.wart.length&&VOLK.da)this.gast();if(d<45)for(const l of this.gaeste){const I=l.m.morphTargetInfluences,t=SP.tz,u=((t+l.ph*3)%l.takt)/l.takt;I[0]=l.art=='steh'?sm(.1,.3,u)*(1-sm(.55,.8,u)):sm(.62,.72,u)*(1-sm(.88,.97,u));l.m.rotation.z=l.w+.05*Math.sin(t*.5+l.ph)+(l.art=='steh'?.12*Math.sin(t*.23+l.ph*2):0)}}
  if(this.geht&&FUSS.an=='geh'){const e=this.ich(),b=SONNB.boden(...e.slice(0,2),e);if(b!=null&&Math.abs(b-e[2])<.8)this.betritt();else this.verlasse()}else if(this.innen&&!FUSS.an)this.verlasse();if(this.innen)this.zeig(false)},
 /* Kamera: vom Kopf aus so weit zurueck, wie nichts im Weg ist */
 kamera(){if(!this.geht||!this.h)return;const h=this.h,p=FUSS.p;if(!p)return;const l=this.lok(p[0],p[1]);if(Math.abs(l[0]-4)>36||Math.abs(l[1])>24)return;const K=KA.position,a=[...l,p[2]-h.z+1.5],e=[...this.lok(K.x,K.y),K.z-h.z],L=Math.hypot(e[0]-a[0],e[1]-a[1],e[2]-a[2]),n=Math.ceil(L/.12);let f=1;for(let i=1;i<=n;i++){const t=i/n;if(SONNB.dicht(a[0]+(e[0]-a[0])*t,a[1]+(e[1]-a[1])*t,a[2]+(e[2]-a[2])*t)){f=Math.max(.12,(i-1)/n);break}}
  this.kf=f<(this.kf??1)?f:Math.min(f,(this.kf??1)+.03);if(this.kf<.999){const w=[p[0],p[1],p[2]+1.5];K.set(mix(w[0],K.x,this.kf),mix(w[1],K.y,this.kf),mix(w[2],K.z,this.kf));/* ganz nah: ueber die Schulter */const eng=1-sm(.7,1.5,L*this.kf);if(eng>0)K.z+=.32*eng;const z=KAM.ziel;KA.lookAt(z.x,z.y,z.z)}}};
/* ---- Einhaengen ---- */
{const z=KAM.zieh;KAM.zieh=function(dt){B.takt(dt);return z.call(this,dt)};const q=KAM.hinten;KAM.hinten=function(...a){const r=q.apply(this,a);B.kamera();return r};
 const st=FUSS.start;FUSS.start=function(m){if(B.innen&&m!='ab'){if(m=='an')ruf('Zuerst hinausgehen','Ski anschnallen geht nur im Schnee');return}return st.call(this,m)};
 const sk=FUSS.steck;FUSS.steck=function(x,y,sh,...r){if(!B.innen)return sk.call(this,x,y,sh,...r);const s=Math.sign(sh[0])||1,g=[sh[0]+s*.07,sh[1]+.07,sh[2]-.53];return{t:[g[0],g[1]-.2,0],g,d:nrm([s*.05,-.3,-1])}};
 for(const n of['tritt','stich','griffel']){const f=FUSS[n];FUSS[n]=function(...a){if(B.innen){if(n=='tritt')TON.schlag(.07);return}return f.apply(this,a)}}}
return B})();window.BEGEH=BEGEH;
