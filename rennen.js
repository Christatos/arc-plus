/* Ausruestung fuer den Rennfahrer: Rennanzuege, Koerperbau, Helme, Brillen, Schuhe, Ski-Designs. Gleiche Schnittstelle wie AUSR, damit die Umkleide beides kann.
   Marken wie dort erfunden: NORDKAR Anzuege, GUPF Helme, FÖHNBLICK Brillen, HARSCH Ski und Schuhe */
const RENN=(()=>{const X=AUSR;
const outfit=[
 {n:'Nordkar Firn',t:'einfarbig, Seite abgesetzt',m:0,A:'#c8202b',B:'#141c2c',C:'#f4f6f8',D:'#141c2c',T:'#ffffff',H:['#1a1d23','#c8202b']},
 {n:'Nordkar Schwung',t:'Bogen von der Schulter ins Bein',m:1,A:'#123c8c',B:'#e8eef5',C:'#ff7a1a',D:'#0a1a3c',T:'#ffffff',H:['#0a1a3c','#ff7a1a']},
 {n:'Nordkar Keil',t:'Farbblöcke mit Spitze',m:2,A:'#f2f4f6',B:'#d3222e',C:'#1a1d23',D:'#1a1d23',T:'#d3222e',H:['#1a1d23','#f2f4f6']},
 {n:'Nordkar Höhenlinie',t:'feine Höhenlinien',m:3,A:'#0f3f46',B:'#7fe0cf',C:'#e9f7f3',D:'#08262b',T:'#e9f7f3',H:['#08262b','#7fe0cf']},
 {n:'Nordkar Föhnsturm',t:'Verlauf in Punkten',m:4,A:'#f7b51d',B:'#d8302a',C:'#2a0d1c',D:'#2a0d1c',T:'#2a0d1c',H:['#2a0d1c','#f7b51d']},
 {n:'Nordkar Splitter',t:'Eissplitter in drei Farben',m:5,A:'#1c2333',B:'#3f7fe0',C:'#bfe4ff',D:'#11151f',T:'#ffffff',H:['#11151f','#3f7fe0']},
 {n:'Nordkar Zwei Seiten',t:'links und rechts verschieden',m:6,A:'#15181f',B:'#d7ff3e',C:'#ffffff',D:'#15181f',T:'#ffffff',H:['#15181f','#d7ff3e']},
 {n:'Nordkar 1974',t:'Querstreifen wie früher',m:7,A:'#1f4fae',B:'#ffffff',C:'#d3222e',D:'#17316b',T:'#ffffff',H:['#5a3420','#1f4fae']}];
const bau=[
 {n:'Technik',t:'schlank und drahtig',w:{sch:42,bru:38,tai:34,arm:38,hue:42,sen:46,wad:46}},
 {n:'Allround',t:'ausgewogen',w:{sch:50,bru:50,tai:50,arm:50,hue:50,sen:50,wad:50}},
 {n:'Speed',t:'kräftige Beine und Hüfte',w:{sch:62,bru:62,tai:60,arm:58,hue:70,sen:80,wad:72}},
 {n:'Kraft',t:'breite Schultern, viel Muskeln',w:{sch:88,bru:86,tai:52,arm:88,hue:62,sen:86,wad:80}},
 {n:'Leicht',t:'jung und schmal',w:{sch:22,bru:22,tai:24,arm:18,hue:26,sen:20,wad:24}},
 {n:'Gemütlich',t:'mit Bauch',w:{sch:52,bru:64,tai:100,arm:58,hue:80,sen:64,wad:56}}];
const REGLER=[['sch','Schultern'],['bru','Brust und Rücken'],['tai','Bauch'],['arm','Arme'],['hue','Hüfte'],['sen','Oberschenkel'],['wad','Waden']];
const helm=[
 {n:'Gupf Tor, Weiß',t:'Mittelstreifen',m:1,a:'#f2f4f6',b:'#c8202b',c:'#15191f',r:.25},{n:'Gupf Tor, Schwarz',t:'Mittelstreifen',m:1,a:'#15181f',b:'#d79a12',c:'#d79a12',r:.3},{n:'Gupf Tor, Blau',t:'Seiten abgesetzt',m:2,a:'#1b4fa6',b:'#f2f4f6',c:'#ff7a1a',r:.25},
 {n:'Gupf Tor, Zacken',t:'Bergkette rundum',m:3,a:'#dfe9f2',b:'#1c2f5e',c:'#e2572c',r:.3},{n:'Gupf Tor, Splitter',t:'Eissplitter',m:4,a:'#1c2333',b:'#3f7fe0',c:'#bfe4ff',r:.22},{n:'Gupf Tor, Matt',t:'einfarbig, matt',m:0,a:'#2b2f36',b:'#2b2f36',c:'#d7ff3e',r:.8}];
const schuh=[{n:'Harsch 150, Rot',t:'Rennschuh',a:'#c8202b',b:'#dfe3e8',c:'#1a1d22'},{n:'Harsch 150, Weiß',t:'Rennschuh',a:'#eef0f2',b:'#1a1d22',c:'#8d949d'},{n:'Harsch 150, Schwarz',t:'Rennschuh',a:'#1a1c20',b:'#d79a12',c:'#2a2d33'},{n:'Harsch 150, Blau',t:'Rennschuh',a:'#1b4fa6',b:'#f2f4f6',c:'#15181d'},{n:'Harsch 150, Signal',t:'Rennschuh',a:'#ff6a1a',b:'#1a1c20',c:'#f2f4f6'}];
const ski=[{n:'Harsch Werk, Rot',t:'Spitze abgesetzt',d:0,a:'#d3222e',b:'#f4f6f8',c:'#ffffff',s1:'#c9d0d8'},{n:'Harsch Werk, Weiß',t:'Längsstreifen',d:1,a:'#eef1f4',b:'#c8202b',c:'#15181d',s1:'#eef1f4'},{n:'Harsch Werk, Blau',t:'Keile',d:2,a:'#1d57b8',b:'#9fd0ff',c:'#ffffff',s1:'#1d57b8'},
 {n:'Harsch Werk, Gelb',t:'Blöcke',d:3,a:'#f0b81c',b:'#15181d',c:'#15181d',s1:'#e0a019'},{n:'Harsch Werk, Schwarz',t:'Längsstreifen',d:1,a:'#15171b',b:'#d7ff3e',c:'#ffffff',s1:'#d7ff3e'},{n:'Harsch Werk, Petrol',t:'Keile',d:2,a:'#0f5a5e',b:'#ff7a1a',c:'#f4efe4',s1:'#ff7a1a'}];
const nr=['Ohne','1','3','7','11','23','34','46','57','88'].map(n=>({n}));
for(const o of outfit)[o.Ha,o.Hb]=o.H;
const NAMEN={outfit:'Anzug',bau:'Körperbau',helm:'Helm',brille:'Brille',schuh:'Schuhe',ski:'Ski'},TEILE={outfit,bau,helm,brille:X.TEILE.brille,schuh,ski},ZUSATZ={outfit:{k:'nr',n:'Startnummer',l:nr}},STD={outfit:0,bau:1,helm:0,brille:0,schuh:0,ski:0,nr:0},LISTE={...TEILE,nr};
const ZONEN={outfit:x=>[['A',x.m==4?'Oben':x.m==6?'Links':'Anzug'],['B',['Seite','Bogen','Spitze','Linien','Unten','Splitter','Rechts','Streifen'][x.m]],['C',['Naht','Kante','Mitte','Linien 2','Punkte','Splitter 2','Mittelnaht','Streifen 2'][x.m]],['D','Bündchen'],['T','Schrift'],['Ha','Handschuh'],['Hb','Handfläche']],bau:()=>[],helm:x=>[['a','Schale'],...(x.m?[['b','Muster']]:[]),['c','Kante']],brille:X.ZONEN.brille,schuh:()=>[['a','Schale'],['b','Schnallen'],['c','Schaft']],ski:()=>[['a','Deckblatt'],['b','Muster'],['c','Schrift'],['s1','Stöcke']]};
const FARB=X.FARB,FK=(k,w)=>'r_'+k+w[k],farbig=(k,w,F)=>{const x={...TEILE[k][w[k]]},e=F?.[FK(k,w)];for(const[z]of ZONEN[k](x))if(e&&FARB.test(e[z]))x[z]=e[z];if(e?.g&&k=='brille'){const c=new THREE.Color(x.g),h={};c.getHSL(h);x.g2='#'+c.setHSL((h.h+.09)%1,Math.min(1,h.s*1.05),Math.min(.85,h.l+.22)).getHexString()}return x};
const pruef=w=>{const o={...STD,k:{}};for(const k in STD){const x=w?.[k];if(Number.isInteger(x)&&x>=0&&x<LISTE[k].length)o[k]=x}for(const[k]of REGLER){const x=w?.k?.[k];o.k[k]=Number.isFinite(x)?cl(x,0,100):bau[o.bau].w[k]}/* Breite der Skistellung: 50 wie bisher */o.br=Number.isFinite(w?.br)?cl(w.br,0,100):50;/* Fahrstil, siehe stil.js */const st=typeof STIL=='undefined'?null:STIL.sauber(w?.st);if(st)o.st=st;return o};
/* ---------- Koerperbau ----------
   Jeder Punkt wird quer zu seinen Knochen skaliert, an den Gelenken laeuft die Aenderung aus. st: derselbe Punkt an einem gerade stehenden Fahrer, darauf liegen die Muster */
const gl=(x,m,b)=>Math.exp(-(((x-m)/b)**2)),inv=(F,p)=>{const d=sub(p,F[3]);return[dot(d,F[0]),dot(d,F[1]),dot(d,F[2])]},aus=(F,q)=>add(F[3],add(add(mul(F[0],q[0]),mul(F[1],q[1])),mul(F[2],q[2])));
/* Wirkung aufs Fahren. Mitte aller Regler (Allround, 82 kg) laesst die Werte des Ski unveraendert.
   Schwer: die Luft bremst im Verhaeltnis weniger, er gleitet besser, dreht aber traeger und kommt haerter auf. Beine halten Kante und Landung, Arme und Schultern schieben an */
const masse=k=>{const v=r=>{const x=(k[r]-50)/50;return x>0?x:x*.5};return 82+4*v('sch')+6*v('bru')+11*v('tai')+4*v('arm')+5*v('hue')+8*v('sen')+3*v('wad')};
const wirkung=k=>{const v=r=>(k[r]-50)/50,m=masse(k)/82,bein=.7*v('sen')+.3*v('wad'),arm=.6*v('arm')+.25*v('sch')+.15*v('bru'),bauch=Math.max(0,v('tai'));return{m,luft:m**-.52*(1+.03*v('sch')+.03*bauch),reib:m**-.14,wend:m**-.85*(1+.04*bein)*(1-.03*bauch),ruhe:1+.10*bein+.14*(m-1),lage:3*bein-1.5*bauch,land:(1+.16*bein)*m**-.35,sink:m**.4,schub:(1+.24*arm+.05*bein)/m**.8}};
const werte=(S,k)=>{const w=wirkung(k);return{...S,luft:S.luft*w.luft,reib:S.reib*w.reib,wend:S.wend*w.wend,ruhe:S.ruhe*w.ruhe,lage:S.lage+w.lage,land:S.land*w.land,sink:S.sink*w.sink,schub:w.schub}};
/* Der Anzug spannt ueber Mulden, statt ihnen zu folgen: an Gesaess, Schritt und Leiste wird das Netz aussen aufgefuellt und bekommt etwas Luft,
   im Schritt, am Bauch und an der Brust werden kleine Formen geglaettet. st: Lage am stehenden Fahrer */
const spannen=function*(g,st){const n=g.attributes.position.count,o=g.attributes.position.array,I=g.index.array,M=new Map(),id=new Uint32Array(n),p=[],q=[];for(let i=0;i<n;i++){const k=o[i*3].toFixed(4)+'_'+o[i*3+1].toFixed(4)+'_'+o[i*3+2].toFixed(4);let a=M.get(k);if(a===undefined){a=p.length;M.set(k,a);p.push([o[i*3],o[i*3+1],o[i*3+2]]);q.push(st.subarray(i*4,i*4+4))}id[i]=a}
 const m=p.length,N=Array.from({length:m},()=>new Set()),T=[];for(let i=0;i<I.length;i+=3){const a=id[I[i]],b=id[I[i+1]],c=id[I[i+2]];if(a==b||b==c||a==c)continue;T.push([a,b,c]);N[a].add(b).add(c);N[b].add(a).add(c);N[c].add(a).add(b)}const nb=N.map(x=>[...x]),mit=i=>{const a=[0,0,0],L=nb[i];for(const j of L)for(let k=0;k<3;k++)a[k]+=p[j][k];return L.length?mul(a,1/L.length):p[i]};
 const norm=()=>{const V=p.map(()=>[0,0,0]);for(const[a,b,c]of T){const w=crs(sub(p[b],p[a]),sub(p[c],p[a]));for(const i of[a,b,c])V[i]=add(V[i],w)}return V.map(v=>nrm(v))};
 const rumpf=q.map(s=>1-sm(.15,.5,s[3])),gl_=(x,b)=>Math.exp(-((x/b)**2)),
 /* fein: hier darf auch weggenommen werden */fein=q.map((s,i)=>rumpf[i]*Math.max(gl_(s[0],.075)*sm(.68,.74,s[2])*sm(.98,.90,s[2]),s[1]>0?sm(.92,1.0,s[2])*sm(1.48,1.40,s[2]):0)),
 /* fuell: hier spannt der Stoff */fuell=q.map((s,i)=>rumpf[i]*sm(.62,.74,s[2])*Math.max(sm(1.20,1.06,s[2]),.55*sm(.0,.05,s[1])*sm(1.46,1.38,s[2]))),
 F=[...fein.keys()].filter(i=>fein[i]>.02),U=[...fuell.keys()].filter(i=>fuell[i]>.02),p0=p.map(x=>x.slice());
 yield;for(let d=0;d<70;d++)for(const f of[.6,-.32]){yield;const A=F.map(mit);F.forEach((i,k)=>p[i]=add(p[i],mul(sub(A[k],p[i]),f*fein[i])))}
 yield;{/* kleine Erhebungen an Brust und Bauch glaetten: gewichtetes Mittel im Umkreis nach Flaeche, zweimal, damit die grosse Form bleibt */const fl=new Float32Array(m);for(const[a,b,c]of T){const w=len(crs(sub(p[b],p[a]),sub(p[c],p[a])));fl[a]+=w;fl[b]+=w;fl[c]+=w}const V=norm(),R=.055,s2=2*.024**2,W=q.map((s,i)=>s[1]>-.02?rumpf[i]*sm(.90,.98,s[2])*sm(1.48,1.41,s[2]):0),A=[...W.keys()].filter(i=>W[i]>.01),B=[...rumpf.keys()].filter(i=>rumpf[i]>.01&&q[i][2]>.8&&q[i][2]<1.6),G=new Map(),ks=(x,y,z)=>x+','+y+','+z,zl=v=>Math.floor(v/R);for(const i of B){const k=ks(...p[i].map(zl));G.has(k)?G.get(k).push(i):G.set(k,[i])}
 yield;const L=A.map(i=>{const c=p[i].map(zl),n_=[],g_=[];let su=0;for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++)for(const j of G.get(ks(c[0]+x,c[1]+y,c[2]+z))||[]){const d=sub(p[j],p[i]),r2=dot(d,d);if(r2>R*R||dot(V[i],V[j])<.2)continue;const w=fl[j]*Math.exp(-r2/s2);n_.push(j);g_.push(w);su+=w}return[n_,g_.map(x=>x/su)]}),mi=P=>A.map((i,k)=>{const[n_,g_]=L[k];let a=[0,0,0];for(let j=0;j<n_.length;j++){const x=P[n_[j]],w=g_[j];a[0]+=x[0]*w;a[1]+=x[1]*w;a[2]+=x[2]*w}return a}),g1=mi(p),P2=p.slice();A.forEach((i,k)=>P2[i]=g1[k]);const g2=mi(P2);A.forEach((i,k)=>{const z=add(p[i],mul(sub(sub(mul(g1[k],2),g2[k]),p[i]),W[i])),h=dot(sub(z,p[i]),V[i]);p[i]=add(p[i],mul(V[i],h))})}
 for(let d=0;d<6;d++){const V=norm();for(let e=0;e<45;e++){yield;const A=U.map(mit);U.forEach((i,k)=>{const v=sub(A[k],p[i]),h=dot(v,V[i]),t=sub(v,mul(V[i],h));p[i]=add(p[i],add(mul(V[i],(h>0?.9:.07)*h*fuell[i]),mul(t,.02*fuell[i])));const w=sub(p[i],p0[i]),l=len(w),x=.042*fuell[i]+.004;if(l>x)p[i]=add(p0[i],mul(w,x/l))})}}
 /* etwas Luft */{const V=norm();for(const i of U)p[i]=add(p[i],mul(V[i],.005*fuell[i]*sm(1.12,1.0,q[i][2])))}
 const a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set(p[id[i]],i*3);const G=g.clone();G.setAttribute('position',new THREE.BufferAttribute(a,3));
 yield;/* Seitennaht: am Uebergang vom Rumpf zum Bein laeuft sie im Bogen statt im Knick */{const z=g.attributes.zone,L=new Float32Array(n*4);for(let i=0;i<n;i++)for(let j=0;j<4;j++)L[i*4+j]=z.getComponent(i,j);let x=new Float32Array(m);for(let i=0;i<n;i++)x[id[i]]=L[i*4];const w=q.map((s,i)=>rumpf[i]*sm(.78,.86,s[2])*sm(1.08,.98,s[2])),B=[...w.keys()].filter(i=>w[i]>.01);for(let d=0;d<26;d++){const y=x.slice();for(const i of B){let a=0;for(const j of nb[i])a+=x[j];y[i]+=w[i]*.8*(a/nb[i].length-x[i])}x=y}for(let i=0;i<n;i++)L[i*4]=x[id[i]];G.setAttribute('zone',new THREE.BufferAttribute(L,4))}
 return G};
let GRUND=null;const grund_=function*(){if(GRUND)return GRUND;let g=koerperGeo('renn');const R=knochen(gelenke(ruheHaltung(),{feder:0})),h=new Array(47).fill(0);h[2]=1;h[3]=h[7]=h[11]=1;h[15]=-.12;h[18]=.12;for(const[j,s]of[[0,-1],[3,1]]){h[23+j]=s*.05;h[24+j]=1;h[29+j]=s*.2;h[31+j]=-.46;h[36+j]=-1;h[43+j]=-1}
 const S=knochen(gelenke(h,{feder:0}));let p=g.attributes.position.array;const I=g.attributes.skinIndex.array,W=g.attributes.skinWeight,n=g.attributes.position.count,st=new Float32Array(n*4),loc=new Float32Array(n*12);
 for(let d=0;d<2;d++){if(d){g=yield*spannen(g,st);p=g.attributes.position.array}for(let i=0;i<n;i++){if(!(i&1023))yield;const q=[p[i*3],p[i*3+1],p[i*3+2]];let s=[0,0,0],a=0,su=0;for(let j=0;j<4;j++){const w=W.getComponent(i,j),b=I[i*4+j];if(!w)continue;const l=inv(R[b],q);loc.set(l,i*12+j*3);s=add(s,mul(aus(S[b],l),w));su+=w;if(b>=10)a+=w}st.set([s[0]/su,s[1]/su,s[2]/su,a/su],i*4)}}return GRUND={g,R,S,st,loc,n}},grund=()=>GRUND||laufG(grund_());
/* Lage aller Punkte fuer diese Regler */function form(k){const G=grund(),{g:g0,R,st,loc,n}=G,I=g0.attributes.skinIndex.array,W=g0.attributes.skinWeight,o=new Float32Array(n*3),v=r=>(k[r]-50)/50,sch=v('sch')*(v('sch')<0?.6:1),bru=v('bru'),tai=v('tai'),arm=v('arm')*(v('arm')<0?.5:1),hue=v('hue'),sen=v('sen'),wad=v('wad'),pl=x=>x>0?x:x*.5;
 for(let i=0;i<n;i++){const zs=st[i*4+2],ys=st[i*4+1];let q=[0,0,0],su=0;for(let j=0;j<4;j++){const w=W.getComponent(i,j);if(!w)continue;const b=I[i*4+j],F=R[b];let x=loc[i*12+j*3],y=loc[i*12+j*3+1];const z=loc[i*12+j*3+2];let a=1,c=1;
   if(b<5){const h=gl(zs,.98,.12),t=gl(zs,1.17,.11),br=gl(zs,1.40,.12);a=1+pl(hue)*.2*h+tai*(tai>0?.20:.15)*t+bru*.18*br+sch*.14*gl(zs,1.52,.08);c=1+pl(hue)*(ys<0?.27:.06)*h+tai*(tai>0?(ys>0?.55:.12):.13)*t+bru*(ys>0?.32:.26)*br;if(tai>.4&&ys>0)c+=(tai-.4)*.45*gl(zs,1.09,.08)}
   else if(b==6||b==7){const t=cl(-z/KP.LTH,-.2,1);a=1+pl(sen)*.40*gl(t,.42,.34)+hue*.07*gl(t,.05,.2);c=1+pl(sen)*(y>0?.50:.36)*gl(t,.45,.34)+hue*(y<0?.14:.03)*gl(t,.02,.2)}
   else if(b==8||b==9){const t=-z/KP.LSH,m=pl(wad)*gl(t,.30,.17);a=1+.36*m;c=1+(y<0?.54:.08)*m}
   else if(b==10||b==11){const t=-z/KP.LUA;a=1+arm*.40*gl(t,.55,.3)+sch*.48*gl(t,.12,.24);c=1+arm*(y>0?.52:.44)*gl(t,.55,.3)+sch*.38*gl(t,.12,.24)}
   else if(b>11){const t=-z/KP.LFA;a=c=1+arm*.32*gl(t,.28,.28)}
   q=add(q,mul(aus(F,[x*a,y*c,z]),w));su+=w}o.set(mul(q,1/su),i*3)}return o}
let KG=null;function geo(k){const key=REGLER.map(([r])=>Math.round(k[r])).join();if(KG?.key==key)return KG.g;KG?.g.weg();const{g:g0,st,n}=grund(),o=form(k);
 const g=new THREE.BufferGeometry();g.setAttribute('zone',g0.attributes.zone);{const G_=grund();if(!G_.ws){const I=g0.attributes.skinIndex.array.slice(),W=g0.attributes.skinWeight.array.slice();weichSchulter(I,W,g0.attributes.position.array,g0.index.array);G_.ws=[new THREE.BufferAttribute(I,4),new THREE.BufferAttribute(W,4,g0.attributes.skinWeight.normalized)]}g.setAttribute('skinIndex',G_.ws[0]);g.setAttribute('skinWeight',G_.ws[1])}g.setAttribute('position',new THREE.BufferAttribute(o,3));g.setAttribute('st',new THREE.BufferAttribute(st,4));g.setIndex(g0.index);g.computeVertexNormals();{/* Kanten der Netzteile: dort bleibt die urspruengliche Richtung */const N=g.attributes.normal,M=new Map();for(let i=0;i<n;i++){const key=g0.attributes.position.getX(i).toFixed(4)+g0.attributes.position.getY(i).toFixed(4)+g0.attributes.position.getZ(i).toFixed(4),a=M.get(key);if(a)a.push(i);else M.set(key,[i])}for(const a of M.values())if(a.length>1){let s=[0,0,0];for(const i of a)s=add(s,[N.getX(i),N.getY(i),N.getZ(i)]);s=nrm(s);for(const i of a)N.setXYZ(i,...s)}}
 g.weg=THREE.BufferGeometry.prototype.dispose;g.dispose=()=>{};g.bleibt=true;KG={key,g};return g}
/* ---------- Anzug ---------- */
const AA='float aa_(float d){return clamp(d/max(fwidth(d),1e-5)+.5,0.,1.);}\nfloat h2_(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n/* Dreiecke: xy Nummer, z welches der beiden, w Abstand zur Kante */\nvec4 tri_(vec2 p){p+=.33*vec2(sin(p.y*1.7),sin(p.x*1.3+1.));p.x-=p.y*.5;vec2 i=floor(p),f=fract(p);float t=step(1.,f.x+f.y);vec3 b=t>.5?vec3(1.-f.x,1.-f.y,f.x+f.y-1.):vec3(f.x,f.y,1.-f.x-f.y);return vec4(i,t,min(b.x,min(b.y,b.z)));}\n';
const ANZUG_F=AA+'uniform vec3 kA,kB,kC,kD,kT,kN;uniform sampler2D wm,nr;uniform float nu;varying vec4 vz,vt;\n';
const ANZUG_M=`if(vt.w<.3&&vt.z>1.622-.30*(vt.y-.02))discard;{vec3 s=vt.xyz;float ar=aa_(vt.w-.5),be=1.-smoothstep(.86,.90,s.z);bool vo=s.y>0.;float sx=vo?-s.x:s.x;vec3 c=kA;float li=0.;
#if MU==0
 float f=vz.x-.012;c=mix(c,kB,aa_(f));c=mix(c,kC,aa_(.0045-abs(f)));
#elif MU==1
 float f=s.z-(1.10+.85*s.x+.11*sin(s.x*9.+1.));if(ar>.5)f=(s.z-1.16)*.8;c=mix(c,kB,aa_(f+.15)*aa_(-f));c=mix(c,kC,aa_(f-.022)*aa_(.05-f));c=mix(c,kC,aa_(f+.20)*aa_(-.172-f));
 if(s.z<.62){float g=s.z-(.50+.5*s.y);c=mix(c,kB,aa_(.03-abs(g)));}
#elif MU==2
 float v=s.z-abs(s.x)*.55;if(ar>.5)v=s.z+.09;c=mix(c,kC,aa_(1.215-v));c=mix(c,kB,aa_(1.17-v));c=mix(c,kC,aa_(.93-v));float k=s.z+abs(abs(s.x)-.13)*.8;c=mix(c,kB,aa_(k-.60)*aa_(.66-k)*(1.-ar));
#elif MU==3
 float h=vn_(vec3(s.xy*3.2,s.z*2.4+2.))*.65+vn_(vec3(s.xy*7.,s.z*5.+9.))*.35,q=h*15.,d=abs(fract(q)-.5),w=fwidth(q);float l=1.-smoothstep(.07,.07+w*1.2,.5-d);float gr=mod(floor(q+.5),4.);c=mix(c,gr<.5?kC:kB,l*(gr<.5?1.:.72)*smoothstep(1.2,.4,w));
#elif MU==4
 float t=clamp((1.28-s.z)/.62,0.,1.);if(ar>.5)t=clamp((1.34-s.z)/.3,0.,1.);vec2 p=vec2(atan(s.x-sign(s.x)*.12*be*(1.-ar),s.y)*11.,s.z*62.);p.x+=.5*mod(floor(p.y),2.);vec2 q=fract(p)-.5;float r=length(q);c=mix(kA,kB,smoothstep(.25,.95,t));c=mix(c,kB,aa_(t*1.02-r-.12)*(1.-step(.8,t)));c=mix(c,kC,aa_((s.z<.8?(.8-s.z)*1.1:0.)-r)*(1.-ar));
#elif MU==5
 vec4 q=tri_(vec2(atan(s.x-sign(s.x)*.12*be*(1.-ar),s.y)*1.9,s.z*9.));float r=h2_(q.xy+q.z*17.),y_=smoothstep(.55,1.45,s.z+.1*sin(s.x*8.));c=r<.24+.18*y_?kB:r<.32+.34*y_?kC:r<.7?mix(kA,kB,.22):kA;c=mix(kA,c,aa_(q.w-.03));
#elif MU==6
 float x=s.x-.012*sin(s.z*9.);c=mix(kB,kA,aa_(x*(s.z<.90&&ar<.5?-1.:1.)));if(ar<.5&&s.z>.86)c=mix(c,kC,aa_(.006-abs(x)));c=mix(c,kC,aa_(.008-abs(s.z-.88-abs(s.x)*.25))*(1.-ar));
#else
 float b=1.-ar,z=s.z+(ar>.5?.0:0.);c=mix(c,kB,aa_(.075-abs(z-1.24)));c=mix(c,kC,aa_(.022-abs(z-1.24)));c=mix(c,kB,b*aa_(vz.x-.02)*aa_(1.14-z));c=mix(c,kC,b*aa_(vz.x-.038)*aa_(1.14-z));
#endif
 /* Buendchen und Kragen, Naehte */c=mix(c,kD,aa_(vz.z-.03)*ar);c=mix(c,kD,aa_(vz.w-.045));
 /* Schriftzug: Brust, Ruecken und aussen am Oberschenkel */
 vec2 u=vec2((sx+.081)/.162,(s.z-(vo?1.425:1.44))/.0405+.5);if(ar<.5&&all(greaterThan(u,vec2(0.)))&&all(lessThan(u,vec2(1.)))&&nu<.5)c=mix(c,kT,texture2D(wm,u).r);
 u=vec2((.80-s.z)/.25,(s.x>0.?s.y-.045:.045-s.y)/.062+.5);if(ar<.5&&vz.x>-.01&&all(greaterThan(u,vec2(0.)))&&all(lessThan(u,vec2(1.))))c=mix(c,kT,texture2D(wm,u).r);
 float w1=sin(vp_.x*2600.)*sin(vp_.z*2600.)*smoothstep(.00052,.00014,max(fwidth(vp_.z),fwidth(vp_.x)));hh_+=.00018*w1;
 {/* leichte Zugfalten an Gesaess, Leiste und Taille */float z_=(1.-ar)*smoothstep(.70,.80,s.z)*(1.-smoothstep(1.0,1.14,s.z)),f_=vn_(vec3(s.x*13.,s.y*9.,s.z*34.+sin(s.x*16.)*1.2));hh_+=.0022*z_*smoothstep(.35,.9,f_);}
 /* Leiberl mit Startnummer */
 if(nu>.5){vec2 e=vec2(.5-abs(sx)/.40,min(s.z-1.12,1.485-s.z));float l=aa_(e.y)*(1.-ar);if(l>0.){vec3 n_=vec3(.95);u=vec2((sx+.15)/.30,(s.z-1.15)/.29);if(all(greaterThan(u,vec2(0.)))&&all(lessThan(u,vec2(1.))))n_=mix(n_,vec3(.05,.06,.08),texture2D(nr,u).r);n_=mix(n_,kB,aa_(.016-e.y));c=mix(c,n_,l);ro_=mix(.42,.8,l);hh_+=l*.0022*vn_(vp_*22.);}}
 diffuseColor.rgb=c;}`;
const zahlT=n=>X.flaecheT('nr'+n,256,256,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='800 236px "Barlow Condensed","Arial Narrow",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,w/2,h*.54,w*.92)});
function anzug(O,n,u){const F=x=>({value:new THREE.Color(x)}),m=new THREE.MeshStandardMaterial({color:'#fff',roughness:.42});m.defines.MU=O.m;return X.belegt(m,u,{art:'renn'+O.m,vk:'attribute vec4 zone,st;varying vec4 vz,vt;uniform float nu;\n',vm:'vz=zone;vt=st;if(nu>.5)transformed+=normal*.006*smoothstep(1.105,1.125,st.z)*smoothstep(1.50,1.48,st.z)*(1.-smoothstep(.3,.6,st.w));',fk:ANZUG_F,fm:ANZUG_M,dick:.8,u:{kA:F(O.A),kB:F(O.B),kC:F(O.C),kD:F(O.D),kT:F(O.T),kN:F('#fff'),wm:{value:X.marke()},nr:{value:zahlT(nr[n].n)},nu:{value:n?1:0}}})}
/* ---------- Helm ---------- */
const HM=`{vec3 p=vp_;vec3 c=kA;float an=atan(p.x,p.y);
#if MU==1
 c=mix(c,kB,aa_(vz.x));c=mix(c,kC,aa_(vz.y));
#elif MU==2
 float f=abs(p.x)-.058-.25*max(0.,p.y)-.1*(p.z);c=mix(c,kB,aa_(f));c=mix(c,kC,aa_(.0035-abs(f)));
#elif MU==3
 float b=.012+.030*abs(fract(an*1.43)-.5)*2.+.014*abs(fract(an*3.1+.3)-.5)*2.-.014;c=mix(c,kC,aa_(b+.012-p.z));c=mix(c,kB,aa_(b-p.z));
#elif MU==4
 vec4 q=tri_(vec2(an*2.2,p.z*28.));float r=h2_(q.xy+q.z*17.);c=mix(kA,r<.36?kB:r<.56?kC:kA,aa_(q.w-.04));
#endif
 c=mix(c,MU==0?kC:vec3(.08,.09,.105),aa_(vz.z));diffuseColor.rgb=c;}`;
function helmMat(H,u){const F=x=>({value:new THREE.Color(x)}),m=new THREE.MeshStandardMaterial({color:'#fff',roughness:H.r});m.defines.MU=H.m;return X.belegt(m,u,{art:'rhelm'+H.m,vk:'attribute vec4 zone;varying vec4 vz;\n',vm:'vz=zone;',fk:AA+'uniform vec3 kA,kB,kC;varying vec4 vz;\n',fm:HM,u:{kA:F(H.a),kB:F(H.b),kC:F(H.c)}})}
/* ---------- Ski: ein Bild ueber die ganze Laenge, unten Rennbelag ---------- */
const deck=S=>X.flaecheT('rd'+[S.d,S.a,S.b,S.c].join(),1024,64,(g,w,h)=>{g.fillStyle=S.a;g.fillRect(0,0,w,h);g.fillStyle=S.b;const P=p=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()};
 if(S.d==0){P([[w*.80,0],[w,0],[w,h],[w*.84,h]]);P([[0,0],[w*.10,0],[w*.06,h],[0,h]]);g.fillRect(w*.77,0,8,h)}else if(S.d==1){g.fillRect(0,h*.12,w,h*.12);g.fillRect(0,h*.76,w,h*.12)}else if(S.d==2){P([[w*.62,0],[w,h*.5],[w*.62,h]]);P([[w*.30,0],[0,h*.5],[w*.30,h]])}else for(let i=0;i<7;i++)if(i!=3&&i!=5)g.fillRect(w*(.03+i*.145),0,w*.07,h);
 g.fillStyle=S.c;X.schrift(g,'HARSCH',w*.68,h/2+2,46,w*.24);X.schrift(g,'HARSCH',w*.20,h/2+2,34,w*.18)});
function skiMat(S,k,u){const L=SKIMASS[k][0],h=L*.47,m=new THREE.MeshStandardMaterial({color:'#fff',roughness:.32});return X.belegt(m,u,{art:'rski',dick:.8,vk:'',vm:'',fk:'uniform sampler2D dk;uniform vec3 kS;uniform float sL,sH;\n',fm:'{vec2 u=vec2((vp_.y+sH)/sL,.5-vp_.x/.105);diffuseColor.rgb=vq_.z>.5?texture2D(dk,u).rgb:kS;}',u:{dk:{value:deck(S)},kS:{value:new THREE.Color('#1b1e24')},sL:{value:L},sH:{value:h}}})}
/* Vorschau in der Umkleide */
const l=(...c)=>`linear-gradient(135deg,${c.map((f,i)=>`${f} ${i*100/c.length}% ${(i+1)*100/c.length}%`).join(',')})`;
const farbe=(k,x)=>k=='outfit'?l(x.A,x.B,x.C):k=='brille'?`linear-gradient(135deg,${x.g},${x.g2})`:l(x.a,x.b,x.c);
/* Umriss von vorne, damit man den Koerperbau erkennt */
const figur=w=>{const v=k=>(w[k]-50)/50,P=[[2.6,5],[2.9,8],[8.6+2*v('sch'),9.6],[7.4+1.4*v('bru'),16],[5.7+1.9*v('tai'),21],[6.7+1.3*v('hue'),25],[6.4+1.5*v('sen'),30],[4.6+.4*v('sen'),35],[4.7+1.1*v('wad'),38],[3.4,43]],a=P.map(([x,y])=>`${(22+x).toFixed(1)} ${y}`),b=P.slice().reverse().map(([x,y])=>`${(22-x).toFixed(1)} ${y}`);return`<svg viewBox="0 0 44 44" width="42" height="42" aria-hidden="true"><path fill="#10233c" d="M${a.join('L')}L22.900 43L22 28L21.100 43L${b.join('L')}Z"/><circle cx="22" cy="3.800" r="3.500" fill="#10233c"/></svg>`};
const R={vor_:grund_,NAMEN,TEILE,ZUSATZ,ZONEN,STD,LISTE,FK,FARB,farbig,pruef,REGLER,masse,wirkung,werte,geo,grundform:()=>{const G=grund();G.g.attributes.normal||G.g.computeVertexNormals();return{p:G.g.attributes.position.array,n:G.nn||=(()=>{const N=G.g.attributes.normal,a=new Float32Array(G.n*3);for(let i=0;i<G.n;i++)a.set([N.getX(i),N.getY(i),N.getZ(i)],i*3);return a})(),form}},anzug,helmMat,skiMat,farbe,figur,w:null,F:null,
 /* Teile fuer den Fahrer */teil(k){return farbig(k,this.w,this.F)}};R.w=pruef(null);return R})();
