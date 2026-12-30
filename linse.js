/* ---------- Licht in der Linse ----------
   Schaut die Kamera in die Sonne, bekommt sie einen Stern und ein paar blasse Flecken auf der Gegenseite. Nach einem Faceshot haengt Schnee auf dem Glas, schmilzt und laeuft in Tropfen ab.
   Alles wird erst ueber das fertige Bild gelegt, darum sieht es auf jeder Grafikstufe gleich aus und kostet nur die paar kleinen Flaechen. Ob die Sonne frei steht, zaehlt die Grafikkarte selbst (Baum, Berg oder Fahrer davor) */
const LINSE=(()=>{let an=speich.lies('linse',true)!==false&&!/[?&]mess\b/.test(location.search);
const gl=R3.getContext(),S=new THREE.Scene(),K=new THREE.OrthographicCamera(-1,1,1,-1,0,1),L=new THREE.Vector3(),SO_=new THREE.Vector3();
/* ---- Steht die Sonne frei? Fuenf Stellen auf der Scheibe, je Bild eine. Das Ergebnis kommt ein paar Bilder spaeter, gewartet wird nie ---- */
const Q=[],TAP=[[0,0],[.7,.3],[-.6,.5],[-.3,-.75],[.5,-.6]];let ta=0,scharf=false,off=null;for(let i=0;i<5;i++)Q.push({q:gl.createQuery?gl.createQuery():null,w:0,v:0});
const U1={o:{value:new THREE.Vector2()},g:{value:new THREE.Vector2()}},probe=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:U1,transparent:true,depthWrite:false,colorWrite:false,vertexShader:'uniform vec2 o,g;void main(){gl_Position=vec4(o+position.xy*g,1.,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(0.);}'}));
probe.frustumCulled=false;probe.renderOrder=96;probe.visible=false;SZ.add(probe);
probe.onBeforeRender=()=>{const e=Q[ta];if(!scharf||!e.q||e.w)return;gl.beginQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE,e.q);off=e};probe.onAfterRender=()=>{if(!off)return;gl.endQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE);off.w=1;off=null};
/* ---- Stern und Flecken ---- */
const G=new THREE.InstancedBufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));G.setIndex([0,1,2,0,2,3]);
/* Ort auf der Achse durch die Bildmitte (0 Sonne, 1 Mitte), Halbmesser, Art (0 Stern, 1 weicher Fleck, 2 Blendenbild, 3 Ring), Staerke; Farbe */
const FL_=[[0,.62,0,1, 1,1,1],[.42,.040,2,.065, 1,.72,.42],[.66,.115,1,.085, 1,.62,.34],[1.24,.030,2,.12, .45,.85,1],[1.36,.062,2,.055, .55,1,.72],[1.66,.15,1,.070, 1,.45,.60],[1.92,.020,2,.11, .62,.72,1],[2.05,.24,3,.045, 1,1,1]];
G.setAttribute('a',new THREE.InstancedBufferAttribute(new Float32Array(FL_.flatMap(f=>f.slice(0,4))),4));G.setAttribute('f',new THREE.InstancedBufferAttribute(new Float32Array(FL_.flatMap(f=>f.slice(4))),3));G.instanceCount=FL_.length;
const U2={so:{value:SO_},as:{value:1},k:{value:0},st:{value:1},/* der Kern: ab der mittleren Stufe ueberstrahlt die Sonne schon von selbst */kn:{value:.3},fa:{value:new THREE.Color()}},stern=new THREE.Mesh(G,new THREE.ShaderMaterial({uniforms:U2,transparent:true,depthTest:false,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,
 vertexShader:'attribute vec4 a;attribute vec3 f;uniform vec3 so;uniform float as;varying vec2 q;varying vec3 f_;varying vec2 b_;void main(){q=position.xy;f_=f*a.w;b_=vec2(a.z,a.x);vec2 p=so.xy*(1.-a.x);gl_Position=vec4(p+position.xy*a.y*vec2(1./as,1.),0.,1.);}',
 fragmentShader:`uniform float k,st,kn;uniform vec3 fa;varying vec2 q;varying vec3 f_;varying vec2 b_;
 void main(){float r=length(q);if(r>=1.)discard;vec3 c;
 if(b_.x<.5){/* Stern: sechs feine Strahlen, die nach aussen duenner werden, dazwischen sechs kurze */float s=0.;for(int i=0;i<3;i++){float w=.30+float(i)*1.0472;vec2 d=vec2(cos(w),sin(w));float l=abs(dot(q,d)),p=abs(dot(q,vec2(-d.y,d.x))),b=.0125*(1.-l)+.0012;s+=exp(-p*p/(b*b))*pow(1.-l,3.2)*.85;d=vec2(cos(w+.5236),sin(w+.5236));l=min(abs(dot(q,d))*2.6,1.);p=abs(dot(q,vec2(-d.y,d.x)));b=.008*(1.-l)+.0008;s+=exp(-p*p/(b*b))*pow(1.-l,3.)*.45;}
  float h=kn*exp(-r*r*60.)+.100*exp(-r*r*9.)+.045*(1.-r)*(1.-r);/* Kern weiss, aussen in der Farbe der Sonne */c=mix(fa,vec3(1.),exp(-r*r*30.))*(s*st+h);}
 else if(b_.x<1.5)c=f_*mix(vec3(1.),fa,.5)*(1.-r)*(1.-r);
 else if(b_.x<2.5){/* sechseckig wie die Blende */float w=atan(q.y,q.x)+.3,e=r*cos(mod(w,1.0472)-.5236)/.866;c=f_*mix(vec3(1.),fa,.4)*(1.-smoothstep(.90,1.,e))*(.45+.55*smoothstep(.2,.95,e));}
 else{float w=smoothstep(.80,.86,r)*(1.-smoothstep(.90,.98,r));c=f_*w*(.5+.5*cos(vec3(0.,2.1,4.2)+(r-.86)*42.));}
 gl_FragColor=vec4(c*k,1.);}`}));stern.frustumCulled=false;stern.visible=false;S.add(stern);
