#!/bin/sh
# Baut daten/atlas.json, daten/grund und daten/fein neu. Vorher das Quellmodell holen:
#   npm pack @authorod/svitylo-3d-anatomy-data@1.2.0  und nach quelle/ entpacken (QUELLE=…/releases/1.2.0/)
# Braucht node (@gltf-transform/core, @gltf-transform/extensions, meshoptimizer) und Python (numpy, scipy, trimesh, rtree, embreex)
set -e
cd "$(dirname "$0")"
node dump.mjs && python3 teile.py && python3 fasern.py && python3 ao.py && python3 pruefen.py && python3 packen.py
