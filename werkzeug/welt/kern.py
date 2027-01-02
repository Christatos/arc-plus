import numpy as np, numba as nb
from numba import njit, prange
@njit(cache=True)
def flut(z,aus,eps):
    """Von den Auslaessen her auffuellen. Gibt gefuellte Hoehe und Reihenfolge (unten zuerst)"""
    H,W=z.shape;n=H*W;zf=np.empty(n,np.float32);zu=np.zeros(n,np.uint8);hp=np.empty(n+1,np.int32);m=0;ord_=np.empty(n,np.int32);k=0
    for i in range(H):
        for j in range(W):
            o=i*W+j
            if aus[i,j]:
                zf[o]=z[i,j];zu[o]=1;p=m;m+=1
                while p:
                    e=(p-1)>>1
                    if zf[hp[e]]<=zf[o]:break
                    hp[p]=hp[e];p=e
                hp[p]=o
    dj=np.array([1,-1,0,0,1,1,-1,-1]);di=np.array([0,0,1,-1,1,-1,1,-1]);dl=np.array([1,1,1,1,1.41421,1.41421,1.41421,1.41421])
    while m:
        o=hp[0];m-=1;l=hp[m];p=0
        while True:
            c=2*p+1
            if c>=m:break
            if c+1<m and zf[hp[c+1]]<zf[hp[c]]:c+=1
            if zf[hp[c]]>=zf[l]:break
            hp[p]=hp[c];p=c
        hp[p]=l;ord_[k]=o;k+=1;i=o//W;j=o%W
        for q in range(8):
            a=i+di[q];b=j+dj[q]
            if a<0 or b<0 or a>=H or b>=W:continue
            u=a*W+b
            if zu[u]:continue
            zu[u]=1;v=z[a,b];w=zf[o]+eps*dl[q];zf[u]=v if v>w else w;p=m;m+=1
            while p:
                e=(p-1)>>1
                if zf[hp[e]]<=zf[u]:break
                hp[p]=hp[e];p=e
            hp[p]=u
    return zf.reshape(H,W),ord_[:k]
@njit(cache=True)
def empf(zf,ord_,aus,seed,stoer):
    """steilster Abstieg, leicht gestoert gegen Gittermuster"""
    H,W=zf.shape;rc=np.empty(H*W,np.int32);rd=np.empty(H*W,np.float32);np.random.seed(seed)
    dj=np.array([1,-1,0,0,1,1,-1,-1]);di=np.array([0,0,1,-1,1,-1,1,-1]);dl=np.array([1,1,1,1,1.41421,1.41421,1.41421,1.41421])
    for o in range(H*W):
        i=o//W;j=o%W;rc[o]=o;rd[o]=1.
        if aus[i,j]:continue
        b=-1.;z=zf[i,j]
        for q in range(8):
            a=i+di[q];c=j+dj[q]
            if a<0 or c<0 or a>=H or c>=W:continue
            s=(z-zf[a,c])/dl[q]
            if s<=0:continue
            s*=1.+stoer*(np.random.random()-.5)
            if s>b:b=s;rc[o]=a*W+c;rd[o]=dl[q]
    return rc,rd
@njit(cache=True)
def flaeche(ord_,rc,n,ca):
    A=np.full(n,ca,np.float32)
    for k in range(len(ord_)-1,-1,-1):
        o=ord_[k];r=rc[o]
        if r!=o:A[r]+=A[o]
    return A
@njit(cache=True)
def schnitt(z,ord_,rc,rd,A,K,m,dx,smax,smin,Ac):
    """implizite Flusserosion mit Hoechst- und Mindestneigung"""
    H,W=z.shape;y=z.ravel()
    Ks=K.ravel();SM=smax.ravel();SN=smin.ravel()
    for k in range(len(ord_)):
        o=ord_[k];r=rc[o]
        if r==o:continue
        d=rd[o]*dx;a=A[o]-Ac
        if a>0:
            F=Ks[o]*a**m/d;y[o]=(y[o]+F*y[r])/(1+F)
        u=y[r]+SM[o]*d
        if y[o]>u:y[o]=u
        v=y[r]+SN[o]*d
        if y[o]<v:y[o]=v
    return y.reshape(H,W)
@njit(cache=True,parallel=True)
def diff(z,D,n,fest):
    H,W=z.shape
    for _ in range(n):
        a=z.copy()
        for i in prange(1,H-1):
            for j in range(1,W-1):
                if fest[i,j]:continue
                z[i,j]=a[i,j]+D[i,j]*((a[i-1,j]+a[i+1,j]+a[i,j-1]+a[i,j+1])*.2+(a[i-1,j-1]+a[i-1,j+1]+a[i+1,j-1]+a[i+1,j+1])*.05-a[i,j])
    return z
