#!/usr/bin/env bash
# Build YouTube-ready videos for the given episodes, one after another.
#   bash scripts/build-youtube.sh 12 14 15 ... 43
# Skips an episode whose final file already exists. Needs ElevenLabs credits for any narration not yet cached in data/tts.
cd "$(dirname "$0")/.." || exit 1
for n in "$@"; do
  e=ep$n; o=out/$e
  [ -f "$o/${e}_youtube_1080p_final.mp4" ] && { echo "== $e already built"; continue; }
  mkdir -p "$o"; echo "== $e start $(date +%T)"
  if ! NODE_USE_ENV_PROXY=1 node src/make.mjs "$e" > "$o/build.log" 2>&1; then
    echo "== $e FAILED (see $o/build.log)"; grep -m1 -o 'quota_exceeded' "$o/build.log" && { echo "== stopping: ElevenLabs quota used up"; exit 1; }
    continue
  fi
  D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$o/$e.mp4")
  VB=$(python3 -c "print(int(370*1048576*8/$D/1000) - 170)")   # aim for ~370 MB
  ( cd "$o" && ffmpeg -y -loglevel error -i "$e.mp4" -c:v libx264 -preset medium -tune film -b:v ${VB}k -pass 1 -passlogfile yt2pass -an -f mp4 /dev/null \
    && ffmpeg -y -loglevel error -i "$e.mp4" -c:v libx264 -preset medium -tune film -b:v ${VB}k -maxrate $((VB*2))k -bufsize $((VB*3))k -pass 2 -passlogfile yt2pass -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart "${e}_youtube_1080p_final.mp4" ) \
    && echo "== $e done $(date +%T) ($(python3 -c "print(round($D/60,2))") min)" || echo "== $e encode FAILED"
done
