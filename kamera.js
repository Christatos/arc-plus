/* ---------- Perspektiven: Ego, hinter dem Fahrer, weiter weg, Regie ----------
   Jede Perspektive hat ihre eigenen Werte. SICHT haelt Auswahl und Werte, KAM.fahr setzt daraus jedes Bild die Kamera.
   Lift, Menue, Ausruestung, An- und Abschnallen und die Huetten haben eigene Kameras und bleiben davon unberuehrt */
const SICHT=(()=>{
const R=(k,n,a,b,s,t)=>({k,n,a,b,s,t}),pz=x=>Math.round(x)+' %',gr=x=>(x>0?'+':'')+x+'°',HI=[
 R('abst','Abstand',50,250,5,pz),R('hoch','Höhe',-12,40,1,gr),R('seite','Seitlich versetzt',-2,2,.1,x=>Math.abs(x)<.05?'mittig':Math.abs(x).toFixed(1).replace('.',',')+' m '+(x<0?'links':'rechts')),R('fov','Sichtfeld',-20,25,1,gr),R('folge','Nachziehen',25,300,5,x=>x<70?'träge':x<140?'normal':x<220?'direkt':'sehr direkt'),R('neig','In die Kurve neigen',0,300,10,pz),R('tempo','Tempo-Effekt',0,200,10,pz),R('stoss','Erschütterung',0,200,10,x=>x?pz(x):'aus')],/* wer am Geraet Bewegung reduziert hat, bekommt sie zuerst ohne */ST0=matchMedia('(prefers-reduced-motion:reduce)').matches?0:100;
const ARTEN={
 ego:{n:'Ego',t:'aus den Augen des Fahrers',w:{fov:0,blick:0,neig:40,kopf:30,tempo:100,stoss:ST0,salto:true},r:[R('fov','Sichtfeld',-25,25,1,gr),R('blick','Blick hinauf, hinunter',-25,20,1,gr),R('neig','In die Kurve neigen',0,150,5,pz),R('kopf','Kopfbewegung',0,100,5,pz),R('tempo','Tempo-Effekt',0,200,10,pz),R('stoss','Erschütterung',0,200,10,x=>x?pz(x):'aus')],s:{n:'In der Luft',l:[['salto','Drehungen mitmachen']]}},
 nah:{n:'Hinten',t:'hinter dem Fahrer',w:{abst:100,hoch:0,seite:0,fov:0,folge:100,neig:100,tempo:100,stoss:ST0},r:HI},
 weit:{n:'Weit hinten',t:'weiter weg hinter dem Fahrer',w:{abst:100,hoch:5,seite:0,fov:0,folge:80,neig:50,tempo:60,stoss:ST0},r:HI},
 regie:{n:'Regie',t:'wechselt von selbst wie im Fernsehen',w:{takt:5,nahe:100,wackel:30,rand:true,tal:true,drohne:true,neben:true,vorne:true,ski:true},r:[R('takt','Schnitt alle',2,15,.5,x=>String(x).replace('.',',')+' s'),R('nahe','Bildausschnitt',50,200,5,x=>x<80?'weit':x<130?'normal':x<165?'nah':'sehr nah'),R('wackel','Handkamera',0,100,5,x=>x?pz(x):'ruhig')],s:{n:'Kameras',l:[['rand','Pistenrand'],['tal','Vorbeifahrt'],['drohne','Drohne'],['neben','Daneben'],['vorne','Von vorne'],['ski','Am Ski']]}}};
const K=Object.keys(ARTEN),a=speich.lies('kamera',null)||{},W={};
for(const k of K){W[k]={...ARTEN[k].w};for(const r of ARTEN[k].r){const x=a[k]?.[r.k];if(Number.isFinite(x))W[k][r.k]=cl(x,r.a,r.b)}for(const[s]of ARTEN[k].s?.l||[])if(typeof a[k]?.[s]=='boolean')W[k][s]=a[k][s]}
return{ARTEN,K,W,v:K.includes(a.v)?a.v:'nah',merk(){speich.setz('kamera',{v:this.v,...W})},
 nimm(v,sag){if(!K.includes(v))return;this.v=v;this.merk();KAM.erst=true;KAM.d=KAM.h=0;REGIE.s=null;if(sag)ruf(ARTEN[v].n,ARTEN[v].t)},
 weiter(d=1){this.nimm(K[(K.indexOf(this.v)+d+K.length)%K.length],true)}}})();

