/* ---------- Schneemuster und gebrochener Fels ----------
   Vier Schneearten als feines Relief samt Glanz: 0 Pulver, 1 Windharsch, 2 Firn, 3 zerfahren. Dazu 4: loser Haufen aus kleinen Brocken fuer den Schnee, den der Fahrer aufwirft (alpha ist dort eine Zufallszahl je Brocken), und 5: gebrochener Fels aus Platten und Kluefen (alpha: 0 in den Kluefen, sonst Farbton der Platte), siehe FELSB_ in schnee.js. Die Grafikkarte zeichnet sie einmal beim Start, 512 x 512 Punkte je Art, ohne Naht wiederholbar.
   rot und gruen: Neigung laengs und quer, blau: Hoehe, alpha: Glanz (0 matt, 1 blank). Am Gelaende und am Fahren aendert das nichts, es ist nur Zeichnung */
const MUS={value:null},/* 1: neue Muster, 0: wie frueher (Streif) */MUA={value:0},/* 1, sobald die Muster da sind, auch auf der Streif */MUB={value:0};
const musterAn=()=>{MUA.value=MUS.value&&!RENP.value?1:0};
async function baueMuster(R3){const warte=()=>new Promise(j=>setTimeout(j,0)),n=512,rt=new THREE.WebGLRenderTarget(n,n*6,{depthBuffer:false,generateMipmaps:false,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter}),
 mat=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;
 vec2 zu(vec2 p,vec2 m,float s){p=mod(p,m);uvec2 v=uvec2(uint(p.x)+uint(s)*131u,uint(p.y)+uint(s)*719u);v=v*1664525u+1013904223u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;v.x+=v.y*1664525u;v.y+=v.x*1664525u;v^=v>>16u;return vec2(v)/4294967295.;}
 /* Rauschen aus Steigungen, m: wie oft es in die Kachel passt */
 float ra(vec2 p,vec2 m,float s){p*=m;vec2 i=floor(p),f=p-i,w=f*f*f*(f*(f*6.-15.)+10.);
  #define E(a,b) dot((zu(i+vec2(a,b),m,s)-.5)*2.,f-vec2(a,b))
  return mix(mix(E(0.,0.),E(1.,0.),w.x),mix(E(0.,1.),E(1.,1.),w.x),w.y);}
 float vi(vec2 p,vec2 m,float s){return ra(p,m,s)+.5*ra(p,m*2.,s+1.)+.25*ra(p,m*4.,s+2.)+.12*ra(p,m*8.,s+3.);}
 /* Zellen: Abstand zur naechsten und zur zweiten Mitte, dazu zwei feste Zufallszahlen der naechsten */
 vec4 ze(vec2 p,vec2 m,float s){p*=m;vec2 i=floor(p),f=p-i;vec4 r=vec4(9.,9.,0.,0.);for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 g=vec2(a,b),q=zu(i+g,m,s),d=g+.12+.76*q-f;float l=length(d);if(l<r.x){r.y=r.x;r.x=l;r.zw=zu(i+g,m,s+40.);}else if(l<r.y)r.y=l;}return r;}
 float gla;
 float ho(vec2 p,int art){gla=0.;
  if(art==0){/* Pulver: weiche Bauschen, darauf lose Haeufchen aus Kristallen */
   vec2 w=p+.020*vec2(ra(p,vec2(7.),3.),ra(p,vec2(7.),4.));vec4 a=ze(w,vec2(26.),5.),b=ze(w,vec2(61.),6.);
   float h=.62*vi(p,vec2(4.),1.)+.085*(1.-smoothstep(0.,.62,a.x))*step(.35,a.z)*a.w+.050*(1.-smoothstep(0.,.60,b.x))*b.z+.020*ra(p,vec2(170.),8.);gla=.05+.10*b.w;return h+.45;}
  if(art==1){/* Windharsch: Platten, die der Wind laengs ausgeschliffen hat, mit steiler Stirn und langem Auslauf */
   vec2 w=p+vec2(.050*ra(p,vec2(3.),11.),.026*vi(p,vec2(3.,5.),12.));float t=.5+.62*vi(w,vec2(3.,8.),13.),k=t*5.,f=fract(k),pl=(floor(k)+smoothstep(.0,.30,f))/5.;
   float r=1.-abs(2.*ra(w,vec2(4.,19.),15.));float h=.60*pl+.20*t+.075*r*r*r+.018*ra(w,vec2(22.,95.),16.)+.007*ra(p,vec2(190.),17.);gla=mix(.22,.74,smoothstep(.24,.50,f))-.16*r*r*r+.10*ra(p,vec2(60.),18.);return h;}
  if(art==2){/* Firn: am Tag angeschmolzen, in der Nacht zu Koernern gefroren, darin flache Mulden */
   vec2 w=p+.012*vec2(ra(p,vec2(9.),21.),ra(p,vec2(9.),22.));vec4 m=ze(w+.045*vec2(vi(p,vec2(4.),27.),vi(p,vec2(4.),28.)),vec2(8.),23.),a=ze(w,vec2(58.),24.),b=ze(w,vec2(121.),25.);
   float h=.26*smoothstep(0.,.95,m.x)+.16*vi(p,vec2(5.),26.)+.070*sqrt(max(0.,1.-a.x*a.x*1.7))*(.45+.55*a.z)+.022*sqrt(max(0.,1.-b.x*b.x*1.7))*b.z;gla=.58+.34*(a.w-.5)+.22*(.5-smoothstep(0.,.8,m.x));return h+.28;}
  if(art==4){/* Brocken: kantige Klumpen in drei Groessen, der hoechste liegt obenauf. Kachel 0,92 m, der groesste hat 8 cm Durchmesser */
   float h=0.;gla=.995;vec2 w=p+.0035*vec2(ra(p,vec2(40.),41.),ra(p,vec2(40.),42.));for(int l=0;l<3;l++){float m=l==0?11.:l==1?23.:47.,s=43.+float(l)*5.;vec2 q=w*m,i=floor(q),f=q-i;
    for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 g=vec2(a,b),z=zu(i+g,vec2(m),s),z2=zu(i+g,vec2(m),s+60.),d=f-g-.5-(z-.5)*.72;float r=.24+.27*z2.x,t0=z.x*6.283+z2.y*17.,k=0.;
     for(int o=0;o<5;o++){float t=t0+float(o)*1.2566+.45*sin(t0*3.+float(o)*2.1);k=max(k,dot(d,vec2(cos(t),sin(t)))*(1.+.22*sin(t0*7.+float(o)*4.7)));}
     float e=mix(length(d),k,.62)/r;if(e<1.){/* oben flach und leicht gekippt, an der Seite steil */float y=(.52*sqrt(1.-e*e)+.30*(1.-e*e*e*e)+.30*dot(d,vec2(cos(t0*5.),sin(t0*5.)))/r*(1.-e*e)+.34*z2.y)*r/m;if(y>h){h=y;gla=.02+.95*fract(z.y*7.7+z2.x*3.1);}}}}
   return h*4.4+.0035*ra(p,vec2(150.),58.)+.01;}
  if(art==5){/* Fels: schiefe ebene Bruchflaechen in vier Groessen, die sich in Graten und Kehlen schneiden. v zeigt nach oben, alles liegt wie Baenke eher breit als hoch. Dazu Stufen entlang der Baenke und wenige lange Kluefte */
   vec2 w=p+.030*vec2(ra(p,vec2(3.),61.),ra(p,vec2(4.),62.))+.007*vec2(ra(p,vec2(15.),63.),ra(p,vec2(15.),64.));float h=0.,to=0.,ke=0.;
   for(int l=0;l<4;l++){vec2 m=l==0?vec2(4.,6.):l==1?vec2(9.,14.):l==2?vec2(21.,34.):vec2(53.,79.);float s=65.+float(l)*7.;vec2 q=w*m,i=floor(q),f=q-i;float b1=-9.,b2=-9.,tn=0.;
    for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 g=vec2(a,b),z=zu(i+g,m,s),z2=zu(i+g,m,s+50.),d=f-g-.5-(z-.5)*.72;float t=(z2.x-.5)*1.5,c=cos(t),e=sin(t);vec2 k=vec2(d.x*c-d.y*e,d.x*e+d.y*c);
     float y=.62*z2.y+dot(d,vec2((z.x-.5)*1.5,-.25-(z.y-.5)*1.1))-2.1*max(abs(k.x)*(.72+.45*z.y),abs(k.y)*(.80+.45*z.x));if(y>b1){b2=b1;b1=y;tn=fract(z.x*7.3+z2.y*3.1);}else if(y>b2)b2=y;}
    h+=b1/(l==0?1.:l==1?2.:l==2?4.4:10.5);to+=(l==0?.42:l==1?.34:.18)*(tn-.5);/* Kehlen liegen im Schatten */ke+=(l==0?.30:l==1?.30:l==2?.26:.12)*(1.-smoothstep(0.,.22,b1-b2));}
   /* Baenke: unregelmaessig dicke Stufen, oben ein Absatz, darunter eine Kante */float zz=w.y+.035*ra(p,vec2(3.,2.),71.),kl=0.;for(int l=0;l<2;l++){float m=l==0?7.:19.,k=zz*m,i=floor(k),r=zu(vec2(mod(i,m),3.),vec2(m,9.),73.+float(l)).x,f=fract(k),an=smoothstep(-.15,.25,ra(p,l==0?vec2(3.,5.):vec2(7.,11.),75.+float(l)));h+=(l==0?.17:.062)*an*r*(1.-f)*smoothstep(0.,.05,f);kl+=(l==0?.7:.5)*an*step(.35,r)*(1.-smoothstep(0.,l==0?.07:.10,f));}
   /* Kluefte */for(int l=0;l<2;l++){float t=dot(w,l==0?vec2(3.,2.):vec2(7.,-4.))+.22*ra(p,vec2(3.,4.),78.+float(l)),r=abs(fract(t)-.5),k=(1.-smoothstep(0.,l==0?.012:.022,r))*smoothstep(-.02,.16,ra(p,l==0?vec2(4.,3.):vec2(9.,7.),80.+float(l)));kl+=k*.7;h-=.07*k+(l==0?.10:.05)*smoothstep(-.02,.16,ra(p,l==0?vec2(4.,3.):vec2(9.,7.),80.+float(l)))*(1.-smoothstep(0.,.14,abs(fract(t)-.5)))*step(.5,fract(t));}
   h+=.016*vi(p,vec2(24.),95.)+.003*ra(p,vec2(170.),96.);gla=clamp(1.-.75*clamp(kl,0.,1.)-.5*ke,0.,1.)*(.74+.6*to);return h*.60+1.02;}
  /* zerfahren: umgeworfene Brocken in allen Groessen, dazwischen loses Zeug */
  vec2 w=p+.030*vec2(vi(p,vec2(6.),31.),vi(p,vec2(6.),32.));vec4 a=ze(w,vec2(7.),33.),b=ze(w+.31,vec2(17.),34.),c=ze(w+.57,vec2(41.),35.);
  #define BR(Q,k) smoothstep(0.,k,Q.y-Q.x)*max(0.,Q.z-.34)*1.5*(1.-.35*Q.x)
  float h=.34*BR(a,.34)+.24*BR(b,.36)+.115*BR(c,.40)+.30*vi(p,vec2(4.),36.)+.016*ra(p,vec2(150.),37.);gla=.12+.22*a.w*smoothstep(.1,.5,a.y-a.x)+.10*b.w;return h+.25;}
 void main(){float v=u.y*6.,h=clamp(ho(vec2(u.x,fract(v)),int(floor(v)))*.5+.1,0.,.9999)*255.;gl_FragColor=vec4(floor(h)/255.,fract(h),clamp(gla,0.,1.),1.);}`}),
 q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat),S=new THREE.Scene(),d=new Uint8Array(n*n*24),K=new THREE.Camera(),mit=f=>{const a=R3.getRenderTarget();R3.setRenderTarget(rt);const e=f();R3.setRenderTarget(a);return e};q.frustumCulled=false;S.add(q);
 await mit(()=>R3.compileAsync(S,K));mit(()=>R3.render(S,K));await warte();mit(()=>R3.readRenderTargetPixels(rt,0,0,n,n*6,d));rt.dispose();mat.dispose();q.geometry.dispose();
 /* Neigung aus den Nachbarhoehen, ueber die Kachelraender hinweg */const H=new Float32Array(n*n),B=v=>v<0?0:v>255?255:v;for(let a=0;a<6;a++){await warte();const o=a*n*n*4;for(let i=0;i<n*n;i++)H[i]=(d[o+i*4]+d[o+i*4+1]/255)/255*2-.2;
  for(let y=0,i=0;y<n;y++){const r=(y+1&511)*n,l=(y-1&511)*n;for(let x=0;x<n;x++,i++){const k=o+i*4,g=d[k+2];d[k]=B(127.5+(H[y*n+(x+1&511)]-H[y*n+(x-1&511)])*2938);d[k+1]=B(127.5+(H[r+x]-H[l+x])*2938);d[k+2]=B(H[i]*(a==4?1275:a==5?170:255));d[k+3]=g}}}
 const t=new THREE.DataArrayTexture(d,n,n,6);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;await warte();MUS.value=t;MUB.value=1;R3.initTexture(t);musterAn()}
