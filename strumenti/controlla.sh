#!/bin/bash
# Controlla una o più dime: esegue i test e ne disegna l'anteprima (SVG, e PNG su macOS).
#
#   strumenti/controlla.sh <cartella delle anteprime> <id> [<id> …]
cd "$(dirname "$0")/.." || exit 1
cartella="$1"; shift
[ -n "$cartella" ] && [ $# -gt 0 ] || { echo "Uso: strumenti/controlla.sh <cartella> <id> [<id> …]"; exit 1; }

node --test 2>&1 | grep -E "^# (tests|pass|fail)|^not ok|expected|actual|rror" | head -40
node strumenti/anteprima.mjs "$cartella" "$@" || exit 1
if command -v qlmanage >/dev/null; then
  for id in "$@"; do qlmanage -t -s 1600 -o "$cartella" "$cartella/$id.svg" >/dev/null 2>&1 && echo "$cartella/$id.svg.png"; done
fi
