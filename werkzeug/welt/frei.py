from auto import *
S=Spiel(w=640,h=360);S.ev('()=>{schleife=()=>{}}')
print(S.ev('''()=>{const T=SP.T,r=[];const q=(n,L)=>{let l=-99;for(let s=6;s<L.len-6;s+=1){const[x,y]=L.an(s),z=T.hoehe(x,y);let h=null;try{h=T.hindernis(x,y)||T.hindernis(x+1.2,y)||T.hindernis(x-1.2,y)}catch(e){r.push(String(e));return}if(h&&s-l>8){r.push([n,Math.round(s),Math.round(x),Math.round(y),h.haus?'Haus':h.fels?'Fels':h.mast?'Mast':h.text||'Baum']);l=s}}};for(const k of WELT.routen)q(k[1],WELTGEB.route(k[1]));for(const k in WELT.pl)q('P '+k,WELTGEB.piste(k));return r.map(a=>JSON.stringify(a)).join('\\n')}'''))
S.zu()
