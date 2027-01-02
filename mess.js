/* ---------- Messfahrt ----------
   Nur mit ?mess in der Adresse. Misst am echten Geraet, wie fluessig eine Fahrt laeuft und welcher Teil des Bildes wie viel Zeit braucht.
   Gespeichert und verschickt wird nichts: das Ergebnis steht am Ende auf einer Seite zum Abfotografieren */
(()=>{
/* nichts vom Test darf in den Einstellungen, Bestzeiten oder der gemerkten Bildguete landen */
Storage.prototype.setItem=()=>{};Storage.prototype.removeItem=()=>{};TON.an=false;
document.head.insertAdjacentHTML('beforeend',`<style>
/* der Hinweis vom ersten Start kommt danach im Spiel */#sicher{display:none!important}
#mess{position:fixed;inset:0;z-index:200;overflow:auto;background:#f4f7fb;color:#10233c;padding:calc(16px + var(--o)) calc(18px + var(--r)) calc(18px + var(--u)) calc(18px + var(--l));font:16px/1.4 Barlow,sans-serif;touch-action:pan-y;user-select:text;-webkit-user-select:text}
#mess.klein{inset:auto 0 0 0;padding:10px 18px calc(12px + var(--u));background:rgba(16,35,60,.92);color:#fff;pointer-events:none}
#mess h1{margin:0 0 8px;font:700 32px/1.05 "Barlow Condensed",sans-serif}#mess p{margin:0 0 10px;max-width:60ch}#mess button{width:100%;max-width:420px;min-height:52px;margin:6px 0;border:0;border-radius:10px;background:#c51f33;color:#fff;font:700 22px/1 "Barlow Condensed",sans-serif}#mess button+button{background:#dfe8f3;color:#10233c}
#mess table{border-collapse:collapse;width:100%;max-width:520px;font-variant-numeric:tabular-nums}#mess td,#mess th{padding:3px 0 3px 8px;text-align:right;border-bottom:1px solid #d5dfeb;font-weight:400;white-space:nowrap}#mess td:first-child,#mess th:first-child{padding-left:0;text-align:left;white-space:normal}#mess tr.k td{font-weight:700}#mess tr.u td:first-child{padding-left:14px}
#mess small{display:block;margin:8px 0;font-size:12.5px;line-height:1.35;color:#46586d;overflow-wrap:anywhere}
#mess i{display:block;height:6px;margin-top:8px;border-radius:3px;background:rgba(255,255,255,.25);overflow:hidden}#mess i b{display:block;height:100%;width:0;background:#ffb000}
</style>`);
const E=document.createElement('div');E.id='mess';document.body.append(E);
const warte=ms=>new Promise(j=>setTimeout(j,ms)),bis=async(f,ms,was)=>{const t=Date.now();while(!f()){if(Date.now()-t>ms)throw Error(was);await warte(60)}};
const med=a=>{const s=a.slice().sort((x,y)=>x-y);return s.length?s[s.length>>1]:NaN},teil=(a,q)=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(s.length*q))]};
const Z=(x,n=1)=>Number.isFinite(x)?x.toFixed(n).replace('.',','):'–';
const BERG_={welt:'Freie Berge',arl:'Arlberg',loser:'Loser und Tauplitz'},ERG={};let halt=false,soll=0,stopp=null;
const sag=(t,f)=>{E.className='klein';if(!E.querySelector('i'))E.innerHTML='<span role="status"></span><i><b></b></i>';E.querySelector('span').textContent=t;E.querySelector('b').style.width=Math.round(f*100)+'%'};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&soll){halt=true;stopp?.()}});

