/* ---------- Fahrstil: der Freerider laesst sich an die eigene Vorstellung anpassen ----------
   Alle Werte 0 bis 100, 50 ist die normale Haltung. Gespeichert wird nur, was davon abweicht (RENN.w.st), so bleibt ein altes Profil gleich.
   STIL.haltung aendert die fertige Haltung der Fahrt. Zu sehen ist sie auf einem eigenen Hang, siehe stilstudio.js */
const STIL=(()=>{
const REGLER=[['Arme',[['ah','Handhöhe','tief','hoch'],['aw','Handabstand','eng','weit'],['av','Hände nach vorne','nah','weit vorne'],['ae','Ellbogen','angelegt','ausgestellt'],['po','Stöcke','flach','steil'],['lo','Armbewegung','ruhig','locker']]],
 ['Körper',[['kn','Knie','aufrecht','tief'],['ob','Oberkörper','aufrecht','vorgebeugt'],['hu','Hüftknick','wenig','stark']]],
 ['Carven auf der Piste',[['ca','Schräglage','gemäßigt','extrem'],['ch','Innere Hand','am Körper','am Schnee']]],
 ['Schulterachse und Hüftachse',[['sk','Schulter neigen','in den Schwung','parallel zum Hang'],['ta','Schulter drehen','mit den Ski','talwärts'],['hk','Hüfte neigen','in den Schwung','parallel zum Hang'],['hd','Hüfte drehen','mit den Ski','talwärts']]]];
const K=REGLER.flatMap(g=>g[1].map(r=>r[0]));
/* So faengt jeder an, der noch nie etwas eingestellt hat (spiel.js). Wer schon ein Profil hat, behaelt seine Haltung */
const NEU={st:{ah:36,aw:80,av:56,ae:76,po:40,lo:46,kn:68,ob:38,hu:42,ca:48,sk:52,ta:45,hk:46,hd:48},br:42};
const VORLAGEN=[['Standard',NEU.st,NEU.br],['Ausgewogen',{},50],['Locker',{ah:28,aw:62,av:42,ae:46,po:40,lo:92,kn:40,ob:36,hu:42,ca:36,ch:40,sk:42,ta:45},54],['Sportlich',{ah:62,aw:54,av:72,ae:58,po:48,lo:22,kn:70,ob:68,hu:78,ca:82,ch:70,sk:66,ta:74,hk:56,hd:62},60],['Freestyle',{ah:46,aw:86,av:44,ae:74,po:62,lo:78,kn:64,ob:26,hu:38,sk:36,ta:34},84],['Alte Schule',{ah:70,aw:30,av:60,ae:30,po:72,lo:16,kn:30,ob:32,hu:64,ca:0,ch:0,sk:70,ta:84,hd:30},8]];
const sauber=s=>{const o={};if(s&&typeof s=='object')for(const k of K){const x=s[k];if(Number.isFinite(x)&&Math.round(x)!=50)o[k]=Math.round(cl(x,0,100))}return Object.keys(o).length?o:null};
const w=k=>((RENN.w?.st?.[k]??50)-50)/50;
/* g: wie stark, je nachdem was er gerade tut. phi Neigung im Schwung */
function haltung(h,g,phi,arme){if(g<.01&&arme<.01||!RENN.w?.st)return h;h=h.slice();const dr=(i,ax,a)=>{if(Math.abs(a)<.0005)return;const q=qm(qa(ax,a),[h[i],h[i+1],h[i+2],h[i+3]]);for(let j=0;j<4;j++)h[i+j]=q[j]};
 const kn=w('kn'),ob=w('ob'),hu=w('hu'),ta=w('ta'),sk=w('sk'),hk=w('hk'),hd=w('hd'),t=Math.tanh(phi*2.2);
 h[2]-=(kn>0?.105:.055)*kn*g;h[1]-=(.045*Math.max(0,kn)+.035*ob)*g;dr(3,[1,0,0],-.10*ob*g);dr(7,[1,0,0],-(.27*ob+.07*Math.max(0,kn))*g);dr(11,[1,0,0],-.05*ob*g);
 /* Hueftknick: das Becken geht weiter hinein, der Oberkoerper bleibt aufrechter */h[0]+=.045*hu*t*g;dr(3,[0,1,0],(.08*hu-.55*hk)*phi*g);dr(7,[0,1,0],(-.26*hu-.55*sk)*phi*g);dr(11,[0,1,0],-.12*(hu+sk)*phi*g);
 /* Drehung der beiden Achsen gegenueber den Ski */dr(3,[0,0,1],.34*hd*t*g);dr(7,[0,0,1],.42*ta*t*g);dr(11,[0,0,1],-.10*ta*t*g);
 const A=arme,ah=w('ah'),aw=w('aw'),av=w('av'),ae=w('ae'),po=w('po');if(A>.01)for(const s of[-1,1]){const j=s<0?0:3;let x=h[29+j]*s+.115*aw*A,y=h[30+j]+(av>0?.10:.13)*av*A-.03*Math.max(0,aw)*A,z=h[31+j]+(ah>0?.13:.15)*ah*A;x=Math.max(x,.07);h[29+j]=s*x;h[30+j]=y;h[31+j]=z;
  h[35+j]+=s*(ae>0?.75:.38)*ae*A;h[36+j]+=.12*ae*A;h[37+j]+=(ae>0?.42:.1)*ae*A;h[42+j]+=(po>0?.42:.16)*po*A;h[43+j]-=(po>0?.30:.34)*po*A;h[41+j]+=s*.08*Math.max(0,aw)*A;
  /* nie ganz gestreckt */const l=Math.hypot(h[29+j],h[30+j],h[31+j]),m=(KP.LUA+KP.LFA)*.93;if(l>m)for(let n=0;n<3;n++)h[29+j+n]*=m/l}
 return h}
/* ---- Einstellungen der Vorschau, gezeichnet wird sie in stilstudio.js ---- */
const V={art:'lang',lang:false,gel:false,an:null};
const BEWEG=[['gerade','Gerade'],['lang','Lang'],['kurz','Kurz'],['carv','Carven'],['sprung','Sprung'],['steh','Stehen']];
/* Carven: Schraeglage -1 gemaessigt, 0 normal, 1 liegt er ganz drin. Hand 0 am Koerper bis 1 am Schnee. Mit Rennski zaehlt die normale Haltung */
const carv=k=>{if(k!='fr')return[0,.3];const h=(RENN.w?.st?.ch??50)/100;return[w('ca'),h<.5?h*.6:.3+(h-.5)*1.4]};
/* ---------- Fahrstil am Snowboard ----------
   Eigene Regler, eigene Vorlagen. Gespeichert beim Board (BRETT.w.fs), wieder nur, was von 50 abweicht. pose aendert die 35 Zahlen aus bretthaltung.js, bevor sich der Koerper in den Schwung legt */
const SB=(()=>{const REGLER=[['Arme',[['ah','Handhöhe','tief','hoch'],['aw','Handabstand','eng','weit'],['av','Hände nach vorne','neben dem Körper','vor dem Körper'],['hh','Hintere Hand','hinter dem Körper','vor dem Körper'],['ae','Ellbogen','angelegt','ausgestellt']]],
 ['Körper',[['kn','Knie','aufrecht','tief'],['ob','Oberkörper','aufrecht','vorgebeugt']]],
 ['Drehung zum Board',[['sd','Schultern','längs zum Board','nach vorne offen'],['hd','Hüfte','längs zum Board','nach vorne offen']]],
 ['Im Schwung',[['le','Oberkörper','bleibt aufrecht','legt sich hinein'],['ch','Hände','ruhig oben','zum Schnee']]]],K=REGLER.flatMap(g=>g[1].map(r=>r[0])),
 /* So faengt am Snowboard jeder an, der noch nie eines eingestellt hat (brettspiel.js) */NEU={ah:16,aw:34,av:42,hh:36,ae:32,kn:70,ob:30,hd:30,le:40,ch:40},VORLAGEN=[['Standard',NEU],['Ausgewogen',{}],['Locker',{ah:30,aw:58,av:40,hh:42,ae:44,kn:40,ob:34,sd:56,le:42,ch:44}],['Sportlich',{ah:46,aw:44,av:64,hh:70,ae:60,kn:74,ob:66,sd:78,hd:70,le:66,ch:66}],['Freestyle',{ah:44,aw:70,av:42,hh:36,ae:68,kn:70,ob:30,sd:24,hd:30,le:40,ch:40}],['Surfer',{ah:76,aw:88,av:34,hh:24,ae:74,kn:84,ob:58,sd:66,hd:60,le:78,ch:84}]];
 const sauber=s=>{const o={};if(s&&typeof s=='object')for(const k of K){const x=s[k];if(Number.isFinite(x)&&Math.round(x)!=50)o[k]=Math.round(cl(x,0,100))}return Object.keys(o).length?o:null},w=k=>((BRETT.w?.fs?.[k]??50)-50)/50;
 /* g Koerper, a Arme: wie stark. m 0 normal, 1 Switch. t Lage zur Zehenseite, dann -t zur Fersenseite */
 function pose(P,g,a,m,t){if(!BRETT.w?.fs)return;const kn=w('kn'),ob=w('ob'),d=1-2*m;P[2]-=(kn>0?.12:.055)*kn*g;P[4]+=(7*Math.max(0,kn)+5*ob)*g;P[8]+=(6*Math.max(0,kn)+15*ob)*g;P[12]-=4*ob*g;P[1]+=0;P[33]+=.05*Math.max(0,kn)*g;P[34]-=.05*Math.max(0,kn)*g;
  P[7]-=30*w('sd')*d*g;P[3]-=22*w('hd')*d*g;P[11]-=4*w('sd')*d*g;
  const ah=w('ah'),aw=w('aw'),av=w('av'),hh=w('hh'),ae=w('ae'),ch=w('ch'),c=sm(.18,.75,Math.abs(t));for(const s of[-1,1]){const j=s<0?15:18,hin=s<0?m:1-m;let x=P[j]*s+(aw>0?.09:.13)*aw*a,y=P[j+1]+(.15*av+(hh>0?.18:.20)*hh*hin)*a,z=P[j+2]+(ah>0?.17:.15)*ah*a;x-=(.09*Math.max(0,hh)*hin+.05*Math.max(0,av))*a;
   /* im Schwung sucht die Hand den Schnee: auf der Zehenseite vor der Brust hinunter, auf der Fersenseite greift die vordere nach hinten */
   if(ch>0){const q=ch*c*a;if(t>0){y=mix(y,.34,.75*q);z=mix(z,-.40,.85*q);x=mix(x,.16,.45*q)}else{const n=hin?.35:1;y=mix(y,-.02,.8*q*n);z=mix(z,-.45,.85*q*n);x=mix(x,.24,.4*q*n)}}else z-=.07*ch*c*a;
   x=Math.max(x,.06);const l=Math.hypot(x,y,z),M=(KP.LUA+KP.LFA)*.93,f=l>M?M/l:1;P[j]=s*x*f;P[j+1]=y*f;P[j+2]=z*f;const e=s<0?21:24;P[e]+=s*(ae>0?.75:.38)*ae*a;P[e+1]+=.12*ae*a;P[e+2]+=(ae>0?.42:.10)*ae*a}}
 return{REGLER,K,NEU,VORLAGEN,sauber,w,pose,lage:()=>w('le'),passt:([,v])=>JSON.stringify(sauber(v))==JSON.stringify(sauber(BRETT.w.fs))}})();
return{V,SB,BEWEG,carv,REGLER,K,NEU,VORLAGEN,sauber,w,haltung,/* Armbewegung: 1 normal */locker:()=>{const x=w('lo');return x>0?1+.9*x:1+.8*x},
 passt:([,v,b])=>RENN.w.br==b&&JSON.stringify(sauber(v))==JSON.stringify(sauber(RENN.w.st))}})();
