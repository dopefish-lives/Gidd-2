# Gidd 2 · Music for the Descent

The surviving files contain no descent recordings. These nineteen original instrumentals were generated with Sound for the restoration. The [design book](../docs/GameDesign/GAME_DESIGN.md#08d--soundscape-and-timing) records the region names, cycle length, mixer behavior, and the instrumentation for *A Sky Underground* and *Piece Rate*.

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
| `piece` | Piece Rate | Revealed worksite | .121 | −7.1 dB |
| `pond` | The Settling Pond | Revealed worksite | .121 | −0.9 dB |
| `skerry` | Skerry Light | Coast | .134 | −2.7 dB |
| `pasture` | Acre by Acre | Fields | .134 | −0.4 dB |
| `timber` | At the Timberline | Woods | .134 | −6.9 dB |
| `meridian` | Signal North | Northern heights | .134 | −6.7 dB |
| `quay` | Quayside | Industry and ports | .134 | −4.7 dB |
| `sleeper` | Sleeper to Åsby | Towns and the railway | .134 | −4.8 dB |

Each brief used a common eight-bar D Dorian progression at 80 BPM in 4/4. The requested harmony was Dm9, Dm9, G6/D, G6/D, Cmaj7, Am7, G6/D, Dm9. The instruments vary with the terrain. *Grey Rock* pairs marimba and low clarinet. Light hand drums in the upper Rift give way to a deeper, slower-sounding bass pulse and flugelhorn in the Lower Rift. The tempo stays constant so the music can change without restarting the phrase.

The .114 surface variations contrast a playful mandolin and clarinet exchange in *Orchard* with the gentler lake rhythm of *Jetty*. The other two Shale arrangements are *Root Cellar*, with a woody plucked bass line and shaker, and *Seepwater*, with resonant vibraphone and electric piano. Their titles and instrumentation are reconstruction choices. The score keeps independent play histories for town and Topsoil.

At the first break in the picture, *Piece Rate* starts a fresh phrase. Electric bass and a worn piano keep time with struck steel. The press is part of the arrangement. It stops with the music. *The Settling Pond* gives the piano more space, with a low woodwind answering it over a soft bass pulse. Both titles and the instrumentation of *Piece Rate* come from the handoff. The arrangements and the sound of the pond are reconstruction choices.

Each of the [six remote arrangements](../docs/GameDesign/GAME_DESIGN.md#restored-v00134--sleeper-to-åsby) covers four destinations. A guitar carries *Skerry Light*. The bright plucked strings of *Acre by Acre* give way to a lower woodwind in *At the Timberline*. Listen for the bell tones of *Signal North*, the syncopated keys in *Quayside*, and the muted horn over the piano in *Sleeper to Åsby*. The [train and local sounds](../sound/relay/README.md) play independently. The six titles, instrumental choices, and groupings are new.

Each instrumental take lasts 123 seconds, including a spare bar. The stereo 48 kHz FLAC files in `masters/` preserve those takes losslessly. The thirteen earlier masters and playback files remain byte-identical to .133.

The browser decodes at 48 kHz and converts to the output rate during playback. Decoding directly to 44.1 kHz in Chromium lost a sample from the end of each loop and introduced a discontinuity on Shale and Lower Svavel Rift. The browser tests render across the join at both rates.

## Rebuild or edit

The game uses the committed MP3s in `src/assets/score/`. Ordinary builds need only Python. To check the masters and playback files, run `sha256sum -c music/SHA256SUMS` from the repository root.

The extra 1.4-second Sound recording in `stems/stamp.flac` supplies the hydraulic press. For *Piece Rate* the script trims 115 ms from its start and fades the tail from 550 to 700 ms. It pairs a downbeat strike with a softer answer at 4.125 seconds and repeats the pair every two bars. The press is mixed before the loop edit, so the first strike also wraps across the seam.

The master for *At the Timberline* has a two-second dropout around the one-minute mark. The script patches it with the matching passage from 24 seconds earlier in the same take. It blends from 59.55 to 60 seconds and back from 62.55 to 63 seconds, preserving the original duration. The short rest in *Acre by Acre* remains as played.

To reproduce the loop edits, run `bash tools/master-score.sh` from the repository root. This replaces the playback files. The script blends the first 240 ms of the spare bar over the opening with equal-power fades, trims each loop to 120 seconds, and applies the gain adjustments above. The nineteen loops measure within 0.1 LUFS of −22.4 LUFS integrated. The original renders used FFmpeg 7.1.5 with libmp3lame at quality 2. Encoder versions can change the bytes.

After an intentional change, audition the join and the transition in both directions. Refresh the hashes with `sha256sum music/masters/*.flac music/stems/*.flac src/assets/score/*.mp3 > music/SHA256SUMS` and run `make test`. The MP3s also go into the standalone soundtrack ZIP. Both the source ZIP and Git bundle contain the masters and the press recording.
