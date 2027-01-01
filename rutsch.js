
/* ---------- Lockerer Schnee am steilen Hang ----------
   Brocken, die im Steilen landen, bleiben nicht liegen, sondern kullern die Falllinie hinunter, bis es flacher wird. Groessere rollen weiter und nehmen Schnee auf.
   Im steilen Pulver loest sich dabei ab und zu ein kleiner Rutscher: ein Schwall, der eine seichte Rinne zieht und unten auslaeuft. Er wirft den Fahrer nicht um.
   Alles entsteht aus landenden Brocken, darum rutscht es auch im Film */
const RUTSCH=(()=>{const N=grob?1300:3000,M=grob?4:8,S=staubNetz(N),l=new Float32Array(N),L=new Float32Array(N),mu=new Float32Array(N),de=new Float32Array(N),wa=new Float32Array(N),ho=new Float32Array(N),vh=new Float32Array(N),v=new Float32Array(N*2),b=new Float32Array(N*5),weg=new Float32Array(N),z=Math.random;let i=0,bild=0,T=null,ruhe=0,LA=[];
S.m.material.uniforms.h=GI.m.material.uniforms.h;/* zuerst die Koerner, dann der Staub darueber */S.m.renderOrder=1;GI.m.renderOrder=2;
const grund=(k,x,y)=>{const e=.5,h=T.hoehe(x,y),o=k*5;b[o]=x;b[o+1]=y;b[o+2]=h;b[o+3]=(T.hoehe(x+e,y)-h)/e;b[o+4]=(T.hoehe(x,y+e)-h)/e},
 locker=(x,y)=>T.schnee&&T.tief?T.schnee(x,y)*NEUS.f*(1-(EIS.auf(T)?EIS.ab(x,y):0)):0,
 /* rollender Brocken oder, mit staub, eine flache Wolke, die am Boden mitzieht */
 neu=(x,y,vx,vy,gr,leb,hoch=0,staub=0)=>{i=(i+1)%N;l[i]=L[i]=leb;v[i*2]=vx;v[i*2+1]=vy;S.gr[i]=gr;S.ty[i]=staub?0:1;de[i]=staub||1;wa[i]=staub?.5:0;/* grosse rollen leichter als Kruemel */mu[i]=staub?.42:mix(.56,.36,sm(.015,.12,gr))+.1*(z()-.5);ho[i]=hoch;vh[i]=0;weg[i]=0;grund(i,x,y);S.pos[i*3]=x;S.pos[i*3+1]=y;S.pos[i*3+2]=b[i*5+2]+gr*.4+hoch},
 /* Abdruck nur dort, wo die Spurkarten gerade liegen */
 rinne=(p,d0,q,d1,r,k,rand)=>{const F=SP.F.p,d=Math.max(Math.abs(p[0]-F[0]),Math.abs(p[1]-F[1]),Math.abs(q[0]-F[0]),Math.abs(q[1]-F[1]));if(d<27)FELD.K1.druck(p,d0,q,d1,Math.max(r,.03),Math.min(k,2.4),rand,0,0,0,0,0,Math.min(k,2.6));if(d<10.4)FELD.K2.druck(p,d0,q,d1,r,k,rand,0,0,0,0,0,k)},
 /* Tempo am Hang: Gefaelle minus Reibung minus Bremsen durch den Schnee */
 zieh=(vx,vy,gx,gy,m,c,dt)=>{const s=Math.hypot(gx,gy),n=1/(1+s*s),t=Math.hypot(vx,vy);vx-=9.81*gx*n*dt;vy-=9.81*gy*n*dt;const w=Math.hypot(vx,vy),br=(9.81*m*Math.sqrt(n)+c*t*t)*dt,f=w>br?(w-br)/w:0;return[vx*f,vy*f]};
return{get zahl(){let n=0;for(let k=0;k<N;k++)if(l[k]>0)n++;return[n,LA.length]},get lagen(){return LA.map(a=>a.p)},leer(){l.fill(0);S.al.fill(0);S.g.attributes.al.needsUpdate=true;LA=[]},
 los(x,y,vx,vy,m){if(LA.length>=M)return;LA.push({p:[x,y],v:[vx,vy],m,t:0,r:0,w:.12+.1*m,k:0,s:z()*99,a:null});ruhe=.3+.5*z()},
 /* ein Brocken schlaegt auf: true, wenn er ab jetzt hier weiterrollt */
 fang(x,y,vx,vy,gr){T=SP.T;const e=.5,h=T.hoehe(x,y),gx=(T.hoehe(x+e,y)-h)/e,gy=(T.hoehe(x,y+e)-h)/e,s=Math.hypot(gx,gy);if(s<.4||s>2.6)return false;const D=locker(x,y);
  if(ruhe<=0&&s>.6&&D>.09&&z()<sm(.6,1.05,s)*(.010+.10*sm(.05,.16,gr))*sm(.05,.4,D))this.los(x,y,vx*.4-gx*1.2,vy*.4-gy*1.2,(.35+.65*z())*mix(.6,1,sm(.1,.6,D)));
  if(z()>.25+.75*sm(.4,.7,s))return false;neu(x,y,vx*.6-gx*.7,vy*.6-gy*.7,gr*(.85+.3*z()),4+6*z(),0);if(z()<.45)neu(x+(z()-.5)*.3,y+(z()-.5)*.3,vx*.2-gx,vy*.2-gy,.012+.022*z(),2+4*z());return true},
 weiter(dt){if(dt>1||SP.T!=T){this.leer();T=SP.T;if(dt>1)return}if(!(dt>0)||!T||!SP.F)return;bild=(bild+1)%5;ruhe-=dt;let ma=0,da=false;const K=KA.position;
  for(const a of LA){a.t+=dt;const[x,y]=a.p,e=.8,h=T.hoehe(x,y),gx=(T.hoehe(x+e,y)-T.hoehe(x-e,y))/(2*e),gy=(T.hoehe(x,y+e)-T.hoehe(x,y-e))/(2*e),s=Math.hypot(gx,gy),D=locker(x,y);
   a.v=zieh(a.v[0],a.v[1],gx,gy,.47,.075,dt);const t=Math.hypot(...a.v)||1e-6,f=[a.v[0]/t,a.v[1]/t],q=[-f[1],f[0]],wi=(2*feld(a.t*1.1,a.s)-1)*.5*dt;a.p=[x+a.v[0]*dt+q[0]*wi,y+a.v[1]*dt+q[1]*wi];
   /* waechst im Steilen etwas, verliert sich im Flachen, auf der Piste und an Baeumen */a.m+=dt*(s>.62&&D>.09?.10*(1.15-a.m):-.45-(D<.05?1:0));if((a.r+=dt)>.15){a.r=0;if(T.hindernis(a.p[0],a.p[1],.15))a.m*=.45}a.w+=((.12+.34*a.m)*Math.min(1,.35+a.t*.6)-a.w)*Math.min(1,dt*2);
   if(a.m<.06||a.t>14||t<.25&&a.t>.6||Math.hypot(x-K.x,y-K.y)>170){a.aus=1;continue}
   const an=Math.min(1,a.t*2.5)*sm(.3,2,t);a.k+=dt*a.m*an*(grob?70:170);while(a.k>1){a.k--;const u=(z()+z()-1)*a.w*1.25,r=z()*.7,X=a.p[0]+q[0]*u-f[0]*r,Y=a.p[1]+q[1]*u-f[1]*r,w=.65+.5*z(),qv=u*1.3+(z()-.5)*.7,gr=.016+.034*z()+(.03+.09*a.m)*z()**4;
    if(z()<.72)neu(X,Y,a.v[0]*w+q[0]*qv,a.v[1]*w+q[1]*qv,gr,2.2+4*z(),.05*z()*a.m);else neu(X,Y,a.v[0]*w*.85+q[0]*qv,a.v[1]*w*.85+q[1]*qv,.14+.2*z()*(.5+a.m),.7+.8*z(),.05,.26)}
   const g=a.a;if(!g)a.a=[a.p.slice(),0];else if(Math.hypot(a.p[0]-g[0][0],a.p[1]-g[0][1])>.22){const d=Math.min(D*.5,(.03+.075*a.m)*an);rinne(g[0],g[1],a.p,d,a.w*.8,.8,.035*an*a.m+.008);a.a=[a.p.slice(),d]}}
  LA=LA.filter(a=>!a.aus);
  for(let k=0;k<N;k++){if(l[k]<=0){if(S.al[k])S.al[k]=0,da=true;continue}da=true;l[k]-=dt;const o=k*3,B=k*5,j=k*2,st=S.ty[k]<.5;if(k%5==bild)grund(k,S.pos[o],S.pos[o+1]);const gx=b[B+3],gy=b[B+4],t0=Math.hypot(v[j],v[j+1]);let gr=S.gr[k];
   if(ho[k]<=0||st){[v[j],v[j+1]]=zieh(v[j],v[j+1],gx,gy,mu[k],st?.12:.11-.45*Math.min(.12,gr),dt)}const t=Math.hypot(v[j],v[j+1]);S.pos[o]+=v[j]*dt;S.pos[o+1]+=v[j+1]*dt;
   if(!st){/* huepft ueber kleine Unebenheiten */if(ho[k]>0||vh[k]>0){vh[k]-=9.81*dt;ho[k]+=vh[k]*dt;if(ho[k]<=0){ho[k]=0;vh[k]=vh[k]<-1.2?-vh[k]*.25:0}}else if(t>1.5&&z()<dt*2.2)vh[k]=(.25+.5*z())*Math.min(2.4,t*.32);
    if(gr>.055&&ho[k]<=0&&t>.4){weg[k]+=t*dt;if(weg[k]>.2&&ma<(grob?10:24)){ma++;const X=S.pos[o],Y=S.pos[o+1],s=Math.min(weg[k],.5)/t;if(locker(X,Y)>.06){rinne([X-v[j]*s,Y-v[j+1]*s],gr*.4,[X,Y],gr*.4,gr*.42,2.4,.006);if(gr<.2)S.gr[k]=gr+=weg[k]*.0035}weg[k]=0}}
    /* zur Ruhe gekommen: liegt noch kurz da */if(t<.06&&t0<.06)l[k]=Math.min(l[k],2.5)}
   S.gr[k]+=wa[k]*dt;S.pos[o+2]=b[B+2]+gx*(S.pos[o]-b[B])+gy*(S.pos[o+1]-b[B+1])+ho[k]+gr*(st?.3:.36);S.al[k]=st?de[k]*Math.min(1,l[k]/L[k]*1.6)*Math.min(1,(L[k]-l[k])*6):Math.min(1,l[k]*2.5)}
  if(da)for(const a of['position','al','gr','ty'])S.g.attributes[a].needsUpdate=true}}})();
GI.fang=(...a)=>RUTSCH.fang(...a);{const w=GI.weiter;GI.weiter=function(dt){w.call(this,dt);RUTSCH.weiter(dt)}}
