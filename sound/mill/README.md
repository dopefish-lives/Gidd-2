# Mill Noise

The .126 recordings did not survive. We created two nonmusical industrial takes with OpenAI Sound for this restoration. The stereo FLAC masters keep the lead-in and tail for later edits. The offline game embeds the prepared 48 kHz, 16-bit PCM files in `src/assets/mill`.

| Take | Sounds | Loop frames | Duration | Internal crossfade |
| --- | --- | ---: | ---: | ---: |
| [fans.flac](fans.flac) | Motor bank, fans and vent hiss | 561,600 | 11.7 s | 1.2 s |
| [press.flac](press.flac) | Press strokes and chain movement | 398,400 | 8.3 s | 0.4 s |

From the repository root, `bash tools/mill.sh` uses FFmpeg to filter, balance and cut the loops. It crossfades the head inside each tail so adjacent frames in the recording meet across the repeat. Run `sha256sum -c sound/mill/SHA256SUMS` to verify the two masters and two game files. Ordinary builds use the prepared files directly.

[MillSound](../../src/17-mill.js) keeps elapsed playback time and resumes each loop at the remainder for its own period. The [five short effects](../../src/17-mill-effects.js) use Web Audio buffers made at the playback device’s sample rate. Each has its own seeded noise source, separate from the simulation. The music archive still contains the 13 tracks from .121.

[Listen to the staged example](../../docs/GameDesign/captures-126/MillNoise.mp3) or [download the stereo WAV](../../docs/GameDesign/captures-126/MillNoise.wav). The example uses the game mixer with a 7 dB level increase and a 400 ms tail fade for listening. Those edits apply only to the example.
