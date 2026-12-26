/* ================= Strassen, Bruecken, Galerien, Fluesse, Baeche und Seen am Arlberg =================
   Linien aus wegedaten.js (OpenStreetMap). Sie formen das Gelaende (Planum, Boeschung, Bachbett), faerben den Schnee im Shader und tragen Bauwerke.
   Art: 0 Hauptstrasse, 1 Nebenstrasse, 2 Fahrweg (verschneit), 3 Galerie, 4 bis 6 Bruecke, 7 Bach, 8 Fluss, 9 See */
const WGU={wgn:{value:new THREE.Vector4(0,0,0,0)},wgt:{value:null},wgf:{value:null},wgb:{value:new THREE.Vector4(0,0,1,1)}};
const WEG_KOPF='uniform sampler2D wgt,wgf;uniform vec4 wgn,wgb;\n';
/* Abstand zum Rand in Metern: x Strasse, y Fahrweg, z Wasser, w See. Nah aus der feinen Karte (1 m), fern aus der groben */
const WEG_GL=`if(wgn.w*sart>.5){vec2 wd_=abs(vP_.xy-wgn.xy);float wn_=1.-smoothstep(196.,214.,max(wd_.x,wd_.y)),wf_=clamp(length(fwidth(vP_.xy))*.6,.05,6.);vec2 wu_=(vP_.xy-wgb.xy)/wgb.zw;vec4 we_=vec4(9.);
  if(wu_.x>0.&&wu_.y>0.&&wu_.x<1.&&wu_.y<1.){vec2 f2_=texture2D(wgf,wu_).rg*32.-16.;we_=vec4(f2_.x,9.,f2_.y,9.);}
  if(wn_>0.)we_=mix(we_,textureLod(wgt,vP_.xy/512.,0.)*12.-6.,wn_);
  float rau_=(fe_.r-.5)*nah_,wr_=1.-smoothstep(-.14-wf_,.14+wf_,we_.x+rau_*.9+(mi_.r-.5)*.5*mit_);
  /* festgefahrener Fahrweg, auf der Piste nicht zu sehen */
  {float y_=-we_.y,q_=smoothstep(-.6,.5,y_)*(1.-pf_.x)*(1.-wr_)*wn_;diffuseColor.rgb*=1.-q_*(.05+.08*exp(-pow((y_-.75)/.28,2.))*(.6+.8*mi_.r));nW=normalize(mix(nW,N0,q_*.6));}
  /* Schneewall am Strassenrand: vom Pflug grau gesprenkelt */
  {float b_=smoothstep(2.1,.2,we_.x)*(1.-wr_)*(1.-pf_.x)*wn_;diffuseColor.rgb*=mix(vec3(1.),vec3(.80,.79,.78),b_*smoothstep(.34,.62,fe_.r*.55+mi_.r*.45));}
  if(wr_>.002){float i_=-we_.x,sp_=exp(-pow((i_-1.25)/.42,2.))+exp(-pow((i_-2.95)/.42,2.));
   /* Unten im Tal ist der Asphalt blank und nur am Rand weiss, ab Lech und Stuben faehrt man auf festgefahrenem Schnee mit dunkleren Reifenspuren */
   float ho_=smoothstep(1330.,1430.,vP_.z+(gr_.r-.5)*60.),rs_=clamp(sp_,0.,1.)*wn_+(1.-wn_)*.45;
   vec3 as_=mix(vec3(.255,.262,.275),vec3(.150,.155,.165),rs_)*(.86+.28*fe_.r);float ra_=smoothstep(1.2,.1,i_);
   as_=mix(as_,vec3(.66,.685,.72),smoothstep(.56,.74,mi_.r*.55+fe_.r*.3+.02-.12*sp_+.30*ra_)*.85*(1.-ho_));
   vec3 fs_=mix(vec3(.72,.745,.785),vec3(.47,.495,.53),rs_*(.55+.5*mi_.r))*(.93+.14*fe_.r);fs_=mix(fs_,vec3(.30,.31,.33),smoothstep(.60,.73,mi_.r*.6+fe_.r*.25+.13*sp_)*.55*rs_);
   as_=mix(as_,fs_,ho_);
   diffuseColor.rgb=mix(diffuseColor.rgb,as_,wr_);nW=normalize(mix(nW,N0,wr_*.85));fels_=max(fels_*(1.-wr_),wr_);}
  /* See: Eis unter Schnee, der Wind hat blanke Stellen freigelegt */
  {float s_=1.-smoothstep(-.8,.5,we_.w+(mi_.r-.5));if(s_>.002){float bl_=smoothstep(.53,.66,gr_.r*.6+mi_.r*.4)*s_;diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.80,.87,.93),vec3(.42,.58,.68),bl_)*(.92+.16*fe_.r),s_*(.25+.7*bl_));nW=normalize(mix(nW,N0,s_*.7));}}
  /* offenes Wasser. Oben am Berg deckt der Schnee die Baeche zu */
  float zu_=(1.-smoothstep(1720.,2050.,vP_.z+(gr_.r-.5)*620.))*(1.-smoothstep(.1,.45,pf_.x)),wa_=(1.-smoothstep(-.10-wf_,.10+wf_,we_.z+(mi_.r-.5)*.7*mit_+rau_*.45))*zu_;
  if(wa_>.002){float t_=wgn.z;vec2 ab_=normalize(N0.xy+vec2(1e-4)),p1_=vP_.xy-ab_*t_*1.5;vec4 r1_=texture2D(rn,p1_/2.7),r2_=texture2D(rn,vP_.xy/1.13-ab_*t_*1.05+.3),r3_=texture2D(rn,(p1_-ab_*t_*.9)/6.1);
   vec3 nw_=normalize(vec3(((r1_.gb-.5)*.42+(r2_.gb-.5)*.30)*(.25+.75*nah_),1.)),bl_=normalize(cameraPosition-vP_);float fr_=.05+.95*pow(1.-clamp(dot(nw_,bl_),0.,1.),4.);
   float st_=clamp((1.-N0.z)*16.,0.,1.),sch_=smoothstep(.60-.13*st_,.72-.10*st_,r1_.r*.5+r3_.r*.5)*(.35+.65*st_);
   vec3 wc_=mix(vec3(.016,.045,.052),vec3(.05,.095,.09),smoothstep(-1.4,-.1,we_.z)*(.5+fe_.r*.7));wc_=mix(wc_,dunst*.42,fr_);wc_=mix(wc_,vec3(.62,.68,.71),sch_*.8);
   /* Eisrand und verschneite Steine */
   float ei_=smoothstep(-.62,-.12,we_.z+(fe_.r-.5)*.5)*.75*nah_,ha_=smoothstep(.655,.70,texture2D(rn,vP_.xy/4.3+.61).r*.75+mi_.r*.25)*wn_;wc_=mix(wc_,vec3(.55,.67,.74),ei_);wc_=mix(wc_,vec3(.90,.93,.97),ha_);
   vec3 sp_=reflect(-bl_,nw_);wc_+=vec3(1.,.93,.8)*pow(max(dot(sp_,sonne),0.),160.)*1.3*(1.-ha_)*(1.-ei_);
   diffuseColor.rgb=mix(diffuseColor.rgb,wc_,wa_);nW=normalize(mix(nW,nw_,wa_*(1.-ha_*.6)));fels_=max(fels_,wa_);spA_=mix(spA_,1.,wa_);}
 }`;
