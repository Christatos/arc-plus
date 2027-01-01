import subprocess,re
R='/home/claude/arc-plus/'
def lies(f):return subprocess.check_output(['git','-C',R,'show','main:'+f]).decode()
def setz(f,T):
    s=lies(f)
    for a,b in T:
        assert s.count(a)==1,(f,s.count(a),a[:90]);s=s.replace(a,b)
    open(R+f,'w',encoding='utf8').write(s)
setz('arlberg.js',[("WG.karte((P,c,w,voll)=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](","WG.karte((P,c,w,voll)=>{g.beginPath();P.forEach((p,i)=>g[i&&p.r==null?'lineTo':'moveTo']("),
 ("||w==1&&zuf(s+.77)>.16||EB&&echt_(x,y))continue;","||w==1&&zuf(s+.77)>.16||/* lichter Wald zum Durchfahren */w==4&&zuf(s+.77)>.40||EB&&echt_(x,y))continue;"),
 ("art=FORST.wahl(s,z,feld(x/110+31,y/130)),jung=w==1||","art=GP.baumArt?.(x,y,z,s)??FORST.wahl(s,z,feld(x/110+31,y/130)),jung=w==1||"),
 ("+.07*feld(x/43,y/43+20),-.03,.28)}}}","+.07*feld(x/43,y/43+20),-.03,.28)-(GP.haft?.(x,y)||0)}}}"),
 ("  h=hang(x,y,WG.form(x,y,h));","  if(GP.form)h=GP.form(x,y,h);h=hang(x,y,WG.form(x,y,h));"),
 (":FM[z]==2?1:0;toen(",":FM[z]==2?1:FM[z]==4?.5:0;toen("),
 ("PW[k]>40?0:FM[k]==2?.25:FM[k]==1?.09:0","PW[k]>40?0:FM[k]==2?.25:FM[k]==1?.09:FM[k]==4?.14:0"),
 ("if(FM[k]==2){r0=150*s;","if(FM[k]==4){r0=196*s;r1=214*s;r2=206*s}if(FM[k]==2){r0=150*s;"),
 ("<(fein?3900:3000);if(b.n)b.n.visible=v;/* weit draussen deckt der Dunst alles zu */b.w.visible=!v&&d<13500}","<(fein?3900:3000);if(b.n)b.n.visible=v;/* weit draussen deckt der Dunst alles zu */b.w.visible=!v&&d<(GP.weit||13500)}"),
 ("const T={name:GP.name||'Arlberg',fog:[1000,11500],","const T={name:GP.name||'Arlberg',fog:GP.fog||[1000,11500],sicht:GP.sicht,"),
 ("return Math.max(0,t*bf)},","return Math.max(0,t*bf*(GP.pulver?.(x,y)??1))},"),
 ("/* gleich alles rundherum","/* gleich alles rundherum") if False else ("z)+(GP.latsche||0);","z)+(GP.latsche?.call?GP.latsche(x,y):GP.latsche||0);") if 0 else ("-.5*(1-sm(GZ.latsch[0],GZ.latsch[1],z))+(GP.latsche||0);","-.5*(1-sm(GZ.latsch[0],GZ.latsch[1],z))+(GP.latsche?.call?GP.latsche(x,y):GP.latsche||0);"),
 ("if(GP.zusatz)yield*GP.zusatz({G,T,hoehe,","if(GP.zusatz)yield*GP.zusatz({G,T,hoehe,roh,pist,schattig,"),("GP.hindernisse?.({wx,wy,hoehe,FEST,klotz})","GP.hindernisse?.({wx,wy,hoehe,pist,FEST,klotz})"),
 ("...(D.q?['q','t','n']:[])])","...(D.q?['q','t','n']:[]),/* was ein Gebiet sonst noch gepackt mitbringt */...(D.zus||[])])"),("const[h,w,p,f,q,t,n]=(yield Promise.all(R)).map(b=>new Uint8Array(b));","const R_=(yield Promise.all(R)).map(b=>new Uint8Array(b)),[h,w,p,f,q,t,n]=R_;(D.zus||[]).forEach((k,i)=>{D[k+'b']=R_[R_.length-D.zus.length+i];D[k]=null});")])
 
