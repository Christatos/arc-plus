# Optik: was seit dem 27. Dezember 2026 anders ist

Nur Bild. Fahrphysik, Steuerung, Gelenke, Bewegungen und Kollisionen sind unverändert.

## Geändert

| Bereich | Dateien | Neu |
|---|---|---|
| Fahrer | `stoff.js`, `koerper.js`, `ausruestung.js`, `figur.js` | schmalere Proportionen, Hände mit Fingern, Helme und Brille neu geformt, Kragen, Kapuze und Gurte bewegen sich mit dem Körper, Knochengewichte auf Summe 1 (keine Zacken an den Umrissen) |
| Licht | `licht.js`, `spiel.js`, `rennen.js` | Schnee wirft Licht zurück, Schattenseiten nicht mehr dunkelblau |
| Lifte | `seilbahn.js` (neu), `arlberg.js`, `liftfahrt.js`, `stationen.js` | Sessel, Kabinen, Klemmen, Stützen mit Rollen, Podest und Leiter, Stationshauben, Diensthäuser |
| Gebäude | `stationen.js`, `huetten.js`, `japan.js`, `berg.js` | Fenster mit Laibung, Dachwerk, Schneelast, Rinnen, Balkone, Türen, Bruchstein, senkrechte und waagrechte Schalung |
| Geräte | `maschinen.js` (neu) | Pistenraupe, Schneemobil, Schneekanone, Lanze, Bank |
| Personen | `volk.js`, `leben.js`, `laden.js` | ruhigerer Stoff, Schuhe, Schirmbar, Ski und Jacken im Geschäft |

## Feinheiten nach Abstand

`STATION.Bau` hat drei Ebenen: `s`/`g`/`B` immer, `F`/`BF` nur nah, `BW` nur fern. Die nahe Ebene entsteht erst beim ersten Näherkommen (`Bau.grob`), damit das Laden kurz bleibt. `dichtGeo` legt gleiche Ecken zusammen und speichert Normalen und Farben in 16 Bit.
Die Geräte aus `maschinen.js` sind keine Hindernisse. Wer das ändert, ändert die Physik.

## Messung (Rechner ohne Grafikkarte, gleiche Kameraplätze am Arlberg)

| Ort | Dreiecke vorher | nachher |
|---|---|---|
| Dorf Lech | 2 531 607 | 2 154 596 |
| Schirmbar | 2 977 318 | 2 682 313 |
| Liftschlange | 2 886 913 | 2 511 384 |
| Talstation Kriegerhorn | 1 166 735 | 1 291 623 |
| Stütze | 1 391 125 | 1 438 081 |
| Pistenwirt | 2 401 260 | 2 089 627 |
| Galzigbahn | 2 509 283 | 2 230 865 |
| Flexenbahn | 1 186 839 | 1 169 358 |

Zeichenaufrufe je Ort zwischen 3 und 11 % mehr. Speicher 646 → 481 MB.

## Nachweis Fahrphysik

Acht Fahrten mit fester Eingabe (alle drei Berge, Freeride, Slalom, Riesentorlauf, Super-G, Abfahrt), je einmal als PC und als Handy, vorher und nachher: Ort, Tempo, Lage, Punkte, Stürze und alle Gelenke sind in jedem Bild bitgleich. Dabei bekommt three.js einen eigenen Zufall, weil es für die Namen seiner Objekte sonst Zahlen aus derselben Reihe verbraucht wie die Stürze. Geländehöhe und Hindernisse um alle Stationen, Hütten, Kirchen und Geschäfte sind gleich.

## Zweite Runde: Brust, Helm, Brille, Hosen, Leute auf den Hütten

| Was | Wo | Wie |
|---|---|---|
| Brust fällt nicht mehr ein | `koerper.js` (Gewichte `wi`, `w`), `stoff.js` | Der Brustkorb hängt am Brustknochen statt zu zwei Dritteln am Halsknochen, der Arm zieht nur noch die Achsel mit. Bauch vorne 3 cm flacher. Gelenke unverändert |
| Helm mit kurzem Schirm | `koerper.js` (`helmF`, `helmR`) | Lippe knapp über der Brille, Mittelgrat, abgesetzte Oberschale, echte Luftschlitze, kleinere Ohrenteile |
| Brille | `koerper.js` (`rahmen`, `glas`), `figur.js` | größeres, stärker gewölbtes Glas, davor nur gut 2 mm Rand, Schaumstoff dunkel |
| Hosenschnitt | `aussehen.js` (`SCHNITT`, `hose`), `ausruestung.js` (`hose` in `ZUSATZ`, `STD`, `LISTE`) | 0 schmal, 1 normal, 2 baggy. Rechnet nur die Stoffpunkte um, gespeichert unter `hose` in der Ausrüstung |
| Hals der Leute | `gaeste.js`, `personal.js` | Zwischen Kopf und Rumpf fehlte ein Ring Dreiecke, jetzt geschlossen. Hautton vom Kiefer bis zur Brust angeglichen, Kopfhaut unter hellem Haar nicht mehr dunkel |
| Bedienung | `personal.js`, `volk.js` | Dirndl mit genähten Falten, Schürze mit Bund und Masche, Pufferl, Schnürung; lange und kurze Schürzen neu, Hose und Beine schauen beim Gehen nicht mehr durch; hochgestecktes Haar oder Pferdeschwanz; Halbschuh `halbschuh` in `koerper.js` |
| Haltung der Leute | `volk.js` (`fuss`, `schmal`), `einkehr.js` (`steh`, `geh`) | Sohlen stehen am Boden (vorher 5 cm darüber), Knie fast gestreckt, Schultern der Frauen schmaler |
| Bildschärfe | `spiel.js` (`LEIST`), `licht.js` | Median der Bildzeit statt Mittel, kurze Hänger zählen nicht, Auflösung steigt wieder, am Handy nicht mehr unter 1 außer im Notfall |

Nachweis wie oben: acht Fahrten am PC und als Handy, gleiches `fahrt.js`, vorher und nachher bitgleich.

## Dritte Runde: Hose

| Was | Wo | Wie |
|---|---|---|
| Schritt | `stoff.js`, `koerper.js` (Gewichte), `aussehen.js` (`SCHNITT.c`, `br` in `hose`) | Der Stoff spannt sich glatt von einem Oberschenkel zum anderen, der Schritt sitzt gut 10 cm tiefer. Er hängt zu einem Drittel am Becken und zu zwei Dritteln an beiden Oberschenkeln |
| Oberschenkel | `stoff.js`, `aussehen.js` (`SCHNITT.W`) | normal und baggy deutlich weiter, ab dem Knie gerade |
| Saum am Skischuh | `figur.js` (`fb`), `koerper.js` (Gewichte), `stoff.js` | Der Saum liegt vorne auf dem Rist, seitlich und hinten fällt er über die Schale. Er hängt anteilig an zwei zusätzlichen Knochen 14 und 15, das sind die vorhandenen Schuhe. Gelenke unverändert |
| Jackenschoß | `stoff.js` (`si`, `sw`), `ausruestung.js` (`ohne`) | steht über der weiteren Hose ab; Hosenstoff, der sicher darunter liegt, wird nicht gezeichnet |

Nachweis wie oben: acht Fahrten am PC und als Handy bitgleich.

## Vierte Runde: Jacken und eigener Fahrer

| Was | Wo | Wie |
|---|---|---|
| Schoß der Jacke | `stoff.js` (`s`, `si`, `sw`) | War vorne 11 cm länger als hinten. Jetzt neu gebaut, hinten länger als vorne |
| Fünf Schnitte | `aussehen.js` (`JACKE`, `jacke`), `ausruestung.js` (`jacke`, `jackeVon`, `schnitt`) | 1 tailliert, 2 normal, 3 oversized, 4 boxy, 5 Anorak. 0 nimmt den Schnitt des Modells (`j` beim Outfit). Länge vorne, seitlich, hinten, Weite von Rumpf und Ärmel. Mit Rucksack bleibt die Taille gebunden |
| Taschen und Zipps je Schnitt | `ausruestung.js` (`GEW_M`, Wert `js`) | Anorak mit kurzem Zipp und Kängurutasche, Boxy mit Brusttasche und Schnurzug, Oversized mit zwei Brusttaschen, tailliert mit Teilungsnähten |
| Stoff hängt gerade | `figur.js` (`schossK`) | Vier Hilfsknochen in den Hüftgelenken, nur für die Kleidung. Gelenke unverändert |
| Mein Fahrer | `menue.js`, `profil.js` | Wieder auf der Startseite, dazu ein Weg von der Ausrüstung hin und zurück |

### Kopf und Gesicht neu

Seit dem 31. Dezember 2026 ersetzt, siehe „Charakterkopf neu“ ganz unten.

