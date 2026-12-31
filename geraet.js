/* ---------- Handy und PC koppeln ----------
   Ein Geraet zeigt einen QR-Code, das andere scannt ihn. Danach gleichen beide Spielerprofil und Outfits direkt miteinander ab (PeerJS, wie beim Fahren mit Freunden).
   Gekoppelte Geraete merken sich einen gemeinsamen Schluessel und finden sich wieder, sobald auf beiden das Spiel offen ist.
   Beim Aussehen gilt die neuere Aenderung, Outfits werden zusammengelegt. Geaendert wird nur im Menue, nie waehrend der Fahrt */
const GERAET=(()=>{
const PRE='arcplus-g1-',ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',S=PROFIL.sync,E=BUDDY.E,geht=BUDDY.geht,SEITE='https://christatos.github.io/arc-plus/';
const zufall=n=>[...crypto.getRandomValues(new Uint32Array(n))].map(x=>ABC[x%32]).join(''),codeR=s=>String(s??'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8),lang=()=>grob?'Handy':'PC';
const Q=new URLSearchParams(location.search);let ein=codeR(Q.get('geraet'));if(ein.length!=8)ein='';
if(Q.has('geraet'))try{const u=new URL(location.href);u.searchParams.delete('geraet');history.replaceState(null,'',u)}catch(e){}
let V=(()=>{const v=speich.lies('verbund',null);return v&&/^[A-Z0-9]{24}$/.test(v.k)&&/^[ab]$/.test(v.r)?{k:v.k,r:v.r,n:v.n=='Handy'?'Handy':'PC'}:null})();
let z='aus',code='',fehler='',peer=null,leit=null,uhr=0,warte=null,zuletzt='';
const schick=o=>{try{if(leit?.open)leit.send(JSON.stringify(o))}catch(e){}};
const ende=()=>{clearTimeout(uhr);const p=peer;peer=leit=null;try{p?.destroy()}catch(e){}};
const stopp=(f='')=>{ende();z='aus';code='';fehler=f;zeig();if(V)uhr=setTimeout(verbund,1500)};
/* alles Eigene schicken: zuerst das Aussehen, dann die Outfits einzeln */
const alles=()=>{schick({a:'profil',p:S.stand()});for(const o of S.outfits())schick({a:'o',o});schick({a:'weg',w:S.weg()});schick({a:'ende'})};
const nimm=(d,x,wie)=>{if(typeof d!='string'||d.length>6e4)return;let o;try{o=JSON.parse(d)}catch(e){return}if(!o||typeof o!='object')return;
 if(o.a=='hallo'){if(o.v!=1){x.close();if(z!='an')stopp('Auf den beiden Geräten laufen verschiedene Versionen. Bitte beide neu laden.');return}const n=o.n=='Handy'?'Handy':'PC';
  if(wie=='zeigt'){if(leit)return;V={k:zufall(24),r:'a',n};speich.setz('verbund',V);x.ok=true;leit=x;S.erst();schick({a:'hallo',v:1,n:lang(),k:V.k})}
  else if(wie=='scannt'){if(!/^[A-Z0-9]{24}$/.test(o.k))return;V={k:o.k,r:'b',n};speich.setz('verbund',V);x.ok=true;leit=x;S.erst()}
  else{if(o.k!=V?.k){x.close();return}const neu=leit!=x;x.ok=true;leit=x;V.n=n;if(neu&&wie=='kam')schick({a:'hallo',v:1,n:lang(),k:V.k})}
  clearTimeout(uhr);z='an';fehler='';zuletzt=S.zeichen();alles();zeig();return}
 if(!x.ok)return;
 if(o.a=='trennt'){V=null;speich.setz('verbund',null);warte=null;stopp()}else if(o.a=='profil'){warte=warte||{o:[],w:null};warte.p=o.p}else if(o.a=='o'){warte=warte||{o:[],w:null};if(warte.o.length<60)warte.o.push(o.o)}else if(o.a=='weg'){warte=warte||{o:[],w:null};warte.w=o.w}else if(o.a=='ende'){if(warte)warte.da=true;fertig()}};
/* erst uebernehmen, wenn niemand faehrt */
const fertig=()=>{if(!warte?.da||SP.z!='menu'||!SP.bereit||!SP.fig)return;const w=warte;warte=null;S.nimm(w,V?.r=='b');zuletzt=S.zeichen();zeig()};
const horch=(x,wie)=>{x.on('data',d=>nimm(d,x,wie));const zu=()=>{if(leit!=x)return;leit=null;if(z=='an'){z='aus';ende();zeig();if(V)uhr=setTimeout(verbund,3000)}};x.on('close',zu);x.on('error',zu)};
const MELD={'peer-unavailable':'Diesen Code gibt es gerade nicht. Zeigt das andere Gerät ihn noch an?',network:'Der Verbindungsdienst ist nicht erreichbar. Hast du Internet?','browser-incompatible':'Dieser Browser kann keine direkte Verbindung.'};
/* dieses Geraet zeigt den Code */
const zeigen=async()=>{ende();z='zeigt';code='';fehler='';zeig();const c=zufall(8);try{await Promise.all([BUDDY.lib(),qr()])}catch(e){stopp('Die Verbindung konnte nicht geladen werden. Bitte neu öffnen.');return}if(z!='zeigt')return;const p=peer=new Peer(PRE+c,BUDDY.opt());
 p.on('open',()=>{if(p!=peer)return;code=c;zeig()});p.on('connection',x=>{if(p!=peer||leit){x.close();return}horch(x,'zeigt')});p.on('error',e=>{if(p==peer&&z!='an')stopp(MELD[e.type]||'Keine Verbindung. Versuch es noch einmal.')})};
/* dieses Geraet hat gescannt oder den Code eingetippt */
const scannen=async c=>{ein='';ende();z='sucht';fehler='';zeig();try{await BUDDY.lib()}catch(e){stopp('Die Verbindung konnte nicht geladen werden. Bitte neu öffnen.');return}if(z!='sucht')return;const p=peer=new Peer(BUDDY.opt());uhr=setTimeout(()=>{if(p==peer&&z=='sucht')stopp('Das andere Gerät antwortet nicht. Am besten sind beide im selben WLAN.')},20000);
 p.on('open',()=>{if(p!=peer)return;const x=p.connect(PRE+c,{reliable:true,serialization:'raw'});horch(x,'scannt');x.on('open',()=>x.send(JSON.stringify({a:'hallo',v:1,n:lang()})))});p.on('error',e=>{if(p==peer&&z!='an')stopp(MELD[e.type]||'Keine Verbindung. Versuch es noch einmal.')})};
/* schon gekoppelt: still nach dem anderen Geraet schauen. Wer spaeter kommt, ruft an */
async function verbund(zweit){clearTimeout(uhr);if(!V||z!='aus'||peer||document.hidden)return;try{await BUDDY.lib()}catch(e){return}if(!V||z!='aus'||peer)return;const id=r=>PRE+V.k+'-'+r,p=peer=zweit?new Peer(BUDDY.opt()):new Peer(id(V.r),BUDDY.opt());
 p.on('open',()=>{if(p!=peer||!V)return;const x=p.connect(id(V.r=='a'?'b':'a'),{reliable:true,serialization:'raw'});horch(x,'rief');x.on('open',()=>x.send(JSON.stringify({a:'hallo',v:1,n:lang(),k:V.k})))});
 p.on('connection',x=>{if(p==peer)horch(x,'kam')});p.on('error',e=>{if(p!=peer||z=='an'||e.type=='peer-unavailable')return;ende();if(e.type=='unavailable-id'&&!zweit)verbund(true)})}
const trennen=()=>{V=null;speich.setz('verbund',null);schick({a:'trennt'});const q=peer;peer=leit=null;z='aus';setTimeout(()=>{try{q?.destroy()}catch(e){}},600);zeig()};
/* Aenderungen mitbekommen und weitergeben */
setInterval(()=>{if(SP.z!='menu')return;fertig();S.stempel();if(z=='an'&&!warte){const s=S.zeichen();if(s!=zuletzt){zuletzt=s;alles()}}},1500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&V&&z=='aus'){ende();verbund()}});addEventListener('pagehide',()=>ende());
/* ---- Bild ---- */
let qrL=null;const qr=()=>qrL||=window.qrcode?Promise.resolve():new Promise((ja,nein)=>{const e=document.createElement('script');e.src='qr.js';e.onload=ja;e.onerror=()=>{qrL=null;nein(Error('qr'))};document.head.append(e)});
const adresse=c=>{const u=new URL(location.href);u.hash='';u.search='';u.searchParams.set('geraet',c);if(Q.get('peer'))u.searchParams.set('peer',Q.get('peer'));return u.href};
const bild=t=>{const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+4} ${y+4}h1v1h-1z`;const s=E('div',{id:'gQr',role:'img','aria-label':'QR-Code zum Koppeln'});s.innerHTML=`<svg viewBox="0 0 ${n+8} ${n+8}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n+8}v${n+8}H0z"/><path fill="#000" d="${d}"/></svg>`;return s};
document.head.insertAdjacentHTML('beforeend',`<style>#gQr{width:min(240px,64vw);margin:10px auto}#gQr svg{display:block;width:100%;border-radius:8px}#gCode{display:block;text-align:center;font:700 38px/1 "Barlow Condensed",sans-serif;letter-spacing:.08em;margin:0 0 8px;-webkit-user-select:text;user-select:text}#gEin{flex:1 1 130px;min-height:48px;padding:0 12px;border:1px solid #b9cbdd;border-radius:8px;background:#fff;color:var(--ink);font:600 17px/1 Barlow,sans-serif;text-transform:uppercase;letter-spacing:.08em}#gZ{display:flex;gap:8px}#gZ .pK{width:auto;margin:0;flex:1 1 130px}#profil .gF{color:var(--rot);font-weight:600}#gAn{display:flex;align-items:center;gap:10px;font-weight:600;font-size:16px!important}#gAn::before{content:"";flex:none;width:12px;height:12px;border-radius:50%;background:#8b9bab}#gAn.an::before{background:#2c9a55}</style>`);
const knopf=(t,f,h)=>E('button',{className:'pK'+(h?' h':''),textContent:t,on:f}),p=(t,o={})=>E('p',{textContent:t,...o});
function seite(){const k=[E('h2',{textContent:'Handy und PC koppeln'})];
 if(!geht){const a=E('a',{href:SEITE,target:'_blank',rel:'noopener',textContent:'christatos.github.io/arc-plus'});return[...k,E('p',{},'In Claude dürfen sich Geräte nicht direkt verbinden. Im Browser geht es: ',a,'. Deinen Spielstand nimmst du mit dem Text unten dorthin mit.')]}
 if(fehler)k.push(p(fehler,{className:'gF',role:'alert'}));
 if(z=='an')k.push(p('Verbunden mit deinem '+(V?.n||'anderen Gerät'),{id:'gAn',className:'an',role:'status'}),p('Aussehen, Körper, Ausrüstung und Outfits sind auf beiden Geräten gleich. Änderungen kommen nach ein paar Sekunden an.'),knopf('Kopplung aufheben',trennen,1));
 else if(z=='zeigt')k.push(...(code?[bild(adresse(code)),E('b',{id:'gCode',textContent:code.slice(0,4)+' '+code.slice(4)}),p('Scann das Bild mit der Kamera vom Handy. Oder tipp den Code auf dem anderen Gerät hier unter „Geräte“ ein.')]:[p('Der Code wird vorbereitet …',{role:'status'})]),knopf('Abbrechen',()=>stopp(),1));
 else if(z=='sucht')k.push(p('Verbindet …',{role:'status'}),knopf('Abbrechen',()=>stopp(),1));
 else if(ein)k.push(...(S.frisch?[p('Hol dir das Spielerprofil vom anderen Gerät auf dieses.',{style:'margin-bottom:10px'}),knopf('Jetzt verbinden',()=>scannen(ein))]:[p('Welches Aussehen soll auf beiden Geräten gelten? Gespeicherte Outfits bleiben von beiden erhalten.',{style:'margin-bottom:10px'}),knopf('Das von diesem Gerät',()=>{S.gilt(true);scannen(ein)}),knopf('Das vom anderen Gerät',()=>{S.gilt(false);scannen(ein)},1)]),knopf('Nicht verbinden',()=>{ein='';zeig()},1));
 else if(V)k.push(p('Gekoppelt mit deinem '+V.n,{id:'gAn'}),p('Gerade nicht verbunden. Sobald AlpX Freeride auf beiden Geräten offen ist, gleichen sie sich ab.'),knopf('Jetzt suchen',()=>{ende();verbund()}),knopf('Kopplung aufheben',trennen,1));
 else{const i=E('input',{id:'gEin',maxLength:9,placeholder:'Code',ariaLabel:'Code vom anderen Gerät',autocomplete:'off',spellcheck:false}),los=()=>{const c=codeR(i.value);if(c.length==8){fehler='';ein=c;i.blur();zeig()}else{fehler='Der Code hat 8 Zeichen.';zeig()}};i.onkeydown=e=>{if(e.key=='Enter')los()};k.push(p('Danach hast du auf beiden Geräten dasselbe Spielerprofil und dieselben Outfits.',{style:'margin-bottom:10px'}),knopf('QR-Code zeigen',zeigen),p('Oder den Code vom anderen Gerät eingeben:',{style:'margin:12px 0 6px'}),E('div',{id:'gZ'},i,knopf('Verbinden',los,1)))}
 return k}
const zeig=()=>{const a=document.activeElement;if(a?.id=='gEin'&&z=='aus'&&!fehler)return;PROFIL.zeig('geraete')};
if(geht&&ein)setTimeout(()=>{HAUS.auf('profil');PROFIL.tab('geraete')},0);
if(geht&&V&&!ein)uhr=setTimeout(verbund,4000);
PROFIL.seite=seite;
return{get z(){return z},get code(){return code},get V(){return V},zeigen,scannen,trennen,adresse}})();