setz('wege.js',[("float gr2_=max(.012,ho2_.r)","/* weit draussen am Meer spiegelt sich nur noch der Himmel */if(gebK[0].w>.5&&vP_.z<2.)ho2_.r*=1.-smoothstep(500.,2600.,dist_);float gr2_=max(.012,ho2_.r)"),
 ("for(const[k,...z]of GEBIET.P.wegneu||[]){","/* Loecher in Seen (Inseln, Art 11) haengen am See davor: der erste Punkt jedes Rings kennt den letzten (r) */for(let i=L.length;i--;)if(L[i].k==11){let j=i;while(L[j].k==11)j--;const P=L[j].P;if(P[0].r==null)P[0].r=P.length-1;L[i].P[0].r=0;L[j].loch=(L[j].loch||[]);L[j].loch.unshift(L[i].P);L.splice(i,1)}for(const l of L)if(l.loch)for(const Q of l.loch){Q[0].r=l.P.length+Q.length-1;l.P.push(...Q)}if(GEBIET.D.seez){let i=0;for(const l of L)if(l.k==9)l.z9=GEBIET.D.seez[i++]}for(const[k,...z]of GEBIET.P.wegneu||[]){"),
 ("for(const l of wegLinien())L.push({...l,P:l.P.map(p=>[wx(p[0]),wy(p[1])])});","for(const l of wegLinien())L.push({...l,P:l.P.map(p=>{const q=[wx(p[0]),wy(p[1])];if(p.r!=null)q.r=p.r;return q})});"),
 ("o={P,z:Z[Math.floor(Z.length*.15)]-.1,","o={P,z:l.z9??Z[Math.floor(Z.length*.15)]-.1,"),
 ("const P=o.P;for(let a=0,b=P.length-1;a<P.length;b=a++){const A=P[a],B=P[b],","const P=o.P;for(let a=0,b=P.length-1;a<P.length;b=a++){const A=P[a],B=P[A.r??b],"),
 ("const P=o.P;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],c=P[j],dx=c[0]-a[0],dy=c[1]-a[1],t=cl(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1);d=Math.min(","const P=o.P;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],c=P[a.r??j],dx=c[0]-a[0],dy=c[1]-a[1],t=cl(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1);d=Math.min("),
 ("for(let i=0,P=o.P,j=P.length-1;i<P.length;j=i++){const a=P[i],c=P[j],dx=c[0]-a[0],dy=c[1]-a[1],t=cl(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1),u=","for(let i=0,P=o.P,j=P.length-1;i<P.length;j=i++){const a=P[i],c=P[a.r??j],dx=c[0]-a[0],dy=c[1]-a[1],t=cl(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1),u="),
 ("for(let i=0,P=o.P,j=P.length-1;i<P.length;j=i++){const a=P[i],c=P[j],dx=c[0]-a[0],dy=c[1]-a[1],t=cl(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1),X=","for(let i=0,P=o.P,j=P.length-1;i<P.length;j=i++){const a=P[i],c=P[a.r??j],dx=c[0]-a[0],dy=c[1]-a[1],t=cl(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1),X=")])
GK='vec3 gk_(vec2 p_){vec3 r_=vec3(0.);if(gebK[0].w>.5)for(int i=0;i<8;i++){vec4 g_=gebK[i];if(g_.z<1.)continue;float q_=1.-smoothstep(.72,1.05,distance(p_,g_.xy)/g_.z);if(g_.w>1.5)r_.y=max(r_.y,q_);else r_.x=max(r_.x,q_);}return r_;}\\n'
FA='{/* Gebiete mit eigenem Gestein: rötlicher Dolomit, blaues Gletschereis (gebK, siehe welt.js) */vec3 gk=gk_(vP_.xy);fa=mix(fa,mix(vec3(.25,.175,.135),vec3(.62,.455,.36),v_),gk.x*.85);fa=mix(fa,mix(vec3(.05,.24,.38),vec3(.55,.80,.90),v_),gk.y*.92);}'
setz('schnee.js',[("function bergMat(o={}){","/* Kreise mit eigenem Gestein: Mitte, Radius, Art (1 Dolomit, 2 Eis) */const GEBK={value:Array.from({length:8},()=>new THREE.Vector4())},gebStell=T=>{for(let i=0;i<8;i++){GEBK.value[i].set(...(T.gebK?.[i]||[0,0,0,0]));if(SP.berg!='frei')BLU.value[i].set(...(T.blu?.[i]?[...T.blu[i],1]:[0,0,0,0]))}};\nfunction bergMat(o={}){"),
 ("blu:BLU,kon:KON,glitz:GLITZ","blu:BLU,gebK:GEBK,kon:KON,glitz:GLITZ"),
 ("uniform vec4 blu[8];\\n'+","uniform vec4 blu[8];uniform vec4 gebK[8];\\n"+GK+"'+"),
 ("art<.5){float bl_=0.;","art<.5||gebK[0].w>.5){float bl_=0.;"),
 ("smoothstep(.56,.72,r_.r)*(.35+.35*kalk));fa*=1.-.42*smoothstep(.47,.33,r_.r)*(1.-.4*kalk);","smoothstep(.56,.72,r_.r)*(.35+.35*kalk));fa*=1.-.42*smoothstep(.47,.33,r_.r)*(1.-.4*kalk);"+FA),
 (" fels_*=1.-wd_;\n"," fels_*=1.-wd_;\n if(gebK[0].w>.5){/* Gletscher: wo er steiler wird, schaut das blaue Eis heraus */vec3 gk=gk_(vP_.xy);if(gk.y>.02){float i_=gk.y*smoothstep(.975,.875,N0.z+(gr_.r-.5)*.17+(mi_.r-.5)*.07);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.24,.52,.70),vec3(.74,.88,.95),clamp(.5+(mi_.r-.5)*1.6+(gr_.b-.5)*.9,0.,1.)),i_*.85);}}\n")])
