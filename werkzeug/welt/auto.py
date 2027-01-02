import sys;sys.path.insert(0,'/home/claude/t')
from h import *
# Autopilot: faehrt eine Linie mit der echten Fahrphysik ab (Ski oder Board), nur mit dem Stick, ohne Eingriff in Tempo oder Lage
AUTO='''([L,ziel,seg,brett])=>{const T=SP.T,wi=a=>Math.atan2(Math.sin(a),Math.cos(a)),cl_=(v,a,b)=>Math.max(a,Math.min(b,v));
 const F=SP.F,st=T.start,[x0,y0,ax,ay]=L.an(2);const alt={...st};
 F.neu();F.p=[x0,y0,T.hoehe(x0,y0)];F.psi=Math.atan2(ax,ay);F.n=F.normal(x0,y0);F.v=mul(nrm([Math.sin(F.psi),Math.cos(F.psi),-.2]),4);F.wartet=false;F.steht=false;F.ruheH=0;
 let slow=0,lg={};let s=2,t=0,ph=1,tu=0,stu=[],max=0,ab=0,lang=0,still=0,luft=0,lmax=0,l=0,sp=0,zeilen=[],h0=F.p[2],ln=-9,haeng=[],weg_=0,vs=0,vorher=null;
 while(t<seg&&s<L.len-12){
  for(let k=0;k<40;k++){let b=1e9,bs=s;for(let q=Math.max(0,s-6);q<s+26;q+=1.5){const a=L.an(Math.min(q,L.len)),d=(a[0]-F.p[0])**2+(a[1]-F.p[1])**2;if(d<b){b=d;bs=q}}if(bs<=s+.01||k){s=Math.max(s,bs);ab=Math.sqrt(b);break}s=bs;ab=Math.sqrt(b);if(bs<s+24)break}
  const v=F.tempo(),la=cl_(10+v*1.1,12,36),[zx,zy]=L.an(Math.min(L.len,s+la)),zi=Math.atan2(zx-F.p[0],zy-F.p[1]);
  /* Schwuenge: je schneller ueber dem Ziel, desto weiter aus der Linie */
  const zu=cl_((v-ziel)/6+.35,0,1),am=.25+zu*1.0;tu+=1/30;const ys=Math.atan2(F.v[0],F.v[1]);if(v>2&&wi(ys-zi)*ph>am*.8||tu>2.2){ph=-ph;tu=0}
  const sol=zi+ph*am*cl_(1-ab/28,.15,1),dr=wi(sol-(v>1.5?ys:F.psi));let E={x:cl_(dr*1.5,-1,1),y:0,kante:0,sprung:false,dreh:0,tipp:false};
  if(v>ziel+7)E.y=-.45*cl_((v-ziel-7)/5,0,1);if(v<2.2)E={x:cl_(wi(zi-F.psi)*1.2,-1,1),y:1,kante:0,sprung:false,dreh:0,tipp:false};
  for(let i=0;i<4;i++){const wa=F.sturz>0;F.schritt(1/120,E);if(F.ereignis){const e=F.ereignis;F.ereignis=null;if(e.a=='sturz'||/sturz/i.test(e.a))stu.push([Math.round(s),Math.round(F.tempo()*3.6),(typeof e.x=='object'?JSON.stringify(e.x):String(e.x)).replace(/[{}"]/g,'').slice(0,46)])}if(!wa&&F.sturz>0&&!stu.some(q=>Math.abs(q[0]-s)<2))stu.push([Math.round(s),Math.round(v*3.6),'?']);F.stiche&&(F.stiche.length=0)}
  t+=1/30;if(F.air){l+=1/30;if(l>lmax)lmax=l}else{if(l>.35){sp++;luft+=l}l=0}
  if(v<4&&!F.air&&!(F.sturz>0)){slow+=1/30;const q=Math.floor(s/50)*50;lg[q]=(lg[q]||0)+1/30}max=Math.max(max,v);vs+=v;lang=Math.max(lang,ab);
  if(v<.8&&!F.air)still+=1/30;else still=0;if(still>7||ab>90||!F.p.every(isFinite)){haeng.push([Math.round(s),Math.round(ab),Math.round(F.p[2])]);/* weiter vorn einsetzen */s+=60;if(s>L.len-20)break;const[a,b,c,d]=L.an(s);F.neu();F.p=[a,b,T.hoehe(a,b)];F.psi=Math.atan2(c,d);F.v=[c*4,d*4,0];F.wartet=false;F.steht=false;F.ruheH=0;still=0;l=0}
 }
 return{slow:Math.round(slow),lg:Object.entries(lg).filter(q=>q[1]>6).map(q=>q[0]+':'+Math.round(q[1])),s:Math.round(s),len:Math.round(L.len),t:Math.round(t),hm:Math.round(h0-F.p[2]),mittel:+(vs/(t*30)*3.6).toFixed(0),max:Math.round(max*3.6),stu,haeng,sp,lmax:+lmax.toFixed(1),lang:Math.round(lang)}}'''
