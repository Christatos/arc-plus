import numpy as np,time,json
from scipy import ndimage as nd
from kern import *
from plan import *
import makro
from makro import gewichte,bieg,welt,misch,seen,meer
t0=time.time()
def log(*a):print('%5.0fs'%(time.time()-t0),*a,flush=True)
def feines(n,dx):# feines Gebiet 24,576 km
    j=(np.arange(n)+.5)*dx;return np.meshgrid((-12.288+j).astype(np.float32),(12.288-j).astype(np.float32))
def aus32(A,n):# 32-m-Feld (1024) auf das feine Gebiet
    f=(24576/n)/32;jj=(np.arange(n)+.5)*f-.5+128;ii=(np.arange(n)+.5)*f-.5+118
    return nd.map_coordinates(A,np.meshgrid(ii,jj,indexing='ij'),order=3,mode='nearest').astype(np.float32)
def smax_(a,b,k):# weiches Maximum
    h=np.clip(.5+.5*(a-b)/k,0,1);return b+(a-b)*h+k*h*(1-h)
def smin_(a,b,k):return -smax_(-a,-b,k)
def polyl(P,X,Y):# Abstand zu einer Linie, Lage darauf (km), Hoehe
    D=np.full(X.shape,99.,np.float32);S=np.zeros(X.shape,np.float32);Z=np.zeros(X.shape,np.float32);s0=0
    for a,b in zip(P[:-1],P[1:]):
        dx,dy=b[0]-a[0],b[1]-a[1];l=np.hypot(dx,dy);t=np.clip(((X-a[0])*dx+(Y-a[1])*dy)/l/l,0,1);d=np.hypot(X-a[0]-dx*t,Y-a[1]-dy*t);m=d<D;D[m]=d[m];S[m]=(s0+l*t)[m];Z[m]=(a[2]+(b[2]-a[2])*t)[m];s0+=l
    return D,S,Z
def hang(Z,dx,sig):
    g=nd.gaussian_filter(Z,sig/dx) if sig else Z;gy,gx=np.gradient(g,dx);return gx,gy
def fluss(Z,nass,dx,smin,runden=1,tief=40.):
    n=Z.shape[0];aus=nass.copy();aus[0]=aus[-1]=True;aus[:,0]=aus[:,-1]=True
    for _ in range(runden):
        zf,od=flut(Z,aus,.002*dx);rc,rd=empf(zf,od,aus,5,.15);Z=grab(Z,od,rc,rd,dx,smin,aus,tief)
    zf,od=flut(Z,aus,.002*dx);rc,rd=empf(zf,od,aus,5,.15);return zf,od,rc,rd,flaeche(od,rc,n*n,dx*dx),aus
