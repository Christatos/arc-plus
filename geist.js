/* ---------- Streif: Ghost ----------
   Zehnmal in der Sekunde wird die Fahrt mitgeschrieben. Der Ghost ist ein zweiter Fahrer, durchscheinend und ohne Schatten, der so eine Aufzeichnung nachfaehrt.
   Aufzeichnung: {k Ski, t Zeit, d Zahlen}, je Stelle 8 Zahlen: x, y, z in cm, Blick und Lage in Tausendstel, Hocke und Drift in Hundertstel, 1 Luft oder 2 Sturz; gespeichert als Unterschied zur Stelle davor */
const GEIST=(()=>{const M=8,DT=.1,GR=120*DT,
 pack=A=>A.map((x,i)=>i<M?x:x-A[i-M]),aus=D=>{const A=D.slice();for(let i=M;i<A.length;i++)A[i]+=A[i-M];return A},
 gut=r=>r&&SKI[r.k]&&r.t>20&&Array.isArray(r.d)&&r.d.length>=M*20&&r.d.length%M==0&&r.d.every(Number.isFinite);
 const FARBE=new THREE.Color('#bfe6ff'),u={k:{value:1}},stoff_=()=>{const m=new THREE.MeshLambertMaterial({color:FARBE,transparent:true,side:THREE.FrontSide});m.onBeforeCompile=s=>{s.uniforms.gk=u.k;s.fragmentShader='uniform float gk;\n'+s.fragmentShader.replace('#include <opaque_fragment>','float gf=1.-abs(dot(normalize(normal),normalize(vViewPosition)));gl_FragColor=vec4(mix(vec3(.015,.10,.42),vec3(.10,.55,1.15),gf*gf),gk*(.62+.38*gf));')};m.userData.bg={value:0};m.userData.fest=1;return m};
 let A=null,nr=0,roh=[],fig=null,figK='',F2=null,R=null,D=null,merkT=0,ab=null,zu=false;
 /* Das Gelaende sucht vom letzten Ort aus. Wer woanders nachschaut, muss diesen Ort nachher zuruecksetzen */
 const ort=()=>SP.T.fort()*ZIEL,heim=h=>{SP.T.setz(h);SP.T.ort(SP.F.p)};
 /* kleiner Pfeil ueber dem Kopf, damit man ihn auch weit vorne findet */
 const PF=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.beginPath();g.moveTo(10,16);g.lineTo(54,16);g.lineTo(32,52);g.closePath();g.fillStyle='#1766d6';g.strokeStyle='#fff';g.lineWidth=5;g.lineJoin='round';g.fill();g.stroke();const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,sizeAttenuation:false,fog:false,toneMapped:false}));s.scale.setScalar(.028);s.visible=false;SZ.add(s);return s})();
 /* zweiter Fahrer in den Farben eines Ghosts; die Netze teilt er sich mit dem richtigen */
 const figur=k=>{const key=k+(k=='fr'?JSON.stringify(KLEID):'')+RENN.w.bau+JSON.stringify([RENN.w.k,AUSSEHEN.w]);if(fig&&figK==key)return;if(fig){SZ.remove(fig.g);fig.haut.skeleton.dispose()}fig=new Fahrer(k,KLEID,FARBEN,{w:AUSSEHEN.w,k:RENN.w.k,bloss:false});figK=key;const m=stoff_(),bi=biegbar(stoff_());
  fig.g.traverse(o=>{if(!o.isMesh)return;if(o.userData.haar){o.visible=false;return}const ski=o==fig.t.L.ski||o==fig.t.R.ski;for(const x of[].concat(o.material))x.dispose();o.material=ski?bi:m;o.castShadow=o.receiveShadow=false;o.renderOrder=3;o.frustumCulled=false});for(const k of'LR')fig.t[k].ski.material=k=='L'?bi:biegbar(stoff_());if(fig.frei)fig.fein(false);SZ.add(fig.g)};
 const best=()=>{const a=speich.lies('geist2-'+wS,null),b=speich.lies('geist2-'+wS+'-h',null),L=[a,b].filter(gut);return L.sort((x,y)=>x.t-y.t)[0]||null};
 return{get ab(){return ab},get zeit(){return R&&R.t/this.tempo()},tempo:()=>HELF.W.geist=='vor'?HELF.W.tempo/100:1,best,
  /* jeder Schritt der Fahrphysik */merk(F){if(F.t<1/240){roh=[];nr=0;F.hilfe=false;zu=false}if(nr++%GR==0&&!zu&&roh.length<M*6000){const r=x=>Math.round(x);roh.push(r(F.p[0]*100),r(F.p[1]*100),r(F.p[2]*100),r(F.psi*1000),r(F.phi*1000),r(F.H*100),r(F.beta*F.seite*100),F.sturz>0?2:F.air?1:0)}
   if(F.fertig&&!zu&&F.t>F.zeit+1.5){zu=true;this.sichern(F)}},
  roh:()=>({d:pack(roh)}),
  sichern(F){if(F.T.start.frei)return;const x={k:F.k,t:F.zeit,d:pack(roh)},s='geist2-'+F.k+(F.hilfe?'-h':''),a=speich.lies(s,null);speich.setz('geist2-letzt',x);if(!gut(a)||x.t<a.t)speich.setz(s,x)},
  /* Aufzeichnung waehlen, vor jedem Start */lade(){R=D=F2=null;ab=null;if(!HELF.streif()||SP.T.start.frei||HELF.W.geist=='aus')return;const g=HELF.W.geist,r=g=='best'?best():g=='letzt'?speich.lies('geist2-letzt',null):VORLAEUFER;if(!gut(r))return;R=r;D=aus(r.d);figur(r.k);F2=new Fahrt(SP.T,r.k);F2.S=fahrwerte(r.k);fig.g.visible=false;merkT=0},
  /* wann war der Ghost an der Stelle s? */wann(s){if(!R)return null;if(!R.s){const S=[],T=SP.T,h0=ort();let h=0;for(let i=0;i<D.length;i+=M){T.setz(h);h=T.ort([D[i]/100,D[i+1]/100]);S.push(Math.max(h,S.at(-1)??0))}R.s=S;heim(h0)}const S=R.s;if(s>S.at(-1))return null;let a=0,b=S.length-1;while(b-a>1){const m=a+b>>1;if(S[m]<=s)a=m;else b=m}return(a+cl((s-S[a])/Math.max(.01,S[b]-S[a]),0,1))*DT/this.tempo()},
  zeig(dt){PF.visible=false;const F=SP.F,an=R&&fig&&HELF.streif()&&SP.z!='menu'&&F.T==F2.T;if(!an){if(fig)fig.g.visible=false;ab=null;return}
   const n=D.length/M,tg=(F.t+(SP.pause?0:SP.rest||0))*this.tempo(),x=tg/DT,i=Math.floor(x);if(x>=n-1){fig.g.visible=false}
   else{const f=x-i,o=j=>cl(i+j,0,n-1)*M,w=(j,q)=>D[o(j)+q],kr=q=>{/* weich durch vier Stellen */const a=w(-1,q),b=w(0,q),c=w(1,q),d=w(2,q);return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))},g=F2,st=w(0,7),st1=w(1,7),dz=cl(tg-merkT,0,.1);merkT=tg;
    if(st==2||st1==2){fig.g.visible=false;g.hf=null}else{const lin=q=>mix(w(0,q),w(1,q),f),ph=g.phi,T=SP.T,h0=ort(),v=[0,1,2].map(q=>(w(1,q)-w(0,q))/100/DT);g.t=tg;g.v=v;g.p=[kr(0)/100,kr(1)/100,kr(2)/100];g.psi=kr(3)/1000;g.phi=kr(4)/1000;g.H=lin(5)/100;const be=lin(6)/100;g.beta=Math.abs(be);if(be)g.seite=Math.sign(be);g.om=(w(1,3)-w(0,3))/1000/DT;g.dphi=(w(1,4)-w(0,4))/1000/DT;
     const s=(R.s||(this.wann(0),R.s))[i];T.setz(s);const luft=st==1;if(luft&&!g.air)g.ta=0;if(!luft&&g.air)g.dfed-=1.1;g.air=luft;if(luft){g.ta+=dz;let j=1;while(j<30&&w(j,7)==1)j++;g.bis=(j-f)*DT}else g.p[2]=T.hoehe(g.p[0],g.p[1]);g.art='kante';
     /* Grossen der Haltung, die sonst die Fahrphysik mitfuehrt */const zu_=g.dphi*Math.sign(g.phi||1);if(ph*g.phi<0)g.aus=1-g.aus;g.aus+=((zu_>.05?0:zu_<-.05?1:Math.abs(g.phi)>.35?.45:g.aus)-g.aus)*Math.min(1,dz*(3+Math.abs(g.dphi)*2.4));g.ruheH+=((Math.abs(g.phi)<.16&&Math.abs(g.dphi)<.25?1:0)-g.ruheH)*Math.min(1,dz*3.4);g.locker=0;
     const N=g.normal(g.p[0],g.p[1]);g.n=luft?nrm(add(g.n,mul(sub(N,g.n),Math.min(1,dz*3)))):N;g.stock=null;for(let r=dz;r>0;r-=1/120)g.federn(Math.min(r,1/120),luft?-.07:0,0);
     const b=g.bild(dz);g.stiche.length=0;heim(h0);
     for(const k of'LR')b.o.leg[k].bg=luft?0:cl(Math.abs(g.om)/Math.max(4,len(v)),0,.1);fig.zeige(b.o,b.basis);
     /* verblasst, wo er dem Fahrer oder der Kamera im Weg waere */const c=KA.position,dK=Math.hypot(g.p[0]-c.x,g.p[1]-c.y,g.p[2]+1-c.z),dF=len(sub(g.p,F.p));u.k.value=HELF.W.sicht/100*sm(.7,3,dF)*sm(1.2,4.5,dK);fig.g.visible=u.k.value>.01;PF.visible=dF>14;PF.material.opacity=Math.min(1,u.k.value*1.2);PF.position.set(g.p[0],g.p[1],g.p[2]+2.5+dK*.012)}}
   /* Abstand: plus heisst hinter dem Ghost */if(F.fertig)return;const t=this.wann(F.s_||0);ab=t==null||F.s_<15?null:F.t-t}}})();
