#!/usr/bin/env bash
# Regenerates the 1200x630 link-preview images in public/og/ (needs ImageMagick).
# Run after changing a page title: bash scripts/make-og.sh
set -euo pipefail
cd "$(dirname "$0")/.."
FONT=node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2
NAME="Emilio De La Peña Chacón"

render() {
  local facet=$1 title=$2
  magick -size 1200x630 xc:'#FAF8F6' \
    -fill '#4F5940' -draw 'rectangle 0,0 16,630' \
    -font "$FONT" -gravity NorthWest \
    -fill '#815342' -pointsize 24 -kerning 3 -annotate +96+96 'EMILIOCHACON.DEV' \
    -fill '#262626' -pointsize 68 -kerning -1 -annotate +96+190 "$NAME" \
    -fill '#4F5940' -pointsize 44 -kerning 0 -annotate +96+300 "$title" \
    -fill '#BF8975' -draw 'rectangle 96,470 216,476' \
    -fill '#45483F' -pointsize 28 -annotate +96+500 'Madrid, Spain · Remote (EMEA)' \
    -depth 8 "PNG24:public/og/${facet}.png"
}

mkdir -p public/og
render home 'Technical CSM & customer-facing engineer'
render csm 'Technical Customer Success Manager'
render fde 'Forward Deployed Engineer'
echo "OG images written to public/og/"
