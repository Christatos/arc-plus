import numpy as np,sys
from PIL import Image
def relief(Z,dx,ms=None,sb=None,az=315,h=38):
    gy,gx=np.gradient(Z,dx);s=np.arctan(np.hypot(gx,gy));a=np.radians(az);e=np.radians(h);l=np.sin(e)*np.cos(s)+np.cos(e)*np.sin(s)*np.cos(a-np.arctan2(-gx,gy)+0)
    nx,ny,nz=-gx,gy,np.ones_like(gx);L=np.sqrt(nx*nx+ny*ny+1);sx,sy,sz=np.sin(a)*np.cos(e),np.cos(a)*np.cos(e),np.sin(e);l=(nx*sx+ny*sy+nz*sz)/L
    d=np.degrees(s);c=np.clip(.25+.85*l,0,1.1)[...,None]*np.array([236,243,252.]);f=np.clip((d-46)/8,0,1)[...,None];c=c*(1-f)+f*np.clip(.3+.8*l,0,1)[...,None]*np.array([150,140,135.])
    w=np.clip((1750-Z)/500,0,1)*np.clip((44-d)/6,0,1)*np.clip((Z-3)/30,0,1)*.45;c=c*(1-w[...,None])+w[...,None]*np.clip(.3+.8*l,0,1)[...,None]*np.array([95,140,115.])
    if ms is not None:m=ms>0;c[m]=[62,112,158]
    if sb is not None:m=sb<0;c[m]=[70,150,175]
    return Image.fromarray(np.clip(c,0,255).astype(np.uint8))
def steil(Z,dx):
    gy,gx=np.gradient(Z,dx);return np.degrees(np.arctan(np.hypot(gx,gy)))
if __name__=='__main__':
    Z=np.load(sys.argv[1]);relief(Z,32.,np.load('ms32.npy'),np.load('sb32.npy')).save(sys.argv[2])
    S=steil(Z,32.)[130:900,130:900];land=np.load('ms32.npy')[130:900,130:900]<0;print(np.histogram(S[land],[0,5,12,20,28,35,45,55,90])[0]/land.sum()*100)
