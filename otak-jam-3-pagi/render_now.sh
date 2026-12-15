#!/usr/bin/env bash
set -euo pipefail
# Render otak-jam-3-pagi.mp4 langsung tanpa perlu model ASR English 1GB!
# Syarat: ffmpeg, node + playwright, python3 (numpy, scipy, soundfile)
WORKERS="${WORKERS:-4}"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

echo "== 1/4 Konversi MP3 ElevenLabs ke WAV"
ffmpeg -v error -y -i audio/vo_bang_pateng.mp3 -ac 1 -ar 44100 audio/vo.wav

echo "== 2/4 Generate BGM + Cartoon SFX (audio/mix.wav)"
python3 audio.py

echo "== 3/4 Render 12 shots via Playwright ($WORKERS workers)"
rm -rf seg; mkdir -p seg
N=$(grep -c "SHOTS.push" web/shots.js)
pids=()
for ((w = 0; w < WORKERS; w++)); do
  ids=""
  for ((i = w; i < N; i += WORKERS)); do ids="${ids:+$ids,}$i"; done
  [ -n "$ids" ] && { node tools/render.js segments "$ids" > "seg/log$w.txt" 2>&1 & pids+=($!); }
done
for p in "${pids[@]}"; do wait "$p"; done
for f in seg/shot_??.mp4; do echo "file '$PWD/$f'"; done > seg/list.txt
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy silent.mp4

echo "== 4/4 Mux video + audio ke otak-jam-3-pagi.mp4"
ffmpeg -v error -y -i silent.mp4 -i audio/mix.wav -map 0:v -map 1:a -c:v copy \
  -af "alimiter=limit=0.8:attack=2:release=60,loudnorm=I=-14:TP=-1.5:LRA=9" \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart otak-jam-3-pagi.mp4
echo "SELESAI! Output: $PWD/otak-jam-3-pagi.mp4"
