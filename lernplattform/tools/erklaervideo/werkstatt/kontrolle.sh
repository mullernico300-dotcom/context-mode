#!/bin/bash
# Kontrollbilder eines vertonten Videos: je Szene ein Bild kurz vor dem Szenenende,
# je vier zu einem Blatt zusammengesetzt (.arbeit/kontrolle/<id>/blatt0.png, blatt1.png …).
# Aufruf: bash werkstatt/kontrolle.sh <id>
set -e
ID="$1"; D="$(cd "$(dirname "$0")/.." && pwd)"; A="${ARBEIT:-$D/.arbeit}"
K="$A/kontrolle/$ID"; mkdir -p "$K"; rm -f "$K"/*.png
F=$(python3 -c "
import json; d=json.load(open('$D/src/daten/$ID.json')); s=0; out=[]
for sz in d['szenen']:
  n=round(sz['dauer']*30); out.append(s+n-25); s+=n
print(','.join(map(str,out)))")
cd "$D"
CHROME="$(bash werkstatt/chrome.sh)" GROESSE=720 PUBLIC_DIR="$A/public/$ID" DREHBUCH="src/daten/$ID.json" \
  node render.cjs "$K/b.png" "$F" >/dev/null
python3 - "$K" <<'PY'
import sys, glob
from PIL import Image
d = sys.argv[1]
fs = sorted(glob.glob(d + '/b-*.png'), key=lambda f: int(f.rsplit('-', 1)[1][:-4]))
for i in range(0, len(fs), 4):
    W = Image.new('RGB', (1280, 720))
    for k, f in enumerate(fs[i:i + 4]):
        W.paste(Image.open(f).resize((640, 360)), ((k % 2) * 640, (k // 2) * 360))
    W.save(d + '/blatt%d.png' % (i // 4))
print(len(fs), 'Szenen, Blätter in', d)
PY