/* ---------- Regie: sucht sich freie Kameraplaetze und schneidet ---------- */
const REGIE={s:null,t:0,zu:0,pr:0,alt:'',sei:1,
 /* freie Sicht vom Kameraplatz auf den Oberkoerper: Gelaende, Fels, Baeume */
 frei(q,p){const T=SP.T,d=Math.hypot(q[0]-p[0],q[1]-p[1]),n=cl(Math.ceil(d/1.1),2,46);for(let i=1;i<=n;i++){const f=i/n,x=p[0]+(q[0]-p[0])*f,y=p[1]+(q[1]-p[1])*f,z=p[2]+1.1+(q[2]-p[2]-1.1)*f;if(z<T.hoehe(x,y)+.12)return false;const b=T.hindernis(x,y);if(b&&z<b.z+(b.fels?(b.top??b.r*.8):b.h||3))return false}return true},
 rahmen(){const r=KAM.ri,l=Math.hypot(r[0],r[1])||1;return[[r[0]/l,r[1]/l],[r[1]/l,-r[0]/l]]},
 ort(s,p){const[f,q]=this.rahmen(),w=SICHT.W.regie,m=100/w.nahe,u=s.t,c=s.s,T=SP.T;if(s.q)return s.q;
  /* vorne, seitlich, hinauf: Lage im mitfahrenden Rahmen, langsam wandernd */
  const[v,h,z]=s.a=='drohne'?[(-9+1.5*Math.sin(u*.3))*m,c*(5-1.1*u)*m,7.5*m]:s.a=='neben'?[(1.4-.35*u)*m,c*4.6*m,.9+.35*m]:s.a=='vorne'?[(5.4-.12*u)*m,c*(1.7-.3*u)*m,.9+.5*m]:[(-1.5+.3*u)*m,c*1.9*m,.42],a=KAM.d,C=Math.cos(a),S=Math.sin(a),V=v*C-h*S,H=v*S+h*C,x=p[0]+f[0]*V+q[0]*H,y=p[1]+f[1]*V+q[1]*H,g=T.hoehe(x,y),nz=cl(KAM.ri[2]/(Math.hypot(KAM.ri[0],KAM.ri[1])||1),-1.2,.6)*V*.75;/* mit dem Hang mitgehen */
  return[x,y,Math.max(p[2]+z+nz+Math.max(0,KAM.h)*4,g+(s.a=='ski'?.3:s.a=='drohne'?3:.7))]},
 neu(){const w=SICHT.W.regie,F=SP.F,p=F.p,v=F.tempo();let L=['rand','tal','drohne','neben','vorne','ski'].filter(k=>w[k]&&(k!='tal'||F.pf>.35&&v>8));if(!L.length)L=['drohne'];const M=L.filter(k=>k!=this.alt).sort(()=>Math.random()-.5);if(L.includes(this.alt))M.push(this.alt);
  const[f,q]=this.rahmen();for(const a of M)for(let i=0;i<4;i++){const c=this.sei=-this.sei,s={a,s:c,t:0,z:Math.random()*99};
   if(a=='rand'){/* steht fest, dort wo der Fahrer in der halben Einstellung vorbeikommt */const d=Math.max(9,Math.min(70,v*w.takt*.5))*(1-.17*i),h=c*(6+5*Math.random()+d*.06),x=p[0]+f[0]*d+q[0]*h,y=p[1]+f[1]*d+q[1]*h,z=SP.T.hoehe(x,y)+1.5+1.6*Math.random();if(SP.T.hindernis(x,y)||z>p[2]+9)continue;s.q=[x,y,z]}
   if(a=='tal'){/* im Tiefschnee: tief am Hang unterhalb, er kommt direkt auf die Kamera zu und staubt sie ein */const d=cl(v*(2.7-.35*i),16,52),h=c*(.9+1.5*Math.random()),x=p[0]+f[0]*d+q[0]*h,y=p[1]+f[1]*d+q[1]*h;if(SP.T.hindernis(x,y,1))continue;s.q=[x,y,SP.T.hoehe(x,y)+.75]}
   if(this.frei(this.ort(s,p),p)){this.s=s;this.alt=a;this.zu=0;return s}}
  /* nirgends freie Sicht, etwa im dichten Wald: kurz von hinten */return this.s={a:'hinten',s:1,t:0,z:0}},
 zieh(dt){const w=SICHT.W.regie,F=SP.F,p=F.p;let s=this.s,neu=false;if(!s||s.t>(s.a=='hinten'?1.6:w.takt)&&!(F.air&&s.a!='hinten'&&s.t<w.takt+2.5)||this.zu>.3){s=this.neu();neu=true}s.t+=dt;if(s.a=='hinten')return neu?'neu':'hinten';
  const q=this.ort(s,p);/* verdeckt oder schon weit vorbei: frueher schneiden */if((this.pr-=dt)<0){this.pr=.1;this.zu=this.frei(q,p)?0:this.zu+.1;if(s.a=='rand'){const d=Math.hypot(q[0]-p[0],q[1]-p[1]),e=s.d||d;s.d=d;if(d>e&&d>38*w.nahe/100+8)this.zu=1}if(s.a=='tal'){const d=Math.hypot(q[0]-p[0],q[1]-p[1]),e=s.d||d;s.d=d;if(d<6&&F.pf>.3)s.voll??=s.t;if(d>e+.05)s.vorbei=(s.vorbei||0)+.1;/* kurz in seiner Wolke stehen bleiben */if(s.vorbei>.75)this.zu=1}}
  const P=KAM.pos,Z=KAM.ziel,zi=[p[0],p[1],p[2]+(s.a=='ski'?.55:.85)],f=1-Math.exp(-dt*7);if(neu||KAM.erst){P.set(...q);Z.set(...zi);KAM.erst=false}else{if(s.q)P.set(...q);else P.lerp(new THREE.Vector3(...q),f);Z.lerp(new THREE.Vector3(...zi),1-Math.exp(-dt*9))}
  const g=SP.T.hoehe(P.x,P.y)+.28;if(P.z<g)P.z=g;const d=P.distanceTo(Z),hoch=innerHeight>innerWidth,bild={rand:3.6,tal:3.9,drohne:6.4,neben:2.9,vorne:3,ski:2}[s.a]*(hoch?1.25:1),fo=cl(2*Math.atan(bild*(s.a=='rand'?100/w.nahe:1)/2/d)/RAD,s.a=='rand'?7:s.a=='tal'?9:26,hoch?74:62);if(s.voll!=null&&s.t-s.voll<.45&&typeof SCHLEIER!='undefined')SCHLEIER.linse=1;
  KA.position.copy(P);KA.lookAt(Z);const t=SP.tz,k=w.wackel/100*.022*Math.min(1,fo/34);if(k){const n=(a,b)=>2*feld(t*a,s.z+b)-1;KA.rotateY(k*(1.6*n(1.3,0)+.35*n(5,7)));KA.rotateX(k*(1.4*n(1.1,30)+.35*n(6,40)));KA.rotateZ(k*.8*n(.7,60))}
  KA.fov=neu||s.t<=dt*1.5?fo:KA.fov+(fo-KA.fov)*Math.min(1,dt*5);return true}};

