import numpy as np,json,pickle,time,base64,zlib
from scipy import ndimage as nd
from skimage import measure
from kern import *
from plan import *
from makro import welt,bieg
from mittel import feines,log
from fein import lade
from linien import zelle,hoehe,abtasten,glaette,flach,SIGN,PISTEN
n=3072;dx=8.
DORF=[# Name, Ort, Halbmesser m, Haeuser, Art, versteckt
 ('Kronau',(2.6,-9.75),330,64,'alpin'),('Hanamura',(8.3,6.5),210,20,'japan'),('Vikhavn',(-5.72,3.72),230,24,'norden'),('Nordvik',(-6.35,10.55),170,14,'norden'),('Seedorf',(-5.45,-5.35),230,28,'see'),('Abendheim',(-10.6,-5.55),230,26,'abend'),('Powder Creek',(9.25,-3.0),180,15,'block'),('Torre',(7.0,-5.8),170,14,'sued'),
 ('Vergessen',(6.35,3.55),130,9,'alt'),('Stollen',(7.75,2.62),90,6,'alt'),('Inselruh',(-10.75,11.0),90,5,'norden'),('Eisstation',(3.3,11.0),80,4,'modern'),('Hochalm',(3.95,-2.95),80,4,'alt'),('Mondalm',(-3.2,-3.9),80,4,'alt')]
def profil(z,ds,lo,hi,sig):
    """Hoehenprofil einer Linie: glatt, immer bergab, Neigung zwischen lo und hi"""
    z=nd.gaussian_filter1d(z,sig,mode='nearest');z0,z1=z[0],z[-1]
    s=np.clip(-np.diff(z)/ds,lo,hi);zi=z.copy()
    for _ in range(24):
        k=(z0-z1)/max(1e-6,s.sum()*ds);s=np.clip(s*k,lo*.75,hi*1.15);s=nd.gaussian_filter1d(s,1.5,mode='nearest');zn=z0-np.r_[0,np.cumsum(s*ds)]
        # Abweichung vom Gelaende weich zurueckholen
        e=nd.gaussian_filter1d(zi-zn,6,mode='nearest');s=np.clip(s-np.gradient(e)[:-1]/ds*.35,lo,hi)
    zn=z0-np.r_[0,np.cumsum(s*ds)];zn+=np.linspace(0,1,len(z))*(z1-zn[-1])
    return zn