| Was | Wo | Wie |
|---|---|---|
| Köpfe | `koepfe.js` (`neu`), `kopf.js` (`grund`, `form`) | Zwölf Köpfe auf einem gemeinsamen Netz nach MakeHuman (CC0), nur die linke Hälfte gespeichert. Echter Hals, Hinterhaupt bei allen gleich, damit Helm und Frisuren passen. Ohne Helm einmal feiner geteilt |
| Formregler | `kopf.js` (`REGLER`), `profil.js` (`formen`) | 16 Regler von Alter bis Ohren, gespeichert unter `r` im Aussehen, nur was abweicht |
| Haut, Lippen, Brauen, Sommersprossen | `kopf.js` (`hautMat`) | Gerechnet, keine Bilder mehr. Alles hängt an `p0`, der Lage am Durchschnittskopf, und wandert mit jeder Form mit |
| Haare und Bart | `kopf.js` (`schichten`, `haarMat`), `aussehen.js` (`HAAR`, `BART`) | Dünne Schichten übereinander. Neue Einträge immer hinten anfügen, die Nummern sind gespeichert |
| Haaransatz und Bartzonen | `kopf.js` (`ansatz`, `zonen`, `ZONEN`) | Stehen zweimal da, in JS und für die Grafikkarte. Immer beide ändern |

Nachweis: acht Fahrten am PC und als Handy bitgleich mit dem Online-Stand davor.

## Fünfte Runde: Gesamtprüfung am 28. Dezember 2026

| Was | Wo | Wie |
|---|---|---|
| Weniger Rechenzeit je Bild | `licht.js` (Block „Rechenzeit sparen“) | Unsichtbares wird beim Zeichnen nicht mehr mitgerechnet: am Arlberg 5 800 von 7 100 Objekten. Gleiches Material wird nach Netzart sortiert, damit die Shaderfassung nicht ständig wechselt |
| Weniger Hänger beim Fahren | `licht.js` (`BILD.waermen`), `spiel.js` (`vorschau`, `FERTIG_`), `naturnah.js` (`vor`) | Alle Shaderfassungen und die Baumbilder entstehen beim Laden. Vorher blieb das Bild beim ersten Wald stehen |
| Schneller laden | `arlberg.js`, `leben.js`, `stationen.js`, `ausruestung.js` (`band`) | Bergschatten, Karte, Parkplätze, Stationen und Gurte ohne Umwege gerechnet. Ergebnis Byte für Byte gleich |
| Missionen und neues Gelände | `geschichte.js` (`weg`, `startS`) | Die Strecken kreuzten den Fels, der seit der Nacht davor abwirft. 24 Strecken laufen jetzt daneben, Fotos, Tore, Texte und Fundstücke sind auf die neuen Meter umgerechnet. „Steilwand“ startet unter dem Felsband, „Langer Zug“ über der Kante am offenen Hang |
| Aufgeräumt | `gesicht.js` | entfernt, wurde nicht mehr geladen |

Nachweis: alle Netze, Farben und Karten der drei Berge gleich, sieben Szenen ohne einen anderen Bildpunkt, acht Fahrten am PC und als Handy bitgleich. Wer Gelände oder Felsen ändert, sollte danach alle Missionen mit einem Autopiloten abfahren.

## Sechste Runde: Bestandsaufnahme und gezielte Optik am 28. Dezember 2026

Zuerst geprüft, dann nur geändert, was in den Aufnahmen sichtbar schwach war. Zwölf der zwanzig Systeme blieben unangetastet (Bildaufbau, Schatten, Himmel, Schneeoberfläche, Fahrer, Kleidung, Häuser, Lifte und andere).

| Was | Wo | Wie |
|---|---|---|
| Felswände nah | `arlberg.js` (`wandStueck`), `fels.js` (`wand`, `wandVor`) | Zusammenhängendes Netz mit geteilten Ecken statt loser Schuppen: Pfeiler, Rinnen, schräge Bänder. Bis 150 m um den Fahrer feiner. `fe` trägt die Sturzgrenze aus `T.fels`: wo der Fels abwirft, sieht man Fels. `T.fels` selbst ist unverändert |
| Bäche und Flüsse | `wege.js` (`WEG_GL`, `STR`) | Strömung in zwei Phasen, die sich ablösen. Vorher zog sich das Muster mit der Spielzeit zu Schlieren. Der Himmel spiegelt sich mit |
| Glitzern | `schnee.js` (`glz_`) | Körner etwa so groß wie ein Bildpunkt, ab 18 m schwächer, ab 190 m aus |
| Nadelbäume nah | `naturnah.js` (`tafel`, `zweig`) | Schnee als lockere Polster statt Striche, kühleres Grün, graubraune Rinde und Lärchen. Die Baumbilder für die Ferne entstehen aus denselben Zweigen |
| Wald am Gegenhang | `schnee.js` (Block „Wald auf den Gegenhängen“) | Waldboden dunkler, Körnung ruhiger, kaum mehr Orange |
| Kulisse am freien Berg | `berg.js` (`NA`, `NM`, `kappe`) | Netz so dicht, dass jeder Grat mehrere Punkte bekommt. Vorher wurden aus Graten einzelne Nadeln. Nur Hintergrund, dort kann niemand fahren |
| Naht am Schneestück | `schnee.js` (`discard` am Rand von `feq`) | In der Entfernung bis 36 cm Überlappung, die gestrichelte Linie bei tiefer Sonne ist weg |

Nachweis: acht Fahrten am PC und als Handy bitgleich, Höhenkarten aller drei Berge gleich.

## Nachtrag: Blitzer und Zeitlupe, 28. Dezember 2026

| Was | Wo | Wie |
|---|---|---|
| Leeres Bild beim Anpassen der Schärfe | `spiel.js` (`LEIST.setz`, `LEIST.vorBild`) | Die neue Größe leert die Bildfläche. Sie wird jetzt unmittelbar vor dem nächsten Bild gesetzt statt danach |
| Heller Fleck durch ungültige Bildpunkte | `licht.js` (`HEIL_`), `wege.js`, `kopf.js`, `ausruestung.js`, `schnee.js` | In Shadern nie `pow` mit möglicher negativer Basis: Quadrate als `dot(x,x)`, sonst vorher `clamp`. Der Bildaufbau fängt ungültige Werte zusätzlich ab |
| Zeitlupe unter 20 Bildern je Sekunde | `spiel.js` (`schleife`, `rest`) | Auf Ski wird die Zeit bis hinunter zu 10 Bildern je Sekunde aufgeholt. Die Schritte der Fahrphysik bleiben 1/120 s |
| Hänger beim Zurücknehmen der Grafikstufe | `licht.js` (`runter`) | Die Shader der Stufe 1 entstehen nebenher, umgeschaltet wird erst danach |
| Automatik reagiert schneller | `spiel.js` (`LEIST.bild`) | Misst höchstens 1,8 s statt immer 50 Bilder |

Nachweis: acht Fahrten am PC und als Handy bitgleich, fünf Szenen ohne einen anderen Bildpunkt.

## Ruhiger Bildlauf am Handy, 28. Dezember 2026

| Was | Wo | Wie |
|---|---|---|
| Nachladen am Arlberg | `arlberg.js` (`T.weiter`, `hol`, `MACH`), `gelaende.js` (`gitterNetzH`) | Fehlende Stücke kommen nach Entfernung geordnet in `AUFG` und entstehen zeilenweise, je Bild rund 2,5 ms. Sofort gebaut wird nur, was unmittelbar vor dem Fahrer fehlt. `stueck`, `wandStueck`, `felsStueck`, `waldStueck`, `baeumeH` und `blockH` sind Generatoren |
| Straßenkarte | `wege.js` (`neuF`) | Nur das neue Feld von 32 × 32 Punkten geht zur Grafikkarte, nicht jedes Mal 1 MB |
| Automatik | `spiel.js` (`LEIST`) | Zählt auch, wie viele Bilder zu spät kommen, nicht nur den Mittelwert. Reihenfolge am Handy: Kantenglättung 4 auf 2, Schärfe, Effekte, zuletzt gleichmäßige 30 Bilder. Wirken drei Stufen nicht, liegt es nicht an der Grafik (Stromsparmodus oder Prozessor), dann kommt die Schärfe zurück |
| Merken | `licht.js` (`GRAFIKMERK`, `speich` „leist“) | Was flüssig lief, gilt drei Tage auch beim nächsten Start |
| Bildtakt | `spiel.js` (`BT`) | Handys mit 120 Hz zeichnen gleichmäßig jedes zweite Bild |
| Weniger Aufrufe | `berg.js` (`BLO`) | Ferne Geländestücke am freien Berg je 4 × 4 in einem Netz, 515 auf 287 Aufrufe |
| Verkehr, Leute, Lifte | `leben.js`, `arlberg.js` (`T.lebt`) | Am Handy weit weg nur jedes dritte Bild |
| Anzeige | `licht.js` (`MESSER`) | Wetter und Grafik, „Leistung anzeigen“: Bilder je Sekunde, verspätete Bilder, Rechenzeit, Schärfe |

