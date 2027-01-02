/* ---------- Schnee und Fels ----------
   Feinheiten rechnet die Grafikkarte: Windrillen, Koerner, Verwehungen, Glitzer, dazu Fels mit Schichten, wo es zu steil fuer Schnee ist.
   SHA: vorab gerechneter Bergschatten (r) und Licht in Mulden (g) */
const SPU={value:null},SPV={value:null},FEI={value:new THREE.Vector3(0,0,-1)},SPM={value:new THREE.Vector4(0,0,27,0)},FEQ={value:new THREE.Vector3(0,0,-1)},FLT={value:null},FLQ={value:new THREE.Vector2()};
/* Selbst gebaute Kicker (kicker.js) haben ein eigenes Netz. Dort, wo es liegt, wird das Gelaende ausgeschnitten. n: wie viele in der Naehe stehen, ohne Kicker null.
   A: Ort der Kante und Richtung, B: der ganze bearbeitete Schnee (von, bis, halbe Breite) und 1, wenn auch rund um den Fahrer alles aus dem eigenen Netz kommt, C: nur Rampe und Kante */
const KIU={n:{value:0},A:{value:[0,1,2,3].map(()=>new THREE.Vector4(0,0,0,1))},B:{value:[0,1,2,3].map(()=>new THREE.Vector4())},C:{value:[0,1,2,3].map(()=>new THREE.Vector4())}},KICK_GL=`uniform int kiN;uniform vec4 kiA[4],kiB[4],kiC[4];
bool ki_(vec2 P,bool eng,float r){for(int i=0;i<4;i++){if(i>=kiN)break;vec2 d=P-kiA[i].xy;float s=dot(d,kiA[i].zw),q=abs(d.x*kiA[i].w-d.y*kiA[i].z);vec4 k=eng&&kiB[i].w<.5?kiC[i]:kiB[i];if(s>k.x+r&&s<k.y-r&&q<k.z-r)return true;}return false;}
`;
const SPUR_=`uniform sampler2D spu,spv;uniform vec4 spm;uniform vec3 feq,fei;
/* nah am Fahrer die feine Karte, weiter weg die grosse */
float spgr_=0.;vec4 spl(vec2 P){vec2 a=abs(P-spm.xy);float m=max(a.x,a.y)+spgr_*99.;if(m<9.2)return textureLod(spv,P/24.,0.);vec4 g=textureLod(spu,P/64.,0.);return m<10.4?mix(textureLod(spv,P/24.,0.),g,(m-9.2)/1.2):g;}
float sphoch(vec2 P){vec4 s=spl(P)*1.2;float k=smoothstep(.0,.05+.7*s.g,s.r);return s.g*(1.-k)-s.r;}
float spgest(vec2 P){vec4 s=spl(P)*1.2;return smoothstep(.004,.07,s.r+s.g);}
float sprand(vec2 P){vec2 a=abs(P-spm.xy);return spm.w*(1.-smoothstep(spm.z-3.,spm.z,max(a.x,a.y)));}
float spklump(vec2 P){return (textureLod(rn,P/1.45,0.).r-.5)*.085+(textureLod(rn,P.yx/.52,0.).r-.5)*.034;}
float spall(vec2 P){vec4 s=spl(P)*1.2;float k=smoothstep(.0,.05+.7*s.g,s.r);return s.g*(1.-k)-s.r+spklump(P)*smoothstep(.004,.07,s.r+s.g)*mix(1.,.2,smoothstep(.02,.16,s.r-s.g*.4))*smoothstep(.03,.17,s.r+s.g);}
`;
/* Pistenrand: s Meter ausserhalb der gewalzten Flaeche. Das Geraet schiebt am Rand einen lockeren Wall zusammen, mal kraeftig, mal fast weg, dahinter liegt der unberuehrte Schnee hoeher und laeuft in ein paar Metern aus. Nur Zeichnung, gefahren wird auf dem glatten Hang */
const /* 1, wenn im feinen Netz um den Fahrer ein Pistenrand liegt */KAN={value:0},KANTE_=`float kaH_(float s,float A,float B){return A*smoothstep(-.05,.12,s)*(1.-smoothstep(.16,1.05,s))+B*smoothstep(-.03,.34,s)*(1.-smoothstep(1.3,5.,s));}
/* Abstand vom Rand, innen plus: glatte Flaeche durch die Rasterpunkte samt Gefaelle, sonst knickt die Linie an jedem Feld. rv: Richtung nach aussen */
float kaS_(sampler2D sha,vec4 shb,vec2 P,out vec2 rv){vec2 g=vec2(textureSize(sha,0)),q=(P-shb.xy)/shb.zw*g-.5,i=floor(q+.5),f=q-i;ivec2 I=ivec2(i),M=ivec2(g)-1;vec3 a=vec3(.5*(.5-f.x)*(.5-f.x),.75-f.x*f.x,.5*(.5+f.x)*(.5+f.x)),b=vec3(.5*(.5-f.y)*(.5-f.y),.75-f.y*f.y,.5*(.5+f.y)*(.5+f.y)),c=vec3(f.x-.5,-2.*f.x,f.x+.5),d=vec3(f.y-.5,-2.*f.y,f.y+.5);float v=0.;rv=vec2(0.);
 for(int y=0;y<3;y++){vec3 z=vec3(texelFetch(sha,clamp(I+ivec2(-1,y-1),ivec2(0),M),0).b,texelFetch(sha,clamp(I+ivec2(0,y-1),ivec2(0),M),0).b,texelFetch(sha,clamp(I+ivec2(1,y-1),ivec2(0),M),0).b);v+=dot(a,z)*b[y];rv-=vec2(dot(c,z)*b[y],dot(a,z)*d[y]);}
 rv*=g/shb.zw;rv/=max(length(rv),1e-5);return(v*255.-128.)*.125;}
/* x: Hoehe des Walls, y: die Boeschung dahinter, z: wie weit der Rand ausfranst */
vec3 kaA_(sampler2D rn,vec2 P){float a=textureLod(rn,P/19.+.6,0.).r,b=textureLod(rn,P.yx/1.15,0.).r,c=textureLod(rn,P/2.9+.17,0.).r;return vec3((.020+.190*smoothstep(.38,.64,a))*smoothstep(.16,.66,b),.10+.14*a,(c-.5)*.40);}
`;
/* Spurbaender ausserhalb der Karte weiterzeichnen, innerhalb weglassen */
const LOCH_='{vec2 l_=abs(vP_.xy-spm.xy);if(spm.w>.5&&max(l_.x,l_.y)<spm.z-1.5)discard;}';
/* Bergschatten fuer beliebigen Sonnenstand: H Hoehen im Raster, Spalte i nach Osten, Zeile j in Richtung jy (1 Nord, -1 Sued). Schreibt 0 bis 255 nach D ab Kanal 0 */
function*schattenKarte_(H,NX,NY,dg,l,jy,D,ziel,a,b){const x=l[0],y=l[1]*jy,quer=Math.abs(x)>=Math.abs(y),A=quer?NX:NY,B=quer?NY:NX,m=quer?x:y,q=quer?y:x,f=q/Math.max(1e-4,Math.abs(m)),ab=dg*l[2]/Math.max(1e-4,Math.abs(m)),S=new Float32Array(NX*NY),id=quer?(p,r)=>r*NX+p:(p,r)=>p*NX+r,auf=m<0;
 const zeile=n=>{const p=auf?n:A-1-n,v=auf?p-1:p+1;for(let r=0;r<B;r++){const o=id(p,r),h=H[o];let u=-1e9;if(n){const w=r+f,k=Math.floor(w),t=w-k,c=k<0?0:k>B-1?B-1:k,d=k+1<0?0:k+1>B-1?B-1:k+1;u=S[id(v,c)]*(1-t)+S[id(v,d)]*t-ab}S[o]=u>h?u:h;D[ziel(o)]=255*(1-sm(a,b,u-h))}};
 for(let n=0;n<A;n++){if(!(n&15))yield;zeile(n)}}
/* in einem Zug, fuer die Regler */const schattenKarte=(...a)=>laufG(schattenKarte_(...a));
const NAHQ={value:new THREE.Vector3(1e6,1e6,0)},SONNE={value:new THREE.Vector3(0,0,1)},DUNST={value:new THREE.Color(.56,.70,.88)},/* Nebelfarbe fuer die Kulisse, so wie sie three.js den anderen Stoffen gibt */WETT_F={value:new THREE.Color(1,1,1)},WETT_V={value:0},weiss=(p=0)=>{const t=new THREE.DataTexture(new Uint8Array([255,255,p,255]),1,1);t.needsUpdate=true;return t},SHA={value:weiss()},SART={value:0},SHB={value:new THREE.Vector4(0,0,1,1)},RIL={value:weiss()},NES={value:0},/* 1 auf der Streif: vereiste Rennpiste innerhalb der Netze */RENP={value:0},
/* Kirschhaine am freien Berg: Mitte, Radius, Staerke. Dort liegen Bluetenblaetter im Schnee */
BLU={value:Array.from({length:8},()=>new THREE.Vector4(0,0,1,0))},/* Gelaendezeichnung: 0 wie die Sonne es zeigt, 1 sehr deutlich, etwa wie durch eine Kontrastbrille */KON={value:.7},/* Glitzern der Schneekristalle, 1 ist kraeftig */GLITZ={value:1};
/* Neuschnee in Zentimetern, 30 ist der gewohnte Stand. f: Faktor auf die lockere Schicht, senk: so viel tiefer stecken Felsen und Latschen im Schnee. mehr: Meter, um die der lockere Schnee ueber 30 cm zusaetzlich tiefer ist, bei 100 cm volle 48 cm */
const NEUS={cm:30,f:1,senk:0,mehr:0,setz(cm){this.cm=cm;this.f=cm<30?mix(.1,1,cm/30):1+.75*(cm-30)/70;this.mehr=cm<30?0:.48*(cm-30)/70;this.senk=(cm-30)/100*(cm<30?.9:1.15)+this.mehr;NES.value=cm<30?(cm-30)/30:(cm-30)/70}};
const RAUSCH=(()=>{const n=256,H=new Float32Array(n*n);const z=(i,j,m,s)=>zuf(((i%m+m)%m)*17.3+((j%m+m)%m)*311.7+s);
 for(const[m,a]of[[4,.5],[8,.32],[16,.26],[32,.17],[64,.1],[128,.055]])for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*m,v=y/n*m,i=Math.floor(u),j=Math.floor(v),f=u-i,g=v-j,F=f*f*(3-2*f),G=g*g*(3-2*g);H[y*n+x]+=a*((z(i,j,m,m)*(1-F)+z(i+1,j,m,m)*F)*(1-G)+(z(i,j+1,m,m)*(1-F)+z(i+1,j+1,m,m)*F)*G-.5)}
 const d=new Uint8Array(n*n*4),h=(x,y)=>H[((y+n)%n)*n+(x+n)%n];for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=(y*n+x)*4;d[k]=cl(128+h(x,y)*190,0,255);d[k+1]=cl(128+(h(x+1,y)-h(x-1,y))*900,0,255);d[k+2]=cl(128+(h(x,y+1)-h(x,y-1))*900,0,255);d[k+3]=zuf(x*3.7+y*91.3)*255}
 const t=new THREE.DataTexture(d,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return{value:t}})();