Object.assign(KAM,{ego:false,kopf:null,kq:null,fig:null,
 /* nach dem Zeichnen: wo ist der Kopf, wohin schaut er */
 merk(){const f=SP.fig,p=SP.F.p;if(!f?.kopfp)return;const m=this.m4||(this.m4=new THREE.Matrix4()),e=m.multiplyMatrices(f.g.matrix,f.kopf[0].matrix).elements,n=this.n4||(this.n4=new THREE.Matrix4());this.kopf=sub(f.kopfp,p);
  /* Kopf: x rechts, y vorne, z hinauf. Kamera: x rechts, y hinauf, -z vorne */n.set(e[0],e[8],-e[4],0,e[1],e[9],-e[5],0,e[2],e[10],-e[6],0,0,0,0,1);(this.kq||=new THREE.Quaternion()).setFromRotationMatrix(n)},
 egoAn(){return this.ego&&SP.lauf&&!window.EINK?.offen&&!AUS.offen&&!(FUSS.an&&FUSS.an!='geh')},
 /* aus den eigenen Augen: Helm und Gesicht unsichtbar, ihr Schatten bleibt */
 kopfWeg(){const f=SP.fig;if(this.fig==f)return;this.fig=f;for(const o of[...f.kopf,...f.brust.slice(0,f.frei?1:0)])o.onBeforeRender=(r,s,c,g,m)=>{const an=!KAM.egoAn();if(m.colorWrite!==an){m.colorWrite=m.depthWrite=an}}},
 fahr(dt){const F=SP.F,v=F.tempo();this.dreh(dt);if(this.ruhe>1.3&&v>2){const k=Math.exp(-dt*2);this.d*=k;this.h*=k}
  this.kopfWeg();this.ego=false;let a=SICHT.v;const fuss=FUSS.an=='geh';if(a=='regie'&&fuss)a='nah';/* beim Sturz zeigt Ego den Fahrer von hinten, von innen sieht man nur Stoff */if(a=='ego'){const st=F.sturz>0;if(st!=!!this.stu){this.stu=st;this.erst=true}if(st)a='nah'}
  const fr=SP.T.tief,w=SICHT.W[a=='regie'?'nah':a],fg=(w.folge??100)/100,k=this.erst?1:1-Math.exp(-dt*(a=='ego'?(F.air?2:7):a=='regie'?1.6:(F.air?1.6:fr?2.7:4.2)*fg));this.ri=nrm(add(this.ri,mul(sub(F.kopfv,this.ri),k)));
  this.stZ=(this.stZ||0)+((this.stoss||0)-(this.stZ||0))*Math.min(1,dt*9);this.stoss=(this.stoss||0)*Math.exp(-dt*3.6);this.ruck*=Math.exp(-dt*7);
  if(a=='ego')this.auge(dt,w,v);else if(a=='regie'){const r=REGIE.zieh(dt);if(r!==true){if(r=='neu')this.erst=true;this.hinten(dt,w,v,'nah')}}else this.hinten(dt,w,v,a);
  if(KA.near!=(this.ego?.07:.15))KA.near=this.ego?.07:.15;KA.updateProjectionMatrix();KT.schieb()},
 hinten(dt,w,v,art){const F=SP.F,p=F.p,fr=SP.T.tief,hoch=innerHeight>innerWidth,weit=art=='weit';this.lu=this.erst?0:(this.lu||0)+((F.air?1:0)-(this.lu||0))*Math.min(1,dt*(F.air?1.8:3));
  /* beim Sturz etwas zurueck und mitten auf den Koerper */this.fallw=this.erst?0:(this.fallw||0)+((F.sturz>0&&!(F.auf&&F.auf.t>.5)?1:0)-(this.fallw||0))*Math.min(1,dt*3);const W=Math.atan2(this.ri[0],this.ri[1])+this.d,hz=Math.hypot(this.ri[0],this.ri[1])||1,nei=Math.atan2(this.ri[2],hz)*.8,tf=w.tempo/100,a=(fr?(hoch?3.7:2.9)+Math.min(1.3,v*.034)*tf+1.1*this.lu+.55*this.stZ:4.9+.6*this.stZ+Math.min(3.2,v*.075)*tf)*(weit?fr?2.5:2:1)*w.abst/100*(1+(fr?.3:.05)*this.fallw),e=cl((fr?.27+.13*this.lu:.34)-nei+this.h+w.hoch*RAD,-.35,1.45),sx=Math.cos(W)*w.seite,sy=-Math.sin(W)*w.seite;
  const q=new THREE.Vector3(p[0]-Math.sin(W)*Math.cos(e)*a+sx,p[1]-Math.cos(W)*Math.cos(e)*a+sy,p[2]+.75+Math.sin(e)*a),b=SP.T.hoehe(q.x,q.y)+.8;if(q.z<b)q.z=b;
  /* eine Kuppe zwischen Kamera und Fahrer: hoeher gehen, bis er zu sehen ist */if(a>4)for(let i=1;i<6;i++){const f=i/6,g=SP.T.hoehe(p[0]+(q.x-p[0])*f,p[1]+(q.y-p[1])*f)+.3,n=p[2]+.9+(g-p[2]-.9)/f;if(q.z<n)q.z=Math.min(n,p[2]+a*1.4)}
  /* bei grossem Abstand rueckt der Fahrer naeher zur Bildmitte */const vw=3.2-2.5*this.fallw,vo=[p[0]+Math.sin(W)*vw+sx,p[1]+Math.cos(W)*vw+sy,p[2]+1.05-.45*this.fallw+Math.tan(nei)*vw*.75];if(this.erst){this.pos.copy(q);this.ziel.set(...vo);this.erst=false}else{this.pos.lerp(q,1-Math.exp(-dt*(weit?6:11)));this.ziel.lerp(new THREE.Vector3(...vo),1-Math.exp(-dt*16))}
  if(SP.T.kammer&&(F.s_||0)<30&&!SP.T.start.frei)SP.T.kammer(this.pos);const zi=this.ruck*Math.sin(F.t*70)*.05+(F.air?0:F.flat*.012*Math.sin(F.t*55));KA.position.copy(this.pos);const wi=F.air?0:-(F.e-F.em)*.32*F.pf;this.wipp=(this.wipp||0)+(wi-(this.wipp||0))*Math.min(1,dt*9);KA.position.z+=zi+this.wipp;KA.lookAt(this.ziel.x,this.ziel.y,this.ziel.z+this.wipp*.6);
  const ro=-F.phi*(fr?.17:.07)*w.neig/100;this.ro=(this.ro||0)+(ro-(this.ro||0))*Math.min(1,dt*(fr?4:20));KA.rotateZ(this.ro);this.weite((hoch?70:fr?57:56)+w.fov+5*this.stZ+Math.min(17,v*(fr?.5:.42))*tf,dt)},
 weite(fo,dt){fo=cl(fo,20,115);KA.fov+=(fo-KA.fov)*(KT.offen||this.hart/* Schnitt im Filmstudio */?1:Math.min(1,dt*3))},
 auge(dt,w,v){const F=SP.F,p=F.p,hoch=innerHeight>innerWidth,T=SP.T;if(!this.kopf){this.hinten(dt,SICHT.W.nah,v,'nah');this.erst=true;return}this.ego=true;const hart=this.erst;this.erst=false;
  const wi=Math.atan2(this.ri[0],this.ri[1])+this.d,hz=Math.hypot(this.ri[0],this.ri[1])||1,nk=cl(Math.atan2(this.ri[2],hz)*.8-.27+w.blick*RAD-this.h,-1.45,1.45),c=Math.cos(nk),o=this.dum||(this.dum=new THREE.PerspectiveCamera()),ro=-F.phi*.55*w.neig/100;o.up.set(0,0,1);o.position.set(0,0,0);o.lookAt(Math.sin(wi)*c,Math.cos(wi)*c,Math.sin(nk));this.ro=(this.ro||0)+((F.air?0:ro)-(this.ro||0))*Math.min(1,dt*7);o.rotateZ(this.ro);
  /* Anteil der wirklichen Kopfbewegung: am Boden klein, in Drehungen und beim Sturz ganz */const zl=F.air&&!FUSS.an&&w.salto?(F.ta>.12?1:0):w.kopf/100*.5;this.ek=hart?zl:(this.ek||0)+(zl-(this.ek||0))*Math.min(1,dt*(zl>.7?6:3));const Q=o.quaternion.clone();if(this.kq&&!(this.d*this.d+this.h*this.h>.01&&this.ek<.6))Q.slerp(this.kq,this.ek);
  this.eq||=Q.clone();if(hart)this.eq.copy(Q);else this.eq.slerp(Q,1-Math.exp(-dt*(F.air?22:14)));
  const kp=this.kp=hart||!this.kp?this.kopf.slice():mix3(this.kp,this.kopf,1-Math.exp(-dt*(F.air?40:mix(9,30,w.kopf/100)))),vo=new THREE.Vector3(0,.04,-.05).applyQuaternion(this.eq);
  KA.quaternion.copy(this.eq);KA.position.set(p[0]+kp[0]+vo.x,p[1]+kp[1]+vo.y,p[2]+kp[2]+vo.z+this.ruck*Math.sin(F.t*70)*.02);const g=T.hoehe(KA.position.x,KA.position.y)+.2;if(KA.position.z<g)KA.position.z=g;this.pos.copy(KA.position);this.ziel.set(...p);
  this.weite((hoch?84:76)+w.fov+3*this.stZ+Math.min(14,v*.36)*w.tempo/100,dt)}});

