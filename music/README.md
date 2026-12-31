# Gidd 2 · Music for the Descent

These two pieces are new music for the .112 restoration. No .112 recordings were available. The [design book](../docs/GameDesign/GAME_DESIGN.md#08d--soundscape-and-timing) records the region names, cycle length and mixer behavior.

| Track | Place in this build | Arrangement | Gain adjustment |
|---|---|---|---|
| Meadow | Town and surface | Soft plucked strings with light woodwind replies | 0 dB |
| Shale | Topsoil and all deeper layers | Low bass and glassy mallet figures | −3.5 dB |

Both instrumentals were generated with Sound for this project. The brief paired them around a common eight-bar D Dorian progression at 80 BPM in 4/4. Each take lasts 123 seconds, including a spare bar. The stereo 48 kHz FLAC files in `masters/` preserve those takes losslessly.

## Rebuild or edit

The game uses the committed MP3s in `src/assets/score/`. Ordinary builds need only Python. To check all four files, run `sha256sum -c music/SHA256SUMS` from the repository root.

To reproduce the loop edits, run `bash tools/master-score.sh` from the repository root. This replaces both playback files. The script blends the first 240 ms of the spare bar over the opening with equal-power fades, trims each loop to 120 seconds and applies the gain adjustments above. Both loops measure about −22.4 LUFS integrated. The original render used FFmpeg 7.1.5 with libmp3lame at quality 2. Encoder versions can change the bytes.

After an intentional change, audition the join and the transition in both directions. Refresh the hashes with `sha256sum music/masters/*.flac src/assets/score/*.mp3 > music/SHA256SUMS` and run `make test`. The MP3s also go into the standalone soundtrack ZIP. Both the source ZIP and Git bundle contain the masters.
