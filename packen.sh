#!/usr/bin/env bash
# bash packen.sh <nr> <von>: packt jede <von>-te Kachel ab <nr>
set -euo pipefail
cd "$(dirname "$0")"
K=$(ls wege/teil | grep -E '^-?[0-9]+_-?[0-9]+$' | sort | awk -v a="$1" -v n="$2" 'NR%n==a%n')
[ -n "$K" ] || { echo 'keine Kacheln'; exit 0; }
node --max-old-space-size=12000 wege/pak.js $K
# Angaben fuer Wohnmobile einmal, mit dem ersten Teil
[ "$1" != 0 ] || node --max-old-space-size=8000 wege/wm_pak.js
