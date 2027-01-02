import numpy as np,sys
from PIL import Image,ImageDraw
from relief import ORTE
import pickle
Image.MAX_IMAGE_PIXELS=None
R=Image.open(sys.argv[1] if len(sys.argv)>1 else 'z8p.png')
W=[0,1,2,3,5,7,8,9,10,12,13,14] if len(sys.argv)<3 else eval(sys.argv[2])
B=Image.new('RGB',(4*480,3*480))
for q,k in enumerate(W):
    nm,x,y=ORTE[k];i=int((12288-y)/8);j=int((x+12288)/8);c=R.crop((j-118,i-118,j+118,i+118)).resize((472,472),Image.LANCZOS);ImageDraw.Draw(c).text((6,6),nm,fill=(200,0,0));B.paste(c,((q%4)*480,(q//4)*480))
B.save('schau.png')
