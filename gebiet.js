'use strict';
/* ---------- Skigebiete mit echtem Gelaende ----------
   Der Arlberg war das erste. Alles, was nur zu einem Gebiet gehoert (Pistennamen, Ortskerne, Huetten, Schanzen, Hoehengrenzen), steht hier als Satz je Gebiet.
   Beim Bauen tauscht nimm(k) die Listen an Ort und Stelle aus, die anderen Dateien merken davon nichts.
   Der Arlberg ist der Grundfall: seine Listen stehen weiterhin dort, wo sie immer standen, GEBIET.P ist dann leer.
   Ein weiteres Gebiet meldet sich mit GEBIET.dazu('k',{...}) an, siehe loser.js */
const GEBIET=(()=>{
 const S={arl:{name:'Arlberg',datei:'arlbergdaten.js',D:()=>typeof ARL=='undefined'?null:ARL}},
 /* Listen, die je Gebiet anders sind: Name und wo sie stehen */
 L={PISTEN:()=>PISTEN,SKIROUTEN:()=>SKIROUTEN,PISTKORR:()=>PISTKORR,STEGE:()=>STEGE,SKIBR:()=>SKIBR,SKIWEG:()=>SKIWEG,ORTSKERNE:()=>ORTSKERNE,BUSHALT:()=>BUSHALT,KIRCHEN:()=>HUETTE.KIRCHEN};
 let k='arl',alt=null;const lade={};
 const o={get k(){return k},
  /* echtes Gelaende? */echt:b=>b in S,
  /* laeuft gerade eines? */get an(){return SP.berg in S},
  get D(){return S[k].D()},/* Eigenheiten des Gebiets, am Arlberg leer */get P(){return S[k].P||{}},
  name:b=>S[b]?.name,S,
  dazu(b,s){S[b]=s},
  nimm(b){if(!alt){alt={};for(const n in L)alt[n]=L[n]().slice()}if(b==k)return;k=b;for(const n in L){const Z=L[n](),N=b=='arl'?alt[n]:S[b].listen?.[n]||[];Z.length=0;for(const q of N)Z.push(q)}ROUTEN.neu()},
  /* Daten eines Gebiets holen, einmal */
  hole:b=>lade[b]||=new Promise((ja,nein)=>{if(S[b].D()){ja();return}const e=document.createElement('script');e.src=S[b].datei;e.onload=ja;e.onerror=x=>{lade[b]=null;e.remove();nein(x)};document.head.append(e)}),
  da:b=>!!S[b].D()};
 return o})();