function baueWege({wx,wy,roh,pist,drin,mp}){
 const HB=[3.9,2.5,1.8,3.9,4.4,2.9,2.1,1,4.3],W={},L=[];
 /* ---- auspacken ---- */
 {const s=atob(WEGDAT);let i=0;const v=()=>{let n=0,m=1,b;do{b=s.charCodeAt(i++);n+=(b&127)*m;m*=128}while(b>127);return n%2?-(n+1)/2:n/2};while(i<s.length){const k=v(),n=v(),P=[];let x=0,y=0;for(let j=0;j<n;j++){x+=v();y+=v();P.push([wx(x/20),wy(y/20)])}L.push({k,P})}for(const[k,...z]of WEGZU){const P=[];for(let i=0;i<z.length;i+=2)P.push([wx(z[i]),wy(z[i+1])]);L.push({k,P,fuss:1})}for(const[k,...z]of WEGNEU){const P=[];for(let i=0;i<z.length;i+=2)P.push([wx(z[i]),wy(z[i+1])]);L.push({k,P})}}
 const ab=(P,d)=>{/* in Stuecke von hoechstens d Metern */const o=[P[0].slice()];for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(l/d));if(l<.05)continue;for(let j=1;j<=n;j++)o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])}return o};
 const bogen=P=>{const s=[0];for(let i=1;i<P.length;i++)s.push(s[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return s};
 const weich=(z,s,sg)=>z.map((_,i)=>{let a=0,b=0;for(let j=i;j>=0&&s[i]-s[j]<sg*2.5;j--){const w=Math.exp(-.5*((s[i]-s[j])/sg)**2);a+=w*z[j];b+=w}for(let j=i+1;j<z.length&&s[j]-s[i]<sg*2.5;j++){const w=Math.exp(-.5*((s[i]-s[j])/sg)**2);a+=w*z[j];b+=w}return a/b});
 /* Raster ueber alle Abschnitte, 24 m */
 const C=24,G=new Map(),key=(i,j)=>i*100003+j,rein=(o,r)=>{const x0=Math.min(o.ax,o.bx)-r,x1=Math.max(o.ax,o.bx)+r,y0=Math.min(o.ay,o.by)-r,y1=Math.max(o.ay,o.by)+r,dx=o.bx-o.ax,dy=o.by-o.ay;for(let i=Math.floor(x0/C);i<=Math.floor(x1/C);i++)for(let j=Math.floor(y0/C);j<=Math.floor(y1/C);j++){const X=(i+.5)*C-o.ax,Y=(j+.5)*C-o.ay,t=cl((X*dx+Y*dy)/o.l2,0,1);if(Math.hypot(X-dx*t,Y-dy*t)>r+C*.71)continue;const k=key(i,j);(G.get(k)||G.set(k,[]).get(k)).push(o)}};
 const lauf=(l,r)=>{for(let i=1;i<l.P.length;i++){const a=l.P[i-1],b=l.P[i],o={k:l.k,w:l.w,ax:a[0],ay:a[1],bx:b[0],by:b[1],za:l.z[i-1],zb:l.z[i],wa:l.wv?l.wv[i-1]:l.w,wb:l.wv?l.wv[i]:l.w,l2:Math.max(1e-4,(b[0]-a[0])**2+(b[1]-a[1])**2),e0:i==1&&l.e0,e1:i==l.P.length-1&&l.e1,l};rein(o,r)}};
 const an=(x,y,R,f)=>{/* naechster Abschnitt, der f erfuellt */let b=R,e=null;for(const o of G.get(key(Math.floor(x/C),Math.floor(y/C)))||[]){if(!f(o))continue;const dx=o.bx-o.ax,dy=o.by-o.ay,t=cl(((x-o.ax)*dx+(y-o.ay)*dy)/o.l2,0,1),d=Math.hypot(x-o.ax-dx*t,y-o.ay-dy*t);if(d<b){b=d;e={o,t,d,z:o.za+(o.zb-o.za)*t}}}return e};
 /* ---- Baeche und Fluesse: Spiegel faellt immer in Fliessrichtung ---- */
 for(const l of L)if(l.k==7||l.k==8){l.P=ab(l.P,9);const s=l.s=bogen(l.P),n=l.P.length;let r=l.P.map((p,i)=>{const a=l.P[Math.max(0,i-1)],b=l.P[Math.min(n-1,i+1)],m=Math.hypot(b[0]-a[0],b[1]-a[1])||1,qx=(b[1]-a[1])/m,qy=-(b[0]-a[0])/m;let z=roh(...p);for(const d of l.k==8?[-7,-3.5,3.5,7]:[-5,5])z=Math.min(z,roh(p[0]+qx*d,p[1]+qy*d));return z});r=weich(r,s,12);if(r[0]<r[n-1]){l.P.reverse();r.reverse();const g=s[n-1];l.s=s.map(q=>g-q).reverse()}for(let i=1;i<n;i++)r[i]=Math.max(Math.min(r[i],r[i-1]),r[i]-3);l.z=r.map(z=>z-(l.k==8?.75:.45));l.w=l.k==8?4.3:1;l.wv=r.map(z=>l.k==8?4.3:1+1*sm(2050,1450,z));lauf(l,l.w+9)}
 /* ---- Bruecken: Enden so hoch, dass darunter Platz bleibt ---- */
 const K=[],kn=(x,y,R=2.2)=>K.find(k=>Math.abs(k[0]-x)<R&&Math.abs(k[1]-y)<R),BR=[];
 const haupt=L.filter(l=>l.k==0||l.k==3);
 for(const l of L)if(l.k>=4&&l.k<=6){const[a,b]=[l.P[0],l.P[l.P.length-1]],len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<5||len>160)continue;l.len=len;let u=0,kreuz=false;const za=roh(...a),zb=roh(...b),q=[(b[1]-a[1])/len,-(b[0]-a[0])/len];
   for(let i=1;i<12;i++){const t=i/12,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,zg=za+(zb-za)*t,w=an(x,y,6,o=>o.k==7||o.k==8);let f=roh(x,y)+.6;if(w)f=Math.max(f,w.z+(w.o.k==8?2.9:2.1));if(l.k==6)for(const h of haupt)for(let j=1;j<h.P.length;j++){const c=h.P[j-1],d=h.P[j],D=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]);if(!D)continue;const m=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/D,n=((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/D;if(m>0&&m<1&&n>=0&&n<=1&&Math.abs(m-t)<.06)f=Math.max(f,roh(x,y)+6.2)}u=Math.max(u,f-zg)}
   const c=[[a,za],[b,zb]].map(([p,z])=>{let k=kn(...p);if(!k)K.push(k=[p[0],p[1],z+Math.min(u,7),1]);else k[2]=Math.max(k[2],z+Math.min(u,7));return k});l.kn=c;l.q=q;BR.push(l)}
 for(const l of BR){l.w=HB[l.k];l.P=ab([l.P[0],l.P[l.P.length-1]],1e4);l.z=[l.kn[0][2],l.kn[1][2]];l.s=bogen(l.P)}
 /* ---- Strassen: geglaettetes Laengsprofil, an Bruecken und Einmuendungen auf gleicher Hoehe ---- */
 const TUNNEL=[];
 for(const k of[0,3,1,2])for(const l of L)if(l.k==k){l.P=ab(l.P,k==2?10:8);l.w=HB[k];const s=l.s=bogen(l.P),n=l.P.length;if(n<2){l.weg=1;continue}let z=weich(l.P.map(p=>roh(...p)),s,k==2?9:k==1?14:20);
   const setz=i=>{const p=l.P[i];let b=kn(...p);if(b){if(b[3])l[i?'e1':'e0']=1;return b[2]}const a=an(p[0],p[1],4.5,o=>o.k<4);return a?a.z:null},A=setz(0),B=setz(n-1),R=k==2?26:45;
   const da=A==null?0:A-z[0],db=B==null?0:B-z[n-1],ra=R+Math.abs(da)*9,rb=R+Math.abs(db)*9,g=s[n-1];z=z.map((q,i)=>{let u=1-sm(0,Math.min(ra,g||1),s[i]),v=1-sm(0,Math.min(rb,g||1),g-s[i]);return q+da*u+db*v});l.z=z;
   if(A==null)K.push([...l.P[0],z[0],0]);if(B==null)K.push([...l.P[n-1],z[n-1],0]);lauf(l,l.w+13);l.frei=[A==null,B==null]}
 /* offene Enden der Hauptstrasse sind Tunnelportale */
 for(const l of L)if(l.k==0||l.k==3)for(const e of[0,1]){const n=l.P.length;if(n<4||!l.frei?.[e])continue;const p=l.P[e?n-1:0],q=l.P[e?n-4:3];if(!drin(p[0],p[1],60)||L.some(m=>m!=l&&m.k<4&&m.P.some(r=>Math.hypot(r[0]-p[0],r[1]-p[1])<9)))continue;const d=Math.hypot(p[0]-q[0],p[1]-q[1])||1,r=[(p[0]-q[0])/d,(p[1]-q[1])/d];/* nur wo der Berg vor der Strasse ansteigt */if(roh(p[0]+r[0]*28,p[1]+r[1]*28)<l.z[e?n-1:0]+3.2)continue;TUNNEL.push({p,r,z:l.z[e?n-1:0],w:l.w});l[e?'e1':'e0']=2}
 G.forEach(c=>{for(const o of c)if(o.k<4){const l=o.l;if(o.ax==l.P[0][0]&&o.ay==l.P[0][1])o.e0=l.e0;if(o.bx==l.P[l.P.length-1][0]&&o.by==l.P[l.P.length-1][1])o.e1=l.e1}});
 for(const l of BR)lauf(l,l.w+2);
 /* Galerien: welche Seite liegt am Berg */
 for(const l of L)if(l.k==3&&!l.weg)l.berg=(()=>{let s=0;for(let i=1;i<l.P.length;i++){const a=l.P[i-1],b=l.P[i],m=Math.hypot(b[0]-a[0],b[1]-a[1])||1,qx=(b[1]-a[1])/m,qy=-(b[0]-a[0])/m;s+=roh(a[0]+qx*11,a[1]+qy*11)-roh(a[0]-qx*11,a[1]-qy*11)}return s>0?1:-1})();
 /* ---- Seen ---- */
 const SE=[];for(const l of L)if(l.k==9){const P=l.P,Z=P.map(p=>roh(...p)).sort((a,b)=>a-b),o={P,z:Z[Math.floor(Z.length*.15)]-.1,x0:1e9,x1:-1e9,y0:1e9,y1:-1e9};for(const[x,y]of P){o.x0=Math.min(o.x0,x);o.x1=Math.max(o.x1,x);o.y0=Math.min(o.y0,y);o.y1=Math.max(o.y1,y)}SE.push(o)}
 const SG=new Map();for(const o of SE)for(let i=Math.floor((o.x0-9)/C);i<=Math.floor((o.x1+9)/C);i++)for(let j=Math.floor((o.y0-9)/C);j<=Math.floor((o.y1+9)/C);j++){const k=key(i,j);(SG.get(k)||SG.set(k,[]).get(k)).push(o)}
 const see=(x,y,k)=>{const S=SG.get(k);if(!S)return null;let b=9,e=null;for(const o of S){if(x<o.x0-9||x>o.x1+9||y<o.y0-9||y>o.y1+9)continue;let d=1e9,in_=false;const P=o.P;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],c=P[j],dx=c[0]-a[0],dy=c[1]-a[1],t=cl(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1);d=Math.min(d,Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t));if((a[1]>y)!=(c[1]>y)&&x<dx*(y-a[1])/dy+a[0])in_=!in_}if(in_)d=-d;if(d<b){b=d;e=o}}return e?{e:b,z:e.z}:null};
 /* ---- Abstaende an einer Stelle: S Strasse, F Fahrweg, B Wasser. e ist der Abstand zum Rand, innen negativ ---- */
 const M={rs:9,rf:9,z:0,q:0,ww:9,wz:0,wk:0,gal:null},schau=(x,y,c)=>{M.rs=M.rf=M.ww=99;M.gal=null;let zs=0,gs=0;for(const o of c){if(o.k>=4&&o.k<=6)continue;const dx=o.bx-o.ax,dy=o.by-o.ay,t0=((x-o.ax)*dx+(y-o.ay)*dy)/o.l2,t=t0<0?0:t0>1?1:t0,d=Math.hypot(x-o.ax-dx*t,y-o.ay-dy*t);
   if(o.k>6){const e=d-(o.wa+(o.wb-o.wa)*t);if(e<M.ww){M.ww=e;M.wz=o.za+(o.zb-o.za)*t;M.wk=o.k}continue}
   let e=d-o.w;if(t0>1&&o.e1||t0<0&&o.e0){/* gerades Ende vor Bruecke und Tunnel */const v=t0>1?(t0-1)*Math.sqrt(o.l2):-t0*Math.sqrt(o.l2),q=Math.abs((x-o.ax)*dy-(y-o.ay)*dx)/Math.sqrt(o.l2)-o.w;e=Math.max(q,0)+v*(1+(t0>1?o.e1:o.e0))*.9+.02}
   if(e>14)continue;const g=1/(.25+Math.max(0,e))**3;zs+=g*(o.za+(o.zb-o.za)*t);gs+=g;if(o.k==2){if(e<M.rf)M.rf=e}else if(e<M.rs){M.rs=e;if(o.k==3)M.gal={v:((x-o.ax)*dy-(y-o.ay)*dx)/Math.sqrt(o.l2)*o.l.berg,t0,o};else M.gal=null}}
  M.z=gs?zs/gs:0;return M};
 const GH=5.7;/* Gelaende an Wege und Wasser anpassen */W.form=(x,y,h)=>{const k=key(Math.floor(x/C),Math.floor(y/C)),c=G.get(k);if(c){const m=schau(x,y,c),p=pist(x,y),e=Math.min(m.rs,m.rf);
   if(m.ww<8){/* Bachbett. Unter Strassen und Pisten fliesst er im Rohr */const f=m.wk==8,q=(1-sm(.12,.45,p))*sm(.6,2.6,e)*(1-sm(4,8,m.ww))*(f?1:mix(1,.55,sm(1750,2050,m.wz)));if(q>0){const b=m.ww<=0?m.wz-.12*Math.min(1,-m.ww):Math.max(m.wz+.1,Math.min(h,m.wz+.12+m.ww*(f?.62:.8)));h+=(b-h)*q}}
   if(e<14){const st=m.rs<m.rf+.5,q=(st?1:1-sm(.15,.6,p))*(1-sm(8,14,e));if(q>0){const s=st?.85:.75,u=Math.max(0,e-(st?.7:.3));let b=e<=0?m.z:cl(h,m.z-u*s,m.z+u*1.15);if(st&&e>-.2&&e<3&&p<.5)b+=(.42+.3*sm(1330,1480,m.z))*Math.exp(-(((e-1.3)/.85)**2))*(1-p*2);
     if(m.gal&&m.gal.v>0&&e>3.6&&m.gal.t0>-.02&&m.gal.t0<1.02)b=Math.max(b,m.z+GH+.25-Math.max(0,e-6)*.45);h+=(b-h)*q}}}
  if(SG.size){const s=see(x,y,k);if(s&&s.e<8)h=s.e<0?s.z:mix(s.z,h,sm(0,8,s.e))}return h};
 /* Fahrbahn einer Bruecke oder Dach einer Galerie, wenn jemand (Hoehe z) darauf steht */
 W.deck=(x,y,z)=>{const c=G.get(key(Math.floor(x/C),Math.floor(y/C)));if(!c)return null;let b=null;for(const o of c){if(o.k<3||o.k>6)continue;const dx=o.bx-o.ax,dy=o.by-o.ay,t=((x-o.ax)*dx+(y-o.ay)*dy)/o.l2;if(t<0||t>1)continue;let v=((x-o.ax)*dy-(y-o.ay)*dx)/Math.sqrt(o.l2);if(o.k==3)v=v*o.l.berg>0?Math.abs(v)-3.6:Math.abs(v);v=Math.abs(v);if(v>o.w+(o.k==3?1:.3))continue;const h=o.za+(o.zb-o.za)*t+(o.k==3?GH+.35:.07);if(z>h-1.3&&(b==null||h>b))b=h}return b};
 /* Belag unter den Ski: [Strasse, Wasser, See], 0 bis 1 */
 const NIX=[0,0,0,0];W.belag=(x,y)=>{const k=key(Math.floor(x/C),Math.floor(y/C)),c=G.get(k),s=see(x,y,k);if(!c&&!s)return NIX;let a=0,b=0,w=0;if(c){const m=schau(x,y,c);a=1-sm(-.3,.4,m.rs);w=1-sm(-.3,.4,m.rf);const p=pist(x,y);b=(1-sm(-.25,.2,m.ww))*(m.rs>.6&&m.rf>.6?1:0)*(p<.3?1:0)*(1-sm(1750,1950,m.wz))*(m.wk==8?2:1)}return[a,b,s&&s.e<0?1:0,w]};
 /* frei fuer Baeume und Felsen, r Abstand */
 W.frei=(x,y,r)=>{const k=key(Math.floor(x/C),Math.floor(y/C)),c=G.get(k);if(c){const m=schau(x,y,c);if(m.rs<r+1.6||m.rf<r+.6||m.ww<r+.2)return false;for(const o of c)if(o.k>3&&o.k<7){const e=an(x,y,o.w+r+1.5,q=>q==o);if(e)return false}}const s=see(x,y,k);return!s||s.e>r+.5};
 /* ---- Karten fuer den Shader ---- */
 const byt=(e,r)=>Math.max(0,Math.min(255,Math.round((e/r+1)*127.5))),N=512,TN=32,nah=new Uint8Array(N*N*4).fill(255),tn=new THREE.DataTexture(nah,N,N);tn.wrapS=tn.wrapT=THREE.RepeatWrapping;tn.magFilter=tn.minFilter=THREE.LinearFilter;tn.needsUpdate=true;
 const ist=new Array(256).fill(null),kachel=(i,j)=>{const a=((i%16)+16)%16,b=((j%16)+16)%16;if(ist[b*16+a]===i+'/'+j)return false;ist[b*16+a]=i+'/'+j;for(let v=0;v<TN;v++)for(let u=0;u<TN;u++){const x=i*TN+u+.5,y=j*TN+v+.5,k=key(Math.floor(x/C),Math.floor(y/C)),c=G.get(k),s=SG.size?see(x,y,k):null,o=((b*TN+v)*N+a*TN+u)*4;let e0=6,e1=6,e2=6;if(c){const m=schau(x,y,c);e0=m.rs;e1=m.rf;e2=Math.max(m.ww,1.3-Math.min(m.rs,m.rf))}nah[o]=byt(e0,6);nah[o+1]=byt(e1,6);nah[o+2]=byt(s&&s.e<1?6:e2,6);nah[o+3]=byt(s?s.e:6,6)}return true};
 W.nach=(p,alle)=>{const i=Math.floor(p[0]/TN),j=Math.floor(p[1]/TN);let n=alle?1e9:3,neu=false;for(let r=0;r<=7&&n>0;r++)for(let a=-r;a<=r&&n>0;a++)for(let b=-r;b<=r&&n>0;b++)if(Math.max(Math.abs(a),Math.abs(b))==r&&kachel(i+a,j+b)){n--;neu=true}if(neu)tn.needsUpdate=true;WGU.wgn.value.x=p[0];WGU.wgn.value.y=p[1]};
 {/* fern: das ganze Gebiet mit 6,5 m, schmale Linien etwas breiter, damit sie nicht zerfallen */const A=ARL.nx,B=ARL.ny,EX=wx(ARL.x0),EY=wy(B+ARL.y0),f=new Uint8Array(A*B*2).fill(255),wxi=x=>(x-EX)/mp,wyi=y=>(y-EY)/mp,mal=(o,c,w)=>{const x0=wxi(o.ax),y0=wyi(o.ay),x1=wxi(o.bx),y1=wyi(o.by),R=2.6,dx=x1-x0,dy=y1-y0,l=dx*dx+dy*dy||1e-6;for(let i=Math.max(0,Math.floor(Math.min(y0,y1)-R));i<=Math.min(B-1,Math.max(y0,y1)+R);i++)for(let j=Math.max(0,Math.floor(Math.min(x0,x1)-R));j<=Math.min(A-1,Math.max(x0,x1)+R);j++){const X=j+.5-x0,Y=i+.5-y0,t=cl((X*dx+Y*dy)/l,0,1),e=byt(Math.hypot(X-dx*t,Y-dy*t)*mp-w,16),k=(i*A+j)*2+c;if(e<f[k])f[k]=e}};
  for(const l of L)if(l.k!=9&&l.z&&!l.weg&&l.k!=2&&l.k!=6)for(let i=1;i<l.P.length;i++){const a=l.P[i-1],b=l.P[i];mal({ax:a[0],ay:a[1],bx:b[0],by:b[1]},l.k>6?1:0,l.k==8?4.6:l.k==7?2.7:l.k==1||l.k==5?3.2:4.4)}
  const t=new THREE.DataTexture(f,A,B,THREE.RGFormat);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.unpackAlignment=1;t.needsUpdate=true;WGU.wgf.value?.dispose?.();WGU.wgf.value=t;WGU.wgb.value.set(EX,EY,A*mp,B*mp)}
 WGU.wgt.value?.dispose?.();WGU.wgt.value=tn;WGU.wgn.value.w=1;W.zeit=t=>{WGU.wgn.value.z=t%600};
 /* Galeriewaende als Hindernis auf Strassenhoehe */
 W.fest=f=>{for(const l of L)if(l.k==3&&!l.weg)for(let i=1;i<l.P.length;i++){const a=l.P[i-1],b=l.P[i],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,qx=(b[1]-a[1])/d*l.berg,qy=-(b[0]-a[0])/d*l.berg,n=Math.ceil(d/1.4);for(let j=0;j<n;j++){const t=(j+.5)/n;f({x:a[0]+(b[0]-a[0])*t+qx*(l.w+1),y:a[1]+(b[1]-a[1])*t+qy*(l.w+1),z:l.z[i-1]+(l.z[i]-l.z[i-1])*t,r:.8,h:5,haus:true})}for(let s=0;s<d;s+=5)f({x:a[0]+(b[0]-a[0])*s/d-qx*(l.w+.6),y:a[1]+(b[1]-a[1])*s/d-qy*(l.w+.6),z:l.z[i-1],r:.35,h:5,haus:true})}};
 /* ---- Bauwerke ---- */
 W.bauen=(G_,hoehe,felder,WEIT,dazu)=>{const m=schattig(new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})),BT='#a7a9a8',BD='#8b8e90',SN='#fbfdff',AS2='#c3c8ce',RS2='#8d939b',tief=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:5,polygonOffsetUnits:24}),AS='#8d9197';
  const netz=(b,x,y,z,r)=>{const o=new THREE.Mesh(b.geo(b.s),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;o.customDepthMaterial=tief;G_.add(o);WEIT.push([o,x,y,2600+r])};
  for(const l of BR){const[a,b]=l.P,x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,z=(l.z[0]+l.z[1])/2,B_=new STATION.Bau(),L_=l.len,u=[(b[0]-a[0])/L_,(b[1]-a[1])/L_],q=[u[1],-u[0]],w=l.w+.35,P=(s,v,h)=>[a[0]-x+u[0]*s+q[0]*v,a[1]-y+u[1]*s+q[1]*v,l.z[0]+(l.z[1]-l.z[0])*s/L_-z+h],holz=l.k==6&&L_<34;
   const bal=(s0,s1,v0,v1,h0,h1,f,o=f)=>{B_.v(P(s0,v0,h1),P(s1,v0,h1),P(s1,v1,h1),P(s0,v1,h1),o).v(P(s0,v0,h0),P(s1,v0,h0),P(s1,v1,h0),P(s0,v1,h0),f).v(P(s0,v0,h0),P(s1,v0,h0),P(s1,v0,h1),P(s0,v0,h1),f).v(P(s0,v1,h0),P(s1,v1,h0),P(s1,v1,h1),P(s0,v1,h1),f).v(P(s0,v0,h0),P(s0,v1,h0),P(s0,v1,h1),P(s0,v0,h1),f).v(P(s1,v0,h0),P(s1,v1,h0),P(s1,v1,h1),P(s1,v0,h1),f)};
   const f=holz?'#6e5238':BT;bal(-.6,L_+.6,-w,w,-.42,.05,f,l.k==6?SN:l.z[0]>1385?AS2:AS);for(const v of l.w>2.5?[-w*.7,0,w*.7]:[-w*.6,w*.6])bal(0,L_,v-.18,v+.18,-1.05,-.42,holz?'#5b432e':'#5d666c');const oben=l.z[0]>1385;
   if(l.k<6)for(const v of[-1,1]){/* Reifenspuren */const st=(p,q,f)=>B_.v(P(-.6,v*p,.062),P(L_+.6,v*p,.062),P(L_+.6,v*q,.062),P(-.6,v*q,.062),f);const rf=oben?RS2:'#5c6066';if(l.k==4){st(.45,1.35,rf);st(2.1,3,rf)}else st(.6,1.4,rf);/* Schnee am Rand der Fahrbahn */B_.v(P(0,v*(w-.3),.24),P(L_,v*(w-.3),.24),P(L_,v*(w-.95),.065),P(0,v*(w-.95),.065),SN);bal(0,L_,v*w-.16,v*w+.16,-.42,.27,BT,SN)}
   for(const v of[-1,1]){const n=Math.max(2,Math.round(L_/2.2)),gf=holz?'#7a5c3f':'#6b757c',r=holz?.07:.035;for(let i=0;i<=n;i++)B_.b(P(i/n*L_,v*w,0),P(i/n*L_,v*w,1.12),r,gf);for(const h of holz?[.55,1.1]:[.38,.62,.86,1.12])B_.b(P(0,v*w,h),P(L_,v*w,h),r*(h>1?1.25:.7),gf);if(holz)B_.v(P(0,v*w-.08,1.21),P(L_,v*w-.08,1.21),P(L_,v*w+.08,1.21),P(0,v*w+.08,1.21),SN)}
   for(const s of[-.5,L_-.5])bal(s,s+1,-w-.25,w+.25,-5,-.42,BD);/* Pfeiler bei langen Bruecken */if(L_>38){const n=Math.round(L_/24);for(let i=1;i<n;i++){const s=i/n*L_,p=P(s,0,0),g=hoehe(p[0]+x,p[1]+y),h=g-z-p[2];if(h<-1.8&&!an(p[0]+x,p[1]+y,5.5,o=>o.k<4))bal(s-.45,s+.45,-w*.75,w*.75,h-2,-1.0,BD)}}
   netz(B_,x,y,z,L_)}
  for(const l of L)if(l.k==3&&!l.weg){/* Lawinengalerie: Bergwand, Stuetzen zum Tal, verschneites Dach */const n=l.P.length;for(let i0=0;i0<n-1;i0+=8){const i1=Math.min(n-1,i0+8),[x,y]=l.P[i0],z=l.z[i0],B_=new STATION.Bau(),Q=[];for(let i=i0;i<=i1;i++){const a=l.P[Math.max(0,i-1)],b=l.P[Math.min(n-1,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,q=[(b[1]-a[1])/d*l.berg,-(b[0]-a[0])/d*l.berg],p=l.P[i];Q.push((v,h)=>[p[0]-x+q[0]*v,p[1]-y+q[1]*v,l.z[i]-z+h])}
    const w=l.w+.7;for(let i=0;i<Q.length-1;i++){const A=Q[i],B=Q[i+1],v=(p,q,f)=>B_.v(A(...p),B(...p),B(...q),A(...q),f);v([w,-.6],[w,GH-.6],BD);v([w,GH-.6],[-w-.5,GH-.75],'#7d8082');v([-w-.5,GH-.75],[-w-.5,GH],BT);v([w+4.6,GH+.32],[w+1,GH+.3],SN);v([w+1,GH+.3],[-w-.2,GH+.3],SN);v([-w-.2,GH+.3],[-w-.5,GH],SN);v([-w+.05,-.5],[-w+.05,.75],BT);v([-w-.3,-.5],[-w-.3,.75],BT);v([-w+.05,.75],[-w-.3,.75],SN);
     const t=Q[i];B_.b(t(-w-.12,-.5),t(-w-.12,GH-.7),.34,BT);if(i==0&&i0==0||i==Q.length-2&&i1==n-1){const e=i1==n-1&&i==Q.length-2?B:A;B_.v(e(w+.8,-.5),e(w+.8,GH+.3),e(w-.1,GH+.3),e(w-.1,-.5),BT)}}
    netz(B_,x,y,z,60)}}
  for(const t of TUNNEL){const B_=new STATION.Bau(),w=t.w+.6,[ux,uy]=t.r,P=(s,v,h)=>[ux*s+uy*v,uy*s-ux*v,h],n=12,In=[],Au=[];for(let i=0;i<=n;i++){const a=Math.PI*i/n,c=Math.cos(a),s=Math.sin(a);In.push([c*w,1.6+s*4.4]);Au.push([c*(w+1.6),1.6+s*6])}In.unshift([w,-.5]);In.push([-w,-.5]);Au.unshift([w+1.6,-.5]);Au.push([-w-1.6,-.5]);
   for(let i=0;i<In.length-1;i++){B_.v(P(0,...In[i]),P(0,...In[i+1]),P(0,...Au[i+1]),P(0,...Au[i]),BT);B_.v(P(0,...In[i]),P(0,...In[i+1]),P(7,...In[i+1]),P(7,...In[i]),'#26282b');B_.v(P(0,...Au[i]),P(0,...Au[i+1]),P(6,...Au[i+1]),P(6,...Au[i]),i>2&&i<11?SN:BD);if(i)B_.d(P(6.5,0,1),P(6.5,...In[i]),P(6.5,...In[i+1]),'#060708')}netz(B_,...t.p,t.z,20)}
  /* Schneestangen an der Hauptstrasse */
  {const S=[];for(const l of L)if(l.k==0&&!l.weg){const g=l.s[l.s.length-1];let i=1;for(let s=14;s<g-6;s+=32){while(l.s[i]<s)i++;const a=l.P[i-1],b=l.P[i],t=(s-l.s[i-1])/(l.s[i]-l.s[i-1]),d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;for(const v of[-1,1]){const x=a[0]+(b[0]-a[0])*t+(b[1]-a[1])/d*v*(l.w+.9),y=a[1]+(b[1]-a[1])*t-(b[0]-a[0])/d*v*(l.w+.9);if(!drin(x,y,-60)||pist(x,y)>.2)continue;const c=G.get(key(Math.floor(x/C),Math.floor(y/C)));if(c){const m=schau(x,y,c);if(m.rs<.5||m.rf<.4||m.gal)continue}S.push({x,y,z:hoehe(x,y)})}}}
   const teil=(z0,z1,f)=>{const g=new THREE.CylinderGeometry(.035,.035,z1-z0,5);g.rotateX(Math.PI/2);g.translate(0,0,(z0+z1)/2);return[g,schattig(new THREE.MeshLambertMaterial({color:f}))]},T_=[teil(-.4,1.2,'#e4681c'),teil(1.2,1.55,'#16181b'),teil(1.55,2.2,'#e4681c')],M_=new THREE.Matrix4();felder(S,q=>{for(const[g,k]of T_){const I=new THREE.InstancedMesh(g,k,q.length);q.forEach((o,i)=>{M_.makeTranslation(o.x,o.y,o.z);I.setMatrixAt(i,M_)});dazu(I,q,700)}});W.stangen=S.length}};
 /* ---- auf der Karte: zug(Punkte, Farbe, Breite) ---- */
 W.karte=(zug,m)=>{for(const l of L)if(l.k==9){zug(l.P,'#9cc4dd',0,true)}for(const[k,f,w]of[[7,'#6aa6cf',m>6?.7:1.1],[8,'#3f86bd',m>6?1.6:2.6]])for(const l of L)if(l.k==k)zug(l.P,f,w);if(m<7)for(const l of L)if((l.k==2||l.k==6)&&!l.weg)zug(l.P,'rgba(120,104,84,.65)',m<3?1.6:.8);for(const[ks,f,w]of[[[1,5],'#6d6a66',m>6?.8:2],[[0,3,4],'#4b4844',m>6?2:3.6],[[0,3,4],'#e9c46a',m>6?.9:2]])for(const l of L)if(ks.includes(l.k)&&!l.weg)zug(l.P,f,w)};
 W.L=L;W.BR=BR;W.TUNNEL=TUNNEL;W.SE=SE;W.G=G;return W}
