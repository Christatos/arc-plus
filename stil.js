/* ---------- Fahrstil: der Freerider laesst sich an die eigene Vorstellung anpassen ----------
   Alle Werte 0 bis 100, 50 ist die normale Haltung. Gespeichert wird nur, was davon abweicht (RENN.w.st), so bleibt ein altes Profil gleich.
   STIL.haltung aendert die fertige Haltung der Fahrt, die Vorschau laesst den Fahrer im Menue am Platz fahren */
const STIL=(()=>{
const REGLER=[['Arme',[['ah','Handhöhe','tief','hoch'],['aw','Handabstand','eng','weit'],['av','Hände nach vorne','nah','weit vorne'],['ae','Ellbogen','angelegt','ausgestellt'],['po','Stöcke','flach','steil'],['lo','Armbewegung','ruhig','locker']]],
 ['Körper',[['kn','Knie','aufrecht','tief'],['ob','Oberkörper','aufrecht','vorgebeugt'],['hu','Hüftknick','wenig','stark']]],
 ['Carven auf der Piste',[['ca','Schräglage','gemäßigt','extrem'],['ch','Innere Hand','am Körper','am Schnee']]],
 ['Schulterachse und Hüftachse',[['sk','Schulter neigen','in den Schwung','parallel zum Hang'],['ta','Schulter drehen','mit den Ski','talwärts'],['hk','Hüfte neigen','in den Schwung','parallel zum Hang'],['hd','Hüfte drehen','mit den Ski','talwärts']]]];
const K=REGLER.flatMap(g=>g[1].map(r=>r[0]));
const VORLAGEN=[['Ausgewogen',{},50],['Locker',{ah:28,aw:62,av:42,ae:46,po:40,lo:92,kn:40,ob:36,hu:42,ca:36,ch:40,sk:42,ta:45},54],['Sportlich',{ah:62,aw:54,av:72,ae:58,po:48,lo:22,kn:70,ob:68,hu:78,ca:82,ch:70,sk:66,ta:74,hk:56,hd:62},60],['Freestyle',{ah:46,aw:86,av:44,ae:74,po:62,lo:78,kn:64,ob:26,hu:38,sk:36,ta:34},84],['Alte Schule',{ah:70,aw:30,av:60,ae:30,po:72,lo:16,kn:30,ob:32,hu:64,ca:0,ch:0,sk:70,ta:84,hd:30},8]];
const sauber=s=>{const o={};if(s&&typeof s=='object')for(const k of K){const x=s[k];if(Number.isFinite(x)&&Math.round(x)!=50)o[k]=Math.round(cl(x,0,100))}return Object.keys(o).length?o:null};
const w=k=>((RENN.w?.st?.[k]??50)-50)/50;
/* g: wie stark, je nachdem was er gerade tut. phi Neigung im Schwung */
function haltung(h,g,phi,arme){if(g<.01&&arme<.01||!RENN.w?.st)return h;h=h.slice();const dr=(i,ax,a)=>{if(Math.abs(a)<.0005)return;const q=qm(qa(ax,a),[h[i],h[i+1],h[i+2],h[i+3]]);for(let j=0;j<4;j++)h[i+j]=q[j]};
 const kn=w('kn'),ob=w('ob'),hu=w('hu'),ta=w('ta'),sk=w('sk'),hk=w('hk'),hd=w('hd'),t=Math.tanh(phi*2.2);
 h[2]-=(kn>0?.105:.055)*kn*g;h[1]-=(.045*Math.max(0,kn)+.035*ob)*g;dr(3,[1,0,0],-.10*ob*g);dr(7,[1,0,0],-(.27*ob+.07*Math.max(0,kn))*g);dr(11,[1,0,0],-.05*ob*g);
 /* Hueftknick: das Becken geht weiter hinein, der Oberkoerper bleibt aufrechter */h[0]+=.045*hu*t*g;dr(3,[0,1,0],(.08*hu-.55*hk)*phi*g);dr(7,[0,1,0],(-.26*hu-.55*sk)*phi*g);dr(11,[0,1,0],-.12*(hu+sk)*phi*g);
 /* Drehung der beiden Achsen gegenueber den Ski */dr(3,[0,0,1],.34*hd*t*g);dr(7,[0,0,1],.42*ta*t*g);dr(11,[0,0,1],-.10*ta*t*g);
 const A=arme,ah=w('ah'),aw=w('aw'),av=w('av'),ae=w('ae'),po=w('po');if(A>.01)for(const s of[-1,1]){const j=s<0?0:3;let x=h[29+j]*s+.115*aw*A,y=h[30+j]+(av>0?.10:.13)*av*A-.03*Math.max(0,aw)*A,z=h[31+j]+(ah>0?.13:.15)*ah*A;x=Math.max(x,.07);h[29+j]=s*x;h[30+j]=y;h[31+j]=z;
  h[35+j]+=s*(ae>0?.75:.38)*ae*A;h[36+j]+=.12*ae*A;h[37+j]+=(ae>0?.42:.1)*ae*A;h[42+j]+=(po>0?.42:.16)*po*A;h[43+j]-=(po>0?.30:.34)*po*A;h[41+j]+=s*.08*Math.max(0,aw)*A;
  /* nie ganz gestreckt */const l=Math.hypot(h[29+j],h[30+j],h[31+j]),m=(KP.LUA+KP.LFA)*.93;if(l>m)for(let n=0;n<3;n++)h[29+j+n]*=m/l}
 return h}
/* ---- Vorschau: eine eigene Fahrt auf einem gedachten, glatten Hang. Gezeichnet wird sie dort, wo der Fahrer im Menue steht ---- */
const V={art:'lang',lang:false,F:null,t:0,q:0};
const BEWEG=[['gerade','Gerade'],['lang','Lang'],['kurz','Kurz'],['carv','Carven'],['sprung','Sprung'],['steh','Stehen']];
function start(){const m=.34,T=Object.create(SP.T),n=nrm([0,m,1]),D={start:{p:[0,0,0],psi:0},hoehe:(x,y)=>-m*y,normal:()=>n,hindernis:()=>null,wand:()=>null,schnee:()=>0,tief:1,rennen:false,spass:null,antauchen:false,fels:null,belag:()=>[0,0],weiter:null,netz:null};for(const k in D)Object.defineProperty(T,k,{value:D[k],writable:true,configurable:true});
 const F=V.F=new Fahrt(T,'fr');F.S=fahrwerte('fr');F.wartet=false;F.v=[0,11,-m*11];F.n=F.nB=n;V.m=m;V.n=n;V.rest=V.t=0;V.bg=0}
/* Platz: ein paar Meter vor dem Start, damit kein Starttor im Bild steht */
function ort(){const F=SP.F,T=SP.T,k=F.p.join();if(V.ok===k)return V.o;let d=0;const s=Math.sin(F.psi),c=Math.cos(F.psi),frei=(x,y)=>!T.hindernis?.(x,y)&&!T.wand?.([x,y,T.hoehe(x,y)]);for(const a of[9,7,5]){let g=true;for(const q of[-2,0,2])for(const w_ of[-2,0,2])if(!frei(F.p[0]+s*(a+q)+c*w_,F.p[1]+c*(a+q)-s*w_))g=false;if(g){d=a;break}}
 const x=F.p[0]+s*d,y=F.p[1]+c*d;V.ok=k;return V.o=d?{p:[x,y,T.hoehe(x,y)],n:F.normal(x,y,1.2),psi:F.psi}:{p:F.p.slice(),n:F.n,psi:F.psi}}
/* Gelenke und Achsen, durch die Kleidung hindurch zu sehen: Knochen hell, Schulterachse orange, Hueftachse blau */
let G=null;function skelett(o,W){if(!G){G={g:new THREE.Group(),n:[]};const st=new THREE.CylinderGeometry(1,1,1,10);st.rotateX(Math.PI/2);const ku=new THREE.SphereGeometry(1,14,10),M=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthTest:false,depthWrite:false,fog:false,toneMapped:false}),m={k:M('#ffffff',.5),j:M('#10233c',.62),s:M('#ff6a00',.72),h:M('#1f6fff',.72)};G.neu=(a,c)=>{const x=new THREE.Mesh(a?ku:st,m[c]);x.matrixAutoUpdate=false;x.frustumCulled=false;x.renderOrder=c=='k'?900:c=='j'?901:902;G.g.add(x);G.n.push(x);return x};G.g.matrixAutoUpdate=false;SZ.add(G.g)}
 G.g.visible=true;let i=0;const teil=(a,c)=>{let x=G.n[i];if(!x)x=G.neu(a,c);i++;return x},stab=(p,q,c,r)=>{const x=teil(0,c),a=W(p),b=W(q),d=sub(b,a),n=nrm(d),u=nrm(crs(n,Math.abs(n[2])<.9?[0,0,1]:[1,0,0])),v=crs(n,u),m=mul(add(a,b),.5);x.matrix.set(u[0]*r,v[0]*r,d[0],m[0],u[1]*r,v[1]*r,d[1],m[1],u[2]*r,v[2]*r,d[2],m[2],0,0,0,1);x.matrixWorldNeedsUpdate=true},kugel=(p,c,r)=>{const x=teil(1,c),a=W(p);x.matrix.set(r,0,0,a[0],0,r,0,a[1],0,0,r,a[2],0,0,0,1);x.matrixWorldNeedsUpdate=true},achse=(l,r,c)=>{const n=nrm(sub(r,l));stab(sub(l,mul(n,.16)),add(r,mul(n,.16)),c,.009);kugel(l,c,.024);kugel(r,c,.024)};
 const sp=[...o.sp,o.neck,o.head];for(let k=1;k<sp.length;k++)stab(sp[k-1],sp[k],'k',.010);for(const p of sp.slice(1))kugel(p,'j',.015);
 for(const k of'LR'){const a=o.arm[k],l=o.leg[k];stab(o.neck,a.sh,'k',.008);stab(a.sh,a.el,'k',.012);stab(a.el,a.wr,'k',.010);stab(o.hip[k],l.kn,'k',.014);stab(l.kn,l.ank,'k',.012);for(const p of[a.el,a.wr,l.kn,l.ank])kugel(p,'j',.020)}
 achse(o.arm.L.sh,o.arm.R.sh,'s');achse(o.hip.L,o.hip.R,'h');
 const w=(a,b)=>{const d=sub(b,a);return[Math.atan2(d[2],Math.hypot(d[0],d[1]))*57.3,Math.atan2(d[1],d[0])*57.3].map(x=>Math.round(Math.abs(x)))};V.w=[w(o.arm.L.sh,o.arm.R.sh),w(o.hip.L,o.hip.R)]}
