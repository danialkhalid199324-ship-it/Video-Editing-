#!/usr/bin/env bash
# Local captions with word timings. Usage: tools/transcribe.sh <video-or-audio> <output-prefix>
# Writes <prefix>.srt (one word per cue) and <prefix>.json (full JSON). Audio never leaves this machine.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
[ -x "$here/whisper.cpp/build/bin/whisper-cli" ] || "$here/setup-whisper.sh"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
ffmpeg -v error -y -i "$1" -vn -ar 16000 -ac 1 -c:a pcm_s16le "$tmp/a.wav"   # a working copy; the original is untouched
"$here/whisper.cpp/build/bin/whisper-cli" -m "$here/whisper.cpp/models/ggml-small.en.bin" -f "$tmp/a.wav" \
  -t "$(nproc)" -ml 1 -sow -osrt -ojf -of "$2" -np >/dev/null
echo "wrote $2.srt and $2.json"
