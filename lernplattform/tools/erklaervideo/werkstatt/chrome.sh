#!/bin/bash
# Gibt den Pfad des vorinstallierten Headless-Chrome aus (CHROME hat Vorrang).
if [ -n "$CHROME" ]; then echo "$CHROME"; exit 0; fi
for p in /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell /opt/pw-browsers/chromium; do
  [ -x "$p" ] && { echo "$p"; exit 0; }
done
echo "/opt/pw-browsers/chromium"
