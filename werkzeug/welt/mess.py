import pickle,numpy as np
from scipy import ndimage as nd
L=pickle.load(open('linien2.pkl','rb'));Z=np.load('Z8.npy');QV=np.load('QV.npy')
for q in L['SI']:
    P=np.array(q[3]);z=nd.map_coordinates(Z,[P[:,1],P[:,0]],order=1);s=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T)*8)];g=z-np.minimum.accumulate(z);v=nd.map_coordinates(QV,[P[:,1],P[:,0]],order=1)
    lab,n=nd.label(g>1)
    st=-np.diff(z)/np.diff(s);fl=nd.uniform_filter1d(st,int(120/12))
    print('%-20s %5.0f m %4.0f Hm  steigt: %s   flachste 120 m %.0f Grad, unter 4 Grad %.0f m'%(q[0],s[-1],z[0]-z[-1],[(int(s[lab==k][0]),round(float(g[lab==k].max()),1),round(float(v[lab==k].max()),1))for k in range(1,n+1)],np.degrees(np.arctan(fl.min())),(fl<.07).sum()*12))