TUERME=[]# Dolomiten: Mitte, Halbachsen, Drehung, Gipfelhoehe (Plan)
for q in[(7.35,-7.25,.30,.17,-15,2990),(7.78,-7.42,.13,.20,10,2870),(8.12,-7.45,.15,.13,0,2960),(8.50,-7.62,.24,.19,25,3190),(8.86,-7.80,.11,.16,-10,3010),(9.15,-7.86,.14,.11,30,2940),(9.55,-8.05,.27,.15,-20,3060),(9.95,-8.28,.12,.17,5,2850),(8.20,-8.35,.17,.25,12,2890),(8.02,-8.95,.20,.16,-35,2780),(8.35,-9.02,.09,.11,0,2690),(9.72,-8.85,.16,.24,-8,2830),(9.60,-9.45,.20,.14,20,2720),(10.5,-8.5,.24,.13,-28,2780),(6.85,-7.35,.15,.12,0,2700),(7.5,-7.85,.10,.10,0,2600)]:TUERME.append((8.7+(q[0]-8.7)*1.22,-8.1+(q[1]+8.1)*1.22,q[2]*1.42,q[3]*1.5,q[4],q[5]+150))
GLETSCHER=[(3.35,4.75,3060),(3.6,5.3,2900),(3.7,6.1,2640),(3.75,6.8,2440),(3.8,7.35,2060),(3.9,8.0,1830),(3.92,8.7,1610),(3.9,9.25,1180),(3.85,9.9,930),(3.75,10.5,720),(3.7,10.95,560)]
if __name__=='__main__':
    n=1536;dx=16.;X,Y=feines(n,.016);u,v=bieg(X,Y);PX,PY=X+u,Y+v;G=gewichte(PX,PY);log('Gewichte')
    Z=aus32(np.load('Z32.npy'),n);M=aus32(np.load('M32.npy'),n)
    ms=aus32(np.load('ms32.npy'),n);sb,si=seen(PX,PY);see=sb<0;ms+=fbm(X,Y,5,3,s=70.)*.018;nass=(ms>0)|see
    W=np.zeros((n,n),np.float32)
    for k,q in enumerate(SEEN):W[(si==k)]=q[5]
    Z=nd.median_filter(Z,5);Z=nd.gaussian_filter(Z,1.0)
    ho=G['krone']+G['alaska']+.6*G['fjord']+.5*G['eis']+.6*G['vergessen']+.5*G['dolom']
    Z+=fbm(X,Y,2.6,4,s=14.)*(9+34*ho)*np.clip(Z/300,0,1)
    # Hochgebirge: Zacken und Kare anlegen, dann in 16 m nacherodieren
    hk=np.clip(G['krone']*1.3+.45*G['alaska']+.45*G['vergessen']+.3*G['eis'],0,1)*sm(1900,3200,Z);Z+=hk*(grate(X,Y,.62,4,s=24.)-.32)*620*np.clip(1-(Z-4250)/650,.15,1)
    ng=misch(G,{k:v*1.04 for k,v in makro.NEIG.items()});st=np.clip(fbm(X,Y,1.7,3,s=55.)*.9+.45,0,1);ng=ng+np.clip(ho,0,1)*hk*(st*15-3)+4*fbm(X,Y,2.3,2,s=35.);sx=np.tan(np.radians(np.clip(ng,15,64))).astype(np.float32);sn=np.full((n,n),np.tan(np.radians(2.)),np.float32);Z[nass]=np.where(ms>0,0,W)[nass];sn[nass]=0
    Kf=(.060+.07*hk).astype(np.float32);aus=nass.copy();aus[0]=aus[-1]=True;aus[:,0]=aus[:,-1]=True
    for i in range(12):
        zf,od=flut(Z,aus,.03);rc,rd=empf(zf,od,aus,i,.4);Z=grab(Z,od,rc,rd,dx,sn,aus,60.);zf,od=flut(Z,aus,.03);rc,rd=empf(zf,od,aus,i,.4);A=flaeche(od,rc,n*n,dx*dx);Z=schnitt(zf.copy(),od,rc,rd,A,Kf,.46,dx,sx*9,sn,6e3);Z=kappe(Z,np.argsort(Z.ravel(),kind='stable').astype(np.int32),aus,dx,sx,sn*0,rc,rd);Z=diff(Z,(.35-.17*hk).astype(np.float32),1,aus)
    mx=(Z*(np.hypot(PX-.3,PY-.9)<1.6)).max();i_,j_=np.unravel_index(np.argmax(Z*(np.hypot(PX-.3,PY-.9)<1.6)),Z.shape);rk=np.hypot(X-X[i_,j_],Y-Y[i_,j_]);print('Krone',mx,'Plan',PX[i_,j_],PY[i_,j_]);Z+=max(0,4790-mx)*np.exp(-(rk/3.1)**2)*(1-.5*np.exp(-(rk/.9)**2))/.5*(.5+.5*(1-np.exp(-(rk/.9)**2)))*np.clip(Z/900,0,1)*.5+max(0,4790-mx)*.5*np.exp(-(rk/2.6)**2)*np.clip(Z/900,0,1);print('Krone neu',Z.max())
    log('Hochgebirge')
    # Vulkan
    va=np.array([9.4,9.7]);r=np.hypot(PX-va[0],PY-va[1])*(1+.05*fbm(X,Y,.9,2,s=44.));w=np.arctan2(PY-va[1],PX-va[0]);f=np.clip(1-r/4.3,0,1)**1.72;kg=560+1930*f
    rip=grate(w*3.2+10,r*.35,1.35,2,s=2.)-.45;kg+=rip*58*sm(.12,.9,r)*(1-sm(2.2,3.6,r));kr=np.hypot(PX-va[0]+.02,PY-va[1]+.02);kg-=150*(1-sm(.05,.27,kr));kg-=110*np.exp(-((w+2.3)/.28)**2)*(1-sm(.15,.9,r))# offen nach Suedwesten
    gs=np.clip(G['sakura']*1.6,0,1)*(1-sm(3.2,4.3,r));tief=nd.gaussian_filter(Z,18);Z=Z*(1-gs)+(smax_(kg,np.minimum(Z,520+.28*tief),60))*gs
    LEV=[]
    for k,q in enumerate(SEEN):
        ri=(si==k)&(sb>0)&(sb<.11);lev=float(np.percentile(Z[ri],14));lev=min(lev,q[5]+60) if q[5]<900 else lev;LEV.append(round(lev,1));print(q[6],q[5],lev)
        d=np.clip(sb,0,9)*1000;lim=lev+3+d*.15+np.clip(d-250,0,None)*.45+np.clip(d-500,0,None)**2/900;Z=np.where((si==k)&(sb>0),smin_(Z,lim.astype(np.float32),50),Z);W[(si==k)]=lev
    json.dump(LEV,open('lev.json','w'))
    log('Vulkan')
    # Gletscher: Eis fuellt das Tal
    D,S,ZE=polyl(GLETSCHER,PX,PY);wb=.50+.20*sm(0,1.2,S)-.16*sm(4.5,6.2,S)+.05*fbm(X,Y,1.3,2,s=9.);q=D/wb;bn=np.clip((S/.25).astype(int),0,40);hp=[np.percentile(Z[(bn==i)&(q<.9)],38) if((bn==i)&(q<.9)).any() else None for i in range(41)];hp=[h for h in hp if h is not None];print(np.round(hp));hp=np.minimum.accumulate(nd.gaussian_filter1d(np.array(hp,float),.8));hp=np.array([hp[0]]+[0]*(len(hp)-1))+np.r_[0,hp[1:]];ZE=np.interp(S/.25-.5,np.arange(len(hp)),hp).astype(np.float32);q=D/wb;ZE=nd.gaussian_filter(ZE,6)+34*(1-np.clip(q,0,1.4)**2)
    tr=ZE+np.clip(D-wb*.9,0,9)*1000*np.tan(np.radians(36))+np.clip(D-wb-.35,0,9)**2*2600;Z=np.where(D<9,smin_(Z,tr.astype(np.float32),50),Z);ge=(1-sm(.82,1.25,q));Z=Z*(1-ge)+ge*ZE;EIS=(1-sm(.7,1.0,q))*(1-sm(6.1,6.35,S));log('Gletscher')
    # konkave Talboeden: je groesser das Einzugsgebiet, desto breiter
    Z[nass]=np.where(ms>0,0,W)[nass];s0=np.full((n,n),np.tan(np.radians(2.5)),np.float32);s0[nass]=0
    zf,od,rc,rd,A,aus=fluss(Z.copy(),nass,dx,s0,2);Z=zf.copy();NZ=0
    br=misch(G,{'krone':.55,'alaska':.45,'sakura':1.1,'fjord':.7,'dolom':.8,'pulver':1.25,'seen':1.15,'alpin':1.15,'vergessen':1.,'eis':.5,'park':.9,'abend':.9})
    for Ath,wt in((2e5,.35),(1.0e6,.4),(5e6,.25)):
        B,Dd,Fa=fuss(Z,od,rc,rd,A,Ath,dx);h=np.maximum(Z-B,0);wd=br*(140+250*np.clip((Fa/1e6)**.36,.4,4));NZ=NZ+wt*(B+h*(1-.92*np.exp(-(Dd/wd)**1.15)))
    NZ=Z-nd.gaussian_filter((Z-NZ).astype(np.float32),9.);ge2=np.clip(1-EIS*1.2,0,1);Z=Z*(1-ge2)+NZ*ge2;log('Taeler')
    # Dolomiten: Tuerme aus dem Sockel
    T=np.zeros((n,n),np.float32);wx=fbm(X,Y,3.2,3,s=6.)*.085;wy=fbm(X,Y,3.2,3,s=66.)*.085;DT=np.full((n,n),9.,np.float32);TZ=np.zeros((n,n),np.float32)
    for(a,b,rx,ry,wi,z)in TUERME:
        c,s=np.cos(np.radians(wi)),np.sin(np.radians(wi));p=(PX+wx-a)*c+(PY+wy-b)*s;q=-(PX+wx-a)*s+(PY+wy-b)*c;e=((np.abs(p)/rx)**2.6+(np.abs(q)/ry)**2.6)**(1/2.6);e=(e-1)*min(rx,ry);m=e<DT;DT[m]=e[m];TZ[m]=(z-130*np.clip((p/rx)*.9+(q/ry)*.5+1,0,2))[m]
    np.save('dt16.npy',DT);np.save('tz16.npy',TZ)
    Z+=150*np.exp(-np.clip(DT,0,9)/.16)*(DT<1.2)# Schuttkegel am Fuss
    for k in('Z','G'):pass
    np.save('Z16.npy',Z.astype(np.float32));np.save('eis16.npy',EIS.astype(np.float32));np.savez_compressed('G16.npz',**{k:(g*255).astype(np.uint8)for k,g in G.items()});np.save('ms16.npy',ms.astype(np.float32))
    from bild import relief,steil;relief(Z,16.,ms,sb).resize((1152,1152)).save('z16.png');st=steil(Z,16.)[~nass];print(np.round(np.histogram(st,[0,5,12,20,28,35,45,55,90])[0]/len(st)*100,1));log('fertig')