Beim Laden (`T.nach_` mit `alle=2`) bleibt die Zahl der Schritte gleich, damit die Prozente in `bergladen.js` stimmen.

## Jacke: Aermelbund und Schulter (28.12.2026, abends)

- **Aermelbund** (`gewandNetze_`, Abschnitt BU): Der Aermel laeuft jetzt 2,2 cm ueber das Handgelenk auf den Handruecken und ist 3 cm nach innen umgeschlagen. Das Ende des alten Aermels wird dafuer entlang des Stoffes abgewickelt und neu geformt. Zwei eigene Knochen (HK1) kippen den Bund mit der Hand, die Drehung bleibt die des Unterarms (`Fahrer.bund`). Der Schaft des Handschuhs ist im Aermel schlank (`HAND.imAermel`).
- **Schulter**: Oben und aussen liegt der Stoff auf einer Rundung um das Gelenk (Halbmesser 7,6 cm), die ohne Kante in den Aermel uebergeht. Der Bewegungsuebergang sitzt auf dieser Rundung (`weichSchulter`, `kappe`), zwei Knochen fuer das Schulterblatt (HK2) nehmen die Kappe mit, wenn das Gelenk nach vorne wandert. Gurte und Kragen folgen denselben Knochen.
- **Armloch**: eigene Naht von der Schulterspitze bis in die Achsel. Genau dort wechselt jetzt auch der Schnitt von Rumpf auf Aermel (vorher eine gestrichelte Linie mitten auf dem Oberarm).
- **Latzhose**: Die Hose wird ohne Jackenschoss vollstaendig gezeichnet, vorher war an der Huefte ein schwarzes Loch.
- Geprueft: Physik und Gelenke in 8 Fahrten bitgleich, sechs Outfits, feines und grobes Netz, schmaler und kraeftiger Koerper, gehobene Arme, Huette, Gehen.

## Fahrtwind, Wald, Wucht, Streulicht, Staublawine, Stirnlampe, 30. Dezember 2026

| Was | Wo | Wie |
|---|---|---|
| Eiskristalle | `stimmung.js` (`KRI`, `kristalle`, `kaelte`) | Ein Zeichenaufruf, 400 Plättchen am Handy, 1200 am PC. Im Stand Glitzern, mit dem Tempo Striche. Folgt dem Regler „Tempo-Effekt“. Im Schneefall und Schneetreiben aus |
| Ring und Nebensonnen | `licht.js` (`hal` im Himmel) | 22-Grad-Halo bei kalter Luft: Morgenrot, Alpenglühen, Nebelmeer, bei Klar nur in der Früh |
| Wald | `naturnah.js` (`STO_`), `windstoss.js` | Bis zu vier Windstöße im Vertex-Shader, auch im Schattenmaterial. Schnee aus `GI` und `PULVER` |
| Wucht | `wucht.js`, Regler „Erschütterung“ in `kamera.js` | Absprung-Spritzer aus `GI` und `PULVER`, Landung und knappes Vorbeifahren als gedämpfte Federn auf die fertige Kamera. Keine Zeitlupe. Die Kamera merkt sich den Versatz nicht |
| Streulicht | `schnee.js` (`STREU_GL`) | Kanten und Kuppen im Gegenlicht, ohne Texturzugriff. `STREU.value=0` schaltet es aus |
| Staublawine | `staublawine.js`, `lawTakt` in `geschichte.js` | Ein `InstancedBufferGeometry` statt 46 bis 90 Sprites, Stoff von `PULVER.m` abgeleitet. Regeln der Mission unverändert |
| Stirnlampe | `wolken.js` (`LAMPE`), `licht.js`, `stirnlampe.js` | Kegel in `lights_fragment_begin`, Werte im Kamerasystem. Kein zusätzliches Licht, kein Schatten |

Neue Effekte, die würfeln, benutzen `WINDSTOSS.eigen`: die gemeinsame Zufallsreihe bestimmt sonst, wie ein Sturz ausgeht.
Nachweis: acht Fahrten am PC und acht als Handy, je 2400 Bilder, bitgleich mit dem Stand davor (`fahrt.js` und `sturz.js` mit eigener Zufallsreihe).

## Filmstudio und Wetterumschwung, 30. Dezember 2026

| Was | Wo | Wie |
|---|---|---|
| Schneewolke im Film | `pulverwolke.js` (`neu`), `film.js` (`AUFN.wolke`, `staub`) | Die große Wolke (`PULVER`) wurde nie mitgeschrieben und fehlte im Film. Jetzt steht jeder Ballen in der Aufnahme, dieselben zwölf Zahlen wie bei `GI`, erkennbar an der letzten ab 1000. Der Ort zählt ab dem Fahrer in diesem Augenblick |
| Stopp, Springen, Foto | `film.js` (`aufwirbeln`) | Nach jedem Sprung auf der Zeitleiste laufen nur die Teilchen der letzten 2,4 Sekunden kurz nach. So hängt der Schnee auch im Stand in der Luft |
| Alte Aufnahmen | `film.js` (`altWolke`), Kennzeichen `pv` | Ohne mitgeschriebene Wolke wird sie aus Tempo, Kante und Tiefe neu gerechnet |
| Ausschnitt | `film.js` (`schwenk`, `fokus`) | `f` je Schnitt ist die Stelle im Bild, an die die Bildmitte wandert. Die Kamera schwenkt um die Hochachse, der Horizont bleibt gerade. Gilt für alle Kameras, Foto und Video. Zwei Finger, rechte Maustaste, Umschalt oder der Knopf Ausschnitt |
| Leiste | `film.js` (`#fU`, `tafel`, `tipp`) | Am Handy hochkant 84 statt 242 Bildpunkte hoch, quer eine Zeile. Tippen blendet auch im Stand alles aus, beim Ziehen verschwinden die Knöpfe von selbst. Taste H |
| Kamerawechsel im Stand | `film.js` (`stell`), `kamera.js` (`hart`) | Bildwinkel und Platz sitzen sofort, vorher blieb beides stehen, bis es weiterlief |
| Umschwung | `stimmung.js` (`akt`, `uhrwerk`, `blende`) | Stimmung = Tageszeit und Wetter (heiter, Wolken, Schnee, Nebelmeer). Das Wetter wechselt nach 40 bis 190 Sekunden Fahrzeit, übergeblendet wird in 24 bis 40 Sekunden. Die Sonne steht dabei still, deshalb kein neuer Schatten. `sonne()` liest beide Enden einmal ab, danach werden je Bild nur 11 Farben und 8 Zahlen gemischt |
| Aus und Ausnahmen | Schalter unter Wetter, `speich` „umschwung“ | Missionen, Aufgaben und die Messfahrt behalten ihr Licht. Der Zufall kommt aus einer eigenen Reihe |
| Wetter im Film | `AUFN` (`wet`), `STIMM.film` | Die letzten zwei Fahrten zeigen das Wetter, das unterwegs war, samt Umschwung. Gespeicherte Fahrten nehmen die gewählte Stimmung |

Nachweis: acht Fahrten am PC und acht als Handy, je 2400 Bilder, bitgleich mit b37f75c. Ruhende Stimmungen ohne anderen Bildpunkt, bis auf die Spiegelung am Fahrer, die im Test an einem Zeitgeber hängt. Einfache Stufe +0,9 % bei 1,1 % Streuung, im Umschwung nicht messbar teurer als ruhend, sein Beginn kostet einmal rund 1 ms.
Noch offen: echtes Handy, Controller im Film.

Nachtrag: Flocken, Triebkörner und Eiskristalle sind im Film so lang verwischt, wie das Bild läuft (`stimmung.js`, `be`, `FILM.belicht`): im Stand und im Foto runde Punkte, in der Zeitlupe kürzere Striche, beim Fahren wie bisher.

## Windiges Wetter und neuer Triebschnee, 30. Dezember 2026

| Was | Wo | Wie |
|---|---|---|
| Nur bei Wind | `stimmung.js` (`wind`, `trieb`, `trb`) | Schnee treibt nur im Wetter „Windig“. Es kommt beim Umschwung von selbst auf oder wird gewählt. In allen anderen Stimmungen ist `STIMM.trieb` null |
| Böenfronten | `wolken.js` (`BOE_GL`, `boef_`) | Ein Feld für Nähe, Ferne und Körner: breite Fronten laufen mit dem Wind über die Hänge. Leichter Wind erfasst ein Zehntel der Fläche, eine starke Böe gut die Hälfte, dazwischen lässt er fast ganz nach |
| Gelände | `stimmung.js` (`SCHALE`) | Über Kanten und Rücken treibt mehr, Mulden bleiben frei, hinter einer Kante löst sich der Schleier vom Boden |
| Form | `stimmung.js` (`SCHALE`) | Feine, körnige Fäden, die sich schlängeln, mit Licht- und Schattenseite und zartem Schatten auf dem Schnee. Mit der Sonne im Rücken grauer als der Boden, im Gegenlicht leuchtend |
| Ferne, Schwaden, Fahnen | `schnee.js` (`tr_`), `SCHWADE`, `FAHNE` | Dieselben Fronten bis 900 m. Schwaden setzen bevorzugt an Kanten an, Fahnen sind im Bergschatten dunkler |

