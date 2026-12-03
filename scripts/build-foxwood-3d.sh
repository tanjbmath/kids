#!/usr/bin/env bash
# Bundle the MiniSTEP-only 3D view. No npm/CDN request is made by players.
set -euo pipefail
cd "$(dirname "$0")/.."
output="${1:-public}"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
npm install --silent --ignore-scripts --no-audit --no-fund --no-save --prefix "$work" three@0.183.2 esbuild@0.25.12
mkdir -p "$output/js"
NODE_PATH="$work/node_modules" "$work/node_modules/.bin/esbuild" js/foxwood-3d.mjs --bundle --minify --format=esm --target=es2022 --outfile="$output/js/foxwood-3d.bundle.mjs" --legal-comments=linked
cp "$work/node_modules/three/LICENSE" "$output/js/foxwood-three-LICENSE.txt"