/* ---- Teile, die einzeln weggelassen werden. Jede Fassung bekommt eigene Stoffe, damit beim Wechseln nichts neu gebaut wird ---- */
const SCHNEE=()=>{const L=[];SZ.traverse(o=>{const m=o.material;if(m&&!Array.isArray(m)&&(m.defines&&'SCHNEE_'in m.defines||/^arlfern/.test(m.customProgramCacheKey?.()||'')))L.push(o)});return L};
const FASS={muster:s=>s.replace(/vec4 gr_=texture2D\([^;]*;/,'vec4 gr_=vec4(.5),mi_=vec4(.5),fe_=vec4(.5);').replace('if(nx_>.01&&mua<.5){','if(false){').replace('if(dist_<245.&&pw_>.01){','if(false){')};
const KLON=new Map(),fassung=(m,k)=>{let q=KLON.get(m.uuid+k);if(!q){q=m.clone();const f=m.onBeforeCompile,key=m.customProgramCacheKey;q.defines={...m.defines};q.userData=m.userData;q.onBeforeCompile=function(s,r){f.call(this,s,r);const v=s.fragmentShader;s.fragmentShader=FASS[k](v);if(v==s.fragmentShader)q.gleich=true};q.customProgramCacheKey=()=>key.call(m)+'#'+k;KLON.set(m.uuid+k,q)}return q};

async function fahrt(b,P,ms=14e3,titel='Fahrt',Q=.30){/* 14 s von selbst, so wie im Spiel: Bildguete regelt sich selbst */
 const T=[],R=[],H=[];let t=0,n=0,sp=0,va=null,vv=null;const st0=[BILD.kg,+guete.toFixed(2)];/* Haenger: wann, wie lang, und was sich in dem Bild geaendert hat */const stand_=()=>[BILD.kg,+guete.toFixed(2),R3.info.programs?.length||0,R3.info.memory.geometries,R3.info.memory.textures,GRAFIK.stufe];const alle='KeyW KeyA KeyD KeyS'.split(' ');neustart();zustand('faehrt');await bis(SHADERDA,15e3,'Shader');
 await new Promise((ja,nein)=>{stopp=()=>{stopp=window.MESSER=null;nein(Error('unterbrochen'))};if(halt)return stopp();window.MESSER=(roh,rech)=>{t+=roh;const F=SP.F,jz=stand_();/* ein langes Bild zeigt sich erst im naechsten Abstand: darum mit dem vorletzten Stand vergleichen */const q=vv||va;if(q&&roh>70&&t>2600)H.push(`${(t/1000).toFixed(1)}s ${Math.round(roh)}ms cpu${Math.round(rech)} ${['Kanten','Guete','Shader','Netze','Texturen','Stufe'].map((n,i)=>q[i]!=jz[i]?n+' '+q[i]+'>'+jz[i]:'').filter(x=>x).join(' ')||'nichts'}`);vv=va;va=jz;if(SP.z!='faehrt'){SP.ende=0;zustand('faehrt')}if(F.sturz>1.6||F.fertig)neustart();for(const k of alle)delete TASTE[k];if(t<2600)TASTE.KeyW=1;else TASTE[Math.floor(t/1050)%2?'KeyA':'KeyD']=1;
   if(t>2600){T.push(roh);R.push(rech)}if(n++%12==0)sag(`${BERG_[b]}: ${titel}`,P+Q*Math.min(1,t/ms));if(t>ms){stopp=window.MESSER=null;for(const k of alle)delete TASTE[k];ja()}}});
 const s=T.reduce((a,x)=>a+x,0),m=med(T);return{fps:T.length/s*1e3,spaet:T.filter(x=>x>m*1.6).length/T.length*100,lang:teil(T,.99),max:Math.max(...T),cpu:med(R),cpu9:teil(R,.95),guete,H,st0,st1:[BILD.kg,+guete.toFixed(2)]}}

async function stand(b,P){/* festes Bild nach einer immer gleichen Fahrt, mehrmals gezeichnet */
 const zeig=BILD.zeig,gl=R3.getContext(),px=new Uint8Array(4),g0=guete;BILD.zeig=()=>{};
 try{neustart();zustand('faehrt');for(const k in TASTE)delete TASTE[k];TASTE.KeyW=1;for(let i=0;i<420;i++){if(i==150)delete TASTE.KeyW;if(i>=150){delete TASTE.KeyA;delete TASTE.KeyD;TASTE[Math.floor((i-150)/62)%2?'KeyA':'KeyD']=1}takt(1/60);if(i%30==29){sag(`${BERG_[b]}: Bild vorbereiten`,P+.02*i/420);await warte(0);if(halt)throw Error('unterbrochen')}}
  delete TASTE.KeyA;delete TASTE.KeyD;await warte(200);const kp=KA.position.clone(),kq=KA.quaternion.clone(),kf=KA.fov;zustand('pause');await warte(120);
  const L=SCHNEE(),M=L.map(o=>o.material),V=L.map(o=>o.visible),VI=[],w=SPM.value.w,sch=R3.shadowMap.autoUpdate;
  SZ.traverseVisible(o=>{if(o.isInstancedMesh)VI.push(o)});
  const an={alles(){},muster(){L.forEach((o,i)=>{o.material=fassung(M[i],'muster')})},fahrer(){SP.fig.g.visible=false},viele(){VI.forEach(o=>{o.visible=false})},spuren(){SPM.value.w=0;BLEIB.G.visible=false},schnee(){L.forEach(o=>{o.visible=false})},schatten(){R3.shadowMap.autoUpdate=false},halb(){guete=1.3*Math.SQRT1_2;mass()}},
   ab=()=>{L.forEach((o,i)=>{o.material=M[i];o.visible=V[i]});SP.fig.g.visible=true;BLEIB.G.visible=BLEIB.an;VI.forEach(o=>{o.visible=true});SPM.value.w=w;R3.shadowMap.autoUpdate=sch;if(guete!=1.3){guete=1.3;mass()}};
  const lies_=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px),bild=()=>{KA.position.copy(kp);KA.quaternion.copy(kq);KA.fov=kf;KA.updateProjectionMatrix();KA.updateMatrixWorld(true);zeig.call(BILD,SZ,KA);lies_()};
  guete=1.3;mass();const K=Object.keys(an),X={};for(const k of K)X[k]=[];let n=10;
  const N=3;for(let r=0;r<N;r++)for(const k of[...K,'alles']){sag(`${BERG_[b]}: Anteile messen`,P+.02+.16*(r*(K.length+1)+K.indexOf(k))/(N*(K.length+1)));await warte(16);if(halt)throw Error('unterbrochen');an[k]();bild();bild();if(!r&&k=='alles'){const t=performance.now();for(let i=0;i<4;i++)bild();n=Math.max(5,Math.min(24,Math.round(260/((performance.now()-t)/4))))}
   const t=performance.now();for(let i=0;i<n;i++)bild();X[k].push((performance.now()-t)/n);ab()}
  /* was das Warten auf die Grafikkarte allein kostet */const t=performance.now();for(let i=0;i<30;i++){R3.setRenderTarget(null);gl.clear(gl.COLOR_BUFFER_BIT);lies_()}const leer=(performance.now()-t)/30;
  const O={leer,n};{const i=R3.info,a=i.autoReset;i.autoReset=false;i.reset();bild();O.dreiecke=i.render.triangles/1e3;O.aufrufe=i.render.calls;i.autoReset=a}
  /* wie lange steht das Bild, wenn sich Guete oder Kantenglaettung aendern */{const um=f=>{bild();const t=performance.now();bild();const a=performance.now();f();bild();return performance.now()-a-(a-t)};const k=BILD.kg;O.umGuete=um(()=>{guete=1.12;mass()});guete=1.3;mass();BILD.glatt(k==2?4:2);bild();O.umKanten=um(()=>{BILD.glatt(k)})}for(const k of K)O[k]=med(X[k])-leer;O.streu=(Math.max(...X.alles)-Math.min(...X.alles))/2;return O}
 finally{BILD.zeig=zeig;if(guete!=g0){guete=g0;mass()}}}

