# Gidd 2 · Short Rations

Restored v0.0.102 · [Release notes](docs/GameDesign/GAME_DESIGN.md#restored-v00102--craft-from-stacks) · [GitHub](https://github.com/dopefish-lives/Gidd-2) · [Assessment and restoration plan](docs/RECOVERY.md) · [Living design book](docs/GameDesign/GAME_DESIGN.md) · [Catalog](docs/catalog-92.json)

## Play and edit

Run `python3 tools/game.py build` from this directory with Python 3.10+ and open `dist/Gidd-2-0.0.102.html` in a browser. For local development run `python3 -m http.server 8092 --bind 127.0.0.1 --directory dist` and visit [the game](http://127.0.0.1:8092/Gidd-2-0.0.102.html). Rebuild and reload after edits. No dependencies or network needed for the build.

E begins and advances. A/D move, S digs, W climbs, Space jumps. Tab cycles through backpack, field crafting and play after Bea’s lesson. G opens the unlocked map, P the pause menu, C the Codex and M toggles sound. Play through the landing to hear the opening performances. Skip to settlement bypasses the opening.

Once the chart unlocks, use Pause → Map. Escape returns to Pause. Opening the map from gameplay with G returns you directly to play when closed. Drag or use arrow keys to pan. Zoom with the wheel, pinch or +/−. Select a location or pixel marker to focus it. Center returns to your character.

After the greenhouse lesson, equip a bucket (default slot 5). Left-click water to scoop, open air to pour or a dry starter bed to water all three. Wait 45 seconds, select Hand with Escape or the hotbar and left-click a ripe bed within five blocks.

**Keep personal saves separate.** Use a fresh browser profile or unused local origin. Tab → Export save downloads JSON. Import a copy through Import save and confirm Load this shift. Within the pack, R rotates a hovered or held stack. Outside the pack, R offers destructive playtest starts. Export first. Versions .101 and .102 share `gidd-2/restored/connected-45-supplies`. When empty it reads the .99/.100 slot ending in `-iron`, then the .97/.98 slot ending in `-coal`, then the earlier restored slot without a suffix. Earlier saves stay intact. Larger stacks can exceed old save limits. Use .101 and .102 exports only in .101 or later. Achievements and voice preferences still share the original keys on the same origin. Neither backup format captures browser storage.

## Try Craft from Stacks

In a fresh profile, press E, skip to settlement and use Tab → Import save → `Gidd-2-0.0.102-practice.json` → Load this shift. Importing replaces the active .101/.102 shift. The file ships with the release and `make test` regenerates it.

1. Press E at the folding bench. Select Wooden shelf for a guide or use the free grid. Drag the first three plank stacks (4, 2 and 3) into a horizontal row.
2. Click **Craft ×8**. Eight new shelves join the two in your pack. Two planks remain on the left and one on the right.
3. Select the last three-plank stack. Right-click the middle twice and the right once. Each position now holds two planks. Craft eight more shelves or click Reset to return the unused planks.
4. Close the bench. Press Tab twice and choose Free grid. Drop all three copper ore in any cell to make nine ladder kits.

Drag or select and click to place a stack. Shift-drag or Shift-click to place one. Right-click an unheld stack to split it. Click a placed stack with nothing selected to undo that placement.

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
2. Unzip the source and enter gidd, or run `git clone Gidd-2-0.0.102-COMMIT.bundle gidd` for full history, substituting the actual commit ID. Run `make check` there and compare the built file with the downloaded HTML. The ZIP is a snapshot without .git.
3. For each new milestone, commit and tag tested changes. Run `make backup` from the clean repository. It creates backups under the commit ID, verifies the bundle, restores both archives in temporary directories, rebuilds and compares bytes. Existing directories are protected. Move each set off the workspace. Push commits and tags to origin after testing. No automatic external replication is configured.

The initial evidence tag is `evidence-0.0.92`. The development baseline tag is `recovered-0.0.92`. The restoration tags are `restored-0.0.93`, `restored-0.0.94`, `restored-0.0.95`, `restored-0.0.96`, `restored-0.0.97`, `restored-0.0.98`, `restored-0.0.99`, `restored-0.0.100`, `restored-0.0.101` and `restored-0.0.102`. The historical .140 target is still outstanding.
