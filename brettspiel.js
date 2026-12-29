'use strict';
/* ---------- Snowboard: Einbau ins Spiel ----------
   Alle Stellen, an denen das Spiel vom Ski ausgeht, bekommen hier eine Weiche. Faehrt er Ski, laeuft ueberall unveraendert die alte Funktion.
   Die Streif bleibt auf Ski. Geschichten, Aufgaben und Schule am Snowboard: brettaufgaben.js */
BRETT.w=BRETT.pruef(speich.lies('brett',null));
/* faehrt er auf diesem Berg gerade Snowboard? */
BRETT.an=(T=SP.T)=>BRETT.w.sport=='brett'&&!!T&&!T.rennen&&!BRETT.sperre;
BRETT.merk=()=>speich.setz('brett',BRETT.w);
BRETT.fertig=B=>B.k=='rc';
/* Aus dem Freerider wird ein Snowboarder: Board statt Ski, Softboots, Bindungen, leere Haende */
BRETT.zieh=(fig,w=BRETT.w)=>{const B=BRETTER.mitM(w.b,w.m?.[w.b]),t=fig.t,S=fig.schnee,f=w.f?.[w.b]||B.f,hart=B.k=='rc',fein=m=>{for(const x of[].concat(m)){schattig(x);if(x.isMeshStandardMaterial)x.envMapIntensity=.72}return m},neu=(m,g,mat)=>{m.geometry=g;if(mat){m.material.dispose();m.material=fein(mat)}};
 fig.brett={B,hart};t.L.ski.geometry=BRETTER.netz(B);t.L.ski.material.map?.dispose();t.L.ski.material.dispose();t.L.ski.material=fein(BRETTER.matDeck(B,S.sk,f));t.R.ski.visible=false;
 for(const k of'LR'){const q=t[k],[schale,,bind,schn]=q.fuss;if(!hart){neu(schale,BRETTER.fuss(),BRETTER.matBunt(S.us,.85,0));neu(q.man,BRETTER.schaft(),BRETTER.matBunt(S.us,.85,0));schn.visible=false;q.schaft[1].visible=false;neu(bind,BRETTER.weich(),BRETTER.matBunt(S.us,.5,.1))}else neu(bind,BRETTER.platte(),BRETTER.matBunt(S.us,.35,.4));for(const n of['griff','st1','st2','tel'])q[n].visible=false}
 const alt=fig.zeige.bind(fig);fig.zeige=(o,basis)=>{if(!o.brett)return alt(o,basis);const los=o.los;alt({...o,leg:o.beine,los:null},basis);const{M,c,bg}=o.brett,q=[colm(M,0),colm(M,1),colm(M,2)];t.L.ski.matrix.identity();fig.mat(t.L.ski.matrix,[...q,add(c,mul(q[2],.004))]);t.L.ski.material.userData.bg.value=o.leg.L.bg??bg;/* wer das Spiel noch ohne Snowboard offen hat, sieht so einen Ski unter dem Board und keine Stoecke */t.R.ski.matrix.copy(t.L.ski.matrix);for(const k of'LR')for(const n of['griff','st1','st2','tel'])t[k][n].matrix.makeTranslation(0,0,-7)};
 return fig};
{const G=window,an=BRETT.an;
/* anziehen */const kleid=ankleiden;ankleiden=function(k){kleid(k);if(k=='fr'&&an())BRETT.zieh(SP.fig)};
const ski=ladeSki;ladeSki=function(k,schon){if(!an()){if(SP.F?.brett){SP.F=null;schon=false}return ski(k,schon)}if(SP.F?.brett&&SP.F.T==SP.T)return;BRETT.neu();if(!schon||!SP.fig?.brett)ankleiden('fr');SP.ski='fr';SP.F=new Brett(SP.T);neustart()};
/* neu geladene Boards oder Einstellungen uebernehmen, ohne neu zu starten */
BRETT.frisch=()=>{BRETT.neu();BRETT.merk();if(SP.F?.brett){ankleiden('fr');SP.F.hf=null}};
/* Snowboard oder Ski */
BRETT.sport=s=>{if(BRETT.w.sport==s)return;BRETT.w.sport=s;BRETT.merk();BRETT.neu();if(SP.T&&!LADER.an&&SP.F){SP.F=null;ladeSki(SP.T.rennen?wS:s=='brett'?'fr':wS)}};
/* Spur: der Schnee wird mit der Form des Boards gepraegt, nur einmal und ohne Stockspitzen */
const praeg=praegen;praegen=function(b,W){const F=SP.F;if(!F?.brett||!b.o.brett)return praeg(b,W);/* beim Hoppeln ist das Board kurz in der Luft, dort bleibt keine Spur */if(F.hopA>.5&&F.hopP>.42&&F.hopP<.76)return;const L=b.o.leg,hoch=(l,z)=>({...l,bg:l.bg,cen:add(l.cen,[0,0,z])}),arm={};for(const k of'LR')arm[k]={...b.o.arm[k],di:[0,0,1]};const um=F.um;SP.sfo={k:SP.fig.kn_,...BRETT.s.F};F.um={hub:{L:0,R:1}};try{praeg({...b,o:{...b.o,leg:{L:{...L.L,bg:L.L.bg},R:hoch(L.R,1.5)},arm}},W)}finally{F.um=um}};
const auf=auflegen;auflegen=function(b,dt){if(b.o.brett||SP.F?.brett){SP.F.leg_=null;return}auf(b,dt)};
const zei=zeichne;zeichne=function(dt){const F=SP.F;if(F?.brett)SP.sfn={k:SP.fig.kn_,v:1,h:1,an:()=>[0,9]};BRETT.park?.zeig();zei(dt);if(F?.brett&&!TOURB())for(const m of STOCKS)m.visible=false};
const TOURB=()=>!!G.TOUR?.F_;
}
/* das Spiel hat beim Laden schon einen Skifahrer hingestellt */
if(SP.T&&SP.F&&BRETT.an()){SP.F=null;ladeSki('fr')}
