/* ---------- Der Wald antwortet ----------
   Knapp an einem Baum vorbei: Zweige reissen mit und schwingen aus (Rechnung in naturnah.js), dazu staubt Schnee von der Seite, an der er vorbeifaehrt.
   Beruehrt er ihn, faellt der Stoss staerker aus. Alles hier ist Zeichnung und liest die Fahrt nur aus */
const WINDSTOSS=(()=>{const S=NAHWALD.sto,P=S.stoP.value,R=S.stoR.value,H=S.stoH.value,war=new WeakMap(),DAUER=3.4;let alt=null,ruhe=0,uhr=0,nr=0;
/* eigene Zufallsreihe: die gemeinsame braucht der Sturz, sonst fiele er anders */
const z=()=>{nr=(nr*1664525+1013904223)>>>0;return nr/4294967296},eigen=f=>{const r=Math.random;Math.random=z;try{f()}finally{Math.random=r}},
 /* wie weit die Krone in dieser Hoehe reicht, Halbmesser in m */
 krone=(b,h)=>b.b*(b.art==1?.20:b.art==2||b.art==3?.17:.155)*Math.pow(cl(1-h/b.h,0,1),.8),
 /* Stoss in den Platz, der am wenigsten auffaellt */
 stoss=(b,k,d,q,h)=>{let j=0,m=1e9;for(let i=0;i<4;i++){const w=P[i].x==b.x&&P[i].y==b.y&&P[i].w>0?-1:P[i].w*Math.exp(-1.6*P[i].z);if(w<m){m=w;j=i}}P[j].set(b.x,b.y,0,k);R[j].set(d[0],d[1],q[0],q[1]);H[j]=h;S.stoN.value=1},
 /* Schnee von den Zweigen auf seiner Seite: ein paar weiche Ballen, feiner Staub, den der Sog ein Stueck mitnimmt, und Klumpen, die herunterfallen. film: dort ist schon alles mitgeschrieben, nur bei alten Aufnahmen fehlen die Ballen */
 rieseln=(b,k,d,q,v,h,film)=>film&&FILM.R?.pv?0:eigen(()=>{const w0=Math.atan2(q[1],q[0]),ort=u=>{const y=Math.min(b.h*.8,Math.max(.8,h-b.z)+.5+4.6*z()**1.5),w=w0+(z()+z()-1)*1.35,r=krone(b,y)*(.55+.5*z());return[b.x+Math.cos(w)*r,b.y+Math.sin(w)*r,b.z+y-.14*r]};
  if(typeof PULVER!='undefined')for(let i=Math.round((grob?8:30)*(.35+.65*k));i>0;i--){const m=(.06+.16*z())*v,gr=.24+.30*z();PULVER.neu(ort(),[d[0]*m+q[0]*1.1*z(),d[1]*m+q[1]*1.1*z(),-.8-2.2*z()],1.7+1.6*z(),gr,gr*(2.2+1.3*z())+.25,(.17+.21*z())*(grob?1.9:1)*(.6+.4*k),.95,z())}
  if(film)return;for(let i=Math.round((grob?14:40)*k);i>0;i--){const e=ort(),m=(.05+.20*z())*v;
   if(z()<.66)GI.neu(e,[d[0]*m+q[0]*.5*z(),d[1]*m+q[1]*.5*z(),-.4-1.1*z()],1.1+1.2*z(),.12+.24*z(),1.5,.40,.9);else GI.brocken(e,[d[0]*m*.7,d[1]*m*.7,-z()],.015+.045*z()**2)}});
{/* wirklich getroffen: der Schnee faellt wie bisher, dazu schwingt der ganze Baum */const a=window.baumSchnee;window.baumSchnee=(b,k=1)=>{const F=SP.F,v=F?Math.hypot(F.v[0],F.v[1]):0,d=v>.5?[F.v[0]/v,F.v[1]/v]:[0,1];let q=F?[F.p[0]-b.x,F.p[1]-b.y]:[1,0];const l=Math.hypot(...q)||1;stoss(b,1.1+.7*Math.min(1,k),d,[q[0]/l,q[1]/l],F?F.p[2]:b.z);war.set(b,uhr);return a(b,k)}}
/* Abstand zwischen Koerper und Stamm oder Fels in dem Augenblick, in dem er daneben ist. Wer anstoesst, bekommt schon einen Stoss, der zaehlt hier nicht */
const eng=(F,b,fels,X,Y,d,l,v)=>{const vor=X*d[0]+Y*d[1];if(vor>0||vor+l<=0||v<9||typeof WUCHT=='undefined')return;const c=X*d[1]-Y*d[0],ab=Math.abs(c)-(b.r||.35)-.30,oben=fels?b.z+(b.top??b.r*.8)-NEUS.senk:b.z+b.h;if(ab<.02||ab>(fels?.8:.95)||F.p[2]+.5>oben||F.p[2]<b.z-3||F.bmT>0)return;WUCHT.knapp((1-sm(.10,fels?.8:.95,ab)*.75)*sm(9,20,v),c>0?1:-1)};
return{stoss,rieseln,z,eigen,leer(){for(const p of P)p.w=0;S.stoN.value=0;alt=null},
 weiter(dt){const T=SP.T,F=SP.F;if(!T||!F)return;if(!(dt>=0)||dt>1){this.leer();return}uhr+=dt;ruhe-=dt;
  if(S.stoN.value){let n=0;for(const p of P)if(p.w>0){p.z+=dt;if(p.z>DAUER)p.w=0;else n++}S.stoN.value=n}
  const p=F.p,a=alt;alt=[p[0],p[1],T];if(!a||a[2]!==T||dt<=0||LIFT.l)return;const x=p[0]-a[0],y=p[1]-a[1],l=Math.hypot(x,y),v=l/dt;if(v<5||v>60)return;const d=[x/l,y/l];
  for(const u of NAHWALD.um){if(u.T!==T)continue;for(const[,b]of u.L){const X=b.x-p[0],Y=b.y-p[1];if(X*X+Y*Y>49||b.latsche)continue;/* gerade eben knapp vorbei? */if(!F.air&&!F.sturz&&!u.kirsch)eng(F,b,u.fels,X,Y,d,l,v);if(u.fels)continue;
   /* von hinten gesehen knapp bevor er auf gleicher Hoehe ist: die Kamera faehrt gleich hinterher und saehe es sonst kaum */const vor=X*d[0]+Y*d[1],g=.4+(SICHT.v=='regie'||SICHT.v=='vorn'?.02:.12)*v;if(vor>g||vor<-.5)continue;const h=p[2]-b.z;if(h<-3||h>b.h)continue;/* Abstand, in dem er am Stamm vorbeifaehrt, und auf welcher Seite */const c=X*d[1]-Y*d[0],s=Math.abs(c),luft=s-krone(b,Math.max(.12*b.h,h+1.2)),k=sm(5,19,v)*(1-sm(-.4,2.4,luft));
   if(k<.08||uhr-(war.get(b)??-9)<2.5)continue;war.set(b,uhr);const j=c>0?-1:1,q=[d[1]*j,-d[0]*j];stoss(b,k,d,q,p[2]);/* fuers Ohr: wie nah und auf welcher Seite, gestreift oder nur vorbei */if(window.KLANG&&!(typeof FILM!='undefined'&&FILM.offen)){if(k>.25)KLANG.vorbei(.75*k,-j,false);if(luft<.25)KLANG.zweige(k,-j,NEUS.cm>4&&b.art!=4&&b.art!=7)}
   if(k>.2&&ruhe<=0&&NEUS.cm>4&&!u.kirsch){ruhe=.16;/* kahle Baeume tragen kaum etwas */rieseln(b,b.art==4||b.art==7?k*.35:k,d,q,v,p[2],typeof FILM!='undefined'&&FILM.offen)}}}}}})();
{const w=GI.weiter;GI.weiter=function(dt){WINDSTOSS.weiter(dt);w.call(this,dt)}}
