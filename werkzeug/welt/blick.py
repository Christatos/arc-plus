import sys,base64;sys.path.insert(0,'/home/claude/t')
from h import *
JS='''()=>{schleife=()=>{};window.W_=(a,b)=>[SP.T.wx(a),SP.T.wy(b)];window.BLICK=(p,z,fov=58,uhr=null,fig=false)=>{const T=SP.T;if(uhr!=null){UHR=uhr;sonne(UHR)}const F=SP.F,g=[p[0],p[1],T.hoehe(p[0],p[1])];T.ort(g);F.p=g;SZ.fog.near=SP.fogA[0];SZ.fog.far=SP.fogA[1];T.nach(g,true);if(T.fern){}for(let i=0;i<400;i++)T.weiter?.(30,g);T.nach(g);fleck(g,true);SP.T.lebt?.(20,g);const q=[p[0],p[1],p[2]<2000&&p[2]<0?g[2]-p[2]:p[2]];q[2]=Math.max(q[2],T.hoehe(q[0],q[1])+2.5);KA.position.set(...q);KA.fov=fov;KA.projectionMatrixAutoUpdate=true;KA.updateProjectionMatrix();KA.up.set(0,0,1);KA.lookAt(...z);KA.updateMatrixWorld(true);zeichne(.016);SP.fig.g.visible=fig;KA.position.set(...q);KA.lookAt(...z);KA.updateMatrixWorld(true);BILD.zeig(SZ,KA);BILD.zeig(SZ,KA);return R3.domElement.toDataURL('image/jpeg',.9)}}'''
def fertig(S):S.ev(JS)
def blick(S,f,p,z,fov=58,uhr=None,fig=False):
    d=S.ev('([p,z,f,u,g])=>BLICK(p,z,f,u,g)',[p,z,fov,uhr,fig]);open(f,'wb').write(base64.b64decode(d.split(',')[1]))
