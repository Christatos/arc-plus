import sys;sys.path.insert(0,'/home/claude/t')
from h import *
import base64
g=sys.argv[2] if len(sys.argv)>2 else '2'
S=Spiel(w=1280,h=720,grafik=g);L=eval(open('/home/claude/t/'+sys.argv[1]).read())
S.ev('()=>{los();window.HAND=0;window.LN=null;const wi=a=>Math.atan2(Math.sin(a),Math.cos(a));let ph=1,tu=0;const P=Fahrt.prototype,B=Brett.prototype;for(const Q of[P,B]){if(!Object.hasOwn(Q,"schritt"))continue;const s0=Q.schritt;Q.schritt=function(dt,E){if(LN&&this==SP.F&&!E.auto){const F=this,L=LN.L;let b=1e9;for(let q=Math.max(0,LN.s-5);q<LN.s+30;q+=1.5){const a=L.an(Math.min(q,L.len)),d=(a[0]-F.p[0])**2+(a[1]-F.p[1])**2;if(d<b){b=d;LN.n=q}}LN.s=Math.max(LN.s,LN.n);const v=F.tempo(),[zx,zy]=L.an(Math.min(L.len,LN.s+Math.max(12,10+v))),zi=Math.atan2(zx-F.p[0],zy-F.p[1]),ys=Math.atan2(F.v[0],F.v[1]);tu+=dt;if(v>2&&wi(ys-zi)*ph>.62||tu>1.9){ph=-ph;tu=0}E={...E,x:Math.max(-1,Math.min(1,wi(zi+ph*.85*(1-Math.sqrt(b)/40)-(v>1.5?ys:F.psi))*1.6)),y:v<2?1:0,kante:.15,sprung:LN.sp&&LN.t>LN.sp&&LN.t<LN.sp+.5,auto:1};LN.t+=dt}return s0.call(this,dt,E)}}}')
S.p.add_style_tag(content='#hud,#touch,#karte,#ruf,#kopfz,.hud,#oben,#funk,button,#anz{opacity:0!important}body>*:not(canvas):not(#buehne){opacity:0!important}')
for i,o in enumerate(L):
    n,t,sek,uhr,brett=o[:5];
    S.ev('([n,t,u,b,sp])=>{const L=WELT.pl[n]?WELTGEB.piste(n):WELTGEB.route(n),s=L.len*t,[x,y,a,c]=L.an(s);if(!!b!=!!SP.F.brett)BRETT.sport(b?"brett":"ski");zustand("faehrt");const F=SP.F;F.neu();F.p=[x,y,SP.T.hoehe(x,y)];F.psi=Math.atan2(a,c);F.n=F.normal(x,y);const f=nrm(sub([a,c,0],mul(F.n,a*F.n[0]+c*F.n[1])));F.v=mul(f,13);F.wartet=F.steht=false;F.ruheH=0;if(u!=null){UHR=u;sonne(UHR)}SP.T.ort(F.p);SP.T.nach(F.p,true);for(let k=0;k<400;k++)SP.T.weiter?.(30,F.p);fleck(F.p,true);KAM.neu();LN={L,s,n:s,t:0,sp}}',[n,t,uhr,brett,o[5] if len(o)>5 else 0])
    S.p.set_viewport_size(dict(width=320,height=180));S.p.wait_for_function('LN.t>%f'%sek,timeout=120000,polling=50);S.p.set_viewport_size(dict(width=1280,height=720));S.p.wait_for_function('R3.domElement.width>1000&&LN.t>%f'%(sek+.25),timeout=60000,polling=50)
    r=S.ev('()=>{const c=R3.domElement;BILD.zeig(SZ,KA);return[c.toDataURL("image/jpeg",.92),SP.F.tempo()*3.6,SP.F.sturz,SP.z]}');open('/home/claude/t/z%d.jpg'%i,'wb').write(base64.b64decode(r[0].split(',')[1]));print(n,t,'%.0f km/h'%r[1],r[2],r[3],flush=True)
print([l for l in S.log if 'FEHLER' in l][:4]);S.zu()
from PIL import Image
n=len(L);A=Image.new('RGB',(1600,450*((n+1)//2)))
for i in range(n):A.paste(Image.open('/home/claude/t/z%d.jpg'%i).convert('RGB').resize((800,450)),(800*(i%2),450*(i//2)))
A.save('/home/claude/t/zz.jpg',quality=88)
