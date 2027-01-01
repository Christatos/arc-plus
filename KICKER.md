# Kicker bauen: technische Umsetzung

Im Stand baut der Spieler im freien Gelände eigene Kicker. Anfahrt und Landung entstehen von selbst. Stand: 31. Dezember 2026.

## Bestandsaufnahme (Phase A)

| Bereich | Was schon da war | Was der Kicker davon nutzt |
|---|---|---|
| Gelände | `T.hoehe(x, y)` ist die einzige Quelle für Fahrt, Landung, Kamera und Abdrücke. Dahinter liegen gerechnete Höhen (`berg.js`, `arlberg.js`) | `T.hoehe` wird je Berg einmal umhüllt. Ohne Kicker kommt derselbe Wert zurück |
| Netz | Kacheln je 240 m, um den Fahrer ein 1-m-Gitter (`FL`), darin die feinen Netze für Spuren | Eigenes Netz je Kicker. Dort, wo es liegt, schneidet der Schnee-Shader das Gelände aus |
| Schanzen | Am Arlberg feste Schanzen mit eigenem Netz und einer Hilfe, die Tempo und Winkel an der Kante festhält (`geschichte.js`). Am freien Berg Schanzen im Gelände mit genauer Abhebe-Regel | Die genaue Regel vom freien Berg. Die Hilfe vom Arlberg nicht, sie wäre ein künstlicher Eingriff |
| Schneetiefe, Fels | `T.schnee`, `T.fels` | Umhüllt: Anfahrt und Rampe sind getreten, die Landung ist weicher, kein Fels |
| Speicher | `speich` (localStorage) | Schlüssel `kicker`, je Gebiet eine Liste |
| Modi | Filmstudio und Karte hängen sich vor `takt` | Der Bau-Modus macht es genauso, `SP.z` ist dann `kicker` |

## Dateien

- `kicker.js`: Form, Kollision, Einhängen in den Berg. Kein Bild.
- `kickerbau.js`: Netz, Modus, Vorschau, Aufbau, Speichern, Bedienung.
- Kleine Eingriffe: `gelaende.js` (`HOLZ`, `Raster`), `arlberg.js` und `berg.js` (`umHind`), `naturnah.js` und `japan.js` (gefällte Bäume nicht zeichnen), `fahrt.js` und `brett.js` (Getter `scharf`), `schnee.js` (`KIU`, `KICK_GL`, Option `kick`), `spiel.js` (`netzH`), `bleibspur.js` (`raus`), `stimmung.js` (keine Fahrtwind-Striche im Modus), `profil.js` (Kicker im Spielstand als Text), `index.html`, `bergladen.js` (`SKRIPTE`).

## Sichtbare Form und Kollision sind dasselbe

`rechne(k, roh, weg)` baut ein Punktgitter im Rahmen des Kickers: `s` längs (0 an der Kante), `q` quer. Aus seinen Dreiecken entsteht das Bild, dieselben Dreiecke liefern über `dort(G, s, q)` die Höhe für die Fahrt. Gemessen: unter 1 mm Unterschied, am Rand höchstens 7 mm Stufe, wo das Gelände selbst keine hat.

Der Aufbau im Bild (`Netz.bau(u)`) verschiebt nur Bildpunkte. Die Höhe für die Fahrt steht schon, bevor er beginnt.

## Anfahrt und Landung

1. Längsprofil und Querneigung des Hangs, geglättet.
2. Rampe: runder Übergang, die letzten Meter gerade. Am steilen Hang richtet sie sich weiter auf.
3. Anfahrt: so lang, dass man aus dem Stand das Tempo der Form erreicht (9 bis 60 m), höchstens bis zu einer Kuppe, hinter der es mehr als 0,5 m zurück bergauf ginge. Ein flaches Stück wie eine Straße beendet sie also nicht. Steht ein Haus darin, wird sie davor abgeschnitten; diese Länge steht als `l` im Speicher. Gerechnet mit Gefälle, Reibung und Luftwiderstand der harten Piste.
4. Flugbahn von der Kante, ohne Zutun des Fahrers.
5. Landung: das echte Gelände, unberührt. Geprüft wird in drei Spuren mit etwas mehr und etwas weniger Tempo. Erst wenn der Aufprall dort zu hart wäre (`land`), werden zuerst die Buckel herausgenommen (`fo`), dann ein Keil aufgesetzt. Beim Hip kommt ein Rücken nur dazu, wenn der Hang nicht schon selbst zur Seite abfällt. Bei unberührter Landung (`na`) endet das Gitter gleich hinter der Rampe (`s1`), das Ende der Landung steht in `z1`.
6. Alles läuft an den Rändern in den Hang aus.

