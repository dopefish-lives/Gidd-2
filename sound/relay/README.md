# The remote broadcasts

The handoff specifies local sound, gulls, and a passing train on 18. These eight original stereo recordings were generated with Sound for the restoration. The [channel table](../../docs/GameDesign/GAME_DESIGN.md#restored-v00134--sleeper-to-åsby) lists the reconstructed assignments. The station’s ten-second bird tape still plays underground.

The lossless FLAC takes here are 48 kHz stereo. The game embeds seven 24 kHz, 16-bit stereo WAVs from `src/assets/relay/`. Its six ambient loops have different lengths. Each starts partway through its twelve-second take. The head fades back in over the tail, so the end of the loop and the beginning meet at neighbouring samples. A 55 Hz high-pass filter keeps some space for the mill.

| Sound | Loop | Trim |
|---|---:|---:|
| `gulls` | 11.0 s | +12 dB |
| `grass` | 10.7 s | +20 dB |
| `grove` | 11.3 s | +21 dB |
| `wind` | 10.9 s | +22 dB |
| `chains` | 10.4 s | +16 dB |
| `city` | 11.1 s | +12 dB |

Åsby adds a ten-second pass. The horn comes from `express.flac`, starting 4.9 seconds into the take with 14 dB of attenuation. The wheel pairs come from `bogies.flac`, starting half a second into the pass. The game pans the combined recording from left to right. When resuming a saved crossing, the audio and the position on the bridge both use the elapsed shift time.

## Recut the sounds

Ordinary builds already have the WAVs. To replace them from the masters, run `bash tools/relay.sh` from the project root. The restoration used FFmpeg 7.1.5. Run `sha256sum -c sound/relay/SHA256SUMS` to compare with the committed files.

After an intentional change, listen across the joins with Music at zero. Try the train with speech, pause during the crossing, and retune to the lake. Refresh the manifest with `sha256sum sound/relay/*.flac src/assets/relay/*.wav > sound/relay/SHA256SUMS` and run `make test`. The two source backups include the masters. The soundtrack ZIP contains only the music.
