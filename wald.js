/* Baeume und Latschen: jede Art hat eine genaue Form fuer die Naehe und eine einfache fuer weiter weg. Einheit: Hoehe 1, wird je Baum skaliert */
const FORST=(()=>{const PI=Math.PI;
class Laub{constructor(){this.P=[];this.N=[];this.C=[]}
 /* Dreieck; Normalen zeigen vom Stamm weg und nach oben, das wirkt weicher als flache Seiten */
 d(a,b,c,fa,fb,fc,m=[0,0]){for(const[p,f]of[[a,fa],[b,fb],[c,fc]]){this.P.push(...p);const x=p[0]-m[0],y=p[1]-m[1],l=Math.hypot(x,y,.07)||1,k=Math.hypot(x/l,y/l,.75);this.N.push(x/l/k,y/l/k,.75/k);this.C.push(f.r,f.g,f.b)}return this}
 /* Astkranz: n Zweige, Spitzen haengen, auf jedem Zweig liegt unterschiedlich viel Schnee */
 kranz(z,h,r,n,o){const m=o.m||[0,0],D=farbe(o.d),G=farbe(o.g),S=farbe('#eaf1f6'),T=[m[0],m[1],z+h],I=[],A=[];for(let i=0;i<2*n;i++){const w=(i/n)*PI+o.w+(zuf(o.s+i*1.7)-.5)*.35,lang=i%2==0,q=r*(lang?.82+.36*zuf(o.s+i*3.1):.5+.18*zuf(o.s+i)),ab=lang?-(.1+.25*zuf(o.s+i*5.3))*h*(o.ab??1):h*.16,c=Math.cos(w),s=Math.sin(w);A.push([m[0]+c*q,m[1]+s*q,z+ab]);const e=q*(lang?.56:.62);I.push([m[0]+c*e,m[1]+s*e,z+h*(1-e/r)*.62+h*.07])}
  for(let i=0;i<2*n;i++){const j=(i+1)%(2*n),s1=zuf(o.s+i*2.9)<o.schnee,s2=zuf(o.s+j*2.9)<o.schnee,a=s1?S:G,b=s2?S:G,t=G.clone().lerp(S,o.schnee*.45);this.d(T,I[i],I[j],t,a,b,m).d(I[i],A[i],A[j],a,D,D,m).d(I[i],A[j],I[j],a,D,b,m)}return this}
 stamm(z0,z1,r0,r1,f,n=5,m=[0,0]){const F=farbe(f);for(let i=0;i<n;i++){const P=(k,r,z)=>[m[0]+Math.cos(k/n*2*PI)*r,m[1]+Math.sin(k/n*2*PI)*r,z],a=P(i,r0,z0),b=P(i+1,r0,z0),c=P(i+1,r1,z1),e=P(i,r1,z1);this.d(a,b,c,F,F,F,m).d(a,c,e,F,F,F,m)}return this}
 geo(){const g=new THREE.BufferGeometry();for(const[n,a]of[['position',this.P],['normal',this.N],['color',this.C]])g.setAttribute(n,new THREE.Float32BufferAttribute(a,3));return g}}
/* Fichte mit k Kraenzen; form: Halbmesser ueber die Hoehe 0..1 */
const nadel=(o)=>{const L=new Laub(),k=o.k;L.stamm(-.03,o.u+.14,o.st||.022,.014,'#4a3628');for(let i=0;i<k;i++){const t=i/(k-1),z=o.u+(1-o.u-.13)*Math.pow(t,.92),r=o.r*o.form(t)*(1+(zuf(o.s+i)-.5)*(o.wild||.15)),h=(1-o.u)/k*(1.75-.35*t)+.015;if(o.loch&&zuf(o.s+i*7.7)<o.loch)continue;L.kranz(z,i==k-1?1-z:h,Math.max(.018,r),Math.max(4,Math.round((o.n||7)*(1-.45*t))),{w:i*1.13,s:o.s+i*13.7,d:o.d,g:o.g,schnee:o.schnee,ab:o.ab,m:[Math.sin(i*2.1+o.s)*(o.krumm||0)*t,Math.cos(i*1.7+o.s)*(o.krumm||0)*t]})}return L.geo()};
/* Laerche im Winter: kahl, ockerbraune feine Zweige */
const laerche=(s,k,fein)=>{const L=new Laub(),B='#6b4d36',Z=farbe('#84705a'),S=farbe('#cfc8bd');L.stamm(-.03,1,.02,.003,B,fein?5:3);for(let i=0;i<k;i++){const t=i/k,z=.16+.8*t,w=i*2.4+s,l=.17*Math.pow(1-t,.75)+.02,c=Math.cos(w),e=Math.sin(w),A=[0,0,z],E=[c*l,e*l,z+l*(.05+.3*t)];L.d(A,E,[c*l*.55-e*l*.07,e*l*.55+c*l*.07,z-l*.04],Z,S,Z).d(A,[c*l*.55+e*l*.07,e*l*.55-c*l*.07,z-l*.04],E,Z,Z,S);if(fein)L.d([c*l*.4,e*l*.4,z+l*.05],[c*l*.8,e*l*.8,z+l*.1],[c*l*.6,e*l*.6,z-l*.2],Z,Z,Z)}return L.geo()};
/* Latsche: runde, verschneite Polster, die ineinander wachsen; unten schauen die gruenen Zweige heraus. Halbmesser etwa 1, Hoehe etwa .5 */
const latsche=(s,k,n,m,bu)=>{const L=new Laub(),D=farbe('#213d26'),G=farbe('#42683c'),S=farbe('#eaf1f6');for(let i=0;i<k;i++){const w=i*2.39996+s,q=i?.3+.3*zuf(s+i*3.3):0,c=[Math.cos(w)*q,Math.sin(w)*q],r=(i?.3:.42)+.16*zuf(s+i*1.9),h=(i?.27:.46)+.12*zuf(s+i*7.7),R=[];
 for(let a=0;a<=m;a++){const t=a/m,W=t*PI*.56,l=[];for(let b=0;b<n;b++){const u=b/n*2*PI+(a%2)*PI/n,z1=zuf(s+i*13.1+a*5.7+(b%n)*2.3),k_=1+(z1-.5)*(a?.24:0),x=c[0]+Math.cos(u)*Math.sin(W)*r*k_,y=c[1]+Math.sin(u)*Math.sin(W)*r*k_,z=Math.cos(W)*h*(1+(z1-.5)*.16)-.02;/* oben Schnee, zum Rand hin Zweige */const g=t<.1?.12:t<.3?(z1<.45?.75:.08):t<.62?(z1<.3?.3:1):1;l.push([[x,y,z],S.clone().lerp(t>.85?D:G,g)])}R.push(l)}
 for(let a=0;a<m;a++)for(let b=0;b<n;b++){const e=(b+1)%n,[A,fa]=R[a][b],[B,fb]=R[a][e],[C,fc]=R[a+1][b],[E,fe]=R[a+1][e];if(a%2==0){if(a)L.d(A,C,B,fa,fc,fb,c);L.d(B,C,E,fb,fc,fe,c)}else{L.d(A,C,E,fa,fc,fe,c).d(A,E,B,fa,fe,fb,c)}}
 /* kurze, stumpfe Buescheln rundum, die Umrisse werden dadurch struppig statt glatt */for(let j=0;j<(bu||0);j++){const u=j*2.39996+i,W=(.78+.36*zuf(s+j*3.7+i))*PI/2,co=Math.cos(u),si=Math.sin(u),x=c[0]+co*Math.sin(W)*r*.93,y=c[1]+si*Math.sin(W)*r*.93,z=Math.cos(W)*h*.93,l=.07+.05*zuf(j+i*3),b=.03+.02*zuf(j*1.7),X=x+co*l*.75,Y=y+si*l*.75,Z=z+l*.3,f=zuf(j*5.1+i)<.22?S:G,p1=[x-si*b*.6,y+co*b*.6,z],p2=[x+si*b*.6,y-co*b*.6,z],p3=[X+si*b,Y-co*b,Z-.02],p4=[X-si*b,Y+co*b,Z];L.d(p1,p2,p3,D,D,f,c).d(p1,p3,p4,D,f,f,c)}}return L.geo()};
const tot=()=>{const L=new Laub();L.stamm(-.03,.7,.026,.012,'#7a6d60').stamm(.7,.86,.012,.002,'#93877a',4);for(let i=0;i<9;i++){const w=i*2.4,z=.2+i*.065,l=.05+.08*zuf(i),c=Math.cos(w),e=Math.sin(w),F=farbe('#7f7265');L.d([0,0,z],[c*l,e*l,z-.015],[0,0,z-.018],F,F,F).d([0,0,z-.018],[c*l,e*l,z-.015],[0,0,z],F,F,F)}return L.geo()};
const spitz=t=>Math.pow(1-t,.86)*.96+.04,bauch=t=>Math.sqrt(Math.max(.01,1-Math.pow(t*1.02-.22,2)*1.5))*(1-.62*t*t);
/* n: Naehe, m: Mitte, f: Farbe weit weg, b: Breite des fernen Kegels */
const ART=()=>[
 {/* schlanke Fichte */n:nadel({k:13,n:9,u:.08,r:.145,form:spitz,s:1,d:'#16301f',g:'#2f5138',schnee:.38}),m:nadel({k:6,u:.09,r:.15,n:5,form:spitz,s:1,d:'#1b3725',g:'#33553c',schnee:.4}),f:'#42604e',b:1},
 {/* breite Fichte, schwer verschneit */n:nadel({k:11,u:.05,r:.2,n:10,form:spitz,s:7,d:'#1b3a26',g:'#46684e',schnee:.72,ab:1.7}),m:nadel({k:5,u:.06,r:.2,n:6,form:spitz,s:7,d:'#1f3d2a',g:'#46684e',schnee:.7,ab:1.5}),f:'#6b8479',b:1.3},
 {/* alte Fichte mit Luecken, unten kahl */n:nadel({k:13,u:.22,r:.155,n:8,form:t=>spitz(t)*.9+.08,s:19,d:'#20331f',g:'#3a5436',schnee:.26,loch:.16,wild:.7,krumm:.012,st:.026}),m:nadel({k:6,u:.24,r:.15,n:5,form:spitz,s:19,d:'#22361f',g:'#3a5436',schnee:.28,st:.026}),f:'#40584a',b:.9},
 {/* Zirbe: runde, dichte Krone */n:nadel({k:9,u:.15,r:.215,n:10,form:bauch,s:31,d:'#1d3a30',g:'#4b6f5c',schnee:.45,ab:.5,wild:.35,krumm:.02,st:.034}),m:nadel({k:5,u:.16,r:.22,n:6,form:bauch,s:31,d:'#22403a',g:'#4b6f5c',schnee:.45,st:.03}),f:'#4d6d60',b:1.45},
 {n:laerche(3,84,true),m:laerche(3,30),f:'#93877a',b:.6},
 {/* Latsche */flach:1,n:latsche(5,6,8,4,26),m:latsche(5,4,7,3),f:'#4c6a4c',b:1},
 {flach:1,n:latsche(23,5,8,4,30),m:latsche(23,3,7,3),f:'#456345',b:1},
 {n:tot(),m:tot(),f:'#857a6e',b:.35}];
/* Welche Art waechst hier: s Zufall, z Seehoehe, g gemischt (kleinraeumiges Rauschen) */
const wahl=(s,z,g)=>{const a=zuf(s+.13),hoch=sm(1620,1900,z);if(a<.02)return 7;if(a<.02+.1+.16*sm(0,.5,g))return 4;if(a>1-.42*hoch)return 3;const b=zuf(s+.57);return b<.45?0:b<.75?1:2};
return{ART,wahl}})();
