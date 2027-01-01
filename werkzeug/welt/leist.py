import sys;sys.path.insert(0,'/home/claude/t')
from h import *
berg,w,h,touch=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]=='1'
S=Spiel(berg=berg,w=w,h=h,touch=touch);n=S.ev('SP.T.starts.length');print(berg,'geladen %.1f s'%S.lade,'Speicher %.0f MB'%(S.ev('performance.memory.usedJSHeapSize')/1e6),'Geometrien',S.ev('[R3.info.memory.geometries,R3.info.memory.textures]'))
S.ev('()=>{schleife=()=>{}}')
R=S.ev('''async()=>{const out=[];const T=SP.T;for(let i=0;i<T.starts.length;i++){const s=T.starts[i];T.waehl(i);neustart?.();SP.z='faehrt';const F=SP.F;let c=0;for(let k=0;k<60;k++){F.schritt(1/30,{x:Math.sin(k*.12)*.6,y:0,kante:0,sprung:false});F.ereignis=null}fleck(F.p,true);T.ort(F.p);T.nach(F.p,true);for(let k=0;k<250;k++)T.weiter?.(30,F.p);zeichne(.016);zeichne(.016);
 let ms=0;const gl=R3.getContext(),px=new Uint8Array(4);R3.info.autoReset=false;const bild=()=>{R3.info.reset();zeichne(.016);BILD.zeig(SZ,KA)};bild();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);for(let k=0;k<4;k++){const t=performance.now();bild();ms+=performance.now()-t}const tri=R3.info.render.triangles,ca=R3.info.render.calls;gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);const g0=performance.now();bild();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);out.push([s.n,tri,ca,+(ms/4).toFixed(1),+(performance.now()-g0).toFixed(0)])}return out}''')
import statistics as st
for r in R:print('  %-18s %7d Dreiecke %4d Aufrufe  CPU %5.1f ms  ganzes Bild %4d ms'%tuple(r))
print('  Mittel: %d Dreiecke, %d Aufrufe, CPU %.1f ms, Bild %d ms; hoechste %d / %d'%(*(st.mean(r[k] for r in R) for k in(1,2,3,4)),max(r[1] for r in R),max(r[2] for r in R)));S.zu()
