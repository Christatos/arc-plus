"""Challenges der Freien Berge: Strecken aus den fertigen Linien (weltdaten.js), Werte von Hand, mit Testfahrten abgestimmt. Schreibt weltaufgaben.js"""
import json,math
R='/home/claude/arc-plus/'
w=open(R+'weltdaten.js',encoding='utf8').read();i=w.index('const WELT=')+11;W=json.loads(w[i:w.rindex(';')])
wx=lambda a:(a-1664)*8;wy=lambda b:(1624-b)*8
def linie(n):
    P=W['pl'].get(n)
    if P is None:
        q=[r for r in W['routen'] if r[1]==n];P=q[0][3] if q else None
    if P is None:# Piste im groben Raster
        P=[float(v) for v in [p for p in W['pisten'] if p[1]==n][0][3]]
    return [(P[k],P[k+1]) for k in range(0,len(P),2)]
def laenge(P):
    S=[0]
    for a,b in zip(P[:-1],P[1:]):S.append(S[-1]+math.hypot(b[0]-a[0],b[1]-a[1])*8)
    return S
def stueck(P,von=0,bis=None,v=0,ab=14.):
    """Teil einer Linie in Metern, gleichmaessig abgetastet, v Meter nach rechts versetzt"""
    S=laenge(P);L=S[-1];bis=L if bis is None else min(bis,L);o=[];m=max(2,int((bis-von)/ab)+1)
    def an(s):
        k=1
        while k<len(S)-1 and S[k]<s:k+=1
        t=(s-S[k-1])/max(1e-6,S[k]-S[k-1]);a,b=P[k-1],P[k];l=math.hypot(b[0]-a[0],b[1]-a[1]) or 1;return a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,(b[0]-a[0])/l,(b[1]-a[1])/l
    for q in range(m):
        x,y,a,b=an(von+(bis-von)*q/(m-1));o+=[round(x-b*v/8-.5,2),round(y+a*v/8-.5,2)]
    return o
def glatt(w,n=3):
    X=w[0::2];Y=w[1::2]
    for _ in range(n):
        X=[X[0]]+[(X[i-1]+2*X[i]+X[i+1])/4 for i in range(1,len(X)-1)]+[X[-1]];Y=[Y[0]]+[(Y[i-1]+2*Y[i]+Y[i+1])/4 for i in range(1,len(Y)-1)]+[Y[-1]]
    o=[]
    for a,b in zip(X,Y):o+=[round(a,2),round(b,2)]
    return o
pipe=W['pipe'];px,py,pa,pl=pipe
PI=[];u=-70
while u<=pl+110:PI+=[round(px+math.sin(pa)*u/8-.5,2),round(py-math.cos(pa)*u/8-.5,2)];u+=12
A=[]
def dazu(titel,ort,weg,**m):A.append((titel,ort,weg,m))
SL=laenge(linie('Sakura Dreams'))[-1]
# ---- leicht, gleich offen ----
dazu('Volles Tablett','Alpine Soul',glatt(stueck(linie('Familienrunde'),150,1700),12),frei=0,tat='glas',uhrz=115,ab=40,voll=80,gr=[40,60,80],sonne=dict(h=26,w=165),ziel='zur Talsonne',kurz='An der Talstation',
 text='Zwei Krügel für die Hahnenalm, und du bringst sie hinunter. Weiche Schwünge, keine harten Landungen. Nach 115 Sekunden ist der Schaum weg.',hebt='Der Wirt hat nachgemessen und nickt.',nein='Große ruhige Bögen verschütten am wenigsten. Im Flachen einfach laufen lassen.')
dazu('Rail Jam','Freestyle Republic',stueck(linie('Republik'),110,1460,0),frei=0,tat='rail',ab=500,voll=1600,gr=[500,1000,1600],zeichen='nix',bogen=1,folge='den orangen Stangen',sonne=dict(h=30,w=150),ziel='zum Ende der Rail-Meile',kurz='Am Ende der Rail-Meile',
 text='Die Rail-Meile von oben bis unten. Zwischen den orangen Stangen geht es ohne Sprung auf die Schiene. Stell quer, dreh mit einem Sprung hinauf oder hinunter: Das gibt mehr Punkte.',hebt='Die Jury klopft mit den Stöcken.',nein='Fahr gerade auf die Auffahrten zu. Der Stick zur Seite stellt auf der Schiene quer.')
