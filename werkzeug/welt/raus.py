import numpy as np,json,pickle,zlib,base64
from scipy import ndimage as nd
from skimage import measure,graph
from kern import *
from plan import *
from orte import *
from makro import welt,bieg
from mittel import feines,log
from fein import lade
from linien import zelle,hoehe,abtasten,glaette
n=3072;dx=8.;PX0,PY0=128,88
kx=lambda c:c+.5+PX0# Spalte -> Kartenpunkt
ky=lambda r:r+.5+PY0
b64=lambda a:base64.b64encode(zlib.compress(bytes(a),9)[:] ).decode()
def vi(v):
    v=int(round(v));v=2*v if v>=0 else -2*v-1;o=bytearray()
    while v>127:o.append(v%128+128);v//=128
    o.append(v);return o
if __name__=='__main__':
    Z=np.load('Z8.npy');PM=np.load('PM.npy');QV=np.load('QV.npy');LK=np.load('LK.npy');KO=np.load('KO.npy');nass=np.load('nass8.npy');sb=np.load('sb8.npy');ms=np.load('ms8.npy');si=np.load('si8.npy');EIS=np.load('eis8.npy');turm=np.load('turm8.npy');L=pickle.load(open('linien2.pkl','rb'));DO=pickle.load(open('dorf.pkl','rb'));LEV=json.load(open('lev2.json'));X,Y=feines(n,.008);G=lade();rng=np.random.RandomState(4)
    # Meeresboden faellt schnell ab: sonst flimmert er von weit oben durch das Wasser
    Z=np.where(ms>0,-9-385*sm(.045,.5,ms),Z).astype(np.float32)
    Zg=nd.gaussian_filter(Z,3);gy,gx=np.gradient(Zg,dx);hg=np.hypot(gx,gy);nord=(gy/(hg+.1))# Abstieg nach Norden: y der Zeile nimmt nach Sueden zu
    log('geladen')
    # ---- Wald ----
    from makro import misch
    gr=misch(G,{'krone':1500,'alaska':760,'sakura':1420,'fjord':640,'dolom':1950,'pulver':1880,'seen':1650,'alpin':1830,'vergessen':1760,'eis':900,'park':1800,'abend':900});gr=gr+150*fbm(X,Y,1.1,3,s=8.)-60*nord
    di=misch(G,{'krone':-.02,'alaska':-.10,'sakura':.24,'fjord':.02,'dolom':.06,'pulver':.17,'seen':.16,'alpin':.10,'vergessen':.10,'eis':-.02,'park':-.05,'abend':-.14})
    f1=fbm(X,Y,1.9,3,s=27.);f2=fbm(X,Y,5.2,2,s=72.);w=f1*.9+f2*.45+di-.9*sm(-260,40,Z-gr)-1.2*sm(.72,.95,hg)+.22*sm(0,500,gr-Z)
    FM=np.zeros((n,n),np.uint8);FM[w>-.16]=1;FM[w>.02]=4;FM[w>.28]=2
    # Lichtungen und Korridore entlang der Linien
    LF=np.load('LF.npy');FM[(LF<15)&(FM==2)]=4;FM[(LF<5.5)&(FM>0)]=1;jl=fbm(X,Y,9,2,s=3.)*16;FM[(LK+jl<40)&(FM==2)]=4;FM[(LK+jl<22)&(FM>0)]=1;FM[LK<11]=0;FM[(KO<14)]=0;FM[(KO<34)&(FM==2)]=4
    FM[nass|(Z>gr+60)|(EIS>.2)|turm]=0;FM[(ms>-.035)|(sb<.02)]=0;FM[hg>1.05]=0
    yy,xx=np.mgrid[0:n,0:n]
    for nm,c,r,anz,art,ga,gb in DO:
        d=np.hypot(xx-c[0],yy-c[1])*dx;FM[(d<r*1.02)]=0;m=(d<r*1.3)&(FM>1);FM[m]=1
    LI=[[a,b,round(kx(T[0]),1),round(ky(T[1]),1),round(kx(B[0]),1),round(ky(B[1]),1)]for a,b,T,B in L['LI']]
    print('Wald: frei %.0f locker %.0f licht %.0f dicht %.0f %%'%tuple((FM[~nass]==k).mean()*100 for k in(0,1,4,2)))
    # ---- grobes Feld ----
    WH=np.load('Z32.npy').copy();m32=np.load('ms32.npy');WH=np.where(m32>0,-400,np.maximum(WH,2));f=Z.reshape(768,4,768,4).mean((1,3));D=np.zeros((1024,1024),np.float32);D[118:886,128:896]=f-WH[118:886,128:896];M=np.zeros((1024,1024),bool);M[118:886,128:896]=True;d,(ii,jj)=nd.distance_transform_edt(~M,return_indices=True);Mf=M.astype(np.float32);DS=nd.gaussian_filter(D*Mf,9)/np.maximum(nd.gaussian_filter(Mf,9),.02);De=D[ii,jj];Dg=nd.gaussian_filter(DS[ii,jj],5);WH=WH+(Dg+(De-Dg)*np.exp(-d/1.6))*np.exp(-d/22)*((m32<=0)|M);WH[M]=f.ravel()
    WH=np.where((~M)&(m32>0),-400,WH);ta=1-sm(6,100,d.astype(np.float32));nz=fbm(*[a_.astype(np.float32) for a_ in np.meshgrid(np.arange(1024)*.032-16.4,16.4-np.arange(1024)*.032)],.5,3,s=5.)*130+150;WH=np.where((~M)&(m32<=0),WH*ta+(np.maximum(nz,70)*(1-.55*sm(64,112,d.astype(np.float32))-.45*sm(119,125,d.astype(np.float32)))-40*sm(119,125,d.astype(np.float32)))*(1-ta),WH).astype(np.float32);np.save('WH.npy',WH)
    q=np.round((WH-500)*5).astype(np.int64);r=q.copy();r[1:,1:]=q[1:,1:]-q[1:,:-1]-q[:-1,1:]+q[:-1,:-1];r[0,1:]=q[0,1:]-q[0,:-1];r[1:,0]=q[1:,0]-q[:-1,0];assert np.abs(r).max()<32768;w_=r.astype('<i2').tobytes()
    # ---- feines Feld in Kacheln ----
    KA=[];H=bytearray()
    for a in range(12):
        for b in range(12):
            K=Z[a*256:a*256+256,b*256:b*256+256]
            if (nass[a*256:a*256+256,b*256:b*256+256]&(ms[a*256:a*256+256,b*256:b*256+256]>0)).all():continue
            KA.append(a*16+b);q=np.round((K-1000)*3).astype(np.int64);r=q.copy();r[1:,1:]=q[1:,1:]-q[1:,:-1]-q[:-1,1:]+q[:-1,:-1];r[0,1:]=q[0,1:]-q[0,:-1];r[1:,0]=q[1:,0]-q[:-1,0];v=r.ravel();kl=(v>=-120)&(v<=134)
            if kl.all():H+=(v+120).astype(np.uint8).tobytes()
            else:
                lg=np.where(kl,1,3);po=np.r_[0,np.cumsum(lg)];o=np.zeros(po[-1],np.uint8);o[po[:-1][kl]]=(v[kl]+120);e=po[:-1][~kl];u=v[~kl]+32768;o[e]=255;o[e+1]=u>>8;o[e+2]=u&255;H+=o.tobytes()
    log(len(KA),'Kacheln')
    # ---- Gewaesser ----
    WE=bytearray();SEEN_Z=[]
    def linie(k,P):
        global WE
        WE+=vi(k)+vi(len(P));a=b=0
        for x,y in P:x=round(x*20);y=round(y*20);WE+=vi(x-a)+vi(y-b);a,b=x,y
    def ringe(F,z,x0=0,y0=0,tol=.35):# F>0 innen
        F=np.pad(F,1,constant_values=-1.);C=[c-1 for c in measure.find_contours(F,0.)];C=[measure.approximate_polygon(c,tol)for c in C if len(c)>10]
        def fl(c):return .5*np.sum(c[:-1,0]*c[1:,1]-c[1:,0]*c[:-1,1])
        C=[(fl(c),c)for c in C if len(c)>4 and abs(fl(c))>3]
        if not C:return 0
        vz=np.sign(max(C,key=lambda q:abs(q[0]))[0]);au=[c for a,c in C if a*vz>0];lo=[c for a,c in C if a*vz<0];
        for c in au:
            linie(9,[(kx(p[1]+x0),ky(p[0]+y0))for p in c[:-1]]);SEEN_Z.append(z)
            for l in lo:
                if measure.points_in_poly(l[:1],c)[0]:linie(11,[(kx(p[1]+x0),ky(p[0]+y0))for p in l[:-1]])
        return len(au)
    sbg=nd.gaussian_filter(sb,1.)
    for k in range(len(SEEN)):
        m=(si==k)&(sb<.05);i,j=np.where(m);a=slice(max(0,i.min()-4),i.max()+5);b=slice(max(0,j.min()-4),j.max()+5);F=np.where(si[a,b]==k,-sbg[a,b]*125,-1.);print(SEEN[k][6],LEV[k],ringe(F,round(LEV[k]-.1,1),b.start,a.start))
    msg=nd.gaussian_filter(ms,.8)*125;S=288;ue=14;zl=0
    for a in range(0,n,S):
        for b in range(0,n,S):
            i0,i1,j0,j1=max(0,a-ue),min(n,a+S+ue),max(0,b-ue),min(n,b+S+ue);F=msg[i0:i1,j0:j1]
            if F.max()<=.5:continue
            yy_,xx_=np.mgrid[0:i1-i0,0:j1-j0];r=np.minimum(np.minimum(yy_+(50 if i0==0 else 0),i1-i0-1-yy_+(50 if i1==n else 0)),np.minimum(xx_+(50 if j0==0 else 0),j1-j0-1-xx_+(50 if j1==n else 0)));zl+=ringe(np.minimum(F,r-.5).astype(np.float32),-.1,j0,i0,.3)
    print('Meerstuecke',zl)
    # ---- Strassen und Baeche ----
    ST=[]
    for nm,c,r,anz,art,ga,gb in DO:
        if anz<14:continue
        for v in(1,-1):
            P=[np.array(c,float)];dr=None
            for s in range(int(r*.95/8)):
                x,y=P[-1];g=np.array([nd.map_coordinates(gx,[[y],[x]],order=1)[0],nd.map_coordinates(gy,[[y],[x]],order=1)[0]]);l=np.hypot(*g)+1e-6;t=np.array([-g[1],g[0]])/l*v
                if dr is None:dr=t
                if t@dr<0:t=-t
                dr=dr*.8+t*.2*min(1,l/.05);dr/=np.hypot(*dr);p=P[-1]+dr;i,j=int(p[1]),int(p[0])
                if not(4<i<n-4 and 4<j<n-4) or nass[i-2:i+3,j-2:j+3].any():break
                P.append(p)
            if v==1:A=P[::-1]
            else:A=A+P[1:]
        if len(A)>12:ST.append([1,glaette(np.array(A),3),nm])
    kost=1+60*np.clip(np.hypot(gx,gy)-.10,0,2)**1.3+np.abs(np.clip(-ms*1000,0,900)-60)/26+(nass|(ms>-.022))*400+(QV>.02)*25
    for a,b in[((-10.75,-2.9),(-10.5,-8.6))]:
        A,B=zelle(a),zelle(b);i,c_=graph.route_through_array(kost[::2,::2],(int(A[1]/2),int(A[0]/2)),(int(B[1]/2),int(B[0]/2)),geometric=True);P=glaette(abtasten(np.array([(p[1]*2+.5,p[0]*2+.5)for p in i]),1.5),4,2);ST.append([1,P,'Küste'])
    for k,P,nm in ST:linie(k,[(kx(x),ky(y))for x,y in measure.approximate_polygon(P,.12)])
    aus=ms>0;aus[0]=aus[-1]=True;aus[:,0]=aus[:,-1]=True;zf,od=flut(Z.copy(),aus,.01);rc,rd=empf(zf,od,aus,1,0.);A=flaeche(od,rc,n*n,64.);BAE=0
    for p in[(2.5,-6.9),(8.3,6.3),(-4.7,-4.0),(9.5,-3.6),(-1.0,-6.0),(7.4,-10.9),(-5.0,-4.6),(7.7,2.6),(-3.0,10.7),(-4.0,3.9),(-5.0,.45),(8.2,-5.9)]:
        c=zelle(p);i,j=int(np.clip(c[1],30,n-31)),int(np.clip(c[0],30,n-31));W=A.reshape(n,n)[i-25:i+26,j-25:j+26];u=np.unravel_index(np.argmax(W),W.shape);o=(i-25+u[0])*n+j-25+u[1];P=[]
        while rc[o]!=o and len(P)<420:
            P.append((o%n,o//n));o=rc[o]
            if nass[o//n,o%n]:break
        if len(P)>40:BAE+=1;P=glaette(np.array(P,float),2.);linie(7,[(kx(x),ky(y))for x,y in measure.approximate_polygon(P,.25)])
    print(len(ST),'Strassen',BAE,'Baeche')
    # ---- Haeuser ----
    HS=[];INFO=[];st=np.zeros((n,n),bool)
    for k,P,nm in ST:
        for x,y in abtasten(P,.5):st[int(y),int(x)]=True
    sd=nd.distance_transform_edt(~st)*dx
    for nm,c,r,anz,art,ga,gb in DO:
        da=[];mn={'alpin':21,'japan':17,'norden':17,'see':21,'abend':20,'block':23,'sued':22,'alt':17,'modern':24}[art];v=0
        for _ in range(9000):
            if len(da)>=anz:break
            w_r=rng.rand()*6.283;q=np.sqrt(rng.rand())*r*(.55+.45*min(1,_/2500));x=c[0]+np.cos(w_r)*q/dx;y=c[1]+np.sin(w_r)*q/dx;i,j=int(round(y)),int(round(x))
            if not(8<i<n-8 and 8<j<n-8):continue
            if nass[i-2:i+3,j-2:j+3].any() or KO[i,j]<12 or hg[i,j]>(.36 if anz>=14 else .46) or (anz>=14 and (sd[i,j]<9.5 or sd[i,j]>95+_/40)) or any(np.hypot(x-a[0],y-a[1])*dx<mn for a in da):continue
            if any(abs((x-T[0])*(B[1]-T[1])-(y-T[1])*(B[0]-T[0]))/np.hypot(B[0]-T[0],B[1]-T[1])*dx<16 and -4<((x-T[0])*(B[0]-T[0])+(y-T[1])*(B[1]-T[1]))/np.hypot(B[0]-T[0],B[1]-T[1])<np.hypot(B[0]-T[0],B[1]-T[1])+6 or min(np.hypot(x-T[0],y-T[1]),np.hypot(x-B[0],y-B[1]))*dx<30 for _n,_a,T,B in L['LI']):continue
            # Front talwaerts: Abstieg in Weltrichtung (x Ost, y Nord)
            fx,fy=-gx[i,j],gy[i,j];psi=np.arctan2(fx,fy) if hg[i,j]>.03 else rng.rand()*6.28;psi+=rng.normal(0,.13)
            z=rng.rand();B_={'alpin':[(10,8.5,7.4),(14,11,9.4),(19,14,12),(25,15,13.2)],'japan':[(11,7.5,5.4),(15,9,7.2)],'norden':[(9,7,6.4),(11,7.5,7),(13,8,7.4)],'see':[(10,8.5,7.2),(13,10.5,8.8),(17,13,11)],'abend':[(10,8,7),(13,10,8.4),(17,12,10)],'block':[(9,7.5,5.6),(12,9,6.6),(15,11,8)],'sued':[(11,9,7.6),(14,11,9.4),(18,13,11)],'alt':[(8,6.5,5),(10,7.5,5.6)],'modern':[(16,10,6),(22,12,7)]}[art];b=B_[min(len(B_)-1,int(z**1.5*len(B_)))]
            da.append((x,y));HS.append([round(kx(x),2),round(ky(y),2),round(b[0]*(.93+.14*rng.rand()),1),round(b[1]*(.93+.14*rng.rand()),1),round(float(psi),2),round(b[2]*(.92+.16*rng.rand()),1)])
        INFO.append([nm,round(kx(c[0]),1),round(ky(c[1]),1),r,art,len(da)]);print(nm,len(da),'Haeuser')
    PI=[[nr,nm,f,[int(v)for p in P[::3] for v in(kx(p[0]),ky(p[1]))]]for nr,nm,f,P,w in L['PI']]
    PLN={nm:[round(float(v),1)for p in measure.approximate_polygon(P,.18)for v in(kx(p[0]),ky(p[1]))]for nr,nm,f,P,w in L['PI'] if nm in('Freistil','Republik','After Dark')}
    # Stationen und einzelne Masten nicht ueberfahren: Linien weichen seitlich aus
    WEGV=[(T[0],T[1],4.6)for _n,_a,T,B in L['LI']]+[(B[0],B[1],4.6)for _n,_a,T,B in L['LI']]+[((x_/8+1664)-128.5,(1624-y_/8)-88.5,2.4) for x_,y_ in((8752,-2280),(-8996,-5397))]
    for q in L['SI']:
        P=np.array(q[3],float)
        for x,y,R_ in WEGV:
            d=np.hypot(P[:,0]-x,P[:,1]-y)
            if d.min()>=R_ or d[:18].min()<R_+2 or d[-18:].min()<R_+2:continue
            m=int(d.argmin());t=P[min(len(P)-1,m+4)]-P[max(0,m-4)];t/=np.hypot(*t)+1e-9;nq=np.array([t[1],-t[0]]);v=(P[m]-[x,y])@nq;ve=(R_*(1 if v>=0 else -1)-v);i_=np.arange(len(P));P+=np.exp(-((i_-m)/(6+R_*1.6))**2)[:,None]*nq*ve;print('weicht aus:',q[0],'%.0f m'%(ve*8))
        q[3]=P
    SR=[[i+1,nm,f,[round(float(v),1)for p in measure.approximate_polygon(P,.22)for v in(kx(p[0]),ky(p[1]))]]for i,(nm,g,f,P)in enumerate(L['SI'])]
    FL=[[f,[round(float(v),1)for p in measure.approximate_polygon(P,.5)for v in(kx(p[0]),ky(p[1]))]]for f,P in L['FL']]
    # Gebiet je 128 m: Nummer des staerksten, und Anteile fuer Fels, Eis, Bluete
    K=list(G.keys());R8=np.stack([G[k].reshape(192,16,192,16).mean((1,3))for k in K]);geb=R8.argmax(0).astype(np.uint8)
    ei=(EIS.reshape(384,8,384,8).mean((1,3))*255).astype(np.uint8);dol=(np.clip(G['dolom'],0,1).reshape(384,8,384,8).mean((1,3))*255).astype(np.uint8);ala=(np.clip(G['alaska']*1.2+.25*G['krone'],0,1).reshape(384,8,384,8).mean((1,3))*255).astype(np.uint8)
    def orte(l):return[round(kx(l[0]),1),round(ky(l[1]),1)]
    GI=[]
    for lst in GRATE:
        for q in lst:
            if abs(q[0])<11.6 and abs(q[1])<11.6:
                c=zelle(q[:2]);i,j=int(c[1]),int(c[0]);a=slice(max(0,i-40),i+41);b=slice(max(0,j-40),j+41);W=Z[a,b];u=np.unravel_index(np.argmax(W),W.shape);p=(b.start+u[1],a.start+u[0])
                if W.shape==(81,81) and all(np.hypot(p[0]-g[0],p[1]-g[1])>45 for g in GI):GI.append([p[0],p[1],float(W.max())])
    json.dump([[round(kx(a),1),round(ky(b),1),round(z)]for a,b,z in GI],open('gipfel.json','w'));print(len(GI),'Gipfel')
    def welt_kp(x,y):c=zelle((x,y));return[round(kx(c[0]),1),round(ky(c[1]),1)]
    json.dump(dict(dorf=INFO,see=[[s[6],*welt_kp(s[0],s[1]),LEV[k]]for k,s in enumerate(SEEN)],geb={k:[welt_kp(*q)for q in v]for k,v in GEB.items()},turm=[welt_kp(t[0],t[1])+[t[5]]for t in __import__('mittel').TUERME]),open('info.json','w'))
    # ---- Starts, Orte, Huetten, Namen ----
    si_={q[0]:q[3] for q in L['SI']};li_={q[0]:(q[2],q[3]) for q in L['LI']};P_=lambda p:[round(kx(p[0]),1),round(ky(p[1]),1)];zh=lambda p:int(round(float(Z[int(p[1]),int(p[0])])/10)*10)
    def st_(n_,t,p,pi=0):return[n_,t.replace('#',str(zh(p))),*P_(p),pi]
    ST_=[st_('Die Krone','# m, Heaven to Sea bis zum Meer',si_['Heaven to Sea'][0]),st_('Weißer Zahn','# m, Schneerippen von The White Spine',si_['The White Spine'][0]),st_('Shirayama','# m, Sakura Dreams durch den Birkenwald',si_['Sakura Dreams'][0]),st_('Fjordkanzel','# m, Fjord Express direkt ans Wasser',si_['Fjord Express'][0]),st_('Felskathedrale','# m, The Cathedral zwischen den Türmen',si_['The Cathedral'][0]),
     st_('Powder Heaven','# m, kilometerlang Tiefschnee',si_['Endless Powder'][0]),st_('Kronaubahn','# m, blau, rot und schwarz nach Kronau',li_['Kronaubahn'][1],1),st_('Hahnenspitz','# m, Buckelwiese und Familienrunde',li_['Hahnenspitzbahn'][1],1),st_('Freestyle Republic','# m, Parks, Halfpipe, Big Air',li_['Republikbahn'][1],1),st_('Seenbahn','# m, über den Spiegelsee',li_['Seenbahn'][1],1),
     st_('Vergessenes Tal','# m, Hidden Village, kein Lift',si_['Hidden Village'][0]),st_('Weißes Meer','# m, Blue Ice über den Gletscher',si_['Blue Ice'][0]),st_('Abendrücken','# m, Golden Hour mit Meerblick',si_['Golden Hour'][0]),st_('Südgrat','# m, The Long Way Home bis ins Dorf',si_['The Long Way Home'][0]),st_('Wolke Neun','# m, von der Krone ins Vergessene Tal',si_['Cloud Nine'][0]),
     st_('Samurai','# m, technische Waldabfahrt',si_['Samurai Line'][0]),st_('Wilder Westen','# m, unerschlossen bis zum Fjord',si_['The Wild West'][0]),st_('Labyrinth','# m, Rinnen unter den Felstürmen',si_['The Labyrinth'][0]),st_('Pillow Factory','# m, Schneekissen im Wald',si_['Pillow Factory'][0]),st_('Rollercoaster','# m, Wellen bis an den Strand',si_['The Rollercoaster'][0]),st_('Letztes Licht','# m, Westhang zum Sonnenuntergang',si_['Last Light'][0]),st_('Stiller Wald','# m, ruhige Waldabfahrt',si_['Silent Forest'][0])]
    dr={d[0]:d for d in INFO}
    def neb(p,q,w,d):# d Meter neben p, quer zur Richtung p->q
        v=np.array(q,float)-np.array(p,float);v/=np.hypot(*v);u=np.array([-v[1],v[0]])*w;r=np.array(p,float)+u*d/dx-v*14/dx;return P_(r)
    HU=[]
    for n_,l,e,w,d,g in[('Hahnenalm','Hahnenspitzbahn',1,1,52,2),('Sonnenplatzl','Talsonne',1,-1,55,2),('Westblick','Westhangbahn',1,1,55,1),('Kronenstation','Kronenbahn I',1,1,60,2),('Republikstüberl','Parkbahn',0,1,58,2),('Powder Lodge','Powderexpress',1,-1,60,2),('Timber Cabin','Zedernlift',0,1,55,1),('Onsen-Stube','Hanamura-Gondel',0,1,62,1),('Fuchsbau am Vulkan','Kitsune',1,1,52,1),
       ('Fjordstua','Vikhavnbahn',0,1,60,2),('Gletscherblick','Eisweltbahn',1,-1,58,1),('Kathedralhütte','Kathedralbahn',1,1,55,2),('Seehaus','Seenbahn',0,-1,58,2),('Türkisalm','Türkissessel',1,1,50,1),('Inselhütte','Inselblick',1,1,50,1),('Abendstern','Abendheimbahn',1,1,58,2),('Strandhaus','Sonnenuntergang',0,1,56,1)]:
        a_,b_=li_[l][e],li_[l][1-e];HU.append([n_,*neb(a_,b_,w,d),g])
    HU.append(['Verlorene Hütte',dr['Vergessen'][1]+4,dr['Vergessen'][2]+3,1])
    NA=[['Die Krone',*ST_[0][2:4]],['Weißer Zahn',*ST_[1][2:4]],['Shirayama',*welt_kp(9.4,9.7)],['Felskathedralen',*welt_kp(8.7,-8.1)],['Alaska Spines',*welt_kp(-3.6,9.3)],['Kronenfjord',*welt_kp(-8.8,3.6)],['Nordfjord',*welt_kp(-9.3,8.3)],['Gletscherwelt',*welt_kp(3.9,8.0)],['Powder Heaven',*welt_kp(8.2,-1.4)],['Vergessenes Tal',*welt_kp(6.0,3.0)],['Freestyle Republic',*welt_kp(1.5,-4.6)],['Abendrücken',*welt_kp(-7.6,-5.9)],['Seenland',*welt_kp(-4.4,-6.0)],['Westmeer',*welt_kp(-11.3,-7)]]+[[d[0],d[1],d[2]]for d in INFO if d[0] not in('Vergessen','Stollen')]+[[s[6],*welt_kp(s[0],s[1])]for s in SEEN]
    OR=[[n_,a_,b_,r_]for n_,a_,b_,r_ in[*[(d[0],d[1],d[2],max(18,d[3]/8*.9))for d in INFO],*[(s[6],*welt_kp(s[0],s[1]),max(s[2],s[3])*125*1.1)for s in SEEN]]]
    for k,t,r_ in(('krone','Die Krone',150),('alaska','Alaska Spines',150),('sakura','Sakura Valley',170),('fjord','Fjordland',150),('dolom','Felskathedralen',140),('pulver','Powder Heaven',170),('seen','Crystal Lakes',150),('alpin','Alpine Soul',150),('vergessen','Lost Valley',120),('eis','Glacier World',130),('park','Freestyle Republic',110),('abend','Sunset Ridge',170)):
        for q in GEB[k]:OR.append([t,*welt_kp(*q),r_])
    HSJ=[];HSA=[];i=0
    for d in INFO:
        (HSJ if d[4]=='japan' else HSA).extend(HS[i:i+d[5]]);i+=d[5]
    # ---- Eistuerme, Tunnel, Felstore, Stege, Gesteinsfarbe ----
    er=EIS.copy();wl=lambda i,j:float(np.arctan2(-gx[i,j],gy[i,j]));ZK=[];cand=np.argwhere((EIS>.75)&(hg>.33)&(hg<.75));rng.shuffle(cand)
    for i,j in cand:
        if LK[i,j]<30 or KO[i,j]<22:continue
        if any(np.hypot(i-a,j-b)<5.5 for a,b,_ in ZK):continue
        ZK.append((i,j,4+9*rng.rand()**1.6))
        if len(ZK)>=230:break
    def auf(n_,a,b,lo,hi):# Stelle auf einer Linie mit passender Neigung
        P=si_[n_];z=hoehe(Zg,P);s=-np.gradient(z)/12;best=None
        for k in range(int(len(P)*a),int(len(P)*b)):
            if k+8>=len(P):break
            m=s[k-1:k+7].mean();t=P[k+6]-P[k-2];t/=np.hypot(*t);t2=P[k+8]-P[k+4];t2/=np.hypot(*t2)
            quer=abs(hoehe(Zg,np.array([[P[k][0]-t[1]*2.2,P[k][1]+t[0]*2.2]]))[0]-hoehe(Zg,np.array([[P[k][0]+t[1]*2.2,P[k][1]-t[0]*2.2]]))[0])/35
            g=(0 if lo<m<hi else 5+abs(m-lo)*9)+quer*6+(1-t@t2)*8
            if best is None or g<best[0]:best=(g,k,t,m,quer)
        g,k,t,m,quer=best;print(n_,'Stelle',k,'von',len(P),'Neigung %.0f quer %.2f'%(np.degrees(np.arctan(m)),quer));return[round(kx(P[k][0]),2),round(ky(P[k][1]),2),round(float(np.arctan2(t[0],-t[1])),3)]
    TU=auf('Blue Ice',.35,.8,.22,.42)+[48];TO=[auf('The Cathedral',.15,.75,.3,.75)+[20],auf('The Labyrinth',.2,.7,.2,.7)+[17]]
    SG=[];dn,(ni,nj)=nd.distance_transform_edt(~nass,return_indices=True)
    for nm,off in(('Vikhavn',(-9,0,10)),('Nordvik',(-6,8)),('Abendheim',(-10,6)),('Seedorf',(0,)),('Inselruh',(0,)),('Hanamura',())):
        d_=next(q for q in DO if q[0]==nm)
        for o_ in off:
            i,j=int(d_[1][1]),int(d_[1][0]);a,b=ni[i,j],nj[i,j];v=np.array([b-j,a-i],float);v/=np.hypot(*v)+1e-6;i2,j2=int(i+v[0]*o_),int(j-v[1]*o_);a,b=ni[i2,j2],nj[i2,j2];w_2=np.array([b-j2,a-i2],float);w_2/=np.hypot(*w_2)+1e-6;SG.append([round(kx(b)-w_2[0]*.3,2),round(ky(a)-w_2[1]*.3,2),round(float(np.arctan2(w_2[0],-w_2[1])),3),round(float(Z[a,b]),1)])
    FE=[[*welt_kp(a,b),r_*1000,1]for a,b,r_ in((8.35,-7.7,1.95),(9.8,-8.5,1.8),(7.1,-7.4,1.5))]+[[*welt_kp(a,b),r_*1000,2]for a,b,r_ in((3.5,5.25,.85),(3.68,6.3,.8),(3.78,7.4,.8),(3.9,8.5,.75),(3.85,9.7,.7))]
    # ---- Auf den geplanten Linien haelt der Schnee auch im Steilen (rund 70 m breit), an Felswaenden und Tuermen nicht. Gitter wie aper in arlberg.js: 32 m ----
    A_=np.ones((n,n),bool)
    for P in [q[3] for q in L['SI']]+[q[1] for q in L['FL']]:
        R_=abtasten(np.asarray(P),.5).round().astype(int);A_[np.clip(R_[:,1],0,n-1),np.clip(R_[:,0],0,n-1)]=False
    dl=nd.distance_transform_edt(A_)*8;dl=np.minimum(dl,np.maximum(0,KO)+12);g5=nd.gaussian_filter(Z,1.2);gy_,gx_=np.gradient(g5,8.);h5=np.hypot(gx_,gy_);wd=nd.maximum_filter((1-(1-turm)*(1-sm(1.25,1.75,h5))).astype(np.float32),5);KR=(1-sm(37,74,dl))*(1-wd);KR=(KR[1::4,1::4]+KR[2::4,2::4]+KR[1::4,2::4]+KR[2::4,1::4])/4;print('Korridore: %.1f %% der Flaeche'%(KR.mean()*100))
    # Namen auf der Karte: nur so viele, dass sie sich auch auf der kleinen Handykarte nicht ueberdecken
    vor_=['Die Krone','Alaska Spines','Gletscherwelt','Powder Heaven','Felskathedralen','Freestyle Republic','Kronau','Shirayama','Abendheim','Nordfjord','Hanamura','Vikhavn','Vergessenes Tal','Spiegelsee','Türkissee'];NB=[]
    for q in sorted(NA,key=lambda q:vor_.index(q[0]) if q[0] in vor_ else 99):
        x=(q[1]-PX0)/n*272;y=(q[2]-PY0)/n*272;w_2=len(q[0])*2.9+3;x=min(max(x,w_2+2),270-w_2);q=[q[0],round(x/272*n+PX0,1),*q[2:]]
        if all(abs(x-a[0])>w_2+a[2] or abs(y-a[1])>12 for a in NB):NB.append((x,y,w_2,q))
    NA=[a[3] for a in NB];print('Kartennamen:',', '.join(q[0] for q in NA))
    json.dump([[q[0],q[1]]for q in ST_],open('starts.json','w'),ensure_ascii=False)
    import spruenge;SPR,_=spruenge.finden(Z,FM,KO,LK,LF,nass,turm,G,DO)
    o=dict(hq=3,schule=json.load(open('schule.json')),s=b64(SPR),pl=PLN,pipe=json.load(open('pipe.json')),zacken=[[round(kx(j),1),round(ky(i),1),round(h,1)]for i,j,h in ZK],tunnel=TU,tore=TO,stege=SG,fels=FE,zus=['g','c','s'],starts=ST_,hh=HU,namen=NA,orte=OR,jp=HSJ,turm=[welt_kp(t[0],t[1])+[t[5]]for t in __import__('mittel').TUERME],dorf=INFO,mp=8,nx=n,ny=n,x0=PX0,y0=PY0,kacheln=KA,wx=1024,wy=1024,wv=96,wt=5,lifte=LI,huetten=[],haus=HSA,pisten=PI,routen=SR,linien=FL,seez=SEEN_Z,gebiete=K,wege=base64.b64encode(bytes(WE)).decode(),h=b64(H),w=b64(w_),p=b64(PM.tobytes()),f=b64(FM.tobytes()),q=b64((np.clip(QV,0,1)*240).round().astype(np.uint8).tobytes()),t=b64(b''),n=b64(bytes(768*768//8)),g=b64(geb.tobytes()),c=b64((KR*250).round().astype(np.uint8).tobytes()))
    s='/* Die Freien Berge: erfundene Gebirgswelt, 24,6 x 24,6 km in 8-m-Feldern. Gerechnet aus einem Masterplan (Grate, Taeler, Seen, Kueste) mit Erosion, danach wurden Pisten, Skirouten und Doerfer eingearbeitet. Aufbau wie arlbergdaten.js, siehe welt.js */\nconst WELT='+json.dumps(o,separators=(',',':'),ensure_ascii=False)+';\n'
    open('/home/claude/arc-plus/weltdaten.js','w',encoding='utf8').write(s);print('%.2f MB, h %.2f w %.2f f %.2f wege %.2f'%(len(s)/1e6,len(o['h'])/1e6,len(o['w'])/1e6,len(o['f'])/1e6,len(o['wege'])/1e6));log('geschrieben')
