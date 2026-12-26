/* ---------- Streif: Ideallinie, Lenkhilfe und Bremshilfe ----------
   LINIE (geistdaten.js) ist der seitliche Abstand der Ideallinie zur Streckenmitte alle 5 m, rechts positiv, durch alle Tore.
   LINE rechnet daraus, wie weit der Stick stehen muesste. HELF mischt das je nach Regler zu dem, was der Spieler lenkt */
const LINE={P:{g:.76,vor:.15,e:.8,w:2.5,k:0,br:3.2},x(s){const a=cl(s/5,0,LINIE.length-1.001),i=Math.floor(a);return LINIE[i]+(LINIE[i+1]-LINIE[i])*(a-i)},
 /* Kruemmung der Linie in 1/m, ueber ein paar Meter gemittelt */
 k:null,bau(){if(this.k)return;const n=LINIE.length,r=new Float32Array(n);for(let i=1;i<n-1;i++)r[i]=(KA_[Math.min(i,KA_.length-1)]||0)/1e4+(LINIE[i+1]-2*LINIE[i]+LINIE[i-1])/25;const g=r.slice();for(let i=1;i<n-1;i++)g[i]=(r[i-1]+2*r[i]+r[i+1])/4;this.k=g},
 kr(s){const a=cl(s/5,0,this.k.length-1.001),i=Math.floor(a);return this.k[i]+(this.k[i+1]-this.k[i])*(a-i)},
 /* hoechstes Tempo je Stelle fuer diesen Ski: was die Kante haelt, und frueh genug davor bremsen */
 vS:null,vK:'',tempo(S){const key=[S.R,S.lage,S.land].map(x=>x.toFixed(2)).join();if(this.vK==key)return this.vS;this.bau();const n=this.k.length,v=new Float32Array(n),a=9.2*1.22*Math.tan((S.lage+5)*RAD)*LINE.P.g;for(let i=0;i<n;i++){const k=Math.abs(this.k[i]);v[i]=Math.min(60,Math.sqrt(a/Math.max(k,1e-4)))}
  for(let i=n-2;i>=0;i--)v[i]=Math.min(v[i],Math.sqrt(v[i+1]**2+2*this.P.br*5));this.vK=key;return this.vS=v},
 vmax(s,S){const v=this.tempo(S),a=cl(s/5,0,v.length-1.001),i=Math.floor(a);return v[i]+(v[i+1]-v[i])*(a-i)},
 /* Stick fuer die Ideallinie: wo er gleich sein wird, wie weit er dort neben der Linie ist und wie schief er zu ihr faehrt. Daraus die noetige Drehung
    und umgekehrt zur Fahrphysik der Ausschlag */
 stick(F){this.bau();const T=F.T,S=F.S,P=this.P,v=F.tempo(),vor=P.vor/Math.sqrt(S.wend),p=add(F.p,mul(F.v,vor)),[s,q0]=T.ortQ(p),e=q0-this.x(s),ri=v>2?Math.atan2(F.v[0],F.v[1])+F.om*vor*.7:F.psi,ls=T.kurs.psi(s)+Math.atan((this.x(s+3)-this.x(s-3))/6);let w=ls-Math.atan(e*P.e/Math.max(v,8))-ri;w=Math.atan2(Math.sin(w),Math.cos(w));
  const n=F.n,om=v*this.kr(s+v*P.k)+P.w*w,gn=Math.max(1.5,G_*n[2]),hk=1.22,lm=S.lage*RAD,wm=Math.max(.15,Math.min(v/S.R+.25,gn*hk*Math.tan(lm)/Math.max(v,2),2.6)),q=cl(om/wm/(1-.45*F.H),-1.6,1.6);
  return{x:cl(Math.sign(q)*Math.abs(q)**(1/1.3),-1,1),kante:cl((Math.abs(q)-.85)*3,0,1),s,ab:v-this.vmax(s,S)}},
 /* wie stark er bremsen muss, 0 bis .6 */
 bremse(ab){return cl(ab*.16,0,.6)}};
