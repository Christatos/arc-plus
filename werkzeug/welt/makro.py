import numpy as np,time,sys
from PIL import Image
from scipy import ndimage as nd
from kern import *
from plan import *
t0=time.time()
def gitter(n,dx):# Ausschnitt 32,768 km, Zelle dx km
    j=(np.arange(n)+.5)*dx;X0=(-384-1664)*.008;Y0=(1624+384)*.008
    return np.meshgrid((X0+j).astype(np.float32),(Y0-j).astype(np.float32))
def linie(Z,F,L,X0,Y0,dx,rng,rau,wert=None):
    H,W=Z.shape
    for a,b in zip(L[:-1],L[1:]):
        d=np.hypot(b[0]-a[0],b[1]-a[1]);n=max(2,int(d/dx*2.5));px=None
        for i in range(n+1):
            t=i/n;x=a[0]+(b[0]-a[0])*t;y=a[1]+(b[1]-a[1])*t;z=a[2]+(b[2]-a[2])*t
            j=int((x-X0)/dx);k=int((Y0-y)/dx)
            if 0<=j<W and 0<=k<H:
                if rau>0 and F[k,j]:Z[k,j]=max(Z[k,j],z)
                elif rau<0 and F[k,j]==1:Z[k,j]=min(Z[k,j],z)
                else:Z[k,j]=z
                F[k,j]=1
from PIL import ImageDraw
def maske(P,n,dx,X0,Y0):
    im=Image.new('L',(n,n),0);ImageDraw.Draw(im).polygon([((x-X0)/dx,(Y0-y)/dx) for x,y in P],fill=1);return np.array(im).astype(bool)
def glatt(P,k=6):# Catmull-Rom
    R=[]
    for i in range(len(P)-1):
        p0=P[max(0,i-1)];p1=P[i];p2=P[i+1];p3=P[min(len(P)-1,i+2)]
        for s in range(k):
            t=s/k;R.append(tuple(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3) for a,b,c,d in zip(p0,p1,p2,p3)))
    R.append(P[-1]);return R
def bieg(X,Y):
    return ((fbm(X,Y,.30,2,s=21.)*.62+fbm(X,Y,.95,3,s=23.)*.24).astype(np.float32),(fbm(X,Y,.30,2,s=87.)*.62+fbm(X,Y,.95,3,s=91.)*.24).astype(np.float32))
def welt(x,y):# Planort in Weltort umrechnen
    a,b=x,y
    for _ in range(25):
        u,v=bieg(np.array([[a]],np.float32),np.array([[b]],np.float32));a,b=x-float(u[0,0]),y-float(v[0,0])
    return a,b
def meer(n,dx,X,Y,X0,Y0):
    wx=fbm(X,Y,1.1,4,s=3.)*.16;wy=fbm(X,Y,1.1,4,s=41.)*.16
    K=glatt(KUESTE);m=maske([(-30,-16.5)]+K+[(-30,16.5)],n,dx,X0,Y0)
    # Kueste ausfransen: ueber Abstandsfeld
    d=nd.distance_transform_edt(m)-nd.distance_transform_edt(~m);d=d*dx
    d=nd.map_coordinates(d,[np.clip((Y0-Y-wy)/dx-.5,0,n-1),np.clip((X+wx-X0)/dx-.5,0,n-1)],order=1)
    for(a,b,rx,ry,w)in INSELN:
        c,s=np.cos(np.radians(w)),np.sin(np.radians(w));u=(X+wx*.6-a)*c+(Y+wy*.6-b)*s;v=-(X+wx*.6-a)*s+(Y+wy*.6-b)*c
        e=(np.sqrt((u/rx)**2+(v/ry)**2)-1)*min(rx,ry)
        if a<-5.6:d=np.minimum(d,e)
    return d# km, im Meer positiv
def seen(X,Y):
    wx=fbm(X,Y,2.2,3,s=9.)*.07;wy=fbm(X,Y,2.2,3,s=77.)*.07;B=np.full(X.shape,9.,np.float32);I=np.full(X.shape,-1,np.int16)
    for k,(a,b,rx,ry,w,z,n)in enumerate(SEEN):
        c,s=np.cos(np.radians(w)),np.sin(np.radians(w));q=min(1,min(rx,ry)/.3);u=(X+wx*q-a)*c+(Y+wy*q-b)*s;v=-(X+wx*q-a)*s+(Y+wy*q-b)*c;e=(np.sqrt((u/rx)**2+(v/ry)**2)-1)*min(rx,ry)
        if n=='Inselsee':
            A=INSELN[5];e=np.maximum(e,-(np.hypot((X+wx-A[0])/A[2],(Y+wy-A[1])/A[3])-1)*A[3])
        m=e<B;B[m]=e[m];I[m]=k
    return B,I# negativ im See
def gewichte(X,Y):
    wx=fbm(X,Y,.35,3,s=5.)*.9;wy=fbm(X,Y,.35,3,s=61.)*.9;G={};S=0
    for k,P in GEB.items():
        g=0
        for(a,b)in P:g=g+np.exp(-((X+wx-a)**2+(Y+wy-b)**2)/(2*.95**2))
        G[k]=g**1.6+1e-9;S=S+G[k]
    return{k:(g/S).astype(np.float32)for k,g in G.items()}