dazu('Der Sonne nach','Sunset Ridge',glatt(stueck(linie('Golden Hour'),0,None)),frei=0,tat='bahn',uhrz=210,ab=1,voll=2,wort=['Sonne noch','Die Sonne ist weg','vor Sonnenuntergang','Vor der Sonne am Meer'],stim=[0,3000,0,.42],sonne=dict(h=7,w=262),ziel='zum Strand',kurz='Am Strand',
 text='Vom Abendrücken bis ans Meer, bevor die Sonne im Wasser liegt. Du hast 210 Sekunden.',hebt='Die Füße im Sand, die Sonne im Wasser.',nein='Lass es laufen und nimm die Wellen mit, sie geben Tempo zurück.')
# ---- mittel ----
dazu('Durch die roten Tore','Sakura Valley',glatt(stueck(linie('Sakura Dreams'),SL-1050,None)),frei=1,tat='tore',torii=1,ab=11,voll=16,gr=[11,14,16],sonne=dict(h=20,w=140),ziel='nach Hanamura',kurz='In Hanamura',
 text='Eine ganze Reihe roter Tore steht über dem letzten Hang von Hanamura. Fahr durch mindestens elf davon, ohne einen Pfosten zu berühren.',hebt='Ein Mönch verneigt sich. Oder er friert.',nein='Schau zum übernächsten Tor, nicht zum nächsten.')
dazu('Kissenschlacht','Powder Heaven',glatt(stueck(linie('Pillow Factory'),0,None)),frei=1,tat='flug',ab=250,voll=700,gr=[250,450,700],sonne=dict(h=24,w=190),wet=dict(k=.45,f=[60,2600],p=4),ziel='zum Zedernlift',kurz='Unten im Wald',
 text='Die Pillow Factory ist voll frischer Schneekissen. Hüpf von einem zum nächsten. Jeder Sprung über 8 Meter zählt, 250 Meter Flug sollen es werden.',hebt='Der Wald ist jetzt deutlich flacher.',nein='Auf jedem Kissen abspringen und gerade landen. Stürze zählen nicht.')
dazu('Best Trick','Freestyle Republic',stueck(linie('Freistil'),60,1500,0),frei=2,tat='trick',ab=150,voll=480,gr=[150,300,480],zeichen='nix',bogen=1,folge='den Schanzen',sonne=dict(h=28,w=170),ziel='zum Ende der Schanzen',kurz='Am Ende der Schanzen',
 text='Nur dein bester Sprung zählt. Über die Schanzen und den Big Air hinunter, so oft du willst. Drehung, Salto und Grab in einem Sprung bringen am meisten.',hebt='Das Replay läuft schon in Dauerschleife.',nein='Nimm Tempo mit, lade voll auf und spring genau an der Kante ab. Dann bleibt Zeit für Drehung und Grab.')
dazu('Fang das Einhorn','Lost Valley',glatt(stueck(linie('Hidden Village'),0,None)),frei=2,tat='fang',flucht='Das Einhorn',kleid=dict(outfit='Kostüm Einhorn',helm='Kostüm Einhornkopf',handschuh='Kostüm Hufe',rucksack=0),ab=1,voll=1,gr=[1,.667,.5],gv=16,sonne=dict(h=22,w=150),ziel='nach Vergessen',kurz='In Vergessen',
 text='Ein Einhorn hat den Hüttenschlüssel geklaut und flüchtet ins Vergessene Tal. Es zieht einen Regenbogen hinter sich her. Bleib dran, bis es müde wird, und fahr vorne in den Regenbogen hinein. Dann hast du es am Schweif.',hebt='Im Kostüm steckt der Koch. Der Schlüssel war in der Suppe.',nein='Weniger schwingen, mehr laufen lassen. Mit jedem Meter ohne Bogen kommst du näher.')
