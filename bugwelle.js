/* ---------- Schnee, den der Fahrer vor sich her schiebt ----------
   Wenig Neuschnee: nur vor den Beinen. Je tiefer der Schnee, desto hoeher kommt er, ab etwa 60 cm bis zur Huefte und bei 80 bis 100 cm im Schwung bis ins Gesicht (Faceshots).
   Dann nimmt er auch dem Spieler kurz die Sicht, aus den Augen des Fahrers fast ganz, von hinten nur ein wenig.
   Alles hier ist Zeichnung und liest die Fahrt nur aus: gebremst oder abgelenkt wird er dadurch nicht */
const SCHLEIER=(()=>{const g=new THREE.PlaneGeometry(2,2),U={w:{value:0},z:{value:0},as:{value:1},rn:RAUSCH,sha:SHA,shb:SHB,ort:{value:new THREE.Vector2()},ls:STAUB.ls,so:STAUB.so,sch:STAUB.sch},
 m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:U,vertexShader:'uniform sampler2D sha;uniform vec4 shb;uniform vec2 ort;varying vec2 u;varying float li;void main(){u=position.xy;li=texture2D(sha,(ort-shb.xy)/shb.zw).r;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`uniform sampler2D rn;uniform float w,z,as;uniform vec3 ls,so,sch;varying vec2 u;varying float li;
 void main(){/* der Schnee kommt von unten vor der Brust hoch und fliegt nach aussen vorbei */vec2 p=vec2(u.x*as,u.y)-vec2(0.,-.55);float r=length(p)+.02,a=atan(p.x,p.y)/6.2832,q=log(r)*.55-z*1.15;
  float n=textureLod(rn,vec2(a*2.,q*.42),2.).r*.45+textureLod(rn,vec2(a*5.+.3,q*1.05+.2),1.5).r*.33+textureLod(rn,vec2(a*13.+.7,q*2.6),1.).r*.22;
  float un=.22-.20*u.y,k=smoothstep(.98-w*.95,1.30-w*.62,n+un)*(.55+.45*w);
  /* einzelne Kristalle und Kruemel, die dicht vorbeifliegen */float ko=0.;for(int i=0;i<2;i++){float s=i==0?44.:27.;vec2 c=vec2((a+.5)*s*3.,q*s*.62+float(i)*7.),j=floor(c),f=c-j-.5;vec4 h=texelFetch(rn,ivec2(mod(j+vec2(17.,91.)*float(i),256.)),0);float da=step(1.-.42*w,h.a),gr=(i==0?.12:.17)*(.4+h.r);ko=max(ko,da*smoothstep(gr,gr*.35,length((f-(h.gb-.5)*.5)*vec2(1.,.34))));}
  k=max(k,ko*min(1.,w*1.6)*.62);if(k<.01)discard;float b=.55+.45*n+.25*clamp(-ls.z,0.,1.);gl_FragColor=vec4(min(sch*.50+so*li*b*.92,vec3(2.2)),min(k,.97));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`}));m.frustumCulled=false;m.visible=false;m.renderOrder=90;SZ.add(m);
 return{m,w:0,ziel:0,/* so viel davon sieht man je Perspektive */ANT:{ego:1,nah:.42,tief:.62,vorn:.18,weit:.24,regie:0},
  takt(dt,F){const an=SP.z=='faehrt'&&!LIFT.l&&!FUSS.an&&!window.FILM?.offen,z=an?Math.max(this.ziel*(this.ANT[SICHT.v]??0),/* Regie, Vorbeifahrt: er staubt die Kamera ein */(this.linse||0)*.56):0;this.linse=0;/* schlaegt schnell zu und verzieht sich langsamer */this.w+=(z-this.w)*Math.min(1,dt*(z>this.w?11:3.4));if(!an)this.w=0;this.ziel=0;m.visible=this.w>.02;if(m.visible){U.w.value=this.w;U.z.value=(U.z.value+dt*(.6+F.tempo()*.085))%100;U.as.value=KA.aspect;U.ort.value.set(F.p[0],F.p[1])}}}})();
const BUG={n:0,b:0,h:0,/* wie hoch er gerade steigt, in Metern ueber der Schneedecke */hoehe(F,t){const cm=NEUS.cm,v=F.tempo(),e=Math.max(0,F.e),dreh=sm(.10,.62,Math.abs(F.phi))+.6*Math.sin(F.beta||0),schub=cl(.12+.50*dreh+.55*sm(-.05,.75,F.ve)+.45*feld(t*1.6,17)+.25*feld(t*4.3,5),0,1.15);
  return e*.5+.12+(.34*sm(12,45,cm)+.98*sm(45,95,cm))*F.pf*sm(4,11,v)*schub},
 takt(dt,F,b,WT,m){const v=F.tempo(),pf=F.pf,z=Math.random,e=Math.max(0,F.e);if(F.air||F.sturz||pf<.12||v<2.5){this.h*=1-Math.min(1,dt*6);return}
  const H=this.h+=(this.hoehe(F,SP.tz)-this.h)*Math.min(1,dt*9),st=pf*sm(2.5,8,v)*sm(.02,.16,e),tief=sm(45,95,NEUS.cm),a=-Math.sign(F.phi||1)*sm(.04,.4,Math.abs(F.phi));
  /* das meiste laeuft als Wulst knapp vor den Schienbeinen mit, nur ein Teil steigt hoch */
  this.n+=st*dt*(grob?60:150)*(typeof SPRAY=='number'?SPRAY:1)*(.95+.9*H);while(this.n>1){this.n--;const hoch=z(),h=hoch<.45?.16+.35*Math.min(H,.55)*z():H*(.45+.62*z()),up=Math.sqrt(19.62*h)*(1.06+.16*h),x=(z()+z()-1)*(.42+.16*H),c=WT([m[0]+x,m[1]+.42+.30*z(),e*.9+.03]),ru=-(.5+1.5*z()+.5*H),d=F.v,l=v||1,q=[d[0]*(1+ru/l),d[1]*(1+ru/l),d[2]*(1+ru/l)],s=x*1.5+a*.9+(z()-.5)*.7,r=b.fahrt?b.fahrt[0]:b.basis[0],u=b.basis[2],V=[q[0]+r[0]*s+u[0]*up,q[1]+r[1]*s+u[1]*up,q[2]+r[2]*s+u[2]*up],w=z();
   if(w<.5)GI.neu(c,V,.30+.35*z()+.18*H,.07+.10*z()+.05*H,6.5,.34+.06*tief,1.2,0,2.4);
   else if(w<.86)GI.neu(c,V,.35+.35*z()+.25*H,.16+.17*z()+.12*H,6,.18+.20*tief,1.3+.4*tief,0,.8);
   else GI.brocken(c,V.map((x,i)=>x*(.96+.06*z())),.012+.03*z()**2+.03*tief*z()**4)}
  /* Faceshot: reicht der Schnee bis zum Kopf, ist kurz alles weiss *//* in Schueben, dazwischen sieht er wieder kurz hinaus */const fs=sm(.72,1.35,H)*(.30+.70*sm(-.12,.30,feld(SP.tz*1.2,31)+.10));if(fs>0){SCHLEIER.ziel=Math.max(SCHLEIER.ziel,fs);const S=SP.fig.schnee,zu=(k,x,m)=>{if(S[k]&&S[k].value<m)S[k].value=Math.min(m,S[k].value+x)};zu('ko',dt*.55*fs,.5);zu('br',dt*.30*fs,.24);zu('ru',dt*.40*fs,.45);zu('ar',dt*.40*fs,.45);zu('os',dt*.5*fs,.6)}}};
