#!/usr/bin/env bash
# bash lesen.sh <geofabrik-pfad> ...: laedt OpenStreetMap-Auszuege, prueft sie und legt die Wege je Kachel nach wege/teil
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p pbf wege/teil
WO=https://download.geofabrik.de
for p in "$@"; do n=$(basename "$p"); ok=
 if [ ! -f "pbf/$n.osm.pbf" ]; then
  for w in 30 60 180 420 900 5; do
   if curl -fsSL --retry 3 -o "pbf/$n.neu" "$WO/$p-latest.osm.pbf"; then
    s=$(curl -fsSL --retry 3 "$WO/$p-latest.osm.pbf.md5" | cut -d' ' -f1) || s=
    if [ "$s" = "$(md5sum "pbf/$n.neu" | cut -d' ' -f1)" ]; then mv "pbf/$n.neu" "pbf/$n.osm.pbf"; ok=1; break; fi
   fi; echo "$n: neuer Versuch in $w s"; sleep $w; done
  [ -n "$ok" ] || { echo "FEHLER: $n laesst sich nicht vollstaendig laden"; exit 1; }
 fi
 node --max-old-space-size=12000 wege/lesen.js "$n" "pbf/$n.osm.pbf"; node --max-old-space-size=12000 wege/wm_lesen.js "$n" "pbf/$n.osm.pbf"; [ -n "${BEHALTEN:-}" ] || rm -f "pbf/$n.osm.pbf"
done
