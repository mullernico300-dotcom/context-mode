#!/bin/bash
# Rendert vorbereitete Videos nacheinander in 720p (rund 11–19 Minuten je Video ohne GPU) und trägt sie ein:
# eintragen.py legt videos/erklaer/<id>.mp4 und .jpg an und ergänzt js/erklaervideos.js.
# Danach: mp4 als Asset in den Lernfeld-Trainer laden, "datei" auf "/_blob/<asset-id>" setzen,
# js/erklaervideos.js, das .jpg und das Drehbuch veröffentlichen (siehe README, Abschnitt Werkstatt).
# Aufruf: bash werkstatt/rendern.sh <id> [<id> …]   (am besten im Hintergrund)
D="$(cd "$(dirname "$0")/.." && pwd)"; A="${ARBEIT:-$D/.arbeit}"
cd "$D"
export CHROME="$(bash werkstatt/chrome.sh)" GROESSE=720 KERNE="${KERNE:-4}"
mkdir -p "$A/out"
for ID in "$@"; do
  [ -d "$A/public/$ID" ] || { echo "$ID: erst werkstatt/vorbereiten.sh $ID ausführen"; continue; }
  echo "$(date +%H:%M) start $ID"
  PUBLIC_DIR="$A/public/$ID" DREHBUCH="src/daten/$ID.json" node render.cjs "$A/out/$ID.mp4" 2>&1 | grep --line-buffered -E "^(fertig|Error)"
  python3 eintragen.py "skripte/$ID.json" "$A/out/$ID.mp4" 2>&1 | tail -2
  rm -f "$A/out/$ID.mp4"   # die eingetragene Fassung liegt in videos/erklaer/
  echo "$(date +%H:%M) fertig $ID"
done
df -h / | tail -1
