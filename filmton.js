/* ---------- Musik zum Film ----------
   Im Filmstudio waehlt man eines der Lieder aus dem Radio und die Stelle, an der es beginnt. Es laeuft beim Ansehen mit und kommt genau so ins fertige Video.
   Die Lieder liegen wie im Radio in Stuecken zu 10 s, siehe radio.js. Hier werden sie zweimal gebraucht: zum Anhoeren auf die Uhr der Tonanlage gelegt
   und fuers Video von Hand gemischt, Abtastwert fuer Abtastwert. Musik laeuft immer im selben Tempo, auch in der Zeitlupe.
   Lizenz CC BY: der Musiker muss genannt werden. Deshalb steht er am Ende jedes Videos mit Musik im Bild */
const FTON=window.FTON=(()=>{const HZ=48000,ST=10,VL=.1,UB=.05,AUF=.25;
 /* je Lied: die erste kraeftige Stelle nach dem Vorspiel und die Laenge, beides in Sekunden, gemessen am 2. 1. 2027. Ein kurzer Film soll nicht im leisen Vorspiel haengen bleiben */
 const STELLE={1:[104,201],2:[15.4,126],3:[21.1,152],4:[26.9,215],5:[36.7,229],6:[11.3,136],7:[0,192],8:[0,192],9:[0,142],10:[6.7,174],11:[19.2,139],12:[22.1,214],13:[1.4,115],14:[0,185],15:[0,119],16:[30.3,195],17:[3.3,211],18:[19.1,175],19:[9.5,196],20:[8.9,200],21:[1.2,124],22:[0,160],23:[15.9,179],24:[4.5,106],25:[0,140],26:[0,162],27:[6.1,148],28:[14.3,183],29:[31.9,144]},
  ART={'Retro-Synthesizer':'Synthesizer','Techno und House':'Techno','Ruhig, zum Gleiten und Tourengehen':'Ruhig','Polka und Volkstanz':'Polka','Rock und Metal':'Rock'};
 let M=null/* {f, ab} */,D=null,P=null,nr=0,uA=null,tA=0,soll=0;
 const gruppen=()=>RADIO.SENDER.map(s=>({n:ART[s.a]||s.a,L:s.L})),lied=f=>{for(const s of RADIO.SENDER){const x=s.L.find(x=>x.f==f);if(x)return x}return null},
  st=f=>STELLE[+String(f).slice(4)]||[0,120],lang=f=>D?.f==f?D.d:st(f)[1];
 async function hol(f){if(D?.f==f)return D;const x=await RADIO.lade(f);if(!x?.l?.length)throw Error('Lied');const y={f,l:x.l,d:x.d};if(M?.f==f)D=y;return y}
 /* Stueck j, fortlaufend gezaehlt: nach dem letzten geht es wieder von vorne los */
 const beg=(D,j)=>Math.floor(j/D.l.length)*D.d+j%D.l.length*ST,platz=(D,x)=>{const r=Math.floor(x/D.d);return r*D.l.length+Math.min(D.l.length-1,Math.floor((x-r*D.d)/ST))};
 /* weich herein, am Ende des Films hinaus */
 const huelle=(u,L)=>{const a=Math.min(1.6,L*.3);return cl(u/AUF+.02,0,1)*cl((L-u)/a,0,1)};
 /* ---- Anhoeren ---- */
 const weg=()=>{nr++;if(!P)return;const{g,L}=P,t=TON.c.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(0,t,.04);for(const s of L)try{s.stop(t+.3)}catch(e){}P=null},
  /* an den Reglern von Musik und Geraeuschen vorbei: wer das Radio leise hat, will die Filmmusik trotzdem hoeren */roh=c=>{let p=Object.getPrototypeOf(c),d;while(p&&!(d=Object.getOwnPropertyDescriptor(p,'destination')))p=Object.getPrototypeOf(p);return d?d.get.call(c):c.destination},
  leg=(q,j,b)=>{const c=TON.c,s=c.createBufferSource(),e=c.createGain(),T=q.t0+beg(q.D,j),a=T-VL,n=c.currentTime+.005,z=q.t0+beg(q.D,j+1);s.buffer=b;s.connect(e).connect(q.g);if(T>n){e.gain.setValueAtTime(0,n);e.gain.setValueAtTime(0,T);e.gain.linearRampToValueAtTime(1,T+UB)}else e.gain.setValueAtTime(1,n);e.gain.setValueAtTime(1,Math.max(n,z));e.gain.linearRampToValueAtTime(0,Math.max(n,z)+UB);s.start(Math.max(a,n),Math.max(0,n-a));s.stop(Math.max(n,z)+UB+.02);q.j=j;q.L.push(s);s.onended=()=>{s.disconnect();e.disconnect();q.L=q.L.filter(x=>x!=s)}},
  los=async()=>{weg();const ich=nr,c=TON.c,g=c.createGain();g.gain.value=0;g.connect(roh(c));const q=P={g,L:[],D:null,laedt:true,j:0,t0:0};try{const d=q.D=await hol(M.f);for(let i=0;i<4;i++){/* waehrend des Entpackens ist der Film weitergelaufen */const j=platz(d,M.ab+soll),b=await RADIO.stueck(d.l[j%d.l.length]);if(ich!=nr)return;if(platz(d,M.ab+soll)!=j)continue;q.t0=c.currentTime-M.ab-soll;leg(q,j,b);break}q.laedt=false}catch(e){if(ich==nr){P=null;O.fehler=true;O.neu?.()}}};
 const O={HZ,gruppen,lied,lang,hol,anfang:f=>Math.min(st(f)[0],Math.max(0,lang(f)-5)),fehler:false,neu:null,get M(){return M},get laedt(){return!!P?.laedt},get spielt(){return!!P?.L.length},
  setz(m){const g=M?.f==m?.f&&M?.ab==m?.ab;M=m&&lied(m.f)?{f:m.f,ab:cl(+m.ab||0,0,Math.max(0,lang(m.f)-1))}:null;if(!g){O.fehler=false;weg();uA=null}},
  /* jedes Bild: u ist die Stelle im fertigen Film in Sekunden, L seine Laenge. Gesprungen wird nur, wenn der Film springt. Kommt das Geraet nicht mit, laeuft die Musik ruhig weiter */
  takt(an,u,L){const c=TON.c;if(!an||!M||!c||O.fehler){if(P)weg();uA=null;return}const n=c.currentTime,sprung=uA==null||Math.abs(u-uA-(n-tA))>.3;uA=u;tA=n;soll=u;if(c.state!='running')return;if(!P||sprung&&!P.laedt||!P.laedt&&Math.abs(n-P.t0-M.ab-u)>1.2){los();return}if(P.laedt)return;
   P.g.gain.setTargetAtTime(TON.an?.5*lied(M.f).vol*huelle(u,L):0,n,.03);const q=P;if(!q.holt&&n>q.t0+beg(q.D,q.j+1)-5){q.holt=true;const j=q.j+1;RADIO.stueck(q.D.l[j%q.D.l.length]).then(b=>{q.holt=false;if(P==q)leg(q,j,b)}).catch(()=>{q.holt=false})}},
  stopp(){weg();uA=null},
  /* ---- Fuers Video: Block fuer Block mischen, ruf bekommt je 10 s links und rechts ---- */
  async misch(L,ruf,halt){const d=await hol(M.f),v=lied(M.f).vol,N=Math.round(L*HZ),K=new Map(),puf=async j=>{const i=j%d.l.length;if(!K.has(i)){K.set(i,await RADIO.stueck(d.l[i],HZ));if(K.size>3)K.delete(K.keys().next().value)}return K.get(i)};
   for(let o=0;o<N&&!halt?.();o+=ST*HZ){const n=Math.min(ST*HZ,N-o),X=[new Float32Array(n),new Float32Array(n)],a=M.ab+o/HZ,b=a+n/HZ;
    for(let j=platz(d,Math.max(0,a-UB));beg(d,j)<b;j++){const B=await puf(j),f=B.sampleRate/HZ,s0=beg(d,j),s1=beg(d,j+1),i0=Math.max(0,Math.ceil((s0-a)*HZ)),i1=Math.min(n,Math.floor((s1+UB-a)*HZ));for(let k=0;k<2;k++){const q=B.getChannelData(Math.min(k,B.numberOfChannels-1)),z=X[k];for(let i=i0;i<i1;i++){const x=a+i/HZ,p=(x-s0+VL)*HZ*f,m=p|0;if(m>=q.length-1)break;z[i]+=(f==1?q[m]:q[m]+(q[m+1]-q[m])*(p-m))*(j?cl((x-s0)/UB,0,1):1)*cl((s1+UB-x)/UB,0,1)}}}
    for(let i=0;i<n;i++){const g=v*huelle((o+i)/HZ,L);X[0][i]=cl(X[0][i]*g,-1,1);X[1][i]=cl(X[1][i]*g,-1,1)}await ruf(X[0],X[1],o)}},
  /* verdichten: AAC, sonst Opus. Aeltere iPhones koennen beides nicht, dort bleibt der Ton unverdichtet und die Datei wird ein .mov */
  async art(){if(typeof AudioEncoder!='undefined')for(const[typ,k]of[['aac',{codec:'mp4a.40.2',bitrate:192000}],['opus',{codec:'opus',bitrate:160000}]]){const c={...k,sampleRate:HZ,numberOfChannels:2};try{if((await AudioEncoder.isConfigSupported(c)).supported)return{typ,c}}catch(e){}}return{typ:'pcm'}},
  async spur(L,art,halt){const S=[];if(art.typ=='pcm'){await O.misch(L,(l,r)=>{for(let o=0;o<l.length;o+=HZ){const n=Math.min(HZ,l.length-o),a=new Int16Array(n*2);for(let i=0;i<n;i++){a[i*2]=Math.round(l[o+i]*32767);a[i*2+1]=Math.round(r[o+i]*32767)}S.push({d:new Uint8Array(a.buffer),dur:n})}},halt);return{typ:'pcm',S}}
   let cfg=null,fehl=null;const E=new AudioEncoder({output:(ch,m)=>{const d=new Uint8Array(ch.byteLength);ch.copyTo(d);const x=m?.decoderConfig?.description;if(x)cfg=x.buffer?new Uint8Array(x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength)):new Uint8Array(x);S.push({d,dur:art.typ=='aac'?1024:Math.round((ch.duration||2e4)*HZ/1e6)})},error:e=>fehl=e});
   try{E.configure(art.c);await O.misch(L,async(l,r,o)=>{for(let i=0;i<l.length;i+=4800){const n=Math.min(4800,l.length-i),x=new Float32Array(n*2);x.set(l.subarray(i,i+n));x.set(r.subarray(i,i+n),n);const A=new AudioData({format:'f32-planar',sampleRate:HZ,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round((o+i)*1e6/HZ),data:x});E.encode(A);A.close();while(E.encodeQueueSize>30&&!fehl)await new Promise(j=>setTimeout(j,3));if(fehl)throw fehl}},halt);await E.flush();if(fehl)throw fehl}finally{try{E.close()}catch(e){}}return{typ:art.typ,cfg,S}},
  /* zwei Zeilen fuer den Nachweis im Bild */nachweis(){if(!M)return null;const x=lied(M.f),l=RADIO.VON[x.von]?.[1];return['Musik: '+x.n,x.von+(l?`, CC BY ${l}, gekürzt`:', CC0')]},text(){const x=M&&lied(M.f);return x?x.n+', '+x.von:'Ohne Musik'}};
 return O})();
