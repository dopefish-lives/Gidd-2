#!/usr/bin/env bash
# Optional mastering step. Normal builds use the committed MP3s.
set -euo pipefail
mkdir -p src/assets/score
render_track() {
  local name=$1 title=$2 trim=$3
  local -a inputs=(-i "music/masters/$name.flac")
  local mix="[0:a]"
  if [[ $name == piece ]]; then
    # Press lands on the downbeat every two bars. A softer offbeat
    # stroke answers it three eighths into the second bar.
    inputs+=(-i music/stems/stamp.flac)
    mix="[1:a]atrim=start=0.115,asetpts=PTS-STARTPTS,afade=t=out:st=0.55:d=0.15,asplit=2[h][s];
      [h]volume=0.59[hit];
      [s]volume=0.26,adelay=4125:all=1[answer];
      [hit][answer]amix=inputs=2:normalize=0,apad=whole_len=288000,aloop=loop=20:size=288000[press];
      [0:a][press]amix=inputs=2:duration=first:normalize=0,"
  elif [[ $name == timber ]]; then
    # Bridge the two-second dropout with the matching bar from eight bars
    # earlier. Leave the master intact and crossfade at both ends of the bar.
    inputs+=(-i music/masters/timber.flac -i music/masters/timber.flac)
    mix="[0:a]atrim=end=60,asetpts=PTS-STARTPTS[left];
      [1:a]atrim=35.55:39,asetpts=PTS-STARTPTS[bar];
      [2:a]atrim=start=62.55,asetpts=PTS-STARTPTS[right];
      [left][bar]acrossfade=d=0.45:c1=qsin:c2=qsin[patched];
      [patched][right]acrossfade=d=0.45:c1=qsin:c2=qsin,"
  fi
  # The take runs one extra bar. Wrap its first 240 ms onto the
  # opening, then continue the take up to the exact 40-bar boundary.
  ffmpeg -loglevel error -y "${inputs[@]}" -filter_complex "
    ${mix}asplit=2[a][b];
    [a]atrim=120:120.24,asetpts=PTS-STARTPTS,afade=t=out:d=0.24:curve=qsin[tail];
    [b]atrim=0:120,asetpts=PTS-STARTPTS,afade=t=in:d=0.24:curve=qsin[body];
    [body][tail]amix=inputs=2:duration=first:normalize=0,volume=${trim}dB" \
    -metadata title="$title" -metadata album="Gidd 2 · Short Rations" \
    -codec:a libmp3lame -q:a 2 "src/assets/score/$name.mp3"
}
render_track meadow Meadow 0
render_track shale Shale -3.5
render_track stone "Grey Rock" -5.3
render_track rift "Svavel Rift" -5.5
render_track aurora "A Sky Underground" -3
render_track fault "Faulted Rock" -1.5
render_track core "Lower Svavel Rift" -6.3
render_track orchard Orchard 0.9
render_track jetty Jetty -5.4
render_track shale2 "Root Cellar" -8.1
render_track shale3 Seepwater -5.2
render_track piece "Piece Rate" -7.1
render_track pond "The Settling Pond" -0.9
render_track skerry "Skerry Light" -2.7
render_track pasture "Acre by Acre" -0.4
render_track timber "At the Timberline" -6.9
render_track meridian "Signal North" -6.7
render_track quay "Quayside" -4.7
render_track sleeper "Sleeper to Åsby" -4.8