/* ---------- Einstellungen ---------- */
const HELF={W:(()=>{const s={lenk:0,brems:0,linie:false,geist:'vor',tempo:90,sicht:70},a=speich.lies('helf',null)||{};for(const[k,x,y]of[['lenk',0,100],['brems',0,100],['tempo',70,110],['sicht',20,100]])if(Number.isFinite(a[k]))s[k]=cl(a[k],x,y);if(typeof a.linie=='boolean')s.linie=a.linie;if(['aus','vor','best','letzt'].includes(a.geist))s.geist=a.geist;return s})(),
 merk(){speich.setz('helf',this.W)},an(){return this.W.lenk>0||this.W.brems>0},streif:()=>SP.berg=='streif',
 /* Was am Ende gilt: Stick des Spielers und Ideallinie gemischt. Lenkt er deutlich dagegen, gewinnt er, auch bei 100 Prozent */
 ein(E,F){if(!this.streif())return E;GEIST.merk(F);if(!this.an())return E;F.hilfe=true;if(F.sturz||F.fertig||F.steht||F.gh||F.sw||E.dreh)return E;const v=F.tempo(),fr=sm(1.5,5,v);if(!fr)return E;
  const g=LINE.stick(F),h=this.W.lenk/100,u=E.x,geg=u*g.x<0||Math.abs(g.x)<.15?Math.abs(u):0,w=h*fr*(1-.75*geg),b=F.air?0:LINE.bremse(g.ab)*this.W.brems/100*fr;
  return{...E,x:cl(mix(u,g.x,w),-1,1),kante:Math.max(E.kante,F.air?0:g.kante*w),y:b>.02?Math.min(E.y,-b):E.y}},
 text(){const w=this.W,g={aus:'kein Ghost',vor:'Vorläufer',best:'Bestzeit',letzt:'Letzte Fahrt'}[w.geist];return g+', '+(w.lenk?`Lenkhilfe ${w.lenk} %`:'ohne Lenkhilfe')}};
/* ---------- Ideallinie im Schnee: gruen passt, gelb knapp, rot zu schnell ---------- */
const LBAND=(()=>{const N=40,g=new THREE.BufferGeometry(),pos=new Float32Array(N*6),col=new Float32Array(N*8),ix=[];for(let i=1;i<N;i++)ix.push(2*i-2,2*i-1,2*i,2*i,2*i-1,2*i+1);g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,4));g.setIndex(ix);
 const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-7,polygonOffsetUnits:-34}));m.frustumCulled=false;m.renderOrder=2;m.visible=false;SZ.add(m);
 return{m,zeig(){const F=SP.F,an=HELF.streif()&&HELF.W.linie&&SP.z!='menu'&&SP.z!='ziel'&&!F.fertig&&!FUSS.an;m.visible=an;if(!an)return;LINE.bau();const K=SP.T.kurs,s0=F.s_||0,v=F.tempo(),a0=Math.floor(s0/3)*3;for(let i=0;i<N;i++){const s=a0+3+i*3,S=Math.min(s,ZIEL),x=LINE.x(S),b=.24,A=K.pkt(S,x-b,.06),B=K.pkt(S,x+b,.06),d=s-s0,
   /* bis dorthin kann er noch bremsen */ab=Math.sqrt(Math.max(0,v*v-2*3.2*d))-LINE.vmax(S,F.S),r=sm(-1.5,1.5,ab),q=sm(1.5,4.5,ab),al=s>ZIEL?0:sm(1.5,9,d)*(1-sm(70,118,d))*.85;pos.set(A,i*6);pos.set(B,i*6+3);const c=[mix(mix(.03,.95,r),.85,q),mix(mix(.55,.55,r),.03,q),mix(mix(.16,.02,r),.03,q),al];col.set(c,i*8);col.set(c,i*8+4)}g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true}}})();