/* ---- Schnee und Tropfen auf dem Glas ---- */
const N=grob?26:40,T=[],tg=new THREE.InstancedBufferGeometry();tg.setAttribute('position',G.attributes.position);tg.setIndex(G.index);const tA=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4),tB=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);tA.setUsage(THREE.DynamicDrawUsage);tB.setUsage(THREE.DynamicDrawUsage);tg.setAttribute('a',tA);tg.setAttribute('b',tB);tg.instanceCount=0;
const U3={as:U2.as,bi:{value:null},rn:RAUSCH,hell:{value:new THREE.Color()}},tropf=new THREE.Mesh(tg,new THREE.ShaderMaterial({uniforms:U3,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,
 vertexShader:'attribute vec4 a,b;uniform float as;varying vec2 q,p_;varying vec4 b_;void main(){q=position.xy;b_=b;/* wer laeuft, wird laenglich */vec2 g=a.z*vec2(1.,1.+a.w);p_=a.xy;gl_Position=vec4(a.xy+position.xy*g*vec2(1./as,1.),0.,1.);}',
 /* b: Deckkraft, Schnee (1) oder Wasser (0), Zufall, Schweif */
 fragmentShader:`uniform sampler2D bi,rn;uniform vec3 hell;varying vec2 q,p_;varying vec4 b_;void main(){vec4 n=texture2D(rn,q*.055+b_.z);float w=atan(q.y,q.x),r=length(q),ra=.82+.08*sin(w*2.+b_.z*40.)+.07*sin(w*3.+b_.z*17.);r+=b_.y*(n.r-.5)*1.1;/* unten bauchig, oben schmal */r*=1.+.30*b_.w*smoothstep(-.2,1.,q.y);
 float d=r/ra;if(d>1.)discard;float a=1.-smoothstep(.86,1.,d);/* Tropfen: kleine Linse, das Bild steht darin auf dem Kopf */vec2 u=clamp(.5-q*(.30+.16*d*d)+p_*.10,0.,1.);vec3 c=texture2D(bi,u).rgb;c*=1.-.50*smoothstep(.55,1.,d)*smoothstep(-.7,.7,q.y);c+=.28*smoothstep(.20,.0,length(q-vec2(-.24,.36)))+.16*smoothstep(.60,.95,d)*smoothstep(.2,-.8,q.y);
 /* Schnee: matt, koernig, in der Mitte dichter */vec3 s=hell*(.88+.22*n.g);float sa=(1.-smoothstep(.35,1.,d))*(.70+.40*n.b);gl_FragColor=vec4(mix(c,s,b_.y),mix(a*.92,sa,b_.y)*b_.x);}`}));tropf.frustumCulled=false;tropf.visible=false;S.add(tropf);