/* ---- Die neueren Effekte ---- die Fahrt oben ist immer klar, windstill und von hinten gesehen. Was seither dazukam, laeuft hier je acht Sekunden: Tiefschnee mit Faceshots, Helmkamera, Wind, Nacht mit Stirnlampe, Gegenlicht mit Sonnenstern */
const EFF=[['tief','Tiefschnee 100 cm','klar',100,'nah'],['helm','Helmkamera im Tiefschnee','klar',100,'ego'],['wind','Windig','wind',30,'nah'],['nacht','Nacht mit Stirnlampe','mond',60,'nah'],['abend','Alpenglühen, Licht in der Linse','abend',60,'nah']],EFFEKT={};
async function effekte(b,P,Q){const v=SICHT.v,la=LINSE.an;try{for(let i=0;i<EFF.length;i++){const[k,t,st,cm,si]=EFF[i];zustand('menu');STIMM.setz(st);STIMM.boe(st=='wind'?.8:0);NEUS.setz(cm);FELS.stell();SICHT.v=si;LINSE.an=true;await warte(700);const f=await fahrt(b,P+Q*i/EFF.length,8e3,t,Q/EFF.length);EFFEKT[k]=f}}finally{SICHT.v=v;LINSE.an=la;STIMM.setz('klar');STIMM.boe(0);NEUS.setz(30);FELS.stell()}}

