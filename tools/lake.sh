#!/usr/bin/env bash
# Four meadow calls. The fifth uses the original arrival bird directly.
# Run from the repository root with FFmpeg to reproduce the in-game cuts.
set -euo pipefail
mkdir -p src/assets/lake
cut_call() {
  local name=$1 start=$2 length=$3 high=$4 gain=$5 attack=$6 release=$7
  ffmpeg -y -v error -i sound/lake/lakeside.flac -af "
    aformat=sample_fmts=fltp:channel_layouts=mono,
    highpass=f=$high,lowpass=f=9500,
    atrim=start_sample=$((48 * start)):end_sample=$((48 * (start + length))),
    asetpts=PTS-STARTPTS,volume=${gain}dB,
    afade=t=in:ns=$((48 * attack)),
    afade=t=out:ss=$((48 * (length - release))):ns=$((48 * release - 1))
  " -c:a pcm_s16le -bitexact "src/assets/lake/$name.wav"
}
# Start and length in ms, high-pass in Hz, gain in dB, and fades in ms.
cut_call hollow 355 950  315 12  18 115
cut_call trill 2500 1020 1200 39 40 170
cut_call pips 7470 560  980 51 35 65
cut_call warble 8030 1170 900 51 35 155
