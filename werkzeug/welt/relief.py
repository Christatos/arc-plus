"""Zwischenformen: aus glatten Flanken wird verspieltes Gelaende (20 m bis 1 km).
Z8a.npy (fein.py) -> Z8b.npy. Reihenfolge: verbiegen, Vorgipfel und Huegel, Erosion, Stufen und Felsbaender, Rippen, Kuppen, Wellen.
Massstab ist das Gelaende am Steinmaehder (Arlberg), hier rund anderthalbmal so bewegt"""
import numpy as np,time,json,sys,pickle
from scipy import ndimage as nd
from kern import *
from plan import *
from makro import misch
from mittel import feines,log,hang
from fein import lade
n=3072;dx=8.
#        verb grat hueg stuf hoehe wand ripp kupp klein steil
T_={'krone':(.9,44,11,.62,92,.75,8,5,1.0,1.35),'alaska':(.9,36,8,.40,95,.50,12,3,.9,1.50),'sakura':(1.0,40,20,.55,52,.28,7,10,1.2,.90),'fjord':(1.0,42,14,.75,74,.85,7,7,1.2,1.20),
 'dolom':(1.0,34,15,.82,72,.75,6,8,1.2,1.15),'pulver':(1.0,42,22,.60,56,.32,8,11,1.2,.88),'seen':(1.1,40,24,.74,46,.58,5,12,1.3,.95),'alpin':(1.1,46,22,.78,56,.58,9,10,1.3,.95),
 'vergessen':(1.0,46,18,.70,62,.55,10,8,1.2,1.05),'eis':(.6,22,11,.5,72,.55,4,5,1.0,1.25),'park':(.8,24,14,.5,46,.25,5,8,1.1,.9),'abend':(1.1,36,28,.45,40,.15,5,15,1.3,.85)}
NA=['verb','grat','hueg','stuf','hoehe','wand','ripp','kupp','klein','steil']
def stufe(f,a,sch):
    """Treppe 0..1 -> 0..1: flacher Absatz, dann steil. a Staerke, sch wie scharf die Kante ist (Anteil des steilen Stuecks)"""
    b=np.clip(.46-.34*sch,.10,.5);t=np.clip((f-(.5-b/2))/b,0,1);t=t*t*(3-2*t);return f+a*(t*.90+f*.10-f)