async function berg(b,P,erst){sag(`${BERG_[b]} lädt`,P);if(SP.berg!=b||!SP.bereit){wB=b;wT=0;orte();vorschau()}await bis(()=>SP.berg==b&&SP.bereit&&!LADER.an&&SP.F,18e4,BERG_[b]+' lädt nicht');zustand('menu');NEUS.setz(30);FELS.stell();sonne(14.5);await warte(900);await bis(()=>FAHRERLOD.fertig(),6e3,'Fahrer').catch(()=>{});
 const f=await fahrt(b,P+.02,14e3,'Fahrt',.18),s=await stand(b,P+.20);ERG[b]={f,s};if(erst)await effekte(b,P+.38,.20);zustand('menu')}

function fertig(){soll=0;const B=Object.keys(ERG),z=(t,f,k='')=>`<tr class="${k}"><td>${t}</td>${B.map(b=>`<td>${f(ERG[b])}</td>`).join('')}</tr>`,gl=R3.getContext(),d=gl.getExtension('WEBGL_debug_renderer_info');let gpu='';try{gpu=gl.getParameter(d?d.UNMASKED_RENDERER_WEBGL:gl.RENDERER)}catch(e){}
 const te=(t,k)=>z(t,e=>{const x=e.s.alles-e.s[k];return`${Z(Math.max(0,x))} ms <span style="color:#46586d">${Math.max(0,Math.round(x/e.s.alles*100))} %</span>`},'u');
 E.className='';E.innerHTML=`<h1>AlpX Freeride Messfahrt</h1><p>Fertig. Bitte einen Screenshot von dieser Seite machen und in den Chat schicken, oder den Text kopieren.</p><table><tr><th></th>${B.map(b=>`<th><b>${BERG_[b]}</b></th>`).join('')}</tr>
 ${z('Fahrt: Bilder je Sekunde',e=>Z(e.f.fps,0),'k')}${z('zu späte Bilder',e=>Z(e.f.spaet)+' %','u')}${z('langsamstes 1 %',e=>Z(e.f.lang,0)+' ms','u')}${z('Prozessor je Bild',e=>Z(e.f.cpu)+' ms','u')}${z('Bildgüte am Ende',e=>Z(e.f.guete,2),'u')}
 ${z('Standbild ganz',e=>Z(e.s.alles)+' ms','k')}${te('Schnee insgesamt','schnee')}${te('Schneemuster','muster')}${te('Fahrer','fahrer')}${te('Bäume, Häuser, Steine','viele')}${te('Spuren','spuren')}${te('Schatten','schatten')}${te('halbe Bildpunkte','halb')}${z('Schwankung',e=>'± '+Z(e.s.streu)+' ms','u')}</table>${Object.keys(EFFEKT).length?`<table style="margin-top:14px"><tr><th><b>Effekte, ${BERG_[B[0]]}</b></th><th>Bilder/s</th><th>zu spät</th><th>langsamstes 1 %</th></tr>${EFF.filter(x=>EFFEKT[x[0]]).map(([k,t])=>{const f=EFFEKT[k];return`<tr class="u"><td>${t}</td><td>${Z(f.fps,0)}</td><td>${Z(f.spaet)} %</td><td>${Z(f.lang,0)} ms</td></tr>`}).join('')}</table>`:''}
 <small id="mT"></small><button id="mK">Text kopieren</button><button id="mZ">Zum Spiel</button>`;
 const kurz=(o,K)=>K.map(k=>k+' '+Z(o[k],2)).join(', ');
 const text=['AlpX Freeride Messfahrt '+new Date().toLocaleString('de-AT'),`${innerWidth}x${innerHeight}, Dichte ${devicePixelRatio}, ${gpu}`,navigator.userAgent.replace(/^Mozilla\/5.0 /,''),`Grafikstufe ${GRAFIK.stufe}, Kanten ${BILD.kg}, 30 Bilder ${LEIST.halb||LEIST.fest?'ja':'nein'}`,...B.map(b=>`${BERG_[b]}: ${kurz(ERG[b].f,['fps','spaet','lang','max','cpu','cpu9','guete'])} | ${kurz(ERG[b].s,['alles','schnee','muster','fahrer','viele','spuren','schatten','halb','leer','streu','dreiecke','aufrufe','umGuete','umKanten'])}${` | Start ${ERG[b].f.st0.join('/')}, Ende ${ERG[b].f.st1.join('/')}`}${ERG[b].f.H.length?' | Haenger: '+ERG[b].f.H.sort((a,b)=>parseInt(b.split(' ')[1])-parseInt(a.split(' ')[1])).slice(0,8).join('; '):''}`),...Object.keys(EFFEKT).length?['Effekte: '+EFF.filter(x=>EFFEKT[x[0]]).map(([k])=>`${k} ${kurz(EFFEKT[k],['fps','spaet','lang','max','cpu','guete'])}`).join(' | ')]:[]].join('\n');
 $('mT').textContent=text.split('\n').slice(1,4).join(' · ');$('mK').onclick=async()=>{try{await navigator.clipboard.writeText(text);$('mK').textContent='Kopiert'}catch(e){const r=document.createRange();$('mT').textContent=text;r.selectNodeContents($('mT'));getSelection().removeAllRanges();getSelection().addRange(r);$('mK').textContent='Text ist markiert'}};
 $('mZ').onclick=()=>{location.href=location.pathname};window.MESSUNG=ERG}
