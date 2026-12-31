#!/usr/bin/env bash
# Sleeper to Åsby. Recut the seven relay sounds from the eight lossless takes.
set -euo pipefail
mkdir -p src/assets/relay
relay_loop() {
  local name=$1 length=$2 gain=$3
  local overlap=$((12*24000-length))
  # Crossfade the first piece into the tail. The wrap is then continuous.
  ffmpeg -y -v error -i "sound/relay/$name.flac" -filter_complex "
    [0:a]highpass=f=55,volume=${gain}dB,aresample=24000,asplit=2[a][b];
    [a]atrim=start_sample=$overlap,asetpts=PTS-STARTPTS,
      afade=t=out:ss=$((length-overlap)):ns=$overlap:curve=qsin[body];
    [b]atrim=end_sample=$overlap,afade=t=in:ns=$overlap:curve=qsin,
      adelay=$((length-overlap))S:all=1[head];
    [body][head]amix=inputs=2:duration=first:normalize=0
  " -c:a pcm_s16le -bitexact "src/assets/relay/$name.wav"
}
relay_loop gulls 264000 12
relay_loop grass 256800 20
relay_loop grove 271200 21
relay_loop wind 261600 22
relay_loop chains 249600 16
relay_loop city 266400 12

# Let the horn lead the engine, then carry the wheel noise across the bridge.
ffmpeg -y -v error -i sound/relay/express.flac -i sound/relay/bogies.flac -filter_complex '
  [0:a]atrim=start=4.9,asetpts=PTS-STARTPTS,volume=-14dB,
    afade=t=in:d=0.8,afade=t=out:st=3.2:d=1.4,apad=whole_dur=10[horn];
  [1:a]afade=t=in:d=3.2,afade=t=out:st=5:d=4,adelay=500:all=1[wheels];
  [horn][wheels]amix=inputs=2:duration=first:normalize=0,aresample=24000
' -c:a pcm_s16le -bitexact src/assets/relay/express.wav
