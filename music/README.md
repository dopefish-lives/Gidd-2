# Gidd 2 · Music for the Descent

The surviving files contain no descent recordings. These eleven original instrumentals were generated with Sound for the restoration. The [design book](../docs/GameDesign/GAME_DESIGN.md#08d--soundscape-and-timing) records the region names, cycle length, mixer behavior and the instrumentation for *A Sky Underground*.

| Key | Track | Place | First restored | Gain adjustment |
|---|---|---|---|---|
| `meadow` | Meadow | Town and surface | .112 | 0 dB |
| `orchard` | Orchard | Town and surface | .114 | +0.9 dB |
| `jetty` | Jetty | Town and surface | .114 | −5.4 dB |
| `shale` | Shale | Topsoil | .112 | −3.5 dB |
| `shale2` | Root Cellar | Topsoil | .114 | −8.1 dB |
| `shale3` | Seepwater | Topsoil | .114 | −5.2 dB |
| `stone` | Grey Rock | Grey rock | .113 | −5.3 dB |
| `rift` | Svavel Rift | Svavel Rift | .113 | −5.5 dB |
| `aurora` | A Sky Underground | Norrsken Deep | .113 | −3 dB |
| `fault` | Faulted Rock | Faulted rock | .113 | −1.5 dB |
| `core` | Lower Svavel Rift | Lower Svavel Rift | .113 | −6.3 dB |

Each brief used a common eight-bar D Dorian progression at 80 BPM in 4/4. The requested harmony was Dm9, Dm9, G6/D, G6/D, Cmaj7, Am7, G6/D, Dm9. The instruments vary with the terrain. *Grey Rock* pairs marimba and low clarinet. Light hand drums in the upper Rift give way to a deeper, slower-sounding bass pulse and flugelhorn in the Lower Rift. The tempo stays constant so the music can change without restarting the phrase.

The .114 surface variations contrast a playful mandolin and clarinet exchange in *Orchard* with the gentler lake rhythm of *Jetty*. The other two Shale arrangements are *Root Cellar*, with a woody plucked bass line and shaker, and *Seepwater*, with resonant vibraphone and electric piano. Their titles and instrumentation are reconstruction choices. The score keeps independent play histories for town and Topsoil.

Each take lasts 123 seconds, including a spare bar. The stereo 48 kHz FLAC files in `masters/` preserve those takes losslessly. The .112 and .113 masters and playback files remain byte-identical to their release versions.

The browser decodes at 48 kHz and converts to the output rate during playback. Decoding directly to 44.1 kHz in Chromium lost a sample from the end of each loop and introduced a discontinuity on Shale and Lower Svavel Rift. The browser tests render across the join at both rates.

## Rebuild or edit

The game uses the committed MP3s in `src/assets/score/`. Ordinary builds need only Python. To check the masters and playback files, run `sha256sum -c music/SHA256SUMS` from the repository root.

To reproduce the loop edits, run `bash tools/master-score.sh` from the repository root. This replaces the playback files. The script blends the first 240 ms of the spare bar over the opening with equal-power fades, trims each loop to 120 seconds and applies the gain adjustments above. The eleven loops measure within 0.1 LUFS of −22.4 LUFS integrated. The original renders used FFmpeg 7.1.5 with libmp3lame at quality 2. Encoder versions can change the bytes.

After an intentional change, audition the join and the transition in both directions. Refresh the hashes with `sha256sum music/masters/*.flac src/assets/score/*.mp3 > music/SHA256SUMS` and run `make test`. The MP3s also go into the standalone soundtrack ZIP. Both the source ZIP and Git bundle contain the masters.