def machen(Z0,X,Y,G,ms,sb,turm,EIS,zeig=None):
    A={k:misch(G,{g:T_[g][i] for g in T_}) for i,k in enumerate(NA)};P=(X,Y)
    W=sm(.03,.26,np.minimum(sb,-ms));tu=np.clip(nd.gaussian_filter(nd.binary_dilation(turm,iterations=4).astype(np.float32),3)*1.2,0,1);W=W*(1-tu)
    # entlang der Pisten und auf der Kinderwiese bleibt es ruhiger, sonst braeuchte der Pistenbau Daemme und Graeben (Lage aus einem frueheren Durchgang)
    D=np.ones((n,n),bool);SP=np.zeros((n,n),np.float32)
    for nm,w,p in pickle.load(open('leitlinien.pkl','rb')):
        q=np.round(p[:,::-1]).astype(int);D[q[:,0],q[:,1]]=False
        if nm=='Zwergerlwiese':SP[q[:,0],q[:,1]]=1
    D=nd.distance_transform_edt(D)*dx;W=W*(1-.72*np.exp(-(np.maximum(0,D-18)/62)**2));W=W*(1-.97*(1-sm(70,190,nd.distance_transform_edt(SP<1)*dx)))
    # Uebungshang der Skischule bleibt glatt
    sx,sy,sp_,sl_=json.load(open('schule.json'));u_=((X*1000-sx)*np.sin(sp_)+(Y*1000-sy)*np.cos(sp_));v_=((X*1000-sx)*np.cos(sp_)-(Y*1000-sy)*np.sin(sp_));W=W*sm(0,90,np.maximum(np.maximum(-60-u_,u_-sl_-40),np.abs(v_)-150))
    hb=np.clip(.25+Z0/260,.25,1)
    # 1 verbiegen: Grate und Rinnen laufen nicht mehr schnurgerade
    wx=(fbm(X,Y,1.35,2,s=210.)*120+fbm(X,Y,4.3,2,s=223.)*40+fbm(X,Y,11.,2,s=237.)*12)*A['verb']*W;wy=(fbm(X,Y,1.35,2,s=251.)*120+fbm(X,Y,4.3,2,s=263.)*40+fbm(X,Y,11.,2,s=277.)*12)*A['verb']*W
    jj,ii=np.meshgrid(np.arange(n,dtype=np.float32),np.arange(n,dtype=np.float32));Z=nd.map_coordinates(Z0,[ii+wy/dx,jj+wx/dx],order=1,mode='nearest').astype(np.float32);log('verbogen')
    # 2 Vorgipfel, Schultern, Mulden und Huegel
    gx,gy=hang(Z,dx,160);l=np.hypot(gx,gy);g1=grate(X,Y,1.55,3,g=.46,s=301.);g1-=nd.gaussian_filter(g1,110);g2=grate(X,Y,4.1,2,g=.5,s=317.);g2-=nd.gaussian_filter(g2,44)
    Z+=W*hb*(A['grat']*2.5*g1*(.55+.9*np.clip(l,0,.8))+A['hueg']*1.15*g2);log('Vorgipfel %.1f %.1f'%(g1.std()*2.5,g2.std()*2.1))
    # 3 Erosion: Wasser sucht sich Rinnen, dazwischen bleiben Ruecken und Sporne stehen
    nass=(ms>0)|(sb<0);aus=nass.copy();aus[0]=aus[-1]=True;aus[:,0]=aus[:,-1]=True;K=(.046*W*(1-.75*EIS)*(.6+.8*np.clip(fbm(X,Y,1.1,2,s=331.)+.5,0,1))).astype(np.float32);SM=(A['steil']*1.05).astype(np.float32);SM=np.where(W<.98,9.,SM).astype(np.float32);SN=np.zeros((n,n),np.float32)-9
    for r in range(7):
        zf,od=flut(Z,aus,.02);rc,rd=empf(zf,od,aus,r+1,.25);a=np.minimum(flaeche(od,rc,n*n,dx*dx),1.1e5);Zn=schnitt(Z.copy(),od,rc,rd,a,K,.45,dx,SM,SN,120.);Z=(.86*Zn+.14*nd.gaussian_filter(Zn,.9)).astype(np.float32)
    log('Erosion')
    # 4 Rippen und Rinnen in der Falllinie: lange Ruecken, die ineinander laufen
    def rippen(sig,lam,L,s):
        gx,gy=hang(Z,dx,sig);l=np.hypot(gx,gy)+1e-6;N=perlin((X/lam+s).astype(np.float32),(Y/lam-s).astype(np.float32),GW);R=strich(N,(-gx/l).astype(np.float32),(-gy/l).astype(np.float32),L,1.25);return R/R.std(),l
    sch=lambda R,b:1.-2.*np.sqrt(np.clip(R*.6,-1.5,1.5)**2+b)
    R0,h0=rippen(130,.135,46,383.);R1,h1=rippen(80,.066,30,397.);R2,h2=rippen(50,.036,16,409.);fle=np.clip(fbm(X,Y,1.3,2,s=401.)*1.5+.62,.08,1.1);fl2=np.clip(fbm(X,Y,1.7,2,s=407.)*1.5+.5,0,1)
    Z+=W*hb*fle*A['ripp']*(.95*sch(R0,.05)*sm(.22,.50,h0)+.50*sch(R1,.03)*sm(.30,.58,h1)+.45*np.tanh(R0)*sm(.08,.22,h0)*(1-sm(.22,.5,h0)));Z+=W*hb*fl2*A['ripp']*.20*sch(R2,.03)*sm(.34,.62,h2);log('Rippen')
    # 5 Kanten und Felsbaender quer zum Hang: laufen an, brechen ab, steile Landung. Wenige, dafuer deutliche, mit Luecken als Durchschluepfe
    def kanten(H,sx,ant,st_,sch_,lo,hi):
        gx,gy=hang(Z,dx,60);l=np.hypot(gx,gy);v=fbm(X,Y,1.7,3,s=sx)*80+fbm(X,Y,6.5,2,s=sx+7.)*17;hs=(Z+v+.22*(X*.7-Y*.7)*1000)/H;k=np.floor(hs);f=(hs-k).astype(np.float32);zz=np.sin(k*91.7+sx)*43758.5453;zz=(zz-np.floor(zz)).astype(np.float32)
        lu=sm(1-ant,1-ant+.30,fbm(X+.37*k,Y-.61*k,2.6,2,s=sx+13.)*.9+.5);b=np.clip(.30-.16*sch_,.06,.4);t=np.clip((f-(.5-b/2))/b,0,1);t=t*t*(3-2*t);w=np.clip(st_*(.45+.75*zz),0,.95)*lu*sm(lo,hi,l)*(1-.5*sm(1.05,1.5,l))*W;return(H*w*(t-f)).astype(np.float32)
    kz=kanten(64.,353.,.50,A['stuf']*.62,.35,.18,.34);kw=kanten(118.,367.,.46,A['wand']*.50,1.0,.36,.60);Z+=kz*hb*(1-.5*EIS)+kw*hb;log('Kanten')
    # 6 Kuppen: einzelne runde Huegel mit Absprung und Rueckseite
    gx,gy=hang(Z,dx,40);l=np.hypot(gx,gy);ku=np.clip(perlin((X*9.2+7.3).astype(np.float32),(Y*9.2-1.7).astype(np.float32),GW)*1.5+.10,0,1);ku=ku*ku*(3-2*ku);kv=np.clip(perlin((X*17.+31.3).astype(np.float32),(Y*17.-9.7).astype(np.float32),GW)*1.5+.05,0,1);kv=kv*kv*(3-2*kv)
    wk=(1-.65*sm(.62,.95,l))*np.clip(fbm(X,Y,1.5,2,s=419.)*1.7+.55,.05,1);Z+=W*hb*wk*A['kupp']*(1.0*(ku-.22)+.34*(kv-.2))*(1-.5*EIS);log('Kuppen')
    # 7 kleine Wellen und Hoecker
    kl=fbm(X,Y,24.,2,g=.6,s=431.);Z+=W*hb*A['klein']*.72*kl*(1-.4*EIS)
    # Schnee legt sich darueber: weich, nur Waende bleiben scharf
    g=nd.gaussian_filter(Z,.85);gx,gy=np.gradient(nd.gaussian_filter(Z,1),dx);w=.72*(1-sm(.95,1.35,np.hypot(gx,gy)));Z=Z*(1-w)+g*w
    # kleine Mulden ohne Ausgang: grossteils voll Schnee, ein Rest bleibt zum Durchdruecken
    zf,od=flut(Z.astype(np.float32),aus,.0);q=zf-Z;lb,nl=nd.label(q>.05);mx=nd.maximum(q,lb,np.arange(nl+1));fu=np.where(mx[lb]<8,q*.78,q*np.clip(.78-(mx[lb]-8)/20,0,1));fu[lb==0]=0;Z=Z+fu;log('kleine Mulden',nl,'groesste %.0f m'%q.max())
    Z=Z0+(Z-Z0)*W;Z=np.maximum(Z,np.where(nass,-9,1.6));Z[nass]=Z0[nass];return Z.astype(np.float32),W
