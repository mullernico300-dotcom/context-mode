# Erklärvideos im NotebookLM-Stil (Remotion)

Ein Video entsteht aus einem Drehbuch (`skripte/<thema>.json`): Szenen mit Grafik-Typ, Daten und den gesprochenen Sätzen.
Jede Grafik erscheint genau in dem Moment, in dem ihr Satz beginnt (Feld `satz`).

## Ablauf

```bash
cd lernplattform/tools/erklaervideo
npm install                                   # einmalig
python3 ton.py skripte/anschaffungskosten.json <stimme.onnx>   # Piper-Stimme, Zeitleiste -> src/daten/aktuell.json
CHROME=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell \
  node render.cjs video.mp4                   # 1920×1080, 30 fps, H.264 mit Ton
node render.cjs vorschau.png 400,1500         # nur Standbilder dieser Frames
```

Stimme: `de_DE-thorsten-high` (Piper, lokal, kostet keine Tokens). Ausspracheregeln aus `tools/make_videos.py` (`sprich`).

## Werkstatt (Schnellstart für eine neue Sitzung)

Alles Nötige liegt im Repository; Ton und Musik (`public/`) werden nicht versioniert und beim Vorbereiten neu erzeugt.

```bash
cd lernplattform/tools/erklaervideo
bash werkstatt/einrichten.sh                  # einmal: npm install, Piper, Pillow, Stimme nach ~/.local/share/piper/
bash werkstatt/vorbereiten.sh lf8-euer        # vertonen, Musik, Kontrollbilder -> .arbeit/kontrolle/<id>/blatt*.png
bash werkstatt/rendern.sh lf8-euer            # 720p rendern und eintragen (im Hintergrund starten, ca. 11–19 Min. je Video)
```

- Vor dem Rendern die Kontrollblätter ansehen: nichts abgeschnitten, nichts überlappt. Nur angezeigter (nicht gesprochener) Text darf ohne neue Vertonung in `skripte/<id>.json` und `src/daten/<id>.json` geändert werden.
- Platz sparen: Die Skripte setzen `PUBLIC_DIR` auf ein eigenes Verzeichnis mit nur dem Ton des Videos (Hardlinks). Ohne das packt `render.cjs` bei jedem Lauf den ganzen `public`-Ordner (über 350 MB) nach `/tmp`; mit `PUBLIC_DIR` sind es rund 60 MB.
- Veröffentlichen: `videos/erklaer/<id>.mp4` als **Asset** in den Lernfeld-Trainer laden (Artifact-Tool, `asset: true`), in `js/erklaervideos.js` bei diesem Eintrag `"datei": "/_blob/<asset-id>"` setzen, dann `js/erklaervideos.js`, `videos/erklaer/<id>.jpg` und `tools/erklaervideo/skripte/<id>.json` als Dateien veröffentlichen. Vorher die veröffentlichte `js/erklaervideos.js` lesen und fehlende Einträge übernehmen.
- Pfade lassen sich überschreiben: `ARBEIT` (Arbeitsordner, Standard `.arbeit/`), `STIMME` (Pfad zur .onnx-Datei), `CHROME`, `KERNE`.

## Szenen-Typen (`src/szenen.tsx`)

| Typ | Grafik |
| --- | --- |
| `titel` | Titel mit Preisschild und Frage |
| `formel` | Rechenschema Zeile für Zeile mit Paragraf |
| `sortieren` | Karten fliegen in „gehört dazu“ / „gehört nicht dazu“ |
| `zeitstrahl` | zwei Zeitpunkte mit Erklärkarten und Merksatz |
| `wasserfall` | Wasserfall-Diagramm für Rechenwege (Zahlen zählen hoch) |
| `buchung` | Buchungssätze mit Soll, „an“, Haben, markierte Zeilen |
| `stapel` | Quittung mit Summenzeile, durchgestrichene Posten |
| `grenze` | Balken mit Grenzlinie (z. B. GWG 800 €) |
| `fallen` | Warnkarten „Typische Fallen“ |
| `merke` | Zusammenfassung mit Haken und Aufruf zum Üben |

### Premium-Szenen (src/premium.tsx, Beispiel: skripte/lf8-gewinnverteilung.json)

| Typ | Grafik |
|---|---|
| `intro` | Titel Wort für Wort, Betrag zählt hoch, Münzen fliegen zu den Personen |
| `kapitel` | Kapitelkarte mit großer Ziffer („Teil 1“) |
| `vergleich` | Tabelle mit Spalten (z. B. GbR/OHG/KG), Zeilen, Hervorhebung einer Spalte; Werte mit ✓ grün, ✗ rot, ⚠ gelb |
| `kreis` | Ringdiagramm für einen Verteilungsschlüssel mit Beträgen |
| `verteilung` | Gestapelte Säulen je Person, Stufe für Stufe, Summen und Probe |
| `quiz` | Frage mit drei Antworten, Countdown-Ring, Auflösung mit Stempel; Denkpause im Drehbuch als Satz `[pause 5]` |

Premium-Ablauf: im Drehbuch `"stil": "premium"` und `"musik": "<id>/musik.wav"` setzen → `python3 ton.py …` → `python3 klang.py <id>` (Musik und Klänge, selbst erzeugt) → Full HD rendern ohne `GROESSE` → `BREITE=1920 python3 eintragen.py …`. Premium bringt außerdem Lichtpunkte im Hintergrund, eine langsame Kamerafahrt und Wusch-Klänge beim Szenenwechsel.

Beträge im Drehbuch werden vorher per Skript nachgerechnet; im gesprochenen Text „Prozent“ ausschreiben.