/* ---------- Einstellen: Bild steht, jede Aenderung ist sofort zu sehen ---------- */
document.body.insertAdjacentHTML('beforeend',`<style>
#kamT{position:fixed;left:0;right:0;bottom:0;max-height:52%;overflow-y:auto;background:rgba(255,255,255,.95);border-radius:16px 16px 0 0;padding:12px calc(18px + var(--r)) calc(14px + var(--u)) calc(18px + var(--l));-webkit-overflow-scrolling:touch}
#kamT .reiter{grid-template-columns:repeat(4,auto);margin-bottom:6px}#kamT .reiter button{white-space:nowrap}#kamS{margin:0 0 6px;font-size:15px}
#kamT .regler{display:grid;grid-template-columns:1fr auto;align-items:center;column-gap:12px;font-size:15px;font-weight:600}#kamT .regler input{grid-column:1/3;width:100%;height:32px;margin:0;accent-color:var(--blau);touch-action:pan-y}#kamT .regler output{font-variant-numeric:tabular-nums;font-weight:400}#kamT .regler.wahl_{outline:2px solid var(--blau);outline-offset:3px;border-radius:4px}
#hud .ob #bK{position:absolute;top:54px;right:54px}#kamT .reihe{margin-left:0;margin-right:0;padding:0;flex-wrap:wrap}#kamT .unten{position:sticky;bottom:calc(-14px - var(--u));background:#fff;padding:8px 0;margin:8px 0 -8px}#kamF{background:var(--rot)!important;color:#fff}
@media (min-width:700px),(max-height:480px){#kamT{left:auto;top:0;max-height:none;width:min(360px,46%);border-radius:0;padding-top:calc(12px + var(--o));padding-left:18px}}
</style><div id="kamT" role="dialog" aria-label="Kamera einstellen" hidden><div class="reiter" id="kamR" role="group" aria-label="Perspektive"></div><p id="kamS"></p><div id="kamW"></div><div class="unten"><button id="kamZ">Zurücksetzen</button><button id="kamF">Fertig</button></div></div>`);
/* am Lift und auf der Skitour gelten eigene Werte, siehe liftfahrt.js */const SI=()=>LIFT.l?LIFT.sicht:SICHT;
const KT={offen:false,von:'',i:0,
 auf(){if(this.offen||!SP.F||!SP.bereit||SP.berg!=wB||LIFT.l&&FUSS.an||SP.z=='ziel')return;this.von=SP.z;if(SP.z!='pause')zustand('pause');this.offen=true;this.i=0;$('menu').hidden=true;$('kamT').hidden=false;KAM.erst=true;this.bau();$('kamT').scrollTop=0},
 zu(){if(!this.offen)return;this.offen=false;$('kamT').hidden=true;KAM.erst=true;zustand(this.von)},
 bau(){const v=SI().v,A=SI().ARTEN[v],w=SI().W[v];$('kamR').innerHTML=SI().K.map(k=>`<button data-v="${k}" aria-pressed="${k==v}">${SI().ARTEN[k].n}</button>`).join('');$('kamS').textContent=A.t[0].toUpperCase()+A.t.slice(1);
  $('kamW').innerHTML=A.r.map(r=>`<label class="regler"><span>${r.n}</span><output>${r.t(w[r.k])}</output><input type="range" data-r="${r.k}" min="${r.a}" max="${r.b}" step="${r.s}" value="${w[r.k]}"></label>`).join('')+(A.s?`<div class="reihe"><span>${A.s.n}</span>${A.s.l.map(([k,n])=>`<button data-s_="${k}" aria-pressed="${w[k]}">${n}</button>`).join('')}</div>`:'')},
 stell(e){const v=SI().v,r=SI().ARTEN[v].r.find(r=>r.k==e.dataset.r);SI().W[v][r.k]=+e.value;e.parentNode.querySelector('output').textContent=r.t(+e.value);SI().merk()},
 schalt(k){const v=SI().v,w=SI().W[v],L=SI().ARTEN[v].s.l;w[k]=!w[k];/* eine Kamera muss an bleiben */if(v=='regie'&&!L.some(([s])=>w[s])){w[k]=true;return}REGIE.s=LIFT.s=null;SI().merk();const b=$('kamW').querySelector(`[data-s_="${k}"]`);b.setAttribute('aria-pressed',w[k])},
 /* Bildmitte in den Teil schieben, den die Tafel frei laesst */
 schieb(){if(!this.offen)return;const e=$('kamT'),q=e.offsetWidth<innerWidth*.95;KA.projectionMatrix.elements[8]=q?e.offsetWidth/innerWidth:0;KA.projectionMatrix.elements[9]=q?0:-e.offsetHeight/innerHeight;KA.projectionMatrixInverse.copy(KA.projectionMatrix).invert()},
 pad(){if(DRUCK.pause||PJ?.kreis||PJ?.kreuz){this.zu()}else if(PJ){if(PJ.l1||PJ.r1){SICHT.weiter(PJ.r1?1:-1);SP.rufT=0;this.i=0;this.bau()}const L=[...$('kamW').querySelectorAll('.regler,button')];if(PJ.auf||PJ.ab)this.i=(this.i+(PJ.ab?1:L.length-1))%L.length;const e=L[this.i];L.forEach((x,i)=>x.classList.toggle('wahl_',i==this.i));if(PJ.auf||PJ.ab)e?.scrollIntoView({block:'nearest'});if((PJ.li||PJ.re)&&e){const r=e.querySelector('input');if(r){r.value=+r.value+(PJ.re?1:-1)*Math.max(+r.step,(r.max-r.min)/20);this.stell(r)}else this.schalt(e.dataset.s_)}if(PJ.quadrat)$('kamZ').click()}DRUCK.pause=DRUCK.neu=DRUCK.air=0}};
