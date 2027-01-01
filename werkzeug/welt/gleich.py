import sys,os;sys.path.insert(0,'/home/claude/t')
berg=sys.argv[1];os.environ['ORD']=sys.argv[2];os.environ['PORT']=sys.argv[3]
from h import *
S=Spiel(berg=berg,w=640,h=360)
S.ev('()=>{schleife=()=>{};let s_=7;Math.random=()=>{s_=(s_*48271)%2147483647;return s_/2147483647};UHR_=0}')
print(S.ev('''async()=>{const H=async a=>{const b=await crypto.subtle.digest('SHA-1',a instanceof Float64Array||a.buffer?new Uint8Array(a.buffer,a.byteOffset,a.byteLength):a);return[...new Uint8Array(b)].slice(0,6).map(x=>x.toString(16).padStart(2,'0')).join('')};const T=SP.T,out={berg:SP.berg,lade:0};
 let s=1;const z=()=>{s=(s*48271)%2147483647;return s/2147483647};const A=[];const st=T.starts||[];
 for(const q of[T.start.p,...(T.starts||[]).map(a=>[a.x,a.y])])for(let i=0;i<4000;i++){const x=q[0]+(z()-.5)*3000,y=q[1]+(z()-.3)*3000;A.push(T.hoehe(x,y),T.schnee(x,y)||0,T.fels?.(x,y)||0,T.aper?.(x,y)||0,T.hindernis(x,y)?1:0)}
 out.gelaende=await H(new Float64Array(A));
 const P=[];for(const art of['ski','brett']){if(art=='brett')BRETT.sport('brett');const F=SP.F;let k=0;for(const q of (T.starts||[]).slice(0,7).concat([null])){F.neu();if(q){F.p=[q.x,q.y,T.hoehe(q.x,q.y)];F.psi=q.psi??T.fallPsi?.(q.x,q.y)??0}F.wartet=false;F.steht=false;for(let i=0;i<120*25;i++){const t=i/120;F.schritt(1/120,{x:Math.sin(t*2.1+k)*.9,y:t%9<1.2?-.5:0,kante:t%7<2?.5:0,sprung:t%5>3.9&&t%5<4.5,dreh:t%11<1?1:0,tipp:false});F.ereignis=null;if(F.stiche)F.stiche.length=0;if(i%30==0)P.push(...F.p,F.psi,F.phi,F.v[0],F.v[1],F.v[2],F.e||0,F.sturz||0)}k++;out['ende_'+art+k]=F.p.map(v=>v.toFixed(3)).join(' ')}}
 out.fahrt=await H(new Float64Array(P));
 /* alle Netze der Szene, in der Reihenfolge ihres Aufbaus */let n=0,tri=0;const L=[];T.netz;SZ.traverse(o=>{if(o.geometry?.attributes?.position){n++;L.push(o.geometry.attributes.position.array.length);if(o.isInstancedMesh)L.push(o.count)}});out.netze=n;
 const g=[];SP.netz.traverse(o=>{if(o.geometry?.attributes?.position)g.push(o)});let b='';for(const o of g){b+=await H(o.geometry.attributes.position.array);if(o.geometry.attributes.color)b+=await H(o.geometry.attributes.color.array);if(o.isInstancedMesh)b+=await H(o.instanceMatrix.array)}out.szene=await H(new TextEncoder().encode(b));out.nszene=g.length;return JSON.stringify(out)}'''));S.zu()
