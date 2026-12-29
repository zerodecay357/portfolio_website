#!/usr/bin/env bash
# Renders every loop into public/media with a poster. Needs manim 0.21 (set PYTHON) and ffmpeg.
# Usage: ./render.sh [draft]
set -euo pipefail
cd "$(dirname "$0")"
work=$(mktemp -d); trap 'rm -rf "$work"' EXIT
size=1600,900; fps=30; [ "${1:-}" = draft ] && { size=800,450; fps=10; }
out=${OUT:-../public/media}
one() { # file scene destination
  "${PYTHON:-python3}" -m manim -v ERROR --progress_bar none --disable_caching -r $size --fps $fps --media_dir "$work/$2$1" "$1" "$2" </dev/null
  mp4=$(find "$work/$2$1" -name "$2.mp4"); mkdir -p "$out/$(dirname "$3")"
  ffmpeg -loglevel error -y -i "$mp4" -an -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -movflags +faststart "$out/$3.mp4"
  ffmpeg -loglevel error -y -i "$out/$3.mp4" -frames:v 1 -q:v 3 "$out/$3.jpg"
  rm -rf "${work:?}/$2$1"
}
one vit_fpga.py Lead vit-fpga/lead & one vit_fpga.py Engine vit-fpga/engine & one apportionment.py Lead apportionment-manipulation/lead & wait
one kfs_synth.py Lead kfs-synth/lead & one xterra_handoff.py Handoff xterra-method/handoff & wait