setz('fels.js',[("{rn:RAUSCH,nes:NES,sart:SART,sonne:SONNE,kon:KON}","{rn:RAUSCH,nes:NES,sart:SART,sonne:SONNE,kon:KON,gebK:GEBK}"),("uniform float nes,sart;vec3 fn_;float fs_;\\n'+","uniform float nes,sart;vec3 fn_;float fs_;uniform vec4 gebK[8];\\n"+GK+"'+"),
 ("vec3(.21,.20,.19),vec3(.50,.465,.415),v_),kalk);\n  fa*=1.-.55","vec3(.21,.20,.19),vec3(.50,.465,.415),v_),kalk);"+FA+"\n  fa*=1.-.55")])
setz('japan.js',[(" {const k=HUETTE.KIRCHEN.find(k=>/Zug/.test(k[0]))[1]();"," if(KIR){const k=HUETTE.KIRCHEN.find(k=>/Zug/.test(k[0]))[1]();")])
# Menue und Listen
setz('bergladen.js',[("NAME={arl:'Arlberg',","NAME={welt:'Freie Berge',arl:'Arlberg',"),("SKRIPTE=101","SKRIPTE=102"),(" KURVE={arl:"," KURVE={welt:[[0,0],[2,.104],[82,.134],[1833,.233],[2910,.27],[5835,.337],[11613,.403],[13430,.467],[15724,.537],[18626,.602],[20286,.668],[25495,.734],[28145,.802],[29186,.872],[29222,.934],[29285,1]],arl:")])
setz('start.js',[("{const TEXT={loser:","{const TEXT={welt:'Zwölf Gebiete auf 24 mal 24 km, von 4660 m bis ans Meer',loser:")])
setz('profil.js',[("(arl|loser|berg5","(arl|loser|welt|berg5")])
s=lies('spiel.js')
setz('spiel.js',[("const BERGE=['arl','loser','frei'];","const BERGE=['arl','loser','frei','welt'];"),("const ORTE={frei:[","const ORTE={welt:WELTGEB.starts,frei:["),("SPM.value.w=1;sonne();SP.F=null}","SPM.value.w=1;gebStell(T);KA.far=T.sicht||26000;KA.updateProjectionMatrix();sonne();SP.F=null}")])
setz('index.html',[("der Arlberg oder Loser und Tauplitz in echtem Gelände oder ein erfundener Riesenberg mit Lawine, Klippen, Kirschhainen und Funpark.","der Arlberg oder Loser und Tauplitz in echtem Gelände, ein erfundener Riesenberg mit Lawine und Kirschhainen oder zwölf erfundene Berggebiete vom Gipfel bis ans Meer."),("[data-s=haus] #berge button{height:62px}}","[data-s=haus] #berge button{height:62px;padding-bottom:6px;font-size:16px}}"),("[data-s=haus] #berge{grid-template-columns:repeat(3,minmax(0,1fr))}","[data-s=haus] #berge{grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}"),("height:104px;padding:0 10px 8px;display:flex;align-items:flex-end;overflow:hidden;border-radius:10px;background:#1c4f8f center/cover;font:700 clamp(18px,5.2vw,23px)/1","height:104px;padding:0 8px 8px;display:flex;align-items:flex-end;overflow:hidden;border-radius:10px;background:#1c4f8f center/cover;font:700 clamp(17px,4.5vw,21px)/1"),("#berge [data-b=arl]{background-image:url(berg-arl.jpg)!important}","#berge [data-b=welt]{background-image:url(berg-welt.jpg)!important}#berge [data-b=arl]{background-image:url(berg-arl.jpg)!important}"),('<button data-b="arl" aria-pressed="false">Arlberg</button>','<button data-b="welt" aria-pressed="false">Freie Berge</button><button data-b="arl" aria-pressed="false">Arlberg</button>'),('<script src="loser.js"></script>','<script src="loser.js"></script><script src="welt.js"></script>')])
setz('geschichte.js',[("$('cGe').hidden=!GEBIET.echt(wB);","$('cGe').hidden=!GEBIET.echt(wB)||!hier().length;")])
setz('kicker.js',[("function haenge(T){if(T.kante){","function haenge(T){if(T.ohneK){"),("T.kante=p=>{if(!F_.size)return false;","const kG=T.kante;T.kante=p=>{if(kG?.(p))return true;if(!F_.size)return false;")])
print('eingebaut')

import json
w=open('/home/claude/welt/welt_src.js',encoding='utf8').read().replace('/*STARTS*/[]',json.dumps(json.load(open('/home/claude/welt/starts.json')),ensure_ascii=False))
open(R+'welt.js','w',encoding='utf8').write(w)
