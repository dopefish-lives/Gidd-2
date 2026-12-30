# Gidd 2 · Short Rations

Restored v0.0.104 · [Release notes](docs/GameDesign/GAME_DESIGN.md#restored-v00104--room-for-two) · [GitHub](https://github.com/dopefish-lives/Gidd-2) · [Assessment and restoration plan](docs/RECOVERY.md) · [Living design book](docs/GameDesign/GAME_DESIGN.md) · [Catalog](docs/catalog-92.json)

## Play and edit

Run `python3 tools/game.py build` from this directory with Python 3.10+ and open `dist/Gidd-2-0.0.104.html` in a browser. For local development run `python3 -m http.server 8092 --bind 127.0.0.1 --directory dist` and visit [the game](http://127.0.0.1:8092/Gidd-2-0.0.104.html). Rebuild and reload after edits. No dependencies or network needed for the build.

E begins and advances. A/D move, S digs, W climbs, Space jumps. Tab cycles through backpack, field crafting and play after Bea’s lesson. G opens the unlocked map, P the pause menu, C the Codex and M toggles sound. Play through the landing to hear the opening performances. Skip to settlement bypasses the opening.

Once the chart unlocks, use Pause → Map. Escape returns to Pause. Opening the map from gameplay with G returns you directly to play when closed. Drag or use arrow keys to pan. Zoom with the wheel, pinch or +/−. Select a location or pixel marker to focus it. Center returns to your character.

After the greenhouse lesson, equip a bucket (default slot 5). Left-click water to scoop, open air to pour or a dry starter bed to water all three. Wait 45 seconds, select Hand with Escape or the hotbar and left-click a ripe bed within five blocks.

**Keep personal saves separate.** Use a fresh browser profile or unused local origin. Tab → Export save downloads JSON. Import a copy through Import save and confirm Load this shift. Within the pack, R rotates a hovered or held stack. Outside the pack, R offers destructive playtest starts. Export first. Version .104 uses `gidd-2/restored/connected-45-roof`. When empty it reads .103 (`-gallery`), then the .101/.102 slot ending in `-supplies`, then .99/.100 (`-iron`), .97/.98 (`-coal`) and the earlier restored slot without a suffix. Earlier saves stay intact. Use .104 exports in .104 or later. Achievements and voice preferences still share the original keys on the same origin. Neither backup format captures browser storage.

## Try Room for Two

Press E, skip to settlement and use Tab → Import save → `Gidd-2-0.0.104-practice.json` → Load this shift. Alternatively press R outside the pack and select **Start at The Second Drill**. Both replace the active .104 shift. The practice file ships with the release and `make test` regenerates it.

1. At 462 m, hold D until you strike the bank. Release and listen for two knocks. Drill again within six seconds of the first hit. Release D at the warning.
2. Wait until the animal returns to the far side. Walk through, select Hand and click the burrower within three blocks to give it a tomato.
3. Return to the checkpoint on the left. Press E and ride to town. At the lift, choose **Shuttle to quarters**. Enter the cabin with E and build a nest with two planks and two biomass.
4. Shuttle back to the lift and ride down to The Second Drill. Use Hand on the animal again. Visit the cabin to pet it under the lamp.

## Try a fractured ceiling

Export any shift you want to keep. Press R → **Start at the fractured ceiling**. Select slot 7 and click the bottom space immediately left of the striped pillar. The cracks turn green. Hold D to cut through. Right-click either half to recover the brace, then move clear. Try again without the brace and watch the ceiling.

## Source boundaries

- `src/index.html` retains markup, SVG, credits and license text. The builder fills script and style placeholders. Edit the numbered JS files in lexical order. They share one module scope. Names like NA are shipped symbols. See the [source guide](docs/RECOVERY.md). Keep asset tokens intact.
- `src/assets.csv` maps each asset path to MIME type, size and digest. Files under `src/assets` are exact decodes. The catalog is a test snapshot. Edit game data in JS.
- `originals` is the permanent evidence copy. `python3 tools/game.py extract` creates an optional new raw directory and verifies byte-identical assembly. It refuses to overwrite an existing directory. Never copy raw over src.
- The one-time JS formatting used Prettier 3.5.3 with default settings. The source sections follow top-level boundaries. CSS has line breaks after rules. No formatter runs during builds.

## Verify

`make check` builds and verifies the handoff, hashes, lossless raw extraction and ledger coverage. For `make test`, install Python Playwright with `python3 -m pip install -r requirements-test.txt` in a virtual environment and use system Chromium on PATH or `python3 -m playwright install chromium`. Tests use isolated profiles. Run without Python optimization.

`tests/browser.py` drives the unmodified pages. `tests/catalog.py` injects probe.js only into in-memory test responses. Its committed reference comes from the original. Preserve this checkpoint and branch future expected changes explicitly when mechanics diverge.

## Recover independently

1. Download the source ZIP, Git bundle, HTML, practice JSON and checksums from backups. Keep another copy off this computer. Verify with `sha256sum -c SHA256SUMS.txt` in their directory.
2. Unzip the source and enter gidd, or run `git clone Gidd-2-0.0.104-COMMIT.bundle gidd` for full history, substituting the actual commit ID. Run `make check` there and compare the built file with the downloaded HTML. The ZIP is a snapshot without .git.
3. For each new milestone, commit and tag tested changes. Run `make backup` from the clean repository. It creates backups under the commit ID, verifies the bundle, restores both archives in temporary directories, rebuilds and compares bytes. Existing directories are protected. Move each set off the workspace. Push commits and tags to origin after testing. No automatic external replication is configured.

The initial evidence tag is `evidence-0.0.92`. The development baseline tag is `recovered-0.0.92`. The restoration tags are `restored-0.0.93`, `restored-0.0.94`, `restored-0.0.95`, `restored-0.0.96`, `restored-0.0.97`, `restored-0.0.98`, `restored-0.0.99`, `restored-0.0.100`, `restored-0.0.101`, `restored-0.0.102`, `restored-0.0.103` and `restored-0.0.104`. The historical .140 target is still outstanding.
