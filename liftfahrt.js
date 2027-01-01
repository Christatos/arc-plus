
/* ---------- Kamerawerte am Lift: dieselbe Tafel wie bei der Abfahrt, aber eigene Werte ----------
   Hinten nah und Hinten fern merken sich auch, was man mit Finger, Maus oder Stick dreht und zoomt */
LIFT.sicht=(()=>{const R=(k,n,a,b,s,t)=>({k,n,a,b,s,t}),pz=x=>Math.round(x)+' %',gr=x=>(x>0?'+':'')+Math.round(x)+'°',HI=[R('dreh','Drehen',-180,180,5,x=>{x=Math.round(x);return Math.abs(x)<3?'von hinten':Math.abs(x)>177?'von vorne':Math.abs(x)+'° '+(x<0?'nach rechts':'nach links')}),R('hoch','Höhe',-35,65,1,gr),R('abst','Abstand',40,500,5,pz),R('fov','Sichtfeld',-25,25,1,gr)];
/* Reihenfolge wie bei der Abfahrt */const ARTEN={nah:{n:'Hinten nah',t:'nah dran, rundherum drehbar',w:{dreh:0,hoch:0,abst:100,fov:0},r:HI},weit:{n:'Hinten fern',t:'weiter weg, rundherum drehbar',w:{dreh:0,hoch:0,abst:100,fov:0},r:HI},
 ego:{n:'Ego',t:'aus den eigenen Augen',w:{fov:0,blick:0},r:[R('fov','Sichtfeld',-25,25,1,gr),R('blick','Blick hinauf, hinunter',-30,30,1,gr)]},
 regie:{n:'Regie',t:'wechselt von selbst, ziehen übernimmt die Kamera',w:{takt:11,nahe:100,wackel:30,pano:true,rand:true,drohne:true,neben:true,vorne:true},r:[R('takt','Schnitt alle',5,40,1,x=>x+' s'),R('nahe','Bildausschnitt',50,200,5,x=>x<80?'weit':x<130?'normal':x<165?'nah':'sehr nah'),R('wackel','Handkamera',0,100,5,x=>x?pz(x):'ruhig')],s:{n:'Kameras',l:[['pano','Panorama'],['rand','Vom Hang'],['drohne','Drohne'],['neben','Daneben'],['vorne','Von vorne']]}}};
const K=Object.keys(ARTEN),a=speich.lies('liftkamera',null)||{},W={};for(const k of K){W[k]={...ARTEN[k].w};for(const r of ARTEN[k].r){const x=a[k]?.[r.k];if(Number.isFinite(x))W[k][r.k]=cl(x,r.a,r.b)}for(const[s]of ARTEN[k].s?.l||[])if(typeof a[k]?.[s]=='boolean')W[k][s]=a[k][s]}
let t=0;return{ARTEN,K,W,get v(){return LIFT.v},merk(){clearTimeout(t);t=setTimeout(()=>speich.setz('liftkamera',W),300)},nimm(v,s){LIFT.nimm(v,s)}}})();

/* ---------- Liftfahrt: der Fahrer sitzt sichtbar im Sessel, die Kamera hat eigene Perspektiven ----------
   Beim Einsteigen steht immer Regie, danach gilt wieder die Perspektive der Abfahrt. Am Lift umschalten aendert die Abfahrt nicht.
   Alle Sessel laufen mit dem eigenen mit (LIFT.lage), Wagen 0 ist der eigene. In geschlossenen Kabinen sieht man den Fahrer nicht */
