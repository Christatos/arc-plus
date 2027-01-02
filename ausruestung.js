/* Ausruestung fuer den Freerider: Outfits, Helme, Brillen, Rucksaecke, Ski-Designs, dazu Schnee, der am Fahrer haften bleibt.
   Alle Marken sind erfunden: NORDKAR Gewand, GUPF Helme, FÖHNBLICK Brillen, ZWÖLFER Rucksaecke, HARSCH Ski */
const AUSR=(()=>{
const PI=Math.PI;
/* ---------- Auswahl ---------- */
const outfit=[
 {n:'Nordkar Zirbe',t:'Shell, Schulter abgesetzt',m:1,A:'#0f6b66',B:'#d99a22',P:'#26292e',C:'#f0b63c',T:'#15181c',H:['#23262b','#d99a22'],F:['#d9552b','#f3d9a4']},
 {n:'Nordkar Föhre',t:'Shell, oversized, zweifarbig',m:3,A:'#5d6640',B:'#454d31',P:'#9c5227',C:'#f08a3c',T:'#1c1e18',H:['#3a2a1e','#9c5227'],F:['#2c3226','#8d9668']},
 {n:'Nordkar Abendrot',t:'Shell, oversized, zweifarbig',m:3,A:'#e0573f',B:'#8f2742',P:'#4a1c33',C:'#ffd2a8',T:'#2a1020',H:['#1c1a20','#e0573f'],F:['#4a1c33','#e59a86']},
 {n:'Nordkar Blaue Stunde',t:'Shell, boxy, Kontrastzipps',j:4,m:0,A:'#1c2f5e',B:'#1c2f5e',P:'#141a2a',C:'#d6ff3e',T:'#0b0f1a',H:['#141a2a','#d6ff3e'],F:['#0f1424','#5f79b8']},
 {n:'Nordkar Gams',t:'Daunenjacke, boxy, gesteppt',m:5,A:'#c7a87a',B:'#a98757',P:'#4b3a2c',C:'#2a2019',T:'#2a2019',H:['#8a5a30','#c7a87a'],F:['#4b3a2c','#c7a87a']},
 {n:'Nordkar Latz',t:'Latzhose über Fleecehoody',m:6,A:'#ddd6c6',B:'#ddd6c6',P:'#1f5b57',C:'#f2a13a',T:'#1a2a2a',H:['#1a2a2a','#1f5b57'],F:['#1a2a2a','#ddd6c6']},
 {n:'Nordkar Höhenlinie',t:'Shell mit Kartendruck',m:4,A:'#e9ecee',B:'#5b84ad',P:'#3f5f80',C:'#e2572c',T:'#22303f',H:['#22303f','#e9ecee'],F:['#e2572c','#f3e3cf']},
 {n:'Nordkar 1992',t:'Anorak, Farbblöcke wie früher',m:2,A:'#5a2f8a',B:'#19a7a0',D:'#f2559a',P:'#22242e',C:'#ffe04a',T:'#1b1530',H:['#19a7a0','#f2559a'],F:['#f2559a','#ffe04a']},
 /* ab hier nur im Sportgeschaeft: p Preis in Euro, wo Orte (A St. Anton, L Lech, Z Zuers). Neue Teile immer hinten anfuegen */
 {n:'Nordkar Enzian',t:'Shell, Schulter abgesetzt',p:590,wo:'A',m:1,A:'#2b46b8',B:'#e9ecf4',P:'#1b2148',C:'#ff7a3c',T:'#10142a',H:['#1b2148','#2b46b8'],F:['#e9ecf4','#2b46b8']},
 {n:'Nordkar Firn',t:'Shell, oversized, ganz in Weiß',p:640,wo:'L',m:3,A:'#f1f0ec',B:'#d5dbe2',P:'#e6e4de',C:'#c8202b',T:'#30353d',H:['#30353d','#f1f0ec'],F:['#c8202b','#f1f0ec']},
 {n:'Nordkar Gletscher',t:'Daunenjacke, boxy, gesteppt',p:790,wo:'L',m:5,A:'#7fb6cf',B:'#4d87a6',P:'#22303f',C:'#f4f8fb',T:'#1a2430',H:['#22303f','#7fb6cf'],F:['#22303f','#cfe6f0']},
 {n:'Nordkar Preiselbeere',t:'Latzhose über Fleecehoody',p:520,wo:'A',m:6,A:'#e8c9c2',B:'#e8c9c2',P:'#8c1f36',C:'#f3e2b0',T:'#3a121c',H:['#3a121c','#8c1f36'],F:['#8c1f36','#e8c9c2']},
 {n:'Nordkar 1986',t:'Anorak, Farbblöcke wie früher',p:560,wo:'A',m:2,A:'#0f9d8a',B:'#f4c61e',D:'#e2392f',P:'#1f2a5a',C:'#ffffff',T:'#141c3c',H:['#1f2a5a','#f4c61e'],F:['#e2392f','#f4c61e']},
 {n:'Nordkar Nachtschicht',t:'Shell, oversized, schwarz mit Orange',j:3,p:680,wo:'Z',m:0,A:'#17191d',B:'#17191d',P:'#101215',C:'#ff6a1a',T:'#0a0b0d',H:['#101215','#ff6a1a'],F:['#17191d','#ff6a1a']},
 {n:'Nordkar Lärchengold',t:'Daunenjacke, boxy, gesteppt',p:760,wo:'L',m:5,A:'#d99a1f',B:'#a86c12',P:'#2f3a2a',C:'#1d2119',T:'#1d2119',H:['#6b4a22','#d99a1f'],F:['#2f3a2a','#e6c06a']},
 {n:'Nordkar Seekarte',t:'Shell mit Kartendruck',p:720,wo:'Z',m:4,A:'#1d5a66',B:'#8fd0c4',P:'#12343c',C:'#ffd34d',T:'#0c2126',H:['#0c2126','#8fd0c4'],F:['#ffd34d','#1d5a66']},
 {n:'Nordkar Zielschuss',t:'Anorak wie im Rennsport von früher',p:540,wo:'A',m:2,A:'#c8202b',B:'#f4f1ea',D:'#1f2f6b',P:'#1a1f33',C:'#f4c61e',T:'#141826',H:['#1a1f33','#c8202b'],F:['#1f2f6b','#f4f1ea']},
 {n:'Nordkar Champagner',t:'Daunenjacke, boxy, seidig glänzend',p:940,wo:'L',m:5,A:'#dcc9a3',B:'#c4ab7c',P:'#f0ebe0',C:'#8a6a35',T:'#3b2f20',H:['#f0ebe0','#c4ab7c'],F:['#8a6a35','#f0ebe0']},
 {n:'Nordkar Tannengrün',t:'Shell, tailliert, Schulter abgesetzt',j:1,p:820,wo:'L',m:1,A:'#1f4a3a',B:'#16352a',P:'#e9e2d2',C:'#c99a2e',T:'#0f221b',H:['#6b4a2a','#1f4a3a'],F:['#c99a2e','#1f4a3a']},
 {n:'Nordkar Lawine',t:'Shell, oversized, Signalfarbe',p:690,wo:'Z',m:3,A:'#ff5a1c',B:'#2a2e34',P:'#3a4048',C:'#d6ff3e',T:'#15181c',H:['#15181c','#ff5a1c'],F:['#d6ff3e','#2a2e34']},
 {n:'Nordkar Graphit',t:'Shell, boxy, mit Kartendruck',j:4,p:730,wo:'Z',m:4,A:'#3b4149',B:'#7d8792',P:'#1f2328',C:'#35d0c0',T:'#101215',H:['#1f2328','#35d0c0'],F:['#35d0c0','#1f2328']},
 {n:'Nordkar Holzfäller',t:'Wollhemdjacke, kariert',j:4,p:430,wo:'A',m:8,A:'#b3282d',B:'#1d1b1c',P:'#3a3026',C:'#e9d9b8',T:'#17120f',H:['#8a5a30','#3a3026'],F:['#1d1b1c','#e9d9b8']},
 {n:'Nordkar Renntag 1974',t:'Shell, tailliert, Bruststreifen',j:1,p:580,wo:'A',m:7,A:'#f4f1ea',B:'#1f3f8a',D:'#c8202b',P:'#1f3f8a',C:'#c8202b',T:'#141826',H:['#1f3f8a','#f4f1ea'],F:['#c8202b','#f4f1ea']},
 {n:'Nordkar Sonnenrost',t:'Shell, boxy, Bruststreifen',j:4,p:560,wo:'A',m:7,A:'#8a4a26',B:'#e8a33a',D:'#f0dcb4',P:'#2c2622',C:'#f0dcb4',T:'#1d1713',H:['#5a3420','#e8a33a'],F:['#e8a33a','#5a3420']},
 {n:'Nordkar Almwiese',t:'Latzhose über Fleecehoody',p:490,wo:'A',m:6,A:'#e4ddc8',B:'#e4ddc8',P:'#4e6a35',C:'#f0c93a',T:'#22301a',H:['#6b4a2a','#4e6a35'],F:['#4e6a35','#f0c93a']},
 {n:'Nordkar Karo Marine',t:'Wollhemdjacke, kariert',j:2,p:450,wo:'A',m:8,A:'#2b4a78',B:'#142036',P:'#c9b48c',C:'#f0dcb4',T:'#0f1626',H:['#142036','#c9b48c'],F:['#142036','#8fc0dc']},
 {n:'Nordkar Perlmutt',t:'Steppjacke mit Rauten, tailliert',j:1,p:980,wo:'L',m:9,A:'#efe6dc',B:'#c9a98a',P:'#efe6dc',C:'#c9a03a',T:'#5a4128',H:['#efe6dc','#c9a98a'],F:['#c9a03a','#efe6dc']},
 {n:'Nordkar Mitternacht',t:'Steppjacke mit Rauten, tailliert',j:1,p:960,wo:'L',m:9,A:'#1b2440',B:'#1b2440',P:'#f1f0ec',C:'#c9a03a',T:'#0d1222',H:['#1b2440','#c9a03a'],F:['#f1f0ec','#1b2440']},
 {n:'Nordkar Altrosa',t:'Shell, Verlauf in Rosé',j:1,p:870,wo:'L',m:10,A:'#e8bfb8',B:'#8a3f56',P:'#3a2530',C:'#f3e2d0',T:'#2a1820',H:['#3a2530','#e8bfb8'],F:['#8a3f56','#f3e2d0']},
 {n:'Nordkar Salbei',t:'Daunenjacke, boxy, gesteppt',p:830,wo:'L',m:5,A:'#a9b79a',B:'#83936f',P:'#ece3cf',C:'#5a4128',T:'#2f3426',H:['#ece3cf','#83936f'],F:['#5a4128','#ece3cf']},
 {n:'Nordkar Bordeaux',t:'Shell, oversized, zweifarbig',p:790,wo:'L',m:3,A:'#6a1f30',B:'#f1e7d6',P:'#1d1a1c',C:'#c9a03a',T:'#1d0c12',H:['#1d1a1c','#6a1f30'],F:['#f1e7d6','#6a1f30']},
 {n:'Nordkar Polarlicht',t:'Shell, oversized, Verlauf',j:3,p:740,wo:'Z',m:10,A:'#35d0a0',B:'#3a2a86',P:'#14162a',C:'#d6ff3e',T:'#0c0e1c',H:['#14162a','#35d0a0'],F:['#3a2a86','#35d0a0']},
 {n:'Nordkar Lavastrom',t:'Shell, oversized, Verlauf',j:3,p:750,wo:'Z',m:10,A:'#ff7a1c',B:'#2a0f14',P:'#17191d',C:'#ffd34d',T:'#0e0a0b',H:['#17191d','#ff7a1c'],F:['#2a0f14','#ff7a1c']},
 {n:'Nordkar Schnittkante',t:'Shell, boxy, Bruststreifen',j:4,p:670,wo:'Z',m:7,A:'#e9ebec',B:'#17191d',D:'#ff5a1c',P:'#17191d',C:'#ff5a1c',T:'#101215',H:['#17191d','#ff5a1c'],F:['#17191d','#e9ebec']},
 {n:'Nordkar Eisbruch',t:'Shell mit Kartendruck, oversized',j:3,p:760,wo:'Z',m:4,A:'#dfeef5',B:'#2f9fc4',P:'#1d3a4a',C:'#ff5a1c',T:'#14242e',H:['#1d3a4a','#2f9fc4'],F:['#ff5a1c','#dfeef5']},
 {n:'Nordkar Moosfels',t:'Anorak, Farbblöcke',p:630,wo:'Z',m:2,A:'#4a5238',B:'#a7adb3',D:'#d6ff3e',P:'#23272d',C:'#d6ff3e',T:'#15181c',H:['#23272d','#d6ff3e'],F:['#4a5238','#d6ff3e']},
 /* Kostuem: satz bringt Kopf und Hufe mit, der Schweif haengt am Becken (EINHORN) */
 {n:'Kostüm Einhorn',t:'Plüsch mit Schweif, samt Kopf und Hufen',satz:1,j:3,p:290,wo:'A',m:11,A:'#f4f1f2',B:'#f7b9d0',P:'#f4f1f2',C:'#e6b93f',T:'#f09cbd',H:['#ef8fb4','#f7c6d8'],F:['#f7b9d0','#ffffff']}];
/* Handschuhe: b Bund (k Strick, s lange Stulpe), m 1 Faeustling, 2 Dreifinger, k Schutz auf den Knoecheln. Formen in ware.js. Der erste nimmt die Farben des Outfits */
const handschuh=[{n:'Wie Outfit',t:'schlicht, in den Farben des Outfits',r:.8},
 {n:'Pratze Loden',t:'Fäustling, Wolle und Leder',p:79,wo:'A',b:'k',m:1,Ha:'#2f4a3a',Hb:'#ece6da',Hc:'#24382c',Hd:'#c9a35a',r:.95},
 {n:'Pratze Fuhrmann',t:'Leder, Strickbund',p:69,wo:'A',b:'k',Ha:'#b9722e',Hb:'#c98a44',Hc:'#3a2a1c',Hd:'#3a2a1c',r:.6},
 {n:'Pratze Torlauf',t:'Finger, Schutz auf den Knöcheln',p:99,wo:'A',k:1,Ha:'#c8202b',Hb:'#17191d',Hc:'#17191d',Hd:'#f4f1ea',r:.55},
 {n:'Pratze Schaffell',t:'Fäustling, helles Leder',p:89,wo:'A',b:'k',m:1,Ha:'#d9c3a0',Hb:'#b98a55',Hc:'#f1e9da',Hd:'#6b4a2a',r:.85},
 {n:'Pratze Föhnsturm',t:'lange Stulpe mit Riemen',p:109,wo:'A',b:'s',Ha:'#d9a441',Hb:'#c98a2e',Hc:'#6d747c',Hd:'#23262b',r:.75},
 {n:'Pratze Enzian',t:'lange Stulpe mit Riemen',p:109,wo:'A',b:'s',Ha:'#1f3f8a',Hb:'#f4f1ea',Hc:'#1f3f8a',Hd:'#c8202b',r:.7},
 {n:'Pratze Cognac',t:'feines Leder, Strickbund',p:189,wo:'L',b:'k',Ha:'#a85a24',Hb:'#a85a24',Hc:'#5a2f14',Hd:'#5a2f14',r:.42},
 {n:'Pratze Elfenbein',t:'Leder mit gelben Rippen',p:199,wo:'L',b:'k',Ha:'#ece5d4',Hb:'#ece5d4',Hc:'#e0b03a',Hd:'#e0b03a',r:.45},
 {n:'Pratze Nachtblau',t:'lange Stulpe, weiße Finger innen',p:219,wo:'L',b:'s',Ha:'#1b2848',Hb:'#f1efe8',Hc:'#1b2848',Hd:'#c9a03a',r:.6},
 {n:'Pratze Schwarzer Faden',t:'Fäustling, glattes Leder',p:229,wo:'L',b:'s',m:1,Ha:'#1a1a1c',Hb:'#2a2523',Hc:'#1a1a1c',Hd:'#c9a03a',r:.38},
 {n:'Pratze Rosenholz',t:'Fäustling, Strickbund',p:179,wo:'L',b:'k',m:1,Ha:'#d3a39c',Hb:'#f1e6e0',Hc:'#f1e6e0',Hd:'#8a3f56',r:.6},
 {n:'Pratze Kitz',t:'lange Stulpe, sandfarben',p:209,wo:'L',b:'s',Ha:'#d8c6ae',Hb:'#c4ab8c',Hc:'#d8c6ae',Hd:'#7a5a3a',r:.65},
 {n:'Pratze Dreizack',t:'Dreifinger, lange Stulpe',p:139,wo:'Z',b:'s',m:2,Ha:'#23272d',Hb:'#ff6a1a',Hc:'#23272d',Hd:'#ff6a1a',r:.75},
 {n:'Pratze Spurgerät',t:'Fäustling für tiefe Kälte',p:149,wo:'Z',b:'s',m:1,Ha:'#ff5a1c',Hb:'#17191d',Hc:'#3b4149',Hd:'#d6ff3e',r:.75},
 {n:'Pratze Kante',t:'Finger, Schutz auf den Knöcheln',p:119,wo:'Z',k:1,Ha:'#17191d',Hb:'#3b4149',Hc:'#17191d',Hd:'#35d0c0',r:.7},
 {n:'Pratze Aufstieg',t:'dünn, für die Tour',p:59,wo:'Z',b:'k',Ha:'#5d6a74',Hb:'#17191d',Hc:'#17191d',Hd:'#17191d',r:.9},
 {n:'Pratze Lawinenhund',t:'Dreifinger, Strickbund',p:129,wo:'Z',b:'k',m:2,Ha:'#6f7a45',Hb:'#c9b878',Hc:'#23272d',Hd:'#23272d',r:.8},
 {n:'Pratze Neonrinne',t:'lange Stulpe mit Riemen',p:129,wo:'Z',b:'s',k:1,Ha:'#d6ff3e',Hb:'#17191d',Hc:'#17191d',Hd:'#ff5a1c',r:.65},
 {n:'Kostüm Hufe',t:'Fäustling, rosa mit Plüschbund',p:39,wo:'A',b:'k',m:1,kost:1,Ha:'#ef8fb4',Hb:'#f7c6d8',Hc:'#f8f5f5',Hd:'#e6b93f',r:.6}];
const helm=[
 {n:'Gupf Grat, Kalk',t:'mit Schirm',f:'F',a:'#e9e4d8',o:'#1b1e23',r:.62},{n:'Gupf Grat, Moos',t:'mit Schirm, zweifarbig',f:'F',a:'#59643f',b:'#2e3424',o:'#1b1e23',r:.75},{n:'Gupf Grat, Rost',t:'mit Schirm und Kamera',f:'F',a:'#b5552b',b:'#e6d6bd',o:'#241a16',r:.6,cam:1},
 {n:'Gupf Schale, Schwarz',t:'glatt, matt',f:'R',a:'#1a1c20',o:'#2c2f35',r:.7},{n:'Gupf Schale, Eisblau',t:'glatt, glänzend',f:'R',a:'#8fb9d6',o:'#1f2a35',r:.22},{n:'Gupf Schale, Signal',t:'glatt, mit Kamera',f:'R',a:'#f26a1b',o:'#1b1e23',r:.4,cam:1},
 {n:'Gupf Grat, Enzian',t:'mit Schirm, zweifarbig',p:189,wo:'A',f:'F',a:'#2b46b8',b:'#e9ecf4',o:'#141a30',r:.5},{n:'Gupf Schale, Gold',t:'glatt, glänzend',p:219,wo:'L',f:'R',a:'#c99a2e',o:'#241d10',r:.18},{n:'Gupf Schale, Himbeer',t:'glatt, matt',p:149,wo:'A',f:'R',a:'#c22a5c',o:'#2a0f18',r:.7},{n:'Gupf Grat, Firn',t:'mit Schirm und Kamera',p:229,wo:'Z',f:'F',a:'#f3f4f5',b:'#cfd6dd',o:'#23272d',r:.35,cam:1},
 {n:'Gupf Schale, Rennrot',t:'glatt, glänzend',p:169,wo:'A',f:'R',a:'#c8202b',o:'#f4f1ea',r:.25},{n:'Gupf Schale, Elfenbein',t:'glatt, seidig',p:249,wo:'L',f:'R',a:'#ece3cf',o:'#5a4128',r:.3},{n:'Gupf Grat, Schiefer',t:'mit Schirm, zweifarbig',p:199,wo:'Z',f:'F',a:'#444b54',b:'#23272d',o:'#101215',r:.8},
 /* weitere Formen aus ware.js; v, v2 Farben des Visiers, dann ohne Brille */
 {n:'Gupf Karo, Alpenblau',t:'viele kleine Fenster, matt',p:159,wo:'A',f:'K',a:'#4f7d9c',o:'#16181c',r:.62},
 {n:'Gupf Karo, Pechschwarz',t:'viele kleine Fenster, glänzend',p:169,wo:'A',f:'K',a:'#17181b',o:'#8f1f22',r:.2},
 {n:'Gupf Schwinge, Koralle',t:'schräge Schlitze wie Federn',p:179,wo:'A',f:'W',a:'#e2513f',o:'#1b1e23',r:.55},
 {n:'Gupf Schwinge, Schneeweiß',t:'schräge Schlitze wie Federn',p:179,wo:'A',f:'W',a:'#f1f2f2',o:'#5a626c',r:.4},
 {n:'Gupf Sturzhaube 1956',t:'Leder, genähte Wülste',p:210,wo:'A',f:'O',a:'#7a4526',o:'#2c1a10',r:.62},
 {n:'Gupf Sturzhaube, Schwarz',t:'Leder, genähte Wülste',p:210,wo:'A',f:'O',a:'#26221f',o:'#0f0d0c',r:.55},
 {n:'Gupf Visier, Bergsee',t:'mit Visier in Bernstein',p:249,wo:'A',f:'V',a:'#2f7fc4',o:'#16181c',r:.3,v:'#c07a18',v2:'#f0b84a'},
 {n:'Gupf Kuppel, Salbei',t:'fein gelochte Kappe',p:269,wo:'L',f:'L',a:'#a7b096',b:'#a7b096',o:'#3a3f34',r:.7},
 {n:'Gupf Kuppel, Marille',t:'fein gelochte Kappe, zweifarbig',p:269,wo:'L',f:'L',a:'#f0dcc0',b:'#e8c39c',o:'#5a4128',r:.6},
 {n:'Gupf Rippe, Perlgrau',t:'helle Platte mit Querschlitzen',p:239,wo:'L',f:'B',a:'#a9adb2',b:'#eceae4',o:'#33373d',r:.55},
 {n:'Gupf Rippe, Mitternacht',t:'Goldplatte mit Querschlitzen',p:289,wo:'L',f:'B',a:'#1b2440',b:'#c9a03a',o:'#0f1424',r:.3},
 {n:'Gupf Visier, Champagner',t:'mit Visier in Gold',p:349,wo:'L',f:'V',a:'#dccba8',o:'#5a4128',r:.28,v:'#a8741c',v2:'#f4d58a'},
 {n:'Gupf Visier, Rosé',t:'gelochte Kappe, Visier in Rosa',p:359,wo:'L',f:'L',a:'#f1e6e0',b:'#e3b9b4',o:'#6a4a48',r:.45,v:'#b84a78',v2:'#f4b0b8'},
 {n:'Gupf Visier, Schwarz',t:'mit dunklem Visier',p:329,wo:'L',f:'V',a:'#17181b',o:'#0c0d0f',r:.22,v:'#2a2e36',v2:'#7d8792'},
 {n:'Gupf Tropfen, Anthrazit',t:'Öffnungen wie Tropfen',p:189,wo:'Z',f:'T',a:'#3b3f45',o:'#101215',r:.8},
 {n:'Gupf Tropfen, Signal',t:'Öffnungen wie Tropfen',p:189,wo:'Z',f:'T',a:'#ff5a1c',o:'#15181c',r:.6},
 {n:'Gupf Spalte, Schiefer',t:'leicht, lange Schlitze, für Touren',p:199,wo:'Z',f:'S',a:'#5d6a74',o:'#15181c',r:.65},
 {n:'Gupf Spalte, Sand',t:'leicht, lange Schlitze, für Touren',p:199,wo:'Z',f:'S',a:'#c9b878',o:'#23262b',r:.65},
 {n:'Gupf Rinne, Karbon',t:'Vollhelm mit Kinnbügel',p:379,wo:'Z',f:'E',a:'#202328',o:'#0c0d0f',r:.35},
 {n:'Gupf Rinne, Eisgrün',t:'Vollhelm mit Kinnbügel',p:379,wo:'Z',f:'E',a:'#7fc7b4',o:'#15181c',r:.5},
 {n:'Gupf Park, Beton',t:'rund und tief, runde Löcher',p:129,wo:'Z',f:'P',a:'#9aa0a6',o:'#1b1e23',r:.85},
 {n:'Gupf Park, Neon',t:'rund und tief, runde Löcher',p:129,wo:'Z',f:'P',a:'#d6ff3e',o:'#17191d',r:.6},
 {n:'Gupf Visier, Nordlicht',t:'viele Fenster, Visier in Grün',p:319,wo:'Z',f:'K',a:'#4a5145',o:'#15181c',r:.7,v:'#128a4a',v2:'#6ef0c0'},
 {n:'Kostüm Einhornkopf',t:'Plüsch über dem Helm, Horn und bunte Mähne',p:120,wo:'A',f:'U',kost:1,a:'#f6f3f4',o:'#f4b3cb',b:'#e6b93f',r:.95}];
/* Was zu einem Kostuem dazugehoert. satz(W,vor): Kopf und Hufe anziehen, beim Wechsel auf ein anderes Outfit kommen die alten Teile zurueck */
const SATZ={helm:helm.findIndex(x=>x.f=='U'),handschuh:handschuh.findIndex(x=>x.kost)},SALT={},satz=(W,vor)=>{const an=outfit[W.outfit].satz,war=outfit[vor]?.satz;for(const k in SATZ){if(an){if(W[k]!=SATZ[k]){SALT[k]=W[k];W[k]=SATZ[k]}}else if(war&&W[k]==SATZ[k])W[k]=SALT[k]??0}return W};
const brille=[
 {n:'Föhnblick Feuer',t:'Rot verspiegelt',g:'#ff5a1f',g2:'#ffc23a',r:'#15181d',b:'#15181d',s:'#f4f1ea'},{n:'Föhnblick Eis',t:'Blau verspiegelt',g:'#1f7dff',g2:'#58e6e0',r:'#eef0f2',b:'#eef0f2',s:'#1d3f77'},
 {n:'Föhnblick Gold',t:'Gold, viel Sonne',g:'#e0a526',g2:'#fff0a0',r:'#15181d',b:'#4a3a18',s:'#ffd873'},{n:'Föhnblick Nordlicht',t:'Grün und Violett',g:'#1fd08a',g2:'#a05cff',r:'#22252b',b:'#5b2f8c',s:'#8ff0c4'},
 {n:'Föhnblick Rosé',t:'helles Glas, flaches Licht',g:'#ff8aa8',g2:'#ffd9c9',r:'#f0e6df',b:'#e78a9e',s:'#ffffff'},{n:'Föhnblick Nacht',t:'schwarz, kaum verspiegelt',g:'#2a2f3a',g2:'#5a6478',r:'#0e1013',b:'#0e1013',s:'#9aa3b2'},
 {n:'Föhnblick Türkis',t:'Türkis verspiegelt',p:149,wo:'A',g:'#12b5b0',g2:'#b8ffe0',r:'#f3f4f5',b:'#12343c',s:'#b8ffe0'},{n:'Föhnblick Himbeer',t:'Pink verspiegelt',p:149,wo:'L',g:'#e01e6a',g2:'#ff9a5a',r:'#2a0f18',b:'#c22a5c',s:'#ffe0ea'},{n:'Föhnblick Weitwinkel',t:'Kupfer, für jedes Wetter',p:189,wo:'Z',g:'#c4622a',g2:'#ffd9a0',r:'#15181d',b:'#1d2a3a',s:'#ff7a3c'},
 {n:'Föhnblick Kirsche',t:'Rot verspiegelt, weißes Band',p:139,wo:'A',g:'#d0182c',g2:'#ff9a6a',r:'#f4f1ea',b:'#f4f1ea',s:'#c8202b'},{n:'Föhnblick Champagner',t:'zartes Gold',p:219,wo:'L',g:'#c9a35a',g2:'#fff2d0',r:'#ece3cf',b:'#5a4128',s:'#ece3cf'},{n:'Föhnblick Polar',t:'Eisblau, für tiefen Schnee',p:179,wo:'Z',g:'#3aa0c8',g2:'#d8fbff',r:'#15181d',b:'#15181d',s:'#35d0c0'}];
const rucksack=[
 {n:'Ohne',t:'nur für kurze Runden'},
 {n:'Zwölfer Air 22 E',t:'Airbag, elektrisch, 22 Liter',l:22,air:1,a:'#d9552b',b:'#1b1e23',c:'#f4f1ea'},{n:'Zwölfer Air 22 E, Nacht',t:'Airbag, elektrisch, 22 Liter',l:22,air:1,a:'#22262e',b:'#111317',c:'#d6ff3e'},
 {n:'Zwölfer Air 32 Tour',t:'Airbag, mit Schaufel, Sonde, Pickel',l:32,air:1,tour:1,a:'#2f6f8f',b:'#1b2530',c:'#ffb52e'},{n:'Zwölfer Air 32, Moos',t:'Airbag, mit Schaufel, Sonde, Pickel',l:32,air:1,tour:1,a:'#626b45',b:'#22251c',c:'#f08a3c'},
 {n:'Zwölfer Zustieg 16',t:'leicht, ohne Airbag',l:16,a:'#d8c9a8',b:'#3b3226',c:'#b5552b'},
 {n:'Zwölfer Air 22 E, Enzian',t:'Airbag, elektrisch, 22 Liter',p:890,wo:'Z',l:22,air:1,a:'#2b46b8',b:'#141a30',c:'#ffffff'},{n:'Zwölfer Air 32, Firn',t:'Airbag, mit Schaufel, Sonde, Pickel',p:980,wo:'Z',l:32,air:1,tour:1,a:'#e9ebec',b:'#2b3038',c:'#c8202b'},{n:'Zwölfer Zustieg 16, Nacht',t:'leicht, ohne Airbag',p:149,wo:'A',l:16,a:'#1b1e23',b:'#0f1114',c:'#ff6a1a'},
 {n:'Zwölfer Zustieg 16, Cognac',t:'leicht, wie aus Leder',p:289,wo:'L',l:16,a:'#8a5530',b:'#3b2616',c:'#e6c98a'},{n:'Zwölfer Air 32, Lawine',t:'Airbag, mit Schaufel, Sonde, Pickel',p:960,wo:'Z',l:32,air:1,tour:1,a:'#ff5a1c',b:'#23272d',c:'#d6ff3e'}];
/* Ski: vier Formen. L Laenge, a b c Schaufel, Mitte, Ende in mm, sp Aufbiegung der Spitze, rv rh Rocker vorne und hinten (0 bis 100), wp breiteste Stelle vor der Spitze,
   en Ende: 0 gerade abgeschnitten, 1 leicht aufgebogen, 2 Twintip. f: kleine Unterschiede beim Fahren */
const ski=[
 {n:'Harsch Direkt 102',t:'gerades Ende, ruhig und direkt',L:1.84,a:133,b:102,c:121,sp:.06,rv:22,rh:0,wp:.13,en:0,f:{R:15,wend:.98,ruhe:120,sink:.88}},
 {n:'Harsch Linie 108',t:'gerades Ende, für alles abseits',L:1.88,a:138,b:108,c:126,sp:.07,rv:40,rh:5,wp:.17,en:0,f:{R:13.5,wend:1,ruhe:114,sink:.8}},
 {n:'Harsch Tief 116',t:'breit, Ende leicht aufgebogen',L:1.9,a:142,b:116,c:131,sp:.08,rv:64,rh:22,wp:.24,en:1,f:{R:14,wend:1,ruhe:110,sink:.7}},
 {n:'Harsch Spiel 106',t:'Twintip, verspielt',L:1.82,a:136,b:106,c:130,sp:.085,rv:54,rh:35,wp:.17,en:2,f:{R:11.5,wend:1.08,ruhe:102,sink:.8}},
 {n:'Harsch Kante 96',t:'schmal, griffig auf hartem Schnee',p:690,wo:'A',L:1.8,a:131,b:96,c:117,sp:.055,rv:14,rh:0,wp:.12,en:0,f:{R:13.5,wend:1.05,ruhe:118,sink:.95}},
 {n:'Harsch Wolke 124',t:'sehr breit, nur für Tiefschnee',p:890,wo:'Z',L:1.92,a:147,b:124,c:137,sp:.09,rv:78,rh:40,wp:.27,en:1,f:{R:15.5,wend:.97,ruhe:108,sink:.6}},
 {n:'Harsch Zirkus 100',t:'Twintip, leicht für Drehungen',p:740,wo:'A',L:1.76,a:130,b:100,c:125,sp:.085,rv:46,rh:42,wp:.16,en:2,f:{R:10.8,wend:1.14,ruhe:99,sink:.86}},
 {n:'Harsch Samt 90',t:'edler Pistenski, läuft wie auf Schienen',p:980,wo:'L',L:1.74,a:130,b:90,c:113,sp:.05,rv:10,rh:0,wp:.11,en:0,f:{R:12.5,wend:1.1,ruhe:117,sink:1}},
 {n:'Harsch Rinne 112',t:'für steile Rinnen, breit und direkt',p:840,wo:'Z',L:1.86,a:139,b:112,c:127,sp:.075,rv:48,rh:10,wp:.19,en:0,f:{R:14,wend:1.02,ruhe:118,sink:.76}}];
/* Eigene Masse je Modell: l Laenge in cm, b Breite unter der Bindung in mm, v und h Rocker vorne und hinten. Schaufel und Ende wachsen mit der Mitte mit */
const SKIREG=[['l','Länge',160,205,' cm'],['b','Breite',85,130,' mm'],['v','Rocker vorne',0,100,' %'],['h','Rocker hinten',0,100,' %']];
const werk=i=>({l:Math.round(ski[i].L*100),b:ski[i].b,v:ski[i].rv,h:ski[i].rh}),skiMass=w=>({...werk(w.ski),...w.m?.[w.ski]});
const skiVon=(w,i=w.ski)=>{const S=ski[i],m={...werk(i),...w.m?.[i]},d=m.b-S.b;return{...S,L:m.l/100,a:S.a+d*.85,b:m.b,c:S.c+d*.9,rv:m.v,rh:m.h}};
/* Fahrwerte dazu: das Modell gibt den Charakter vor, die Abweichung davon veraendert ihn.
   Laenger: ruhiger, traegt besser, dreht traeger. Breiter: schwimmt auf, kantet langsamer um, haelt am harten Schnee weniger.
   Mehr Rocker: verspielt, dreht leicht an, die Schaufel schwimmt auf, dafuer flattert er frueher und hat weniger Kante */
const skiWerte=w=>{const S=ski[w.ski],m=skiMass(w),l=(m.l/100-S.L)*10,b=(m.b-S.b)/10,v=(m.v-S.rv)/100,h=(m.h-S.rh)/100,g=(x,a,b)=>Math.max(a,Math.min(b,x)),f=S.f;
 return{R:f.R*g(1+.13*l+.04*b-.2*v-.12*h,.6,1.6),wend:f.wend*g(1-.09*l-.06*b+.16*v+.12*h,.62,1.4),ruhe:f.ruhe*g(1+.085*l+.01*b-.2*v-.12*h,.6,1.35),sink:f.sink*g(1-.09*l-.13*b-.38*v+.06*h,.4,1.6),
  griff:g(1.02+.03*l-.05*(m.b-108)/10-.12*(m.v-40)/100-.1*h,.72,1.14),loes:g(1-.09*l+.3*v+.4*h,.65,1.5),dreh:g(1-.07*l-.015*b,.82,1.2),tief:1.15*g(1-.05*l-.07*b-.2*v,.65,1.4),land:13*g(1+.05*l+.03*b-.12*h,.8,1.2)}};
const dekor=[
 {n:'Pur',d:'pur',a:'#26332d',b:'#3a4a42',c:'#e6dcc3',s1:'#26332d',s2:'#e6dcc3'},{n:'Linie',d:'linie',a:'#ece7dc',b:'#b23a2a',c:'#22252a',s1:'#ece7dc',s2:'#b23a2a'},{n:'Holz',d:'holz',a:'#b98a55',b:'#3a2413',c:'#f1e4cc',s1:'#c9a06a',s2:'#1b1e23'},
 {n:'Kontur',d:'topo',a:'#17605a',b:'#a9d6cb',c:'#e0b04a',s1:'#e9e4d8',s2:'#17605a'},{n:'Dämmerung',d:'berge',a:'#2b1f55',b:'#d9643f',c:'#ffd9a0',s1:'#d9643f',s2:'#2b1f55'},{n:'Streifen',d:'neon',a:'#14161b',b:'#c9e84a',c:'#e0508f',s1:'#c9e84a',s2:'#14161b'},
 {n:'Enzian',p:79,wo:'A',d:'linie',a:'#2b46b8',b:'#ffffff',c:'#ff7a3c',s1:'#2b46b8',s2:'#ffffff'},{n:'Gletscher',p:79,wo:'L',d:'topo',a:'#cfe6f0',b:'#2f7fa6',c:'#e2392f',s1:'#2f7fa6',s2:'#cfe6f0'},{n:'Alpenglühen',p:99,wo:'Z',d:'berge',a:'#3a0f2e',b:'#ff7a5a',c:'#fff0c4',s1:'#ff7a5a',s2:'#3a0f2e'},
 {n:'Rennstreifen',p:79,wo:'A',d:'neon',a:'#f4f1ea',b:'#c8202b',c:'#1f2f6b',s1:'#c8202b',s2:'#f4f1ea'},{n:'Nussholz',p:149,wo:'L',d:'holz',a:'#7a4a28',b:'#e6c98a',c:'#e6c98a',s1:'#7a4a28',s2:'#e6c98a'},{n:'Beton',p:89,wo:'Z',d:'pur',a:'#7d8187',b:'#4a4f55',c:'#ff6a1a',s1:'#4a4f55',s2:'#ff6a1a'}];
const laenge=[{n:'S, 42 cm',k:.92},{n:'M, 46 cm',k:1},{n:'L, 50 cm',k:1.08}];
/* Zweite Reihe je Bereich und die Teile, die man einzeln einfaerben kann */
const tuch=[{n:'Unten, Gesicht frei'},{n:'Über Mund und Nase'}],/* Schnitt der Hose, die Form dazu steht in aussehen.js (hose) */hose=[{n:'Schmal'},{n:'Normal'},{n:'Baggy'}],/* Schnitt der Jacke, Formen in aussehen.js (JACKE). 0 nimmt den Schnitt, den das Modell mitbringt */jacke=[{n:'Wie Modell'},{n:'Tailliert'},{n:'Normal'},{n:'Oversized'},{n:'Boxy'},{n:'Anorak'}],ZUSATZ={outfit:{k:'jacke',n:'Jacke',l:jacke,mit:{k:'hose',n:'Hose',l:hose}},brille:{k:'tuch',n:'Halstuch',l:tuch},ski:{k:'dekor',n:'Deckblatt',l:dekor},rucksack:{k:'laenge',n:'Rückenlänge',l:laenge}};
for(const o of outfit){[o.Ha,o.Hb]=o.H;[o.Fa,o.Fb]=o.F;o.D??=o.B}
const ZONEN={outfit:x=>[['A',x.m==6?'Hoody':'Jacke'],...([1,2,3,4,7,8,10,11].includes(x.m)?[['B',{11:'Bauch',2:'Bauch',4:'Linien',7:'Streifen',8:'Karo',10:'Verlauf'}[x.m]||'Schulter']]:[]),...(x.m==2||x.m==7?[['D',x.m==7?'Streifen 2':'Brust']]:[]),['P','Hose'],['C','Zipps'],['Ha','Handschuh'],['Hb','Handfläche'],['Fa','Halstuch'],['Fb','Muster']],helm:x=>[['a','Schale'],...('FLBU'.includes(x.f)?[['b',x.f=='U'?'Horn':'Oberteil']]:[]),['o','Polster'],...(x.v?[['v','Visier']]:[])],handschuh:x=>x.Ha?[['Ha','Handrücken'],['Hb','Handfläche'],...(x.b?[['Hc','Bund']]:[]),...(x.b=='s'||x.k?[['Hd',x.k?'Schutz':'Riemen']]:[])]:[],brille:()=>[['g','Glas'],['r','Rahmen'],['b','Band'],['s','Schrift']],rucksack:x=>x.l?[['a','Stoff'],['b','Gurte'],['c','Akzent']]:[],ski:()=>[['a','Deckblatt'],['b','Muster'],['c','Schrift'],['s1','Stock oben'],['s2','Stock unten']]};
const TEILE={outfit,helm,brille,handschuh,rucksack,ski},STD={outfit:0,helm:0,brille:0,handschuh:0,rucksack:1,ski:1,dekor:0,laenge:1,tuch:0,hose:1,jacke:0},LISTE={...TEILE,dekor,laenge,tuch,hose,jacke};
/* Schnitt eines Outfits: eigener Wunsch oder der des Modells */const jackeVon=w=>{const o=outfit[w.outfit];return o.m==6?2:w.jacke||o.j||{2:5,3:3,5:4,9:4}[o.m]||2},schnitt=w=>w.hose+10*jackeVon(w)+(rucksack[w.rucksack].l?100:0)+(outfit[w.outfit].m==6?1000:0);
const pruef=w=>{const o={...STD};for(const k in STD){const x=w?.[k];if(Number.isInteger(x)&&x>=0&&x<LISTE[k].length)o[k]=x}for(let i=0;i<ski.length;i++){const q=w?.m?.[i];if(!q||typeof q!='object')continue;const z={};for(const[k,,a,b]of SKIREG)if(Number.isFinite(q[k]))z[k]=Math.max(a,Math.min(b,Math.round(q[k])));(o.m||={})[i]=z}return o};
/* Schluessel der eigenen Farben: je Modell, bei Ski je Deckblatt. farbig() liefert das Teil mit den eigenen Farben */
const FK=(k,w)=>k+(k=='ski'?w.dekor:w[k]),FARB=/^#[0-9a-f]{6}$/i;
const farbig=(k,w,F)=>{const x={...TEILE[k][w[k]],...(k=='ski'?{...dekor[w.dekor],n:ski[w.ski].n}:{})},e=F?.[FK(k,w)];for(const[z]of ZONEN[k](x)){if(k=='helm'&&z=='b')x.b??=x.a;if(e&&FARB.test(e[z]))x[z]=e[z]}if(e?.g&&k=='brille'||e?.v&&x.v){const g=x.v?'v':'g',c=new THREE.Color(x[g]),h={};c.getHSL(h);x[g+'2']='#'+c.setHSL((h.h+.09)%1,Math.min(1,h.s*1.05),Math.min(.85,h.l+.22)).getHexString()}return x};
/* ---------- Form der Ski: halbe Breite und Hoehe der Sohle an der Stelle y; dieselbe Form schneidet die Spur ---------- */
let SKIF=ski[1];
/* Schaufel: von der breitesten Stelle laeuft sie sanft zusammen und ist erst auf den letzten Zentimetern stumpf gerundet, sonst wirkt sie spitz */
const bug=(d,l)=>d>=l?1:Math.max(.012,1-(1-Math.max(0,d)/l)**2.5)**.5;
const skiAn=(S=SKIF)=>{const h=S.L*.47,v=S.L-h,k=S.L/1.88,wq=[.05,.09,.13][S.en],mi=(a,b,t)=>a+(b-a)*t,r0=mi(.5,.16,S.rv/100)*k,rh=mi(.004,.085,S.rv/100),q0=mi(.62,.2,S.rh/100)*k,qh=.06*S.rh/100;return{h,v,an(y){const e=y>0?S.a:S.c,u=y>0?Math.min(1,y/(v-S.wp)):Math.min(1,-y/(h-wq));let w=(S.b+(e-S.b)*u**1.9)/2000;
 if(y>v-S.wp){const t=Math.min(1,(y-v+S.wp)/S.wp);w*=(1-.12*t*t)*bug(v-y,.098)}else if(y<wq-h){const t=Math.min(1,(wq-h-y)/wq);w*=S.en==2?(1-.06*t*t)*bug(y+h,.092):S.en==1?1-.42*t**2.6:1-.05*t-.12*Math.max(0,(t-.72)/.28)**2}
 return[w,(y>v-.24?((y-v+.24)/.24)**2*S.sp:0)+(y>r0?((y-r0)/(v-r0))**2*rh:0)+(y<.18-h?((.18-h-y)/.18)**2*[.006,.022,.055][S.en]:0)+(y<-q0?((-q0-y)/(h-q0))**2*qh:0)]}}};
/* ---------- Schnee auf Stoff und Kunststoff ----------
   menge 0 bis 1. Klumpen aus Rauschen in der Grundhaltung, damit sie am Gewand festkleben, oben auf Kanten etwas mehr */
const RAU=`float h3_(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn_(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3_(i),h3_(i+vec3(1,0,0)),f.x),mix(h3_(i+vec3(0,1,0)),h3_(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3_(i+vec3(0,0,1)),h3_(i+vec3(1,0,1)),f.x),mix(h3_(i+vec3(0,1,1)),h3_(i+vec3(1,1,1)),f.x),f.y),f.z);}
float sd_(vec3 p,vec3 n,float m){return m*1.42-(vn_(p*11.)*.42+vn_(p*31.+7.)*.36+vn_(p*78.+3.)*.22)*1.05+n.z*.13*min(1.,m*4.)-.16;}
`;
let ART=0;
/* u: {value} Menge; o.vor zusaetzlicher Farbteil, o.haut Gewand mit vier Bereichen */
function belegt(m,u,o={}){const v0=Object.hasOwn(m,'onBeforeCompile')?m.onBeforeCompile:null;m.defines={...m.defines,['ART_'+(o.art||'x')]:1};m.onBeforeCompile=(s,re)=>{v0?.call(m,s,re);Object.assign(s.uniforms,o.u||{});if(!o.haut)s.uniforms.sk_={value:0},s.uniforms.sk_=u;
 s.vertexShader=(o.haut?'':'uniform float sk_;\n')+'varying float vs_;varying vec3 vp_,vq_;\n'+RAU+(o.vk||'')+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvp_=position;vq_=normal;'+(o.haut||'vs_=sk_;')+(o.vm||'')+'if(vs_>.01){float d_=smoothstep(0.,.45,sd_(position,normal,vs_));transformed+=normal*d_*(.004+.013*vn_(position*24.))*'+(o.dick||1).toFixed(2)+';}');
 s.fragmentShader='varying float vs_;varying vec3 vp_,vq_;float hh_=0.,sc_=0.,ro_=-1.;\n'+RAU+(o.fk||'')+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+(o.fm||'')+`if(vs_>.01){float q_=sd_(vp_,vq_,vs_);sc_=smoothstep(0.,.05+fwidth(q_),q_);float k_=vn_(vp_*95.)*.6+vn_(vp_*210.)*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.90,.94,1.)*(.9+.1*k_),sc_);hh_=mix(hh_,.004*smoothstep(0.,.5,q_)+.0032*k_,sc_);}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(ro_>=0.)roughnessFactor=ro_;roughnessFactor=mix(roughnessFactor,.95,sc_);')
  .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-sc_;')
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 a_=dFdx(-vViewPosition),b_=dFdy(-vViewPosition);vec3 r1=cross(b_,normal),r2=cross(normal,a_);float de=dot(a_,r1);vec3 g_=sign(de)*(dFdx(hh_)*r1+dFdy(hh_)*r2);vec3 n_=abs(de)*normal-g_;if(dot(n_,n_)>1e-20)normal=normalize(mix(normal,normalize(n_),.85));}`)+'';/* einzelne Punkte ohne Richtung machten kleine Loecher im Bild, die schwarz durch jede Schneewolke schienen */s.vertexShader=s.vertexShader.replace('#include <normal_vertex>','#include <normal_vertex>\n#ifndef FLAT_SHADED\nif(!(dot(transformedNormal,transformedNormal)>1e-12))vNormal=vec3(0.,0.,1.);\n#endif')};
 m.customProgramCacheKey=()=>'ausr'+(o.art||'x');return m}
/* schattig() haengt sich spaeter davor und nimmt den Text der Funktion als Schluessel; die Kennung in defines haelt die Arten auseinander */
/* ---------- Schrift und Zeichen ---------- */
const TEX={};
const flaecheT=(k,w,h,mal)=>TEX[k]||=(()=>{{const K=Object.keys(TEX).filter(x=>x!='marke');if(K.length>11){TEX[K[0]].dispose();delete TEX[K[0]]}}const c=document.createElement('canvas');c.width=w;c.height=h;mal(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t})();
const zacke=(g,x,y,s)=>{/* Zeichen: zwei Gipfel */g.beginPath();g.moveTo(x-s,y+s*.62);g.lineTo(x-s*.28,y-s*.62);g.lineTo(x+s*.1,y+s*.08);g.lineTo(x+s*.36,y-s*.28);g.lineTo(x+s,y+s*.62);g.lineTo(x+s*.5,y+s*.62);g.lineTo(x+s*.3,y+s*.2);g.lineTo(x+s*.1,y+s*.62);g.closePath();g.fill()};
const schrift=(g,t,x,y,s,w)=>{g.font=`700 ${s}px "Barlow Condensed","Arial Narrow",Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.letterSpacing=Math.round(s*.1)+'px';g.fillText(t,x,y,w)};
const marke=()=>flaecheT('marke',1024,256,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle='#fff';zacke(g,128,128,100);schrift(g,'NORDKAR',620,136,190,760)});
/* ---------- Netze zusammensetzen ---------- */
class Netz{constructor(){this.p=[];this.n=[];this.c=[]}
 /* Geometrie g einfuegen: M Lage, f Farbe */
 g(g,f,M){const q=g.index?g.toNonIndexed():g;if(M)q.applyMatrix4(M);if(!q.attributes.normal)q.computeVertexNormals();const c=new THREE.Color(f),P=q.attributes.position,N=q.attributes.normal;for(let i=0;i<P.count;i++){this.p.push(P.getX(i),P.getY(i),P.getZ(i));this.n.push(N.getX(i),N.getY(i),N.getZ(i));this.c.push(c.r,c.g,c.b)}return this}
 fertig(){const g=new THREE.BufferGeometry();for(const[n,a]of[['position',this.p],['normal',this.n],['color',this.c]])g.setAttribute(n,new THREE.Float32BufferAttribute(a,3));return g}}
const lage=(x,y,z,rx=0,ry=0,rz=0)=>new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx,ry,rz,'ZYX')).setPosition(x,y,z);
/* Kiste mit runden Kanten; form verformt die Punkte */
function kissen(w,l,h,r,n=4,form){const g=new THREE.BoxGeometry(w,l,h,n*2,n*2,n*2),p=g.attributes.position,N=g.attributes.normal,b=[w/2-r,l/2-r,h/2-r];const v=[0,0,0];for(let i=0;i<p.count;i++){const q=[p.getX(i),p.getY(i),p.getZ(i)],H=[w/2,l/2,h/2];for(let j=0;j<3;j++){/* mehr Punkte an den Rand */const u=q[j]/H[j],k=Math.abs(u)<=.999?Math.sign(u)*Math.abs(u)**.55:u;q[j]=k*H[j];v[j]=Math.max(-b[j],Math.min(b[j],q[j]))}const d=[q[0]-v[0],q[1]-v[1],q[2]-v[2]],L=Math.hypot(...d)||1;let o=[0,1,2].map(j=>v[j]+d[j]/L*r);if(form)o=form(o);p.setXYZ(i,...o);N.setXYZ(i,d[0]/L,d[1]/L,d[2]/L)}if(form){const f=g.toNonIndexed();return glatt(f)}return g}
/* Normalen ueber gleiche Punkte mitteln */
function glatt(g){g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,M=new Map(),K=[];for(let i=0;i<p.count;i++){const k=Math.round(p.getX(i)*4e3)+'_'+Math.round(p.getY(i)*4e3)+'_'+Math.round(p.getZ(i)*4e3);K.push(k);const a=M.get(k)||[0,0,0];a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i);M.set(k,a)}for(let i=0;i<p.count;i++){const a=M.get(K[i]),l=Math.hypot(...a)||1;n.setXYZ(i,a[0]/l,a[1]/l,a[2]/l)}return g}
const rohr=(P,r,n=24,k=8,zu=false)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p)),zu),n,r,k,zu);
const zyl=(r,h,n=16,r2=r)=>{const g=new THREE.CylinderGeometry(r2,r,h,n);g.rotateX(PI/2);return g};/* Achse z */
/* Strahl von innen nach aussen: weitester Treffer auf einem Netz */
function strahl(g,o,d){const p=g.attributes.position.array,I=g.index.array;let b=0,bn=null;for(let i=0;i<I.length;i+=3){const a=I[i]*3,e=I[i+1]*3,f=I[i+2]*3,ax=p[a],ay=p[a+1],az=p[a+2],ux=p[e]-ax,uy=p[e+1]-ay,uz=p[e+2]-az,vx=p[f]-ax,vy=p[f+1]-ay,vz=p[f+2]-az,qx=d[1]*vz-d[2]*vy,qy=d[2]*vx-d[0]*vz,qz=d[0]*vy-d[1]*vx,D=ux*qx+uy*qy+uz*qz;if(Math.abs(D)<1e-12)continue;const tx=o[0]-ax,ty=o[1]-ay,tz=o[2]-az,u=(tx*qx+ty*qy+tz*qz)/D;if(u<0||u>1)continue;const rx=ty*uz-tz*uy,ry=tz*ux-tx*uz,rz=tx*uy-ty*ux,v=(d[0]*rx+d[1]*ry+d[2]*rz)/D;if(v<0||u+v>1)continue;const t=(vx*rx+vy*ry+vz*rz)/D;if(t>b){b=t;bn=nrm([uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx])}}return b?{p:add(o,mul(d,b)),n:bn,t:b}:null}
/* Band um ein Netz: in der Ebene (e1, e2) um o, Winkel a0 bis a1, Breite b entlang q, hebt um d ab. uv laeuft um das Band */
function band(g,o,e1,e2,a0,a1,b,d,n=36,schraeg=0,runden=1){const q=nrm(crs(e1,e2)),T=[];/* alle Strahlen laufen quer zu q: nur Dreiecke in dieser Schicht koennen getroffen werden */{const P=g.attributes.position.array,I=g.index.array,m=dot(o,q),r=b/2+Math.abs(schraeg)+.002,S=[];const w=i=>P[i*3]*q[0]+P[i*3+1]*q[1]+P[i*3+2]*q[2]-m;for(let i=0;i<I.length;i+=3){const x=w(I[i]),y=w(I[i+1]),z=w(I[i+2]);if(x>r&&y>r&&z>r||x<-r&&y<-r&&z<-r)continue;S.push(I[i],I[i+1],I[i+2])}g={attributes:g.attributes,index:{array:S}}}for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,r=add(mul(e1,Math.cos(a)),mul(e2,Math.sin(a)));T.push([-1,0,1].map(j=>{const x=strahl(g,add(o,mul(q,j*b/2+schraeg*Math.cos(a))),r);return x?x.t:0}))}
 /* Luecken fuellen und glaetten */for(let j=0;j<3;j++){for(let i=0;i<=n;i++)if(!T[i][j])T[i][j]=T[i][1]||T[Math.max(0,i-1)][j]||T[Math.min(n,i+1)][j];for(let w=0;w<runden;w++){const c=T.map(t=>t[j]);for(let i=1;i<n;i++)T[i][j]=Math.max(c[i],(c[i-1]+c[i+1])/2)}}
 const pos=[],uv=[],idx=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n,r=add(mul(e1,Math.cos(a)),mul(e2,Math.sin(a)));[[-1,-d*.8],[-1,d],[0,d*1.1],[1,d],[1,-d*.8]].forEach(([j,h],k)=>{const p=add(add(o,mul(q,j*b/2+schraeg*Math.cos(a))),mul(r,T[i][j+1]+h));pos.push(...p);uv.push(i/n,k<2?0:k==2?.5:1)});if(i<n)for(let k=0;k<4;k++){const c=i*5+k;idx.push(c,c+5,c+1,c+1,c+5,c+6)}}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.setIndex(idx);G.computeVertexNormals();return G}
/* nur die letzte Fassung behalten, fuer Teile mit freien Farben */
const letzt={},eines=(p,k,f)=>{const a=letzt[p];if(a?.k==k)return a.g;a?.weg();const g=f(),weg=THREE.BufferGeometry.prototype.dispose.bind(g);g.dispose=()=>{};letzt[p]={k,g,weg};return g};
const fest={},merke=(k,f)=>{if(fest[k])return fest[k];const g=f();g.dispose=()=>{};return fest[k]=g};
/* ---------- Gewand ---------- */
let RUHE=null;const ruhe=()=>RUHE||=(()=>{const o=gelenke(ruheHaltung(),{feder:0}),B=knochen(o);return{o,B}})();
/* Punkt der Grundhaltung in den Rahmen eines Knochens */
const inK=(i,p)=>{const F=ruhe().B[i],d=sub(p,F[3]);return[dot(d,F[0]),dot(d,F[1]),dot(d,F[2])]};
/* Aus dem groben Netz und den Kantenmitten entsteht das feine. fein: 72000 Punkte fuer die Umkleide und den PC, grob: 21000 fuer die Fahrt am Handy */
const gewandNetze_=function*(){if(fest.gewand)return fest.gewand;const q=koerperGeo('frei'),{o,B}=ruhe(),n=q.attributes.position.count,I=q.index.array,Z=q.attributes.zone.array,SI=q.attributes.skinIndex.array,SW=q.attributes.skinWeight.array,c=auspack(STOFF.p,Uint16Array),mi=auspack(STOFF.m,Int8Array),sp=auspack(STOFF.s,Uint16Array),ssi=auspack(STOFF.si,Uint8Array),ssw=auspack(STOFF.sw,Uint8Array),ns=STOFF.W*STOFF.H;
 yield;/* Kanten in fester Reihenfolge wie in der Simulation */const m=I.length/3,K=new Float64Array(m*3);for(let i=0;i<m;i++)for(let j=0;j<3;j++){const a=I[i*3+j],b=I[i*3+(j+1)%3];K[j*m+i]=Math.min(a,b)*65536+Math.max(a,b)}const U=Float64Array.from(new Set(K)).sort(),NR=new Map();for(let i=0;i<U.length;i++)NR.set(U[i],n+i);const ne=U.length,nf=n+ne,N=nf+ns,P=new Float32Array(N*3),lies=(a,i,j)=>a[i*3+j]*STOFF.sk+STOFF.lo[j];
 yield;for(let i=0;i<n;i++)for(let j=0;j<3;j++)P[i*3+j]=lies(c,i,j);const zo=new Int8Array(N*4),si=new Uint8Array(N*4),sw=new Uint8Array(N*4);zo.set(Z);si.set(SI);sw.set(SW);for(let i=0;i<n;i++)zo[i*4+3]=-127;
 yield;const E=new Uint32Array(ne*2);for(let e=0;e<ne;e++){if(!(e&4095))yield;const a=Math.floor(U[e]/65536),b=U[e]%65536,k=n+e;E[e*2]=a;E[e*2+1]=b;for(let j=0;j<3;j++)P[k*3+j]=(P[a*3+j]+P[b*3+j])/2+mi[e*3+j]*STOFF.ms;for(let j=0;j<4;j++)zo[k*4+j]=(zo[a*4+j]+zo[b*4+j])/2;const M=[];for(const x of[a,b])for(let j=0;j<4;j++){const w=SW[x*4+j],g=SI[x*4+j];if(!w)continue;const f=M.find(y=>y[0]==g);f?f[1]+=w:M.push([g,w])}M.sort((x,y)=>y[1]-x[1]);const S=M.slice(0,4).reduce((x,y)=>x+y[1],0);for(let j=0;j<4&&j<M.length;j++){si[k*4+j]=M[j][0];sw[k*4+j]=Math.round(M[j][1]/S*255)}}
 yield;for(let i=0;i<ns;i++){const k=nf+i;for(let j=0;j<3;j++)P[k*3+j]=lies(sp,i,j);for(let j=0;j<4;j++){si[k*4+j]=ssi[i*4+j];sw[k*4+j]=ssw[i*4+j]}zo.set([-127,-127,-127,127],k*4)}
 /* Schnitt und Umfaenge stecken schon in stoff.js (form/gewand.py) */
 /* Naehte und Farbkanten bleiben am urspruenglichen Schnitt, sonst fransen sie an der Ellenbeuge aus */const P0=P.slice();
 /* Schulterpartie: der Stoff lag dort bis zu 6 cm ueber dem Koerper, die Jacke fiel wie ein Umhang vom Kragen ab und der Oberarm schien zu tief zu sitzen.
    Zwischen Kragen und Schulterkappe liegt er jetzt an, die Kappe selbst bleibt rund */{const g=o.arm.R.sh;for(let i=0;i<nf;i++){const x=Math.abs(P[i*3]),y=P[i*3+1]-g[1],z=P[i*3+2]-g[2],w=sm(.070,.125,x)*sm(.335,.215,x)*sm(.0,.085,z)*sm(.17,.09,Math.abs(y+.01));if(w>0)P[i*3+2]-=(window.JOCH??.028)*w}}
 /* Achsel: der Stoff spannte sich vom Aermel zum Rumpf wie ein Fluegel, die Achsel lag 8 cm tiefer als am Koerper. Der Scheitel wandert hinauf,
    am Aermel dem Oberarm entlang, am Rumpf senkrecht. Dazu etwas mehr Schultermuskel aussen */{const g=o.arm.R.sh,a=nrm(sub(o.arm.R.el,g)),h=nrm(add(a,[0,0,-1])),ac=add(g,mul(h,window.ACT??.185)),r=window.ACR??.155,H=window.ACH??.062,D=window.DEL??.026;
  for(let i=0;i<nf;i++){const s=P[i*3]<0?-1:1,p=[P[i*3]*s,P[i*3+1],P[i*3+2]],d=sub(p,g),t=dot(d,a),e=sub(p,ac),q=(e[0]*e[0]+e[1]*e[1]*.8+e[2]*e[2])/r/r;let v=[0,0,0];
   if(q<1){const w=H*(1-q)*(1-q),k=sm(-.03,.03,dot(d,nrm(crs([0,1,0],h)))*(dot(crs([0,1,0],h),a)<0?-1:1));v=mul(nrm(mix3([0,0,1],mul(a,-1),k)),w)}
   {const u=sub(d,mul(a,t)),l=len(u),au=dot(u,nrm(crs(crs(a,[0,0,1]),a)))/(l||1);const w=D*sm(-.06,.05,t)*sm(.24,.09,t)*sm(-.1,.8,au)*sm(.16,.10,l);if(w>0)v=add(v,mul(u,w/l));
    /* Weite: der Aermel braucht rundum Luft, auch innen und bis ueber den Ellbogen hinaus auslaufend; die Brustseite unter der Achsel ebenso */const arm=sm(.02,.09,t)*sm(.36,.22,t)*sm(.15,.11,l),nn=l?mul(u,1/l):[0,0,0],W=(window.WEI??.017)*arm*(.55+.75*sm(.6,-.6,au))*(1+.22*Math.sin(t*62+Math.atan2(u[1],u[0])*1.3)*sm(.04,.1,t));if(W>0)v=add(v,mul(nn,W));
    const br=(1-arm)*sm(.10,.15,p[0])*sm(-.05,-.13,d[2])*sm(-.34,-.20,d[2])*sm(.16,.11,Math.abs(d[1]));if(br>0)v=add(v,[(window.WEB_??.012)*br,0,0])}
   P[i*3]+=v[0]*s;P[i*3+1]+=v[1];P[i*3+2]+=v[2]}}
 yield;/* Summe der Gewichte muss genau 255 sein. Schon 1/255 zu wenig zieht einen Punkt an der Schulter 6 mm nach unten, davon war die Kontur gezackt */for(let i=0;i<N;i++){let u=0,g=0;for(let j=0;j<4;j++){u+=sw[i*4+j];if(sw[i*4+j]>sw[i*4+g])g=j}if(u)sw[i*4+g]+=255-u}
 yield;const F=new Uint32Array(m*12+(STOFF.H-1)*STOFF.W*6);let f=0;for(let i=0;i<m;i++){const[x,y,z]=[I[i*3],I[i*3+1],I[i*3+2]],a=NR.get(K[i]),b=NR.get(K[m+i]),d=NR.get(K[2*m+i]);for(const v of[x,a,d,y,b,a,z,d,b,a,b,d])F[f++]=v}
 yield;/* Schulter glaetten: eine Linie vom Kragen ueber die Kappe in den Aermel, ohne Kante und ohne Querfalten am Muskel */{const g=o.arm.R.sh,a=nrm(sub(o.arm.R.el,g)),w=new Float32Array(nf),kn=[];
  for(let i=0;i<nf;i++){const d=[Math.abs(P[i*3])-g[0],P[i*3+1]-g[1],P[i*3+2]-g[2]],t=cl(dot(d,a),0,.24),l=len(sub(d,mul(a,t)));w[i]=sm(.15,.09,l)*sm(window.GLE??.32,(window.GLE??.32)-.08,dot(d,a))*sm(.065,.11,Math.abs(P[i*3]))}
  for(let i=0;i<m*12;i+=3)for(let j=0;j<3;j++){const x=F[i+j],y=F[i+(j+1)%3];if(w[x]||w[y])kn.push(x,y)}const zahl=new Float32Array(nf);for(let i=0;i<kn.length;i+=2){zahl[kn[i]]++;zahl[kn[i+1]]++}
  for(let d=0;d<(window.GLN??60);d++){if(d%8==7)yield;const Q=new Float32Array(nf*3);for(let i=0;i<kn.length;i+=2){const x=kn[i]*3,y=kn[i+1]*3;for(let j=0;j<3;j++){Q[x+j]+=P[y+j];Q[y+j]+=P[x+j]}}for(let i=0;i<nf;i++)if(w[i]&&zahl[i])for(let j=0;j<3;j++)P[i*3+j]=mix(P[i*3+j],Q[i*3+j]/zahl[i],.7*w[i])}}
 yield;/* Schulterkappe: die Linie lief vom Kragen gerade schraeg hinunter und knickte erst am Oberarm ab, die Kappe war schmaler als der Aermel darunter. Jetzt liegt der Stoff oben und aussen
    auf einer Rundung um das Gelenk, die im gleichen Umfang in den Aermel uebergeht. So bleibt die Linie auch dann glatt, wenn sich der Arm hebt oder nach vorne geht */{const g=o.arm.R.sh,a=nrm(sub(o.arm.R.el,g)),au=nrm(crs(crs(a,[0,0,1]),a)),RK=.076;for(let i=0;i<nf;i++){if(P[i*3+2]<.98||Math.abs(P[i*3])<.08)continue;const s=P[i*3]<0?-1:1,d=[P[i*3]*s-g[0],P[i*3+1]-g[1],P[i*3+2]-g[2]],r=len(d),t=dot(d,a);{/* Mulde zwischen Kragen und Kappe */const x=P[i*3]*s;P[i*3+2]+=.010*sm(.095,.150,x)*sm(.215,.180,x)*sm(.10,.03,Math.abs(d[1]))*sm(.03,.07,d[2])}if(r>.36||r<.03||t<-.12)continue;
   const u=t>0?sub(d,mul(a,t)):d,l=len(u)||1,ps=Math.acos(cl(t/r,-1,1))/RAD,w=sm(-.15,.45,dot(u,au)/l)*sm(170,140,ps)*sm(.31,.20,t)*sm(.13,.105,l),R=mix(RK,.066,sm(.06,.28,t))*(1+.2*(Math.max(0,ps-120)/50)**2);
   let v=(R-l)*w*.85;/* unter dem Muskel war der Aermel rundum eingeschnuert */v+=.007*(1-w)*sm(.115,.19,t)*sm(.295,.225,t)*sm(.12,.09,l);if(v){P[i*3]+=u[0]/l*v*s;P[i*3+1]+=u[1]/l*v;P[i*3+2]+=u[2]/l*v}}}
 yield;/* Aermelbund: der Aermel endete vor dem Handgelenk in einem zerknitterten Buendchen, durch das der Handschuh stach. Jetzt laeuft er ueber den Schaft des Handschuhs bis auf den Handruecken und
    ist am Saum nach innen umgeschlagen. Laengs gilt der Weg ueber den Stoff (E), so liegen auch die alten Umschlaege glatt. Gebaut wird gerade am Unterarm, das Handgelenk biegt spaeter der eigene Knochen */
 const BU=[],SD=new Map(),ga_=i=>SD.get(i)??1;for(const j of[0,1]){const U=B[12+j],sg=j?1:-1,H0=.172,EN=.130,L1=len(sub(U[3],B[10+j][3])),LF=len(sub(o.arm['LR'[j]].wr,U[3])),SA=LF+.022/* Saum */,IN=.030/* Umschlag */,S=new Float32Array(nf).fill(-1),X=new Float32Array(nf),Y=new Float32Array(nf),V_=[];
  for(let i=0;i<nf;i++){if(P[i*3]*sg<.2||P[i*3+2]>1.2)continue;const d=sub([P[i*3],P[i*3+1],P[i*3+2]],U[3]),s=-dot(d,U[2]);if(s<.13||s>.31)continue;const x=dot(d,U[0])*sg,y=dot(d,U[1]);if(x*x+y*y>.0121)continue;let w=0;for(let c=0;c<4;c++)if(si[i*4+c]==12+j||si[i*4+c]==10+j)w+=sw[i*4+c];if(w<200)continue;S[i]=s;X[i]=x;Y[i]=y;V_.push(i)}
  const kg=[],kf=[];for(let i=0;i<m*12;i+=3)for(let q=0;q<3;q++){const a=F[i+q],b=F[i+(q+1)%3];if(a<b&&S[a]>0&&S[b]>0)kf.push(a,b)}for(let i=0;i<m*3;i+=3)for(let q=0;q<3;q++){const a=I[i+q],b=I[i+(q+1)%3];if(a<b&&S[a]>0&&S[b]>0)kg.push(a,b)}
  const E=new Float32Array(nf).fill(9);for(const i of V_)if(S[i]<H0)E[i]=S[i]-H0;for(let n_=0,c=1;c&&n_<90;n_++){c=0;for(let e=0;e<kf.length;e+=2){const a=kf[e],b=kf[e+1],l=Math.hypot(P[a*3]-P[b*3],P[a*3+1]-P[b*3+1],P[a*3+2]-P[b*3+2]);if(E[a]+l<E[b]-1e-6){E[b]=E[a]+l;c=1}if(E[b]+l<E[a]-1e-6){E[a]=E[b]+l;c=1}}}
  yield;/* Laenge und Winkel ausgleichen */const T=new Float32Array(nf),C=new Float32Array(nf),D=new Float32Array(nf),frei=V_.filter(i=>E[i]>=0&&E[i]<EN),za=new Float32Array(nf);for(const i of V_){T[i]=E[i]<0?S[i]:H0+Math.min(1,E[i]/EN)*(SA+IN-H0);const u=sm(H0,SA,T[i]),x=X[i]+.004*(1-u),y=Y[i]+.010*(1-u),l=Math.hypot(x,y)||1;C[i]=x/l;D[i]=y/l}for(const x of kf)za[x]++;
  for(let n_=0;n_<60;n_++)for(const[Z,k]of n_<14?[[T,.8],[C,.6],[D,.6]]:[[T,.8]]){const Q=new Float32Array(nf);for(let e=0;e<kf.length;e+=2){Q[kf[e]]+=Z[kf[e+1]];Q[kf[e+1]]+=Z[kf[e]]}for(const i of frei)Z[i]+=k*(Q[i]/za[i]-Z[i])}
  /* Saum: je Kante, die ihn kreuzt, rueckt der naehere Punkt genau darauf. Erst im groben Netz, dann im feinen */const fe=new Uint8Array(nf);for(const K_ of[kg,kf])for(let e=0;e<K_.length;e+=2){const a=K_[e],b=K_[e+1];if((T[a]-SA)*(T[b]-SA)>=0||fe[a]||fe[b])continue;const c=Math.abs(T[a]-SA)<Math.abs(T[b]-SA)?a:b;T[c]=SA;fe[c]=1}
  /* Umfang am Anfang: der des alten Aermels, ohne seine Falten */const M=[0,0,0,0,0];let nz=0;for(const i of V_)if(S[i]>.150&&S[i]<.186){const x=X[i]+.004,y=Y[i]+.010,l=Math.hypot(x,y),w=Math.atan2(y,x);nz++;[1,2*Math.cos(w),2*Math.sin(w),2*Math.cos(2*w),2*Math.sin(2*w)].forEach((c,k)=>M[k]+=l*c)}for(let k=0;k<5;k++)M[k]/=nz;
  for(const i of V_){const t=T[i],w=Math.atan2(D[i],C[i]),in_=t>SA+1e-5,z=in_?2*SA-t:t,u=sm(H0-.01,SA-.055,z),r0=M[0]+M[1]*Math.cos(w)+M[2]*Math.sin(w)+M[3]*Math.cos(2*w)+M[4]*Math.sin(2*w);
   /* vor dem Klett staut sich der Stoff leicht, am Saum steht er etwas ab */let r=mix(r0,mix(.0535,.0510,sm(SA-.055,SA-.022,z))+.0012*sm(SA-.020,SA-.004,z),u);r+=.0026*sm(H0-.012,H0+.015,z)*sm(SA-.030,SA-.055,z)*Math.sin(z*215+1.7*Math.sin(w+j*2)+.8*Math.sin(2*w+1+j))+.0008*Math.sin(3*w+j*2.1)*u;if(in_)r-=.0042*sm(0,.004,t-SA);
   const cx=-.004*(1-u),cy=-.010*(1-u),zz=z+.0022*Math.sin(w*2+.7+j)*sm(SA-.03,SA,z),b=sm(.150,.176,S[i]),n_=[cx+r*Math.cos(w),cy+r*Math.sin(w)],p=add(U[3],add(add(mul(U[0],n_[0]*sg),mul(U[1],n_[1])),mul(U[2],-zz)));if(E[i]>=0||b>0)for(let q=0;q<3;q++)P[i*3+q]=mix(P[i*3+q],p[q],E[i]>=0?1:b);
   if(t>.18){const h=sm(.205,SA-.022,z);BU.push([i,L1+t,n_[0],n_[1],12+j,h]);/* am Saum gilt die Richtung der Aussenseite, sonst flimmert die Kante */SD.set(i,t-SA);if(t>SA-.013)(BU.ru||=[]).push([i,...(in_?[]:add(mul(U[0],Math.cos(w)*sg),mul(U[1],Math.sin(w))))])}}
  for(const i of V_)if(E[i]>EN)(BU.zu||=new Set()).add(i);yield}
 yield;const R=[],W=STOFF.W;for(let i=0;i<STOFF.H-1;i++)for(let j=0;j<W;j++){const q=(j+1)%W;R.push(i*W+j,i*W+q,(i+1)*W+j,i*W+q,(i+1)*W+q,(i+1)*W+j)}{/* Aussenseite nach aussen */const a=R.slice(0,3).map(x=>[P[(nf+x)*3],P[(nf+x)*3+1],P[(nf+x)*3+2]]),nn=crs(sub(a[1],a[0]),sub(a[2],a[0]));if(dot(nn,sub(a[0],[0,-.08,.98]))<0)for(let i=0;i<R.length;i+=3){const t=R[i];R[i]=R[i+1];R[i+1]=t}}for(const x of R)F[f++]=nf+x;
 yield;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(F,1));yield;g.computeVertexNormals();yield;const V=g.attributes.normal.array,saum=BU.ru.filter(x=>x.length>1&&Math.abs(ga_(x[0]))<1e-4);g.userData.saum=saum;for(const[i,...v]of saum)V.set(v,i*3);
 yield;/* Tiefe der Falten: Abstand zur geglaetteten Flaeche, macht Taeler dunkler */const ho=new Float32Array(N);{let A=P.slice(0,nf*3);const zahl=new Float32Array(nf),kan=[];for(let i=0;i<m*12;i+=3)kan.push(F[i],F[i+1]);const kl=Uint32Array.from(kan);for(let i=0;i<kl.length;i++)zahl[kl[i]]++;for(let d=0;d<9;d++){yield;const Q=new Float32Array(nf*3);for(let i=0;i<kl.length;i+=2){const a=kl[i]*3,b=kl[i+1]*3;for(let j=0;j<3;j++){Q[a+j]+=A[b+j];Q[b+j]+=A[a+j]}}for(let i=0;i<nf;i++)for(let j=0;j<3;j++)Q[i*3+j]=zahl[i]?mix(A[i*3+j],Q[i*3+j]/zahl[i],.7):A[i*3+j];A=Q}for(let i=0;i<nf;i++)ho[i]=(P[i*3]-A[i*3])*V[i*3]+(P[i*3+1]-A[i*3+1])*V[i*3+1]+(P[i*3+2]-A[i*3+2])*V[i*3+2]}
 for(const[i]of BU.ru)ho[i]=0;
 yield;const ga=new Float32Array(N*4),gl=new Float32Array(N*4),re=new Float32Array(N*4);
 yield;const auf=(p,a,b,c,B1,B2,s)=>{const k=(a,b,o)=>{const d=sub(b,a),L=len(d),t=cl(dot(sub(p,a),d)/L/L,0,o);return[len(sub(p,add(a,mul(d,t)))),t*L,add(a,mul(d,t)),L]},u=k(a,b,1),v=k(b,c,1.3),f=v[0]<u[0],w=f?v:u,F=f?B2:B1,d=sub(p,w[2]);/* ueber dem Gelenk zaehlt die Laenge ins Minus weiter, sonst haetten Steppnaehte auf der Kappe keinen Abstand */const h=Math.min(0,dot(sub(p,a),nrm(sub(b,a))));return[h+mix(u[1],u[3]+Math.max(0,v[1]),sm(-.03,.03,u[0]-v[0])),dot(d,F[0])*s,dot(d,F[1])]};
 yield;for(let i=0;i<N;i++){if(!(i&2047))yield;const p=[P0[i*3],P0[i*3+1],P0[i*3+2]],k=p[0]<0?'L':'R',s=SG[k],a=o.arm[k],l=o.leg[k],j=k=='L'?0:1;let wa=0,wl=0,wu=0;for(let c=0;c<4;c++){const b=si[i*4+c],w=sw[i*4+c]/255;if(b>13)wl+=w;else if(b>9)wa+=w;else if(b>7)wu+=w;else if(b>5)wl+=w}
  if(i>=nf){ga.set([0,0,0,0],i*4);gl.set([Math.floor((i-nf)/W)/(STOFF.H-1),0,0,0],i*4);re.set([0,.55,.45,0],i*4);continue}
  ga.set(auf(p,a.sh,a.el,a.wr,B[10+j],B[12+j],s),i*4);gl.set(auf(p,o.hip[k],l.kn,l.ank,B[6+j],B[8+j],s),i*4);ga[i*4+3]=wa;gl[i*4+3]=wl+wu;re.set([wu,wl+.3*(1-wa-wl-wu)*sm(1.05,.9,p[2]),1-wa-wl-wu,wa],i*4)}
 weichSchulter(si,sw,P,F,130,1);for(const[i,t,x,y,b,h]of BU){ga.set([t,x,y,1],i*4);const v=Math.round(255*h);si.set([b,HK1+b-12,0,0],i*4);sw.set([255-v,v,0,0],i*4)}const ALLE=[['position',P,3],['normal',V,3],['zone',zo,4,1],['ga',ga,4],['gl',gl,4],['re',re,4],['ho',ho,1],['skinIndex',si,4],['skinWeight',sw,4,1]];for(const[k,a,z,nn]of ALLE)g.setAttribute(k,new THREE.BufferAttribute(a,z,!!nn));
 yield;/* Was sicher unter dem Jackenschoss liegt, wird nicht gezeichnet: sonst schaut die Hose in manchen Haltungen durch */const latz=i=>BU.zu.has(i),jac=i=>{if(i>=nf)return false;if(BU.zu.has(i))return true;const x=P[i*3],y=P[i*3+1]+.09,z=P[i*3+2],a=Math.atan2(Math.abs(x),y)/RAD;return z>.862+.075*sm(75,150,a)&&z<.885+.085*sm(20,130,a)&&ga[i*4+3]<.05},ohne=(I,n_,zu_=jac)=>{const O=[];for(let i=0;i<I.length;i+=3)if(!(zu_(n_(I[i]))&&zu_(n_(I[i+1]))&&zu_(n_(I[i+2]))))O.push(I[i],I[i+1],I[i+2]);return Uint32Array.from(O)};g.setIndex(new THREE.BufferAttribute(ohne(F,i=>i),1));/* Latzhose: kein Schoss darueber, dort muss die Hose ganz sein */g.userData.voll=new THREE.BufferAttribute(ohne(F,i=>i,latz),1);
 yield;/* grobes Netz: erste Punkte des feinen, mit dessen Normalen */const G=new THREE.BufferGeometry();for(const[k,a,z,nn]of ALLE){const b=new a.constructor((n+ns)*z);b.set(a.subarray(0,n*z));b.set(a.subarray(nf*z),n*z);G.setAttribute(k,new THREE.BufferAttribute(b,z,!!nn))}{const J=new Uint32Array(I.length+R.length);J.set(I);R.forEach((x,i)=>J[I.length+i]=n+x);G.setIndex(new THREE.BufferAttribute(ohne(J,i=>i<n?i:nf),1));G.userData.voll=new THREE.BufferAttribute(ohne(J,i=>i<n?i:nf,latz),1)}
 g.dispose=G.dispose=()=>{};return fest.gewand={fein:g,grob:G}},gewandNetze=()=>fest.gewand||laufG(gewandNetze_());
const gewandGeo=grob=>gewandNetze()[grob?'grob':'fein'];
/* nur der Rumpf, zum Anlegen von Gurten */
const rumpfGeo=()=>merke('rumpf',()=>{const G=gewandGeo(1),a=G.attributes.ga.array,l=G.attributes.gl.array,z=G.attributes.zone.array,p=G.attributes.position.array,I=G.index.array,J=[];for(let i=0;i<I.length;i+=3){let ok=1;for(let j=0;j<3;j++){const v=I[i+j];if(a[v*4+3]>.3||l[v*4+3]>.6||z[v*4+3]>0||p[v*3+2]>1.53)ok=0}if(ok)J.push(I[i],I[i+1],I[i+2])}const g=new THREE.BufferGeometry();g.setAttribute('position',G.attributes.position);g.setIndex(J);return g});
const GEW_V='attribute float ho;varying float vh;attribute vec4 zone,ga,gl,re;uniform vec4 sa_;uniform float wt;varying vec4 vz,va,vb;\n';
const GEW_F=`varying float vh;varying vec4 vz,va,vb;uniform vec3 kA,kB,kD,kP,kC,kT,kG;uniform float ru,js,js_h;uniform sampler2D wm;
float aa(float d){return clamp(d/max(fwidth(d),1e-5)+.5,0.,1.);}
float ln(float d,float w){float f=max(fwidth(d),1e-5);return clamp((w-abs(d))/f+.5,0.,1.)*min(1.,2.6*w/f);}
float sg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
float ka(vec2 p,vec2 m,vec2 h,float r){vec2 q=abs(p-m)-h+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
/* Zippverschluss: Band, Zaehne, kleine Erhebung */
void zp(inout vec3 c,float d,float l,vec3 f){c=mix(c,kT,ln(d,.0085));c=mix(c,f*(.75+.25*step(.5,fract(l*170.))),ln(d,.0032));hh_+=.0014*ln(d,.0085)+.0012*ln(d,.003);}
void naht(float d){hh_-=.0011*ln(d,.0018);}
#define FELL(k) {float f1_=vn_(p*52.+1.5*vn_(p*23.)),f2_=vn_(p*vec3(190.,190.,90.));hh_+=.0052*f1_+.0020*f2_;k*=.84+.17*f1_+.07*f2_;ro_=.97;}
float wrd(vec2 u,float a,float b){if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return 0.;return texture2D(wm,vec2(mix(a,b,u.x),u.y)).r;}
`;
const GEW_M=`{vec3 p=vp_,n=vq_;float x=abs(p.x),vo=step(0.,n.y),arm=step(.5,va.w),bei=step(.5,vb.w);
 /* Armloch: von der Schulterspitze vor und hinter dem Gelenk in die Achsel. Genau dort wechselt der Schnitt von Rumpf auf Aermel */float au_=clamp((1.42-p.z)/.20,0.,1.),aq=(x-.168-.004*au_+.35*(p.y-.085)*au_)*.96+.050*au_*(1.-au_);if(p.z>1.12&&p.z<1.47&&vz.w<0.)arm=step(0.,aq);
 float rock=step(0.,vz.w),zs=dot(p-vec3(0.,-.019,1.261),vec3(0.,.442,.897)),hue=dot(p-vec3(0.,-.116,.999),vec3(0.,.403,.915)),hals=dot(p-vec3(0.,.132,1.425),vec3(0.,.304,.953));
 /* Schulterteil: ein Schnitt quer durch Brust und Aermel */float zq=arm>.5&&va.x>.31?-.4:zs,jz=zq+.010,jo=aa(jz),hose=(1.-rock)*(1.-arm)*max(bei,aa(-hue-.05));
 /* Saum der Hose: hinten bis zur Ferse, vorne am Rist hoeher, innen offen */float saum=mix(.918,.884,smoothstep(-.04,.06,vb.y))-vb.x;if(bei>.5&&saum<0.)discard;
 #if MU!=6
 /* Hose unter dem Jackenschoss nicht zeichnen, sonst sticht sie in der Bewegung durch */
 if(rock<.5&&arm<.5&&hue<-.062){vec2 q=vec2(p.x,dot(p-vec3(0.,-.02,.96),vec3(0.,.915,-.403)));float qr=q.y/max(length(q),1e-4);if(hue>(qr>0.?-.118+.05*pow(qr,.8):mix(-.118,-js_h,smoothstep(0.,.55,-qr)))||vb.w>.4&&vb.z>-.02&&vb.x<.085+.02*vb.z*10.)discard;}
 #endif
 float kz=mix(zs,.115-va.x,arm);
 vec3 c=kA;ro_=.78;
 #if MU==1
 c=mix(c,kB,jo);naht(jz);naht(jz+.004);
 #elif MU==2
 {float s=zq;c=mix(c,kB,aa(.045-s)*1.);c=mix(c,kD,aa(.045-s)*aa(s+.035));c=mix(c,kC,ln(s-.045,.005));c=mix(c,kA,aa(-.2-s));naht(s-.045);naht(s+.035);}
 #elif MU==3
 {float s=zq+x*.34-.055;c=mix(c,kB,aa(s));naht(s);naht(s-.004);}
 #elif MU==4
 {float q=vn_(p*vec3(6.,6.,6.))*.62+vn_(p*13.+4.)*.28+vn_(p*29.)*.1;float k=q*17.,f=fwidth(k);c=mix(c,kB,(1.-smoothstep(.06,.06+f*1.3,abs(fract(k)-.5)))*.75*clamp(1.6-f*2.,0.,1.));c=mix(c,kB,(1.-smoothstep(.13,.13+f,abs(fract(k*.2)-.5)*5.))*.8);}
 #elif MU==5
 {float st=.058,k=(kz+.01*vn_(p*9.))/st,q=fract(k)-.5,w=abs(q)*2.;hh_+=.017*sqrt(max(0.,1.-w*w*.985))+.0035*vn_(p*vec3(46.,46.,16.))*smoothstep(1.,.5,w)*1.4;c=mix(c,kB,jo*.9);c*=mix(1.,.62,smoothstep(.86,1.,w));ro_=.5;}
 #elif MU==7
 /* Streifen quer ueber Brust und Aermel */{c=mix(c,kB,aa(.030-abs(kz+.012)));c=mix(c,kD,aa(.010-abs(kz+.062)));naht(kz-.018);naht(kz+.042);}
 #elif MU==8
 /* Karo aus Wolle */{float wi=atan(va.z,va.y)*.6366;vec2 u=arm>.5?vec2(va.x/.09,wi):vec2(p.z,p.x+.0225)/.09;vec2 f=max(fwidth(u),1e-4);if(f.y>.5)f.y=1e-4;vec2 s=clamp((.25-abs(fract(u)-.5))/f+.5,0.,1.);c=mix(c,kB,.5*(s.x+s.y));c=mix(c,kC,.55*max(ln(fract(u.x+.25)-.5,.012),ln(fract(u.y+.25)-.5,.012)*(1.-arm)));hh_+=.0009*vn_(p*330.);c*=.90+.18*vn_(p*420.);ro_=.95;}
 #elif MU==9
 /* Rauten gesteppt */{vec2 w=arm>.5?vec2(va.x,va.z):vec2(p.z,p.x),u=vec2(w.x+w.y,w.x-w.y)/.062,q=abs(fract(u)-.5)*2.;float e=max(q.x,q.y);hh_+=.0105*sqrt(max(0.,(1.-q.x*q.x)*(1.-q.y*q.y)))+.0016*vn_(p*60.);c*=mix(1.,.72,smoothstep(.90,1.,e));c=mix(c,kB,jo*.0);ro_=.42;}
 #elif MU==10
 /* Verlauf von der Schulter zum Saum */{float t=smoothstep(.12,-.24,arm>.5?.10-va.x*.62:zs);c=mix(kA,kB,t*t*(3.-2.*t));}
 #elif MU==11
 /* Plüsch, am Bauch ein rosa Fleck */{float e=length(vec2(p.x/.125,(zs+.105)/.19))-1.+.05*vn_(p*60.);c=mix(c,kB,(1.-arm)*vo*aa(-e*.1));FELL(c)}
 #elif MU==6
 {ro_=.96;float s=arm>.5?va.x:zs;hh_+=.0003*sin(s*1500.)*clamp(1.4-fwidth(s)*900.,0.,1.);hh_+=.002*vn_(p*70.);c*=.94+.08*vn_(p*160.);
  float ob=.02+.0*x,la=vo>.5?aa(min(ob-zs+.01,.118-x+max(0.,(-.03-zs))*1.2)):aa(-.05-zs-x*.35);la=max(la,aa(-.115-zs))*(1.-arm);
  float tr=ln(x-(vo>.5?.082:.05+max(0.,.1-zs)*.12),.017)*step(-.06,zs)*(1.-arm);
  if(la>0.||tr>0.){float t=max(la,tr);vec3 l=kP;c=mix(c,mix(kP,kP*.7,step(la,.5)),t);ro_=mix(ro_,.8,t);hh_=mix(hh_,.003,t);
   if(vo>.5&&la>.5){float e=ka(p.xz,vec2(0.,1.165),vec2(.062,.045),.012);c=mix(c,c*1.18,aa(-e));naht(e);zp(c,sg(p.xz,vec2(-.05,1.196),vec2(.05,1.196)),p.x,kC);}
   if(vo>.5){float b=ka(vec2(x,zs),vec2(.082,.012),vec2(.017,.012),.003);c=mix(c,vec3(.75),aa(-b));hh_+=.003*aa(-b);}}}
 #endif
 float ja=(1.-hose);
 #if MU==11
 if(arm<.5&&vo>.5){zp(c,p.x,p.z,kC);}
 #elif MU!=6
 if(arm<.5&&vo>.5){/* Front: Hauptzipp mit Leiste, Brusttasche, Einschubtaschen, Saum */
  float hz=1.;if(js>4.5){/* Anorak: kurzer Zipp und Kaengurutasche mit Patte */hz=step(.0,zs);float e=ka(vec2(p.x,zs),vec2(0.,-.1),vec2(.13,.075),.02);naht(e);hh_+=.0022*aa(-e);c=mix(c,c*1.06,aa(-e));float d=ka(vec2(p.x,zs),vec2(0.,-.042),vec2(.132,.018),.004);c=mix(c,kC,ln(d,.0016));hh_+=.002*aa(-d);}
  zp(c,p.x+(1.-hz)*9.,p.z,kC);naht(x-.021+(1.-hz)*9.);hh_+=.0022*aa(.021-x)*hz;
  if(js<4.5){
   if(js<3.5)zp(c,sg(vec2(p.x,p.z),vec2(-.046,1.15),vec2(-.04,1.33)),p.z,kC);else{/* Boxy: aufgesetzte Brusttasche mit Patte */float e=ka(vec2(p.x,zs),vec2(-.098,-.005),vec2(.05,.058),.010);naht(e);hh_+=.0026*aa(-e);c=mix(c,c*1.07,aa(-e));float d=ka(vec2(p.x,zs),vec2(-.098,.042),vec2(.053,.018),.004);naht(d);hh_+=.0026*aa(-d);c=mix(c,c*1.10,aa(-d));float o=length(vec2(p.x+.098,zs-.033))-.0055;c=mix(c,kC,aa(-o));}
   if(js>2.5&&js<3.5){/* Oversized: auch rechts eine Brusttasche und grosse Balgtaschen unten */zp(c,sg(vec2(p.x,p.z),vec2(.105,1.13),vec2(.096,1.29)),p.z,kC);}
   zp(c,sg(vec2(x,p.z),vec2(.152,1.09),vec2(.112,.93)),p.z,kC);{float e=sg(vec2(x,p.z),vec2(.162,1.09),vec2(.122,.93))-.017;naht(e);}
   if(js<1.5){/* tailliert: Teilungsnaehte von der Achsel zur Huefte */naht(x-.098-.03*sin((p.z-1.02)*7.));}
  }
  {float u=wrd(vec2((p.x-.022)/.044,(p.z-1.29)/.044),0.02,.23);c=mix(c,kC,u);}
 }
 if(arm<.5){if(rock>.5){if(js>3.5&&js<4.5){/* Bund mit Schnurzug */float b=aa(vb.x-.80);{float w=atan(p.x,p.y+.09)*46.,f=fwidth(w);hh_+=b*(.0015+.0010*sin(w+1.5*sin(w*.37))*clamp(1.6-f,0.,1.));}naht(vb.x-.80);if(vo>.5){float o=length(vec2((x-.10)*1.,(vb.x-.9)*.12))-.007;c=mix(c,kT,aa(-o));hh_+=.003*aa(-o);}}else{naht(vb.x-.94);naht(vb.x-.955);}}naht(hue+.028);if(vo<.5)naht(p.x);}
 if(arm>.5){/* Aermel: Naht, Schriftzug, Klettlasche, Belueftung unter dem Arm */
  naht(va.z+.004+step(0.,va.y)*9.);if(va.y<0.)zp(c,sg(vec2(va.x,va.z),vec2(.115,.0),vec2(.235,.0)),va.x,kC);naht(va.x-.262+.02*sin(va.z*30.));
  if(va.y>0.){float u=wrd(vec2((va.x-.07)/.15,mix(.5+(va.z-.002)/.042,.5-(va.z-.002)/.042,step(p.x,0.))),.24,.98);c=mix(c,kC,u);hh_+=.0006*u;}
  
  #if MU!=5
  {/* Klettlasche und doppelte Naht am Saum */float e=ka(vec2(va.x,va.z),vec2(.516,.004),vec2(.0125,.036),.006);if(va.y>0.){c=mix(c,kT,aa(-e));naht(e+.003);hh_+=.0022*aa(-e);}naht(va.x-.546);naht(va.x-.5385);}
  #endif

 }
 #endif
 /* Naht am Armloch, daneben abgesteppt. Am Aermel ist der Stoff leicht eingehalten */
 if(rock<.5&&p.z>1.19&&p.z<1.47){naht(aq);naht(aq+.0065);if(aq>0.){float w=atan(p.y-.09,p.z-1.32)*34.;hh_+=.0011*exp(-aq*55.)*sin(w+1.7*sin(w*.31))*clamp(1.7-fwidth(w),0.,1.)*float(MU!=5);}}
 /* Hose */
 vec3 h=kP;float hs=hh_;hh_=0.;
 {vec2 l=vec2(vb.x,vb.z);float au=step(0.,vb.y);if(au>.5){zp(h,sg(l,vec2(-.02,-.035),vec2(.62,-.045)),vb.x,kC);
   float e=ka(l,vec2(.235,.035),vec2(.085,.055),.012);hh_+=.0034*aa(-e);naht(e);h=mix(h,h*1.13,aa(-e));float d=ka(l,vec2(.165,.035),vec2(.02,.058),.006);hh_+=.0026*aa(-d);h=mix(h,h*1.25,aa(-d));naht(d);
   float u=wrd(vec2((vb.x-.5)/.17,mix(.5+(vb.z-.02)/.05,.5-(vb.z-.02)/.05,step(p.x,0.))),.24,.98);h=mix(h,kC,u);
   #if MU==2
   h=mix(h,kB,ln(vb.z+.1,.016));
   #endif
  }else{float e=.62-vb.x+.05*sin(vb.z*14.);h=mix(h,h*.55,aa(-e));naht(e);}
  if(vb.z>0.){naht(vb.x-.385+vb.y*vb.y*6.);naht(vb.x-.52-vb.y*vb.y*6.);}
 }
 #if MU==11
 h=kP;hh_=0.;FELL(h)
 #endif
 c=mix(c,h,hose);hh_=mix(hs,hh_,hose);
 /* Kragen, Buendchen, Gamaschen, Gurte des Rucksacks */
 {float rg=(1.-arm)*(1.-bei)*(1.-rock),kg=rg*aa(hals-.052),bu=0.;vec3 k=kT;
  #if MU==6
  bu=arm*aa(va.x-.488);
  #elif MU==5
  bu=arm*aa(va.x-.541);
  #endif
 float hk=.00022*sin(p.z*900.);
  #if MU==6
  if(arm>.5)k=kA*.86;
  #endif
  float st=max(kg,bu);if(bu>kg)hk=.0004*sin(va.x*900.);c=mix(c,k,st);hh_=mix(hh_,hk,st);ro_=mix(ro_,.9,st);
  /* Kante der Hose: doppelte Naht und Scheuerschutz innen am Knoechel */if(bei>.5){naht(saum-.007);naht(saum-.022);hh_+=.0012*aa(.022-saum);}}
 /* Falten und Gewebe */
 #if MU!=5
 {vec3 q=mix(p*vec3(15.,15.,24.),vec3(va.y*16.,va.z*16.,va.x*34.),arm);q=mix(q,vec3(vb.y*14.,vb.z*14.,vb.x*26.),hose);float f=vn_(q+vn_(q*.5)*1.6),r=1.-(2.*f-1.)*(2.*f-1.);r*=r;float bg=arm>.5?exp(-dot((va.x-.262)*9.,(va.x-.262)*9.)):hose>.5?exp(-dot((vb.x-.442)*7.,(vb.x-.442)*7.)):.35;hh_+=(.0009+.0040*bg)*r;hh_+=.00028*vn_(p*70.)+.00016*vn_(p*160.);
  /* weiche Knicke, wie sie fester Stoff wirft: Grate einer verzerrten Flaeche, an Schultern und Brust sparsamer */vec3 z=arm>.5?vec3(va.y*8.,va.z*8.,va.x*13.):hose>.5?vec3(vb.y*7.,vb.z*7.,vb.x*11.)+4.:p*vec3(8.,8.,10.);float w1=vn_(z+1.3*vn_(z*.7+2.)),g1=1.-abs(2.*w1-1.);g1*=g1*g1;float st1=mix(.45,1.,clamp(bg*1.4+hose*.35+smoothstep(.02,-.25,zs)*(1.-arm)*.5,0.,1.));hh_+=.0042*st1*g1;c*=1.-.09*st1*smoothstep(.35,.95,g1)+.05*st1*smoothstep(.35,.0,g1);}
 #endif
 {float f=fwidth(p.x)+fwidth(p.z);c*=1.+.05*clamp(1.5-f*900.,0.,1.)*sin(p.x*2400.)*sin(p.z*2400.+p.y*2400.);}
 /* Taeler der Falten bekommen weniger Licht, Ruecken sind etwas abgewetzt; Farbe leicht ungleichmaessig wie echter Stoff */
 c*=1.-.42*smoothstep(.0,-.006,vh)+.10*smoothstep(.001,.006,vh);c*=.95+.1*vn_(p*7.);{float g=dot(c,vec3(.3,.55,.15));c=mix(c,vec3(g),.10);}
 if(!gl_FrontFacing||arm>.5&&va.x>.5575)c=kT*.6;
 diffuseColor.rgb=c;}
`;
function gewandMat(O,R,sa,j=2){const F=x=>({value:new THREE.Color(x)}),m=new THREE.MeshStandardMaterial({color:'#fff',roughness:.8,side:THREE.DoubleSide});m.defines.MU=O.m;
 return belegt(m,null,{art:'gewand'+O.m,haut:'vz=zone;va=ga;vb=gl;vh=ho;\n#if MU==6\nif(zone.w>0.)transformed=vec3(0.,-.12,1.);\n#else\nif(zone.w<0.)transformed-=normal*.024*smoothstep(.24,.10,gl.x)*smoothstep(.15,.5,gl.w)*smoothstep(-.09,.0,gl.z);else transformed+=normal*.007*gl.x;\n#endif\nvs_=dot(re,sa_);transformed+=normal*wt*mix(.6,1.,gl.w)*(1.-.7*ga.w)*step(.16,position.z);',vk:GEW_V,fk:GEW_F,fm:GEW_M,dick:1.25,u:{sa_:sa,wt:{value:O.m==5?.005:O.m==11?.007:0},kA:F(O.A),kB:F(O.B),kD:F(O.D||O.B),kP:F(O.P),kC:F(O.C),kT:F(O.T),kG:F(R.b||'#1b1e23'),ru:{value:R.l?1:0},js:{value:j},/* Hoehe des Saums hinten, 5 cm darueber wird die Hose nicht mehr gezeichnet */js_h:{value:[0,.245,.285,.33,.155,.30][j]},wm:{value:marke()}}})}
/* ---------- Kragen und Kapuze ----------
   Beide stehen im Rahmen des Halses: K0 Halsansatz, KA Richtung zum Kopf, KV nach vorne */
const KA=[0,.304,.953],KV=[0,.953,-.304],K0=[0,.132,1.425],amHals=(w,rx,ry,h,y0=.014)=>add(K0,add([Math.sin(w)*rx,0,0],add(mul(KV,y0+Math.cos(w)*ry),mul(KA,h))));
/* Flaeche aus Reihen gleicher Punktzahl; Umlauf wird an der Aussenseite geprueft */
const reihen=(R,zu,aus)=>{const N=R.length,M=R[0].length,pos=R.flat(2),idx=[];for(let i=0;i<N-1;i++)for(let j=0;j<(zu?M:M-1);j++){const q=(j+1)%M,o=i*M;idx.push(o+j,o+q,o+M+j,o+q,o+M+q,o+M+j)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const n=g.attributes.normal;if(aus(k=>[n.getX(k),n.getY(k),n.getZ(k)],M)<0){for(let i=0;i<idx.length;i+=3){const t=idx[i];idx[i]=idx[i+1];idx[i+1]=t}g.setIndex(idx);g.computeVertexNormals()}return g};
const inBrust=g=>{const p=g.attributes.position,n=g.attributes.normal,F=ruhe().B[4];for(let i=0;i<p.count;i++){p.setXYZ(i,...inK(4,[p.getX(i),p.getY(i),p.getZ(i)]));const v=[n.getX(i),n.getY(i),n.getZ(i)];n.setXYZ(i,dot(v,F[0]),dot(v,F[1]),dot(v,F[2]))}return g},
/* Farbe wie der Stoff der Jacke im Shader: etwas gedaempft */tuchF=f=>{const c=new THREE.Color(f),g=c.r*.3+c.g*.55+c.b*.15;return c.lerp(new THREE.Color(g,g,g),.10).multiplyScalar(.96)};
/* Stehkragen mit Fuetterung, gerollter Oberkante und Zipp bis zum Kinn. Sein Fuss steckt im Schulterteil, so gibt es keine Fuge */
const kragen=O=>eines(O.renn?'kragenR':'kragen',[O.m,O.A,O.B,O.C,O.T,O.D].join(),()=>{if(O.renn)return rennKragen(O);const G=new Netz(),f=tuchF([1,3,5].includes(O.m)?O.B:O.A),wi=[],hood=O.m==6;for(const x of[0,.012,.030,.052])wi.push(x);for(let i=1;i<=30;i++)wi.push(.052+(PI-.052)*i/30);const W=[...wi.slice(1).reverse().map(x=>-x),...wi].slice(1),
 ho=w=>(hood?.040:.092)+.016*(1-Math.cos(w))*.5-.006*Math.exp(-((w/.35)**2)),/* unten, Mitte, oben: Radius und Hoehe */lin=(w,q)=>{const H=ho(w),v=Math.cos(w)*.5+.5,wl=.0016*Math.sin(w*5+q*6)*(1-Math.exp(-((w/.3)**2)));return[mix(.116,.0815,sm(-.1,.75,q))+wl,mix(mix(.150,.0870,v),.0865,sm(-.05,.8,q))+wl,mix(mix(.008,-.022,v),H,q)]},
 P=(w,q,d=0)=>{const[a,b,h]=lin(w,q);return amHals(w,a-d,b-d,h)},au=[0,.12,.26,.42,.58,.74,.88,.96].map(q=>W.map(w=>P(w,q))),ob=[[0,.9985],[.0022,1.018],[.0052,1.022],[.0078,1.008],[.0086,.97]].map(([d,q])=>W.map(w=>P(w,q,d))),inn=[.8,.6,.4].map(q=>W.map(w=>P(w,q,.0088))),raus=(n,M)=>{const k=2*M+(W.indexOf(0)),v=n(k);return dot(v,KV)};
 G.g(reihen([...au,...ob],true,raus),f);G.g(reihen([ob.at(-1),...inn],true,(n,M)=>-dot(n(M+W.indexOf(0)),KV)),O.T);
 if(!hood){/* Zipp: Band, Zaehne und Schieber */const zi=(b,d)=>reihen([.18,.35,.55,.75,.92,1.0].map(q=>[-1,1].map(s=>{const[a,r,h]=lin(0,q);return add(amHals(s*b/a,a+d,r+d,h),[0,0,0])})),false,(n)=>dot(n(4),KV));G.g(zi(.0085,.0012),O.T);G.g(zi(.0032,.0024),O.C);const[a,r,h]=lin(0,.86);const z=amHals(0,a,r+.0015,h);G.g(kissen(.009,.004,.022,.0018,2),O.C,lage(z[0],z[1]+.001,z[2]-.009,-.3))}
 return inBrust(G.fertig())});
/* Enger Stehkragen des Rennanzugs mit feinem Zipp */
const rennKragen=O=>{const G=new Netz(),W=Array.from({length:48},(_,i)=>i/48*2*PI-PI),P=(w,q,d=0)=>{const v=Math.cos(w)*.5+.5;return amHals(w,mix(.079,.0605,sm(0,.6,q))-d,mix(mix(.058,.057,v),.0605,sm(0,.62,q))-d,mix(mix(-.030,-.036,v),.070+.010*(1-v),q),mix(.012,.027,sm(0,.6,q)))},raus=(n,M)=>dot(n(2*M+24),KV);
 G.g(reihen([...[0,.15,.3,.45,.6,.75,.9,1].map(q=>W.map(w=>P(w,q))),W.map(w=>P(w,1.02,.0018)),W.map(w=>P(w,.99,.0036))],true,raus),O.D||O.B);G.g(reihen([W.map(w=>P(w,.99,.0036)),W.map(w=>P(w,.6,.0036))],true,(n,M)=>-dot(n(24),KV)),O.T);
 const zi=(b,d,f)=>G.g(reihen([.1,.25,.4,.55,.7,.85,1].map(q=>[-1,1].map(s=>{const p=P(s*b/.062,q);return add(p,mul(KV,d))})),false,n=>dot(n(4),KV)),f);zi(.0045,.0009,'#15171b');zi(.0016,.0016,'#aab0b7');return inBrust(G.fertig())};
/* Kapuze liegt als weicher Beutel hinter dem Kragen, mit Rucksack flach gedrueckt. Vorne laeuft sie neben dem Kragen aus */
const kapuze=pack=>merke('kap'+pack,()=>{const N=40,M=18,R=[];for(let i=0;i<=N;i++){const u=i/N*2-1,w=PI-u*2.02,h=Math.max(0,Math.cos(u*PI/2))**.8,dk=mix(.002,pack?.030:.040,h),ho=mix(.004,pack?.036:.060,h),fall=1+.05*Math.sin(u*9)+.03*Math.sin(u*17+1),Z=[];for(let j=0;j<M;j++){const b=j/M*2*PI,c=Math.cos(b),s=Math.sin(b),e=(Math.abs(c)**2.6+Math.abs(s)**2.6)**(-1/2.6),/* Saum der Kapuze: eine Rille auf der Oberseite */ri=1-.16*Math.exp(-(((b-1.15)/.22)**2)),r=c*e*dk*fall*ri,v=s*e*ho*fall*ri;Z.push(amHals(w,.098+dk+r-v*.18,.100+dk*1.05+r-v*.22*h+(pack?0:.012*h),mix(.020,pack?.050:.036,h)+v-.012*h*(r/dk+1)))}R.push(Z)}
 return inBrust(reihen(R,true,(n,M)=>-dot(n((N>>1)*M),KV)))});
/* ---------- Anbauteile wandern mit dem Gewand ----------
   Jeder Punkt eines Gurts, Kragens oder der Kapuze bekommt die Knochengewichte der naechsten Punkte des Gewands. So schwebt nichts vor der Brust und nichts driftet auseinander */
const HAENGT=new WeakMap();let HF=null;
const haengt=(g,i)=>{if(HAENGT.has(g))return HAENGT.get(g);const G=gewandGeo(1),Q=G.attributes.position.array,SI=G.attributes.skinIndex.array,SW=G.attributes.skinWeight.array,zo=G.attributes.zone.array,Z=.045,ks=(a,b,c)=>(a+60)*16384+(b+60)*128+c;if(!HF){HF=new Map();for(let k=0;k<Q.length/3;k++){if(zo[k*4+3]>0||Q[k*3+2]<.75)continue;const q=ks(Math.floor(Q[k*3]/Z),Math.floor(Q[k*3+1]/Z),Math.floor(Q[k*3+2]/Z)),a=HF.get(q);a?a.push(k):HF.set(q,[k])}}
 const B=ruhe().B[i],P=g.attributes.position,n=P.count,o=new Float32Array(n*3),wi=new Uint8Array(n*4),ww=new Float32Array(n*4),alt=new Map();for(let v=0;v<n;v++){const p=add(B[3],add(add(mul(B[0],P.getX(v)),mul(B[1],P.getY(v))),mul(B[2],P.getZ(v))));o.set(p,v*3);const key=Math.round(p[0]*500)*4e6+Math.round(p[1]*500)*2e3+Math.round(p[2]*500);let e=alt.get(key);if(!e){const a=Math.floor(p[0]/Z),b=Math.floor(p[1]/Z),c=Math.floor(p[2]/Z),W=new Float32Array(26);let su=0;for(let r=1;r<4&&!su;r++)for(let x=-r;x<=r;x++)for(let y=-r;y<=r;y++)for(let z=-r;z<=r;z++)for(const k of HF.get(ks(a+x,b+y,c+z))||[]){const d=(Q[k*3]-p[0])**2+(Q[k*3+1]-p[1])**2+(Q[k*3+2]-p[2])**2,w=1/(d+1e-4)**2;su+=w;/* Knochen von Schuh und Schoss (14 bis 19) nimmt kein Gurt mit, die der Schulter schon */for(let j=0;j<4;j++){const b=SI[k*4+j];if(b<14||b>19)W[b]+=w*SW[k*4+j]}}if(!su)W[i]=1;const L=[...W.keys()].sort((x,y)=>W[y]-W[x]).slice(0,4),t=L.reduce((s,k)=>s+W[k],0)||1;alt.set(key,e=[L,L.map(k=>W[k]/t)])}wi.set(e[0],v*4);ww.set(e[1],v*4)}
 const H=new THREE.BufferGeometry();for(const a in g.attributes)H.setAttribute(a,g.attributes[a]);if(g.index)H.setIndex(g.index);H.setAttribute('position',new THREE.BufferAttribute(o,3));const N=g.attributes.normal.array,m=new Float32Array(n*3);for(let v=0;v<n;v++)for(let j=0;j<3;j++)m[v*3+j]=B[0][j]*N[v*3]+B[1][j]*N[v*3+1]+B[2][j]*N[v*3+2];H.setAttribute('normal',new THREE.BufferAttribute(m,3));H.setAttribute('skinIndex',new THREE.BufferAttribute(wi,4));H.setAttribute('skinWeight',new THREE.BufferAttribute(ww,4));H.dispose=()=>{};HAENGT.set(g,H);return H};
/* ---------- Rucksack ----------
   Eigener Rahmen am Ruecken: Ursprung zwischen den Schulterblaettern, z entlang des Rueckens nach oben, y nach vorne. Er haengt oben am Brustkorb und unten an
   der Lende, damit er auch in der Hocke anliegt. prof(z) ist die Woelbung des Rueckens, die Rueckseite des Rucksacks folgt ihr */
const RUECK=()=>fest.rueck||=(()=>{const g=rumpfGeo(),{B}=ruhe(),C=B[4],L=B[1],tr=(F,z,x=0)=>{const o=add(add(F[3],mul(F[2],z)),[x,0,0]),t=strahl(g,o,mul(F[1],-1));return t?t.p:add(o,mul(F[1],-.12))},A=tr(C,.12),U=tr(L,.03),Z=nrm(sub(A,U)),Y=crs(Z,[1,0,0]),S=[];for(let i=0;i<=24;i++){const z=.16-i*.022,q=[-.07,0,.07].map(x=>{const o=add(add(add(A,mul(Z,z)),mul(Y,.08)),[x,0,0]),t=strahl(g,o,mul(Y,-1));return t?.08-t.t:0});S.push(Math.min(...q))}for(let d=0;d<3;d++)for(let i=1;i<S.length-1;i++)S[i]=(S[i-1]+2*S[i]+S[i+1])/4;return{a:inK(4,A),u:inK(1,U),A,R:[[1,0,0],Y,Z],prof:z=>{const f=cl((.16-z)/.022,0,23.99),i=Math.floor(f);return mix(S[i],S[i+1],f-i)-.004}}})();
const packRahmen=B=>{const{a,u}=RUECK(),w=(F,q)=>add(F[3],add(add(mul(F[0],q[0]),mul(F[1],q[1])),mul(F[2],q[2]))),A=w(B[4],a),U=w(B[1],u),Z=nrm(sub(A,U)),x=add(B[4][0],B[1][0]),X=nrm(sub(x,mul(Z,dot(x,Z))));return[X,crs(Z,X),Z,A]};
const MASS=(R,k)=>({w:R.l>25?.3:R.l<20?.255:.28,h:(R.l>25?.55:R.l<20?.44:.5)*k,t:R.l>25?.178:R.l<20?.105:.142,zo:.075});
const packGeo=(R,k)=>eines('pack',[R.l,R.tour,R.a,R.b,R.c,k].join(),()=>{const G=new Netz(),{w,h,t,zo}=MASS(R,k),zu=zo-h,zm=zo-h/2,{prof}=RUECK(),A=R.a,D=R.b,K=R.c,FC=x=>new THREE.Color(x),hell=FC(A).lerp(FC('#fff'),.03),dkl=FC(A).lerp(FC('#000'),.32);
 /* Umriss: oben rund, in der Mitte am breitesten, zur Huefte schmaler. b(z) halbe Breite, d(z) Dicke */
 const u=z=>cl((z-zu)/h,0,1),b=z=>{const q=u(z);return w/2*(1-.16*(1-q)**2-.13*sm(.7,1,q))},d=z=>{const q=u(z);return t*(.8+.24*Math.sin(Math.min(1,q*1.12)*PI*.62)-.42*sm(.8,1,q)**1.6)},Y=(z,f)=>prof(z)-f;
 {/* Hauptfach: Punkte einer Kiste auf Umriss, Ruecken und Dicke legen */const g=kissen(2,1,h,.0,9),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i)+.5,z=p.getZ(i)/h*2;const e=(Math.abs(x)**4.2+Math.abs(z)**7),ro=e>1?e**(-1/5):1;x*=ro;const zz=zm+z*h/2,a=1-Math.abs(x)**3.4*.62-Math.max(0,Math.abs(z)-.72)**2*4.2,di=d(zz)*Math.max(.2,a);p.setXYZ(i,x*b(zz),Y(zz,(1-y)*di+y*0)+(y>.5?0:0),zz)}G.g(glatt(g.toNonIndexed()),A)}
 const aus=(x,z)=>{const X=x/b(z),q=(z-zm)/h*2;return Y(z,d(z)*Math.max(.2,1-Math.abs(X)**3.4*.62-Math.max(0,Math.abs(q)-.72)**2*4.2))},weg=(P,r_,f,n=30,k=6,hoch=.001)=>G.g(rohr(P.map(([x,z])=>[x,aus(x,z)-hoch,z]),r_,n,k),f),an=(form,f,x,z,ho=0,rx=0,ry=0)=>{const s=(aus(x,z+.01)-aus(x,z-.01))/.02;G.g(form,f,lage(x,aus(x,z)-ho,z,-Math.atan(s)+rx,ry))};
 /* Rueckenpolster mit Luftkanal */for(const s of[-1,1])for(let i=0;i<3;i++){const z=zo-.09-i*(h-.12)/3;G.g(kissen(.085,.016,(h-.14)/3.2,.007,3),D,lage(s*.056,Y(z-.04,-.002),z-.04))}
 /* Deckel oder Airbagfach mit Reissnaht */const nz=zo-h*.2,bogen=(z,o=0,m=.93)=>Array.from({length:15},(_,i)=>{const a=i/14*2-1;return[a*b(z)*m,z+o*(1-a*a)]});weg(bogen(nz,.012),.0032,D,40,6,.0005);if(R.air){weg(bogen(nz+.012,.012),.0024,K,40,6,.001);{/* Fach heller abgesetzt */weg(bogen(zo-h*.085,.01,.8),.0022,dkl,40,6,0)}}
 /* Lawinenfach: aufgesetzte Tasche mit umlaufendem Zipp */const f0=zu+h*.07,f1=nz-h*.05,fm=(f0+f1)/2,fb=.7;{const g=kissen(2,1,1,.0,7),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i)+.5,z=p.getZ(i)*2;const e=Math.abs(x)**6+Math.abs(z)**6;if(e>1){x*=e**(-1/6);z*=e**(-1/6)}const zz=fm+z*(f1-f0)/2,X=x*b(zz)*fb,ra=1-Math.max(Math.abs(x),Math.abs(z))**7;p.setXYZ(i,X,aus(X,zz)+.012-(1-y)*(.016+.022*ra*(1.15-.5*z)),zz)}G.g(glatt(g.toNonIndexed()),hell)}
 {const P=[],q=.9;for(let i=0;i<=40;i++){const a=mix(-.68,.68,i/40)*2*PI,c=Math.cos(a),s=Math.sin(a),e=(Math.abs(s)**5+Math.abs(c)**5)**(-1/5);P.push([s*e*q,c*e*q])}const Q=P.map(([x,z])=>{const zz=fm+z*(f1-f0)/2;return[x*b(zz)*fb,zz]});G.g(rohr(Q.map(([x,z])=>[x,aus(x,z)-.016,z]),.003,80,6),D);const e=Q.at(-1);G.g(kissen(.011,.007,.03,.003,2),K,lage(e[0],aus(...e)-.021,e[1]-.013))}
 /* Kompressionsriemen seitlich, flach anliegend */for(const q of[.68,.24])for(const s of[-1,1]){const z=zu+h*q,B_=b(z);G.g(rohr([[s*B_*.5,aus(B_*.5,z)-.03,z],[s*B_*.86,aus(B_*.86,z)-.006,z],[s*(B_+.003),Y(z,d(z)*.2),z+.004],[s*(B_*.97),Y(z,-.002),z+.008]],.004,20,5),D);G.g(kissen(.012,.024,.02,.004,2),'#0c0e11',lage(s*(B_*.95),Y(z,d(z)*.42),z+.002,0,0,s*.35))}
 /* Tragschlaufe */G.g(rohr([[-.034,Y(zo-.02,.012),zo-.03],[-.028,Y(zo,.012),zo+.016],[.028,Y(zo,.012),zo+.016],[.034,Y(zo-.02,.012),zo-.03]],.0055,20,6),D);
 /* Skischlaufe unten */weg([[-b(zu)*.55,zu+h*.1],[-b(zu)*.8,zu+h*.045],[-b(zu)*.45,zu+h*.03]],.004,D,16,6,.006);
 if(R.tour){/* Schaufelstiel, Sonde und Pickel */const nei=x=>Math.atan((aus(x,fm+.12)-aus(x,fm-.12))/.24);const x1=-b(fm)*.42,x2=b(fm)*.52;G.g(zyl(.0125,.27),'#c9ced4',lage(x1,aus(x1,fm)-.05,fm+.07,-nei(x1)));G.g(kissen(.085,.026,.03,.012,3),K,lage(x1,aus(x1,fm)-.052,fm+.215,-nei(x1)));
  G.g(zyl(.0095,.46),'#b9bfc6',lage(x2,aus(x2,fm)-.05,fm+.04,-nei(x2)));G.g(kissen(.2,.008,.026,.004,3,([x,y,z])=>[x,y,z-x*x*2.2]),'#8f969e',lage(x2-.012,aus(x2,fm)-.05,fm-.19,-nei(x2)));for(const o of[.13,-.09])G.g(rohr([[x2-.02,aus(x2,fm+o)-.03,fm+o],[x2,aus(x2,fm+o)-.066,fm+o],[x2+.02,aus(x2,fm+o)-.03,fm+o]],.004,12,6),D)}
 G.schild=[fm+(f1-f0)*.16,aus(0,fm+(f1-f0)*.16)-.0305,(aus(0,fm+(f1-f0)*.3)-aus(0,fm))/((f1-f0)*.3)];const g=G.fertig();g.userData={schild:G.schild};return g});
/* Schriftzug hinten auf dem Rucksack */
const schild=(w,h,r=0)=>{const g=new THREE.PlaneGeometry(w,h,10,1);if(r){const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,-(p.getX(i)**2)*r)}return g};
/* Griff, Schnallen und Funkgeraet auf den Gurten: Lage auf dem Gewand suchen */
const aufGewand=(x,z)=>{const g=gewandGeo(),t=strahl(g,[x,-.02,z],nrm([0,.95,.12]));return t||{p:[x,.16,z],n:[0,1,0]}};
/* Flacher Gurt durch Punkte P mit Normalen N: Breite b(t), Dicke d */
const flach=(P,N,b,d)=>{const n=P.length-1,M=10,pos=[],idx=[];for(let i=0;i<=n;i++){const T=nrm(sub(P[Math.min(n,i+1)],P[Math.max(0,i-1)])),q=nrm(crs(T,N[i])),k=nrm(crs(q,T)),B=b(i/n)/2;for(let j=0;j<M;j++){const a=(j+.5)/M*2*PI,c=Math.cos(a),s=Math.sin(a),e=(Math.abs(c)**6+Math.abs(s)**6)**(-1/6);pos.push(...add(P[i],add(mul(q,c*e*B),mul(k,(s*e*.5+.5)*d))))}}for(let i=0;i<n;i++)for(let j=0;j<M;j++){const q=(j+1)%M,o=i*M;idx.push(o+j,o+M+j,o+q,o+q,o+M+j,o+M+q)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g};
/* Schultergurte im Rahmen des Brustkorbs: Polster ueber die Schulter, darunter Gurtband zurueck zum Rucksack, Brustgurt, Griff, Funkmikro */
const gurtGeo=(R,k)=>eines('gurt',[R.l,R.tour,R.b,R.c,k].join(),()=>{const G=new Netz(),C=ruhe().B[4],g=rumpfGeo(),D=R.b,{h,zo}=MASS(R,k),RR=RUECK(),loc=p=>inK(4,p),lv=v=>[dot(v,C[0]),dot(v,C[1]),dot(v,C[2])],hellD=new THREE.Color(D).lerp(new THREE.Color('#fff'),.16),polster=R.l<20?.009:.013;
 const linie=(pts)=>{const P=[],N=[];for(const[o,d]of pts){const t=strahl(g,o,nrm(d));if(!t){continue}P.push(loc(t.p));N.push(lv(nrm(d)))}for(let w=0;w<3;w++)for(let i=1;i<P.length-1;i++)P[i]=mul(add(add(P[i-1],P[i+1]),mul(P[i],2)),.25);return[P,N]};
 const vorne={};for(const s of[-1,1]){const X=q=>s*mix(.066,.118,sm(0,.55,q)),pts=[];for(let i=0;i<=30;i++){const q=i/30,a=mix(-62,112,q)*RAD;pts.push([[X(q),.03,1.3],[0,Math.sin(a),Math.cos(a)]])}const[P,N]=linie(pts);G.g(flach(P,N,t=>mix(.062,.05,t)*(1-.35*sm(.9,1,t)),polster),D);/* Paspel auf dem Polster */for(const v of[-1,1])G.g(rohr(P.slice(3,-1).map((p,i)=>add(p,add(mul(N[i+3],polster*1.0),[v*.021,0,0]))),.0013,50,4),hellD);vorne[s]=P;
  /* Gurtband vom Ende des Polsters unter dem Arm nach hinten */const e=add(C[3],add(add(mul(C[0],P.at(-1)[0]),mul(C[1],P.at(-1)[1])),mul(C[2],P.at(-1)[2]))),w0=Math.atan2(Math.abs(e[0]),e[1]-.0),p2=[];for(let i=0;i<=20;i++){const q=i/20,a=mix(w0,150*RAD,q),z=mix(e[2]+.012,add(RR.A,mul(RR.R[2],zo-h*.86))[2]+.02,q);p2.push([[0,mix(.0,-.1,q),z],[s*Math.sin(a),Math.cos(a),0]])}const[Q,M]=linie(p2);if(Q.length>5)G.g(flach(Q.map((p,i)=>add(p,mul(M[i],.0045))),M,()=>.02,.003),D);G.g(kissen(.034,.01,.026,.004,2),'#0c0e11',lage(P.at(-1)[0],P.at(-1)[1]+.007,P.at(-1)[2]-.004,-.25))}
 const setz=(form,f,x,z,ho=.006)=>{const t=strahl(g,[x,-.02,z],nrm([0,.95,.12]))||{p:[x,.16,z],n:[0,1,0]};let n=t.n;if(n[1]<0)n=mul(n,-1);n=nrm(add(n,[0,1.6,0]));const Z=nrm(sub([0,.3,1],mul(n,dot([0,.3,1],n)))),X=crs(n,Z),p=loc(add(t.p,mul(n,ho+(Math.abs(x)>.05?polster:0)))),a=lv(X),b=lv(n),c=lv(Z),M=new THREE.Matrix4();M.set(a[0],b[0],c[0],p[0],a[1],b[1],c[1],p[1],a[2],b[2],c[2],p[2],0,0,0,1);G.g(form,f,M)};
 {/* Brustgurt, liegt nur vorne auf */const pts=[];for(let i=0;i<=16;i++){const x=mix(-.120,.120,i/16);pts.push([[x,-.02,1.262],[0,1,.05]])}const[P,N]=linie(pts);if(P.length>4){const y=Math.max(P[2][1],P.at(-3)[1]);for(const p of P)p[1]=Math.max(p[1],y-.004)+.006;G.g(flach(P,N,()=>.019,.003),D);const m=P[P.length>>1];G.g(kissen(.048,.012,.025,.005,3),'#0c0e11',lage(m[0],m[1]+.006,m[2]));G.g(kissen(.016,.004,.01,.002,2),R.c,lage(m[0],m[1]+.0125,m[2]))}}
 if(R.air){/* Ausloesegriff links in Signalfarbe, in seiner Tasche */setz(kissen(.036,.016,.09,.007,3),'#0d0f12',-.112,1.285,.006);setz(kissen(.026,.02,.05,.009,4),R.c,-.108,1.352,.014);setz(kissen(.03,.014,.018,.006,3),R.c,-.108,1.334,.016);setz(kissen(.01,.005,.01,.002,2),'#46ff8a',-.112,1.262,.0155)}
 if(R.tour||R.air){setz(kissen(.034,.02,.056,.008,3),'#14171b',.112,1.31,.008);setz(kissen(.018,.004,.02,.004,2),'#3a4048',.112,1.313,.0195)}return G.fertig()});
const huefteGeo=R=>eines('huefte',[R.b,R.l].join(),()=>{const G=new Netz(),g=rumpfGeo(),B=ruhe().B[1],o=add(B[3],add(mul(B[2],.02),mul(B[1],.02))),lok=f=>{const p=f.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,...inK(1,[p.getX(i),p.getY(i),p.getZ(i)]));f.computeVertexNormals();return f},fl=R.l<20?.026:.05;
 /* Band rundum, gepolsterte Fluegel an den Seiten */G.g(lok(band(g,o,B[1],[1,0,0],-PI,PI,.024,.006,64,0,3)),R.b);for(const s of[-1,1])G.g(lok(band(g,o,B[1],[s,0,0],62*RAD,150*RAD,fl,.0085,26,0,3)),R.b);const t=strahl(g,o,B[1]);if(t){const q=inK(1,t.p);G.g(kissen(.056,.014,.034,.006,3),'#0c0e11',lage(0,q[1]+.011,q[2]));G.g(kissen(.028,.005,.015,.002,2),'#3a4048',lage(0,q[1]+.019,q[2]))}return G.fertig()});
/* Aufgeblasener Airbag: zwei Kissen links und rechts, oben hinter dem Kopf verbunden */
const airGeo=()=>merke('air',()=>{const K=new THREE.CatmullRomCurve3([[-.27,-.05,.09],[-.31,-.12,.27],[-.23,-.19,.45],[0,-.23,.53],[.23,-.19,.45],[.31,-.12,.27],[.27,-.05,.09]].map(p=>new THREE.Vector3(...p))),N=72,M=24,pos=[],idx=[],F=K.computeFrenetFrames(N),G=new Netz();for(let i=0;i<=N;i++){const u=i/N,p=K.getPointAt(u),e=Math.min(u,1-u)*2,r=.142*Math.sqrt(Math.max(.0001,1-(1-Math.min(1,e*3))**2))*(1-.035*Math.max(0,Math.cos(u*PI*14))**10);for(let j=0;j<M;j++){const b=j/M*2*PI,c=Math.cos(b)*r,s=Math.sin(b)*r;pos.push(p.x+F.normals[i].x*c+F.binormals[i].x*s,p.y+(F.normals[i].y*c+F.binormals[i].y*s)*.9,p.z+F.normals[i].z*c+F.binormals[i].z*s)}}for(let i=0;i<N;i++)for(let j=0;j<M;j++){const q=(j+1)%M,o=i*M;idx.push(o+j,o+q,o+M+j,o+q,o+M+q,o+M+j)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();G.g(g,'#fff');
 /* Mittelkissen hinter dem Helm */const m=new THREE.SphereGeometry(1,28,18);m.scale(.23,.085,.2);G.g(m,'#fff',lage(0,-.225,.31,.12));return G.fertig().translate(0,.1,-.12)});
/* ---------- Kopf ---------- */
const HO=[0,-.012,.022];/* Mitte des Helms */
const bandGeo=f=>merke('band'+f,()=>{const g=WARE.helm(f),e1=nrm([0,-1,.02]),e2=[1,0,0];return band(g,HO,e1,e2,-2.02,2.02,.04,.0022,64,0,3)});
/* ---------- Einhorn: Horn, Ohren, Maehne und Schweif. Straehnen sind Roehren, die spitz zulaufen ---------- */
const EINHORN=(()=>{const BUNT=['#ff86b2','#ffb277','#ffe27e','#93e6b2','#86c8ff','#bda4ff'],V=q=>new THREE.Vector3(...q);
 /* Straehne durch die Punkte L, r(t) Dicke, flach quetscht sie in Richtung n */
 const strang=(G,L,r,f,N=16,M_=7,fl=1)=>{const M=M_>6?10:6;const k=new THREE.CatmullRomCurve3(L.map(V)),F=k.computeFrenetFrames(N,false),p=[],I=[];for(let i=0;i<=N;i++){const t=i/N,c=k.getPointAt(t),R1=r(t);for(let j=0;j<M;j++){/* Rillen laengs: gebuendelte Haare */const R=R1*(M>6?j%2?.80:1.12:1),w=j/M*2*PI+(M>6?t*1.3:0),a=Math.cos(w)*R,b=Math.sin(w)*R*fl,x=F.normals[i],y=F.binormals[i];p.push(c.x+x.x*a+y.x*b,c.y+x.y*a+y.y*b,c.z+x.z*a+y.z*b)}}for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*M+j,b=i*M+(j+1)%M;I.push(a,b,a+M,b,b+M,a+M)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(I);g.computeVertexNormals();G.g(g,f)},
 dick=(a,b=.0012)=>t=>mix(a,b,t*t)*Math.min(1,.45+t*5);
 return{/* Plüsch fuer die Kapuze */pelz:(u,c)=>belegt(new THREE.MeshStandardMaterial({color:c,roughness:.97}),u,{art:'pelz',fm:'{float f1_=vn_(vp_*58.+1.5*vn_(vp_*25.)),f2_=vn_(vp_*210.);hh_+=.0052*f1_+.0018*f2_;diffuseColor.rgb*=.84+.17*f1_+.07*f2_;}'}),kopf(G,auf,H){const ri=(e,a)=>{/* e Winkel ueber den Scheitel: 0 vorne, 90 oben, 180 hinten; a seitlich */const E=e*PI/180,A=a*PI/180;return[Math.sin(A),Math.cos(E)*Math.cos(A),Math.sin(E)*Math.cos(A)]},an=(e,a,h)=>{const d=ri(e,a),t=auf(d);return add(t?t.p:mul(d,.13),mul(nrm(d),h))};
  /* Horn mit gedrehten Rillen */{const d=ri(56,0),p0=an(56,0,-.008),Z=nrm(add(d,[0,.10,.16])),X=[1,0,0],Y=crs(Z,X),N=90,M=26,p=[],I=[];for(let i=0;i<=N;i++){const t=i/N,R0=mix(.0255,.0016,t**.93);for(let j=0;j<M;j++){const w=j/M*2*PI,q=Math.abs(Math.sin((w+t*26)*.5)),R=R0*(.70+.34*Math.sqrt(q)),h=t*.205;p.push(...[0,1,2].map(k=>p0[k]+Z[k]*h+(X[k]*Math.cos(w)+Y[k]*Math.sin(w))*R))}}for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*M+j,b=i*M+(j+1)%M;I.push(a,b,a+M,b,b+M,a+M)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(I);g.computeVertexNormals();G.g(g,H.b||'#e6b93f')}
  /* Ohren: aussen Plüsch, innen rosa */for(const s of[-1,1]){const p=an(80,s*43,-.006),Z=nrm([s*.42,-.04,1]),Yv=nrm(sub([s*.35,1,0],mul(Z,dot([s*.35,1,0],Z)))),X=crs(Yv,Z),M=new THREE.Matrix4();M.set(X[0],Yv[0],Z[0],p[0],X[1],Yv[1],Z[1],p[1],X[2],Yv[2],Z[2],p[2],0,0,0,1);const blatt=(b,d,h,y)=>{const g=new THREE.SphereGeometry(1,20,16),P=g.attributes.position;for(let i=0;i<P.count;i++){const z=P.getZ(i),u=(z+1)/2,w=Math.pow(Math.max(0,1-u),.55)*.75+.25*(1-u);P.setXYZ(i,P.getX(i)*b*(.55+.75*w),P.getY(i)*d+y-.006*P.getX(i)*P.getX(i),u*h)}g.computeVertexNormals();return g};G.g(blatt(.030,.011,.092,0),H.a,M);G.g(blatt(.019,.006,.072,.0085),H.o,M)}
  /* Maehne: vom Schopf vor dem Horn bis in den Nacken, abwechselnd links und rechts */const N=15;for(let i=0;i<N;i++){const t=i/(N-1),e=mix(72,214,t),s=i%2?1:-1,f=BUNT[i%6],la=mix(.9,1.15,sm(.3,1,t));for(const[q,w]of[[s,1],[-s,.62]]){const L=[an(e-3,-q*3,.004),an(e,q*7*w,.022),an(e+6,q*22*w*la,.020),an(e+14,q*36*w*la,.012)];const z=L.at(-1);if(t>.62)L.splice(3,1,add(L[2],[q*.014,-.010,-.026]),add(L[2],[q*.016,-.016,-.062-.02*t]),add(L[2],[q*.006,-.014,-.088-.045*t]));else L.push(an(e+23,q*(47*w*la),.008));strang(G,L,dick(.0205,.0028),w<1?BUNT[(i+3)%6]:f,18,7,.72)}}
  /* Schopf ueber der Stirn */for(const[a0,a1,f,e1]of[[-3,-15,0,30],[3,13,3,33],[0,-27,4,40],[1,25,1,41],[0,-2,5,36]])strang(G,[an(74,a0,.004),an(64,a0*2+Math.sign(a1)*9,.020),an(52,a1*.95,.021),an(e1,a1,.011)],dick(.0165,.0024),BUNT[f],16,7,.7);
  /* geschlossene Augen mit Wimpern */for(const s of[-1,1]){const P=[];for(let i=0;i<=8;i++){const u=i/8*2-1;P.push(an(30+6.5*u*u,s*(38+10*u),.0045))}strang(G,P,t=>.0024,'#3a2a33',18,6);for(const u of[-.15,.35,.85])strang(G,[an(30+6.5*u*u,s*(38+10*u),.0045),an(27.4+6.5*u*u,s*(39+12*u),.0065),an(25+6.5*u*u,s*(40.5+14*u),.0075)],t=>.0019*(1-.6*t),'#3a2a33',5,5)}},
 /* Schweif im Rahmen des Beckens: x rechts, y vorne, z hinauf */schweif:()=>merke('schweif',()=>{const G=new Netz(),n=13;for(let i=0;i<n;i++){const w=i/n*2*PI*1.62,r=i?.011+.016*((i*7)%5)/4:0,x=Math.cos(w)*r,z=Math.sin(w)*r,la=.86+.16*((i*5)%7)/6,o=(i%2?1:-1)*.012;strang(G,[[x*.35,-.095,.030+z*.35],[x*.8,-.165,.062+z*.7],[x*1.9+o,-.245,.030+z*1.3],[x*2.9-o,-.292,-.085+z*1.6],[x*3.2+o,-.290,-.225*la+z],[x*2.5-o*2,-.262,-.355*la],[x*1.3+o*2,-.290,-.470*la]],t=>mix(.0125,.0235,Math.sin(Math.min(1,t*1.5)*PI/2))*Math.sqrt(Math.max(.012,1-t**3)),BUNT[i%6],26,8)}return G.fertig()}),
 /* er schwingt nach, vorne fest und hinten frei */stoff:(u,t)=>belegt(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62}),u,{art:'schweif',vk:'uniform float wz_;\n',vm:'{float a_=clamp((-.09-position.y)*3.+max(0.,.03-position.z)*1.9,0.,1.4);transformed.x+=a_*a_*(.045*sin(wz_*4.1-position.z*6.)+.018*sin(wz_*7.3));transformed.y-=a_*a_*(.022+.022*sin(wz_*3.2+1.));}',u:{wz_:t}})}})();
const helmTeile=H=>eines('helmt',[H.f,H.cam,H.o,!!H.v,...(H.f=='U'?[H.a,H.b]:[])].join(),()=>{const G=new Netz(),g=WARE.helm(H.f,H.v),an=(form,f,ri,h=.004)=>{const t=strahl(g,HO,nrm(ri));if(!t)return;const n=nrm(ri),Z=nrm(sub([0,0,1],mul(n,n[2]))),X=crs(Z,n),p=add(t.p,mul(n,h)),M=new THREE.Matrix4();M.set(X[0],n[0],Z[0],p[0],X[1],n[1],Z[1],p[1],X[2],n[2],Z[2],p[2],0,0,0,1);G.g(form,f,M)};
 /* Haltespange fuer das Band der Brille */if(!H.v)an(kissen(.024,.007,.052,.003,3),H.o,[0,-1,.03],.0045);
 if(H.f=='U')EINHORN.kopf(G,r=>strahl(g,HO,nrm(r)),H);
 if(H.cam){an(kissen(.03,.012,.03,.004,3),'#16181c',[0,.42,.9],.006);const t=strahl(g,HO,nrm([0,.42,.9])),q=add(t.p,mul(nrm([0,.42,.9]),.034));G.g(kissen(.062,.032,.044,.006,3),'#24272c',lage(q[0],q[1],q[2]));G.g(zyl(.0145,.01,20).rotateX(PI/2),'#0b0c0e',lage(q[0]+.014,q[1]+.019,q[2]+.006));G.g(zyl(.009,.002,16).rotateX(PI/2),'#3d5a86',lage(q[0]+.014,q[1]+.0246,q[2]+.006));G.g(kissen(.006,.003,.004,.001,2),'#ff3a2a',lage(q[0]-.02,q[1]+.0165,q[2]+.012))}
 return G.fertig()});
const HELM_F=`uniform vec3 kO,kA,kZ;uniform float bl;varying vec4 vz;
float aa(float d){return clamp(d/max(fwidth(d),1e-5)+.5,0.,1.);}
`;
/* Zonen des Helms: y Oberteil und Schirm, z Ohrenteil, Innenfutter und Tiefe der Luftschlitze. Schlitze und Fugen sind modelliert (form/formen.py) */
const HELM_M=`{vec3 p=vp_;float o=aa(vz.z);vec3 c=mix(mix(kA,kZ,aa(vz.y)),kO,o);ro_=mix(bl,.95,o);hh_+=o*.0012*vn_(p*260.);
 #ifdef LOCH
 /* feine Lochung auf der Kappe: Raster in Laenge und Breite, nach hinten auslaufend */{vec3 q=normalize(p-vec3(0.,-.02,.03));vec2 u=vec2(atan(q.x,q.z),asin(clamp(q.y,-1.,1.)))*15.5;u.x+=.5*mod(floor(u.y),2.);float d=length(fract(u)-.5)-.24*smoothstep(-.55,.45,q.y),f=max(fwidth(u.y),1e-4),l=clamp(.5-d/f,0.,1.)*(1.-smoothstep(.45,.9,f))*aa(vz.y-.6)*step(q.y,.80);c=mix(c,kO*.5,l*.9);hh_-=l*.0012;}
 #endif
 #ifdef LEDER
 {float g=vn_(p*420.)*.6+vn_(p*900.)*.4;hh_+=.0003*g*(1.-o);c*=.80+.34*vn_(p*34.)*(1.-o)+.10*g;}
 #endif

 #ifdef PLUESCH
 {float f1_=vn_(p*70.+1.5*vn_(p*31.)),f2_=vn_(p*230.);hh_+=.0042*f1_+.0016*f2_;c*=.84+.17*f1_+.07*f2_;}
 #endif
 diffuseColor.rgb=c;}
`;
function helmMat(H,u){const m=new THREE.MeshStandardMaterial({roughness:H.r}),F=x=>({value:new THREE.Color(x)});m.defines.BAUF=H.f=='F'?1:0;if(H.f=='L')m.defines.LOCH=1;if(H.f=='O')m.defines.LEDER=1;if(H.f=='U')m.defines.PLUESCH=1;return belegt(m,u,{art:'helm'+('FR'.includes(H.f)?H.f:'W'),vk:'attribute vec4 zone;varying vec4 vz;\n',vm:'vz=zone;',fk:HELM_F,fm:HELM_M,u:{kO:F(H.o),kA:F(H.a),kZ:F(H.f=='U'?H.a:H.b||H.a),bl:{value:H.r}}})}
/* Verspiegeltes Glas: es spiegelt Himmel, eine Bergkette und den Schnee; die Farbe kippt mit dem Blickwinkel */
function glasMat(b,u){const m=new THREE.MeshStandardMaterial({color:'#000',roughness:.12,metalness:.2}),F=x=>({value:new THREE.Color(x)});return belegt(m,u,{art:'glas',dick:.35,u:{g1:F(b.g),g2:F(b.g2)},fk:'uniform vec3 g1,g2;\n',vm:'',fm:''},m).onBeforeCompile&&(()=>{const v=m.onBeforeCompile;m.onBeforeCompile=(s,re)=>{v.call(m,s,re);s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 {vec3 V=normalize(vViewPosition);float f=1.-clamp(dot(normal,V),0.,1.);vec3 r=normalize((vec4(reflect(-V,normal),0.)*viewMatrix).xyz);float w=atan(r.x,r.y)*2.4,gr=.05+.09*vn_(vec3(w*1.7,3.,1.))+.05*vn_(vec3(w*5.,8.,2.));
 vec3 hi=mix(vec3(.95,.98,1.),vec3(.22,.45,.85),smoothstep(0.,.8,r.z)),sn=vec3(.86,.9,.97),be=mix(vec3(.24,.3,.42),vec3(.62,.7,.86),smoothstep(0.,1.,r.z/gr));vec3 e=mix(sn*mix(.75,1.,smoothstep(-.7,0.,r.z)),be,smoothstep(-.03,.01,r.z));e=mix(e,hi,smoothstep(-.006,.012,r.z-gr));
 vec3 t=mix(g1,g2,smoothstep(.1,.75,f+.25*(vp_.z*9.)));t=mix(t,vec3(dot(t,vec3(.3,.55,.15))),.16);/* zum Rand hin spiegelt das Glas mehr und zeigt weniger Farbe, innen ist es dunkler */totalEmissiveRadiance+=(t*mix(.62,1.05,f)+vec3(.22)*f*f*f)*e*(1.-sc_)*.82;}`)};return m})()}