## Fahrstil auf eigenem Hang, 30. Dezember 2026

| Was | Wo | Wie |
|---|---|---|
| Aus der Pause | `stilstudio.js` (`auf`, `zu`, `#stilT`), Knopf `#stilK` | Dieselbe Seite wie unter „Mein Fahrer“ (`PROFIL.stil`), dazu „Weiterfahren“. Die echte Fahrt steht und wird nicht angefasst. Am Snowboard fehlt der Knopf, dort gilt der eigene Fahrstil der Boards. Controller: Pause, dann R1 |
| Eigener Hang | `stilstudio.js` (`szene`) | Eigene Szene mit eigener Figur, unabhängig vom geladenen Berg, von Uhrzeit und Wetter. Gewalzter Schnee, Fichten und Gipfel entstehen in den Shadern. Der Rand fällt hinter der Kuppe weg, darum läuft er endlos |
| Gleiche Shader | `szene`, `mitLicht` | Gleich viele Lichter wie am Berg und dieselben Stoffe, so entsteht beim Öffnen für die Figur nichts neu. Was alle Stoffe gemeinsam haben (Bergschatten, Wolken, Nebel, Lampe), wird nur beim Zeichnen getauscht und danach zurückgesetzt |
| Ganzer Schwung | `phase`, `aufnehmen` | Bei jedem Scheitel und jedem Umkanten bleibt ein Bild der Figur samt Schatten im Hang stehen, dazu die Spur. Aufgenommen wird höchstens eines je Bild, neu nur, wenn die Kamera anders darauf schaut |
| Regler | `abschrift` | Jedes Standbild hat den Stand der Fahrt in seinem Augenblick. Wird ein Regler bewegt, nehmen alle gleich die neue Haltung an |

Nachweis: Fahrverhalten auf beiden Bergen über je 1800 Bilder bitgleich mit 7391900. Ort, Tempo und Zeit sind nach „Weiterfahren“ gleich wie davor, geprüft am Arlberg, bei Nacht, im Nebelmeer, in der Ich-Ansicht und zu Fuß. Ein Bild braucht im Test (Zeichnen ohne Grafikkarte, einfache Stufe) rund 40 % weniger Zeit als eines am Berg.
Noch offen: echtes Handy.

## Kamera während der Fahrt, 30. Dezember 2026

Schon vorher da: Ich-Ansicht, zwei Abstände von hinten, Regie, leichtes Mitneigen, Sichtfeld nach Tempo, kleines Zurückgehen im Sprung, Knopf und Taste K.

| Was | Wo | Wie |
|---|---|---|
| Sechs Ansichten | `kamera.js` (`ARTEN`, `SCHNELL`) | Seit 1. Jänner 2027: Kamerasymbol, K, Steuerkreuz und 1 bis 4 schalten nur noch durch vier, Hinten nah (`nah`, früher Standard), Hinten fern (`weit`), Ego (`ego`, früher Helm), Regie. Am Lift dieselben Namen und dieselbe Reihenfolge. Tief und Front gibt es nur noch in der Tafel (Symbol halten). Eine dort gewählte Ansicht bleibt gespeichert, der nächste Druck führt zu Hinten nah. Die alten Kennungen (`nah`, `weit`, `ego`, `regie`) und gespeicherten Regler gelten weiter |
| Tief | `KAM.unten` | Rund 45 cm über dem Schnee, 2,4 bis 2,8 m hinter ihm. Im Schwung rückt sie nach innen, damit der Blick nach vorne frei bleibt. Vor einer Kante steigt sie eine Zehntelsekunde früher. Die Pulverwolke ist dichter (`pulverwolke.js`, `frei`), an der Kante trifft Schnee die Linse (`SCHLEIER.linse`) |
| Helm | `KAM.auge`, `kopfWeg` | Sitzt oben auf dem Helm und schaut etwas tiefer: Ski- oder Boardspitze kommt unten ins Bild, die Hände verdecken weniger. Der Hals ist jetzt wie der Kopf ausgeblendet |
| Front | `KAM.front`, `gefahr` | Höchstens 120° von hinten gemessen (Vorgabe 112°), damit nichts spiegelverkehrt wird. Er steht im hinteren Bildteil, davor sieht man, wohin es geht. Baum, Fels oder Kante in den nächsten 2,6 s: sie schwenkt nach hinten, danach zurück. Zu Fuß gilt die Ansicht von hinten, weil dort die Kamera die Richtung vorgibt |
| Weicher Wechsel | `wechsel`, `blende`, `bildlage` | Das letzte Bild wird, bezogen auf den Fahrer, gemerkt und wandert in 0,6 bis 1 s in die neue Ansicht, im Bogen um ihn herum, zum Helm gerade hinein, zwischen Helm und Front über den Rucksack hinweg. Regie bleibt ein Schnitt |
| Große Sprünge | `flug` | In der Luft wird der Landepunkt vorausgerechnet. Ab etwa einer Sekunde Flug geht die Kamera zurück und hinauf und schaut zwischen Fahrer und Landung, vor dem Aufsetzen kommt sie wieder heran. Regler „Bei Sprüngen zurückgehen“ |
| Tempo | `tempoGrad`, `nach` | Das Sichtfeld wächst über 40 km/h stärker, bis +21°. Dabei rückt die Kamera etwas nach, der Fahrer bleibt fast gleich groß |
| Nebenbei behoben | `bleibspur.js` | Lag ein Spurstück genau unter der Kamera, spannte es sich als dunkle Fläche quer übers Bild |

Bei „weniger Bewegung“ am Gerät sind Wechsel, Neigung und Tempo-Effekt schwächer.

Nachweis: Fahrverhalten in allen sechs Ansichten und bei laufendem Wechsel auf beiden Bergen über je 1500 Bilder bitgleich mit 56dc657.
Zeichenzeit im Test (ohne Grafikkarte, einfache Stufe, zwei Läufe): Standard, Tief und Helm liegen 0 bis 13 % über dem bisherigen Standard, bei rund 10 % Streuung. Es ist mehr Schnee im Bild. Front liegt gleichauf oder darunter. Die Kamera selbst rechnet unter 1,3 ms ohne messbaren Unterschied zu vorher.
Noch offen: echtes Handy, Controller.

### Ruhigere Kamera, 31. Dezember 2026

Rückmeldung: Die Kamera dreht beim Fahren zu stark.

- `KAM.folg`: Das Hin und Her der Schwünge läuft sie nur noch träge mit, erst ab etwa 10 bis 35° Abweichung dreht sie voll nach. Steiler und flacher geht sofort mit. Zu Fuß bleibt es wie vorher, dort gibt die Kamera die Richtung vor.
- Neigung in Kurven auf rund ein Drittel (`roll`), im Helm auf die Hälfte.
- Helm: Bei kleinen Hüpfern macht sie die Kopfbewegung nicht mehr ganz mit, nur bei wirklichen Drehungen und Salti.
- Tief: rückt im Schwung weniger zur Seite. Front: schwenkt sanfter und bleibt länger hinten.
- Gespeicherte erste Vorgaben für Tief (`neig` 150, `folge` 120) werden einmal ersetzt (`n:2` im Speicher `kamera`).

Gemessen über vier Fahrten mit aneinandergereihten Schwüngen, vorher und nachher:

| Ansicht | Schwenk je Schwung | Drehtempo (95 %) | Neigung (95 %) |
|---|---|---|---|
| Standard | 10° / 4° | 19 / 10 °/s | 7,7° / 2,6° |
| Tief | 10° / 5° | 20 / 10 °/s | 10,5° / 3,2° |
| Helm | 16° / 5° | 33 / 12 °/s | 7,9° / 3,8° |
| Weit hinten | 8° / 4° | 15 / 7 °/s | 3,9° / 1,3° |
| Front | 20° / 17° | 61 / 46 °/s | 2,1° / 2,5° |

### Loser und Tauplitz, 31. Dezember 2026

Drittes Gebiet neben Arlberg und Riesenberg.

- `gebiet.js` hält den Datensatz des gewählten Gebiets (`GEBIET.D`) und seine Besonderheiten (`GEBIET.P`). `nimm(k)` tauscht Pisten, Orte, Straßen und Kirchen aus. Der Arlberg ist jetzt ein Satz unter mehreren.
- `loserdaten.js` (Gelände, Wald, Häuser, Lifte, Fernsicht), `loser.js` (Hütten, Stationen, Loserfenster, Kulm, Starts, Orte), `loseraufgaben.js` (x21 bis x31).
- Seen unter 900 m sind offen und spiegeln den eigenen Horizont (`wgh`). Darüber bleiben sie zugefroren.
- Kulm: geglättetes Profil und `flug` für die Tragkraft, Weiten um 150 bis 200 m.
- Nachweis: Höhen, Belag, Lifte, Hütten, Häuser, Starts, Karte und acht Fahrten am Arlberg sind bitgleich mit 41935ec.
- Vereinfacht: Sandling-Jet gerade statt mit Kurve, Pistennummern zum Teil angenommen.

