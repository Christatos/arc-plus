import numpy as np,json,time
from scipy import ndimage as nd
from kern import *
from makro import welt
from plan import *
from orte import *
from mittel import feines,log
n=3072;dx=8.
def zelle(p):x,y=welt(*p);return((x+12.288)/.008-.5,(12.288-y)/.008-.5)# Spalte, Zeile im 8-m-Raster
def glaette(P,s,runden=1):
    P=np.array(P,float);e0,e1=P[0].copy(),P[-1].copy()
    for _ in range(runden):P=nd.gaussian_filter1d(P,s,axis=0,mode='nearest')
    k=min(6,len(P)//4)
    for i in range(k):t=i/k;P[i]=e0*(1-t)+P[i]*t;P[-1-i]=e1*(1-t)+P[-1-i]*t
    return P
def abtasten(P,d):
    P=np.array(P,float);l=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];m=max(2,int(round(l[-1]/d))+1);s=np.linspace(0,l[-1],m);return np.stack([np.interp(s,l,P[:,0]),np.interp(s,l,P[:,1])],1)
def hoehe(Z,P):return nd.map_coordinates(Z,[P[:,1],P[:,0]],order=1,mode='nearest')
ART={1:dict(lo=.13,hi=.26,grenz=.50,quer=.9),2:dict(lo=.22,hi=.42,grenz=.66,quer=1.5),3:dict(lo=.38,hi=.66,grenz=.92,quer=2.2)}
class Netz:
    def __init__(s,Z,nass,turm):
        s.Z=Z;s.G=nd.gaussian_filter(Z,2.2)[::2,::2].copy();s.nass=nd.binary_dilation(nass,iterations=3);s.sp=nd.minimum_filter((~s.nass).astype(np.uint8),2)[::2,::2]==0;s.be=np.zeros(s.G.shape,np.float32);s.turm=turm[::2,::2]
    def suche(s,A,E,art,radius=5,rand=110,wb=1.5,kw={}):
        a=(A[0]/2,A[1]/2);e=(E[0]/2,E[1]/2);x0=int(max(0,min(a[0],e[0])-rand));x1=int(min(s.G.shape[1],max(a[0],e[0])+rand));y0=int(max(0,min(a[1],e[1])-rand));y1=int(min(s.G.shape[0],max(a[1],e[1])+rand))
        Zi=np.zeros((y1-y0,x1-x0),bool);yy,xx=np.ogrid[y0:y1,x0:x1];Zi[(xx-e[0])**2+(yy-e[1])**2<=radius**2]=True;sp=(s.sp[y0:y1,x0:x1]&~Zi)|s.turm[y0:y1,x0:x1];k={**ART[art],**kw}
        V,D,o=weg(s.G[y0:y1,x0:x1].copy(),sp,int(np.clip(a[1]-y0,1,y1-y0-2)),int(np.clip(a[0]-x0,1,x1-x0-2)),Zi,16.,k['lo'],k['hi'],k['grenz'],k['quer'],getattr(s,'steig',7.),s.be[y0:y1,x0:x1],wb)
        if o<0:return None
        P=[];W=x1-x0
        while o>=0:P.append(((o%W+x0)*2+.5,(o//W+y0)*2+.5));o=V[o]
        P=P[::-1];P[0]=A;Q=abtasten(P,2.);Q=glaette(Q,2.6 if art>1 else 3.4,2);return abtasten(Q,1.5)
    def belege(s,P,r=9,w=1.):
        R=abtasten(P/2,1.)
        for x,y in R:
            i,j=int(y),int(x);a=s.be[max(0,i-r):i+r+1,max(0,j-r):j+r+1];yy,xx=np.ogrid[max(0,i-r):max(0,i-r)+a.shape[0],max(0,j-r):max(0,j-r)+a.shape[1]];np.maximum(a,w*np.clip(1-np.hypot(yy-y,xx-x)/r,0,1),out=a)
def flach(Z,nass,c,r,hoch):
    """gute Stelle fuer eine Station: eben (Tal) oder oben (Berg) im Umkreis r Zellen"""
    x,y=c;i,j=int(round(y)),int(round(x));a=slice(max(8,i-r),min(n-8,i+r+1));b=slice(max(8,j-r),min(n-8,j+r+1));z=nd.gaussian_filter(Z[a.start-8:a.stop+8,b.start-8:b.stop+8],2)[8:-8,8:-8];gy,gx=np.gradient(nd.gaussian_filter(Z[a.start-8:a.stop+8,b.start-8:b.stop+8],3)[8:-8,8:-8],dx);g=np.hypot(gx,gy);yy,xx=np.mgrid[a,b];d=np.hypot(yy-y,xx-x)*8
    k=(-z/60 if hoch else z/90)+g*(3.5 if hoch else 7)+d/(190 if hoch else 260)+(nd.binary_dilation(nass[a,b],iterations=6)*50);o=np.argmin(k);i,j=np.unravel_index(o,k.shape);return(float(b.start+j),float(a.start+i))
if __name__=='__main__':
    t0=time.time();Z=np.load('Z8a.npy');nass=np.load('nass8.npy');turm=np.load('turm8.npy');N=Netz(Z,nass,turm);log('Netz')
    # Lifte
    LI=[];ORT={}
    for nm,art,t,b in LIFTE:
        T=zelle(t);B=zelle(b);r=9 if art=='schlepp' else 24;T=flach(Z,nass|turm,T,r if art=='schlepp' else 38,False);B=flach(Z,nass|turm,B,r if nm!='Kronenbahn I' else 14,True);LI.append([nm,art,T,B]);ORT['T:'+nm]=T;ORT['B:'+nm]=B
        zt,zb=hoehe(Z,np.array([T,B]));l=np.hypot(B[0]-T[0],B[1]-T[1])*8;print(f'{nm:18s}{art:8s}{zt:6.0f}{zb:6.0f} dh{zb-zt:6.0f} l{l:6.0f} {np.degrees(np.arctan((zb-zt)/l)):4.0f}')
    for q in LI:# Liftschneisen nicht laengs befahren
        N.belege(np.array([q[2],q[3]]),4,.5)
    PI=[]
    for nr,nm,f,a,e,w in PISTEN:
        P=N.suche(ORT[a],ORT[e],f,radius=3,kw={} if f<3 else {})
        if P is None:print('KEIN WEG',nm);continue
        N.belege(P,8 if f>1 else 9,2.);z=hoehe(nd.gaussian_filter(Z,2),P);l=len(P)*12;s=-np.diff(z)/12;PI.append([nr,nm,f,P,w]);print(f'{nr:3d} {nm:20s}{"-brs"[f]} {l/1000:4.1f} km dh{z[0]-z[-1]:5.0f} mittel {np.degrees(np.arctan((z[0]-z[-1])/l)):4.1f} max60 {np.degrees(np.arctan(nd.uniform_filter1d(s,5).max())):4.0f} min60 {np.degrees(np.arctan(nd.uniform_filter1d(s,5).min())):4.0f}')
    SI=[]
    KA_=json.load(open('kath.json'))
    for nm,g,f,Q in SIGN:
        L=[];fest={'The Cathedral':KA_[0],'The Labyrinth':KA_[1]}.get(nm)
        if fest:
            P=N.suche(tuple(fest[0]),tuple(fest[1]),3,radius=14,rand=80,kw=dict(hi=.8,grenz=1.1,quer=1.0));L=[P];Q=[]
        for a,b in zip(Q[:-1],Q[1:]):
            A=zelle(a);A=flach(Z,nass|turm,A,14,True) if not L else L[-1][-1];P=N.suche(tuple(A),zelle(b),f,radius=14,rand=150,kw=dict(hi=.62 if f==2 else .9,grenz=.86 if f==2 else 1.15,quer=1.2));
            if P is None:print('KEIN WEG',nm);break
            L.append(P)
        if not L:continue
        P=np.concatenate(L);N.belege(P,10,2.);z=hoehe(nd.gaussian_filter(Z,2),P);l=len(P)*12;s=-np.diff(z)/12;SI.append([nm,g,f,P]);print(f'{nm:20s}{l/1000:5.1f} km {z[0]:5.0f}>{z[-1]:5.0f} mittel {np.degrees(np.arctan((z[0]-z[-1])/l)):4.1f} max60 {np.degrees(np.arctan(nd.uniform_filter1d(s,5).max())):4.0f} min60 {np.degrees(np.arctan(nd.uniform_filter1d(s,5).min())):4.0f}')
    # weitere Freeride-Linien: von jedem Gipfel und Grat in die Taeler, selbst gesucht
    zi=[];
    for L in TAELER:
        for q in L[1:]:
            if abs(q[0])<11.6 and abs(q[1])<11.6:zi.append(zelle(q[:2]))
    st=[]
    for L in GRATE:
        for q in L:
            if abs(q[0])<11.3 and abs(q[1])<11.3 and q[2]>900:st.append(flach(Z,nass|turm,zelle(q[:2]),16,True))
    st=[s for i,s in enumerate(st) if all(np.hypot(s[0]-t[0],s[1]-t[1])>55 for t in st[:i])];rng=np.random.RandomState(5);FL=[];log(len(st),'Starts')
    for s in st:
        zs=hoehe(Z,np.array([s]))[0];c=[]
        for e in zi:
            d=np.hypot(e[0]-s[0],e[1]-s[1])*8;ze=hoehe(Z,np.array([e]))[0]
            if 700<d<4200 and zs-ze>260 and .26<(zs-ze)/d<.95:c.append((d,np.arctan2(e[1]-s[1],e[0]-s[0]),e))
        c.sort(key=lambda q:q[0]);w=[]
        for d,a,e in c:
            if len(w)>=3:break
            if any(abs((a-b+np.pi)%(2*np.pi)-np.pi)<.75 for b in w):continue
            f=3 if (zs-hoehe(Z,np.array([e]))[0])/d>.5 else 2;P=N.suche(s,e,f,radius=9,rand=90,kw=dict(hi=.62 if f==2 else .9,grenz=.86 if f==2 else 1.15,quer=1.2))
            if P is None:continue
            w.append(a);N.belege(P,10,1.6);FL.append([f,P])
    print(len(PI),'Pisten',len(SI),'Signature',len(FL),'weitere Linien, zusammen',len(PI)+len(SI)+len(FL));log('Linien')
    import pickle;pickle.dump(dict(LI=LI,PI=PI,SI=SI,FL=FL),open('linien.pkl','wb'))