$('kamR').onclick=e=>{const b=e.target.closest('button');if(b){SI().nimm(b.dataset.v);KT.i=0;KT.bau()}};$('kamW').addEventListener('input',e=>{if(e.target.dataset.r)KT.stell(e.target)});$('kamW').onclick=e=>{const b=e.target.closest('button');if(b)KT.schalt(b.dataset.s_)};
$('kamZ').onclick=()=>{Object.assign(SI().W[SI().v],SI().ARTEN[SI().v].w);SI().merk();REGIE.s=LIFT.s=null;KAM.erst=true;KT.bau()};$('kamF').onclick=()=>KT.zu();$('kamera').onclick=()=>KT.auf();
/* Knopf oben: tippen wechselt, halten oeffnet die Einstellungen */
{const b=$('bK');let t=0,lang=false;b.addEventListener('pointerdown',()=>{lang=false;clearTimeout(t);t=setTimeout(()=>{lang=true;KT.auf()},480)});for(const n of['pointerup','pointercancel','pointerleave'])b.addEventListener(n,()=>clearTimeout(t));b.onclick=()=>{if(!lang)SICHT.weiter();lang=false;b.blur()}}
addEventListener('keydown',e=>{if(e.code!='KeyK'||e.ctrlKey||e.metaKey||e.altKey||e.repeat||window.EINK?.offen||window.LADEN?.offen||AUS.offen)return;if(e.shiftKey)KT.offen?KT.zu():KT.auf();else if(KT.offen){SICHT.weiter();KT.bau()}else if(SP.z=='faehrt')SICHT.weiter()});
{const o=AUS.oeffne;AUS.oeffne=function(){KT.zu();return o.call(this)}}