async function los_(){soll=1;halt=false;let wl=null;try{wl=await navigator.wakeLock?.request('screen')}catch(e){}
 try{const B=(new URLSearchParams(location.search).get('mess')||'welt,arl').split(',').filter(b=>BERG_[b]);for(let i=0;i<B.length;i++)await berg(B[i],i*.58,!i);fertig()}
 catch(e){soll=0;window.MESSER=null;for(const k in TASTE)delete TASTE[k];if(e.message!='unterbrochen')console.error('Messfahrt',e);E.className='';E.innerHTML=`<h1>Messung abgebrochen</h1><p></p><button>Noch einmal</button>`;E.querySelector('p').textContent=e.message=='unterbrochen'?'Das Handy war gesperrt oder eine andere App offen. Bitte lass das Spiel während der Messung im Vordergrund.':'Grund: '+e.message;E.querySelector('button').onclick=()=>location.reload()}
 finally{try{wl?.release()}catch(e){}}}
E.innerHTML='<h1>AlpX Freeride Messfahrt</h1><p>Das Spiel fährt etwa drei Minuten von selbst: zuerst in den Freien Bergen, dort auch im Tiefschnee, mit der Helmkamera, bei Wind, bei Nacht und im Gegenlicht, dann am Arlberg. Danach siehst du, wie flüssig es läuft und was am meisten Rechenzeit braucht.</p><p>Bitte währenddessen nichts antippen und das Handy nicht sperren. Stromsparmodus vorher ausschalten.</p><p>Es wird nichts gespeichert und nichts verschickt.</p><button>Messung starten</button>';
E.querySelector('button').onclick=los_;
})();
