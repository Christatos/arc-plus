from h import *
from PIL import Image
T=[]
for nm,kw in(('h',dict(w=390,h=844,touch=True)),('q',dict(w=844,h=390,touch=True))):
    S=Spiel(**kw);S.ev('()=>document.getElementById("cGe").click()');S.p.wait_for_timeout(1200);S.bild('/home/claude/t/b%s.png'%nm)
    S.ev('()=>{const e=[...document.querySelectorAll("*")].filter(e=>e.scrollHeight>e.clientHeight+40&&e.clientHeight>150&&getComputedStyle(e).overflowY!="visible").pop();window.E_=e;e&&(e.scrollTop=700)}');S.p.wait_for_timeout(500);S.bild('/home/claude/t/b%s2.png'%nm);print([x for x in S.log if 'FEHLER' in x][:3]);S.zu()
o=Image.new('RGB',(1640,844));R=lambda f,w,h:Image.open(f).convert('RGB').resize((w,h))
o.paste(R('bh.png',390,844),(0,0));o.paste(R('bh2.png',390,844),(400,0));o.paste(R('bq.png',844,390),(796,0));o.paste(R('bq2.png',844,390),(796,440));o.save('c.jpg')