/* ---------- Ski: Deckblatt ---------- */
const deck=S=>flaecheT(['deck',S.d,S.a,S.b,S.c,S.L,S.mitte].join(),256,2048,(g,W,H)=>{const w=200;g.fillStyle=S.a;g.fillRect(0,0,W,H);const z=i=>zuf_(i);g.save();g.beginPath();g.rect(0,0,w,H);g.clip();
 if(S.d=='holz'){for(let i=0;i<90;i++){g.strokeStyle=`rgba(70,40,18,${.08+.2*z(i)})`;g.lineWidth=1+3*z(i+.5);g.beginPath();const x=z(i+9)*w;for(let y=0;y<=H;y+=32)g.lineTo(x+14*Math.sin(y*.004+i)+6*Math.sin(y*.013+i*3),y);g.stroke()}for(let i=0;i<4;i++){const y=240+i*500,x=60+80*z(i+40);for(let r=5;r>0;r--){g.strokeStyle='rgba(60,32,14,.45)';g.lineWidth=2;g.beginPath();g.ellipse(x,y,r*4,r*11,0,0,7);g.stroke()}}g.fillStyle=S.b;g.fillRect(0,1500,w,14)}
 if(S.d=='topo'){g.strokeStyle=S.b;for(let k=0;k<2;k++)for(let i=1;i<16;i++){g.lineWidth=i%4?2:4;g.globalAlpha=.75;g.beginPath();for(let a=0;a<=64;a++){const t=a/64*2*Math.PI,r=i*26*(1+.22*Math.sin(t*3+i*.12+k)+.13*Math.sin(t*5-i*.2));g.lineTo((k?170:40)+Math.cos(t)*r*.62,(k?1560:470)+Math.sin(t)*r*1.6)}g.stroke()}g.globalAlpha=1;g.fillStyle=S.c;g.beginPath();g.arc(40,470,11,0,7);g.arc(170,1560,11,0,7);g.fill()}
 if(S.d=='berge'){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#ffcf8a');q.addColorStop(.35,S.b);q.addColorStop(.75,'#7a2f6e');q.addColorStop(1,S.a);g.fillStyle=q;g.fillRect(0,0,w,H);g.fillStyle=S.c;g.beginPath();g.arc(120,330,52,0,7);g.fill();for(let l=0;l<5;l++){g.fillStyle=['#c44a55','#92386a','#63306a','#432860','#241a48'][l];g.beginPath();g.moveTo(0,H);let y=460+l*230;for(let x=0;x<=w;x+=20)g.lineTo(x,y-140*z(l*20+x*.05)*(x%40?1:.35));g.lineTo(w,H);g.fill()}}
 if(S.d=='pur'){/* ruhig: matte Flaeche, feine Laengslinie, abgesetztes Ende */g.fillStyle=S.b;g.fillRect(0,1500,w,H-1500);g.fillStyle=S.c;g.fillRect(0,1494,w,6);g.globalAlpha=.8;g.fillRect(w/2-1.5,330,3,560);g.globalAlpha=1}
 if(S.d=='linie'){g.fillStyle=S.b;g.fillRect(w*.72,0,w*.12,H);g.fillStyle=S.c;g.fillRect(w*.87,0,w*.03,H)}
 if(S.d=='neon'){for(let i=0;i<9;i++){g.fillStyle=i%3==1?S.c:S.b;g.beginPath();const y=120+i*62*(1+i*.02);g.moveTo(0,y+150);g.lineTo(w,y);g.lineTo(w,y+26);g.lineTo(0,y+176);g.fill()}for(let i=0;i<4;i++){g.fillStyle=S.b;g.beginPath();const y=1650+i*70;g.moveTo(0,y+150);g.lineTo(w,y);g.lineTo(w,y+22);g.lineTo(0,y+172);g.fill()}}
 /* Schriftzug laengs, vorne und hinten */const t=(y,s,f)=>{g.save();g.translate(w/2,y);g.rotate(-Math.PI/2);g.fillStyle=f;schrift(g,'HARSCH',0,6,s);g.restore()},f=S.d=='neon'||S.d=='holz'?S.b:S.c;if(S.d=='pur'){t(1790,74,S.c);g.fillStyle=S.c;zacke(g,w/2,200,34)}else{const m=S.d=='linie'?-18:0;g.save();g.translate(m,0);t(S.d=='neon'?860:700,S.d=='linie'?84:112,S.d=='linie'?S.c:f);g.restore();if(S.d!='linie')t(1420,70,f);g.fillStyle=f;zacke(g,w/2+m,190,S.d=='linie'?38:58)}g.save();g.translate(w*.5+(S.d=='linie'?-18:0),1220);g.rotate(-Math.PI/2);g.fillStyle=S.d=='pur'||S.d=='linie'?S.c:f;schrift(g,`${S.mitte} / ${Math.round(S.L*100)}`,0,4,28);g.restore();g.restore();
 /* rechts im Bild: Seitenwange mit Stahlkante */g.fillStyle='#1a1c20';g.fillRect(w,0,W-w,H);g.fillStyle=S.c;g.fillRect(w+18,0,10,H)});
const zuf_=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const skiNetz=S=>eines('ski',[S.n,S.L,S.b,S.rv,S.rh].join(),()=>{const L=S.L,{h,v,an}=skiAn(S),N=96,Q=7,pos=[],uv=[],idx=[],R=[];for(let i=0;i<=N;i++){const s=i/N,y=-h+L*(s<.08?s*s/.16:s>.9?1-(1-s)**2/.2:.04+(s-.08)*(.95-.04)/.82),[w,z]=an(y),d=.007+.012*(1-Math.min(1,Math.abs(y)/(L*.5)));R.push([w,y,z,d])}
 /* Querschnitt: Belag, Kante, schraege Wange, Deck */
 R.forEach(([w,y,z,d],i)=>{const t=(y+h)/L,W=Math.min(w,Math.max(.0,w-.0035)),P=[[-w,0,.82],[-w,.0022,.86],[-W,d*.86,.98],[-W+.002,d,.005],[W-.002,d,.775],[W,d*.86,.98],[w,.0022,.86],[w,0,.82]];for(const[x,q,u]of P){pos.push(x,y,z+q);uv.push(u,t)}});const M=8;/* Deck und Wange getrennte Farben: eigene Punkte je Flaeche */
 const g=new THREE.BufferGeometry(),p2=[],u2=[];const hol=(i,j,u)=>{const k=(i*M+j)*3;p2.push(pos[k],pos[k+1],pos[k+2]);u2.push(u??uv[(i*M+j)*2],uv[(i*M+j)*2+1])};for(let i=0;i<N;i++)for(let j=0;j<M;j++){const q=(j+1)%M,F=j==3?null:j==7?[.99,.99]:[[.985,.985],[.88,.88],[.99,.99],0,[.99,.99],[.88,.88],[.985,.985]][j];const A=F?F[0]:undefined,B=F?F[1]:undefined;hol(i,j,A);hol(i+1,q,B);hol(i,q,B);hol(i,j,A);hol(i+1,j,A);hol(i+1,q,B)}/* Stirnflaechen */for(const i of[0,N])for(let j=1;j<M-1;j++){const q=i?[0,j,j+1]:[0,j+1,j];for(const x of q)hol(i,x,.99)}g.setAttribute('position',new THREE.Float32BufferAttribute(p2,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u2,2));g.computeVertexNormals();{const n=g.attributes.normal;let s=0;for(let i=0;i<n.count;i++)if(u2[i*2]<.8)s+=n.getZ(i);if(s<0){for(const k of['position','uv','normal']){const A=g.attributes[k],z=A.itemSize;for(let i=0;i<A.count;i+=3)for(let j=0;j<z;j++){const t=A.array[(i+1)*z+j];A.array[(i+1)*z+j]=A.array[(i+2)*z+j];A.array[(i+2)*z+j]=t}}g.computeVertexNormals()}}return g});
/* ---------- Bindung und Schuhe ---------- */
const bindung=()=>merke('bind',()=>{const G=new Netz(),D='#16181c',M='#8b929b',K='#30343b',R='#e8c33a';
 /* Der Schuh steht auf zwei Auflagen (Oberkante z .045), dazwischen ist Luft zum Ski. Vorderbacken: Platte, Gehaeuse, zwei Arme mit Rollen umfassen die Sohlenkante, eine Lippe haelt sie nieder */
 G.g(kissen(.066,.172,.017,.005,3),D,lage(0,.182,.0268));G.g(kissen(.052,.052,.011,.003,3),M,lage(0,.118,.0397));G.g(kissen(.056,.082,.046,.013,4,([x,y,z])=>[x*(1-.38*sm(0,.041,y)),y,z-Math.max(0,y+.005)*.42]),D,lage(0,.206,.055));G.g(kissen(.030,.044,.010,.004,3),K,lage(0,.206,.0765,-.30));G.g(kissen(.050,.020,.010,.004,3),D,lage(0,.162,.0715,.12));
 for(const s of[-1,1]){G.g(kissen(.013,.056,.023,.005,3),K,lage(s*.0345,.166,.056,0,0,s*.42));G.g(zyl(.0062,.022,14),M,lage(s*.0405,.143,.056))}G.g(zyl(.008,.004,14),R,lage(0,.2475,.052,-1.25));
 /* Fersenautomat: Schiene, Auflage, Gehaeuse, Backen ueber der hinteren Sohlenkante, Hebel zum Oeffnen */
 G.g(kissen(.058,.205,.015,.004,3),D,lage(0,-.196,.0262));G.g(kissen(.050,.058,.012,.003,3),M,lage(0,-.122,.0392));for(const s of[-1,1])G.g(kissen(.005,.12,.006,.002,2),M,lage(s*.020,-.245,.0345));
 G.g(kissen(.054,.074,.056,.015,4,([x,y,z])=>[x*(1-.18*Math.max(0,z/.028)),y+z*.22,z]),D,lage(0,-.204,.060));G.g(kissen(.050,.034,.017,.006,3),K,lage(0,-.160,.0765,.10));for(const s of[-1,1])G.g(kissen(.009,.030,.024,.004,3),K,lage(s*.0315,-.158,.062,0,0,s*-.22));
 G.g(kissen(.034,.092,.011,.005,3,([x,y,z])=>[x*(1+.45*Math.max(0,-y/.046)),y,z+y*y*4]),K,lage(0,-.232,.094,-.30));G.g(kissen(.018,.010,.016,.004,2),R,lage(0,-.243,.052));
 /* Bremse: Buegel seitlich, vorne unter dem Schuh das Trittblech */for(const s of[-1,1]){G.g(rohr([[s*.02,-.085,.031],[s*.050,-.095,.034],[s*.060,-.14,.036],[s*.060,-.225,.050]],.0028,16,6),M);G.g(kissen(.011,.036,.015,.004,2),D,lage(s*.060,-.236,.053,-.25))}G.g(kissen(.046,.036,.007,.003,2),K,lage(0,-.078,.036));
 return G.fertig()});
/* Schnallen der Schuhe: schmale Baender von der Zunge zur Aussenseite, Hebel liegt flach an der Schale. s Seite aussen */
const schnallen=(teil,s)=>merke('schn'+teil+s,()=>{const G=new Netz(),g=koerperGeo(teil),AL='#8e959e',B_='#3c424a',um=(o,a,br,w,heb,lang=.044)=>{const b=[1,0,0];G.g(band(g,o,a,b,s>0?-.42:-w,s>0?w:.42,br,.0016,26,0,2),B_);const lageAn=(e,h)=>{const r=nrm(add(mul(a,Math.cos(e*s)),mul(b,Math.sin(e*s)))),t=strahl(g,o,r);if(!t)return null;const q=nrm(crs(a,b)),n=nrm(sub(t.n[0]*r[0]+t.n[1]*r[1]+t.n[2]*r[2]<0?mul(t.n,-1):t.n,mul(q,dot(t.n,q)))),T=nrm(crs(q,n)),M=new THREE.Matrix4(),p=add(t.p,mul(n,h));return M.set(q[0],n[0],T[0],p[0],q[1],n[1],T[1],p[1],q[2],n[2],T[2],p[2],0,0,0,1)};
  const h=lageAn(heb,.0045);if(h)G.g(kissen(.015,.005,lang,.0022,3),AL,h);const k=lageAn(heb-.42,.0040);if(k)G.g(kissen(.018,.006,.012,.0025,2),'#1a1d22',k)};
 if(teil=='schale'){um([0,.060,.085],[0,.45,.89],.013,1.35,.92,.036);um([0,.005,.115],[0,.72,.69],.013,1.3,.95,.038)}else{um([0,0,.075],[0,1,0],.014,1.75,1.0);um([0,0,.130],[0,1,0],.014,1.75,1.0);G.g(band(g,[0,0,.176],[0,1,0],[1,0,0],-PI,PI,.030,.0022,40,0,2),'#1a1d22')}return G.fertig()});
/* Stockteller fuer Tiefschnee: Ring mit Speichen; Handschlaufe */
const teller=()=>merke('teller',()=>{const G=new Netz(),g=new THREE.TorusGeometry(.05,.0055,8,28);g.rotateX(PI/2);G.g(g,'#16181c');for(let i=0;i<6;i++){const a=i*PI/3;G.g(rohr([[0,.008,0],[Math.cos(a)*.028,.004,Math.sin(a)*.028],[Math.cos(a)*.05,0,Math.sin(a)*.05]],.0042,6,5),'#16181c')}const n=new THREE.CylinderGeometry(.011,.013,.03,12);G.g(n,'#16181c',lage(0,.006,0));return G.fertig()});
/* alles, was der Fahrer zum ersten Mal braucht, einzeln vorweg rechnen. W: Ausruestung */
const vor_=function*(W,farben){yield*gewandNetze_();const R=farbig('rucksack',W,farben),k=LISTE.laenge[W.laenge].k;kapuze(R.l?1:0);yield;kragen(farbig('outfit',W,farben));yield;if(R.l){RUECK();yield;packGeo(R,k);yield;gurtGeo(R,k);yield;huefteGeo(R);yield}{const H=TEILE.helm[W.helm],h=TEILE.handschuh[W.handschuh];if(H.v){WARE.helm(H.f,H.v);WARE.visier()}else bandGeo(H.f);yield;if(h.b||h.m||h.k){WARE.hand(h.b||'',h.m||0,h.k||0);yield}}skiNetz(skiVon(W));yield};
return{EINHORN,SATZ,satz,vor_,TEILE,LISTE,ZUSATZ,ZONEN,STD,pruef,FK,FARB,farbig,SKIREG,schnitt,jackeVon,werk,skiMass,skiVon,skiWerte,bug,skiAn,setzSki:S=>SKIF=S,packRahmen,belegt,gewandGeo,gewandMat,kapuze,kragen,haengt,tuchF,packGeo,gurtGeo,huefteGeo,airGeo,bandGeo,helmTeile,helmMat,glasMat,deck,skiNetz,bindung,schnallen,teller,schild,flaecheT,schrift,zacke,marke}})();