/* ---------- Anzeige und Regler ---------- */
{const W=HELF.W,vz=x=>(x>=0?'+':'−')+Math.abs(x).toFixed(1).replace('.',','),zeit=t=>zt(t);
HELF.vz=vz;const st=(x,n)=>x?x+' %, '+n[x<35?0:x<70?1:x<100?2:3]:'aus';
HELF.zeig=()=>{$('lenkT').textContent=st(W.lenk,['stupst dich sanft','lenkt deutlich mit','führt dich','fährt fast allein']);$('bremsT').textContent=st(W.brems,['bremst ein wenig','bremst mit','bremst stark mit','bremst vor jeder Kurve']);$('tempT').textContent=W.tempo+' %, Ziel in '+zeit(VORLAEUFER.t/W.tempo*100);$('sichT').textContent=W.sicht+' %';
 for(const[i,k]of[['lenk_','lenk'],['brems_','brems'],['temp_','tempo'],['sich_','sicht']])$(i).value=W[k];
 const b=GEIST.best(),l=speich.lies('geist2-letzt',null);for(const e of $('geistW').children){const g=e.dataset.gw;e.setAttribute('aria-pressed',g==W.geist)}
 $('tempZ').hidden=W.geist!='vor';$('sichZ').hidden=W.geist=='aus';$('geistT').textContent={aus:'Du fährst allein.',vor:'Fährt eine saubere Linie durch alle Tore. Du stellst ein, wie schnell.',best:b?`Deine schnellste Fahrt mit ${SKI[wS].n}: ${zeit(b.t)}`:`Mit ${SKI[wS].n} gibt es noch keine Aufzeichnung. Fahr einmal bis ins Ziel.`,letzt:l?.t?`Deine letzte Fahrt ins Ziel: ${zeit(l.t)}`:'Noch keine Aufzeichnung. Fahr einmal bis ins Ziel.'}[W.geist];
 for(const e of $('lin_').children)e.setAttribute('aria-pressed',(e.dataset.l=='1')==W.linie);$('cH').textContent=HELF.text()};
const setz=(k,x)=>{W[k]=x;HELF.merk();HELF.zeig()};HELF.setz=setz;
for(const[i,k]of[['lenk_','lenk'],['brems_','brems'],['temp_','tempo'],['sich_','sicht']])$(i).oninput=e=>setz(k,+e.target.value);
$('geistW').onclick=e=>{const b=e.target.closest('button');if(b){setz('geist',b.dataset.gw);if(SP.F&&SP.z!='menu')GEIST.lade()}};
$('lin_').onclick=e=>{const b=e.target.closest('button');if(b)setz('linie',b.dataset.l=='1')};
/* in Pause und Ziel stehen die Regler unter den Knoepfen */
HELF.platz=z=>{const e=$('helf');if(z=='menu')$('wahlen').append(e);else $('zwei').after(e);HELF.da();$('tafel').scrollTop=0};
HELF.da=()=>{const s=wB=='streif';$('cHb').hidden=!s;$('helf').hidden=!s;if(s)HELF.zeig()};
let alt='';HELF.bild=()=>{const a=GEIST.ab,e=$('abst'),t=a==null||SP.z!='faehrt'?'':vz(a)+' s';if(t!=alt){alt=t;e.textContent=t;e.className=a>0?'hin':'vor'}LBAND.zeig()};
HELF.platz(SP.z)}
