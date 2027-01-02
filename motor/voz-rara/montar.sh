#!/bin/bash
# Une los planos de sc/ con mix.wav. Uso: bash montar.sh ../nombre-del-video.mp4
set -e
ffmpeg -y -v error -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 mix2.wav
for f in sc/??.mp4; do echo "file '$f'"; done > l.txt
ffmpeg -y -v error -f concat -safe 0 -i l.txt -i mix2.wav -map 0:v -map 1:a -vf hqdn3d=3:2:4:3 -c:v libx264 -preset fast -crf 21 -maxrate 5800k -bufsize 11M -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest "$1"
ls -la "$1"
