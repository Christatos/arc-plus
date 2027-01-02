# Freie Berge (Gebiet `welt`)

Eine zusammenhängende, erfundene Bergwelt: 24,6 × 24,6 km, vom Meer (0 m) bis zur Krone (4 660 m), zwölf Gebiete, 154 Gipfel und Nebengipfel.
Der alte „Freie Berg“ (`berg.js`, `frei`) ist seit Jänner 2027 entfernt. Wer ihn zuletzt gewählt hatte, landet hier. Die Skischule steht jetzt am Abendrücken (`schule.js`, `schulhang.py`).

## Aufbau

| Datei | Inhalt |
|---|---|
| `rails.js` | Rails und Boxen für Ski und Snowboard: Formen, Auffahrt, Rutschen, Punkte. Wo sie stehen, sagt `welt.js` (`B.RA`) |
| `weltaufgaben.js` | die 16 Challenges. Wird von `werkzeug/welt/aufgaben.py` geschrieben, weil die Strecken aus den Linien kommen. **Nicht von Hand ändern** |
| `weltdaten.js` | fertiges Gelände: 3072 × 3072 Höhen im 8-m-Raster, Pisten, Wald, Seen, Wege, Häuser, Lifte, Linien. Aufbau wie `arlbergdaten.js`. **Nicht von Hand ändern** |
| `welt.js` | was es nur hier gibt: Park, Halfpipe, Big Air, Windlippen, Schneekissen, Wellen, Japan-Dorf, Eistunnel, Felstore, Stege, Meer, Horizont, Schneetiefe und Baumarten je Gebiet |
| `arlberg.js`, `wege.js`, `schnee.js`, `fels.js`, `gebiet.js` | gemeinsamer Bau wie bei Arlberg und Loser. Neue Möglichkeiten sind Zusätze, die ohne Angabe im Gebiet nichts ändern |
| `werkzeug/welt/` | Rechenprogramme (Python, numpy, numba, scipy, skimage, sklearn), aus denen das Gelände entsteht |

Reihenfolge: `makro` (Grate, Täler, Erosion grob) → `mittel` (16 m, Gletscher, Vulkan, Türme) → `fein` (8 m, Ergebnis `Z8a`) → `relief` (Hügel, Rippen, Rinnen, Terrassen, Übergänge, je Gebiet ein eigener Charakter, Ergebnis `Z8b`) → `linien` (Pisten, Signature Runs, freie Linien) → `praep` (Dörfer, Abfluss, Pistenbau, Gegenhänge entfernen) → `raus` (schreibt `weltdaten.js`, ruft dabei `spruenge` auf: rund 38 600 Windlippen und 11 500 Klippen) → `einbau`.

`neu.sh` rechnet alles ab `relief` neu (rund 2,5 Minuten). Danach `aufgaben.py` laufen lassen, sonst passen die Strecken der Challenges nicht mehr.

## Regeln im Gelände

* Zuerst die Linien, dann das Gelände: 42 Pisten, 20 benannte Signature Runs, 212 weitere Linien. Jede läuft durchgehend bergab. `praep.py` misst das und gleicht Gegenhänge mit der kleinstmöglichen Änderung aus.
* Auf den Linien hält der Schnee auch im Steilen (Korridor rund 70 m), daneben schaut der Fels heraus.
* Mulden ohne Ausgang bekommen ein Tal. Ausnahme sind die Seen.
* Abseits der Pisten ist das Gelände absichtlich unruhig. Maßstab ist der Steinmähder am Arlberg: beim freien Fahren ergeben sich rund 5 Sprünge je Kilometer, am Arlberg 3, in der ersten Fassung dieser Welt 0,5 (gezählt mit `frf.py`).
* Pisten, Halfpipe und Parkbahnen bleiben glatt, und mitten auf den Linien liegt kein Fels.
* An den gebauten Sprüngen hebt man genau an der Kante ab (`T.kante`, siehe `scharf` in `fahrt.js`).

## Rails

41 Stück in der Freestyle Republic: die Rail-Meile auf der Piste Republik und die kleine Bahn im Freistil. Vor jeder Schiene liegt eine Auffahrt aus Schnee, auf den letzten 17 m führt der Schnee leicht zur Mitte. Sonst ist an der Fahrt im Schnee nichts geändert. Alle werden mit Ski und Snowboard bei 9, 14 und 19 m/s sauber durchfahren (`rail1.py`).

## Challenges

16 Stück, mindestens eine in jedem Gebiet, freigeschaltet nach und nach. Neue Arten in `geschichte.js`: `rail`, `trick`, `hoch`, `zeit`, `fang`. Grenzen fürs Snowboard stehen in `brettaufgaben.js` (`MITB.ziel`, `grB`). `chal.py ski|brett "x61,x62"` fährt sie mit einem einfachen Autopiloten ab und meldet die Medaille.

## Unverändert

Fahrphysik, Steuerung, Haltung, Kamera, Tricks und Ausrüstung sind nicht angefasst (`fahrt.js` nur ein Kommentar, `brett.js` gar nicht). Gelände, Netze und Testfahrten am Arlberg und am Loser sind mit dem Stand davor verglichen: gleich.

## Prüfen

`werkzeug/welt/fahr.py ski|brett` fährt alle Linien mit der echten Fahrphysik ab, `frei.py` sucht Hindernisse auf den Linien, `lift.py` fährt alle 29 Lifte, `gleich.py` vergleicht die anderen Berge mit einem zweiten Arbeitsstand, `leist.py` zählt Dreiecke und Zeichenaufrufe.

## Offen

* Polarlicht, Wasserfälle, Minen
* Steilheit: viel Gelände über 35 Grad, vor allem an der Krone und in Alaska
* Messung auf einem echten Handy
* Am äußersten Rand, weit hinter den Pisten, liegen ein paar Tümpel zwischen Gelände und Horizont
