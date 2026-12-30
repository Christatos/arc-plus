/* ---------- Der Wind holt den Schnee von den Baeumen ----------
   In Boeen oft, bei Ruhe nur ab und zu rutscht er von selbst herunter: erst Brocken, dann eine Wolke, die mit dem Wind davonzieht. Was beim Vorbeifahren vom Baum staubt, macht windstoss.js.
   Alles bewegt die Grafikkarte, der Prozessor waehlt nur aus, wo es rieselt. An der Fahrt aendert es nichts */
const LUFT=(()=>{
/* ---- Schnee rieselt von einem Baum ---- */
const RIES=(()=>{const E=grob?5:8,N=grob?190:420,g=new THREE.BufferGeometry(),a=new Float32Array(E*N*3),b=new Float32Array(E*N*4);for(let i=0;i<E*N;i++){const j=i%N;a.set([Math.floor(i/N),j/N,zuf(i*1.33+.7)],i*3);b.set([zuf(i*2.19+.3),zuf(i*3.71+.6),zuf(i*5.57+.1),zuf(i*6.11+.8)],i*4)}g.setAttribute('position',new THREE.BufferAttribute(a,3));g.setAttribute('b',new THREE.BufferAttribute(b,4));
 const P=[],Z=[],W=[];for(let i=0;i<E;i++){P.push(new THREE.Vector4(0,0,0,1));Z.push(new THREE.Vector4(99,0,1,0));W.push(new THREE.Vector4(0,0,0,0))}
 const u={P:{value:P},Z:{value:Z},W:{value:W},h:{value:600},rn:RAUSCH,sha:SHA,shb:SHB,so:SONNE,wk:{value:1},hell:{value:new THREE.Color()},dun:{value:new THREE.Color()}},m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,vertexShader:`#define E_ ${E}
attribute vec4 b;uniform vec4 P[E_],Z[E_],W[E_];uniform float h,wk;uniform vec3 so;uniform sampler2D sha;uniform vec4 shb;varying float a_,li_,s_,k_;varying vec2 o_;
/* P: Baum (Fuss, Hoehe). Z: Zeit, Staerke, Kronenradius, Zufall. W: Wind, Hangneigung */
void main(){int i=int(position.x+.5);vec4 p=P[i],z=Z[i],w=W[i];float t=z.x,j=position.y,s=position.z;a_=0.;gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;if(t>9.||j>z.y)return;
 /* oben loest es sich zuerst, was herunterfaellt, nimmt die Aeste darunter mit */float u=1.-pow(b.x,.62)*.96,ab=(1.-u)*1.5+.35*s*s,tau=t-ab;if(tau<0.)return;float gr=b.w,art=gr<.44?0.:gr<.88?1.:2.;/* 0 Wolke, 1 Koerner, 2 Brocken */
 float an=6.2832*b.y+z.w*6.,q=sqrt(b.z)*z.z*(1.08-.95*u),g=art<.5?mix(1.0,2.5,s):art<1.5?mix(1.6,3.6,s):7.,fr=g/9.81*1.2,f=g*(tau-fr*(1.-exp(-tau/fr)));/* Fall mit Luftwiderstand */
 vec3 x=vec3(p.xy+vec2(cos(an),sin(an))*(q+(art<.5?.32:.12)*tau),p.z+p.w*(.14+.80*u)-f);x.xy+=w.xy*tau*(art<.5?.80:art<1.5?.60:.10)*(1.-exp(-tau*1.4))+vec2(sin(tau*1.7+s*40.),cos(tau*1.4+s*31.))*.10*min(tau,2.);
 float bo=p.z+dot(w.zw,x.xy-p.xy),l=art<.5?mix(2.2,4.6,b.y):8.;a_=smoothstep(0.,.18,tau)*(1.-smoothstep(.55*l,l,tau))*smoothstep(-.02,.35,x.z-bo);if(a_<.01)return;
 vec4 v=viewMatrix*vec4(x,1.);float d=max(-v.z,.05);gl_Position=projectionMatrix*v;float r=art<.5?mix(.22,.75,s*s)*(.50+.50*min(tau,2.4)):art<1.5?mix(.012,.034,s):mix(.035,.085,s),pz=2.*r*projectionMatrix[1][1]*h*.5/d,mi=art<.5?1.:1.7;gl_PointSize=clamp(pz,mi,h*.55);
 a_*=min(1.,pz/mi)*(art<.5?.27*smoothstep(.6,2.4,d):.95);k_=art;s_=s;o_=vec2(b.x*7.+tau*.03,b.y*5.-tau*.05);li_=textureLod(sha,(x.xy-shb.xy)/shb.zw,0.).r*wk*(.45+.55*u)*(1.+.9*pow(max(dot(normalize(x-cameraPosition),so),0.),6.));}`,
 fragmentShader:`uniform sampler2D rn;uniform vec3 hell,dun;varying float a_,li_,s_,k_;varying vec2 o_;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float a;vec3 c=mix(dun,hell,li_);if(k_<.5){float n=texture2D(rn,o_+q*.085).r*.6+texture2D(rn,o_*1.7+q*.21).r*.4;a=(1.-r*r)*smoothstep(.34,.68,n+.16*(1.-r));c*=.86+.30*smoothstep(-.6,.7,-q.y+(n-.5));}else a=k_<1.5?1.-smoothstep(.45,1.,r):1.-smoothstep(.75,1.,r);a*=a_;if(a<.005)discard;gl_FragColor=vec4(c,min(a,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));m.frustumCulled=false;m.visible=false;m.renderOrder=6;SZ.add(m);
 const T=[];for(let i=0;i<E;i++)T.push({t:99,b:null});return{m,u,T,E,
 los(b,k,wx,wy,wv,SPT){let i=T.findIndex(q=>q.t>8);if(i<0)return false;const e=1.5,h=(x,y)=>SPT.hoehe(x,y),z=b.z??h(b.x,b.y);T[i]={t:0,b};P[i].set(b.x,b.y,z,b.h);Z[i].set(0,cl(k*(NEUS.cm<4?.55:1),.2,1),Math.max(.7,(b.b||b.h)*.17),zuf(b.x*.31+b.y*.17));W[i].set(wx*wv,wy*wv,(h(b.x+e,b.y)-h(b.x-e,b.y))/2/e,(h(b.x,b.y+e)-h(b.x,b.y-e))/2/e);return true},
 takt(dt){let n=0;T.forEach((q,i)=>{if(q.t<9){q.t+=dt;Z[i].x=q.t;n++}});return n}}})();
/* ---- Welche Baeume stehen hier? Am Arlberg nach Stuecken, am Freien Berg aus einem Raster ueber die Liste ---- */
let RT=null,RM=null;const G_=40,um=(T,x,y)=>{if(T.baumStueck)return T.baumStueck(x,y)||[];if(RT!==T){RT=T;RM=new Map();for(const b of T.baumListe||[]){if(b.r===.26)continue;/* Kirschbaeume tragen Blueten, keinen Schnee */const k=Math.floor(b.x/G_)*100003+Math.floor(b.y/G_);(RM.get(k)||RM.set(k,[]).get(k)).push(b)}}const a=Math.floor(x/G_),b=Math.floor(y/G_),O=[];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const l=RM.get((a+i)*100003+b+j);if(l)O.push(...l)}return O},
 gut=b=>b.h>3.4&&b.art!==4&&b.art!==5&&b.art!==6&&b.art!==7;
let nr=1,wart=0,lt=null;const letzte=new Map(),B_=new THREE.Vector3(),
 frisch=(b,t)=>{const k=Math.round(b.x*4)*1e6+Math.round(b.y*4);if(t-(letzte.get(k)??-1e9)<45&&t>=(letzte.get(k)??0))return false;if(letzte.size>400)letzte.clear();letzte.set(k,t);return true};
const still=()=>{RIES.m.visible=false},
 vor=C=>{const T=SP.T;if(!T||!SP.licht)return;const t=SP.tz,dt=lt==null?0:cl(t-lt,0,.1);lt=t;if(AUS.offen||window.BEGEH?.innen){still();return}const p=C.position,h=R3.domElement.height,[wx,wy,bo]=window.STIMM?STIMM.wind:[1,0,0];
  /* Baeume */const l=RIES.takt(dt);wart-=dt;if(wart<0&&dt>0){wart=.32;C.getWorldDirection(B_);const d=Math.hypot(B_.x,B_.y)||1,fx=B_.x/d,fy=B_.y/d,L=um(T,p.x+fx*26,p.y+fy*26);/* im Wind oft, bei Ruhe nur ab und zu eines */if(L.length&&zuf(nr++*1.7)<.045+.62*bo){for(let i=0;i<14;i++){const b=L[Math.floor(zuf(nr++*2.3)*L.length)],x=b.x-p.x,y=b.y-p.y,q=Math.hypot(x,y);if(q<7||q>58||(x*fx+y*fy)/q<.62||!gut(b)||!frisch(b,t))continue;RIES.los(b,mix(.45,1,zuf(nr++)),wx,wy,.5+3.4*bo,T);break}}}
  RIES.m.visible=l>0;if(l&&window.STIMM){const u=RIES.u;u.h.value=h;STIMM.hell(u.hell.value,1.45);u.dun.value.copy(HIM.color).multiplyScalar(HIM.intensity*.60);u.wk.value=STIMM.wolke(p.x,p.y)}};
{const z=BILD.zeig;BILD.zeig=function(Z,C){if(Z===SZ){if(C===KA)vor(C);else still()}return z.call(this,Z,C)}}
{const a=AUS.takt;AUS.takt=function(dt){still();return a.call(this,dt)}}
return{RIES,um,gut,los:(b,k=1,wv=.6)=>RIES.los(b,k,...(window.STIMM?STIMM.wind.slice(0,2):[1,0]),wv,SP.T)}})();
window.LUFT=LUFT;
