import numpy as np,json
from linien import *
Z=np.load('Z8a.npy');nass=np.load('nass8.npy');turm=np.load('turm8.npy');N=Netz(Z,nass,turm);dt=nd.distance_transform_edt(~turm)*8
dz=nd.distance_transform_edt(~nd.binary_erosion(turm,iterations=3))*8
c0=zelle((8.7,-8.1));E=[]
Zg=nd.gaussian_filter(Z,3)
# Startpunkte: schneebedeckt, nahe an Tuermen, hoch
ca=[(j,i)for i in range(int(c0[1])-330,int(c0[1])+330,11)for j in range(int(c0[0])-380,int(c0[0])+330,11)if 0<i<3060 and 0<j<3060 and 24<dt[i,j]<150 and Zg[i,j]>1900]
en=[zelle(p)for p in[(5.9,-5.6),(7.0,-5.75),(8.4,-5.95),(10.2,-6.3),(6.3,-9.2),(6.5,-9.9),(7.3,-10.9),(8.9,-11.4),(10.9,-11.7),(8.0,-10.6),(9.7,-10.9)]]
R=[]
for e in en:
    for s in ca:
        d=np.hypot(e[0]-s[0],e[1]-s[1])*8;h=Zg[s[1],s[0]]-Zg[min(3071,int(e[1])),int(e[0])]
        if not(900<d<3600 and .28<h/d<.7):continue
        P=N.suche(s,e,3,radius=14,rand=60,kw=dict(hi=.8,grenz=1.1,quer=1.0))
        if P is None:continue
        z=hoehe(Zg,P);sl=-np.diff(z)/12;sl=nd.uniform_filter1d(sl,6);nah=np.array([dt[int(p[1]),int(p[0])]for p in P]);tor=(nah<95).mean();tief=(nah<60).sum()*12
        R.append((tor*3+min(tief,900)/500-10*max(0,.06-sl.min())-3*max(0,sl.max()-1.0)+min(len(P)*12,2600)/2600,s,e,round(tor,2),tief,round(float(sl.min()),2),round(float(sl.max()),2),len(P)*12))
R.sort(key=lambda r:-r[0]);o=[]
for r in R:
    if all(np.hypot(r[1][0]-q[1][0],r[1][1]-q[1][1])>70 for q in o):o.append(r);print(r)
    if len(o)>=5:break
json.dump([[o[k][1],o[k][2]]for k in(3,0)],open('kath.json','w'),default=float)