let bild=null,bz_=0,nass=0,z_=0;const zu=()=>{z_=(z_*16807+11)%2147483647;return z_/2147483647};z_=4711;
const neu=(k,x,y,r)=>{if(T.length>=N){const i=T.findIndex(t=>t.a<.3);T.splice(i<0?0:i,1)}T.push({x,y,r,t:0,s:1,a:.95*k,v:0,z:zu(),ab:1.0+1.6*zu(),l:3.2+4.5*zu(),lauf:zu()<.55?1:0,w:0})},
/* ein Schwall trifft das Glas: die Mitte bleibt eher frei, damit man weiter sieht, wohin man faehrt */
 treffer=(k,n)=>{for(let i=0;i<n;i++){let x,y,c=0;do{x=zu()*2-1;y=zu()*2-1}while(++c<9&&x*x*1.3+y*y*.75<.42*zu()+.16);neu(k,x*.98,y*.98,(.011+.040*Math.pow(zu(),2.4))*(grob&&innerWidth<innerHeight?.72:1))}};
const hol=()=>{/* fuer die Spiegelung in den Tropfen reicht die Bildmitte, alle paar Bilder neu */const W=R3.domElement.width,H=R3.domElement.height,w=Math.min(512,W),h=Math.min(512,H);if(!bild||bild.image.width!=w||bild.image.height!=h){bild?.dispose();bild=new THREE.FramebufferTexture(w,h);bild.minFilter=bild.magFilter=THREE.LinearFilter;bild.generateMipmaps=false;U3.bi.value=bild;bz_=0}if(bz_--<=0){bz_=5;R3.copyFramebufferToTexture(new THREE.Vector2((W-w)>>1,(H-h)>>1),bild)}};
let vis=0,lt=null,la=0,sichtbar=false;
const vor=C=>{/* vor dem Bild: wo steht die Sonne, und ist sie stark genug? */scharf=false;probe.visible=false;sichtbar=false;if(!an||AUS.offen||window.LADEN?.offen||!SP.licht||BEGEH_innen())return;const u=HK.material.uniforms,k=u.scheibe.value*(1-u.vorn.value.w);if(k<.05||SP.licht.z<-.02&&u.scheibe.value<.5)return;
  L.copy(SP.licht).multiplyScalar(1e4).add(C.position).project(C);const v=O_.copy(SP.licht).transformDirection(C.matrixWorldInverse);if(v.z>-.05)return;SO_.copy(L);const r=Math.max(Math.abs(L.x),Math.abs(L.y));if(r>1.02)return;sichtbar=true;
  for(const e of Q)if(e.w&&gl.getQueryParameter(e.q,gl.QUERY_RESULT_AVAILABLE)){e.v=gl.getQueryParameter(e.q,gl.QUERY_RESULT)?1:0;e.w=0}
  ta=(ta+1)%5;const f=.0075*C.projectionMatrix.elements[5];U1.o.value.set(L.x+TAP[ta][0]*f/C.aspect,L.y+TAP[ta][1]*f);U1.g.value.set(f*.22/C.aspect,f*.22);scharf=probe.visible=true},
 BEGEH_innen=()=>window.BEGEH?.innen,O_=new THREE.Vector3(),
 nach=C=>{probe.visible=false;scharf=false;const t=SP.tz,dt=lt==null?0:cl(t-lt,0,.1);lt=t;if(!an){if(T.length)T.length=0;return}
  /* ---- Stern ---- */let z=0;if(sichtbar){z=(Q[0].v+Q[1].v+Q[2].v+Q[3].v+Q[4].v)/5;/* Wolke davor */if(window.STIMM)z*=sm(.35,.95,STIMM.wolke(C.position.x,C.position.y))}else for(const e of Q)e.v=0;vis+=(z-vis)*(1-Math.exp(-dt/.09));
  if(vis>.01&&sichtbar){const el=Math.asin(cl(SP.licht.z,-1,1))/RAD,ra=Math.max(Math.abs(SO_.x),Math.abs(SO_.y));U2.as.value=C.aspect;U2.k.value=vis*(1-.75*sm(.72,1.02,ra))*HK.material.uniforms.scheibe.value*.92;U2.st.value=.55+.25*sm(3,14,el);U2.kn.value=GRAFIK.stufe<2?.30:.10;const f=U2.fa.value.copy(SO.color),m=Math.max(f.r,f.g,f.b,1e-3);f.multiplyScalar(1/m).lerp(W_,.25)}stern.visible=vis>.01&&sichtbar;
  /* ---- Faceshot ---- */const w=typeof SCHLEIER!='undefined'?SCHLEIER.w:0;if(w>.26&&w>la+.0005){nass+=(w-la)*(grob?30:44)}la=w;if(nass>=1){const n=Math.floor(nass);nass-=n;treffer(cl(.55+w*.6,0,1),n)}
  let n=0;const pf=AUS.offen||LIFT.l&&T.length>12;if(pf)T.length=0;for(let i=T.length-1;i>=0;i--){const q=T[i];q.t+=dt;/* erst Schnee, dann Wasser */q.s=1-sm(q.ab*.35,q.ab,q.t);if(q.lauf&&q.t>q.ab+.4*q.z){q.v+=((.10+7*q.r)*(.4+.6*Math.sin(q.t*3.1+q.z*9)**2)-q.v)*Math.min(1,dt*2.4);q.y-=q.v*dt;q.x+=Math.sin(q.t*2.3+q.z*30)*q.v*dt*.18;q.r=Math.max(.006,q.r-dt*.0035);q.w=Math.min(1,q.v*3.2)}q.al=q.a*(1-sm(q.l*.62,q.l,q.t))*sm(0,.05,q.t);if(q.t>q.l||q.y<-1.15)T.splice(i,1)}
  for(const q of T){tA.array.set([q.x,q.y,q.r*(1+1.5*q.s*q.s),q.w*.9],n*4);tB.array.set([q.al,q.s,q.z,q.w],n*4);n++}tropf.visible=n>0;if(n){tg.instanceCount=n;tA.needsUpdate=tB.needsUpdate=true;U2.as.value=C.aspect;hol();/* Schnee am Glas ist so hell wie die Umgebung */U3.hell.value.setRGB(...hell_())}
  if(stern.visible||tropf.visible){const a=R3.autoClear,e=R3.shadowMap.autoUpdate,s=R3.info.autoReset;R3.autoClear=false;R3.shadowMap.autoUpdate=false;R3.render(S,K);R3.autoClear=a;R3.shadowMap.autoUpdate=e}},
 W_=new THREE.Color(1,1,1),hell_=()=>{const k=cl((SO.intensity*.20+HIM.intensity*.30)*R3.toneMappingExposure/2.1,.10,1.05),f=HIM.color,g=SO.color;return[g.r,g.g,g.b].map((x,i)=>cl((.86+.14*x)*(.86+.14*[f.r,f.g,f.b][i])*Math.pow(k,.4)*1.02,0,1))};
{const z=BILD.zeig;BILD.zeig=function(Z,C){const m=Z===SZ&&C===KA;if(m)vor(C);const r=z.call(this,Z,C);if(m)nach(C);return r}}
/* ---- Schalter unter Grafik ---- */
{const w=$('graf'),h=document.createElement('h2'),d=document.createElement('div');h.textContent='Licht in der Linse';d.id='linsW';d.className='reihe';d.setAttribute('role','group');d.setAttribute('aria-label','Sonnenstern, Flecken und Tropfen in der Linse');d.innerHTML='<button type="button" data-l="1">An</button><button type="button" data-l="">Aus</button>';w.after(h,d);const zeig=()=>{for(const b of d.children)b.setAttribute('aria-pressed',!!b.dataset.l==an)};d.onclick=e=>{const b=e.target.closest('button');if(!b)return;an=!!b.dataset.l;speich.setz('linse',an);zeig()};zeig()}
return{get an(){return an},get vis(){return vis},T,treffer,/* fuer Tests */Q}})();
window.LINSE=LINSE;