const aus=()=>{V.F=null;if(G)G.g.visible=false};
function vorschau(dt){const fig=SP.fig;if(!SP.F||!fig)return;const S=ort();if(!V.F||V.F.S0!==KLEID&&V.F.S0)start();V.F.S0=KLEID;const F=V.F,d=dt*(V.lang?.3:1);V.rest=Math.min(.1,V.rest+d);
 while(V.rest>=1/120){V.rest-=1/120;V.t+=1/120;const t=V.t,A=V.art,z=t%3.4,E={x:0,y:0,kante:0,sprung:false};
  if(A=='lang')E.x=.78*Math.sin(t*1.75);else if(A=='kurz')E.x=.82*Math.sin(t*3.3);else if(A=='carv'){E.x=cl(1.9*Math.sin(t*1.9),-1,1);E.kante=.35}else if(A=='sprung')E.sprung=z>.7&&z<1.35;else if(A=='steh'){E.y=-1}
  if(A!='steh'){E.x=cl(E.x-F.psi*.35,-1,1);const v=F.tempo(),f=1+cl(((A=='carv'?17.5:11)/Math.max(v,.5)-1),-.5,2)*.02;F.v=mul(F.v,f);if(v<1.5&&!F.air)F.v=mul(nrm([Math.sin(F.psi),Math.cos(F.psi),-V.m*Math.cos(F.psi)]),3)}
  F.schritt(1/120,E);if(F.sturz||!F.p.every(isFinite)){const a=V.art;start();V.art=a;return}F.ereignis=null;F.stiche.length=0;if(F.p[1]>4e3)F.p=[0,0,F.p[2]+V.m*F.p[1]]}
 const b=F.bild(d);F.stiche.length=0;/* vom gedachten Hang auf den Schnee unter dem Fahrer */
 const n=V.n,ey=nrm([0,1,-V.m]),N=S.n||[0,0,1],s=Math.sin(S.psi),c=Math.cos(S.psi),f=nrm(sub([s,c,0],mul(N,s*N[0]+c*N[1]))),r=crs(f,N),M=a=>add(add(mul(r,a[0]),mul(f,dot(a,ey))),mul(N,dot(a,n)));
 const h=(F.p[2]-F.T.hoehe(F.p[0],F.p[1]))*n[2],o=sub(b.basis[3],F.p),B=[M(b.basis[0]),M(b.basis[1]),M(b.basis[2]),add(add(S.p,M(o)),mul(N,h))];
 const kt=F.air?0:Math.abs(F.om||0)/Math.max(F.tempo(),4);for(const k of'LR'){const l=b.o.leg[k],B_=V.bk||(V.bk={L:0,R:0});B_[k]+=(Math.max(cl(kt/Math.max(.4,Math.abs(Math.sin(l.e||0))),0,.13),F.biegung(k,l.e))-B_[k])*Math.min(1,d*12);l.bg=B_[k]}
 const W=q=>add(add(B[3],mul(B[0],q[0])),add(mul(B[1],q[1]),mul(B[2],q[2])));fig.lebt(d);fig.zeige(b.o,B);stockSchatten(b.o,W);if(V.gel){skelett(b.o,W);V.wt=(V.wt||0)+dt;const e=document.getElementById('pAchs');if(e&&V.wt>.12){V.wt=0;e.children[0].lastChild.textContent=` ${V.w[0][0]}° geneigt, ${V.w[0][1]}° gedreht`;e.children[1].lastChild.textContent=` ${V.w[1][0]}° geneigt, ${V.w[1][1]}° gedreht`}}else if(G)G.g.visible=false}
/* Carven: Schraeglage -1 gemaessigt, 0 normal, 1 liegt er ganz drin. Hand 0 am Koerper bis 1 am Schnee. Mit Rennski zaehlt die normale Haltung */
const carv=k=>{if(k!='fr')return[0,.3];const h=(RENN.w?.st?.ch??50)/100;return[w('ca'),h<.5?h*.6:.3+(h-.5)*1.4]};
return{V,BEWEG,carv,start,ort,aus,vorschau,REGLER,K,VORLAGEN,sauber,w,haltung,/* Armbewegung: 1 normal */locker:()=>{const x=w('lo');return x>0?1+.9*x:1+.8*x},
 passt:([,v,b])=>RENN.w.br==b&&JSON.stringify(sauber(v))==JSON.stringify(sauber(RENN.w.st))}})();
