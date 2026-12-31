#!/usr/bin/env bash
# Rebuild the station tape from the surviving .92 arrival cue.
# Ordinary builds use the committed WAV and need no audio tools.
set -euo pipefail
ffmpeg -v error -y -i src/assets/audio/arrival/bird.mp3 -filter_complex '
  [0:a]aformat=sample_rates=48000:channel_layouts=mono,
    afade=t=in:d=0.002,afade=t=out:st=0.27:d=0.02,
    volume=64,asplit=4[a][b][c][d];
  [a]adelay=350[call];
  [b]volume=0.68,adelay=2420[answer];
  [c]volume=0.94,adelay=5200[first];
  [d]volume=0.78,adelay=5620[second];
  [call][answer][first][second]amix=inputs=4:normalize=0,apad=whole_len=480000
' -c:a pcm_s16le -bitexact src/assets/audio/receiver.wav