@njit(cache=True,parallel=True)
def laplace(z,fest,n,w):
    H,W=z.shape
    for _ in range(n):
        for rot in range(2):
            for i in prange(H):
                for j in range((i+rot)%2,W,2):
                    if fest[i,j]:continue
                    a=z[i-1,j] if i else z[i+1,j];b=z[i+1,j] if i<H-1 else z[i-1,j];c=z[i,j-1] if j else z[i,j+1];d=z[i,j+1] if j<W-1 else z[i,j-1]
                    z[i,j]+=w*((a+b+c+d)*.25-z[i,j])
    return z
# Rauschen: weiche Gradienten-Interpolation auf festem Zufallsfeld
_r=np.random.RandomState(7);GR=_r.rand(512,512).astype(np.float32);GW=(_r.rand(512,512)*6.2831853).astype(np.float32)
@njit(cache=True,parallel=True)
def perlin(X,Y,GW):
    H,W=X.shape;R=np.empty((H,W),np.float32)
    for i in prange(H):
        for j in range(W):
            x=X[i,j];y=Y[i,j];a=int(np.floor(x));b=int(np.floor(y));u=x-a;v=y-b;U=u*u*u*(u*(u*6-15)+10);V=v*v*v*(v*(v*6-15)+10)
            def g(p,q,s,t):
                w=GW[(q*37+(p>>9)*91)&511,(p+(q>>9)*53)&511];return np.cos(w)*s+np.sin(w)*t
            n0=g(a,b,u,v);n1=g(a+1,b,u-1,v);n2=g(a,b+1,u,v-1);n3=g(a+1,b+1,u-1,v-1)
            R[i,j]=((n0*(1-U)+n1*U)*(1-V)+(n2*(1-U)+n3*U)*V)*1.5
    return R
def fbm(X,Y,f,okt,g=.5,l=2.03,s=0.):
    r=np.zeros(X.shape,np.float32);a=1.;t=0.
    for o in range(okt):
        r+=a*perlin((X*f+s+o*17.3).astype(np.float32),(Y*f-s*.7+o*9.1).astype(np.float32),GW);t+=a;a*=g;f*=l
    return r/t*1.3
def grate(X,Y,f,okt,g=.5,s=0.):
    r=np.zeros(X.shape,np.float32);a=1.;t=0.;w=1.
    for o in range(okt):
        n=1-np.abs(perlin((X*f+s+o*13.7).astype(np.float32),(Y*f+s*1.3-o*7.9).astype(np.float32),GW))*1.6;n=np.clip(n,0,1)**2;r+=a*n*w;t+=a;w=np.clip(n*1.7,0,1);a*=g;f*=2.05
    return r/t
def sm(a,b,x):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
@njit(cache=True)
def grab(z,ord_,rc,rd,dx,smin,fest,tief):
    """Mulden ohne Ausgang oeffnen: von oben nach unten wird der Abfluss eingetieft, hoechstens tief Meter je Durchgang"""
    H,W=z.shape;y=z.ravel();f=fest.ravel();s=smin.ravel()
    for k in range(len(ord_)-1,-1,-1):
        o=ord_[k];r=rc[o]
        if r==o or f[r]:continue
        v=y[o]-s[o]*rd[o]*dx
        if y[r]>v:y[r]=max(v,y[r]-tief)
    return y.reshape(H,W)
DJ=np.array([1,-1,0,0,1,1,-1,-1,2,2,-2,-2,1,1,-1,-1]);DI=np.array([0,0,1,-1,1,-1,1,-1,1,-1,1,-1,2,-2,2,-2]);DL=np.hypot(DJ,DI).astype(np.float64)
@njit(cache=True)
def empf(zf,ord_,aus,seed,stoer):
    """steilster Abstieg ueber 16 Richtungen, leicht gestoert gegen Gittermuster"""
    H,W=zf.shape;rc=np.empty(H*W,np.int32);rd=np.empty(H*W,np.float32);np.random.seed(seed)
    for o in range(H*W):
        i=o//W;j=o%W;rc[o]=o;rd[o]=1.
        if aus[i,j]:continue
        b=-1.;z=zf[i,j]
        for q in range(16):
            a=i+DI[q];c=j+DJ[q]
            if a<0 or c<0 or a>=H or c>=W:continue
            s=(z-zf[a,c])/DL[q]
            if s<=0:continue
            if q>7:# nicht ueber einen Ruecken springen
                e=i+DI[q]//2 if abs(DI[q])==2 else i;f=j+DJ[q]//2 if abs(DJ[q])==2 else j
                if zf[e,f]>z or zf[i+(DI[q]-(e-i)),j+(DJ[q]-(f-j))]>z:continue
            s*=1.+stoer*(np.random.random()-.5)
            if s>b:b=s;rc[o]=a*W+c;rd[o]=DL[q]
    return rc,rd
