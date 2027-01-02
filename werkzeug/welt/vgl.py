# gleiche Blicke alt und neu
from blick import *
import math,sys
S=Spiel(w=1200,h=675,grafik='3');fertig(S);nm=sys.argv[1]
L=[((7100,-2500),(7500,-3600),26,10),((-900,1500),(-1900,500),30,14.5),((5600,4900),(6000,3900),30,15),((1900,-700),(1100,-1900),30,11)]
for i,(a,b,hh,u) in enumerate(L):
    za,zb=S.ev('([a,b])=>[SP.T.hoehe(...a),SP.T.hoehe(...b)]',[a,b]);S.ev('()=>SZ.traverse(o=>{if(o.isSprite&&o.scale.x>6)o.layers.disableAll()})')
    blick(S,'/home/claude/t/vg_%s_%d.jpg'%(nm,i),[a[0],a[1],za+hh],[b[0],b[1],zb+hh*.4],56,u)
S.zu()
