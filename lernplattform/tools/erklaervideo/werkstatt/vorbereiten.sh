#!/bin/bash
# Je Video-ID: vertonen (ton.py), Musik (klang.py), schlankes public-Verzeichnis anlegen, Kontrollbilder rendern.
# Danach die Blätter in .arbeit/kontrolle/<id>/ ansehen: nichts abgeschnitten, nichts überlappt?
# Aufruf: bash werkstatt/vorbereiten.sh <id> [<id> …]
set -e
D="$(cd "$(dirname "$0")/.." && pwd)"; A="${ARBEIT:-$D/.arbeit}"
STIMME="${STIMME:-$HOME/.local/share/piper/de_DE-thorsten-high.onnx}"
cd "$D"
for ID in "$@"; do
  echo "$ID: $(python3 ton.py "skripte/$ID.json" "$STIMME" 2>&1 | tail -1)"
  python3 klang.py "$ID" >/dev/null
  # Nur Klänge und den Ton dieses Videos einpacken (Hardlinks, kein zusätzlicher Platz).
  # Ohne das packt render.cjs den ganzen public-Ordner (mehrere hundert MB) bei jedem Lauf nach /tmp.
  rm -rf "$A/public/$ID"; mkdir -p "$A/public/$ID"
  cp -al public/klang "public/$ID" "$A/public/$ID/" 2>/dev/null || cp -a public/klang "public/$ID" "$A/public/$ID/"
  bash werkstatt/kontrolle.sh "$ID"
done
df -h / | tail -1
