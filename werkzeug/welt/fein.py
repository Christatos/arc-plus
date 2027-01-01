import numpy as np,time,json
from scipy import ndimage as nd
from kern import *
from plan import *
from makro import bieg,seen,misch
from mittel import feines,log,smax_,hang
n=3072;dx=8.
def auf8(A,o=1):return nd.zoom(A,2,order=o,grid_mode=True,mode='nearest').astype(np.float32)
def lade():
    g=np.load('G16.npz');G={k:auf8(g[k].astype(np.float32)/255)for k in g.files};return G
if __name__=='__main__':
    X,Y=feines(n,.008);Z=auf8(np.load('Z16.npy'),3);G=lade();ms=auf8(np.load('ms16.npy'))+fbm(X,Y,14,2,s=4.)*.006;EIS=auf8(np.load('eis16.npy'));log('geladen')
    u,v=bieg(X,Y);PX,PY=X+u,Y+v;sb,si=seen(PX,PY);sb=sb+fbm(X,Y,16,2,s=8.)*.004;see=sb<0;WZ=np.zeros((n,n),np.float32)
    LEV=json.load(open('lev.json'))
    for k,q in enumerate(SEEN):WZ[si==k]=LEV[k]
    nass=(ms>0)|see
    # Richtung der Falllinie aus geglaettetem Gelaende
    def rippen(sig,lam,L,s):
        gx,gy=hang(Z,dx,sig);l=np.hypot(gx,gy)+1e-6;N=perlin((X/lam+s).astype(np.float32),(Y/lam-s).astype(np.float32),GW);R=strich(N,(-gx/l).astype(np.float32),(-gy/l).astype(np.float32),L,1.25);return R/R.std(),l
    R1,h1=rippen(170,.046,34,3.);R2,h2=rippen(110,.085,26,19.);R3,h3=rippen(140,.19,40,47.);log('Falllinien')
    f=fbm(X,Y,2.4,3,s=52.);g3=fbm(X,Y,5.5,3,s=29.);hb=np.clip(Z/250,0,1)*(1-EIS)
    # Alaska: scharfe Schneerippen, zum Tal hin auslaufend
    sp=1.-2.*np.sqrt(np.clip(R1*.62,-1.4,1.4)**2+.018);ma=np.clip(G['alaska']*1.5-.12,0,1)*sm(.52,.80,h1)*sm(700,1250,Z)
    Z+=ma*sp*(7.2+5.5*np.clip(f*1.4+.2,-.6,1))
    # Krone, Fjord, vergessenes Tal: Rinnen und Pfeiler
    sp2=1.-2.*np.sqrt(np.clip(R2*.6,-1.4,1.4)**2+.03);mb=np.clip(G['krone']+.75*G['fjord']+.8*G['vergessen']+.5*G['eis']+.35*G['dolom'],0,1)*sm(.50,.85,h2);Z+=mb*hb*sp2*(3.6+5*np.clip(f+.15,-.4,1))
    # weiche Gebiete: Ruecken und Mulden im Hang, natuerliche Halfpipes
    mc=np.clip(G['pulver']+G['abend']*1.0+.8*G['alpin']+.8*G['seen']+.9*G['sakura']+.4*G['vergessen'],0,1)*sm(.12,.34,h3);rr=R3*.5;Z+=mc*hb*(np.tanh(rr*1.2)*7.5*(.55+1.1*np.clip(f+.35,0,1)))
    # Wellen quer zum Hang: Rhythmus beim Fahren
    gx,gy=hang(Z,dx,260);l=np.hypot(gx,gy)+1e-6
    Zg=nd.gaussian_filter(Z,30);ph=Zg/np.clip(l,.12,.9)*2*np.pi/155+fbm(X,Y,3.,2,s=5.)*5;ph=ph*(1+.0*X)+fbm(X,Y,1.3,2,s=101.)*9;we=sm(.0,.3,fbm(X,Y,1.9,3,s=63.))*np.clip(1.1*G['abend']+.55*G['pulver']+.55*G['seen']+.5*G['alpin']+.4*G['sakura'],0,1)*sm(.08,.22,l)*(1-sm(.5,.62,l));Z+=we*hb*np.sin(ph)*(1.5+2.6*np.clip(g3+.25,0,1));log('Wellen')
    # Felsbaender: Stufen in steilen Flanken, mit Luecken als Durchschluepfe
    gx,gy=hang(Z,dx,40);s_=np.hypot(gx,gy);mf=sm(.70,.95,s_)*np.clip(G['krone']+.9*G['fjord']+G['vergessen']+.2*G['alaska']+.6*G['eis']+G['dolom']+.35*G['seen']+.3*G['alpin'],0,1)*sm(.02,.34,fbm(X,Y,2.6,3,s=71.));lam=62+34*fbm(X,Y,1.2,2,s=90.)
    hs=(Z+55*fbm(X,Y,3.,3,s=15.)+.20*(X*.8+Y*.6)*1000)/(lam*1.25);k_=np.floor(hs).astype(np.int32);fr=hs-k_;hz=np.sin(k_*127.1+11.7)*43758.5453;hz=hz-np.floor(hz);hz=np.clip((hz-.45)*2.4,0,1)
    Z+=mf*hb*hz*(lam*1.25/(2*np.pi))*1.05*(np.sin(2*np.pi*fr)+.2*np.sin(4*np.pi*fr+.6));log('Felsbaender')
    # Dolomitentuerme
    wx=fbm(X,Y,3.2,3,s=6.)*.085;wy=fbm(X,Y,3.2,3,s=66.)*.085
    import mittel;ro=fbm(X,Y,11,3,s=31.)*.022;Zs=nd.gaussian_filter(Z,3);ZT=np.full((n,n),-1e9,np.float32);t=np.zeros((n,n),np.float32)
    for o_,(a,b,rx,ry,wi,z)in enumerate(mittel.TUERME):
        c,s=np.cos(np.radians(wi)),np.sin(np.radians(wi));p=(PX+wx-a)*c+(PY+wy-b)*s;q=-(PX+wx-a)*s+(PY+wy-b)*c;e=((np.abs(p)/rx)**2.6+(np.abs(q)/ry)**2.6)**(1/2.6);e=(e-1)*min(rx,ry)+ro
        if e.min()>.1:continue
        ez=z-170*np.clip((p/rx)*.8+(q/ry)*.6+1,0,2)+38*fbm(X,Y,7,2,s=50.+o_);u=np.clip((.022-e)/.078,0,1);u=np.clip(u+.07*np.sin(u*2*np.pi*(2.+.35*(o_%4)))/1.5*(u<1),0,1);ZT=np.maximum(ZT,np.where(u>0,Zs+np.maximum(ez-Zs,0)*u**1.15,-1e9));t=np.maximum(t,u)
    Z=np.where(t>0,np.maximum(ZT,Zs),Z);m_=nd.binary_dilation(t>0,iterations=2);Z=np.where(m_,nd.gaussian_filter(nd.median_filter(Z,3),.7),Z).astype(np.float32);log('Tuerme')
    # Gletscher: sanfte Wellen und Bruchzonen
    gx,gy=hang(Z,dx,90);l=np.hypot(gx,gy);br=sm(.34,.50,l)*EIS;Z+=EIS*(1-br)*2.2*fbm(X,Y,4.,2,s=18.);ph=nd.gaussian_filter(Z,12)/np.clip(l,.2,1)*2*np.pi/58;Z+=br*(np.abs(np.sin(ph/2+fbm(X,Y,7,2,s=3.)*2.5))**.5-.6)*9*(.6+.8*np.clip(fbm(X,Y,8,2,s=36.)+.5,0,1))
    # glaetten je nach Gebiet
    a=nd.gaussian_filter(Z,1.0);b=nd.gaussian_filter(Z,2.2);w1=np.clip(G['pulver']+G['abend']+.9*G['alpin']+.9*G['seen']+G['sakura']+G['park'],0,1)*(t<=0);Z=np.where(t>0,Z,a*(1-w1)+b*w1)
    # Ufer
    Z=np.maximum(Z,np.where(ms>-.5,2.+np.clip(-ms,0,.5)*75,-99));Z[ms>0]=0
    d=np.clip(sb,0,9)*1000;Z=np.where(sb<.6,np.maximum(Z,WZ+1.2-np.clip(d-22,0,None)*.42),Z);uf=1-sm(.03,.20,sb);Z=Z*(1-uf*.8)+uf*.8*np.minimum(Z,WZ+1+d*.17);Z[see]=WZ[see]
    Z=Z.astype(np.float32);np.save('Z8a.npy',Z);np.save('nass8.npy',nass);np.save('sb8.npy',sb.astype(np.float32));np.save('si8.npy',si.astype(np.int8));np.save('ms8.npy',ms.astype(np.float32));np.save('eis8.npy',EIS);np.save('turm8.npy',(t>0))
    from bild import relief,steil;relief(Z,8.,ms,sb).save('z8.png');st=steil(nd.gaussian_filter(Z,1),8.)[~nass];print(np.round(np.histogram(st,[0,5,12,20,28,35,45,55,90])[0]/len(st)*100,1));log('fertig')