/* Schatten der Schneewolke, siehe pulverwolke.js. t: wie dicht (r) und wie weit vorne (g), m: Mitte und Massstab, x und y: quer zur Sonne, k: wie stark */
const WOLKS={t:{value:null},m:{value:new THREE.Vector4()},x:{value:new THREE.Vector3()},y:{value:new THREE.Vector3()},k:{value:0}},WOLKS_U={woT:WOLKS.t,woM:WOLKS.m,woX:WOLKS.x,woY:WOLKS.y,woK:WOLKS.k,woS:SONNE},WOLKS_=`if(woK>0.){vec3 r_=vP_-woM.xyz;vec2 q_=vec2(dot(r_,woX),dot(r_,woY))*woM.w+.5;if(min(q_.x,q_.y)>0.&&max(q_.x,q_.y)<1.){vec2 w_=texture2D(woT,q_).rg;reflectedLight.directDiffuse*=1.-woK*w_.r*smoothstep(1.4,-.6,dot(r_,woS)-(w_.g-.498)*64.);}}`;
/* Bergschatten fuer alles, was auf dem Gelaende steht */
const SCHATTEN_='vec2 sh_=texture2D(sha,(vP_.xy-shb.xy)/shb.zw).rg;\n#if defined(SCHNEE_)&&defined(USE_FOG)\n/* Wolkenschatten, siehe wolken.js. Andere Stoffe bekommen ihn schon beim Licht */if(stW.w>0.)sh_.r*=wolke_(vP_.xy);\n#endif\nreflectedLight.directDiffuse*=sh_.r;reflectedLight.directSpecular*=sh_.r;';
function schattig(m,loch){if(!m||m.userData.sch||!m.isMeshLambertMaterial&&!m.isMeshStandardMaterial&&!m.isMeshBasicMaterial)return m;m.userData.sch=1;const vor=Object.hasOwn(m,'onBeforeCompile')?m.onBeforeCompile:null,key=vor?vor.toString():'';m.customProgramCacheKey=()=>'sch'+!!loch+key;m.onBeforeCompile=(s,re)=>{vor?.call(m,s,re);Object.assign(s.uniforms,{sha:SHA,shb:SHB,spm:SPM,...WOLKS_U});s.vertexShader='varying vec3 vP_;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 vec4 w_=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 w_=instanceMatrix*w_;
 #endif
 vP_=(modelMatrix*w_).xyz;`);s.fragmentShader='varying vec3 vP_;uniform sampler2D sha,woT;uniform vec4 shb,spm,woM;uniform vec3 woX,woY,woS;uniform float woK;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+(loch?LOCH_:'')).replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+SCHATTEN_+WOLKS_)};return m}
/* Relief: Flaechen, die sich auch nur leicht von der Sonne wegneigen, werden stufenlos dunkler und blauer, Mulden ebenso, Kuppen heller.
   Weisser Schnee in voller Sonne liegt am oberen Ende der Helligkeit, darum rueckt der Grundton etwas herunter und laesst Platz fuer die Formen */
const RELIEF_=`{vec2 so_=normalize(sonne.xy+1e-5);float ne_=dot(N0.xy,so_),qu_=dot(N0.xy,vec2(-so_.y,so_.x)),z_=ne_<0.?-.66*(1.-exp(ne_*4.4)):.26*(1.-exp(-ne_*7.));
 /* Streiflicht quer zur Sonne formt auch Haenge, die genau in der Sonne liegen */z_+=.34*tanh(qu_*2.6)*smoothstep(-.25,.2,ne_)-.10*smoothstep(.15,.5,ne_);
 float mu_=(sh_.g<.76?.48:.24)*tanh((sh_.g-.76)*(sh_.g<.76?4.2:9.));vec3 f_=exp(kon*(1.-fels_)*(1.3*z_+1.15*mu_-.10-.22*pow(max(dot(normalize(vP_-cameraPosition),sonne),0.),3.))*mix(vec3(1.18,1.,.78),vec3(1.12,1.,.84),sh_.r*smoothstep(.0,.22,dot(N0,sonne))));/* blau wird nur, was im Schatten liegt */reflectedLight.directDiffuse*=f_;reflectedLight.indirectDiffuse*=mix(vec3(1.),f_,.55);}`;
/* gebrochener Fels fuer Waende und steiles Gelaende: dieselben Bruchflaechen (muster.js, 5) in vier Massen von 130 bis 2 m. Die kleinen verschwinden mit der Entfernung, bevor man sie als Wiederholung sieht. Aus der Neigung jeder Flaeche folgt, wo Schnee liegen bleibt.
   w und a: grobes Rauschen, halt: 1, wo nur Absaetze Schnee halten. Heraus kommen Farbe, Richtung n_, Schnee s_ und der eigene Schatten d_ */
const FELSB_=`uniform mediump sampler2DArray mus;uniform float mub;
vec3 felsb_(vec3 P,vec3 N,float d,vec4 w,vec4 a,float halt,vec3 so,out vec3 n_,out float s_,out float d_){
 float gx=smoothstep(.42,.58,abs(N.x)/(abs(N.x)+abs(N.y)+1e-3)+(a.g-.5)*.3),wa,z;/* nur sanft verbogen, sonst wird Marmor daraus */{vec4 W=textureLod(rn,vec2(P.x+P.y*.27,P.z*1.1-P.y*.2)/330.,4.);wa=(W.r-.5)*15.;z=P.z+P.x*.17-P.y*.11+(textureLod(rn,vec2(P.y-P.x*.3,P.z*.7)/410.+.3,4.).r-.5)*18.;}float h1=(P.x+wa)*1.42,h2=(P.y-wa)*1.42;
 float g1=1.-smoothstep(330.,1300.,d),g2=1.-smoothstep(55.,210.,d),g3=1.-smoothstep(12.,46.,d),g4=1.-smoothstep(4.,15.,d);
 #define FB_(S,O) mix(texture(mus,vec3(h1/S+O,z/S,5.)),texture(mus,vec3(h2/S+O+.37,z/S,5.)),gx)
 vec4 q0=FB_(131.,.0),q1=FB_(34.3,.21),q2=vec4(.5,.5,.5,.66),q3=q2,q4=q2;if(g2>.01)q2=FB_(8.9,.53);if(g3>.01)q3=FB_(2.33,.71);if(g4>.01)q4=FB_(.61,.13);
 vec2 b0=(q0.rg-.5)*2.1+(q1.rg-.5)*2.5*g1,b1=(q2.rg-.5)*1.9*g2,b2=(q3.rg-.5)*1.5*g3+(q4.rg-.5)*1.3*g4,b=(b0+b1+b2)*mub,c=(b0*1.1+b1*.50+b2*.32)*mub;
 n_=normalize(N-vec3(b.x*(1.-gx),b.x*gx,b.y));
 float nz=normalize(N-vec3(c.x*(1.-gx),c.x*gx,c.y)).z+((a.r-.5)*.60+(w.r-.5)*.62)*mix(.35,1.,smoothstep(.28,.58,N.z))+(.45-q1.b)*.20*mub+2.1*max(0.,N.z-.50)-.54+nes*(nes>0.?.17:.13)-halt*.10;s_=smoothstep(.0,.10,nz);
 /* Farbe: heller Kalk im Norden, dunkler Gneis im Sueden, jede Platte ein eigener Ton */
 float t0=(q0.a-.66)*mub,t1=(q1.a-.66)*g1*mub,t2=(q2.a-.66)*g2*mub,t3=((q3.a-.66)*g3+(q4.a-.66)*g4*.8)*mub,v=clamp(.52+(w.r-.5)*.5+(a.r-.5)*.45+t0*.7+t1*.75+t2*.7+t3*.5,0.,1.);
 float kalk=clamp(smoothstep(.36,.64,texture2D(rn,P.xy/5900.+.21).r)*.5+sart*smoothstep(-900.,4200.,P.y)*.62+(1.-sart)*.2,0.,1.);
 vec3 f=mix(mix(vec3(.085,.082,.088),vec3(.27,.25,.235),v),mix(vec3(.19,.185,.18),vec3(.49,.465,.43),v),kalk);{/* Gebiete mit eigenem Gestein: rötlicher Dolomit, blaues Gletschereis (gebK, siehe welt.js) */vec3 gk=gk_(P.xy);f=mix(f,mix(vec3(.25,.175,.135),vec3(.62,.455,.36),v),gk.x*.85);f=mix(f,mix(vec3(.05,.24,.38),vec3(.55,.80,.90),v),gk.y*.92);}
 vec4 r=mix(texture2D(rn,vec2(h1/18.,z/150.)),texture2D(rn,vec2(h2/18.+.3,z/150.)),gx);f=mix(f,f*vec3(1.30,1.,.72),smoothstep(.56,.72,r.r)*(.30+.35*kalk));f*=1.-.38*smoothstep(.47,.33,r.r)*(1.-.4*kalk);
 /* Kluefte und Kehlen dunkel, dazu der Schatten unter der Schneekante */f*=max(.34,(.48+.52*smoothstep(-.50,-.05,t1))*(.50+.50*smoothstep(-.50,-.05,t2))*(.60+.40*smoothstep(-.50,-.08,t3))*(.62+.38*smoothstep(-.50,-.05,t0)))*(1.-.30*smoothstep(-.10,0.,nz)*(1.-s_));
 /* Vorspruenge werfen Schatten: ein Stueck zur Sonne hin noch einmal in die Hoehe schauen */
 d_=1.;float ns=dot(N,so);if(ns>.02&&mub>.5){vec2 o=vec2(mix(so.x,so.y,gx),so.z/1.42)*1.42/max(.3,ns);float S=d<90.?8.9:34.3,O=d<90.?.53:.21,h0=d<90.?q2.b:q1.b;vec2 u=(gx>.5?vec2(h2/S+O+.37,z/S):vec2(h1/S+O,z/S))+o*.020;float k=texture(mus,vec3(u,5.)).b-h0;d_=1.-.75*smoothstep(.035,.16,k)*(1.-smoothstep(500.,1500.,d));}
 return f;}
`;
/* o.loch: unter dem feinen Stueck um den Fahrer ausschneiden, o.fels: Fels an steilen Stellen, o.fern: Dunst fuer die Kulisse, o.rillen: praeparierte Piste */
/* Pistenrand: prt Deckung (r) und Farbe (g) im 6,5-m-Raster, prl Nullpunkt, Massstab und Deckkraft. Die Linie laeuft entlang der geglaetteten Grenze */
/* Walddichte (r) und wo sie gilt (g); Groesse eines Bildpunkts in 1 m Abstand */const WDT={value:(()=>{const t=new THREE.DataTexture(new Uint8Array(4),1,1);t.needsUpdate=true;return t})()},PXW={value:.0012};
const PRT={value:null},PRL={value:new THREE.Vector4(0,0,1,0)},RAND_=`uniform sampler2D prt;uniform vec4 prl;
float prb(vec2 p){p-=.5;vec2 i=floor(p),f=p-i,g=1.-f,w0=g*g*g/6.,w3=f*f*f/6.,w1=2./3.-.5*f*f*(2.-f),w2=1.-w0-w1-w3,a=w0+w1,b=w2+w3,u=i-.5+w1/a,v=i+1.5+w3/b,s=1./vec2(textureSize(prt,0));
 return a.y*(a.x*textureLod(prt,vec2(u.x,u.y)*s,0.).r+b.x*textureLod(prt,vec2(v.x,u.y)*s,0.).r)+b.y*(a.x*textureLod(prt,vec2(u.x,v.y)*s,0.).r+b.x*textureLod(prt,vec2(v.x,v.y)*s,0.).r);}
`,RAND_GL=`if(prl.w>0.){vec2 dx_=dFdx(vP_.xy),dy_=dFdy(vP_.xy),q_=vec2(vP_.x*prl.z+prl.x,prl.y-vP_.y*prl.z);float r_=textureLod(prt,q_/vec2(textureSize(prt,0)),0.).r;
 if(r_>.02&&r_<.98){float h_=prb(q_);vec2 g_=vec2(prb(q_+vec2(.5,0.))-prb(q_-vec2(.5,0.)),prb(q_-vec2(0.,.5))-prb(q_+vec2(0.,.5)))*prl.z;float l_=length(g_);if(l_>.002){g_/=l_;float a_=abs(h_-.45)/l_,f_=abs(dot(dx_,g_))+abs(dot(dy_,g_)),b_=max(.34,f_*.75),k_=1.-smoothstep(b_-f_*.6-.05,b_+f_*.6+.05,a_);
  float c_=floor(texelFetch(prt,clamp(ivec2(q_),ivec2(0),textureSize(prt,0)-1),0).g*255.+.5);vec3 fa_=c_<1.5?vec3(.015,.13,.72):c_<2.5?vec3(.70,.012,.025):vec3(.012,.014,.02);diffuseColor.rgb=mix(diffuseColor.rgb,fa_,k_*prl.w);}}}
`;
/* Schneearten aus muster.js: der Wind macht Harsch, die Sonne auf Suedhaengen Firn, neben der Piste ist zerfahren, sonst liegt Pulver. Es zaehlen immer nur die zwei staerksten.
   Zweimal gelesen, einmal 8,6 m gross fuer Wellen und Platten, nah einmal 1,9 m gross fuer Koerner und Kanten. Beides blendet mit der Entfernung aus, damit sich nichts sichtbar wiederholt oder flimmert */
const MUST_GL=`float gla_=0.,mh_=0.;if(mua>.5){
 /* wie stark der Wind diesen Hang trifft: ganze Haenge bleiben ruhig, Mulden liegen geschuetzt, Kuppen und Ruecken sind abgeblasen */float ex_=smoothstep(.40,.64,texture2D(rn,vP_.xy/760.+.37).r+(s4_.g-.76)*.7+.03);
 sl_-=(mi_.gb-.5)*vec2(1.,.5)*mix(.28,.72,wind_)*mis_*mix(.75,mix(.70,.25,nah_),ex_)+(gr_.gb-.5)*.34*grs_*mix(.45,.10,ex_);
 float ha_=smoothstep(.30,1.,wind_+(mi_.r-.5)*.6)*(1.-.5*max(nes,0.))*mix(.04,1.,ex_),fi_=smoothstep(.08,.36,-N0.y+(gr_.r-.5)*.3)*(1.-smoothstep(-.35,.75,nes))*.95,zf_=sart*smoothstep(-6.5,-1.2,sd_)*(1.-pk_)*.34;/* Windrippel sind harter Harsch, siehe eis.js */if(rip_>0.){ha_=mix(ha_,1.,rip_*.9);fi_*=1.-.85*rip_;}
 vec4 W_=vec4((1.-ha_)*(1.-fi_),ha_*(1.-fi_),fi_,0.)*(1.-zf_);W_.w=zf_;gla_=dot(W_,vec4(.10,.40,.55,.24));
 float pw_=1.-pf_.x;if(dist_<245.&&pw_>.01){/* auf der gewalzten Piste zaehlen nur die Rillen */int a_=0,b_=1;if(W_.y>W_.x){a_=1;b_=0;}if(W_.z>W_[a_]){b_=a_;a_=2;}else if(W_.z>W_[b_])b_=2;if(W_.w>W_[a_]){b_=a_;a_=3;}else if(W_.w>W_[b_])b_=3;
  float st_=mix(.38,1.,smoothstep(.04,.42,ns0_))*mix(.62,1.,smoothstep(.12,.55,sonne.z));/* an der Schattengrenze wuerde jede Kante aufblitzen */float t0_=W_[b_]/max(W_[a_]+W_[b_],1e-3),mm_=pw_*(1.-smoothstep(22.,130.,dist_)),nn_=pw_*(1.-smoothstep(8.,30.,dist_));const vec4 AM_=vec4(.26,.58,.42,.54),AN_=vec4(.36,.44,.58,.64);
  vec2 um_=vec2(dot(vP_.xy,vec2(.34,.94)),dot(vP_.xy,vec2(-.94,.34)))/8.6;um_+=.05*sin(um_.yx*vec2(2.7,1.9)+vec2(0.,1.7))+.03*sin(um_.yx*vec2(.83,.61));/* sanft verbogen, sonst liegt das Muster in Reih und Glied */vec4 A_=texture(mus,vec3(um_,float(a_))),B_=t0_>.04?texture(mus,vec3(um_,float(b_))):A_;float t_=smoothstep(.15,.85,t0_+(B_.b-A_.b)*.5);
  vec2 s_=mix((A_.rg-.5)*AM_[a_],(B_.rg-.5)*AM_[b_],t_)*mm_;sl_+=(vec2(.34,.94)*s_.x+vec2(-.94,.34)*s_.y)*st_;mh_=(mix(A_.b,B_.b,t_)-.46)*.20*mm_;gla_=mix(gla_,mix(A_.a,B_.a,t_),mm_*.35);
  if(nn_>.01){vec2 un_=vec2(dot(vP_.xy,vec2(.64,.768)),dot(vP_.xy,vec2(-.768,.64)))/1.9;A_=texture(mus,vec3(un_,float(a_)));B_=t0_>.04?texture(mus,vec3(un_,float(b_))):A_;
   s_=mix((A_.rg-.5)*AN_[a_],(B_.rg-.5)*AN_[b_],t_)*nn_;sl_+=(vec2(.64,.768)*s_.x+vec2(-.768,.64)*s_.y)*st_;mh_+=(mix(A_.b,B_.b,t_)-.46)*.30*nn_;gla_=mix(gla_,mix(A_.a,B_.a,t_),nn_*.55);}}}`,
/* Glanz: Sonne spiegelt sich in Harsch, Firn und gewalztem Schnee, je flacher der Blick gegen die Sonne, desto mehr. Wo das Relief feiner ist als ein Bildpunkt, wird der Glanz breiter statt zu flimmern */
GLANZ_GL=`
#if NUM_DIR_LIGHTS>0
if(mua>.5){vec3 dn_=fwidth(nW);float g_=mix(mix(gla_,.34+.20*smoothstep(.30,.75,gr_.r*.7+mi_.r*.3),pp_)*(1.-.85*spG_),.80,sg_)*(1.-fels_)*(1.-wd_)*smoothstep(.35,.62,diffuseColor.b);if(g_>.02){
 vec3 ev_=-bl0_,hv_=normalize(ev_+sonne);float nl_=max(dot(nW,sonne),0.),nv_=max(dot(nW,ev_),.03),nh_=max(dot(nW,hv_),0.),r_=mix(.80,.30,g_),a2_=r_*r_;a2_=min(1.,a2_*a2_+min(.45,dot(dn_,dn_)*1.6)+.10*smoothstep(15.,160.,dist_));
 float q_=nh_*nh_*(a2_-1.)+1.,D_=a2_/(3.1416*q_*q_),F_=.02+.98*pow(1.-max(dot(ev_,hv_),0.),5.),V_=.5/max(mix(2.*nl_*nv_,nl_+nv_,sqrt(a2_)),.06);
 reflectedLight.directDiffuse+=directionalLights[0].color*sh_.r*spS_*nl_*g_*smoothstep(.02,.24,ns0_)*min(D_*V_*F_*2.,2.);reflectedLight.indirectDiffuse+=vec3(.20,.31,.46)*g_*pow(1.-nv_,4.)*mix(.30,.70,sg_);}
 /* duenne Raender und Brocken lassen das Gegenlicht durch */if(rim_>.01){float gs_=gs0_;reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*vec3(1.,.97,.90)*rim_*sh_.r*gs_*gs_*.30;}}
#endif
`;
/* Streulicht im Schnee: an Kanten, Rippeln und Kuppen dringt die Sonne ein paar Zentimeter ein und kommt auf der abgewandten Seite wieder heraus, nahe der Schattengrenze warm, tiefer drinnen blaeulich.
   Kein Zugriff auf Bilder, nur ein Dutzend Rechenschritte mit Werten, die schon da sind. directLight traegt den Schatten von Baeumen und Fahrer (weiter weg zeigt die weite Karte auf abgewandten Haengen Streifen, darum nur nah), sh_.r den des Bergs (dicht hinter einer Kuppe noch fast 1), sh_.g ist auf Kuppen hoch */
const STREU={value:1},STREU_GL=`
#if NUM_DIR_LIGHTS>0
if(gs>.05&&streu>0.){float nl_=dot(normalize(N0+nW),sonne),fe_n=smoothstep(8.,45.,dist_),bd_=smoothstep(-.24,.0,nl_)*(1.-smoothstep(.06,.50,nl_)),ku_=.25+.75*smoothstep(.70,.93,sh_.g),ka_=1.-abs(dot(N0,bl0_));/* am staerksten dort, wo der Blick eine Kante streift */ku_*=mix(1.,.10+1.25*ka_*ka_*ka_,fe_n);
 reflectedLight.directDiffuse+=mix(directLight.color,directionalLights[0].color,fe_n)*diffuseColor.rgb*mix(vec3(.34,.62,.95),vec3(1.06,.96,.84),smoothstep(-.20,.12,nl_))*(streu*mix(.055,.24,fe_n)*bd_*ku_*gs*(.35+.65*gs)*smoothstep(0.,.45,sh_.r)*(1.-fels_)*(1.-wd_)*(1.-.6*pf_.x));}
#endif
`;
/* Kreise mit eigenem Gestein: Mitte, Radius, Art (1 Dolomit, 2 Eis) */const GEBK={value:Array.from({length:8},()=>new THREE.Vector4())},gebStell=T=>{for(let i=0;i<8;i++){GEBK.value[i].set(...(T.gebK?.[i]||[0,0,0,0]));if(SP.berg!='frei')BLU.value[i].set(...(T.blu?.[i]?[...T.blu[i],1]:[0,0,0,0]))}};
/* Gestein je Gebiet: x Dolomit, y Eis */const GEBK_GL='uniform vec4 gebK[8];\nvec3 gk_(vec2 p_){vec3 r_=vec3(0.);if(gebK[0].w>.5)for(int i=0;i<8;i++){vec4 g_=gebK[i];if(g_.z<1.)continue;float q_=1.-smoothstep(.72,1.05,distance(p_,g_.xy)/g_.z);if(g_.w>1.5)r_.y=max(r_.y,q_);else r_.x=max(r_.x,q_);}return r_;}\n';
function bergMat(o={}){const m=new THREE.MeshLambertMaterial({vertexColors:true,map:o.map||null,fog:!o.fern});m.defines={...m.defines,SCHNEE_:1};m.onBeforeCompile=s=>{Object.assign(s.uniforms,{rn:RAUSCH,nahq:NAHQ,sonne:SONNE,dunst:DUNST,sha:SHA,ril:RIL,nes:NES,renn:RENP,blu:BLU,gebK:GEBK,kon:KON,glitz:GLITZ,streu:STREU,shb:SHB,sart:SART,spu:SPU,spv:SPV,spm:SPM,feq:o.innen?FEI:FEQ,fei:FEI,flt:FLT,flq:FLQ,prt:PRT,prl:PRL,kan:KAN,wdt:WDT,pxw:PXW,kiN:KIU.n,kiA:KIU.A,kiB:KIU.B,kiC:KIU.C,mus:MUS,mua:MUA,mub:MUB,...WOLKS_U,stT:{value:WETT.t}},o.fern?{stW:{value:WETT.w},stN:{value:WETT.n},stF:WETT_F,stV:WETT_V}:{wik:WIK,eiu:EISU},WGU);
 if(o.fein)s.vertexShader='varying vec3 vP_,vN_;varying vec2 vU_;uniform sampler2D rn,flt,sha;uniform vec4 shb;uniform vec2 flq;uniform float sart,kan;\n'+SPUR_+KANTE_+`float spk_(vec2 P){float h=spall(P);if(kan>.5){float s=(128.-textureLod(sha,(P-shb.xy)/shb.zw,0.).b*255.)*.125;if(s>-2.&&s<6.5){vec2 r;s=-kaS_(sha,shb,P,r);vec3 k=kaA_(rn,P);vec4 t=spl(P)*1.2;h+=kaH_(s-k.z,k.x,k.y)*(1.-smoothstep(.004,.04,t.r));}}return h;}
`+s.vertexShader.replace('#include <beginnormal_vertex>',`vec2 X_=position.xy+feq.xy,g_=X_-flq;ivec2 i_=ivec2(floor(g_));vec2 f_=fract(g_);vec4 a_=texelFetch(flt,i_,0),b_=texelFetch(flt,i_+ivec2(1,0),0),c_=texelFetch(flt,i_+ivec2(0,1),0),d_=texelFetch(flt,i_+ivec2(1,1),0);
  vec4 w_=f_.x+f_.y<1.?a_*(1.-f_.x-f_.y)+b_*f_.x+c_*f_.y:d_*(f_.x+f_.y-1.)+c_*(1.-f_.x)+b_*(1.-f_.y);vec3 objectNormal=normalize(vec3(w_.yz,sqrt(max(.02,1.-dot(w_.yz,w_.yz)))));`).replace('#include <begin_vertex>',`${o.innen?`float ho_=spk_(X_),am_=smoothstep(.86,.97,max(abs(position.x),abs(position.y))/feq.z);if(am_>0.){spgr_=1.;/* am Rand genau an das groebere Netz anschliessen */vec2 u_=X_/${o.innen},j_=floor(u_+1e-3);u_=clamp(u_-j_,0.,1.);j_*=${o.innen};float S_=${o.innen};ho_=mix(ho_,mix(mix(spk_(j_),spk_(j_+vec2(S_,0.)),u_.x),mix(spk_(j_+vec2(0.,S_)),spk_(j_+S_),u_.x),u_.y),am_);}`:`spgr_=1.;/* laeuft ueber mehr als zwei Meter aus, sonst endet die Rinne an einer Stufe */float ho_=spk_(X_)*(1.-smoothstep(.62,.985,max(abs(position.x),abs(position.y))/feq.z));`}vec3 transformed=vec3(X_,w_.x)+objectNormal*ho_;vP_=transformed;vN_=objectNormal;vU_=X_;vColor=mix(vec3(.95),mix(vec3(.86,.885,.925),vec3(.97,.975,.98),clamp(w_.w,0.,1.)),sart);`);
 else s.vertexShader=(o.kick?'attribute float dk;varying float dk_;\n':'')+'varying vec3 vP_;varying vec3 vN_;varying vec2 vU_;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n '+(o.kick?'dk_=dk;':'')+'vP_=(modelMatrix*vec4(transformed,1.)).xyz;vN_=normal;vU_=vP_.xy;');
 s.fragmentShader=(o.kick?'varying float dk_;\n':'')+'varying vec3 vP_;varying vec3 vN_;varying vec2 vU_;uniform sampler2D rn,sha,ril;uniform vec3 nahq,sonne,dunst;uniform vec4 shb;uniform float sart,nes,kon,glitz,renn,streu;uniform vec4 blu[8];\n'+GEBK_GL+(o.fern?WETT_GL+'uniform vec3 stF;uniform float stV;\n':BOE_GL+'uniform vec4 stT;precision mediump sampler2DArray;uniform float mua;'+(o.fels===0?'uniform sampler2DArray mus;':FELSB_)+'uniform sampler2D wdt,wik,woT;uniform vec4 woM;uniform vec3 woX,woY,woS;uniform float woK;uniform vec4 eiu;uniform float pxw;\n'+KICK_GL+RAND_+KANTE_+WEG_KOPF)+(o.spur?SPUR_:'')+s.fragmentShader
 .replace('#include <color_fragment>',`#include <color_fragment>
 ${o.loch?`if(max(abs(vP_.x-nahq.x),abs(vP_.y-nahq.y))<nahq.z${o.kick?'&&!ki_(vP_.xy,true,0.)':''})discard;`:''}
 ${o.fern||o.kick?'':o.spur||o.fein?'if(kiN>0&&ki_(vU_,true,.25))discard;':'if(kiN>0&&ki_(vP_.xy,false,.3))discard;'}
 ${o.fein&&!o.innen?'if(max(abs(vU_.x-fei.x),abs(vU_.y-fei.y))<fei.z-.03)discard;':''}
 ${o.spur&&!o.fein&&!o.kick?'if(max(abs(vU_.x-feq.x),abs(vU_.y-feq.y))<feq.z-.04-min(.32,distance(cameraPosition,vP_)*.012))discard;/* weiter weg mehr ueberlappen, sonst blitzt an der Naht der Hintergrund durch */':''}
 float brf_=0.,bo_=1.,bs_=1.,spS_=1.,spA_=1.,spG_=0.,glz_=0.,wd_=0.,rim_=0.,sg_=0.;vec3 N0=normalize(vN_),nW=N0;float Nz_=N0.z;/* sha.b: am freien Berg (sart 0) die Schneetiefe, am Arlberg (sart 1) die praeparierte Piste, dort ist es glatt. sha.a unter 1: Fels schaut schon bei weniger Neigung heraus */
 ${o.fern?'vec2 pf_=vec2(0.,1.);':'vec4 s4_=texture2D(sha,(vP_.xy-shb.xy)/shb.zw);vec2 pf_=s4_.ba;'}float tie_=${o.fern?'.6':'mix(pf_.x*1.25,.6,sart)'};
 ${o.fern?'pf_.x*=sart;':''}tie_+=nes*(nes>0.?.45:.3);float blas_=1.-smoothstep(.1,.34,tie_);float dist_=distance(cameraPosition,vP_);/* Blick zum Punkt, wie sehr er in die Sonne geht, und wie der Hang zu ihr steht: das brauchen Glitzer, Glanz, Streulicht und Relief */vec3 bl0_=(vP_-cameraPosition)/max(dist_,1e-3);float gs0_=max(dot(bl0_,sonne),0.),ns0_=dot(N0,sonne);float nah_=1.-smoothstep(12.,75.,dist_),mit_=1.-smoothstep(90.,520.,dist_);/* Windmuster in der Neigung: wo die Sonne den Hang nur streift, zeichnet sie jede Rille nach. Von weitem waere das ein Holzmuster */float mis_=mit_*mix(.34,1.,smoothstep(.05,.45,ns0_))*mix(.55,1.,nah_);float grs_=mix(.22,1.,smoothstep(.05,.45,ns0_))*mix(.7,1.,nah_);
 ${o.fern?'':`/* sd_: Abstand zum Pistenrand, innen plus. rv_: Richtung nach aussen. pk_: gewalzt oder nicht, eine scharfe Grenze */
 float sd_=-16.,sr_=-16.,pk_=0.,ks_=1.,kf_=1.;vec2 rv_=vec2(0.),kn_=vec2(0.);float fw_=length(fwidth(vP_.xy))*.7;if(sart<.5)pf_.x=0.;else{sd_=sr_=(s4_.b*255.-128.)*.125;
  if(abs(sd_)<8.&&dist_<170.){sr_=kaS_(sha,shb,vU_,rv_);sd_=sr_;
   if(abs(sd_)<6.){vec3 ka_=kaA_(rn,vU_);float fe_=1.-smoothstep(.10,.55,fw_);sd_+=ka_.z*fe_;float s_=-sd_,e_=max(.02,fw_*.6),A_=ka_.x,B_=ka_.y;/* Wall und Boeschung als Neigung */kn_=rv_*(kaH_(s_+e_,A_,B_)-kaH_(s_-e_,A_,B_))/(2.*e_);
    vec4 kr_=texture2D(rn,vU_/.83);float zo_=smoothstep(-.10,.06,s_)*(1.-smoothstep(.15,.70,s_));/* lose Brocken im Wall */kn_+=(kr_.gb-.5)*zo_*(.8+5.*A_)*fe_;kf_=1.-.13*exp(-pow((s_+.02)/.09,2.))*fe_*smoothstep(.01,.08,A_+B_*.3);
    /* die Sonne steht hinter dem Wall: sein Schatten faellt auf die Piste */float t_=dot(sonne.xy,rv_)/max(sonne.z,.08),L_=max(.0,t_)*(A_+B_*.6);ks_=1.-.60*smoothstep(-L_-.03-fw_*.5,-L_*.55+.01,s_)*(1.-smoothstep(-.01,.10+fw_*.4,s_))*smoothstep(.02,.10,L_);
    float w_=1.-smoothstep(110.,170.,dist_);kn_*=w_;ks_=mix(1.,ks_,w_);}}
  pk_=smoothstep(-1.,1.,sd_/max(.035,fw_*.8));pf_.x=pk_;}`}
 vec4 gr_=texture2D(rn,vP_.xy/${o.fern?'900.':'46.'}),mi_=texture2D(rn,vec2(vP_.x*.94-vP_.y*.34,(vP_.x*.34+vP_.y*.94)*.36)/${o.fern?'300.':'7.5'}),fe_=${o.fern?'':'mua>.5?vec4(.5):'}texture2D(rn,vP_.yx/1.9);
 ${o.fern?'':EIS_GL}float wind_=clamp(smoothstep(.42,.62,gr_.r)*(1.-.6*smoothstep(.55,.95,tie_))+blas_*1.1,0.,1.6);
 vec2 sl_=(gr_.gb-.5)*${o.fern?'1.2':'.34*grs_'}+(mi_.gb-.5)*vec2(1.,.5)*mix(.28,.72,wind_)*${o.fern?'.35':'mis_'}+(fe_.gb-.5)*.34*nah_;
 sl_-=(mi_.gb-.5)*vec2(1.,.5)*mix(.28,.72,wind_)*mis_*clamp(nes*(nes>0.?.55:.4),-.4,.55);/* frischer Schnee liegt weich, alter ist vom Wind gerippt */
 ${o.fern?'':`float nx_=1.-smoothstep(3.,15.,dist_);vec4 k1_=vec4(.5),k3_=vec4(.5);if(nx_>.01&&mua<.5){/* Koerner und kleine Kristallhaufen direkt vor den Ski */k1_=texture2D(rn,vP_.xy/.37+.13);k3_=texture2D(rn,vP_.yx/.097);sl_+=((k1_.gb-.5)*.30+(k3_.gb-.5)*.26)*nx_;}`}
 ${o.fern?'':MUST_GL}
 ${o.fern?'':`/* weiche Kuppen und Mulden, 25 bis 100 m weit, nur im Licht: erst im Streiflicht sieht man, dass kein Hang eben ist. Fels und Piste bleiben, wie sie sind */const float KU_=1.8;{vec2 ku_=(textureLod(rn,vP_.xy/420.+.21,3.).gb-.5)*KU_*(1.-.85*pf_.x)*smoothstep(.68,.84,N0.z)*(1.-.55*smoothstep(220.,900.,dist_));N0=normalize(N0-vec3(ku_,0.));nW=N0;ns0_=dot(N0,sonne);}`}
 sl_*=1.-.8*pf_.x;
 ${o.fern?'':`float tr_=0.;if(stT.x>.01&&dist_>12.&&dist_<900.){/* Triebschnee in der Ferne: zerrissene Schleier, die in Boeen ueber offene Haenge ziehen. Nah am Fahrer liegen dafuer eigene Schichten ueber dem Schnee, siehe stimmung.js */
  vec2 tw_=stT.zw,tq_=vec2(-tw_.y,tw_.x),tp_=vec2(dot(vP_.xy,tw_),dot(vP_.xy,tq_));/* Fronten wie nah am Fahrer, an offenen Stellen und Ruecken staerker, Mulden bleiben frei */float tg_=boef_(rn,tp_,stT.y,stT.x)*smoothstep(.60,.90,s4_.g)*smoothstep(.45,.80,N0.z);
  if(tg_>.01){tp_.y+=(textureLod(rn,vec2(tp_.x-stT.y*.7,tp_.y)/120.,2.5).r-.5)*26.;float t1_=texture2D(rn,vec2((tp_.x-stT.y)/74.,tp_.y/15.)).r*.54+texture2D(rn,vec2((tp_.x-stT.y*1.2)/31.,tp_.y/5.6+.3)).r*.46;
   tr_=min(1.,stT.x*1.4)*tg_*smoothstep(.46,.72,t1_)*smoothstep(12.,30.,dist_)*(1.-smoothstep(520.,900.,dist_));sl_*=1.-.7*tr_;}}`}
 float rp_=0.,eis_=0.,rh2_=0.;
 ${o.fern?'':`if(renn>.5){/* Rennpiste: gewaessert, abgezogen und hart. Schabspuren laufen mit der Strecke, dazwischen blankes Eis, am meisten auf der Linie */
  vec2 ru_=(vP_.xy-shb.xy)/shb.zw;vec4 rk_=textureLod(ril,ru_,0.);rp_=smoothstep(-.5,.4,rk_.b);if(rp_>.01){vec2 rq_=vec2(textureLod(ril,ru_+vec2(3./shb.z,0.),0.).r-rk_.r,textureLod(ril,ru_+vec2(0.,3./shb.w),0.).r-rk_.r);rq_/=max(length(rq_),1e-3);
   float rm_=(vP_.x+vP_.y)*.7;vec4 r1_=texture2D(rn,vec2(rk_.r/2.6,rm_/70.)),r2_=texture2D(rn,vec2(rk_.r/.42+.3,rm_/19.));float rb_=exp(-rk_.a*rk_.a/7.);
   eis_=rp_*smoothstep(.40,.62,gr_.r*.40+r1_.r*.44+mi_.r*.16+.09*rb_);sl_=mix(sl_,sl_*.16+rq_*((r1_.g-.5)*.16*mit_+(r2_.g-.5)*.20*nah_)*(1.-.6*eis_),rp_);
   rh2_=rp_*((r1_.r-.5)*.34*(.35+.65*mit_)+(r2_.r-.5)*.26*nah_-.05*rb_);blas_*=1.-rp_;}}
 else if(eiu.w>.5){/* Windrippel: Kaemme quer zum Wind, vorne steil, hinten flach, mit Luecken. Weiter weg bleiben nur die breiten Wellen */
  if(rip_>.01){float rx_=dot(vP_.xy,vec2(.97,.24))+(gr_.r-.5)*8.+(mi_.r-.5)*1.5,l_=smoothstep(.34,.54,mi_.r*.55+gr_.g*.45),f1_=rip_*(1.-ei_)*(1.-smoothstep(.10,.34,fw_))*l_,f2_=rip_*(1.-ei_)*(1.-smoothstep(.5,1.7,fw_)),p1_=rx_*10.13,p2_=rx_*2.6+1.;
   sl_+=vec2(.97,.24)*((cos(p1_)+.45*cos(2.*p1_+.9))*.46*f1_+(cos(p2_)+.35*cos(2.*p2_+.9))*.17*f2_);rh2_+=sin(p1_)*.060*f1_+sin(p2_)*.034*f2_;}
  /* Eis: glatt und blaugrau, feine helle Risse, weisse Flecken, wo noch ein Hauch Schnee klebt. Am Rand liegt ein schmaler Saum Schnee */if(eir_>.001){vec4 r1_=texture2D(rn,vP_.xy/2.3+.21),r3_=texture2D(rn,vP_.yx/5.7+.43);float kl_=smoothstep(.46,.66,r1_.r*.55+r3_.g*.45),ri_=(1.-smoothstep(.0,.020+fw_*.10,abs(r3_.r-.5)))*(1.-smoothstep(.03,.22,fw_));
   rp_=ei_;eis_=ei_*(1.25-.75*kl_-.35*ri_);sl_=mix(sl_,sl_*.10+(r1_.gb-.5)*.07*mit_,ei_);rh2_+=ei_*((r3_.r-.5)*.30*(.3+.7*mit_)-.05)+(eir_-ei_)*.07;}}`}
 ${o.fern?'':`/* Frisch gewalzt: feine Rillen in Fahrtrichtung, Bahnen von 5,4 m mit kleinem Wulst an der Naht. Weiter weg bleiben die Bahnen als helle und dunkle Streifen */
 vec2 ri_=vec2(0.);float rh_=1.;float pp_=pk_;
 if(pp_>.01){vec4 cw_=textureLod(ril,(vU_-shb.xy)/shb.zw,0.);vec2 c_=cw_.rg*2.-1.;/* Ziehweg: zu schmal fuer eigene Bahnen am Rand, das Geraet folgt dem Weg, in feineren Richtungen */bool zw_=cw_.a<.6;float al_=.5*atan(c_.y,c_.x)*(zw_?8.9126:4.4563)+(gr_.r-.5)*.55,a0_=(floor(al_+.5))*(zw_?.1122:.2244);/* 14 Richtungen, an den Grenzen ueberlappen sich die Spuren */
  vec2 ax_=vec2(cos(a0_),sin(a0_));float u_=dot(vU_,ax_)+a0_*7.,v_=dot(vU_,vec2(-ax_.y,ax_.x)),b_=u_/5.4,n_=floor(b_),q_=(b_-n_)*5.4;
  /* die letzte Bahn faehrt das Geraet genau am Rand entlang */bool ra_=!zw_&&sr_<5.4&&dot(rv_,rv_)>.5;if(ra_){u_=sr_;ax_=-rv_;v_=dot(vU_,vec2(-ax_.y,ax_.x));n_=7.;q_=clamp(sr_,0.,5.4);}
  float r1_=1.-smoothstep(.022,.062,fw_),r2_=1.-smoothstep(.1,.5,fw_),r3_=1.-smoothstep(1.1,3.4,fw_);
  float ph_=u_*52.36,wl_=(textureLod(rn,vec2(n_*.137,v_/70.),0.).r-.5);
  float na_=ra_?5.4-q_:min(q_,5.4-q_),wu_=exp(-na_*na_*90.),se_=abs(fract(q_/1.35)-.5)*1.35;/* Naehte der Fraese */float sn_=1.-smoothstep(.0,.06,.675-se_);
  ri_=ax_*(cos(ph_)*.5*r1_+(q_<2.7?1.:-1.)*wu_*.55*r2_+sn_*.12*r2_)*pp_;
  float ha_=mod(n_,2.)<.5?1.:-1.;rh_=1.+pp_*((sin(ph_)*.05-.02)*r1_-(wu_*.05+sn_*.03)*r2_*(1.-r1_*.5)+ha_*(.021+.012*wl_)*r3_);}
 if(ei_>0.){ri_*=1.-.85*ei_;rh_=mix(rh_,1.,.8*ei_);}sl_+=ri_+kn_;`}
 ${o.spur?`{float fa_=sprand(vU_);if(fa_>.001){vec4 z_=spl(vU_);/* kl_: hier hat die Kante den gewalzten Schnee abgeschnitten, die Rillen sind weg */float kl_=smoothstep(.22,.70,z_.b);const float E=.3;float w1=0.,w2=0.,w3=0.,w4=0.;/* auf der Piste sind die Spuren flach, da braucht es die weite Umgebung nicht */if(pk_<.5){w1=sphoch(vU_+vec2(E,0.));w2=sphoch(vU_-vec2(E,0.));w3=sphoch(vU_+vec2(0.,E));w4=sphoch(vU_-vec2(0.,E));}
  if(z_.r+z_.g+abs(w1)+abs(w2)+abs(w3)+abs(w4)>.002){vec2 na_=abs(vU_-spm.xy);float we_=smoothstep(8.,10.,max(na_.x,na_.y)),e=mix(mix(.046,clamp(fw_*.9,.016,.046),pk_),.06,we_);/* auf der Piste die Schnittkante scharf lesen, im Pulver weich */float h0=spall(vU_);vec2 g=vec2(spall(vU_+vec2(e,0.))-spall(vU_-vec2(e,0.)),spall(vU_+vec2(0.,e))-spall(vU_-vec2(0.,e)))/(2.*e);
   spG_=spgest(vU_)*fa_;sg_=smoothstep(.15,.7,z_.b)*fa_;rim_=smoothstep(.010,.05,z_.g*1.2)*(1.-smoothstep(.01,.07,z_.r*1.2))*fa_;
   /* aufgeworfener Schnee besteht aus kleinen Brocken: dicht am Wall Klumpen an Klumpen, nach aussen immer weniger, bis nur noch einzelne liegen. Zwei Groessen uebereinander, gedreht, damit sich nichts wiederholt (muster.js, 4) */
   float br_=mua>.5?clamp(z_.a*1.25,0.,1.)*(1.-pk_)*(1.-smoothstep(.0,.10,z_.r*1.2-z_.g*.8))*(1.-smoothstep(1.,2.,length(g))):0.;if(br_>.015){/* weit weg sind die Brocken kleiner als ein Bildpunkt: dann bleibt, dass sie in alle Richtungen stehen und darum heller sind als der glatte Hang */brf_=smoothstep(.016,.075,fw_)*min(1.,br_*1.5)*fa_;float lo_=log2(max(fw_*556.,1.));vec2 p2_=vec2(vU_.x*.8-vU_.y*.6,vU_.x*.6+vU_.y*.8);vec4 b1_=textureLod(mus,vec3(vU_/.92,4.),lo_),b2_=textureLod(mus,vec3(p2_/.53+.37,4.),lo_+.80);
    float s1_=smoothstep(b1_.a-.03,b1_.a+.03,br_),s2_=smoothstep(b2_.a-.03,b2_.a+.03,br_*1.15),h1_=b1_.b*s1_,h2_=b2_.b*s2_*.57,t_=smoothstep(-.06,.06,h2_-h1_),hb_=max(h1_,h2_),na_=1.-smoothstep(.010,.045,fw_);vec2 q1_=(b1_.rg-.5)*5.05*s1_,q2_=(b2_.rg-.5)*5.05*s2_;q2_=vec2(q2_.x*.8+q2_.y*.6,-q2_.x*.6+q2_.y*.8);g+=mix(q1_,q2_,t_)*.74;
    /* Luecken dazwischen liegen im Schatten */bo_=mix(1.,mix(.86,.60+.44*smoothstep(.03,.50,hb_),na_),smoothstep(.15,.80,br_));
    if(na_>.05){vec2 so_=(sonne-N0*dot(sonne,N0)).xy*.032;float h3_=textureLod(mus,vec3((vU_+so_)/.92,4.),lo_).b*s1_;bs_=1.-na_*.46*smoothstep(.02,.30,h3_-hb_-.76*max(dot(sonne,N0),0.)*.6);}}
   g*=fa_;g/=max(1.,length(g)/2.1);vec3 G=vec3(g,0.);{float w_=max(spG_,kl_);sl_-=ri_*w_;/* abgeschabter Schnee ist koernig, nicht lackiert */if(kl_>.02&&dist_<30.){vec4 k1=texture2D(rn,vU_/.47+.2),k2=texture2D(rn,vU_.yx/.13);float n_=kl_*pk_*(1.-smoothstep(10.,30.,dist_));sl_+=((k1.gb-.5)*.50+(k2.gb-.5)*.42*(1.-smoothstep(3.,11.,dist_)))*n_;kf_*=1.+((k1.r-.5)*.34+(k2.r-.5)*.16)*n_;}rh_=mix(rh_,1.-.05*kl_,w_);}sl_-=kn_*smoothstep(.1,.6,spG_);sl_*=1.-.5*spG_;nW=normalize(N0+vec3(-sl_,0.));nW=normalize(nW-(G-N0*dot(G,N0)));if(brf_>0.)nW=normalize(nW+sonne*brf_*1.2*max(0.,.64-dot(nW,sonne)));
   spA_=1.-fa_*clamp(((w1+w2+w3+w4)*.25-h0)*1.15,0.,.42);
   /* Sonne ueber den Rand der Spur: Schatten in der Rinne */float sn=dot(sonne,N0);vec2 st=(sonne-N0*sn).xy;float dk=0.;for(int i=1;i<5;i++){float t=.09*float(i*i)*.62+.04;dk=max(dk,(spall(vU_+st*t)-h0-t*sn)/(.11+.20*t));}if(pk_>.5&&we_<.99){/* die Wand eines Schnitts ist nur ein paar Zentimeter hoch, ihr Schatten ebenso schmal */for(int i=1;i<4;i++){float t=.018*float(i);dk=max(dk,(spall(vU_+st*t)-h0-t*sn)/.009*(1.-we_));}}/* von weitem zaehlt nur hell gegen dunkel */float wf_=smoothstep(.02,.08,fw_)*(1.-pk_);spS_=1.-fa_*smoothstep(0.,1.,dk)*mix(mix(.62,.86,wf_),.72,pk_);spG_*=1.-.65*wf_;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.80,.90,1.04),(1.-spA_)*1.3);diffuseColor.rgb*=mix(vec3(1.),vec3(.865,.912,.965),kl_*fa_);bo_=mix(1.,bo_,fa_);spA_*=bo_;spS_*=mix(1.,bs_,fa_);diffuseColor.rgb*=mix(vec3(.70,.80,.93),vec3(1.),bo_);spG_*=1.-.8*pk_;}
  else nW=normalize(N0+vec3(-sl_,0.));}else nW=normalize(N0+vec3(-sl_,0.));}`:'nW=normalize(N0+vec3(-sl_,0.));'}
 ${o.fern?'':`spS_*=ks_;diffuseColor.rgb*=kf_;if(sart>.5&&sr_>-15.5){/* der Farbton wechselt genau an der Kante statt ueber viele Meter */const vec3 A_=vec3(.86,.885,.925),B_=vec3(.97,.975,.98);float g_=smoothstep(.80,.858,vColor.r);diffuseColor.rgb*=mix(vec3(1.),mix(A_,B_,max(pk_,.34*smoothstep(-15.,-1.,sr_)))/mix(A_,B_,clamp((vColor.r-.86)/.11,0.,1.)),g_);}`}
 diffuseColor.rgb*=mix(vec3(1.),vec3(.86,.915,.97),clamp(blas_,0.,1.)*(.55+.45*smoothstep(.35,.6,mi_.r)));
 float hell_=1.+(1.-.75*pf_.x)*((gr_.r-.5)*.07+(mi_.r-.5)*.13*mit_+(fe_.r-.5)*.1*nah_);
 diffuseColor.rgb*=hell_*mix(vec3(.965,.985,1.02),vec3(1.012,1.,.985),clamp(mi_.r*1.6-.3,0.,1.));
 ${o.fern?'':'rh_=mix(rh_,1.,tr_);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.99,.995,1.),tr_*.6);'}
 ${o.fern?'':'diffuseColor.rgb*=rh_;diffuseColor.rgb*=(1.+rh2_)*mix(vec3(1.),eiu.w>.5?vec3(.545,.655,.765):vec3(.56,.70,.86),eis_*(eiu.w>.5?1.08:.8))*mix(vec3(1.),vec3(.90,.935,.975),rp_);'}
 ${o.fern?'':'diffuseColor.rgb*=1.+((k1_.r-.5)*.09+(k3_.r-.5)*.10)*nx_*(1.-.6*pf_.x);diffuseColor.rgb*=1.+mh_*(1.-.7*pf_.x);'}
 ${o.fern?'':`if(sart<.5||gebK[0].w>.5){float bl_=0.;for(int i=0;i<8;i++)bl_=max(bl_,blu[i].w*(1.-smoothstep(blu[i].z*.55,blu[i].z*1.12,distance(vP_.xy,blu[i].xy))));if(bl_>.01){/* nah einzelne Blaetter, weiter weg ein rosa Schleier */vec4 b1_=texture2D(rn,vP_.xy/2.9+.31),b2_=textureLod(rn,vP_.yx/3.7,0.);float fl_=smoothstep(.40,.66,gr_.r*.55+b1_.r*.45),pt_=smoothstep(.80,.86,b2_.a)*(1.-smoothstep(9.,26.,dist_));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.66,.76),bl_*clamp(fl_*mix(.62,.34,nah_)+pt_*.7*(.35+fl_),0.,.85));}}`}
 ${o.fern?'':`if(sart>.5&&dist_>560.){/* Wald auf den Gegenhaengen: der Blickstrahl laeuft vom Boden zurueck zum Auge durch ein Raster aus Baeumen. So steht jede Fichte aufrecht am Hang, ohne dass ein einziges Dreieck dazukommt. wdt: Dichte im 13-m-Raster, ausserhalb der Karte aus der Grundfarbe */
  vec2 wu_=(vP_.xy-shb.xy)/shb.zw;float wi_=step(0.,min(wu_.x,wu_.y))*step(max(wu_.x,wu_.y),1.),we_=smoothstep(.80,.52,vColor.r);
  if(wi_>.5){vec2 q_=texture2D(wdt,wu_).rg;we_=mix(we_,q_.r,q_.g);}
  if(we_>.02){float fa_=smoothstep(560.,860.,dist_);vec3 V_=(vP_-cameraPosition)/dist_;vec2 v_=-vec2(V_.x*.891+V_.y*.454,V_.y*.891-V_.x*.454),p_=vec2(vP_.x*.891+vP_.y*.454,vP_.y*.891-vP_.x*.454)+(texture2D(rn,vP_.xy/210.).gb-.5)*22.+(texture2D(rn,vP_.yx/67.+.4).gb-.5)*7.;
   float vv_=max(dot(v_,v_),1e-4),k_=max(-dot(V_,N0)/max(N0.z,.2),.06),px_=dist_*pxw,fern_=smoothstep(3.2,8.,px_);
   vec3 bo_=diffuseColor.rgb/max(vColor,vec3(.3))*mix(vec3(.93,.95,.98),vec3(.50,.58,.68),we_),far_=bo_;float dk_=0.;vec3 nt_=N0;
   const float S=7.4;
   if(fern_<.99){vec2 r_=p_/S,c_=floor(r_),st_=sign(v_)+step(abs(v_),vec2(1e-6)),de_=S/max(abs(v_),vec2(1e-5)),t_=((st_*.5+.5)-(r_-c_)*st_)*de_;float s_=0.;
    for(int i=0;i<5;i++){vec4 h_=texelFetch(rn,ivec2(c_)&255,0);float a_=h_.a,b_=fract(a_*15.93),e_=fract(a_*61.7);
     if(a_<we_*.86){vec2 m_=(c_+.5+(vec2(b_,e_)-.5)*.56)*S-p_;float s0=dot(m_,v_)/vv_,H=9.+9.*fract(a_*31.3),h=k_*s0;if(h>-1.&&h<H){float l_=(m_.x*v_.y-m_.y*v_.x)/sqrt(vv_),t=clamp(h/H,0.,1.),w_=(1.5+.13*H)*(1.-t)*(.86+.28*fract(h*.55+b_)),d_=1.-smoothstep(w_-px_*.6,w_+px_*.6,abs(l_));
      if(d_>.01){float sc_=smoothstep(.30,.75,fract(h*.55+b_)*.7+h_.r*.55);vec3 f_=mix(vec3(.022,.040,.026),vec3(.055,.085,.050),e_)*(.65+.7*t);f_=mix(f_,vec3(.55,.60,.66),sc_*.42*(.4+.6*t));if(b_>.93)f_=mix(vec3(.098,.086,.072),f_,.35);
       vec2 n_=(-l_/max(w_,.5)*vec2(v_.y,-v_.x)+v_*.6)/sqrt(vv_);nt_=mix(nt_,normalize(vec3(n_.x*.891-n_.y*.454,n_.y*.891+n_.x*.454,.55)),d_);bo_=mix(bo_,f_,d_);dk_=max(dk_*(1.-d_),d_);}}}
     if(t_.x<t_.y){s_=t_.x;t_.x+=de_.x;c_.x+=st_.x;}else{s_=t_.y;t_.y+=de_.y;c_.y+=st_.y;}if(s_*k_>18.)break;}}
   /* noch weiter weg wird ein Baum kleiner als ein Bildpunkt: dann zaehlt nur mehr die mittlere Deckung, leicht gekoernt */
   if(fern_>.01){float g1_=texture2D(rn,vP_.xy/71.).r*.6+texture2D(rn,vP_.yx/27.+.3).r*.4,d_=clamp(we_*(1.25-.5*k_)+(g1_-.5)*1.45,0.,.97)*smoothstep(.02,.25,we_);far_=mix(far_,mix(vec3(.045,.066,.050),vec3(.115,.145,.125),smoothstep(.4,.62,g1_)),d_);bo_=mix(bo_,far_,fern_);dk_=mix(dk_,d_,fern_);nt_=normalize(mix(nt_,N0,fern_*.6));}
   diffuseColor.rgb=mix(diffuseColor.rgb,bo_,fa_);nW=normalize(mix(nW,nt_,fa_*.9));wd_=dk_*fa_;}}`}
 float fels_=0.;${o.fern||o.fels===0?'':'float fsch_=1.;'}
 ${o.fels===0?'':`fels_=1.-smoothstep(.555,.645,Nz_-blas_*.075-${o.fern?'0.':'(sart>.5?(.5-pf_.y)*.4:(.8-pf_.y)*1.25)'}+(gr_.r-.5)*${o.fern?'.34-.12':'.16'}+(mi_.r-.5)*${o.fern?'.26':'.12*mit_'}+nes*(nes>0.?.13:.085));
 ${o.fern?'':'/* steiler als etwa 58 Grad haelt kein Schnee, auch wenn das Luftbild dort welchen zeigt: die Rippen am Wandfuss sind Fels statt weisser Zacken */if(sart>.5)fels_=max(fels_,1.-smoothstep(.46,.56,Nz_+(gr_.r-.5)*.14));'}
 fels_*=1.-wd_;
 if(gebK[0].w>.5){/* Gletscher: wo er steiler wird, schaut das blaue Eis heraus */vec3 gk=gk_(vP_.xy);if(gk.y>.02){float i_=gk.y*smoothstep(.975,.875,N0.z+(gr_.r-.5)*.17+(mi_.r-.5)*.07);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.24,.52,.70),vec3(.74,.88,.95),clamp(.5+(mi_.r-.5)*1.6+(gr_.b-.5)*.9,0.,1.)),i_*.85);}}
${o.fern?` if(fels_>.003){/* Fels: geneigte Schichten, Risse, Rinnen mit Wasserstreifen, Schnee auf den Baendern. Im Norden heller Kalk, im Sueden dunkler Gneis */
  const float K=46.;float gx=smoothstep(.25,.75,abs(N0.x)/(abs(N0.x)+abs(N0.y)+1e-3)),h1=vP_.x+vP_.y*.22,h2=vP_.y-vP_.x*.22,z0=vP_.z;
  #define FT(S,T) mix(texture2D(rn,vec2(h1/(S*K),z0/(T*K))),texture2D(rn,vec2(h2/(S*K)+.37,z0/(T*K))),gx)
  vec4 w_=FT(149.,131.),a_=FT(27.,21.),b_=FT(5.3,4.1),d_=FT(1.35,1.1);
  float zz=z0/K+(w_.r-.5)*58.+(a_.r-.5)*9.+(b_.r-.5)*1.6+(h1*.23-h2*.15)/K;
  vec4 s_=texture2D(rn,vec2(zz/57.,(h1+h2)/(K*2100.))),t_=texture2D(rn,vec2(zz/11.,(h1-h2)/(K*640.)+.4)),k_,r_;h1+=((a_.r-.5)*13.+(w_.r-.5)*40.)*K;h2+=((a_.r-.5)*13.+(w_.r-.5)*40.)*K;k_=FT(23.,71.);r_=FT(13.,150.);
  float nz_=mix(.35,1.,nah_),mz_=mix(.45,1.,mit_);
  /* Risse sind die Hoehenlinien des Rauschens, steil und fein */
  float ri1=(1.-smoothstep(.0,.026,abs(k_.r-.5)))*mz_*smoothstep(.38,.55,w_.g*.5+a_.b*.5),ri2=(1.-smoothstep(.0,.05,abs(b_.r-.52)))*mit_,ri3=(1.-smoothstep(0.,.07,abs(d_.r-.5)))*nah_;
  float fuge=smoothstep(.40,.33,s_.r)*.8+smoothstep(.42,.34,t_.r)*.55*mz_;
  float v_=clamp(.5+(s_.r-.5)*1.25+(t_.r-.5)*.6*mz_+(a_.r-.5)*.9+(b_.r-.5)*.55*mit_+(d_.r-.5)*.5*nah_,0.,1.);
  float kalk=clamp(smoothstep(.36,.64,texture2D(rn,vP_.xy/5900.+.21).r)*.5+sart*smoothstep(-900.,4200.,vP_.y)*.62+(1.-sart)*.2,0.,1.);
  vec3 fa=mix(mix(vec3(.085,.082,.088),vec3(.27,.245,.225),v_),mix(vec3(.20,.192,.182),vec3(.50,.465,.415),v_),kalk);
  fa=mix(fa,fa*vec3(1.32,1.,.70),smoothstep(.56,.72,r_.r)*(.35+.35*kalk));fa*=1.-.42*smoothstep(.47,.33,r_.r)*(1.-.4*kalk);{/* Gebiete mit eigenem Gestein: rötlicher Dolomit, blaues Gletschereis (gebK, siehe welt.js) */vec3 gk=gk_(vP_.xy);fa=mix(fa,mix(vec3(.25,.175,.135),vec3(.62,.455,.36),v_),gk.x*.85);fa=mix(fa,mix(vec3(.05,.24,.38),vec3(.55,.80,.90),v_),gk.y*.92);}
  fa*=1.-.62*ri1;fa*=1.-.42*ri2;fa*=1.-.36*ri3;fa*=1.-.42*fuge;
  /* Schnee bleibt auf Absaetzen, in Rinnen und Rissen liegen */
  float abs_=smoothstep(.555,.665,s_.r*.26+t_.r*.27+b_.r*.16+a_.r*.14+k_.r*.10+max(0.,N0.z-.2)*.42+.035+nes*(nes>0.?.085:.06)+(d_.r-.5)*.09*nah_);
  fels_*=1.-abs_*.95;diffuseColor.rgb=mix(diffuseColor.rgb,fa,fels_);
  vec2 g1=(a_.gb-.5)*1.5+(b_.gb-.5)*1.7*mit_+(d_.gb-.5)*1.25*nah_+(k_.gb-.5)*vec2(1.5,.4)*mz_;float g2=(s_.g-.5)*.9+(t_.g-.5)*1.1*mz_;
  vec3 q_=vec3(g1.x*(1.-gx),g1.x*gx,g1.y+g2);nW=normalize(mix(nW,normalize(N0-q_),fels_));}`:` if(fels_>.003){vec3 n_;float s_;vec4 w_=texture2D(rn,vec2(vP_.x+vP_.y*.22,vP_.z*1.1+vP_.y*.3)/149.),a_=texture2D(rn,vec2(vP_.x-vP_.y*.5,vP_.z*1.2+vP_.y*.4)/27.);vec3 fa=felsb_(vP_,N0,dist_,w_,a_,0.,sonne,n_,s_,fsch_);fsch_=mix(1.,fsch_,fels_);
  fels_*=1.-s_*.96;diffuseColor.rgb=mix(diffuseColor.rgb,fa,fels_);nW=normalize(mix(nW,n_,max(fels_,.30*(1.-fels_)*s_)));}`}`}
 ${o.fern?'':RAND_GL+(o.kick?/* aufgeschaufelter Schnee deckt Strasse und Weg zu, siehe Netz in kickerbau.js */WEG_GL.replace('float rau_=','we_=mix(we_,vec4(9.),dk_);float rau_='):WEG_GL)}
 ${o.fern?'':`{/* Glitzer: Kristalle in jeder Lage, nur wer gerade zur Sonne spiegelt, blitzt auf. Die Koernung waechst mit der Entfernung mit */vec3 hv=normalize(sonne-bl0_);hv=normalize(vec3(hv.xy,max(hv.z,.62)));/* auch mit der Sonne im Ruecken funkelt es */if(glitz>.01&&dist_<190.){float lo_=log2(max(dist_,1.3)/1.9),gl=0.;
  for(int i=0;i<2;i++){float e_=floor(lo_)+float(i),z_=.0085*exp2(e_);vec2 p_=vP_.xy/z_+float(i)*17.3,c_=floor(p_);vec3 h_=fract(vec3(mod(c_.xyx,vec3(1031.,977.,1013.)))*vec3(.1031,.1030,.0973));h_+=dot(h_,h_.yxz+33.33);h_=fract((h_.xxy+h_.yzz)*h_.zyx);
   vec3 kn=normalize(vec3((h_.xy-.5)*2.5+N0.xy,1.));/* so klein wie ein Bildpunkt, nah etwas groesser */float r_=clamp(.80*pxw*dist_/z_,.07,.27),f_=smoothstep(r_*1.3,r_*.35,length(p_-c_-.5-(h_.yz-.5)*.45));gl+=f_*(.45+1.1*h_.z)*smoothstep(mix(.9985,.984,min(glitz,1.5)/1.5),.9994,dot(kn,hv))*(i==0?1.-fract(lo_):fract(lo_));}
  gl*=(1.-.85*rp_)*(1.-fels_)*spS_*smoothstep(0.,.10,ns0_)*(1.-.5*spG_)*(1.-.75*smoothstep(18.,70.,dist_))*(1.-smoothstep(70.,190.,dist_))*(.6+.4*smoothstep(.45,.62,gr_.r+(mi_.r-.5)*.5));glz_=gl;}}`}`)
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n normal=normalize((viewMatrix*vec4(nW,0.)).xyz);')
 .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+(o.fern?'if(stW.w>0.)reflectedLight.directDiffuse*=wolke_(vP_.xy);':SCHATTEN_+WOLKS_+'reflectedLight.indirectDiffuse*=mix(.62,1.12,sh_.g)*spA_*(1.+.42*spG_)*(1.+.30*tr_);reflectedLight.directDiffuse*=1.+tr_*mix(.20,-.24,smoothstep(-.15,.75,-dot(bl0_,sonne)));/* lockerer Schnee in der Spur laesst Licht durch */reflectedLight.directDiffuse*=spS_*mix(1.,spA_,.4)*mix(smoothstep(-.03,.09,ns0_),'+(o.fels===0?'1.':'fsch_*smoothstep(-.04,.12,ns0_)')+',fels_);/* Haenge, die sich von der Sonne wegdrehen, liegen im Schatten, auch wenn einzelne Rillen zu ihr schauen */\n#if NUM_DIR_LIGHTS>0\n/* Kristalle spiegeln die Sonne selbst, nicht den Schnee: gleich hell auf jedem Hang, manche mit einem Hauch Farbe */reflectedLight.directDiffuse+=directionalLights[0].color*glz_*sh_.r*glitz*3.4*mix(vec3(1.),.75+.5*cos(6.2832*(fract(glz_*7.3)+vec3(0.,.33,.67))),.3);\n/* Eis glaenzt: Sonne als Schimmer, Himmel bei flachem Blick */if(rp_>.01){vec3 ev_=-bl0_;float gz_=(.18+.82*eis_)*rp_*spS_*(1.-fels_),sp_=max(dot(nW,normalize(ev_+sonne)),0.);reflectedLight.directSpecular+=directionalLights[0].color*sh_.r*gz_*(.10*pow(sp_,90.)+.028*pow(sp_,14.));reflectedLight.indirectSpecular+=vec3(.20,.31,.46)*gz_*pow(1.-clamp(dot(nW,ev_),0.,1.),4.)*.55;}\n/* Pulver streut das Sonnenlicht durch die Spur hindurch: die abgewandte Seite wird weich hellblau statt dunkel */if(spG_>.001){float nl_=dot(nW,sonne),n0_=max(ns0_,0.);reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*vec3(.92,.97,1.04)*RECIPROCAL_PI*spG_*.50*n0_*sh_.r*(1.-.8*smoothstep(0.,.75,nl_*spS_));}\n#endif\n{/* gegen die Sonne leuchtet der Schnee durch */float gs=gs0_;reflectedLight.directDiffuse*=1.+.55*gs*gs*gs*(1.-fels_);'+STREU_GL+'}'+RELIEF_.replace('max(dot(normalize(vP_-cameraPosition),sonne),0.)','gs0_')+GLANZ_GL))
 .replace('#include <fog_fragment>',o.fern?'{float d_=smoothstep(600.,11000.,dist_);gl_FragColor.rgb=mix(gl_FragColor.rgb,dunst,.04+.50*d_);if(stN.w>.5)gl_FragColor.rgb=nebelmeer_(gl_FragColor.rgb,vP_,cameraPosition,stF);/* im Schneefall verschwinden die fernen Berge */if(stV>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,stF,stV*smoothstep(150.,2600.,dist_));}':'#include <fog_fragment>')};
 m.customProgramCacheKey=()=>'berg'+[!!o.loch,o.fels,!!o.fern,!!o.fein,!!o.spur,o.innen||0].join()+(o.kick?'kick':'');return m}
