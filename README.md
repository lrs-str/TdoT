# Frau Benteler befreit Herrn Obermeier

Ein kleines Mathe-Abenteuer im Pixel-Stil für den Tag der offenen Tür, mit Aufgaben für die Klassen 4 und 5.

Herr Obermeier sitzt im Lehrerzimmer fest, und alle 9 Schlüssel sind verschwunden. Frau Benteler läuft über den Schulhof, durch den Schulgarten und ins Schulhaus. Die Kinder dort geben ihr die Schlüssel nur für eine gelöste Matheaufgabe. Mit 3 Schlüsseln öffnet sich das nächste Tor.

## Spielen

- **Klassenstufe:** Klasse 4 (leichter) oder Klasse 5 (schwerer). Die Aufgaben werden jedes Mal neu erzeugt.
- **Aufgabenarten:** Kopfrechnen, Einmaleins, Zahlenfolgen, Rückgeld, Uhrzeiten, Textaufgaben, Division, Größen umrechnen, Geometrie.
- **Steuerung:** Pfeiltasten oder WASD, auf iPad und Handy das Steuerkreuz. Wer gegen ein Kind mit „!“ läuft, bekommt eine Aufgabe.
- **Bestenliste:** Punkte = Zeit + 10 Sekunden pro Fehler. Die Liste wird nur auf dem jeweiligen Gerät gespeichert.
- Nach 2 Minuten ohne Eingabe springt das Spiel zurück zum Startbildschirm.

## Auf GitHub veröffentlichen

1. Auf github.com ein neues **öffentliches** Repository anlegen, zum Beispiel `benteler-spiel`.
2. Mit **„Add file“ → „Upload files“** den kompletten Inhalt dieses Ordners hochladen. Die Ordner `fonts` und `icons` gehören dazu.
3. Unter **Settings → Pages** bei „Branch“ den Zweig `main` und den Ordner `/ (root)` wählen und speichern.
4. Nach ein bis zwei Minuten läuft das Spiel unter `https://DEIN-NAME.github.io/benteler-spiel/`.

## Tipps fürs iPad am Tag der offenen Tür

- **Als App ablegen:** Die Seite in Safari öffnen, dann **Teilen → „Zum Home-Bildschirm“**. So startet das Spiel im Vollbild, ohne Adressleiste.
- **Offline:** Nach dem ersten Öffnen mit Internet läuft das Spiel auch ohne WLAN.
- **Gerät sperren:** Mit **Einstellungen → Bedienungshilfen → Geführter Zugriff** bleibt das iPad im Spiel, und niemand kann die App verlassen.
- **Ton:** Den Lautsprecher-Knopf oben rechts im Spiel benutzen. Ist das iPad stummgeschaltet, ist auch das Spiel leise.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | das komplette Spiel |
| `manifest.webmanifest`, `icons/` | App-Symbol und Vollbild für „Zum Home-Bildschirm“ |
| `sw.js` | speichert das Spiel für die Offline-Nutzung. Nach Änderungen am Spiel die Versionsnummer darin erhöhen. |
| `fonts/` | Pixel-Schrift, lokal eingebunden (keine Verbindung zu Google) |
| `grafiken/` | Schulgelände, Klassenzimmer, Figuren mit Laufanimation, Tor, Tür, Schlüssel, Schloss |

## Grafiken und Schrift

- **Schulgelände, Klassenzimmer und Figuren:** eigene Pixelgrafiken, erstellt mit Microsoft Copilot/Designer. Das Gelände ist dem echten Schulhof nachempfunden.
- **Ausrufezeichen und Häkchen:** im Spiel selbst gezeichnet.
- **Schrift:** „Press Start 2P“ von CodeMan38, SIL Open Font License 1.1 (siehe `fonts/OFL.txt`).

## Grafiken austauschen

Die Laufwege stehen in `index.html` im Abschnitt `MAPS`: `#` = Hindernis, `.` = frei. Ein Kästchen ist 32 × 32 Pixel im Hintergrundbild groß. Wer ein Bild austauscht, sollte die Größe gleich lassen (Schulhof 1280 × 1088, Klassenzimmer 480 × 448). In `figuren.png` liegen die Figuren je 40 × 40 Pixel groß: Zeile 1 Frau Benteler, Zeile 2 Herr Obermeier (je 3 Laufbilder vorne, hinten, links, rechts), Zeile 3 die neun Kinder.