### Loser und Tauplitz: genauere Daten, 31. Dezember 2026

- `loserdaten.js` hat zusätzlich `q` (Deckung der Piste je 6,4-m-Feld, 0 bis 240), `t` (41.600 einzelne Bäume nach den Wipfeln im Laserscan), `n` (Gegend, in der nur diese Bäume stehen), `zieh` (Ziehwege), `platz` und `parken`. Fehlen sie, baut das Spiel wie bisher. Der Arlberg hat sie nicht und bleibt bitgleich.
- Pisten: Mittellinie nach der Karte, Breite nach dem echten Waldrand. Ziehwege 8 bis 11 m breit und als ebenes Band in den Hang geschnitten (`ziehForm` in `wege.js`), Walzspuren laufen dem Weg entlang.
- Straßen, Augstbach, Altausseer Traun, Bäche und Brücken neu. Schmale Flüsse und Parkplätze tragen ihre halbe Breite in `hb`.
- Häuser unter 66 m² sind Heustadel, Hütten oder Garagen (`klein` in `loser.js`), die anderen haben die Höhe aus dem Scan.
- Parkreihen: ab 110 m (Handy) oder 170 m ein schlichtes Auto (`FX` in `leben.js`).
- Holzbrücke der Piste über die Blaastraße mit Höhen aus dem Scan (`SKIBR`).

## Uhrzeit in jeder Stimmung, 31. Dezember 2026

| Was | Wo | Wie |
|---|---|---|
| Zeitfenster | `stimmung.js` (`FEN`, `VORGABE`, `uhren`) | Klar, Ziehende Wolken, Windig, Schneefall und Nebelmeer von 5 bis 24 Uhr mit einer gemeinsamen Uhr, Morgenrot 5:30 bis 8:45, Alpenglühen 16 bis 19, Vollmond 18:30 bis 5:30 (Stunden über 24 laufen weiter). Gespeichert unter `uhren` |
| Licht zur Stunde | `BOGEN`, `stueck`, `stell`, `mische` | Zwei Lichter je Stunde, dazwischen wird gemischt: `klar`, `daem`, `frueh`, `mond` und die eigenen Farben von Morgenrot und Alpenglühen. Das stärkere gibt Richtung und Schatten vor. Jedes Wetter läuft darüber wie bisher (`paar`) |
| Sonne und Mond | `hoch`, `richtung` | Die Sonnenscheibe sinkt wirklich hinter den Horizont, der Mond zieht von Ost nach West. Lampe, Sterne und Hüttenlichter folgen `STIMM.dunkel` |
| Regler | `spiel.js` (`UHRF`, `TAGZ`) | Beide Regler reichen so weit wie das Fenster der Stimmung, der Zug am Sonnenknopf entsprechend |
| Missionen | `stimmung.js` (`zurueck`) | Sie behalten ihr Licht und fahren bei Tag. Danach gilt wieder die Stunde von vorher |
| Nebelmeer | `licht.js` | Dunst am Rand der Nebeldecke, vor allem bei Nacht |

Nachweis: Klar, Wolken, Windig und Schneefall bei Tag ohne anderen Bildpunkt gegenüber 4aa8df7 (Arlberg Stufe 1, Freier Berg Stufe 2). Zwei Fahrten mit je 2400 Bildern bei Nacht im Nebelmeer bitgleich mit derselben Fahrt bei Tag. Rechenzeit am Rechner bei gleicher Uhrzeit gleich, Nacht +4 bis +11 % gegenüber klarem Tag.
Noch offen: echtes Handy.

## Charakterkopf neu, 31. Dezember 2026

| Was | Wo | Wie |
|---|---|---|
| Köpfe | `koepfe.js`, `kopf.js` (`ganz`, `form`, `haut`) | Zwölf Gesichter nach GNM Head 3.0 (Google, Apache 2.0): rechte Hälfte gespeichert, links gespiegelt und leicht verzogen (`schief`). Namen, Reihenfolge und alle 16 Regler wie vorher, gespeicherte Figuren passen weiter. Editor rund 23.000 Dreiecke, unter dem Helm 4.800 |
| Augen | `augeGeo`, `augeMat`, `lebe` | Augapfel mit gewölbter Hornhaut, die Iris liegt dahinter und wird gebrochen gezeichnet. Lider aus dem Kopfnetz, Zwinkern und Blick laufen über `LEBT` (nur ohne Helm) |
| Haut | `hautMat`, `HAUTLICHT` | Weiche, warme Schattengrenze, Durchlicht nur an den Ohren, zwei Glanzanteile, eigene Rauheit je Bereich, Verschattung je Punkt gerechnet (`ma`, `mb`) |
| Ansatz und Bartzonen | Attribut `hz` | Nur noch einmal vorhanden: Abstand zum Haaransatz, Schnauzer, Kinn, Wange je Hautpunkt |
| Haare | `haare.js` (`kopfhaar`, `Netz.band`, `bild`) | Schmale Bänder mit gemalten Strähnen, die aus der Haut wachsen und der Wuchsrichtung folgen (Wirbel, Schläfen, Nacken). Zwei Durchgänge: dichter Kern, dann durchscheinender Rand. `di` dünnt am Ansatz Haar für Haar aus |
| Geschoren, kurzer Vollbart | `geschoren` | Drei bis vier durchscheinende Schichten mit kurzen Strichen |
| Bart | `barthaar`, `BART` in `aussehen.js` | Einzelne Bänder je Zone mit eigener Richtung, Länge und Dichte, darunter gefärbte Haut (`st` über 1 färbt voll) |
| Haar bei Licht | `LICHT` in `haare.js` | Zwei Glanzstreifen quer zur Strähne, Streulicht von hinten |
| Helm und Haube | `helmhaar`, `rand` | Haar kommt unter dem Saum heraus und liegt vorne auf der Jacke |
| Ziehen am Regler | `wachse`, `HAARBAU.zieht`, `profil.js` | Beim Ziehen wandert jedes Haar mit seiner Wurzel, beim Loslassen wächst die Frisur neu |

Neue Frisuren und Bärte weiter hinten anfügen, die Nummern sind gespeichert. Eigene Zufallsreihen (`reihe`), `Math.random` bleibt unberührt.

Nachweis: zwei Fahrten mit je 2400 Bildern bitgleich mit dem Stand davor. Beim Fahren gleich viele Zeichenaufrufe (435), 700 Dreiecke weniger, Rechenzeit am Rechner gleich. Editor auf der einfachen Stufe −10 bis +5 %. Ziehen am Regler rund 35 ms statt 45 bis 60 ms je Schritt.
Noch offen: echtes Handy.

## Pistenrand und Spuren auf der Piste, 1. Jänner 2027

| Was | Wo | Wie |
|---|---|---|
| Rand als scharfe Linie | `pistenAbstand_` in `gelaende.js`, `sha.b` in `arlberg.js` | Statt der Deckung steht im Bild jetzt der Abstand zum Pistenrand in Metern (128 ist der Rand, eine Stufe 12,5 cm, bis 16 m). Kein zusätzliches Bild. Nur `schnee.js` liest den Wert |
| Form des Randes | `KANTE_` in `schnee.js` (`kaS_`, `kaA_`, `kaH_`) | Lockerer Wall in wechselnder Höhe, dahinter liegt der Schnee ein Stück höher und läuft in 5 m aus. Im feinen Netz wirklich angehoben (`spk_`), sonst nur Neigung und Schatten. `KAN` schaltet das ab, wenn kein Rand in der Nähe ist |
| Letzte Bahn | Rillen in `schnee.js` | Die äußersten 5,4 m laufen genau am Rand entlang |
| Farbton | `schnee.js`, bei `spS_*=ks_` | Wechselt an der Kante statt über 13 m |
| Schnitt beim Carven | `praegen` in `spiel.js` | Alle Stellen der Kante rücken auf die Linie der Bindung: außen senkrechte Wand, innen schräge Fläche. Je mehr der Ski quer rutscht (`sk_`, `g_`), desto breiter und flacher wird die Fläche |
| Spur im Bild | `kl_` in `schnee.js`, Blau in der Spurkarte | Wo die Kante geschnitten hat, sind die Rillen ganz weg, der Schnee ist körnig |
| Alte Spuren und Film | `bleibspur.js`, `film.js` | Auf der Piste derselbe schmale Schnitt |

