"""Platz fuer die Skischule: gleichmaessiger breiter Hang ohne Piste, Lift, Dorf und Linie. Sucht im Gelaende vor den Zwischenformen"""
import numpy as np,pickle,json
from scipy import ndimage as nd
n=3072;dx=8.
Z=np.load('Z8a.npy');G=nd.gaussian_filter(Z,14);gy,gx=np.gradient(G,dx);KO=np.load('KO.npy');LK=np.load('LK.npy');nass=np.load('nass8.npy');L=pickle.load(open('linien2.pkl','rb'));DO=pickle.load(open('dorf.pkl','rb'))
sp=np.zeros((n,n),bool)
for q in L['LI']:
    a,b=np.array(q[2]),np.array(q[3]);m=int(np.hypot(*(b-a))*2)
    for t in np.linspace(0,1,m):p=a+(b-a)*t;sp[int(p[1]),int(p[0])]=True
yy,xx=np.ogrid[0:n,0:n]
for nm,c,r,*_ in DO:sp|=(xx-c[0])**2+(yy-c[1])**2<(r/dx)**2
sp=(nd.distance_transform_edt(~sp)*dx<40)|(KO<25)|(LK<30)|nd.binary_dilation(nass,iterations=6)
fr=nd.distance_transform_edt(~sp)*dx;U,V=np.meshgrid(np.arange(-50,760,40.),np.arange(-140,141,28.),indexing='ij');A=np.stack([U.ravel(),V.ravel(),np.ones(U.size)],1);R=[]
for i in range(60,n-60,8):
    for j in range(60,n-60,8):
        g=np.hypot(gx[i,j],gy[i,j])
        if not .16<g<.31 or sp[i,j]:continue
        d=np.array([-gx[i,j],-gy[i,j]])/g;x=j+(U*d[0]-V*d[1])/dx;y=i+(U*d[1]+V*d[0])/dx
        if x.min()<3 or y.min()<3 or x.max()>n-4 or y.max()>n-4:continue
        if sp[y.astype(int),x.astype(int)].mean()>.0:continue
        z=nd.map_coordinates(Z,[y,x],order=1).ravel();c,*_=np.linalg.lstsq(A,z,rcond=None);r=np.sqrt(np.mean((A@c-z)**2));s=-c[0]
        if .17<s<.30:R.append((r+40*abs(c[1])+60*abs(s-.235),r,s,c[1],i,j,float(np.arctan2(d[0],-d[1]))))
R.sort();
for q in R[:12]:print('%.1f  rms %.1f m  Neigung %.3f quer %.3f  Welt %d %d  psi %.2f'%(q[0],q[1],q[2],q[3],(q[5]+.5)*8-12288,12288-(q[4]+.5)*8,q[6]))