| Form | Höhe | Tempo an der Kante |
|---|---|---|
| Small | 0,6 bis 1,3 m | rund 30 bis 37 km/h |
| Medium | 1,1 bis 2,2 m | rund 39 bis 47 km/h |
| Large | 2,0 bis 3,6 m | rund 49 bis 60 km/h |
| Hip | 1,2 bis 2,4 m | rund 38 bis 46 km/h |

Neue Formen kommen als Zeile in `FORM` dazu.

## Fahrphysik

Kein Schub, kein Absprungimpuls, keine neue Sprungmechanik. Geändert ist eine Bedingung: `T.spass || T.rennen` heißt jetzt `scharf` und gilt zusätzlich auf der Rampe eines eigenen Kickers (`T.kante`). Damit hebt der Fahrer am Arlberg und am Loser nach derselben Regel ab wie am freien Berg, nämlich erst, wenn der Boden wirklich weg ist.

## Bäume und Latschen

`imWeg(G)` sucht heraus, was wirklich stört, und nur das wird gefällt: was in der gefahrenen Spur steht (`spur`: Anfahrt, Fuß der Rampe, Landung, 21 m Auslauf), was bis in die Flugbahn ragt und was im geschaufelten Schnee hängen bliebe. Was daneben steht oder unter dem Flug bleibt, bleibt stehen. Eine Höchstzahl gibt es nicht, sichtbar umfallen höchstens 24. Die Platzsuche zieht Stellen ohne Fällen vor.

Im Entwurf sind sie orange markiert, beim Bauen fallen sie zur Seite. Nicht gespeichert wird, was gefällt ist: es ergibt sich beim Laden wieder aus dem Kicker, sobald man näher als 600 m kommt. Wird ein Kicker gelöscht, stehen seine Bäume wieder da. Technisch trägt ein Baum `weg`, `HOLZ` in `gelaende.js` merkt sich den Ort, damit das auch nach dem Nachladen eines Geländestücks gilt. `Raster.nah` überspringt solche Bäume, die Bilder nah und fern werden auf null gesetzt.

## Wo gebaut werden darf

**Verboten ist nur, wo wirklich etwas steht oder wo Kicker nicht hingehören** (`pruefe`): Rampe, Flug und Landung auf der Piste, Wasser, ein Haus, ein geparktes Auto oder ein Felsblock an der Rampe, Lifttrassen (unter Gondeln und Sesseln darf der Anlauf durch), Startplätze, vorhandene Schanzen und Kanten, andere Kicker, Gebietsrand, kein Platz für den Anlauf. Höchstens 30 Kicker je Gebiet, höchstens 170 m vom Fahrer entfernt. In Aufgaben, auf Skitour, am Lift und zu Fuß ist der Modus zu. Der Knopf Kicker bleibt bei jeder freien Fahrt sichtbar, matt heißt: gerade nicht. Beim Antippen und in der Pause steht der Grund dabei (`warum`).

**Alles andere ist ein Hinweis** (`rat`, gelber Punkt, höchstens zwei zugleich): wenig Schwung, Felsblock im Anlauf, Anlauf über 41 Grad, unebenes Gelände, Landung im Fels, Fels, Haus oder Felsblock nach der Landung, harte Landung, schräger Anlauf. Gebaut werden darf trotzdem. Die Platzsuche nimmt solche Stellen nur, wenn es keine bessere gibt.

An Abbrüchen bewegt niemand mehr als rund vier Meter Schnee (`schaufel` in `kicker.js`), dort bleibt die Stufe stehen. Bis drei Meter ändert sich nichts.

Geprüft am 1. Jänner 2027: von 1200 zufälligen Plätzen im Gelände sind 1070 erlaubt, vorher 564. 600 davon gefahren mit Ski und Board: keine unbrauchbaren Zahlen, niemand unter dem Boden. An den 342 Plätzen ohne Hinweis hebt jeder ab, ein Sturz (Board, Baum). An Plätzen mit Hinweis wird gestürzt, meistens im Fels.

**Nach dem Kicker gibt es keine Grenze für die Steilheit.** Bis 1. Jänner 2027 galten die 41 Grad auch für die Landung. Das war falsch: je steiler der Hang, desto weicher der Aufsprung (Mitte rund 6 m/s bei 36 bis 39 Grad, rund 4 m/s ab 51 Grad). Geprüft mit 144 Kickern über Landungen von 42 bis 60 Grad auf allen drei Bergen, Ski und Board: kein Sturz durch den Aufsprung, nur weiter unten durch Bäume, Fels oder Wasser, weil der Testfahrer nach der Landung nicht lenkt. Ab rund 57 Grad schaut fast überall Fels heraus, und der verbietet die Landung weiterhin. Liegt blanker Fels erst unterhalb der Landung in der Spur, steht das im Text (`felsAb_`), verboten ist es nicht.

