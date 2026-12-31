# Across the Lake

The .92 arrival sequence contains [a 290 ms double chirp](../../src/assets/audio/arrival/bird.mp3). The .127 meadow reuses that audio directly. The script for Bea’s flight and the ten-second station tape retain their original levels. Only the meadow mixer boosts the quiet MP3 by a factor of 50.

We created [one new ten-second take](lakeside.flac) with OpenAI Sound. The lossless stereo master contains a low whistle, a quick trill, and two distinct phrases from the last bird. The names below describe the calls. The handoff identifies no species.

| Cut | Start | Length | What to listen for |
| --- | ---: | ---: | --- |
| `hollow` | 0.355 s | 0.95 s | A short, rounded whistle followed by a longer, lower one |
| `trill` | 2.500 s | 1.02 s | A quick run of high, rattling notes |
| `pips` | 7.470 s | 0.56 s | Two little flicks of sound and a longer chirp |
| `warble` | 8.030 s | 1.17 s | A tumbling call that bends down at the end |

Run `bash tools/lake.sh` from the project root to recut the four sounds with FFmpeg. The script mixes down to mono, filters the background, trims each phrase, balances the levels, and fades the edges. Run `sha256sum -c sound/lake/SHA256SUMS` to check the master and the four 48 kHz, 16-bit WAVs. Ordinary offline builds use the prepared files under `src/assets/lake`.

## Playback

[LakeCalls and MeadowBirds](../../src/17-lake.js) use the grove seed and an independent random stream. The scheduler draws each phrase once per group of five, including replies, and avoids a repeat between groups. After the first call, gaps between exchanges range from 2.45 to 6.10 seconds. A lead has a 38% chance of receiving one answer after a gap of 0.46 to 1.23 seconds. Playback rate varies from 0.93 to 1.07. Each call keeps its rate and side through a pause.

The near bank uses a 9.8 kHz low-pass filter. The far bank uses 4.1 kHz and half the gain. During each call the stereo position shifts as the listener moves. Nearby sounds move faster than distant ones. The stereo example uses the first six calls of the practice shift, rendered by [the same mixer used in the audio tests](../../tests/lake127.js) at 48 kHz. We raised the example by 17 dB for listening and left the timing intact.

[Listen in stereo](../../docs/GameDesign/captures-127/AcrossTheLake.mp3) · [Download WAV](../../docs/GameDesign/captures-127/AcrossTheLake.wav)
