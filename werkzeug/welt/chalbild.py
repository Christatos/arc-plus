# Challenges mit Autopilot fahren: python3 chal.py ski|brett [x61,x62] [tempo] ; misst Ergebnis, Medaille, Zeit
import sys;sys.path.insert(0,'/home/claude/t')
from h import *
SZ_=eval(sys.argv[1]);W_,H_=int(sys.argv[2]),int(sys.argv[3]);B=0
S=Spiel(w=W_,h=H_,touch=True,grafik='2')
S.ev('''()=>{schleife=()=>{};window.Z0=zeichne;zeichne=()=>{};NEBEL.schalte(true);window.ST_={x:0,y:0,kante:0,sprung:false,nase:0,slide:0,dreh:0};const l0=lies;lies=dt=>{l0(dt);Object.assign(EIN,ST_)};Math.random=(()=>{let s=77;return()=>(s=(s*48271)%2147483647)/2147483647})();const r0=ruf;window.RUF=[];ruf=(a,b)=>{RUF.push(a+(b?' / '+b:''));r0(a,b)}}''')
S.ev('()=>{window.PR=[]}')

from PIL import Image
T_=[]
for n,(k,bis,brett,warte) in enumerate(SZ_):
    tat=S.ev('k=>WELTAUFG[k][1].tat',k);S.ev('([b,w])=>{zeichne=()=>{};if(!!b!=BRETT.an())BRETT.sport(b?"brett":"ski");window.WARTE=w?eval(w):null}',[brett,warte]);S.ev('k=>{RUF.length=0;GESCHICHTE.start(k)}',k);S.p.wait_for_function('GESCHICHTE.L&&SP.z=="faehrt"',timeout=60000)
    r=S.ev('''([tat,zt,BIS])=>{const T=SP.T,l=GESCHICHTE.L,wi=a=>Math.atan2(Math.sin(a),Math.cos(a)),c=(v,a,b)=>Math.max(a,Math.min(b,v));const stelle=s=>{const P=l.P;let i=1;while(i<P.length-1&&P[i][2]<s)i++;const a=P[i-1],b=P[i],f=(s-a[2])/((b[2]-a[2])||1),x=(b[0]-a[0]),y=(b[1]-a[1]),q=Math.hypot(x,y)||1;return[a[0]+x*f,a[1]+y*f,x/q,y/q]};
     let t=0,ph=1,tu=0,st=0,war=0,still=0,mx=0,sp_=0,tl=0,log=[],ls=0;const dt=1/30;while(t<1000){const F=SP.F;if(l.am>.5||GESCHICHTE.L!==l||l.s>=BIS&&(!window.WARTE||WARTE()))break;if(l.s>=BIS-25||BIS-l.s<40)zeichne=Z0;const v=F.tempo(),s=Math.max(l.s,0);let la=c(10+v*1.1,12,34),z=stelle(Math.min(l.len,s+la)),ziel=zt;
      /* Ziele an der Strecke */if(tat=='rail'&&l.sch_){const R=T.rails.L.map(R=>({R,s:0,d:Math.hypot(R.x-F.p[0],R.y-F.p[1])})).filter(q=>{const a=(q.R.x-F.p[0])*q.R.ux+(q.R.y-F.p[1])*q.R.uy;return a>2&&a<95&&Math.abs((q.R.x-F.p[0])*q.R.uy-(q.R.y-F.p[1])*q.R.ux)<45}).sort((a,b)=>a.d-b.d)[0];if(R){const o=Math.max(0,Math.min(20,R.d*.45));z=[R.R.x-R.R.ux*o,R.R.y-R.R.uy*o]}}
      if(tat=='fang'&&l.gg){const q=l.gg[0].F.p,d=Math.hypot(q[0]-F.p[0],q[1]-F.p[1]);if(d<45){const w=l.gg[0].F.v;z=[q[0]+w[0]*Math.min(1,d/30),q[1]+w[1]*Math.min(1,d/30)];if(l.s>l.gg[0].s)ziel=6;else ziel=Math.hypot(w[0],w[1])+3}}if(tat=='tore'&&l.O_){const o=l.O_.find(o=>!o.ok&&!o.weg);if(o&&Math.hypot(o.p[0]-F.p[0],o.p[1]-F.p[1])<60)z=o.p}
      if(tat=='foto'&&l.ft){const o=l.ft.find(o=>!o.ok&&!o.weg);if(o&&Math.hypot(o.p[0]-F.p[0],o.p[1]-F.p[1])<70){z=o.p;ziel=30}}
      if(tat=='trick'){const K=WELTGEB.baue().KL.filter(k=>!k.nat&&!k.fl&&k.H>1.2);let b=null,bd=1e9;for(const k of K){const a=(k.x-F.p[0])*k.ux+(k.y-F.p[1])*k.uy,q=Math.abs((k.x-F.p[0])*k.uy-(k.y-F.p[1])*k.ux);if(a>1&&a<110&&q<30&&a<bd){bd=a;b=k}}if(b){const o=Math.min(25,bd*.45);z=[b.x-b.ux*o,b.y-b.uy*o];ziel=26}}
      if(['zeit','bahn','rennen','flieh','blitz','hoch'].includes(tat)||tat=='fang'&&ziel==zt)ziel=Math.max(zt,tat=='zeit'||tat=='hoch'?zt:28);
      const zi=Math.atan2(z[0]-F.p[0],z[1]-F.p[1]),ys=v>1.5?Math.atan2(F.v[0],F.v[1]):F.psi;tu+=dt;const am=tat=='schwung'?1.05:tat=='glas'?0:.0+c((v-ziel)/5,0,1)*1.0;if(tat=='schwung'?tu>.95:(v>2&&wi(ys-zi)*ph>am*.8||tu>2)){ph=-ph;tu=0}
      const dr=wi(zi+ph*am*c(1-l.qw/30,.2,1)-ys);let E={x:c(dr*1.6,-1,1),y:0,kante:0,sprung:false,dreh:0};if(v>ziel+7)E.y=-.5;else if(ziel>=28&&Math.abs(dr)<.15)E.y=.9;if(v<2.5)E={x:c(wi(zi-F.psi)*1.2,-1,1),y:1,kante:0,sprung:false,dreh:0};
      if(tat=='glas'&&v>2.5){E.x=c(dr*.8,-.45,.45);E.y=v>zt?-.35:0}if(F.schiene){E.x=1;E.y=0}
      if(tat=='trick'||tat=='kuer'||tat=='foto'&&l.ft.some(o=>!o.ok&&!o.weg&&Math.hypot(o.p[0]-F.p[0],o.p[1]-F.p[1])<16)){if(!F.air&&!F.schiene){const kante=tat=='trick'?(()=>{for(const k of WELTGEB.baue().KL){if(k.nat||k.fl)continue;const a=(k.x-F.p[0])*k.ux+(k.y-F.p[1])*k.uy;if(a>-.5&&a<30&&Math.abs((k.x-F.p[0])*k.uy-(k.y-F.p[1])*k.ux)<k.w)return a/Math.max(v,3)}return 9})():(sp_+=dt)%1.1<.6?.3:0;E.sprung=tat=='trick'?kante<.9&&kante>.09:kante>.1}else if(!F.schiene){E.x=F.bis>.5?1:0;E.y=0}}
      if(F.sturz>0){E.sprung=(t*6|0)%2==0}
      ST_=E;if(v<.7&&!F.air&&!(l.cd>0))still+=dt;else still=0;if(still>8){log.push('haengt '+Math.round(l.s));break}takt(dt);t+=dt;if(F.sturz>0&&!war)st++;war=F.sturz>0;mx=Math.max(mx,v);if(tat=='blitz'&&l.s>ls+40){ls=l.s;PR.push([Math.round(l.s),Math.round(v*3.6)])}}
     const m=l.m,o={t:+t.toFixed(0),uz:+(l.uz||0).toFixed(1),s:Math.round(l.s),len:Math.round(l.len),am:!!l.am,med:l.med??(()=>{try{return GESCHICHTE.L?-1:-2}catch(e){return-3}})(),st,mx:Math.round(mx*3.6),rP:SP.F.rP,pk:Math.round(SP.F.punkte||0),bt:l.bt,hm:Math.round(l.hm||0),fl:Math.round(l.fl||0),sw:l.sw,su:l.su,gl:Math.round(l.gl||0),fg:l.fg,tore:l.O_?.filter(r=>r.ok).length,foto:l.ft?.filter(r=>r.ok).length,law:l.sturz,pl:l.gg&&l.zi!=null?1+l.gg.filter(g=>g.zeit!=null&&g.zeit<=l.zi).length:null,log,ruf:RUF.slice(-7)};return o}''',[tat,15,bis])
    print(S.ev('()=>{const l=GESCHICHTE.L,g=l.gg?.[0];return{p:SP.F.p,s:l.s,so:SO.intensity,hi:HIM.intensity,ex:R3.toneMappingExposure,g:g&&{p:g.F.p,s:g.s,keys:Object.keys(g).join(),vis:g.f?.g.visible,pos:g.f?.g.position.toArray(),par:!!g.f?.g.parent,pv:g.f?.g.parent?.visible}}}'))
    S.ev('()=>{const F=SP.F;SP.T.nach(F.p,true);for(let k=0;k<300;k++)SP.T.weiter?.(30,F.p);fleck(F.p,true);zeichne=Z0;for(let i=0;i<14;i++)takt(1/60);BILD.zeig(SZ,KA)}');f='/home/claude/t/s%d.png'%n;S.ev('()=>{window.SB=setInterval(()=>BILD.zeig(SZ,KA),60)}');S.p.wait_for_timeout(700);S.bild(f);S.ev('()=>clearInterval(SB)');print(k,{a:r[a] for a in('s','med','ruf')});T_.append(f);S.ev('()=>{zustand("menu")}')
sp=4 if H_>W_ else 2;z=(len(T_)+sp-1)//sp;A=Image.new('RGB',(W_*sp,H_*z))
for i,f in enumerate(T_):A.paste(Image.open(f).convert('RGB'),((i%sp)*W_,(i//sp)*H_))
A.save('/home/claude/t/zz.jpg',quality=88);print([x for x in S.log if 'FEHLER' in x][:4]);S.zu()
