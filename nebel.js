/* ---------- Nebel am Arlberg: was noch niemand befahren hat, liegt darunter ----------
   Raster mit 52 m je Feld ueber der ganzen Karte. Wer irgendwo faehrt, geht oder Lift faehrt, deckt einen schmalen Streifen auf,
   eine geschaffte Mission einen ganzen Bergteil. Der Nebel liegt im Bild (licht.js, mEnd), auf der kleinen und auf der grossen Karte.
   Solange nicht alles offen ist: kein Absetzen mit dem Heli, Startplaetze und Touren nur dort, wo der Nebel weg ist. Gilt nur am Arlberg */
const NEBEL=(()=>{const G=8,N=416,MP=6.4989,OA=768,ST=[[1608,1403],[1673,1744],[1907,1487],[1439,1493],[1499,1361],[1483,1316],[1925,1685],[1054,1936],[960,565],[326,353],[200,147],[319,86],[669,1022],[419,995],[1127,1101],[1163,1251]],ERST=9;
let A=new Uint8Array(N*N),D=null,T=null,tex=null,B=null,Bg=null,aus=speich.lies('nebelaus',false)===true,merk=0,neu=false,stand=0,lx=1e9,ly=1e9,welle=null,film_=0,anteil=0,frei=0,orte_=new Set(speich.lies('nebelorte',[]));
/* Rasterfeld einer Stelle: Pixel der Karte oder Meter im Spiel */
const fk=(a,b)=>[(a+OA)/G,(b+OA)/G],fm=(x,y)=>{const[NX,NY,OX,OY,mp]=T.raster;return[(x/mp+OX)/G,(OY-y/mp)/G]};
const speichere=()=>{let s='';for(let i=0;i<A.length;i+=8){let b=0;for(let k=0;k<8;k++)b|=(A[i+k]?1:0)<<k;s+=String.fromCharCode(b)}speich.setz('nebel',btoa(s));merk=0},
 lade=()=>{try{const s=atob(speich.lies('nebel',''));if(s.length==N*N/8){for(let i=0;i<s.length;i++)for(let k=0;k<8;k++)A[i*8+k]=s.charCodeAt(i)>>k&1;return}}catch(e){}A.fill(0);kreis(...fk(...[326,353]),9)};
/* einen Kreis aufdecken, r in Feldern */
function kreis(u,v,r){let n=0;for(let i=Math.max(1,Math.floor(v-r));i<=Math.min(N-2,v+r);i++)for(let j=Math.max(1,Math.floor(u-r));j<=Math.min(N-2,u+r);j++)if(!A[i*N+j]&&(j+.5-u)**2+(i+.5-v)**2<=r*r){A[i*N+j]=1;n++}if(n){neu=true;stand++;merk||=1}return n}
/* weicher Rand, Hoehe des Gelaendes in 8-m-Stufen */
const male=()=>{if(!D)return;const w=(i,j)=>A[i*N+j];let s=0;for(let i=1;i<N-1;i++)for(let j=1;j<N-1;j++){const k=i*N+j;D[k*4]=(w(i,j)*4+(w(i-1,j)+w(i+1,j)+w(i,j-1)+w(i,j+1))*2+w(i-1,j-1)+w(i-1,j+1)+w(i+1,j-1)+w(i+1,j+1))*255/16;if(A[k]&&D[k*4+2])s++}tex.needsUpdate=true;anteil=frei?s/frei:0;
 const im=Bg.createImageData(N,N);for(let k=0;k<N*N;k++){const i=k/N|0,j=k%N,h=(feld(j/9,i/9)+feld(j/3.3+7,i/3.3))*9;im.data[k*4]=188+h;im.data[k*4+1]=202+h;im.data[k*4+2]=217+h;im.data[k*4+3]=255-Math.min(255,D[k*4]*1.15)}Bg.putImageData(im,0,0);AUS.neu=true};
const bau=()=>{T=SP.T;const[NX,NY]=T.raster;D=new Uint8Array(N*N*4);frei=0;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const k=(i*N+j)*4;let h=0;for(const[a,b]of[[1,1],[5,1],[1,5],[5,5]])h+=T.H[(i*G+b)*NX+j*G+a]/4;D[k+1]=cl((h-1000)/8,0,255);const x=T.wx(j*G+4-OA),y=T.wy(i*G+4-OA);if(!T.wand([x,y,0])){D[k+2]=1;frei++}D[k+3]=255}
 tex?.dispose();tex=new THREE.DataTexture(D,N,N);tex.magFilter=tex.minFilter=THREE.LinearFilter;U.nebT.value=tex;/* Texturort: x nach rechts, y der Karte nach unten */U.nebQ.value.set(T.raster[2]*T.raster[4],T.raster[3]*T.raster[4],1/(N*G*T.raster[4]),0);if(!B){B=document.createElement('canvas');B.width=B.height=N;Bg=B.getContext('2d')}male();neu=false};
const U=BILD.nebel,an=()=>SP.berg=='arl'&&!aus&&!!T&&SP.T==T;
const R={kreis:(a,b,m)=>kreis(...fk(a,b),m/MP/G),stand:()=>stand,anteil:()=>anteil,get aus(){return aus},an,
 /* liegt die Stelle noch im Nebel? */zu(x,y){if(!an())return false;const[u,v]=fm(x,y),k=(v|0)*N+(u|0);return!(A[k]>0)},
 karteZu:(a,b)=>{if(aus)return false;const[u,v]=fk(a,b);return!A[(v|0)*N+(u|0)]},
 schalte(w){aus=w;speich.setz('nebelaus',w);stand++;AUS.neu=true;platz();window.HAUS?.zeig()},
 /* alles offen? Erst dann fliegt der Heli */heli:()=>aus||SP.berg!='arl'||!!window.GESCHICHTE?.alles(),
 /* von einer Stelle aus weich aufdecken: Kreise [Karte x, y, Meter] wachsen in t Sekunden */
 hebe(K,t=5){welle={K,t:0,d:t}},
 fertig(){if(!welle)return;for(const[a,b,m]of welle.K)R.kreis(a,b,m);welle=null;speichere()},
 leer(){A.fill(0);kreis(...fk(326,353),9);orte_.clear();speich.setz('nebelorte',[]);speichere();stand++;neu=true;platz()},
 /* fuer den Spielstand als Text: jede Zeile gegen die darueber, dann nur die Laengen gleicher Stuecke, je ein halbes Byte. 15 heisst laenger, dann folgen Stellen zu 8 */
 pack(){const H=[];let s='',v=0,n=0;const f=()=>{let x=n;if(x<15){H.push(x);return}H.push(15);x-=15;while(x>7){H.push(x&7|8);x>>=3}H.push(x)};for(let i=0;i<N*N;i++){const q=(A[i]?1:0)^(i>=N&&A[i-N]?1:0);if(q==v)n++;else{f();v=q;n=1}}f();for(let i=0;i<H.length;i+=2)s+=String.fromCharCode(H[i]|(H[i+1]||0)<<4);return{k:btoa(s),o:[...orte_]}},
 /* dazulegen: was hier schon offen ist, bleibt offen */
 dazu(d){if(!d||typeof d!='object')return;if(Array.isArray(d.o)){for(const n of d.o.slice(0,600))if(typeof n=='string'&&n&&n.length<60)orte_.add(n);speich.setz('nebelorte',[...orte_])}
  if(typeof d.k!='string'||d.k.length>6e4)return;let s;try{s=atob(d.k)}catch(e){return}const X=new Uint8Array(N*N);let i=0,v=0,n=0,h=-1;for(let k=0;k<s.length*2&&i<N*N;k++){const b=s.charCodeAt(k>>1)>>(k&1?4:0)&15;if(h<0&&b==15){n=15;h=0;continue}if(h<0)n=b;else{n+=(b&7)<<h;h+=3;if(b>7){if(h>18)return;continue}}if(i+n>N*N)return;if(v)X.fill(1,i,i+n);i+=n;v^=1;h=-1}if(i!=N*N)return;
  let z=0;for(let i=0;i<N*N;i++){if(i>=N)X[i]^=X[i-N];if(X[i]&&!A[i]){A[i]=1;z++}}if(z){speichere();stand++;neu=true}platz()},
 /* auf die flache Karte beim Aussetzen legen */
 male(g){if(!an()||AUS.d<0)return;const m=T.raster[4],x=T.wx(-OA),y=T.wy(-OA),b=N*G*m/AUS.m;g.imageSmoothingQuality='high';g.drawImage(B,AUS.sx(x),AUS.sy(y),b,b)},
 takt(dt){if(SP.berg!='arl'||!SP.T?.raster){U.nebA.value=0;return}if(T!=SP.T)bau();
  if(welle){welle.t+=dt;const f=cl(welle.t/welle.d,0,1),s=f*f*(3-2*f);for(const[a,b,m]of welle.K)kreis(...fk(a,b),Math.max(.1,m*s/MP/G));if(f>=1){welle=null;merk=9}}
  const p=SP.F?.p;if(p&&SP.z=='faehrt'&&Math.hypot(p[0]-lx,p[1]-ly)>18){lx=p[0];ly=p[1];kreis(...fm(...p),(window.GESCHICHTE?.laeuft?230:110)/MP/G);ort()}
  if(neu){neu=false;male()}if(merk&&(merk+=dt)>6&&SP.z!='faehrt'||merk>25)speichere()},
 /* im Vorfilm ist die Sicht frei */vorfilm(){film_=4},
 vorBild(C){if(film_>0){film_--;U.nebA.value=0;return}const w=an()&&!window.EINK?.offen&&!window.LADEN?.offen;U.nebA.value=w?1:0;if(!w)return;U.nebM.value.copy(C.matrixWorld);U.nebN.value.set(AUS.offen&&RAUM.an?0:70,AUS.offen&&RAUM.an?1:300);const c=U.nebF.value.copy(SZ.fog.color);if(!SP.nacht)c.lerp(new THREE.Color('#ffffff'),.35).multiplyScalar(.92);U.nebZ.value=performance.now()/1000%5000}};
/* Neue Orte melden und ein kleines Finderlohn geben */
function ort(){if(aus||!SP.F||LIFT.l)return;const n=SP.T.ort_name();if(!n||n=='Arlberg'||orte_.has(n))return;orte_.add(n);speich.setz('nebelorte',[...orte_]);if(SP.F.t<2||window.GESCHICHTE?.laeuft)return;BOERSE.dazu(20);if(!(SP.rufT>0))ruf(n+' entdeckt','+20 €')}
lade();
/* ---- Startplaetze: im Nebel gesperrt ---- */
const zu_=i=>wB=='arl'&&!aus&&R.karteZu(...ST[i]);
function platz(){for(const b of $('orte').querySelectorAll('[data-o]')){const z=zu_(+b.dataset.o);b.disabled=z;b.style.opacity=z?.5:'';b.lastElementChild.textContent=z?'noch im Nebel':ORTE[wB][+b.dataset.o]?.[1]||''}const k=$('orte').querySelector('.karte small');if(k)k.textContent=R.sperre()?'erst ansehen, der Heli fliegt am Ende der Geschichte':'jede Stelle im Gelände';
 if(wB=='arl'&&zu_(wT)&&!aufKarte()&&SP.z=='menu'){wT=ERST;if(SP.T?.waehl&&SP.F&&SP.berg==wB){SP.T.waehl(wT);neustart()}}}
R.sperre=()=>wB=='arl'&&!aus&&!window.GESCHICHTE?.alles();
{const o=orte;orte=function(){o();platz()};const s=starte;starte=function(i){const n=ORTE[wB].length,r=i<wT?-1:1;i=(i+n)%n;for(let k=0;k<n&&zu_(i);k++)i=(i+r+n)%n;s(i)}}
/* ---- Karte: gesperrte Ziele weglassen, Absetzen erst mit dem Heli ---- */
{const mo=AUS.modus;/* ohne Nachbearbeitung gibt es den Nebel nur auf der flachen Karte */AUS.modus=function(d){return mo.call(this,d&&!(GRAFIK.stufe<2&&an()))};const z=AUS.ziele,k=AUS.knoepfe,l=AUS.los,t=AUS.text;let m=null,ms=-1,mz=null;
 AUS.ziele=function(){const Z=z.call(this);if(!an()||SP.berg!='arl')return Z;if(ms!=stand||mz!=Z){ms=stand;mz=Z;m=Z.filter(q=>!R.zu(q.x,q.y))}return m};
 AUS.knoepfe=function(){k.call(this);const s=R.sperre()&&SP.berg=='arl';$('aLos').style.opacity=s?.55:'';if(s){$('aZw').hidden=true;$('aLos').textContent='Heli gesperrt'}};
 AUS.los=function(tat){if(R.sperre()&&SP.berg=='arl'&&!(window.TOUR&&(TOUR.plan||TOUR.intern))){$('aI').textContent='Der Heli fliegt erst, wenn die ganze Geschichte erzählt ist. Oder du schaltest in der Pause alles frei.';return}return l.call(this,tat)}}
if(window.TOUR){const s=TOUR.starte;TOUR.starte=function(...a){const p=this.R&&TWEG.an(this.R,0,0);if(p&&R.zu(p[0],p[1])){$('tI').textContent='Der Ausgangspunkt liegt noch im Nebel. Starte dort, wo die Karte schon offen ist.';return}window.GESCHICHTE?.aus();return s.apply(this,a)}}
/* kleine Karte: Nebel ueber den Ausschnitt */
{const z=KARTE.zeig;KARTE.zeig=function(dt){const vor=this.t-dt;z.call(this,dt);if(vor>0||!an()||!SP.T.karte)return;const e=$('karte'),g=e.getContext('2d'),[x,y]=T.kartenOrt(SP.F.p[0],SP.F.p[1]);if(this.gross)g.drawImage(B,0,0,e.width,e.height);else{const w=125/G;g.drawImage(B,x*N-w/2,y*N-w/2,w,w,0,0,e.width,e.height)}}}
/* einfache Grafik hat keine Nachbearbeitung: dort zieht der gewoehnliche Dunst naeher, wenn es ins Unbekannte geht */
{let f=1;const h=HILFE.zeig;HILFE.zeig=function(dt){h.call(this,dt);R.takt(dt);if(GRAFIK.stufe<2&&SP.fogA&&!AUS.offen){let z=0;if(an()&&SP.F&&SP.lauf){const p=SP.F.p,w=Math.atan2(KA.matrixWorld.elements[8],KA.matrixWorld.elements[9])+Math.PI;for(const d of[200,450,900])if(R.zu(p[0]+Math.sin(w)*d,p[1]+Math.cos(w)*d))z++}f+=((z?1-z/3*.97:1)-f)*Math.min(1,dt*1.2);SZ.fog.near=SP.fogA[0]*f+30*(1-f);SZ.fog.far=SP.fogA[1]*f+420*(1-f)}}}
{const a=HAUS.auf;HAUS.auf=function(s){if(s=='start')platz();return a.call(this,s)}}
addEventListener('pagehide',()=>{if(merk)speichere()});
window.NEBEL=R;return R})();