### Straßen und Pisten

* **Straßen und Wege stören nirgends.** Man darf darüber springen, darüber anlaufen und die Rampe daraufstellen. Nur wer genau auf der flachen Fahrbahn landen würde und dabei zu hart aufkäme, bekommt den Hinweis, den Kicker ein Stück zu schieben. Schneestangen und Leitplanken unter der Flugbahn zählen nicht (`tief_`). Geschaufelter Schnee deckt die Fahrbahn auch im Bild zu (Attribut `dk` am Netz, `schnee.js`).
* **Piste:** Nur der Anlauf darf darüber. Dort bleibt der Schnee, wie er ist (`PI` in `rechne`), es wird nichts eingeebnet. Ist die Piste quer geneigt, muss man die Spur halten, das steht auch im Text nach dem Bauen.
* **Verkehr** (`sperren` in `leben.js`): Steht die Rampe auf einer Fahrspur, wenden Autos und Busse davor, sobald die Gegenspur frei ist. Führt nur die Spur darüber, halten sie an, solange dort jemand unterwegs ist (schneller als 1,2 m/s). Fahrende Autos zählen beim Bauen nicht als Hindernis. Ohne Kicker an einer Straße rechnet der Verkehr wie vorher.

Geprüft mit zufälligen Plätzen, je 36 Kickern, Ski und Board, Lenker wie am Stick: Straße Arlberg und Loser, Anlauf über die Piste Arlberg und Loser. Alle heben ab. Ein Sturz: am Loser steht 30 m hinter der Landung ein Baum, dem der Testfahrer nicht ausweicht. Verkehr: vier Stellen am Arlberg über je 7 Minuten, kein Auto in der Rampe, keines in der Spur, wenn jemand anfährt, kein Stau.

## Bedienung

| | PC | Handy | Controller |
|---|---|---|---|
| Öffnen, im Stand | B | Knopf Kicker | R1 |
| Öffnen aus der Pause | Kicker bauen | Kicker bauen | Kicker bauen |
| Schieben | ziehen oder WASD | ein Finger | linker Stick |
| Ansicht | rechte Taste, Mausrad | zwei Finger | rechter Stick |
| Drehen | Q, E | Regler | L2, R2 |
| Form, Größe | 1 bis 4, + und − | Knöpfe, Regler | L1, R1, Steuerkreuz |
| Bauen | Enter | Bauen | Kreuz |
| Vorspulen, überspringen | Leertaste, Enter | Knöpfe | Kreuz, Kreis |

„Zum Anlauf“ setzt den Startpunkt oben an die Anfahrt. „Neu starten“ bringt den Fahrer danach immer wieder dorthin.

## Nachweis

- 36 Fahrten mit fester Eingabe (drei Berge, Freeride-Ski, Slalomski, Snowboard, je ohne Kicker und mit einem Kicker im Gebiet): Ort, Tempo, Lage, Druck, Punkte und Stürze bitgleich mit dem Stand davor.
- Bild ohne Kicker: sechs Szenen, höchstens 12 von 360 000 Bildpunkten anders.
- 234 Kicker (alle Formen, drei Größen, 26 Orte auf drei Bergen) mit der echten Fahrphysik übersprungen, Ski und Snowboard: jeder hebt auf Ski ab, kein Sturz. 190 davon landen im unberührten Gelände. Tempo an der Kante im Mittel 0,5 km/h neben der Vorausrechnung, höchstens 9,1. Weite im Mittel 0,3 m daneben, höchstens 8,1 m. Aufprall höchstens 10,9 m/s.
- 80 Kicker mitten im Wald und in den Latschen: alles Gefällte ist weg, für Bild und Kollision, und nach dem Löschen wieder da. Kein Sturz.
- Alle vier Formen an drei Orten im laufenden Spiel mit normaler Lenkung angefahren, Ski und Snowboard: 24 von 24 getroffen und gelandet.
- Rechenzeit beim Schieben: 4 ms je Bild am Rechner, 16 ms bei vierfach gedrosseltem Prozessor.

## Grenzen

- Mitspieler sehen fremde Kicker noch nicht, sie werden nicht übertragen.
- Gespeichert wird im Browser, also je Gerät. Über „Spielstand als Text“ kommen die Kicker auf ein anderes Gerät mit.
- Auf einem echten Handy ist es noch nicht gemessen.
