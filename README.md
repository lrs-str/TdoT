# Frau Benteler befreit Herrn Obermeier

Ein kleines Mathe-Abenteuer im Pixel-Stil für den Tag der offenen Tür, mit Aufgaben für die Klassen 4 und 5.

Herr Obermeier sitzt im Lehrerzimmer fest, und alle 9 Schlüssel sind verschwunden. Frau Benteler läuft über den Schulhof, durch den Park und ins Schulhaus. Die Kinder dort geben ihr die Schlüssel nur für eine gelöste Matheaufgabe. Mit 3 Schlüsseln öffnet sich das nächste Tor.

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

## Grafiken und Schrift

- **Landschaft** (Gras, Wege, Wasser, Bäume, Blumen): aus dem Paket „Pixel 16 Woods v2“ von zedpxl, https://zedpxl.itch.io/pixel-16-woods-v2-asset-pack. Nur die benötigten Kacheln sind ins Spiel eingebettet. Die Originaldateien des Pakets dürfen nicht weitergegeben werden und liegen deshalb nicht in diesem Repository.
- **Figuren, Schulhaus, Tore:** eigene Pixelgrafiken für dieses Spiel.
- **Schrift:** „Press Start 2P“ von CodeMan38, SIL Open Font License 1.1 (siehe `fonts/OFL.txt`).