Object.assign(LIFT,{v:'regie',s:null,r:null,z:null,
 NAMEN:{ego:['Ego','aus den eigenen Augen'],nah:['Hinten nah','ziehen dreht'],weit:['Hinten fern','weiter weg, ziehen dreht'],regie:['Regie','wechselt von selbst wie im Fernsehen']},
 offen(){const a=this.l?.art;return a=='sessel'||a=='schlepp'},
 nimm(v,sag){if(!LIFT.sicht.K.includes(v))return;this.v=v;this.s=null;this.r=null;this.blick=this.hoch=0;this.fk=null;$('lReg').hidden=true;if(sag){const n=this.NAMEN[v];ruf(n[0],v=='ego'&&!this.offen()?'aus der Kabine':n[1])}},
 /* ziehen in der Regie uebernimmt die Kamera genau dort, wo das Bild gerade ist */
 los(){if(this.fk)return;const m=this.mitte(),g=this.gross();if(!this.s||this.s.a=='ego')this.fk={w:this.l.psi,e:.2,a:8*g,az:8*g};else{const p=KA.position,d=sub([p.x,p.y,p.z],m),a=len(d)||1;this.fk={w:Math.atan2(-d[0],-d[1]),e:Math.asin(cl(d[2]/a,-1,1)),a:Math.min(a,220),az:cl(a,4*g,60)}}$('lReg').hidden=false},
 auto(){this.fk=null;this.nimm('regie')},
 dreht(x,y){MAUS.x+=x;MAUS.y+=y},
 zoom(f){const w=this.sicht.W[this.v];if(this.v=='regie'){this.los();this.fk.az=cl(this.fk.az*f,3.2*this.gross(),160)}else{if(this.v=='ego')w.fov=cl(w.fov+(f-1)*45,-25,25);else w.abst=cl(w.abst*f,40,500);this.sicht.merk()}},
 /* Achsen: rechts, in Fahrtrichtung, hinauf */
 achsen(){const l=this.l,c=Math.cos(l.psi),s=Math.sin(l.psi);return[[c,-s,0],[s,c,0],[0,0,1]]},
 /* Mitte des Bildes: Oberkoerper oder Kabine */
 mitte(){const q=this.seil;if(this.l.art=='schlepp'){const p=SP.F.p;return[p[0],p[1],p[2]+1]}const[r]=this.achsen();return this.l.art=='sessel'?add(q,add(mul(r,-.24),[0,0,-2.3])):[q[0],q[1],q[2]-({pendel:4.4}[this.l.art]||2.7)]},
 gross(){return{sessel:1,schlepp:1,pendel:2.5}[this.l.art]||1.7},
 /* Koerper im Sessel oder am Buegel, im selben Rahmen wie F.bild */
 bild(dt){const l=this.l,t=SP.tz,[r,f,u]=this.achsen(),W=Math.sin;let h,B;
  if(l.art=='schlepp'){const p=SP.F.p,T=SP.T,e=.8,d=(T.hoehe(p[0]+f[0]*e,p[1]+f[1]*e)-T.hoehe(p[0]-f[0]*e,p[1]-f[1]*e))/(2*e),F=nrm([f[0],f[1],d]);this.st=(this.st||F).map((x,i)=>x+(F[i]-x)*Math.min(1,dt*6));const Y=nrm(this.st),X=nrm(crs(Y,u));B=[X,Y,crs(X,Y),p];h=GAST.steh({neig:-.02+.02*W(t*1.3),gier:.35*W(t*.45),seit:.015*W(t*1.7)});for(const k of'LR')GAST.arm(h,k,[SG[k]*.03,.27,-.3],[SG[k]*.7,-.5,-.5],[SG[k]*.15,-.75,-.65])}
  else{/* Sitzflaeche 2,74 m unter dem Seil, Knie an der Kante, die Beine haengen mit den Ski */B=[r,f,u,add(add(this.seil,mul(r,-.24)),add(mul(f,.12),[0,0,-3.2]))];h=GAST.sitz({neig:.02+.015*W(t*.8),seit:.02*W(t*.6),gier:.45*W(t*.37)+.15*W(t*.9),kn:.05*W(t*.5)});for(const k of'LR')GAST.arm(h,k,[-SG[k]*.03,.35,-.27],[SG[k]*.75,-.3,-.6],[SG[k]*.06,.16,-1])}
  /* Ski parallel */h[17]=h[20]=0;h[15]=-.15;h[18]=.15;const o=gelenke(h,l.art=='schlepp'?{feder:0,fuss:{L:0,R:0}}:{feder:0,fuss:{L:-.03+.02*W(t*1.1),R:-.03+.02*W(t*1.3+1)},kipp:.1+.03*W(t*.9)});this.o={o,B};SP.fig.g.visible=this.offen();
  this.sitz_();this.buegel();return{o,basis:B,fahrt:B,cg:1}},
 /* der eigene Sessel hat die Haube offen, sonst waere der Kopf verdeckt */
 sitz_(){const l=this.l;if(this.se)for(const k in this.se)this.se[k].visible=false;if(l?.art!='sessel')return;const k=STATION.kabine(l),S=this.se||(this.se={});let m=S[k];if(!m){m=S[k]=new THREE.Mesh(SEILB.kabine(k,true,true),SEILB.stoff());m.castShadow=true;m.frustumCulled=false;const h=new THREE.Mesh(SEILB.haube(k),SEILB.glas());h.frustumCulled=false;m.add(h);SZ.add(m)}m.visible=true;m.position.set(...this.seil);m.rotation.set(0,0,-l.psi)},
 /* Schlepplift: Seil und Buegel bis zum Fahrer hinunter */
 buegel(){const an=this.l?.art=='schlepp';if(!this.bu){if(!an)return;const g=new THREE.Group(),m=new THREE.MeshLambertMaterial({color:'#59636c'}),z=new THREE.CylinderGeometry(.012,.012,1,6),q=new THREE.CylinderGeometry(.03,.03,1.1,8);q.rotateZ(Math.PI/2);z.translate(0,.5,0);g.add(new THREE.Mesh(z,m),new THREE.Mesh(q,new THREE.MeshLambertMaterial({color:'#7a5533'})));g.traverse(o=>o.frustumCulled=false);SZ.add(g);this.bu=g}
  this.bu.visible=an;if(!an)return;const{o,B}=this.o,p=add(B[3],add(mul(B[1],o.P[1]-.2),mul(B[2],o.P[2]-.12))),d=sub(this.seil,p),[a,b]=this.bu.children;a.position.set(...p);a.scale.set(1,len(d),1);a.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(...nrm(d)));b.position.set(...p);b.rotation.set(0,0,-this.l.psi)},
 /* freie Sicht und nicht im Hang */
 frei(q){const m=this.mitte();return q[2]>SP.T.hoehe(q[0],q[1])+.6&&!SP.T.hindernis(q[0],q[1],.5)&&REGIE.frei(q,[m[0],m[1],m[2]-1.1])},
 /* Einstellung der Regie: ruhige, weite Bilder mit viel Berg rundherum. c ist die Seite, u wandert langsam ueber die ganze Einstellung */
 platz(s){if(s.a=='rand')return s.q;const m=this.mitte(),[,f]=this.achsen(),q=[...this.l.q,0],g=Math.sqrt(this.gross()),u=Math.min(1.4,s.t/this.takt()),[v,h,z]=s.a=='neben'?[7-9*u,15+3*u,2.5+1.5*u]:s.a=='vorne'?[19-3*u,8-3*u,3+1.5*u]:s.a=='drohne'?/* weit vorne oben, Blick zurueck uebers Tal */[27-7*u,19-6*u,5+3*u]:[-14+30*u,42-3*u,9+7*u],p=add(m,add(mul(f,v*g),mul(q,h*g*s.c)));p[2]+=z*g;/* ueber dem Hang bleiben */p[2]=Math.max(p[2],SP.T.hoehe(p[0],p[1])+3);return p},
 takt(){return this.sicht.W.regie.takt},
 schnitt(){const w=this.sicht.W.regie,l=this.l,g=Math.sqrt(this.gross());const L=['pano','rand','drohne','neben','vorne'].filter(k=>w[k]);if(!L.length)L.push('pano');const M=L.filter(k=>k!=this.alt_).sort(()=>Math.random()-.5);if(L.includes(this.alt_))M.push(this.alt_);
  for(const a of M)for(let i=0;i<(a=='rand'?6:2);i++){const s={a,c:i%2?-1:1,t:0,z:Math.random()*99};
   if(a=='rand'){/* steht fest am Hang, der Sessel kommt von weitem und faehrt vorbei */const d=cl(this.tempo*Math.min(this.takt(),this.dauer-this.t)*.55,40,210)*(1-.12*i),x_=Math.min(this.u+d,l.len-30);if(x_<this.u+35)break;const p=l.pos(x_,1),h=(26+16*Math.random()+d*.08)*g*s.c,x=p[0]+l.q[0]*h,y=p[1]+l.q[1]*h,b=SP.T.hoehe(x,y);if(SP.T.hindernis(x,y,2))continue;s.q=[x,y,Math.max(b+2.5,Math.min(b+16,p[2]+2+5*Math.random()))]}
   if(this.frei(this.platz(s))){this.alt_=a;return this.s=s}}
  /* in der Station ist nirgends Platz: aus den eigenen Augen hinaus */return this.s={a:'ego',t:0,z:0}},
 stell(q,z,fo,hart,dt,we=6){/* geglaettet wird nur die Lage zum Sessel, sonst haengt die Kamera bei Tempo nach */const m=this.mitte(),a=sub(q,m),b=sub(z,m);if(hart||!this.r){this.r=a;this.z=b;KA.fov=fo}else{const k=1-Math.exp(-dt*we);this.r=mix3(this.r,a,k);this.z=mix3(this.z,b,k);KA.fov+=(fo-KA.fov)*Math.min(1,dt*5)}
  const p=add(m,this.r),g=SP.T.hoehe(p[0],p[1])+.5;if(p[2]<g)p[2]=g;KA.position.set(...p);KA.lookAt(...add(m,this.z))},
 auge_(dt){/* Kopf hinaus drehen wie bisher */const w=this.l.psi+this.blick,h=this.hoch+this.sicht.W.ego.blick*RAD-.02-({sessel:.42,schlepp:.16}[this.l.art]||0);let a=this.auge;if(this.offen()&&this.o){const{o,B}=this.o,k=this.lk=mix3(this.lk||o.head,o.head,Math.min(1,dt*5)),B3=this.l.art=='schlepp'?SP.F.p:add(add(this.seil,mul(B[0],-.24)),add(mul(B[1],.12),[0,0,-3.2]));a=add(add(add(B3,mul(B[0],k[0])),mul(B[1],k[1]+.13)),mul(B[2],k[2]+.06));KAM.ego=true}
  KA.position.set(...a);KA.lookAt(a[0]+Math.sin(w)*Math.cos(h),a[1]+Math.cos(w)*Math.cos(h),a[2]+Math.sin(h));KA.fov=(innerWidth<innerHeight?78:66)+this.sicht.W.ego.fov;this.r=null},
 kamera(dt){const hoch=innerWidth<innerHeight;KAM.kopfWeg();KAM.ego=false;const tour=this.l.tour,pk=!tour&&PJ||null,zi=MAUS.x||MAUS.y||pk&&(pk.kx||pk.ky),D=MAUS.x*.006+(pk?pk.kx*2*dt:0)+(this.v=='regie'?0:EIN.x*1.4*dt),H=-MAUS.y*.004-(pk?pk.ky*1.2*dt:0);MAUS.x=MAUS.y=0;let v=this.v;const g=this.gross(),m=this.mitte();
  if(v=='nah'||v=='weit'){/* gedreht bleibt gedreht, auch bei der naechsten Fahrt */if(D||H){const w=this.sicht.W[v];w.dreh=((w.dreh+D/RAD+180)%360+360)%360-180;w.hoch=cl(w.hoch-H/RAD,-35,65);this.sicht.merk()}}else if(v=='ego'){this.blick+=D;this.hoch=cl(this.hoch+H,-1.1,.9)}
  if(v=='regie'&&!tour&&(zi||this.fk)){this.los();const f=this.fk;f.w+=D;f.e=cl(f.e-H,-.35,1.45);f.a+=(f.az-f.a)*(1-Math.exp(-dt*3));let e=f.e,q;for(let i=0;i<30;i++){q=add(m,mul([-Math.sin(f.w)*Math.cos(e),-Math.cos(f.w)*Math.cos(e),Math.sin(e)],f.a));if(q[2]>SP.T.hoehe(q[0],q[1])+.6)break;e+=.05}/* ueber eine Kuppe sanft, nicht ruckartig */f.z=(f.z||0)+(e-f.e-(f.z||0))*(1-Math.exp(-dt*(e-f.e>(f.z||0)?14:2)));e=Math.max(e,f.e+f.z);q=add(m,mul([-Math.sin(f.w)*Math.cos(e),-Math.cos(f.w)*Math.cos(e),Math.sin(e)],f.a));KA.position.set(...q);KA.lookAt(...m);KA.fov+=((hoch?64:52)-KA.fov)*(1-Math.exp(-dt*4));KA.near=.15;KA.updateProjectionMatrix();return}
  if(v=='regie'){const w=this.sicht.W.regie,s0=this.s,rest=this.dauer-this.t;let s=s0,neu=false;
   if(!s||(s.t>(s.a=='ego'?.5:this.takt())&&(rest>5||s.a=='ego'))||/* kurz verdeckt ist kein Grund zu schneiden */this.zu>1.3){this.zu=0;s=this.schnitt();neu=!s0||s!=s0&&(s.a!='ego'||s0.a!='ego')}s.t+=dt;
   if(s.a=='ego')v='ego';else{const q=this.platz(s);if((this.pr=(this.pr||0)-dt)<0){this.pr=.1;this.zu=this.frei(q)?0:(this.zu||0)+.1;if(s.a=='rand'){const d=Math.hypot(q[0]-m[0],q[1]-m[1]);if(s.d&&d>s.d&&d>190)this.zu=1;s.d=d}}
    const d=len(sub(q,m)),b={rand:17,drohne:25,neben:14,vorne:16,pano:36}[s.a]*Math.sqrt(g)*100/w.nahe*(hoch?1.25:1),fo=cl(2*Math.atan(b/2/d)/RAD,s.a=='rand'?13:34,hoch?74:62);
    if(s.a=='rand'){this.r=null;KA.position.set(...q);KA.lookAt(...m);KA.fov=neu?fo:KA.fov+(fo-KA.fov)*Math.min(1,dt*6)}else this.stell(q,/* der Lift im unteren Drittel, darueber Berge und Himmel */add(m,[0,0,d*.09]),fo,neu,dt,2.2);
    const k=w.wackel/100*.006,t=SP.tz;if(k){const n=(a,b)=>2*feld(t*a,s.z+b)-1;KA.rotateY(k*1.5*n(1.1,0));KA.rotateX(k*1.3*n(.9,30));KA.rotateZ(k*.7*n(.6,60))}}}
  if(v=='ego')this.auge_(dt);
  else if(v!='regie'){const w=this.sicht.W[v],bl=w.dreh*RAD,a=(v=='weit'?19:6.6)*g*w.abst/100,W=this.l.psi+bl,e=cl((v=='weit'?.3:.16)+w.hoch*RAD,-.5,1.45),q0=mul([...this.l.q,0],(v=='weit'?3.2:1.4)*g*Math.cos(bl)),q=add(m,add(q0,[-Math.sin(W)*Math.cos(e)*a,-Math.cos(W)*Math.cos(e)*a,Math.sin(e)*a]));/* leicht ueber ihn hinaus schauen, dann sieht man, wohin es geht */const vo=2.2*g*Math.cos(bl);this.stell(q,add(m,[Math.sin(this.l.psi)*vo,Math.cos(this.l.psi)*vo,.3]),(hoch?68:56)+w.fov,!this.r,dt)}
  KA.near=KAM.ego?.07:.15;KA.updateProjectionMatrix()}});
{const w=SICHT.weiter,ein=LIFT.ein,aus=LIFT.aus,oben=LIFT.oben,weg=()=>{if(LIFT.bu)LIFT.bu.visible=false;for(const k in LIFT.se)LIFT.se[k].visible=false;LIFT.o=LIFT.lk=LIFT.st=null;KAM.ego=false;KA.near=.15;LIFT.fk=null;$('lReg').hidden=true;document.body.classList.remove('lift')};
SICHT.weiter=function(d=1,alle){if(!LIFT.l)return w.call(this,d,alle);{const K=LIFT.sicht.K;LIFT.nimm(K[(K.indexOf(LIFT.v)+d+K.length)%K.length],true)}};
LIFT.ein=function(l){this.hin=0;this.o=this.lk=this.st=null;this.zu=0;this.nimm('regie');MAUS.x=MAUS.y=0;ein.call(this,l);document.body.classList.toggle('lift',!!this.l)};
LIFT.aus=function(){const l=this.l;if(l)this.halt(l);aus.call(this);weg()};
LIFT.oben=function(){this.halt(this.l);oben.call(this);weg()};
/* die Bahn faehrt von dort weiter, wo der eigene Sessel ausgestiegen ist */
LIFT.halt=l=>{const V={sessel:5,gondel:6,funitel:7,pendel:9,schlepp:3}[l.art];l.vs=(l.art=='pendel'?l.len:LIFT.u||0)-SP.tz*V}}
/* Bedienung wie auf der Skitour: ziehen dreht, zwei Finger oder Mausrad naeher und weiter */
document.body.insertAdjacentHTML('beforeend',`<style>#liftZ{display:none;position:fixed;inset:0;touch-action:none;cursor:grab}body.lift #liftZ{display:block}body.lift :is(#stick,#tK,#tW,#tempo){display:none!important}
#lReg{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;bottom:calc(30px + var(--u));min-height:46px;padding:0 18px;border-radius:23px;background:rgba(16,35,60,.72);color:#fff;font-weight:600;pointer-events:auto;text-shadow:none}#lReg[hidden]{display:none}@media (max-width:699px){#lReg{left:calc(18px + var(--l));transform:none;bottom:calc(48px + var(--u))}}</style>`);
$('hud').insertAdjacentHTML('beforebegin','<div id="liftZ"></div>');$('hud').insertAdjacentHTML('beforeend','<button id="lReg" hidden>Automatische Kamera</button>');$('lReg').onclick=()=>LIFT.auto();
{const c=$('liftZ'),Z=new Map();let d0=0;const ab=()=>{const[p,q]=[...Z.values()];return Math.hypot(p[0]-q[0],p[1]-q[1])};
c.addEventListener('pointerdown',e=>{EIN.art=e.pointerType=='mouse'?'tasten':'touch';try{c.setPointerCapture(e.pointerId)}catch(_){}Z.set(e.pointerId,[e.clientX,e.clientY]);if(Z.size==2)d0=ab()});
c.addEventListener('pointermove',e=>{const a=Z.get(e.pointerId);if(!a||!LIFT.l)return;const x=e.clientX-a[0],y=e.clientY-a[1];a[0]=e.clientX;a[1]=e.clientY;if(Z.size==1)LIFT.dreht(x,y);else if(Z.size==2){const d=ab();if(d>10)LIFT.zoom(d0/d);d0=Math.max(10,d)}});
const weg=e=>{if(!Z.delete(e.pointerId))return;if(Z.size==2)d0=ab();if(KT.offen)KT.bau()};for(const n of['pointerup','pointercancel'])c.addEventListener(n,weg);
let t=0;c.addEventListener('wheel',e=>{e.preventDefault();if(!LIFT.l)return;LIFT.zoom(Math.exp(cl(e.deltaY,-160,160)*.0016));clearTimeout(t);t=setTimeout(()=>{if(KT.offen)KT.bau()},200)},{passive:false})}
$('tab').insertAdjacentHTML('beforeend','<tr><th scope="row">Lift: Kamera drehen, näher</th><td>rechter Stick</td><td>Maus ziehen, Mausrad</td><td>wischen, zwei Finger</td></tr>');
