# faehrt jede Schiene gerade an: kommt er hinauf, wie weit, faellt er?   python3 rail1.py ski|brett
import sys;sys.path.insert(0,'/home/claude/t')
from h import *
S=Spiel(w=320,h=180)
B=sys.argv[1]=='brett'
r=S.ev('''([b])=>{los();if(b)BRETT.sport('brett');zustand('faehrt');let ST=0;const T=SP.T,F=SP.F,o=[];if(!T.rails)return'keine';for(const R of T.rails.L){for(const v0 of[9,14,19]){F.neu();const s0=-34,x0=1.1;F.p=[R.x+R.ux*s0+R.uy*x0,R.y+R.uy*s0-R.ux*x0,0];F.p[2]=T.hoehe(F.p[0],F.p[1]);F.psi=R.psi;if(b){F.yaw=R.psi;F.gw=0}F.n=F.normal(F.p[0],F.p[1]);const f=nrm(sub([R.ux,R.uy,0],mul(F.n,R.ux*F.n[0]+R.uy*F.n[1])));F.v=mul(f,v0);F.wartet=F.steht=false;F.ruheH=0;F.beta=F.bs=0;T.ort(F.p);T.nach(F.p,true);let t=0,auf=null,ab=null,m=0,fall=0,ev=[],luft=0,zm=0;while(t<7){F.ereignis=null;{const X=F.p[0]-R.x,Y=F.p[1]-R.y,s=X*R.ux+Y*R.uy,x=X*R.uy-Y*R.ux,z=R.psi+Math.atan2(-(x-x0*.7),12)-Math.atan2(F.v[0],F.v[1]);ST=s<-16&&!F.schiene?Math.max(-1,Math.min(1,Math.atan2(Math.sin(z),Math.cos(z))*3)):0}F.schritt(1/60,{x:ST,y:0,kante:0,sprung:false,nase:0,slide:0});t+=1/60;if(F.ereignis)ev.push(F.ereignis.a+(F.ereignis.x?.n?':'+F.ereignis.x.n+' '+F.ereignis.x.p:''));if(F.schiene){if(auf==null)auf=[F.schiene.s,F.schiene.v,F.schiene.halt];m=F.schiene.s;fall=Math.max(fall,F.schiene.fall);zm=Math.max(zm,F.p[2]-T.hoehe(F.p[0],F.p[1]))}else if(auf!=null&&ab==null&&!F.air)ab=t;if(F.sturz)break;const s=(F.p[0]-R.x)*R.ux+(F.p[1]-R.y)*R.uy;if(s>R.l+14)break}o.push([R.n,v0,auf&&auf.map(x=>+x.toFixed(2)),+m.toFixed(1),R.l,+fall.toFixed(2),+zm.toFixed(2),F.sturz?'STURZ':'',ev.join(' | '),[Math.round(R.x),Math.round(R.y)]])}}return o}''',[B])
n=0
for a in r:
    gut=a[2] and a[3]>a[4]*.9 and not a[7];n+=bool(gut)
    if not gut or '-v' in sys.argv:print(a)
print(n,'von',len(r),'sauber',len(r)//3,'Schienen');print([l for l in S.log if 'FEHLER' in l or 'error' in l][:5]);S.zu()
