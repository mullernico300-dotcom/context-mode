#!/bin/bash
# Einmal pro neuer Sitzung: Node-Pakete, Piper und die Stimme „Thorsten (high)“ bereitstellen.
# Aufruf: bash werkstatt/einrichten.sh
set -e
D="$(cd "$(dirname "$0")/.." && pwd)"
STIMME="${STIMME:-$HOME/.local/share/piper/de_DE-thorsten-high.onnx}"
cd "$D"
[ -d node_modules ] || npm install --no-audit --no-fund
python3 -c "import piper" 2>/dev/null || pip install -q piper-tts
python3 -c "import PIL" 2>/dev/null || pip install -q pillow
if [ ! -f "$STIMME" ]; then
  mkdir -p "$(dirname "$STIMME")"
  U=https://huggingface.co/rhasspy/piper-voices/resolve/main/de/de_DE/thorsten/high
  curl -sSL -o "$STIMME" "$U/de_DE-thorsten-high.onnx"
  curl -sSL -o "$STIMME.json" "$U/de_DE-thorsten-high.onnx.json"
fi
echo "Werkstatt bereit. Stimme: $STIMME"
echo "Browser: $(bash "$D/werkstatt/chrome.sh")"
df -h / | tail -1