Netz und Zeichnung müssen denselben Rand rechnen (`kaS_`) und die Zeichnung die unverschobene Lage `vU_` nehmen, sonst laufen die Rillen über den Wall.
Gefahren wird wie vorher: Der Wall ist nur Zeichnung, die Schneetiefe am Rand ist unverändert.

## Gesamtprüfung und Feinschliff, 1. Jänner 2027

Auslöser: viele neue Effekte auf einmal, gemessen war am Handy zuletzt am 29. Dezember. Fahrverhalten unverändert.

| Was | Wo | Wie |
|---|---|---|
| Unsichtbarer Staub | `spiel.js` (`staubNetz`) | Verflogene Teilchen von `GI` blieben in voller Größe liegen und jeder ihrer Bildpunkte wurde gerechnet und verworfen. Nach einem Neustart am selben Hang lagen sie genau vor der Kamera: 6 bis 19 volle Bildflächen umsonst. Jetzt fallen sie im Vertex-Shader weg, zarte Schwaden werden nur so groß gezeichnet, wie man sie sieht (`ma`) |
| Himmel zuletzt | `licht.js` (`HK.renderOrder`, `gl_Position.z`) | Er liegt auf der hintersten Tiefe und kommt nach dem Gelände. Wer einen undurchsichtigen Stoff ohne Tiefe baut, der vor dem Himmel stehen soll, braucht `renderOrder` über 60 |
| Aufrufe ohne Ergebnis | `licht.js` (`R3.renderBufferDirect`) | Leere Instanznetze und Stoffe ohne Farbe und Tiefe werden übersprungen. Ausnahme mit `userData.zaehlt` (Sonnenprobe in `linse.js`) |
| Helmkamera | `duenn.js` (`bild`, `ab`, `viel`) | Auch hier wirft der Fahrer den einfachen Schatten. Im Bild bleibt er ganz |
| Schneeshader | `schnee.js` (`bl0_`, `gs0_`, `ns0_`) | Blickrichtung und Sonnenwinkel einmal statt bis zu fünfmal |
| Drehungen in der Helmkamera | `kamera.js` (`auge`) | Ab gut 60° Drehung geht die Kamera zunehmend ganz mit. Vorher wechselte bei 180° der kürzere Weg die Seite, das Bild sprang um bis zu 50° |
| Faceshots | `bugwelle.js` (`SCHLEIER`: `zu`, `gk`) | In Helm und Tief reißt dichter Schnee nach gut einer halben Sekunde auf, um den Horizont bleibt er dünner, nach harten Landungen kommt weniger |
| Tropfen | `linse.js` | In der Helmkamera halb so viele, am Handy wird das Spiegelbild seltener geholt |
| Erschütterung | `wucht.js` | Das ältere Zittern (`KAM.ruck`) ist gedeckelt und folgt jetzt dem Regler, auch bei „aus“ |
| Stirnlampe | `wolken.js` (`lampe_`) | Nah nicht mehr überstrahlt, in der Ferne gleich weit |
| Messfahrt | `mess.js` (`EFF`) | Dazu je acht Sekunden Tiefschnee, Helmkamera, Wind, Nacht und Gegenlicht. Bisher lief sie nur klar, windstill und ohne Linse |

Nachweis: Ort, Tempo, Lage, Kopf und Brust in jedem Bild bitgleich mit dem Stand davor, Fahrten zu 30 bis 40 Sekunden auf drei Bergen, Ski und Snowboard, Handy und PC. `fahrt.js` und `sturz.js` bekommen im Test eine eigene Zufallsreihe.
Die Zeiten stammen vom Rechner ohne Grafikkarte. Der rechnet auch verdeckte Bildpunkte, der Gewinn beim Himmel ist dort nicht zu sehen.
Noch offen: echtes Handy.

## Fahrtton, 1. Jänner 2027

Auslöser: Die Bilder wurden reicher, der Ton blieb bei zwei Rauschquellen und einem dumpfen Schlag. Alles steht in `klang.js`, es wird nichts geladen. Fahrverhalten unverändert.

| Was | Wo | Wie |
|---|---|---|
| Fahrtwind | `setz`: `w1` bis `w3` | Wächst mit dem Quadrat des Tempos, wird heller und flattert. Böen aus `STIMM.wind` hört man auch im Stand |
| Schnee | `p1` bis `p3`, `h1`, `s1`, `s2`, `f1` | Pulver rauscht weich und rieselt, harter Schnee zischt, die Rillen der gewalzten Piste surren beim flachen Ski, quer gestellt rattert die Kante, Fels kratzt. Im Schwung laut, dazwischen leise: so hört man den Rhythmus |
| Einzelne Geräusche | `landung`, `absprung`, `faceshot`, `vorbei`, `zweige`, `baum`, `sturz` | Kommen mit ihrer Seite. Ausgelöst von `anzeige`, `wucht.js`, `windstoss.js`, `SCHLEIER.w` und `baumSchnee` |
| Helmkamera | `N.helm` | Tiefpass bei 4300 Hz, bei Schnee vor der Brille geht kurz alles zu |
| Film | `setz` | Dort gibt es keine Ereignisse, die Landung kommt aus der Flugzeit |
| Erzähler | `N.erz` | Solange `#erz` Text zeigt, ist der Fahrtton leiser |
| Schärferegelung | `spiel.js` (`LEIST.bild`) | Grenze für ein spätes Bild 1,4 statt 1,5: Bei 120 Hz kommt es nach 25 ms, genau auf der alten Grenze. Nachts und im Gegenlicht blieb deshalb jedes vierte späte Bild unbemerkt |

Zwei Schleifen aus demselben Rauschen müssen weit auseinander beginnen (`nq`), sonst klingen sie hohl wie ein Rohr.
`Math.random` bleibt unberührt, `klang.js` hat eine eigene Reihe (`z`).
Nachweis: Ort, Tempo, Lage, Kopf und Brust in jedem Bild bitgleich, vier Fahrten mit Ski und eine mit Snowboard. Der Ton wurde ohne Echtzeit gerechnet und an Pegel und Klangbild geprüft, nicht gehört. Je Bild unter 0,2 ms am Rechner, der Aufbau einmal gut 0,1 s.

## Spray als Schleier, aufgeworfener Schnee aus Brocken, 1. Jänner 2027

Auslöser: zwei Bilder aus dem Filmstudio am Handy. Im Spray standen einzelne gelbliche Wölkchen, der Haufen vor den Beinen und der Wall neben der Spur waren glatte Zacken. Fahrverhalten unverändert.

| Was | Wo | Wie |
|---|---|---|
| Wolke ohne Ballen | `pulverwolke.js` (`ALPHA`, `GR`) | Jeder Ballen hatte eigenen Umriss, eigene Falten und eine helle Seite. Jetzt ist er ein weicher, dünner, größerer Fleck. Die Struktur kommt aus einem Rauschen, das im Raum liegt (`wp_`), Nachbarn teilen es sich und verschmelzen. Zwei statt drei Lesezugriffe. Farbe an die Schwaden von `GI` angeglichen. Gilt auch für alte Aufnahmen |
| Weniger Schübe | `pulverwolke.js` (`takt`), `spiel.js` (`sb`) | Die Stärke schwankt nur noch rund halb so stark |
| Fliegende Brocken | `spiel.js` (`staubNetz`) | Auch die abgewandte Seite bekommt Sonne, vorher sahen sie aus wie blaue Steine |
| Muster 4 | `muster.js` | Loser Haufen aus kantigen Klumpen in drei Größen, Kachel 0,92 m. alpha ist eine Zufallszahl je Brocken, damit am Rand einzelne liegen bleiben |
| Wall | `spurfeld.js` (`lo`, alpha der Karte) | In der Höhe steht nur noch ein weicher Haufen. So kleine Klumpen wurden im Netz (3,6 und 10 cm) zu Zacken. alpha sagt, wie dicht Brocken liegen |
| Oberfläche | `schnee.js` (`br_`, `bo_`, `bs_`) | Zeichnet daraus Brocken mit Neigung, dunklen Lücken und kleinem Schlagschatten, in zwei Größen übereinander |
| Einzelne Körper | `bugwelle.js` (`BROCK`) | Obenauf und daneben liegen echte kleine Klumpen, ein Zeichenaufruf. Wo einer liegt, hängt nur vom Ort ab: Fahrt, Film und Zurückkommen zeigen dasselbe. Höhe und ob er noch da ist, liest der Vertex-Shader aus der Spurkarte. Vor den Beinen rollen 130 (PC 280) mit |
| Haufen vor den Beinen | `spiel.js` (`praegen`, `v`+k) | Beim Fahren fehlte er, nur der Film hatte ihn. Der Abdruck ist seichter als der vom Ski und ändert die Rinne nicht |
| Stockspur | `spiel.js` (`praegen`) | Ein mitgeschleifter Stock zog jedes Bild einen eigenen Schlitz, daneben entstand eine Leiter |

