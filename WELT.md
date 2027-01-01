# Freie Berge (Gebiet `welt`)

Eine zusammenhängende, erfundene Bergwelt: 24,6 × 24,6 km, vom Meer (0 m) bis zur Krone (4 660 m), zwölf Gebiete, 154 Gipfel und Nebengipfel.
Der alte „Freie Berg“ (`berg.js`, `frei`) ist unverändert und bleibt daneben spielbar.

## Aufbau

| Datei | Inhalt |
|---|---|
| `weltdaten.js` | fertiges Gelände: 3072 × 3072 Höhen im 8-m-Raster, Pisten, Wald, Seen, Wege, Häuser, Lifte, Linien. Aufbau wie `arlbergdaten.js`. **Nicht von Hand ändern** |
| `welt.js` | was es nur hier gibt: Park, Halfpipe, Big Air, Windlippen, Schneekissen, Wellen, Japan-Dorf, Eistunnel, Felstore, Stege, Meer, Horizont, Schneetiefe und Baumarten je Gebiet |
| `arlberg.js`, `wege.js`, `schnee.js`, `fels.js`, `gebiet.js` | gemeinsamer Bau wie bei Arlberg und Loser. Neue Möglichkeiten sind Zusätze, die ohne Angabe im Gebiet nichts ändern |
| `werkzeug/welt/` | Rechenprogramme (Python, numpy, numba, scipy, skimage, sklearn), aus denen das Gelände entsteht |

Reihenfolge: `makro` (Grate, Täler, Erosion grob) → `mittel` (16 m, Gletscher, Vulkan, Türme) → `fein` (8 m) → `linien` (Pisten, Signature Runs, freie Linien) → `praep` (Dörfer, Abfluss, Pistenbau, Gegenhänge entfernen) → `raus` (schreibt `weltdaten.js`) → `einbau`.

## Regeln im Gelände

* Zuerst die Linien, dann das Gelände: 42 Pisten, 20 benannte Signature Runs, 212 weitere Linien. Jede läuft durchgehend bergab. `praep.py` misst das und gleicht Gegenhänge mit der kleinstmöglichen Änderung aus.
* Auf den Linien hält der Schnee auch im Steilen (Korridor rund 70 m), daneben schaut der Fels heraus.
* Mulden ohne Ausgang bekommen ein Tal. Ausnahme sind die Seen.
* An den gebauten Sprüngen hebt man genau an der Kante ab (`T.kante`, siehe `scharf` in `fahrt.js`).

## Unverändert

`fahrt.js`, `brett.js` und alle Dateien für Steuerung, Haltung, Tricks, Kamera und Ausrüstung sind nicht angefasst. Gelände, Netze und Testfahrten (Ski und Snowboard) am Arlberg, am Loser und am alten Freien Berg sind mit dem Stand davor verglichen: gleich.

## Prüfen

`werkzeug/welt/fahr.py ski|brett` fährt alle Linien mit der echten Fahrphysik ab, `frei.py` sucht Hindernisse auf den Linien, `lift.py` fährt alle 29 Lifte, `gleich.py` vergleicht die anderen Berge mit einem zweiten Arbeitsstand, `leist.py` zählt Dreiecke und Zeichenaufrufe.

## Offen

* Geländer (Rails) im neuen Park, Polarlicht, Wasserfälle, Minen
* Challenges und Geschichten für dieses Gebiet
* Steilheit: etwas mehr steiles Gelände als im Plan (28–45° rund 47 % statt 40 %)
* Messung auf einem echten Handy
