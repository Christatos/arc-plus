/* ---------- Eis und Windrippel ----------
   Wo der Wind am Vortag den Neuschnee weggeblasen hat: auf Graten und auf Haengen, die nach Westen schauen. Ganz offene Stellen sind blank, rundherum liegen harte Windrippel, in Mulden und im Lee bleibt Pulver.
   Zwei Regler bestimmen, wie viel davon: Neuschnee und Wind am Vortag. Ohne Neuschnee werden dazu steile Pistenstuecke eisig.
   Bild (schnee.js) und Fahrt (fahrt.js, brett.js) lesen dieselbe Karte und dasselbe Rauschen: gefahren wird, was man sieht.
   Aufgaben, Geschichten, Rennen und Skischule bleiben ohne, damit Zeiten und Medaillen gelten */
const WIK={value:(()=>{const t=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1);t.needsUpdate=true;return t})()},/* ab wo Eis und ab wo Rippel (beides im Mass der Karte), ab welcher Steilheit die Piste eisig wird, 1 wenn es gilt */EISU={value:new THREE.Vector4(9,9,-9,0)};
const EIS=(()=>{let M=null,T_=null,wind=30,cm_=-1,w_=-1,an=false,gilt=true;
 /* Karte: 0 geschuetzt bis 1 ganz offen. Gespeichert ist der Rang, 1-Wurzel(Anteil noch offenerer Stellen): so ist sie dort am genauesten, wo es zaehlt */
 const wert=a=>1-Math.sqrt(a),
 anteile=(cm,wi)=>{const W=wi/100,alt=1-sm(0,14,cm),e=Math.min(.38,.07*alt+.63*W**1.2*Math.exp(-cm/40)),r=Math.min(.72,e+.05*alt+.765*W**.9*Math.exp(-cm/55));return[e,r]};
 function*karte_(T,b){const[X,Y,B,H]=T.shb||[0,0,0,0];if(!(B>1)||T.rennen)return;const echt=!!T.weitH,d=Math.max(echt?24:20,Math.max(B,H)/1000),n=Math.ceil(B/d),m=Math.ceil(H/d),dx=B/n,dy=H/m,Z=new Float32Array(n*m),E=new Float32Array(n*m),h=T.weitH||T.hoehe,P=GEBIET.P?.hoehen?.tief,[z0,z1]=b=='frei'?[1750,2100]:P?[P[0]+300,P[1]+350]:[1700,2050];
  for(let j=0;j<m;j++){if(!(j&7))yield;const y=Y+(j+.5)*dy;for(let i=0;i<n;i++)Z[j*n+i]=h(X+(i+.5)*dx,y)}
  /* Windlage wie bei der Schneehoehe: Wind aus Westen, klein heisst abgeblasen. Gezaehlt wird nur offenes Gelaende ueber dem Wald */
  const hi=new Float64Array(1024),F=v=>cl(Math.floor((v+.2)/1.4*1024),0,1023);let su=0;
  for(let j=0;j<m;j++){if(!(j&3))yield;const y=Y+(j+.5)*dy;for(let i=0;i<n;i++){const o=j*n+i,z=Z[o];E[o]=9;if(z<z0||i<2||j<2||i>n-3||j>m-3)continue;const W=Z[o-1],O=Z[o+1],S=Z[o-n],N=Z[o+n],ho=sm(z0,z1,z),nei=Math.hypot((O-W)/2/dx,(N-S)/2/dy);if(nei<.10)continue;
    let v;if(T.tiefe)v=T.tiefe(X+(i+.5)*dx,y);else{const mu=((W+O+S+N)/4-z)*(28/d)**2,mu2=((Z[o-2]+Z[o+2]+Z[o-2*n]+Z[o+2*n])/4-z)*.3;v=.5+.05*cl(mu*.7+mu2,-8,8)+.42*cl((W-O)/2/dx,-.8,.8)}
    v+=(1-ho)*.8;if(v<.75&&T.wald&&T.wald(X+(i+.5)*dx,y)>=1)v=9;E[o]=v;if(v<8){hi[F(v)]++;su++}}}
  let s=0;const Q=new Float32Array(1025);for(let i=0;i<1024;i++){Q[i]=s;s+=hi[i]/Math.max(1,su)}Q[1024]=s;const D=new Uint8Array(n*m);yield;
  for(let o=0;o<n*m;o++){const v=E[o];if(v>8)continue;const u=cl((v+.2)/1.4*1024,0,1023.9),i=Math.floor(u);D[o]=255*cl(wert(cl(Q[i]+(Q[i+1]-Q[i])*(u-i),0,1)),0,1)}
  yield;const t=new THREE.DataTexture(D,n,m,THREE.RedFormat);t.unpackAlignment=1;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;T.eisK={t,D,n,m,X,Y,B,H}}
 const lies_=(u,v)=>{const{D,n,m}=M,a=cl(u*n-.5,0,n-1.001),b=cl(v*m-.5,0,m-1.001),i=Math.floor(a),j=Math.floor(b),f=a-i,g=b-j,o=j*n+i;return((D[o]*(1-f)+D[o+1]*f)*(1-g)+(D[o+n]*(1-f)+D[o+n+1]*f)*g)/255},
 /* dasselbe Rauschen wie im Bild: rot der Rauschkarte, zwischen vier Punkten gemittelt */ra=(u,v)=>{const d=RAUSCH.value.image.data,a=u*256-.5,b=v*256-.5,i=Math.floor(a),j=Math.floor(b),f=a-i,g=b-j,z=(x,y)=>d[((y&255)*256+(x&255))*4];return((z(i,j)*(1-f)+z(i+1,j)*f)*(1-g)+(z(i,j+1)*(1-f)+z(i+1,j+1)*f)*g)/255},
 aus={e:0,r:0,ab:0};
 const A={WIK,anteile,karte_,get an(){return an},/* das Fahrstil-Studio faehrt auf einem eigenen Hang: dort gilt die Karte nicht */auf:T=>an&&T==T_,get wind(){return wind},/* aendert sich, sobald anderswo freigeblasen ist */get stand(){return an?EISU.value.y:9},set wind(w){wind=cl(Math.round(w),0,100);this.stell()},
  /* der geladene Berg kommt ins Spiel */nimm(T){T_=T;M=T.eisK||null;if(M)WIK.value=M.t;cm_=-1;this.stell()},
  /* Aufgaben fahren auf dem gewohnten Schnee */frei:()=>!!M&&!SP.T?.rennen&&!window.SCHULE?.an&&window.GESCHICHTE?.lauft?.()==null&&!window.GEM?.R,
  takt(){const g=this.frei();if(g!=gilt||NEUS.cm!=cm_||wind!=w_)this.stell()},
  stell(){gilt=this.frei();cm_=NEUS.cm;w_=wind;const[e,r]=anteile(cm_,wind),p=cm_<80?Math.cos((24+cm_/6)*RAD):-9;an=gilt&&(r>.001||p>0);EISU.value.set(e>.0005?wert(e):9,r>.0005?wert(r):9,p,an?1:0)},
  /* an der Stelle x, y: e Eis, r Rippel (beides 0 bis 1), ab: so viel vom lockeren Schnee ist weg. nz: Neigung. Dieselbe Rechnung steht in EIS_GL */
  bei(x,y,nz){aus.e=aus.r=aus.ab=0;if(!an||!M)return aus;const u=(x-M.X)/M.B,v=(y-M.Y)/M.H;if(u<0||v<0||u>1||v>1)return aus;const T=T_,pi=T.pist?T.pist(x,y):0,pk=pi>.5?1:0;if(!pk&&!(T.schnee(x,y)>0))return aus;
   const g=ra(x/46,y/46),q=EISU.value,w=lies_(u,v)+(g-.5)*.20,pn=g*.5+ra((x*.94-y*.34)/7.5,(x*.34+y*.94)*.36/7.5)*.5;let z;if(pk)z=q.z>0?1-sm(q.z-.02,q.z+.012,nz):0;else{z=sm(q.x-.03,q.x+.05,w);aus.r=sm(q.y-.04,q.y+.06,w);aus.ab=sm(q.y-.10,q.y+.02,w)}
   if(z>0)aus.e=sm(.50,.55,pn+(z-1)*.35+.03);return aus},
  /* Anteil des lockeren Schnees, der weg ist, ohne Platten und Neigung: fuer pulver() */ab(x,y){if(!an||!M||EISU.value.y>2)return 0;const u=(x-M.X)/M.B,v=(y-M.Y)/M.H;if(u<0||v<0||u>1||v>1)return 0;const w=lies_(u,v);if(w<EISU.value.y-.22)return 0;return .94*sm(EISU.value.y-.10,EISU.value.y+.02,w+(ra(x/46,y/46)-.5)*.20)}};
 return A})();
/* dieselbe Rechnung fuer jeden Bildpunkt. gr_ und mi_ sind dort schon gelesen */
const EIS_GL=`float ei_=0.,eir_=0.,rip_=0.;if(eiu.w>.5){float w0_=texture2D(wik,(vP_.xy-shb.xy)/shb.zw).r+(gr_.r-.5)*.20,z_=mix(smoothstep(eiu.x-.03,eiu.x+.05,w0_),eiu.z>0.?1.-smoothstep(eiu.z-.02,eiu.z+.012,N0.z):0.,pk_);rip_=smoothstep(eiu.y-.04,eiu.y+.06,w0_)*(1.-pk_);if(z_>0.){float n_=(gr_.r+mi_.r)*.5+(z_-1.)*.35+.03;ei_=smoothstep(.50,.55,n_);/* samt Saum */eir_=smoothstep(.475,.495,n_);}}
`;
