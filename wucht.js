/* ---------- Wucht: Absprung, Landung, knapp vorbei ----------
   Beim Absprung spritzt der Schnee von den Enden der Ski oder des Boards weg. Harte Landungen druecken die Kamera kurz hinunter und schuetteln sie, je haerter, desto mehr. Knapp an Baum oder Fels vorbei zuckt sie weg.
   Alles hier ist Zeichnung: die Fahrt wird nur ausgelesen, die Zeit laeuft immer gleich weiter, die Lenkung bleibt unberuehrt.
   Der Schnee kommt aus den vorhandenen Partikeln (GI, PULVER), es entsteht kein zusaetzlicher Zeichenaufruf */
const WUCHT=(()=>{const{z,eigen}=WINDSTOSS,W0=2*Math.PI*3.1,DA=.42,RUHIG=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Federn: Auslenkung x, Tempo v. hoch und seit in m, nick und roll in rad, weit in Grad Sichtfeld */
const FE={hoch:[0,0],seit:[0,0],nick:[0,0],roll:[0,0],weit:[0,0]};let ru=0,tr=0,luft=false,pf=0,war=0,uhr=0,df=0,nr=0;
const stups=(k,v)=>{FE[k][1]+=v},ruhig=()=>{for(const k in FE)FE[k][0]=FE[k][1]=0;ru=0},
 /* wie stark in der gewaehlten Perspektive: Regler Kameraerschuetterung, feste Fernsehkameras wackeln nicht mit */
 staerke=()=>SICHT.v=='regie'?0:(SICHT.W[SICHT.v]?.stoss??100)/100*(SICHT.v=='ego'?.6:1),
 /* Landung: vn ist das Tempo senkrecht zum Hang, weicher Schnee schluckt einen Teil */
 landung=vn=>{const k=sm(2.4,12.5,vn)*(1-.35*pf);if(k<.03)return;stups('hoch',-(1.6+7.2*k)*k**.35*.8);stups('nick',-.75*k);stups('weit',-85*k);stups('roll',(z()<.5?-1:1)*.22*k);ru=Math.max(ru,k)},
 knapp=(k,seite)=>{if(uhr-war<.45)return;war=uhr;nr++;/* weg vom Hindernis, das Bild kippt kurz mit */stups('seit',-seite*1.5*k);stups('roll',seite*.42*k);stups('weit',38*k);ru=Math.max(ru,.16*k);if(typeof rumpel=='function')rumpel(PJ,.22*k,55)},
 /* Absprung: Faecher nach hinten und oben, an beiden Skienden oder am Tail des Boards */
 absprung=F=>{const T=SP.T,v=F.tempo();if(v<4.5)return;const l=Math.hypot(F.v[0],F.v[1])||1,d=[F.v[0]/l,F.v[1]/l],q=[d[1],-d[0]],t=.35,/* so weit ist er gleich ueber dem Schnee: kleine Wellen zaehlen nicht */x=F.p[0]+F.v[0]*t,y=F.p[1]+F.v[1]*t,ab=F.p[2]+F.v[2]*t-.6-T.hoehe(x,y);if(!(ab>.22))return;
  const k=cl(.30+.45*sm(5,22,v)+.35*sm(.3,1.8,ab)+.2*(F.gedr||F.absprung||0),0,1.1),tief=sm(.05,.5,pf),n=Math.round((grob?24:76)*k),h0=(F.gw&&Math.cos(F.gw)<0?-1:1),en=F.brett?[0]:[-.17,.17];nr++;window.KLANG?.absprung(cl(k,0,1),tief);
  eigen(()=>{const ort=()=>{const s=en[Math.floor(z()*en.length)]+(z()-.5)*.16,a=-.55-.45*z(),X=F.p[0]+d[0]*a+q[0]*s,Y=F.p[1]+d[1]*a+q[1]*s;return[X,Y,T.hoehe(X,Y)+.05+.08*z(),s]};
   for(let i=0;i<n;i++){const p=ort(),w=p.pop()*3.2+(z()-.5)*1.3,m=.42+.40*z(),u=(.9+2.2*z())*(.55+.55*k),r=-(.4+1.8*z()),V=[F.v[0]*m+d[0]*r+q[0]*w,F.v[1]*m+d[1]*r+q[1]*w,Math.max(0,F.v[2])*.35+u];
    /* wenige kleine Broeckchen: die Kamera faehrt gleich hindurch */if(z()<.20+.12*(1-tief))GI.brocken(p,V.map((x,j)=>j==2?x*.7:x),.007+.014*z()**2+.008*tief*z());else GI.neu(p,V,.55+.65*z(),.12+.22*z(),4.6,.50+.2*tief,1.5,0,1.5)}
   if(typeof PULVER!='undefined')for(let i=Math.round((grob?4:12)*k*(.45+.55*tief));i>0;i--){const p=ort(),w=p.pop()*2,m=.30+.25*z(),g=.14+.16*z();PULVER.neu(p,[F.v[0]*m+q[0]*w,F.v[1]*m+q[1]*w,.8+1.8*z()*k],.8+.8*z(),g,g*(2.6+1.4*z())+.12,(.34+.3*z())*(.6+.4*tief),.5*(1-tief),z())}})};
{/* Ereignisse der Fahrt mitlesen, bevor die Anzeige sie verbraucht */const a=anzeige;anzeige=function(dt){const e=SP.F?.ereignis;const r0=KAM.ruck;if(e&&SP.lauf&&SP.z=='faehrt'){if(e.a=='sprung')landung(e.x.vn);else if(e.a=='stoss'&&!e.x.leicht)landung(e.x.vn*(e.x.fels?1.25:1));else if(e.a=='sturz')ru=Math.max(ru,.8)}const r=a(dt);/* das aeltere Zittern (KAM.ruck) kam bei jedem Aufprall noch dazu, bis 30 cm, und hoerte nicht auf den Regler Erschuetterung */if(e&&KAM.ruck!==r0)KAM.ruck=Math.min(KAM.ruck,2.2)*.55*Math.min(1.5,staerke());return r}}
{const w=GI.weiter;GI.weiter=function(dt){const F=SP.F;if(F&&dt>0&&dt<1&&SP.lauf&&!LIFT.l&&!FUSS.an&&!(typeof FILM!='undefined'&&FILM.offen)){if(F.air&&!luft&&!F.sturz)absprung(F);luft=F.air;if(!F.air)pf=F.pf||0}else luft=!!F?.air;w.call(this,dt)}}
{/* ganz am Schluss auf die fertige Kamera: was hier dazukommt, merkt sie sich nicht, darum schwimmt nichts nach */const f=KAM.fahr;KAM.fahr=function(dt){if(df){KA.fov-=df;df=0}if(this.erst)ruhig();f.call(this,dt);uhr+=dt;tr+=dt;
 for(let r=Math.min(dt,.1);r>1e-5;r-=1/120){const h=Math.min(r,1/120);for(const k in FE){const e=FE[k];e[1]+=(-W0*W0*e[0]-2*DA*W0*e[1])*h;e[0]+=e[1]*h}}ru*=Math.exp(-dt*6.5);if(ru<.004)ru=0;
 const s=staerke();if(!s||!(ru||Math.abs(FE.hoch[0])+Math.abs(FE.seit[0])+Math.abs(FE.roll[0])+Math.abs(FE.weit[0])*.01>1e-4))return;
 const n=a=>2*feld(tr*17,a)*1.6,A=ru*s;KA.translateX(FE.seit[0]*s+.030*A*n(3));KA.position.z+=FE.hoch[0]*s+.050*A*n(11);const g=SP.T.hoehe(KA.position.x,KA.position.y)+.25;if(KA.position.z<g)KA.position.z=g;
 KA.rotateX(FE.nick[0]*s+.016*A*n(19));KA.rotateZ(FE.roll[0]*s+.014*A*n(29));KA.rotateY(.010*A*n(37));df=FE.weit[0]*s;KA.fov+=df;KA.updateProjectionMatrix();KT.schieb()}}
return{/* Grollen: haelt die Erschuetterung auf mindestens k */brumm(k){if(k>ru)ru=k},landung,knapp,absprung,ruhig,RUHIG,FE,get ru(){return ru},get nr(){return nr}}})();