@njit(cache=True)
def kappe(z,ord_,aus,dx,smax,smin,rc,rd):
    """Boeschung: kein Punkt hoeher als jeder der 16 Nachbarn plus Hoechstneigung. Von unten nach oben"""
    H,W=z.shape
    for k in range(len(ord_)):
        o=ord_[k];i=o//W;j=o%W
        if aus[i,j]:continue
        v=z[i,j];s=smax[i,j]*dx
        for q in range(16):
            a=i+DI[q];c=j+DJ[q]
            if a<0 or c<0 or a>=H or c>=W:continue
            u=z[a,c]+s*DL[q]
            if u<v:v=u
        r=rc[o];u=z[r//W,r%W]+smin[i,j]*rd[o]*dx
        if r!=o and v<u:v=u
        z[i,j]=v
    return z
@njit(cache=True,parallel=True)
def strich(N,GX,GY,L,st):
    """Rauschen entlang der Falllinie verschmieren: ergibt Rippen und Rinnen, die dem Hang folgen. GX,GY Abstiegsrichtung je Zelle (Einheit), L Schritte je Seite"""
    H,W=N.shape;R=np.empty((H,W),np.float32)
    for i in prange(H):
        for j in range(W):
            s=N[i,j];t=1.
            for v in(1.,-1.):
                x=j+0.;y=i+0.
                for k in range(L):
                    a=int(y);b=int(x)
                    if a<0 or b<0 or a>=H-1 or b>=W-1:break
                    gx=GX[a,b];gy=GY[a,b]
                    if gx==0 and gy==0:break
                    x+=v*st*gx;y+=v*st*gy;a=int(y);b=int(x)
                    if a<0 or b<0 or a>=H-1 or b>=W-1:break
                    u=x-b;w=y-a;g=1-k/L
                    s+=g*((N[a,b]*(1-u)+N[a,b+1]*u)*(1-w)+(N[a+1,b]*(1-u)+N[a+1,b+1]*u)*w);t+=g
            R[i,j]=s/t
    return R
@njit(cache=True)
def fuss(z,ord_,rc,rd,A,Ath,dx):
    """Hoehe und Weglaenge ueber dem naechsten Talboden entlang des Abflusses"""
    H,W=z.shape;y=z.ravel();n=H*W;B=np.empty(n,np.float32);D=np.empty(n,np.float32);F=np.empty(n,np.float32)
    for o in range(n):B[o]=y[o];D[o]=0;F[o]=A[o]
    for k in range(len(ord_)):
        o=ord_[k];r=rc[o]
        if r==o or A[o]>=Ath:continue
        B[o]=B[r];D[o]=D[r]+rd[o]*dx;F[o]=F[r]
    return B.reshape(H,W),D.reshape(H,W),F.reshape(H,W)
@njit(cache=True)
def weg(Z,sp,i0,j0,Zi,dx,lo,hi,grenz,quer,steig,benutzt,wb):
    """guenstigster Weg bergab. lo,hi: gern gefahrene Neigung (tan), grenz: darueber sehr teuer, quer: Strafe fuer Querfahrt, benutzt: schon vergebene Linien"""
    H,W=Z.shape;n=H*W;D=np.full(n,1e18);V=np.full(n,-1,np.int32);fe=np.zeros(n,np.uint8);hp=np.empty(4*n,np.int32);hk=np.empty(4*n);m=1;hp[0]=i0*W+j0;hk[0]=0;D[hp[0]]=0
    while m:
        o=hp[0];m-=1;l=hp[m];lk=hk[m];p=0
        while True:
            c=2*p+1
            if c>=m:break
            if c+1<m and hk[c+1]<hk[c]:c+=1
            if hk[c]>=lk:break
            hp[p]=hp[c];hk[p]=hk[c];p=c
        hp[p]=l;hk[p]=lk
        if fe[o]:continue
        fe[o]=1;i=o//W;j=o%W
        if Zi[i,j]:break
        z=Z[i,j]
        gy=(Z[min(H-1,i+1),j]-Z[max(0,i-1),j])/(2*dx);gx=(Z[i,min(W-1,j+1)]-Z[i,max(0,j-1)])/(2*dx);g=np.hypot(gx,gy)
        for q in range(16):
            a=i+DI[q];b=j+DJ[q]
            if a<1 or b<1 or a>=H-1 or b>=W-1 or sp[a,b]:continue
            u=a*W+b
            if fe[u]:continue
            d=DL[q]*dx;s=(z-Z[a,b])/d;k=1.
            if s<lo:k+=((lo-s)/lo)**2*2.2+(steig*(1+20*(-s)) if s<0.015 else 0.)
            elif s>hi:k+=((s-hi)/hi)**2*7
            if g>grenz:k+=14*(g-grenz)/grenz+3
            if g>.12 and s>0:k+=quer*(1-min(1.,s/g))
            k+=wb*benutzt[a,b];c=D[o]+d*k
            if c<D[u]:
                D[u]=c;V[u]=o;p=m;m+=1
                if m>=4*n:return V,D,-2
                while p:
                    e=(p-1)>>1
                    if hk[e]<=c:break
                    hp[p]=hp[e];hk[p]=hk[e];p=e
                hp[p]=u;hk[p]=c
    else:return V,D,-1
    return V,D,o
@njit(cache=True)
def spurfeld(P,H,W,R,i0,j0):
    """P: Punkte in Zellen (x,y). Abstand und Lage auf der Linie im Fenster"""
    D=np.full((H,W),1e9,np.float32);S=np.zeros((H,W),np.float32);Q=np.zeros((H,W),np.float32)
    for k in range(len(P)-1):
        ax,ay=P[k,0]-j0,P[k,1]-i0;bx,by=P[k+1,0]-j0,P[k+1,1]-i0;dx=bx-ax;dy=by-ay;l=dx*dx+dy*dy
        if l<1e-9:continue
        for i in range(max(0,int(min(ay,by)-R)),min(H,int(max(ay,by)+R)+2)):
            for j in range(max(0,int(min(ax,bx)-R)),min(W,int(max(ax,bx)+R)+2)):
                t=min(1.,max(0.,((j-ax)*dx+(i-ay)*dy)/l));u=j-ax-dx*t;v=i-ay-dy*t;d=np.sqrt(u*u+v*v)
                if d<D[i,j]:D[i,j]=d;S[i,j]=k+t;Q[i,j]=(u*dy-v*dx)/np.sqrt(l)
    return D,S,Q
@njit(cache=True)
def trichter(Z,c,Zc,dx,s0,s1,w):
    """Rinnen aufweiten: rund um die eingetieften Zellen steigt das Gelaende hoechstens mit s0 (bis Breite w), danach mit s1"""
    H,W=Z.shape;n=H*W;T=Z.ravel().copy();A=np.zeros(n,np.float32);fe=np.zeros(n,np.uint8);hp=np.empty(6*n//2+10,np.int32);hk=np.empty(6*n//2+10,np.float32);m=0
    def rauf(hp,hk,m,o,k):
        p=m
        while p:
            e=(p-1)>>1
            if hk[e]<=k:break
            hp[p]=hp[e];hk[p]=hk[e];p=e
        hp[p]=o;hk[p]=k
    for o in range(n):
        if c[o//W,o%W]:T[o]=Zc[o//W,o%W];rauf(hp,hk,m,o,T[o]);m+=1
    while m:
        o=hp[0];m-=1;l=hp[m];lk=hk[m];p=0
        while True:
            q=2*p+1
            if q>=m:break
            if q+1<m and hk[q+1]<hk[q]:q+=1
            if hk[q]>=lk:break
            hp[p]=hp[q];hk[p]=hk[q];p=q
        hp[p]=l;hk[p]=lk
        if fe[o]:continue
        fe[o]=1;i=o//W;j=o%W
        for q in range(16):
            a=i+DI[q];b=j+DJ[q]
            if a<0 or b<0 or a>=H or b>=W:continue
            u=a*W+b;d=DL[q]*dx;v=T[o]+(s0 if A[o]<w else (s1 if A[o]<230. else s1+(A[o]-230.)*.007))*d
            if v<T[u]-.02 and m<len(hp)-1:
                T[u]=v;A[u]=A[o]+d;rauf(hp,hk,m,u,v);m+=1
    return T.reshape(H,W)