dazu('Wikingerrennen','Fjordland',glatt(stueck(linie('Fjord Express'),0,None)),frei=3,tat='rennen',ab=3,voll=1,leute=['Ragna','Björn','Der alte Sven'],gk=.97,sonne=dict(h=16,w=215),ziel='zum Fjord',kurz='Unten am Fjord',
 text='600 Höhenmeter bis ans Wasser, gegen drei aus Vikhavn. Du musst unter die ersten drei.',hebt='Man reicht dir ein Horn. Es ist Kakao darin.',nein='Nimm jeden Ring mit, sonst gewinnen die anderen 18 Meter. Im Steilen laufen lassen.')
dazu('Halfpipe-Kür','Freestyle Republic',PI,frei=3,tat='kuer',ab=300,voll=800,gr=[300,520,800],zeichen='nix',bogen=1,folge='der Halfpipe',sonne=dict(h=30,w=190),ziel='zum Ende der Halfpipe',kurz='Unten an der Halfpipe',
 text='Ein Lauf durch die Halfpipe, von Wand zu Wand. Jeder Sprung zählt, 300 Punkte brauchst du.',hebt='Zehn, zehn, neun. Der dritte Richter hat Hunger.',nein='Fahr schräg auf die Wand zu und spring oben ab. Fünf kleine Sprünge zählen mehr als ein verunglückter großer.')
dazu('Blaues Eis','Glacier World',None,frei=4,tat='blitz',sonne=dict(h=24,w=200),ziel='zum Gletscherende',kurz='Unten am Gletscher',
 text='Durch den Eistunnel und dann in die Messung. Nur die höchste Geschwindigkeit zählt, %d km/h müssen es sein.',hebt='Im Tunnel hallt es noch nach.',nein='Früh in die Hocke und im Tunnel nicht mehr lenken.')
dazu('Nachtschicht','Alpine Soul',glatt(stueck(linie('After Dark'),40,2450)),frei=4,tat='foto',ab=3,voll=5,foto=[[330,0],[760,0],[1190,0],[1620,0],[2050,0]],stim=[0,1,1,1],sonne=dict(h=5,w=250),ziel='zur Abendseite',kurz='Unten an der Abendseite',
 text='Mitternacht unter den Lampen von After Dark. Fünf Fotografen warten. Zeig ihnen im Ring etwas: einen Sprung, einen scharfen Schwung oder über 75 km/h.',hebt='Eines davon wird das Plakat für den nächsten Winter.',nein='Im Ring musst du springen, scharf schwingen oder schnell sein.')
# ---- schwer ----
dazu('Wedeln im Mondschein','Crystal Lakes',glatt(stueck(linie('Mondschein'),0,None)),frei=5,tat='schwung',ab=60,voll=110,gr=[60,85,110],stim=[0,1,.92,.92],sonne=dict(h=6,w=240),ziel='zum Spiegelsee',kurz='Am Spiegelsee',
 text='Der Mond steht über den Seen, und der Hang gehört dir allein. 60 saubere Schwünge, links und rechts im Wechsel.',hebt='Der See hat jeden Schwung gespiegelt.',nein='Kürzere Schwünge, dafür mehr davon. Links und rechts müssen sich abwechseln.')
dazu('Nadelöhr','Felskathedralen',glatt(stueck(linie('The Labyrinth'),0,2400)),frei=5,tat='steil',uhrz=260,ab=1,voll=2,gz_=150,sonne=dict(h=22,w=170),ziel='aus dem Labyrinth',kurz='Unter den Türmen',
 text='Zwischen den Felstürmen wird es eng. Such dir den Weg durchs Labyrinth, mit höchstens einem Sturz. Nach 260 Sekunden ist es vorbei.',hebt='Die Türme stehen noch. Du auch.',nein='Lieber einen Schwung zu viel als einen Felsen zu viel.')
