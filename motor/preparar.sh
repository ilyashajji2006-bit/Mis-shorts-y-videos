#!/bin/bash
# Instala todo lo necesario. Ejecutar dentro de motor/
set -e
pip install --break-system-packages --root-user-action=ignore kokoro-onnx soundfile scipy sherpa-onnx playwright
npm i --no-save three
mkdir -p k asr st sc
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s k/$f ] || curl -fsSL -o k/$f $B/$f; done
[ -d asr/sherpa-onnx-whisper-small ] || curl -fsSL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2 | tar xj -C asr
