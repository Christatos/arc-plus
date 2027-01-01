/* ---------- Die Wolke hinter dem Fahrer ----------
   Vorbild sind Tiefschneevideos: Im Schwung steigt aussen eine dichte, quellende Wand auf, oft hoeher als er selbst. Sie bleibt stehen, waechst noch ein wenig und verweht erst nach ein bis drei Sekunden vom Rand her.
   In der Sonne ist sie fast so hell wie der Hang, auf der Schattenseite blaugrau, im Gegenlicht leuchtet der duenne Rand. Auf den Hang wirft sie Schatten.
   Alles hier ist Zeichnung und liest die Fahrt nur aus */
const PULVER=(()=>{const N=grob?190:620,/* weiche Flecken muessen sich ueberlappen, darum groesser als die Ballen von frueher */GR=1.34,z=Math.random,P=new Float32Array(N*3),V=new Float32Array(N*3),B=new Float32Array(N*5),l=new Float32Array(N),L=new Float32Array(N),s0=new Float32Array(N),s1=new Float32Array(N),de=new Float32Array(N),sa=new Float32Array(N),re=Array.from({length:N},(_,i)=>i),ab=new Float32Array(N),he=new Float32Array(N);let i=0,T=null,menge=0;
 const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3));g.setIndex([0,1,2,1,3,2]);const A=['p_','d_','g_'].map(n=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(n,a);return a});g.instanceCount=0;
 const U={rn:RAUSCH,sha:SHA,shb:SHB,ls:STAUB.ls,so:STAUB.so,sch:STAUB.sch,sk:STAUB.sk,sm:STAUB.sm,skA:STAUB.skA,fa:{value:new THREE.Vector3()},frei:{value:1},...LAMPE_()},
 /* p_: Ort und Halbmesser, d_: Deckung, Zufall, Alter 0 bis 1, Hoehe ueber dem Schnee, g_: Neigung des Hangs darunter */
 KOPF='attribute vec4 p_,d_,g_;varying vec2 u;varying vec4 d;varying float ho;';
 /* Frueher hatte jeder Ballen seinen eigenen Umriss, seine eigenen Falten und eine helle Seite. Einzeln standen sie als Woelkchen in der Luft. Jetzt ist jeder nur ein weicher, duenner Fleck, und die Struktur kommt aus einem Rauschen, das im Raum liegt: Nachbarn teilen es sich und verschmelzen zu einem Schleier.
    Anfangs, solange er schnell fliegt, ist er fast glatt, sonst flimmerte das Rauschen durch ihn hindurch. Spaeter reisst er an denselben Stellen auf wie seine Nachbarn */
 const ALPHA=`varying vec3 wp_;float form(vec2 u,vec4 d,out vec3 n_){n_=vec3(0.,0.,1.);float r=dot(u,u);if(r>1.)return 0.;float w=1.-r;w*=sqrt(w);vec2 q=vec2(wp_.x*.80+wp_.z*.58,wp_.y*.82-wp_.z*.50+wp_.x*.12);
  vec4 a=texture2D(rn,q/6.1+d.z*.02),b=texture2D(rn,q.yx/2.3-d.z*.03);float al=smoothstep(.04,.45,d.z),n=.5+((a.r-.5)*.95+(b.r-.5)*.62)*mix(.45,1.,al);
  float s=.34+.30*al*al,k=w*smoothstep(s-.34,s+.30,n+.34*w-.06);n_=normalize(vec3(u*.42+((a.gb-.5)*.55+(b.gb-.5)*.75)*mix(.5,1.,al),.85));return k;}`;
 const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:U,vertexShader:STAUB_SCH+KOPF+`uniform sampler2D sha;uniform vec4 shb;uniform vec3 fa;uniform float frei;varying float li,hl,la;varying vec3 wp_;
 ${LAMPE_GL}
 void main(){vec4 m=viewMatrix*vec4(p_.xyz,1.);float t=-m.z,r=p_.w;d=d_;u=position.xy*.94;/* ganz aussen ist er unsichtbar */
  /* dicht vor der Linse loest sie sich auf, und zwischen Kamera und Fahrer bleibt die Sicht halbwegs frei */d.x*=smoothstep(.5+r*.3,2.2+r,t);vec3 f=(viewMatrix*vec4(fa,1.)).xyz;float b=smoothstep(.3,1.2,-f.z-t)*(1.-smoothstep(.35,.9+r,length(m.xy-f.xy*(t/max(.1,-f.z)))));d.x*=mix(1.,frei,b);
  vec3 re=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),ob=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),w=(re*u.x+ob*u.y)*r;ho=d_.w+w.z-dot(g_.xy,w.xy);wp_=p_.xyz+w;
  hl=g_.z;li=texture2D(sha,(p_.xy-shb.xy)/shb.zw).r*mix(1.,schatt3_(p_.xyz+vec3(0.,0.,r*.4)),.60-.35*hl)*mix(.72+.24*hl,1.,smoothstep(0.,1.4,d_.w));la=lamP.w>0.?lampe_(m.xyz):0.;m.xy+=u*r;gl_Position=d.x<.004?vec4(9.,9.,9.,1.):projectionMatrix*m;}`,
 fragmentShader:'uniform sampler2D rn;uniform vec3 ls,so,sch;varying vec2 u;varying vec4 d;uniform vec3 lamF;varying float ho,li,hl,la;'+ALPHA+`void main(){vec3 n;float k=form(u,d,n)*d.x*.70*smoothstep(-.12,.42,ho);if(k<.006)discard;
  /* Schnee streut stark: auch die abgewandte Seite bleibt hell und wird nur blaeulich */float b=dot(n,ls)*.5+.5,g=clamp(-ls.z,0.,1.),du=1.-k,/* Falten zwischen den Ballen */fa=mix(.84,1.04,smoothstep(.55,.97,n.z))*mix(.90,1.,smoothstep(0.,1.1,ho));/* duenner Schleier: kaum Falten */fa=mix(fa,1.06,hl*.85);b=mix(b,.82,hl*.6);vec3 f=(sch*mix(vec3(.34,.365,.40),vec3(.60),li)*(1.+.16*n.y)+so*li*(.24+.74*b*b+g*g*g*du*1.0)+lamF*la*.30)*fa;gl_FragColor=vec4(min(f,vec3(2.4)),k);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));m.frustumCulled=false;m.renderOrder=1;m.castShadow=true;
 m.customDepthMaterial=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{rn:RAUSCH},vertexShader:KOPF+'varying vec3 wp_;void main(){d=d_;u=position.xy*.94;ho=1.;vec4 m=viewMatrix*vec4(p_.xyz,1.);m.xy+=u*p_.w;wp_=p_.xyz+(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*u.x+vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])*u.y)*p_.w;gl_Position=projectionMatrix*m;if(d.x<.02||projectionMatrix[0][0]<.03)gl_Position=vec4(9.,9.,9.,1.);}',
 fragmentShader:'#include <packing>\nuniform sampler2D rn;varying vec2 u;varying vec4 d;varying float ho;'+ALPHA+'void main(){vec3 n;float k=form(u,d,n)*d.x*.40;if(k<=fract(52.9829189*fract(dot(gl_FragCoord.xy+floor(d.y*977.),vec2(.06711056,.00583715)))))discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}'});SZ.add(m);
 const boden=(k,x,y)=>{const e=.6,h=T.hoehe(x,y),o=k*5;B[o]=x;B[o+1]=y;B[o+2]=h;B[o+3]=(T.hoehe(x+e,y)-h)/e;B[o+4]=(T.hoehe(x,y+e)-h)/e},
 /* Ort, Tempo, Leben, Groesse am Anfang und am Ende, Dichte. Jeder Ballen wird fuer das Filmstudio mitgeschrieben */
 neu=(p,v,leb,a,b,dicht,hell=0,form)=>{if(!T)return;form??=z();if(typeof AUFN!='undefined')AUFN.wolke(p,v,leb,a,b,dicht,hell,form);i=(i+1)%N;he[i]=hell;P.set(p,i*3);V.set(v,i*3);l[i]=L[i]=leb;s0[i]=a;s1[i]=b;de[i]=dicht;sa[i]=form;boden(i,p[0],p[1])};
 return{m,neu,get zahl(){let n=0;for(const x of l)if(x>0)n++;return n},leer(){l.fill(0);g.instanceCount=0},
  /* aus dem Schwung: a wohin es wirft (-1 bis 1), quer wie stark er schwingt, m Mitte der Ski */
  takt(dt,F,WT,m,a,quer,e,r){const v=F.tempo(),cm=sm(8,55,NEUS.cm),st=F.pf*sm(4,14,v)*sm(.03,.30,e)*mix(.45,1,cm),sb=.85+.26*feld(SP.tz*1.9,51)+.14*feld(SP.tz*4.7,57),dr=sm(0,.7,F.ve);
   menge+=dt*st*sb*(.16+1.05*quer+.35*dr)*Math.min(v,24)*(grob?3:7.5)*(typeof SPRAY=='number'?SPRAY/1.3:1);const d=F.v;
   while(menge>1){menge--;const x=z(),t=sm(.12,.55,e),se=quer>.15?a:(z()<.5?-.5:.5),q=(se*(1.1+3.0*x)+(z()-.5)*1.5)*mix(.5,1,quer),h=(1.5+6.2*x*z()**.35)*(.32+.46*quer+.34*t+.24*dr),mi=.50-.24*x,gr=(.22+.30*z())*(.62+.60*t);
    if(quer<.3&&z()<.45)continue;const du=1-sm(.05,.45,quer+.5*dr);neu(WT([m[0]+se*.25+(z()-.5)*.5,m[1]-.25-1.15*x,e*.75+.12]),[d[0]*mi+r[0]*q,d[1]*mi+r[1]*q,d[2]*mi+r[2]*q*.4+h],.95+1.3*z()+.8*x*quer,gr*(1+.5*du),gr*(2.0+1.3*z()+1.4*du)+.18*quer,(.58+.34*z())*mix(.62,1,sm(0,.5,x))*mix(1,.42,du)*mix(.55,1,Math.min(1,quer+.6*dr)))}},
  /* auf der Piste: flacher, feiner Schleier, den der aeussere Ski hinter sich herzieht. Er steigt kaum auf und ist nach einer Sekunde weg */
  piste(dt,F,b,W,r,st,k){const v=F.tempo();if(st<.05||v<6)return;this.pm=(this.pm||0)+dt*st*Math.min(v,26)*(grob?1.7:3.6);const o=b.o.leg[k],s=F.phi?Math.sign(F.phi):F.seite,d=F.v;while(this.pm>1){this.pm--;const x=z(),q=-s*(.7+2.6*x),mi=.58-.25*x,gr=.09+.12*z();neu(W(add(o.cen,add(mul(o.f,-.35-.6*z()),[0,0,.05]))),[d[0]*mi+r[0]*q,d[1]*mi+r[1]*q,d[2]*mi+.35+1.5*x*z()*(.5+st)],.55+.75*z(),gr,gr*(2.6+1.6*z())+.10,(.34+.28*z())*Math.min(1,.45+st),1)}},
  /* Landung oder Aufschlag: Ring nach aussen und eine Saeule in der Mitte */
  wumm(F,k){const n=Math.min(grob?16:42,k*(grob?1.6:4)*F.pf);for(let j=0;j<n;j++){const w=z()*6.283,x=z(),q=(1.1+k*.24)*x,h=(.8+k*.24*(1-x*.6))*(.5+.7*z()),gr=.25+.3*z();neu([F.p[0]+Math.cos(w)*.4,F.p[1]+Math.sin(w)*.4,F.p[2]+.15],[F.v[0]*.45+Math.cos(w)*q,F.v[1]*.45+Math.sin(w)*q,F.v[2]*.4+h],1.1+1.3*z(),gr,gr*(2.3+z())+.03*k,.45+.3*z())}},
  weiter(dt){if(SP.T!=T){T=SP.T;this.leer()}if(!T||!SP.F)return;if(!(dt>=0)||dt>1){this.leer();return}
   U.fa.value.set(SP.F.p[0],SP.F.p[1],SP.F.p[2]+.8);/* von hinten soll man noch sehen, wohin man faehrt */U.frei.value=SP.z=='faehrt'&&SICHT.v!='regie'&&!LIFT.l?/* tief dahinter darf es dichter stauben */SICHT.v=='tief'?.62:SICHT.v=='vorn'?.8:.30:SP.z=='film'?FILM.frei:1;
   const K=KA.matrixWorldInverse.elements,wx=.55+.35*feld(SP.tz*.3,71),wy=.25*feld(SP.tz*.27,77)-.1;let n=0;
   for(let k=0;k<N;k++){if(l[k]<=0)continue;l[k]-=dt;if(l[k]<=0)continue;const o=k*3,b=k*5,zieh=1-Math.exp(-dt*2.5),t=L[k]-l[k],/* leichte Wirbel, jede Wolke anders */wi=.5*Math.sin(t*2.1+sa[k]*40),wj=.5*Math.cos(t*1.7+sa[k]*70);V[o]+=(wx+wi-V[o])*zieh;V[o+1]+=(wy+wj-V[o+1])*zieh;V[o+2]+=(-.30-V[o+2])*zieh;for(let j=0;j<3;j++)P[o+j]+=V[o+j]*dt;
    if(Math.abs(P[o]-B[b])+Math.abs(P[o+1]-B[b+1])>2.2)boden(k,P[o],P[o+1]);const r=(s0[k]+(s1[k]-s0[k])*(1-Math.exp(-t*2.1)))*GR,gz=B[b+2]+B[b+3]*(P[o]-B[b])+B[b+4]*(P[o+1]-B[b+1]);if(P[o+2]<gz+r*.22){P[o+2]=gz+r*.22;V[o+2]=Math.max(V[o+2],0)}
    ab[k]=K[2]*P[o]+K[6]*P[o+1]+K[10]*P[o+2];re[n++]=k}
   /* von hinten nach vorne zeichnen */const S=re.slice(0,n).sort((a,b)=>ab[a]-ab[b]);S.forEach((k,j)=>{const o=k*3,b=k*5,t=L[k]-l[k],q=t/L[k],r=(s0[k]+(s1[k]-s0[k])*(1-Math.exp(-t*2.1)))*GR;A[0].array.set([P[o],P[o+1],P[o+2],r],j*4);A[1].array.set([de[k]*Math.min(1,t*14+.1)*(1-sm(.55,1,q)),sa[k],q,P[o+2]-(B[b+2]+B[b+3]*(P[o]-B[b])+B[b+4]*(P[o+1]-B[b+1]))],j*4);A[2].array.set([B[b+3],B[b+4],he[k],0],j*4)});
   g.instanceCount=n;m.visible=n>0;if(n)for(const a of A){a.clearUpdateRanges();a.addUpdateRange(0,n*4);a.needsUpdate=true}}}})();
{const w=GI.weiter;GI.weiter=function(dt){w.call(this,dt);PULVER.weiter(dt)}}