dazu('Sprung ins Nichts','Alaska Spines',glatt(stueck(linie('The White Spine'),0,1700)),frei=6,tat='hoch',egal=1,ab=15,voll=42,gr=[15,28,42],sonne=dict(h=20,w=160),ziel='unter die Rippen',kurz='Unter den Rippen',
 text='Such dir eine Klippe und spring. Welchen Weg du nimmst, ist egal. Nur der tiefste Sprung zählt, und du musst ihn stehen. 15 Meter tief soll es mindestens hinuntergehen.',hebt='Deine Knie schicken eine Beschwerde.',nein='Die Landung muss steil sein, dann trägt der Schnee. Gerade landen und gleich weiterfahren.')
dazu('Die Wand bricht','Powder Heaven',glatt(stueck(linie('Endless Powder'),0,2300)),frei=8,tat='flieh',ab=1,voll=2,lawine=160,lawB=.64,gz_=120,sonne=dict(h=18,w=200),ziel='zum Auslauf',kurz='Unten in Sicherheit',
 text='Der Schnee über dir hält nicht mehr. Fahr los und bleib vor der Lawine. Unter 45 km/h holt sie dich ein.',hebt='Hinter dir ist der Hang leer.',nein='Nicht schwingen, nicht schauen, fahren.')
dazu('Von der Krone ins Meer','Die Krone',glatt(stueck(linie('Heaven to Sea'),0,None)),frei=10,tat='zeit',egal=14,gr=[600,480,400],spezial=1,sonne=dict(h=20,w=225),ziel='ans Meer',kurz='Am Kronenfjord',
 text='Der längste Lauf der Welt: 4400 Höhenmeter von der Krone bis ans Wasser, auf welchem Weg du willst. Stürzen darfst du, nur die Zeit zählt.',hebt='Vom höchsten Punkt bis zum tiefsten. Mehr Berg gibt es nicht.',nein='Der obere Teil entscheidet: dort sicher fahren, unten laufen lassen.')
# Messung gleich nach dem Eistunnel
B=linie('Blue Ice');S=laenge(B);tx,ty,tp,tl=W['tunnel'];k=min(range(len(B)),key=lambda q:math.hypot(B[q][0]-tx,B[q][1]-ty));s0=S[k]
for n,(t,o,weg,m) in enumerate(A):
    if t=='Blaues Eis':von=max(0,s0-900);A[n]=(t,o,glatt(stueck(B,von,s0+tl+520)),{**m,'radar':[round(s0+tl+14-von)],'gr':[82,94,106],'grB':[72,84,96],'ab':82,'voll':106,'text':m['text']%82})
out={}
for n,(t,o,weg,m) in enumerate(A):
    e=weg[-2:];j=max(0,len(weg)-60);r=weg[j:j+2];v=(e[0]-r[0],e[1]-r[1]);l=math.hypot(*v) or 1
    d=dict(zeichen='fahne',folge='den Fahnen',nach='',sag=[],auf=[],geb='welt',id='w%d'%(n+1));d.update(m);d.setdefault('ab',1);d.setdefault('voll',2);d['weg']=weg;d.setdefault('blick',[round(e[0]-v[0]/l*60,1),round(e[1]-v[1]/l*60,1)]);d.setdefault('ort',[round(e[0]),round(e[1])]);out['x%d'%(61+n)]=[[t,o,'a',9],d]
s="/* Challenges der Freien Berge. Geschrieben von werkzeug/welt/aufgaben.py, die Strecken folgen den Linien in weltdaten.js. Nicht von Hand aendern.\n   Aufbau wie x21 bis x48 in loseraufgaben.js. Neue Arten: rail, trick, hoch, zeit, fang (siehe wert in geschichte.js), torii: die roten Tore zaehlen als Tore */\nconst WELTAUFG="+json.dumps(out,ensure_ascii=False,separators=(',',':'))+";\n"
open(R+'weltaufgaben.js','w',encoding='utf8').write(s);print(len(out),'Challenges, %.0f kB'%(len(s)/1e3))
for k,(l,m) in out.items():print(k,l[0],'|',l[1],'| ab',m['frei'],'|',m['tat'],'| %.0f m'%laenge([(m['weg'][i],m['weg'][i+1]) for i in range(0,len(m['weg']),2)])[-1])