# hoechste Neigung je Gebiet (Grad) und Erosionsstaerke, Hangglaettung
NEIG={'krone':38,'alaska':41.5,'sakura':24,'fjord':30.5,'dolom':28,'pulver':26.5,'seen':25,'alpin':28,'vergessen':30,'eis':32,'park':18,'abend':17.5}
def misch(G,T):return sum(G[k]*T[k]for k in G).astype(np.float32)
if __name__=='__main__':
    rng=np.random.RandomState(3);Z=None
    for n in(256,512,1024):
        dx=32.768/n;X,Y=gitter(n,dx);X0=-16.384;Y0=16.064;XW,YW=X,Y
        F=np.zeros((n,n),np.uint8);S=np.zeros((n,n),np.float32)
        for L in TAELER:linie(S,F,L,X0,Y0,dx,rng,-1)
        for L in GRATE:linie(S,F,L if len(L)>1 else L*2,X0,Y0,dx,rng,1)
        ms=meer(n,dx,X,Y,X0,Y0);sb,si=seen(X,Y)
        S[ms>0]=-30;F[ms>0]=1
        for k,q in enumerate(SEEN):m=(si==k)&(sb<0);S[m]=q[5];F[m]=1
        if Z is None:Z=np.where(F>0,S,1200).astype(np.float32)
        else:Z=nd.zoom(Z,2,order=1).astype(np.float32);Z[F>0]=S[F>0]
        Z=laplace(Z,F,{256:1500,512:500,1024:200}[n],1.85);print(n,time.time()-t0,Z.min(),Z.max())
    u,v=bieg(X,Y);ko=[np.clip((Y0-(Y+v))/dx-.5,0,n-1),np.clip((X+u-X0)/dx-.5,0,n-1)]
    Z=nd.map_coordinates(Z,ko,order=1);X,Y=X+u,Y+v;ms=meer(n,dx,XW,YW,X0,Y0);ms=nd.map_coordinates(ms,ko,order=1);sb,si=seen(X,Y)
    Z[ms>0]=-30
    for k,q in enumerate(SEEN):Z[(si==k)&(sb<0)]=q[5]
    M=Z.copy();np.save('M32.npy',M);np.save('ms32.npy',ms.astype(np.float32));np.save('sb32.npy',sb);np.save('si32.npy',si)
    # Erosion: grob nach fein
    Zl=None
    for n,it in((256,70),(512,45),(1024,34)):
        f=1024//n;dx=32768./n;X,Y=gitter(n,dx/1000);_u,_v=bieg(X,Y);G=gewichte(X+_u,Y+_v)
        Mn=M.reshape(n,f,n,f).mean((1,3));Mn=Mn*(1-.33*G['abend']);Mn=Mn+G['seen']*(620-Mn)*.16*(Mn>620)+G['alpin']*(900-Mn)*.03*(Mn>900)+G['park']*(1500-Mn)*.15+G['pulver']*(900-Mn)*.08*(Mn>900);msn=ms.reshape(n,f,n,f).mean((1,3));sbn=sb.reshape(n,f,n,f).mean((1,3));sin=si[f//2::f,f//2::f]
        nass=(msn>0)|(sbn<0);W=np.where(msn>0,0,0).astype(np.float32)
        for k,q in enumerate(SEEN):W[(sin==k)&(sbn<0)]=q[5]
        rand=np.zeros((n,n),bool);rand[0]=rand[-1]=rand[:,0]=rand[:,-1]=True
        aus=(msn>0)|rand
        if Zl is None:Zl=Mn+fbm(X,Y,.62,5,s=2.)*np.clip(Mn*.34,20,800)*(1-.75*G['abend'])
        else:Zl=nd.zoom(Zl,2,order=1)+fbm(X,Y,1.6*n/512,3,s=12.)*np.clip(Mn*.03,4,60)
        Zl=Zl.astype(np.float32);Zl[nass]=W[nass]
        ng=misch(G,NEIG);smax=np.tan(np.radians(ng*(1+.16*fbm(X,Y,.8,3,s=33.)))).astype(np.float32)
        smin=np.full((n,n),np.tan(np.radians(1.7)),np.float32);smin[nass]=0
        K=(np.full((n,n),.16,np.float32)*(1+.5*fbm(X,Y,.7,2,s=8.))).astype(np.float32);ca=dx*dx;sig=1150/dx
        gl=nd.gaussian_filter(Mn,sig);kamm=nd.gaussian_filter((Mn>nd.maximum_filter(Mn,7)-90).astype(np.float32),1.2)*(0. if n==1024 else 1.)
        for i in range(it):
            g=.35 if i<it-8 else .15
            Zl+=g*(gl-nd.gaussian_filter(Zl,sig));Zl+=.25*np.clip(Mn-Zl-230,0,None)-.2*np.clip(Zl-Mn-330,0,None)
            Zl+=.22*np.clip(Mn-Zl,0,500)*kamm
            Zl[nass]=W[nass];zf,od=flut(Zl,aus,.002*dx);rc,rd=empf(zf,od,aus,i,.5)
            Zl=grab(Zl,od,rc,rd,dx,smin,nass|aus,60.);zf,od=flut(Zl,aus,.002*dx);rc,rd=empf(zf,od,aus,i,.5);A=flaeche(od,rc,n*n,ca)
            Zl=schnitt(np.where(nass,W,zf).astype(np.float32),od,rc,rd,A,K*(1. if i<it-4 else .5),.46,dx,smax*9,smin,{256:0,512:8e3,1024:1.5e4}[n])
            Zl=kappe(Zl,od,nass|aus,dx,smax,smin,rc,rd)
            Zl=diff(Zl,np.full((n,n),{256:.06,512:.14,1024:.3}[n],np.float32),1,nass)
        print(n,time.time()-t0,Zl.min(),Zl.max())
    np.save('Z32.npy',Zl);np.save('A32.npy',A.reshape(n,n))
