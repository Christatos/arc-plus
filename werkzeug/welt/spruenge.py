"""Absprungstellen ueber die ganze Welt: dort, wo der Hang hinter einer Kuppe steiler wird, sitzt eine Windlippe oder eine Klippe mit Landung.
Gibt Felder zu je 7 Byte: x, y (je 2 Byte, 0,5 m), Richtung, Hoehe (0,1 m), Breite (0,2 m) mit Art im obersten Bit"""
import numpy as np
from scipy import ndimage as nd
from kern import *
n=3072;dx=8.
def finden(Z,FM,KO,LK,LF,nass,turm,G,DO,seed=5):
    rng=np.random.RandomState(seed);S=nd.gaussian_filter(Z,1.0);S3=nd.gaussian_filter(Z,3.2);gy,gx=np.gradient(S3,dx)
    zn=nd.binary_dilation(nass,iterations=8);tu=nd.binary_dilation(turm,iterations=5);H=lambda A,x,y:nd.map_coordinates(A,[y,x],order=1,mode='nearest')
    dorf=np.zeros((n,n),bool);yy,xx=np.ogrid[0:n,0:n]
    for nm,c,r,*_ in DO:dorf|=(xx-c[0])**2+(yy-c[1])**2<(r*1.15/dx)**2
    import json;sx,sy,sp_,sl_=json.load(open('schule.json'));X_=xx*dx+4-12288-sx;Y_=12288-yy*dx-4-sy;u_=X_*np.sin(sp_)+Y_*np.cos(sp_);v_=X_*np.cos(sp_)-Y_*np.sin(sp_);dorf|=(u_>-110)&(u_<sl_+70)&(np.abs(v_)<185)
    def kandidaten(ab):
        m=int(n*dx/ab);j,i=np.meshgrid(np.arange(m),np.arange(m));x=(j.ravel()+rng.rand(m*m))*ab/dx;y=(i.ravel()+rng.rand(m*m))*ab/dx;k=(x>24)&(x<n-24)&(y>24)&(y<n-24);return x[k],y[k]
    def profil(x,y):
        a=-H(gx,x,y);b=-H(gy,x,y);l=np.hypot(a,b)+1e-6;a/=l;b/=l;P=lambda s:H(S,x+a*s/dx,y+b*s/dx);Q=lambda s,v:H(S,x+(a*s-b*v)/dx,y+(b*s+a*v)/dx);return a,b,l,P,Q
    AUS=[]
    def waehlen(x,y,p,ab,belegt):
        o=np.argsort(-p);da={};W=[]
        for q in o:
            if p[q]<=0:break
            c=(int(x[q]*dx//ab),int(y[q]*dx//ab));ok=True
            for u in(-1,0,1):
                for v in(-1,0,1):
                    for X,Y in da.get((c[0]+u,c[1]+v),()):
                        if (X-x[q])**2+(Y-y[q])**2<(ab/dx)**2:ok=False
            if not ok:continue
            i,j=int(y[q]),int(x[q])
            if belegt[i,j]:continue
            da.setdefault(c,[]).append((x[q],y[q]));W.append(q)
        return np.array(W)
    bel=np.zeros((n,n),bool)
    # Klippen: flacher Anlauf, dahinter steil genug zum Landen, dann Auslauf
    x,y=kandidaten(30.);x=np.r_[x,kandidaten(30.)[0]] if 0 else x;a,b,l,P,Q=profil(x,y);z0=P(0);an=(P(-42)-z0)/42;la=(P(8)-P(48))/40;au=(P(48)-P(100))/52;kn=(P(-60)-P(-30))/30;qu=np.abs(Q(0,14)-Q(0,-14))/28;ql=np.abs(Q(30,12)-Q(30,-12))/24
    i,j=y.astype(int),x.astype(int);fr=(KO[i,j]>26)&(~zn[i,j])&(~tu[i,j])&(~dorf[i,j])&(FM[i,j]!=2)&(LK[i,j]>34)&(LF[i,j]>12)
    st=G['krone']*.9+G['alaska']*.9+G['fjord']*1.1+G['vergessen']+G['alpin']+G['seen']*1.05+G['sakura']*.75+G['pulver']*.75+G['dolom']*1.0+G['eis']*.7+G['abend']*.35+G['park']*.45
    p=np.where(fr&(an>.10)&(an<.66)&(la>.50)&(la<1.02)&(au>.12)&(au<1.05)&(la>an+.02)&(qu<.30)&(ql<.45)&(kn>.0),(la-an)*1.6+.5-qu-.6*ql-.8*np.abs(la-.72),0)*(.3+st[i,j])*(.75+.5*rng.rand(len(x)));W=waehlen(x,y,p,88.,bel);hk=np.clip((3.2+15*(la[W]-.45)+6*rng.rand(len(W))**2)*(.75+.45*rng.rand(len(W))),3,13);bk=np.clip(6+hk*.9+9*rng.rand(len(W)),6,24)
    for q,h,w in zip(W,hk,bk):AUS.append((x[q]*dx,y[q]*dx,np.arctan2(a[q],-b[q]),h,w,1));i_,j_=int(y[q]),int(x[q]);bel[i_-5:i_+6,j_-5:j_+6]=True
    nk=len(W)
    # Windlippen: kleiner, viel oefter, auch im lichten Wald und auf den Linien
    for rd in range(2):
        x,y=kandidaten(26.);a,b,l,P,Q=profil(x,y);z0=P(0);an=(P(-26)-z0)/26;la=(P(6)-P(32))/26;au=(P(32)-P(66))/34;qu=np.abs(Q(0,8)-Q(0,-8))/16;i,j=y.astype(int),x.astype(int)
        fr=(KO[i,j]>10)&(~zn[i,j])&(~tu[i,j])&(~dorf[i,j])&(FM[i,j]!=2);p=np.where(fr&(an>.10)&(an<.70)&(la>.24)&(la<.95)&(au>.08)&(la>an-.04)&(qu<.32),(la-an)*1.3+.5-qu-.4*np.abs(la-.55),0)*(.7+.6*rng.rand(len(x)));W=waehlen(x,y,p,58. if not rd else 52.,bel);hl=np.clip((.9+2.6*(la[W]-.2))*(.6+.9*rng.rand(len(W))),.7,3.2);nah=np.minimum(LK,LF)[y[W].astype(int),x[W].astype(int)];hl=np.where(nah<14,np.minimum(hl,1.5),hl);bl=np.clip(3.2+hl*1.3+3.5*rng.rand(len(W)),3,11)
        for q,h,w in zip(W,hl,bl):AUS.append((x[q]*dx,y[q]*dx,np.arctan2(a[q],-b[q]),h,w,0));i_,j_=int(y[q]),int(x[q]);bel[i_-3:i_+4,j_-3:j_+4]=True
    print('Klippen',nk,'Lippen',len(AUS)-nk);AUS.sort(key=lambda q:(int(q[1]//512),q[0]))
    o=bytearray()
    for X,Y,w,h,b_,t in AUS:
        u=int(round(X*2));v=int(round(Y*2));o+=bytes((u>>8,u&255,v>>8,v&255,int(round((w%(2*np.pi))/(2*np.pi)*256))%256,int(np.clip(round(h*10),1,255)),int(np.clip(round(b_*5),1,127))|(128 if t else 0)))
    return o,AUS