Nachweis: drei Fahrten zu 2000 bis 2400 Bildern auf zwei Bergen bitgleich mit dem Stand davor (`ae7d2ec`). Zeichnen im Tiefschnee am Rechner ohne Grafikkarte rund 2 % mehr, dazu etwa 0,8 ms Rechnen je Bild. Auf der Piste wird `BROCK` nicht gezeichnet.
Noch offen: echtes Handy. Ganz nah an der Rinne zeigt der Schatten vom Spray wie bisher kleine Kästchen (Auflösung der Schattenkarte).

## Eis und Windrippel, 1. Jänner 2027

Auslöser: Gelände mit mehr Kontrast, und Eis soll sich auch anders fahren. Wie viel davon liegt, bestimmen Neuschnee und Wind am Vortag gemeinsam. **Erste Änderung am Fahrverhalten seit Langem.**

| Was | Wo | Wie |
|---|---|---|
| Karte | `eis.js` (`karte_`) | Beim Laden je Berg einmal: wie offen jede Stelle für Westwind liegt (Grate, Westhänge), über dem Wald. Gespeichert ist der Rang, daraus folgt jeder Anteil direkt |
| Anteile | `anteile(cm, wind)` | 30 cm und 30 km/h: 7 % Eisfläche, 15 % Rippel. 100 cm und 30 km/h: 1 % und 4 %. 100 cm und 100 km/h: 5 % und 12 %. Ab 15 cm und windstill: nichts. In einer Eisfläche ist rund die Hälfte blank, der Rest Rippel |
| Piste | `stell` (`EISU.z`) | Ohne Neuschnee ab 24° Neigung eisig, bei 30 cm ab 29°, ab 80 cm nie. Der Wind zählt dort nicht |
| Bild und Fahrt gleich | `EIS_GL` und `bei` | Dieselbe Karte, dasselbe Rauschen, dieselben Grenzen. Wer eines ändert, muss das andere mitziehen |
| Bild | `schnee.js` (`eiu.w>.5`) | Eis nutzt Farbe und Glanz der Rennpiste, dazu Risse und Saum. Rippel quer zum Wind |
| Ski | `fahrt.js` (`unterlage`, `ei`, `ri`) | Halt halbiert, mit fester Kante nur ein Viertel weniger. Der Ski driftet im Schwung bis gut 20°, Bremsen dauert deutlich länger. Rippel rütteln und bremsen leicht |
| Tiefe | `pulver` (`EIS.ab`) | Wo der Wind geblasen hat, liegt fast nichts Lockeres mehr |
| Snowboard | `brett.js` (`schneeArt`) | Die Werte für Eis gab es schon, sie kommen beim freien Fahren jetzt aus derselben Karte |
| Ton | `klang.js` | Eis kratzt hell, Rippel rattern |
| Regler | „Wind am Vortag“, `vortag` im Speicher, 30 km/h vorgegeben | Beim gemeinsamen Fahren gilt der Wert des Gastgebers wie beim Neuschnee |

Aufgaben, Geschichten, Rennen und Skischule laufen ohne (`EIS.frei`), damit Zeiten und Medaillen gelten.
Nachweis: windstill ab 15 cm bitgleich mit dem Stand davor (drei Fahrten Ski, eine Snowboard). Bild und Fahrt stimmen an 93 bis 95 % der geprüften Bodenpunkte überein, der Rest sind weiße Flecken auf dem Eis. Rechenzeit am Rechner ohne Grafikkarte +1,5 bis 3 %, mitten im Eis +5 bis 7 %.

## Licht, Spuren aus der Ferne, Wolke und Gegenhang, 1. Jänner 2027

Auslöser: zwei Handyvideos vom Gegenhang bei tiefer Sonne. Fahrverhalten unverändert.

| Was | Wo | Wie |
|---|---|---|
| Tiefe Sonne | `spiel.js` (`sonne`, `flach`) | Unter 45° zählt die Sonne immer mehr gegen den Himmel, das Bild wird etwas dunkler belichtet. Ebener Schnee wird grau, nur was sich zur Sonne dreht, leuchtet. Zu Mittag fast wie vorher. Morgenrot, Alpenglühen, Schneefall und Nacht haben eigene Werte und bleiben |
| Auge | `spiel.js` (`AUGE`), `licht.js` (`auge`) | Steht der Fahrer im Bergschatten, wird das Bild in gut einer Sekunde heller. Gelesen wird die Schattenkarte an fünf Stellen |
| Kuppen und Mulden | `schnee.js` (`KU_`) | 25 bis 100 m weit, nur in der Normale. Fels (`Nz_`) und Piste bleiben. In `bleibspur.js` steht dieselbe Rechnung, wer eine ändert, muss die andere mitziehen |
| Windmuster | `schnee.js` (`mis_`, `grs_`, `st_`) | Im Streiflicht und von weitem schwächer, sonst sah der Hang aus wie Holz |
| Spuren in der Ferne | `bleibspur.js` | Die Wände werden mit dem Schnee daneben verglichen, samt Schatten in der Rinne. Daneben liegen Brocken (Muster 4). Gemischt wird doppelt multiplikativ, damit es auch heller werden kann. `dir` für Stufe 1 |
| Brocken aus der Ferne | `schnee.js` (`brf_`, `wf_`) | Kleiner als ein Bildpunkt bleiben sie hell, weil sie in alle Richtungen stehen. Außen liegen sie bis 80 cm weit (`spurfeld.js`, `au`) |
| Ende der Rinne | `schnee.js` (`ho_`) | Die echte Vertiefung um den Fahrer läuft über zwei Meter aus statt an einer Stufe |
| Wolke | `pulverwolke.js` (`selbst`) | Raster quer zur Sonne, 64 × 64 zu 70 cm. Daraus: Selbstschatten, Dichte nach Umgebung (wenige Ballen allein bleiben dünn) und der Schatten auf dem Schnee (`WOLKS` in `schnee.js`). Die Ballen stehen nicht mehr in der Schattenkarte |
| Umriss der Wolke | `pulverwolke.js` (`form`, `qa`, `qb`, `rs`) | Folgt dem Rauschen. Die Ebene des Rauschens steht quer zum Blick und dreht erst ab 42° mit, kurz vorher verblasst es |
| Gegenhang | `kamera.js` (`REGIE.gegen`), `film.js` | Fester Platz 70 bis 190 m unterhalb mit freier Sicht, am liebsten mit seitlicher Sonne. Gibt es keinen Gegenhang, steht die Kamera in der Luft. In der Regie abschaltbar |

Nachweis: drei Fahrten zu 2000 bis 2400 Bildern bitgleich. Zeichnen am Rechner ohne Grafikkarte 0 bis 4 % schneller (die Ballen fallen aus der Schattenkarte), Rechnen je Bild plus etwa 0,1 ms.
Noch offen: echtes Handy.

## Wolke im Steilen, Seitenwind und Bugwelle, 2. Jänner 2027

Auslöser: vier Tiefschneevideos. Fahrverhalten unverändert, alles liest die Fahrt nur aus.

| Was | Wo | Wie |
|---|---|---|
| Wolke fließt mit | `pulverwolke.js` (`weiter`, `fl`, `sl`) | Ab etwa 22° Hangneigung zieht es jeden Ballen hangabwärts, unten schneller als oben, und er behält sein Tempo länger. Am Boden gleitet er am Hang entlang. Früher blieb er dort in der Höhe stehen und der Hang fiel unter ihm weg, darum stand die Wolke im Steilen viel zu hoch |
| Wind | `pulverwolke.js` (`W_`, `wk`), `spiel.js` (`LUFTZUG`) | Richtung und Böe kommen aus `STIMM.wind`. Oben stärker als am Boden, die Wolke lebt in der Böe kürzer. Staub (`GI`) und Körner (`KORN`, `lz`) gehen mit |
| Bugwelle | `pulverwolke.js` (`takt`, `bu`) | Ab etwa 30 cm vor den Schienbeinen und über 6,5 m/s. Liegt zwischen Ski und Oberkörper, startet mit dem Tempo des Fahrers. Kennung `form` unter .25, auch im Film |
| Kopf | `pulverwolke.js` (`kf`, `ks`, `kv`) | Um den Kopf reißt die Wolke auf, einmal mehr und einmal weniger. So ist er klar zu sehen oder weg, statt durchscheinend |
| Sicht beim Fahren | `pulverwolke.js` (`frei`) | In den Ansichten von hinten bleibt die Bugwelle bei einem Viertel |
| Licht | `pulverwolke.js` (`rb`, `so_z`) | Buckel und Mulden werden gegen eine glatte Wolke gemessen, sonst überstrahlte alles. Die Mitte bleibt hell, auch bei hoher Sonne |
| Staub im Tiefschnee | `spiel.js` (`STAUB_TW`) | Halb so dicht und von der großen Wolke beschattet (`WOLKS`), sonst lag er wie Milch davor |
| Schwarze Punkte am Fahrer | `ausruestung.js` (`belegt`) | 379 Punkte des Gewands hatten keine Richtung und machten ungültige Bildpunkte, die durch jede Wolke schienen |