def werte(Z,c,w=150):
    i=int((12288-c[1])/8);j=int((c[0]+12288)/8);z=Z[max(0,i-w):i+w,max(0,j-w):j+w];o=[]
    for a,b in((10,25),(25,60),(60,150),(150,400)):o.append(round(float((nd.gaussian_filter(z,a/16)-nd.gaussian_filter(z,b/16)).std()),2))
    gy,gx=np.gradient(z,8.);return o,[int(v) for v in np.percentile(np.degrees(np.arctan(np.hypot(gx,gy))),[10,50,90])]
ORTE=[('Krone',588,1052),('W.Zahn',-3380,8132),('Shirayama',9060,8980),('Fjordkanzel',-6364,5652),('Kathedrale',7724,-7804),('Powder',7340,276),('Kronau',4940,-8452),('Hahnenspitz',4724,-6044),('Park',884,-2724),('Seen',-3100,-4516),('Vergessen',5908,4660),('Eis',3476,5028),('Abend',-6916,-4900),('Samurai',8620,9612),('Pillow',7444,-4636),('Wild West',-2788,1692)]
if __name__=='__main__':
    X,Y=feines(n,.008);Z0=np.load('Z8a.npy').astype(np.float32);ms=np.load('ms8.npy');sb=np.load('sb8.npy');turm=np.load('turm8.npy');EIS=np.load('eis8.npy').astype(np.float32);G=lade();log('geladen')
    Z,W=machen(Z0,X,Y,G,ms,sb,turm,EIS);np.save('Z8b.npy',Z);d=Z-Z0;print('Aenderung: Mittel %.0f m, 1 bis 99 %%: %.0f bis %.0f m'%(d.mean(),*np.percentile(d,[1,99])))
    from bild import relief;from PIL import Image,ImageDraw
    R=relief(Z,8.,ms,sb);R.save('z8b.png');B=Image.new('RGB',(4*410,4*410))
    for q,(nm,x,y) in enumerate(ORTE):
        print('%-12s'%nm,*werte(Z,(x,y)));i=int((12288-y)/8);j=int((x+12288)/8);c=R.crop((j-150,i-150,j+150,i+150)).resize((400,400),Image.BICUBIC);ImageDraw.Draw(c).text((6,6),nm,fill=(200,0,0));B.paste(c,((q%4)*410,(q//4)*410))
    B.save('re_b.png');log('fertig')