if __name__=='__main__':
    Z=np.load('Z8b.npy').astype(np.float32);nass=np.load('nass8.npy');sb=np.load('sb8.npy');ms=np.load('ms8.npy');turm=np.load('turm8.npy');L=pickle.load(open('linien.pkl','rb'));LEV=json.load(open('lev.json'))
    rng=np.random.RandomState(11)
    SU=np.zeros((n,n),np.float32);SW=np.zeros((n,n),np.float32);MX=np.zeros((n,n),np.float32);PM=np.zeros((n,n),np.uint8);QV=np.zeros((n,n),np.float32);KO=np.full((n,n),99.,np.float32)
    def fenster(P,R):
        i0=max(0,int(P[:,1].min()-R-2));i1=min(n,int(P[:,1].max()+R+3));j0=max(0,int(P[:,0].min()-R-2));j1=min(n,int(P[:,0].max()+R+3));D,S,Q=spurfeld(P,i1-i0,j1-j0,R+1,i0,j0);return(slice(i0,i1),slice(j0,j1)),D*dx,S,Q*dx
    Zg=nd.gaussian_filter(Z,2.5)
    # ---- Doerfer: sanfte Flaeche ----
    DO=[]
    for nm,p,r,anz,art in DORF:
        c=zelle(p);c=flach(Z,nass|turm,c,24 if r>150 else 18,False) if nm not in('Abendheim','Vikhavn','Nordvik','Inselruh') else c
        if nm in('Abendheim','Vikhavn','Nordvik','Inselruh'):# ans Ufer: 60 bis 110 m vom Wasser
            i,j=int(c[1]),int(c[0]);a=slice(i-50,i+51);b=slice(j-50,j+51);yy,xx=np.mgrid[a,b];k=np.abs(ms[a,b]*1000+min(130,r*.55))/40+np.hypot(yy-i,xx-j)/22+(nass[a,b])*50;u=np.unravel_index(np.argmin(k),k.shape);c=(float(j-50+u[1]),float(i-50+u[0]))
        R=r/dx;i,j=int(c[1]),int(c[0]);q=int(R*1.9);a=slice(max(0,i-q),min(n,i+q+1));b=slice(max(0,j-q),min(n,j+q+1));yy,xx=np.mgrid[a,b];yy=(yy-c[1])*dx;xx=(xx-c[0])*dx;d=np.hypot(yy,xx);m=(d<r*1.1)&~nass[a,b];A=np.stack([xx[m],yy[m],np.ones(m.sum())],1);co=np.linalg.lstsq(A,Z[a,b][m],rcond=None)[0];g=np.hypot(co[0],co[1]);f=min(1,np.tan(np.radians(8.5))/max(g,1e-6));zb=np.median(Z[a,b][m])
        E=zb+f*(co[0]*xx+co[1]*yy);E=E+.25*(nd.gaussian_filter(Z[a,b],3)-(zb+co[0]*xx+co[1]*yy)).clip(-12,12);w=(1-sm(r*.85,r*1.75,d))*(~nass[a,b]);E=np.maximum(E,3.2 if zb<80 else -99);Z[a,b]=Z[a,b]*(1-w)+E*w;DO.append([nm,c,r,anz,art,f*co[0],f*co[1]]);print(nm,round(float(zb)),'m, Hang %.0f Grad'%np.degrees(np.arctan(g)))
    # ---- Abfluss oeffnen: Mulden ohne Ausgang bekommen ein Tal mit sanften Flanken ----
    aus=ms>0;aus[0]=aus[-1]=True;aus[:,0]=aus[:,-1]=True;see=sb<0;sn=np.full((n,n),.016,np.float32)
    # rund um die Seen Senken unter dem Seespiegel auffuellen: daraus werden flache Almwiesen statt tiefer Graeben
    si=np.load('si8.npy');dm=sb*1000;WZ=np.array(LEV,np.float32)[si];zf,od=flut(Z,aus,.03);m=(dm>0)&(dm<1700);F_=np.minimum(zf,WZ-1.2-dm*.012);Zn=np.where(m,np.maximum(Z,F_),Z);w=np.clip(nd.gaussian_filter((Zn>Z+.5).astype(np.float32),4)*1.4,0,1)*(~nass);print('um die Seen aufgefuellt: %d Zellen, bis %.0f m'%((Zn>Z+.5).sum(),(Zn-Z).max()));Z=(Zn*(1-w)+nd.gaussian_filter(Zn,3.)*w).astype(np.float32)
    for r_ in range(3):
        zf,od=flut(Z,aus,.05);q=zf-Z;lb,nl=nd.label(q>.5);mx=nd.maximum(q,lb,np.arange(nl+1));mx[0]=0;Zs=np.where(mx[lb]<7,np.maximum(Z,zf),Z).astype(np.float32);zf,od=flut(Zs,aus,.05);rc,rd=empf(zf,od,aus,1,0.);Zc=grab(Zs.copy(),od,rc,rd,dx,sn,aus|see,90.);c=(Zs-Zc)>.25;print('Abfluss',r_,int(c.sum()),'Zellen, tiefstes Loch %.0f m'%(zf-Z)[~see].max())
        Zn=trichter(Zs,c&~see,Zc,dx,.30,.62,14.);DE=DE if r_ else nd.gaussian_filter(Z,.6)-nd.gaussian_filter(Z,5.);Zn=Zn+DE*np.clip((Zs-Zn)/5,0,.85)*(~nass);Zn=np.where(see|turm|(ms>0),Zs,Zn);w=np.clip(nd.gaussian_filter((Zn<Zs-.3).astype(np.float32),2.5)*1.5,0,1)*(~nass)*(~turm);Z=(Zn*(1-w)+nd.gaussian_filter(Zn,1.7)*w).astype(np.float32)
    # ---- Seespiegel an das fertige Tal anpassen, damit kein See auf einem Sockel steht ----
    si=np.load('si8.npy');dm=sb*1000
    for k in range(len(SEEN)):
        ri=(si==k)&(dm>6)&(dm<75);lv=float(np.percentile(Z[ri],9))+.4
        if lv<LEV[k]-.8:print('See',SEEN[k][6],LEV[k],'->',round(lv,1));LEV[k]=round(lv,1)
        m=(si==k)&(dm>0)&(dm<520);d=dm[m];z=Z[m];uf=1-sm(30,330,d);z=z*(1-uf*.85)+uf*.85*np.minimum(z,LEV[k]+1+d*.15);Z[m]=np.maximum(z,LEV[k]+.9-np.clip(d-24,0,None)*.40);Z[(si==k)&see]=LEV[k]
    json.dump(LEV,open('lev2.json','w'))
    Zg=nd.gaussian_filter(Z,2.5);log('Doerfer')
    # ---- Pisten: Profil und Querneigung ----
    NE={1:(.085,.285),2:(.10,.44),3:(.12,.72)};BL=[]
    for nr,nm,f,P,w in L['PI']:
        z=hoehe(Zg,P);ds=np.hypot(*np.diff(P,axis=0).T).mean()*dx;lo,hi=NE[f];lo=min(lo,(z[0]-z[-1])/(len(z)*ds)*.55);zp=profil(z,ds,lo,hi,4.5);sl,D,S,Q=fenster(P,(w+46)/dx);t=np.gradient(P,axis=0);t/=np.maximum(1e-6,np.hypot(t[:,0],t[:,1]))[:,None];qn=np.stack([t[:,1],-t[:,0]],1);zl=hoehe(Zg,P+qn*2.6);zr=hoehe(Zg,P-qn*2.6);ti=nd.gaussian_filter1d(np.clip((zl-zr)/(5.2*dx),-.30 if f>1 else -.17,.30 if f>1 else .17)*(.75 if f>1 else .55),5);I=np.arange(len(P));br=w*(1+.22*np.sin(np.arange(len(P))*.11+nr)+.18*np.sin(np.arange(len(P))*.043+nr*2.1));br[:5]*=np.linspace(.75,1,5)
        zz=np.interp(S,I,zp);tt=np.interp(S,I,ti);ww=np.interp(S,I,br).astype(np.float32);T=zz-tt*np.where(S>0,Q,Q)*np.where(True,-1,1);k=(D<1e8)*(1-sm(0,38,D-ww-2));k2=np.where(D<ww+3,k*6+1e-3,k);SU[sl]+=T*k2;SW[sl]+=k2;MX[sl]=np.maximum(MX[sl],k);c=np.clip((ww-D)/dx+.5,0,1);m=c>.5;PM[sl]=np.where(m&((PM[sl]==0)|(c>QV[sl])),f,PM[sl]);QV[sl]=np.maximum(QV[sl],c);BL.append((nr,nm,f,zp,ds));KO[sl]=np.minimum(KO[sl],np.where(D<1e8,D-ww,99))
    m=MX>0;Z[m]=(Z*(1-MX)+SU/np.maximum(SW,1e-6)*MX)[m];g=nd.gaussian_filter(Z,1.3);q=np.clip(nd.gaussian_filter(QV,1.0)*1.3,0,1);Z=Z*(1-q)+g*q;log('Pisten')
    # ---- Linien, die durch die neuen Abfluesse Gegenhaenge bekommen haben, suchen sich einen neuen Weg ----
    from linien import Netz
    def gegen(P):
        z=hoehe(Zq,np.asarray(P,float));return float((z-np.minimum.accumulate(z)).max())
    Zq=nd.gaussian_filter(Z,1.8);N=Netz(Z,nass,nd.binary_dilation(turm,iterations=3));N.steig=60.;KA_=json.load(open('kath.json'))
    for q in L['PI']:N.belege(q[3],6,1.2)
    sig={q[0]:q for q in SIGN};schl=0;weg_=0
    for q in L['SI']:
        g0=gegen(q[3])
        if g0<3.5:N.belege(q[3],10,2.)
    for q in L['SI']:
        g0=gegen(q[3]);nm,_,f,W=sig[q[0]];nm=q[0]
        if g0<3.5:continue
        be=(g0,q[3]);L_=[];fest={'The Cathedral':KA_[0],'The Labyrinth':KA_[1]}.get(nm);W=[tuple(fest[0]),tuple(fest[1])] if fest else [tuple(q[3][0])]+[zelle(w) for w in W[1:]]
        for ra,hi,gr in((14,.9,1.15),(26,.9,1.15),(34,1.0,1.3)):
            L_=[]
            for a,b in zip(W[:-1],W[1:]):
                P=N.suche(tuple(a) if not L_ else tuple(L_[-1][-1]),b,3,radius=ra,rand=170,kw=dict(hi=hi,grenz=gr,quer=1.0))
                if P is None:L_=[];break
                L_.append(P)
            if L_:
                P=np.concatenate(L_);g=gegen(P)
                if g<be[0]:be=(g,P)
            if be[0]<6:break
        q[3]=be[1];N.belege(q[3],10,2.);print('neuer Weg %-20s Gegenhang %.0f -> %.0f m'%(nm,g0,be[0]))
    # zwischen den Felstuermen in die Mitte der Gasse ruecken
    dt_=np.minimum(nd.distance_transform_edt(~turm),14).astype(np.float32);ty,tx=np.gradient(nd.gaussian_filter(dt_,1.))
    for q in L['SI']:
        P=np.asarray(q[3],float).copy();e0=P[[0,-1]].copy()
        if hoehe(dt_,P).min()>8:continue
        for _ in range(60):
            d_=hoehe(dt_,P);k=np.clip((9-d_)/9,0,1)[:,None];P+=np.stack([hoehe(tx,P),hoehe(ty,P)],1)*k*.35;P=np.where(k>0,P*.6+nd.gaussian_filter1d(P,2,axis=0,mode='nearest')*.4,P)
        P[[0,-1]]=e0;print('in die Gasse geruckt:',q[0],'Abstand vorher %.1f nachher %.1f'%(hoehe(dt_,np.asarray(q[3],float)).min(),hoehe(dt_,P)[6:-6].min()));q[3]=abtasten(glaette(P,1.5),1.5)
    FN=[]
    for f,P in L['FL']:
        g=gegen(P)
        if g>5:
            schl+=1;be=(g,P)
            for ra in(12,26):
                R=N.suche(tuple(P[0]),tuple(P[-1]),f,radius=ra,rand=110,kw=dict(hi=.9,grenz=1.15,quer=1.2))
                if R is not None and len(R)>25:be=min(be,(gegen(R),R),key=lambda t:t[0])
                if be[0]<5:break
            if be[0]>9:weg_+=1;continue
            P=be[1]
        N.belege(P,10,1.6);FN.append([f,P])
    print('weitere Linien: %d mit Gegenhang neu gesucht, %d gestrichen, bleiben %d'%(schl,weg_,len(FN)));L['FL']=FN;pickle.dump(L,open('linien2.pkl','wb'));log('Linien neu')
    # ---- Skirouten und freie Linien: nur Gegensteigungen und Kanten auf der Linie ausgleichen, sonst bleibt der Hang ----
    Zg=nd.gaussian_filter(Z,1.8);dz=np.zeros((n,n),np.float32);dw=np.zeros((n,n),np.float32);LK=np.full((n,n),99.,np.float32);LF=LK.copy();nr_=0
    for f,P in[(q[2],q[3]) for q in L['SI']]+L['FL']:
        z=hoehe(Zg,P);ds=np.hypot(*np.diff(P,axis=0).T).mean()*dx;me=(z[0]-z[-1])/(len(z)*ds);zi=np.minimum.accumulate(z+np.arange(len(z))*ds*.02)-np.arange(len(z))*ds*.02;zp=np.where(z-zi>2.,(z+zi)/2,z);hi=(.72 if f==2 else .92)*max(1.,me*1.25/.72)
        for i_ in range(1,len(zp)):zp[i_]=max(zp[i_],zp[i_-1]-hi*ds)
        d=nd.gaussian_filter1d(np.clip(zp-z,-16,16),2);sl,D,S,Q=fenster(P,130/dx);e=np.interp(S,np.arange(len(P)),d);k=np.where(D<1e8,np.exp(-(D/52)**2),0)*(QV[sl]<.02);dz[sl]+=e*k*k;dw[sl]+=k*k;dw_=k;MX[sl]=np.maximum(MX[sl]*0+MX[sl],0);nr_+=1;ZL=LK if nr_<=len(L['SI']) else LF;ZL[sl]=np.minimum(ZL[sl],np.where(D<1e8,D,99));
    k=np.minimum(1,np.sqrt(dw));Z+=dz/np.maximum(dw,1e-3)*k*(1-np.clip(QV*3,0,1));g1=nd.gaussian_filter(Z,2.6);w=.88*(1-sm(20,58,LK));w=np.maximum(w,.5*(1-sm(8,30,LF)))*(1-np.clip(QV*3,0,1))*(~nass)*(~turm);Z=(Z*(1-w)+g1*w).astype(np.float32);log('Linien')
    # ---- Platz fuer die Halfpipe: gleichmaessiger Hang mit 14 bis 19 Grad ----
    c0=zelle((1.7,-4.4));G6=nd.gaussian_filter(Z,6);gy6,gx6=np.gradient(G6,dx);be=(1e9,None)
    for i in range(int(c0[1])-190,int(c0[1])+190,6):
        for j in range(int(c0[0])-170,int(c0[0])+170,6):
            g=np.hypot(gx6[i,j],gy6[i,j])
            if not .24<g<.36:continue
            d=np.array([-gx6[i,j],-gy6[i,j]])/g;u,v=np.meshgrid(np.arange(-40,250,10),np.arange(-46,47,8),indexing='ij');x=j+(u*d[0]-v*d[1])/dx;y=i+(u*d[1]+v*d[0])/dx
            if nd.map_coordinates(QV,[y,x],order=0).max()>.01:continue
            z=nd.map_coordinates(Z,[y,x],order=1);A=np.stack([u.ravel(),v.ravel(),np.ones(u.size)],1);co=np.linalg.lstsq(A,z.ravel(),rcond=None)[0];r=np.sqrt(np.mean((A@co-z.ravel())**2))+30*abs(co[1])
            if r<be[0]:be=(r,i,j,d,co)
    r,i,j,d,co=be;print('Halfpipe: Abweichung %.1f m, Hang %.0f Grad'%(r,np.degrees(np.arctan(-co[0]))));yy,xx=np.mgrid[i-60:i+61,j-60:j+61];U=((xx-j)*d[0]+(yy-i)*d[1])*dx;V=(-(xx-j)*d[1]+(yy-i)*d[0])*dx;q=np.maximum(np.maximum(-34-U,U-236),np.abs(V)-36);w=1-sm(0,46,q);sl=(slice(i-60,i+61),slice(j-60,j+61));Z[sl]=Z[sl]*(1-w)+(co[2]+co[0]*U)*w;LK[sl]=np.minimum(LK[sl],np.where(q<14,0,99));json.dump([j+.5+128,i+.5+88,float(np.arctan2(d[0],-d[1])),196],open('pipe.json','w'))
    # ---- Skischule: breiter gleichmaessiger Hang, oben etwas steiler, unten laeuft er aus ----
    sx,sy,sp_,sl_=json.load(open('schule.json'));X_,Y_=feines(n,.008);u_=(X_*1000-sx)*np.sin(sp_)+(Y_*1000-sy)*np.cos(sp_);v_=(X_*1000-sx)*np.cos(sp_)-(Y_*1000-sy)*np.sin(sp_);m=(u_>-60)&(u_<sl_+40)&(np.abs(v_)<150);A_=np.stack([u_[m],u_[m]**2,np.ones(m.sum())],1);co,*_=np.linalg.lstsq(A_,Z[m],rcond=None);E_=co[2]+co[0]*u_+co[1]*u_**2;w=1-sm(0,70,np.maximum(np.maximum(-60-u_,u_-sl_-40),np.abs(v_)-150));w=w*(1-np.clip(QV*3,0,1));Z=(Z*(1-w)+E_*w).astype(np.float32);LK=np.where(w>.5,0,LK).astype(np.float32);print('Skischule: Hang oben %.2f unten %.2f, Piste darin %.3f'%(-co[0],-co[0]-2*co[1]*sl_,(QV[m]>.1).mean()))
    # ---- Restmulden: wenig auffuellen, damit nichts ohne Ausgang bleibt ----
    Zw=Z.copy();Zw[ms>0]=0;aus=ms>0;aus[0]=aus[-1]=True;aus[:,0]=aus[:,-1]=True;see=sb<0
    for _ in range(2):
        zf,od=flut(Zw,aus,.05);fu=np.clip(zf-Zw,0,14)*(~see);Zw=Zw+fu;w=nd.gaussian_filter((fu>.3).astype(np.float32),2);w=np.clip(w*1.6,0,1)*(~nass)*(~turm);Zw=Zw*(1-w)+nd.gaussian_filter(Zw,2.)*w
    zf,od=flut(Zw,aus,.002)
    q=(zf-Zw)*(~see);lb,nl=nd.label(q>9);print('tiefe Loecher',nl);
    for o,sl in enumerate(nd.find_objects(lb)):
        i=(sl[0].start+sl[0].stop)//2;j=(sl[1].start+sl[1].stop)//2;print('  %.1f m bei Welt %.2f %.2f, %d Zellen'%(q[sl].max(),-12.288+j*.008,12.288-i*.008,(lb[sl]==o+1).sum())) if (lb[sl]==o+1).sum()>20 else None
    fu=np.clip(zf-Zw,0,3)*(~see);print('Mulden: betroffen %.2f %%, groesste %.1f m'%((fu>.5).mean()*100,(zf-Zw)[~see].max()));Z=Zw+nd.gaussian_filter(fu,1.)
    Z[ms>0]=0
    for k in range(len(SEEN)):pass
    si=np.load('si8.npy')
    for k in range(len(SEEN)):Z[(si==k)&see]=LEV[k]
    Z=np.maximum(Z,np.where(nass,-9,1.2)).astype(np.float32)
    # Fuss der Felstuerme: im 8-m-Raster sonst zackig
    w=np.clip(nd.gaussian_filter((nd.binary_dilation(turm,iterations=3)&~nd.binary_erosion(turm,iterations=2)).astype(np.float32),1.2)*1.3,0,1)*(QV<.01);G_=nd.gaussian_filter(nd.gaussian_filter(Z,1.0),1.0);Z=(Z*(1-w)+G_*w).astype(np.float32)
    # ---- letzter Schliff: keine geplante Linie steigt mehr an. Kleinstmoegliche Aenderung (isotone Regression), seitlich weich auslaufend ----
    from sklearn.isotonic import IsotonicRegression
    AL=[(q[1],0,0) for q in L['FL']]+[(q[3],1,0) for q in L['SI']]+[(q[3],2,q[4]) for q in L['PI']]
    for r_ in range(6):
        z_=0
        for P,si_,wb_ in AL:
            z=hoehe(Z,P);
            if (z-np.minimum.accumulate(z)).max()<((.6 if si_>1 else 1.7) if si_ else 2.2) and not(si_ and r_<4 and (-nd.uniform_filter1d(np.gradient(z),16)/dx/1.5<(.085 if si_>1 else .05)).sum()>14):continue
            z_+=1;ds=np.hypot(*np.diff(P,axis=0).T).mean()*dx;S0=np.arange(len(P))*ds*(min(.105,(z[0]-z[-1])/len(z)/ds*.58) if si_>1 else -.01);zi=IsotonicRegression(increasing=False).fit_transform(np.arange(len(P)),z+S0)-S0
            d=nd.gaussian_filter1d(zi-z,1.3)*1.12;sl,D,S,Q=fenster(P,(150+wb_)/dx);e=np.interp(S,np.arange(len(P)),d);b=30+1.25*np.abs(np.interp(S,np.arange(len(P)),nd.maximum_filter1d(np.abs(d),9)));k=np.where(D<1e8,np.exp(-(np.maximum(0,D-6-wb_)/b)**2),0)*(1 if si_>1 else 1-np.clip(QV[sl]*2,0,.45 if si_ else 1))*(~nass[sl]);Z[sl]+=(e*k).astype(np.float32)
        print('Schliff Runde',r_,z_,'Linien')
        if not z_:break
    zf,od=flut(np.where(ms>0,0,Z).astype(np.float32),aus,.002);fu=np.clip(zf-Z,0,40)*(~see)*(ms<=0);print('Mulden nach dem Schliff: %.2f %%, groesste %.1f m'%((fu>.5).mean()*100,fu.max()))
    np.save('Z8.npy',Z);np.save('PM.npy',PM);np.save('QV.npy',QV);np.save('LK.npy',LK);np.save('LF.npy',LF);np.save('KO.npy',KO);pickle.dump(DO,open('dorf.pkl','wb'));pickle.dump(BL,open('profile.pkl','wb'))
    Zq=Z
    for q in L['SI']:
        g=gegen(q[3])
        if g>1.5:print('Gegenhang bleibt',q[0],'%.1f m'%g)
    ga=np.array([gegen(P) for f,P in L['FL']]);gp=[(q[1],round(gegen(q[3]),1)) for q in L['PI'] if gegen(q[3])>1.5];print('Gegenhang weitere Linien: Anteil ueber 3 m %.1f %%, max %.0f'%((ga>3).mean()*100,ga.max()),'Pisten',gp)
    for nr,nm,f,zp,ds in BL:
        s=np.degrees(np.arctan(-np.diff(zp)/ds));print(nr,nm,'%.0f-%.0f Grad'%(s.min(),s.max()),end='; ')
    from bild import relief,steil;im=relief(Z,8.,ms,sb);a=np.array(im);F=np.array([[0,0,0],[40,90,220],[215,40,50],[30,32,38]]);m=PM>0;a[m]=a[m]*.25+F[PM[m]]*.75;m=LK<7;a[m]=a[m]*.4+np.array([240,120,20])*.6
    from PIL import Image;Image.fromarray(a).save('z8p.png');st=steil(nd.gaussian_filter(Z,1),8.);m=~nass&(st<58)&~turm;print();print('Verteilung befahrbar',np.round(np.histogram(st[m],[0,5,12,20,28,35,45,58])[0]/m.sum()*100,1));
    G=lade();D_=max(G,key=lambda k:0)
    for k in G:mm=m&(G[k]>.5);print(k,np.round(np.histogram(st[mm],[0,5,12,20,28,35,45,58])[0]/mm.sum()*100).astype(int))
    log('fertig')