Nachweis: drei Fahrten zu 2000 bis 2400 Bildern bitgleich. Zeichnen am Rechner ohne Grafikkarte: von hinten 2 bis 13 % schneller, von vorne 1 bis 5 % langsamer. Rechnen je Bild gleich.
Noch offen: echtes Handy.

## Felsen, Steine, Latschen und Erlen, 2. Jänner 2027

Nur Zeichnung. `hoehe()`, `netz_`, `T.fwand`, `T.netzZ`, `FELS.tab` und `FELS.stich` liefern dieselben Zahlen wie vorher (27.000 Punkte je Berg gleich: Arlberg, Loser, alter Freier Berg, Freie Berge).

| Was | Wo | Wie |
|---|---|---|
| Bruchflächen | `muster.js` (Art 5) | Sechstes Muster in `MUS`: schiefe Platten in vier Größen, Bänke, Klüfte. alpha ist der Farbton der Platte, 0 in den Klüften. `MUB` sagt, ob es schon da ist, auch auf der Streif |
| Wände und steiles Gelände | `schnee.js` (`FELSB_`, `felsb_`) | Dasselbe Muster in fünf Maßen von 131 m bis 61 cm. Kleine Maße verschwinden mit der Entfernung, sonst sieht man die Kachel. Aus der Neigung jeder Fläche folgt, wo Schnee liegt. Vorsprünge werfen Schatten (`fsch_`). Genutzt im Gelände und in `FELS.wand()`. Dolomit und Gletschereis aus `gebK` gelten auch hier |
| Kulisse | `schnee.js` (`o.fern`) | Unverändert, dort gibt es das Muster nicht |
| Weiße Zacken am Wandfuß | `arlberg.js` (`wandStueck`, `ur_`, `un_`), `schnee.js` (`Nz_`) | Das gezeichnete 5-m-Gelände sinkt unter der Wand bis 2,4 m ab, Spitzen daneben werden auf die Nachbarn heruntergezogen. `ur_` und `un_` halten die echten Punkte und Richtungen, daraus entsteht auch das feinere Netz. Steiler als etwa 58 Grad ist immer Fels, auch wenn das Luftbild Schnee zeigt |
| Steine | `fels.js` (`stoff`, `FEIN`, `vH_`) | Bruchflächen in 4,7 und 1,15 m, Schneehaube als Polster, je Neuschnee bis 42 cm. Angestoßen wird an der Form ohne Haube |
| Latschen | `naturnah.js` (`latsche`, `amHang`), `arlberg.js` (`bm`) | Viele kurze, aufrechte Zweige, liegen am Hang an. Die ferne Form trägt jetzt Schnee von oben, vorher wurden sie ab 46 m leuchtend grün |
| Grünerlen | `naturnah.js` (`erle`, `stauden`), `arlberg.js` (`erlenDa`) | Kahle Sträucher unter der Latschengrenze, abseits von Pisten, Routen, Liften und Häusern. Ohne Hindernis, im Tiefschnee versinken sie |

Der Geländeshader ist mit 16 Texturen voll. Neue Bilder müssen als Schicht in `MUS`.

Nachweis: drei Fahrten zu 2000 bis 2400 Bildern bitgleich. Zeichnen am Rechner ohne Grafikkarte: vor Felsen und Steinen 3 bis 11 % schneller, bei Latschen und Erlen gleich (±2 %).
Noch offen: echtes Handy. Dicht vor den gefalteten Wänden am Loser laufen die Schichten im Zickzack. Im 1-m-Netz um den Fahrer bleiben am Wandfuß spitze Rippen, weil er genau darauf fährt.

## Steile Wände ohne Zacken und Zickzack, 2. Jänner 2027

- **Ursache der Zacken am Wandfuß:** In `hoehe()` (arlberg.js) hing die Lage der Pfeiler an der Hangrichtung, multipliziert mit der Weltkoordinate. Kilometer vom Nullpunkt entfernt verschob schon ein Hundertstel Drehung alles um viele Meter, das Gelände sprang dort von Meter zu Meter. Jetzt zählt der Ort selbst (`feld(x/31+h/300, y/31+4-h/400)`).
- **Betroffen ist nur, was steiler als rund 45° ist.** Pisten sind unverändert (an allen Stichproben gleich). In steilen Freeridehängen ist der Boden glatter: harte Schläge in zwölf Testfahrten 183 → 37. Fahrtechnik und Fahrphysik selbst sind unberührt, Fahrten am Arlberg bitgleich.
- **Zickzack der Schichten:** `wandStueck` nimmt zwischen den 5-m-Punkten die genaue Höhe statt einer Geraden (`gz`). `stein(x,y,z,dz)` blendet Absätze aus, die feiner sind als der Abstand zweier Netzpunkte übereinander.
- Das Herunterziehen von Spitzen neben der Wand ist entfallen, es riss am Grat Löcher.
- `fleck`: Wo der Fels zu sehen ist, bleibt das feine Schneenetz ein Stück darunter (nur Zeichnung).

## Keine Steher am Handy, Karte geht sofort auf, 2. Jänner 2027

- **Ursache:** Ein übersetztes Grafikprogramm ist noch nicht gezeichnet. Viele Treiber (Android mit Vulkan) bauen es erst beim ersten echten Zeichnen fertig, und so lange steht das Bild. Nach dem Laden waren erst 7 von rund 90 Programmen gezeichnet, der Rest kam unterwegs.
- **`BILD.vorzeichnen_`** (licht.js) zeichnet beim Laden jede Art einmal auf einen einzigen Bildpunkt, auch in die Schattenkarte. Was erst unterwegs entsteht, hat eine Vorlage in **`VORLAGEN_`** (spiel.js). Wer einen neuen Stoff einbaut, den es am Start noch nicht gibt, trägt ihn dort ein.
- **Nie mitten in der Fahrt umbauen:** Grafikstufe und Kantenglättung werden nur vorgemerkt (`BILD.will`, `LEIST.kanten`) und beim nächsten Laden umgestellt (`neueStufe`). Schatten gehen ohne neue Programme aus (`schattenAus`). Die einfache Stufe gilt dreißig statt drei Tage. Nach einer Wahl in der Pause holt `leerlauf` das Zeichnen nach.
- **3D-Karte:** zeichnet auf demselben Weg wie die Fahrt, die Ebenen (`LAGE.einbau`) und Pistenfarben entstehen schon beim Laden.
- **Steher-Protokoll** (`STEHER`, licht.js): Pause, Grafik, „Leistung anzeigen". Bleibt auf dem Gerät.
- **Gemessen ohne echte Grafikkarte:** unterwegs erstmals gezeichnet 2363 → 13 ms, Umbau beim Zurückschalten 126 → 0 Programme, Karte auf 1206 → 84 ms. Das Laden dauert dafür etwas länger.

## Film zuschneiden und mit Musik, 2. Jänner 2027

| Was | Wo | Wie |
|---|---|---|
| Zuschneiden | `film.js` (`greif`, `kante`, `sicht`, `#fZw`) | Zwei Griffe an der Zeitleiste. Das Bild springt mit, darüber stehen die Zeit auf Zehntel, die Länge des Films und − / +. Ist der Ausschnitt klein, geht die Leiste von selbst näher heran; am Rand gehalten wandert sie weiter, immer schneller. Abspielen läuft genau den Ausschnitt. Am PC setzen I und O Anfang und Ende auf die aktuelle Stelle |
| Musik | `filmton.js` (`FTON`), Notensymbol, Taste M | Die 29 Lieder aus dem Radio, nach Richtung sortiert. Antippen spielt Film und Lied von vorne. Jedes Lied beginnt an der ersten kräftigen Stelle (`STELLE`, gemessen), mit „Lied beginnt bei“ verschiebbar. In der Zeitlupe bleibt die Musik im Tempo |
| Ton im Video | `FTON.misch`, `FTON.spur`, `mp4.js` | Auf den Abtastwert gemischt, weich herein und hinaus. AAC, sonst Opus. Kann der Browser beides nicht (ältere iPhones), bleibt der Ton unverdichtet und die Datei wird ein .mov |
| Nachweis | `film.js` (`nachweis`) | In den letzten 3,6 s steht oben links, von wem die Musik ist. Das verlangt die Lizenz CC BY, deshalb auch ohne Einblendung |
| Speichern | `R.A`, `R.M` | Ausschnitt und Lied bleiben bei der gespeicherten Fahrt |

Nachweis: Datei mit ffprobe und ffmpeg fehlerfrei, Bild und Ton gleich lang, Ton gegen die Aufnahme 0,0 ms versetzt, auch über das Liedende hinaus. Fahrgeräusche kommen nicht ins Video.
Noch offen: echtes Handy, Safari.
