from auto import *
import time
S=Spiel(w=640,h=360)
S.ev('()=>{schleife=()=>{}}')
D=S.ev('()=>({r:GEBIET.LISTE?0:0})') if 0 else None
NA=S.ev('()=>{const d=WELT;return{r:d.routen.map(r=>r[1]),p:Object.keys(d.pl)}}')
brett=len(sys.argv)>1 and sys.argv[1]=='brett'
if brett:S.ev('()=>{BRETT.sport("brett")}')
print(S.ev('SP.F.constructor.name+" "+SP.F.k'))
def eine(art,n,ziel):
    return S.ev('([a,n,z])=>{const L=a=="r"?WELTGEB.route(n):WELTGEB.piste(n);return (%s)([L,z,Math.min(900,L.len/5+60),0])}'%AUTO,[art,n,ziel])
sig=[n for n in NA['r'] if n in S.ev('()=>WELTGEB.sign||[]')] if 0 else NA['r']
for n in (sys.argv[2].split(',') if len(sys.argv)>2 else sig):
    r=eine('r',n,15);print('%-22s %5d/%5d m %4d hm %4d s  Ø%3d max%4d km/h  Spr %2d max %.1f s  abw %3d  Stuerze %s haengt %s langsam %d s %s'%(n,r['s'],r['len'],r['hm'],r['t'],r['mittel'],r['max'],r['sp'],r['lmax'],r['lang'],r['stu'],r['haeng'],r['slow'],' '.join(r['lg'])),flush=True)
for n in NA['p'] if len(sys.argv)<3 else []:
    r=eine('p',n,15);print('P %-20s %5d/%5d m %4d hm %4d s  Ø%3d max%4d km/h  Spr %2d max %.1f s  abw %3d  Stuerze %s haengt %s langsam %d s %s'%(n,r['s'],r['len'],r['hm'],r['t'],r['mittel'],r['max'],r['sp'],r['lmax'],r['lang'],r['stu'],r['haeng'],r['slow'],' '.join(r['lg'])),flush=True)
print('\n'.join(l for l in S.log[-6:] if 'GL Driver' not in l and '404' not in l));S.zu()
