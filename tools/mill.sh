#!/usr/bin/env bash
# Mill Noise. The ordinary offline build uses the two prepared PCM loops.
# Run this from the project root to cut fresh loops from the lossless takes.
set -euo pipefail
mkdir -p src/assets/mill
make_mill_loop() {
  local name=$1 start=$2 length=$3 overlap=$4 mix=$5
  local span=$((length + overlap))
  # Rotate the head into the tail. The last sample then precedes the
  # first in the recording, and the crossfade lies inside the loop.
  ffmpeg -v error -y -i "sound/mill/$name.flac" -filter_complex "
    [0:a]${mix},atrim=start_sample=$start:end_sample=$((start + span)),
      asetpts=PTS-STARTPTS,asplit=2[a][b];
    [a]atrim=start_sample=$overlap,asetpts=PTS-STARTPTS,
      afade=t=out:ss=$((length-overlap)):ns=$overlap:curve=qsin[body];
    [b]atrim=end_sample=$overlap,afade=t=in:ns=$overlap:curve=qsin,
      adelay=$((length-overlap))S:all=1[head];
    [body][head]amix=inputs=2:duration=first:normalize=0
  " -c:a pcm_s16le -bitexact "src/assets/mill/$name.wav"
}
# The two clocks run independently at 48 kHz. Keep the motor bank slightly
# left of the press, and tame the loudest piston stroke above the chains.
make_mill_loop fans 14400 561600 57600 \
  'highpass=f=36,pan=stereo|c0=0.41*c0|c1=0.32*c1'
make_mill_loop press 38400 398400 19200 \
  'highpass=f=46,acompressor=threshold=0.027:ratio=2.2:attack=6:release=145,volume=0.73'
