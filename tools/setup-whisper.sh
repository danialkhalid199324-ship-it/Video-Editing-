#!/usr/bin/env bash
# Build whisper.cpp and fetch the small English model into tools/whisper.cpp (local, no API keys). Safe to rerun.
set -euo pipefail
cd "$(dirname "$0")"
[ -d whisper.cpp ] || git clone -q --depth 1 https://github.com/ggml-org/whisper.cpp whisper.cpp
cd whisper.cpp
[ -x build/bin/whisper-cli ] || { cmake -B build -DCMAKE_BUILD_TYPE=Release -DWHISPER_BUILD_TESTS=OFF >/dev/null && cmake --build build -j"$(nproc)" --config Release --target whisper-cli >/dev/null; }
[ -f models/ggml-small.en.bin ] || sh ./models/download-ggml-model.sh small.en >/dev/null
echo "whisper.cpp ready: $(pwd)/build/bin/whisper-cli"
