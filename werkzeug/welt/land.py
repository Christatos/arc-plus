from blick import *
import math,sys
S=Spiel(w=1600,h=1200,grafik=sys.argv[1] if len(sys.argv)>1 else '3');fertig(S)
L=eval(open('/home/claude/t/land.txt').read())
for i,(n,t,hoch,w,ru,fov,uhr,zur) in enumerate(L):
    p=S.ev('([n,t])=>{const L=WELT.pl[n]?WELTGEB.piste(n):WELTGEB.route(n),q=L.an(L.len*t);return[q[0],q[1],SP.T.hoehe(q[0],q[1])]}',[n,t]);a=math.radians(w)
    c=[p[0]-math.sin(a)*zur,p[1]-math.cos(a)*zur];z=max(p[2],S.ev('c=>SP.T.hoehe(c[0],c[1])',c))+hoch
    S.ev('()=>SZ.traverse(o=>{if(o.isSprite&&o.scale.x>6)o.layers.disableAll()})')
    blick(S,'/home/claude/t/l%d.jpg'%i,[c[0],c[1],z],[c[0]+math.sin(a)*100,c[1]+math.cos(a)*100,z-math.tan(math.radians(ru))*100],fov,uhr)
S.zu()
from PIL import Image
n=len(L);A=Image.new('RGB',(1600,600*((n+1)//2)))
for i in range(n):A.paste(Image.open('/home/claude/t/l%d.jpg'%i).resize((800,600)),(800*(i%2),600*(i//2)))
A.save('/home/claude/t/ll.jpg',quality=88)
