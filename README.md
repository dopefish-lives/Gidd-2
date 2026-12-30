# Gidd 2 · Short Rations

Restored v0.0.100 · [Release notes](docs/GameDesign/GAME_DESIGN.md#restored-v00100--craft-by-shape) · [GitHub](https://github.com/dopefish-lives/Gidd-2) · [Assessment and restoration plan](docs/RECOVERY.md) · [Living design book](docs/GameDesign/GAME_DESIGN.md) · [Catalog](docs/catalog-92.json)

## Play and edit

Run `python3 tools/game.py build` from this directory with Python 3.10+ and open `dist/Gidd-2-0.0.100.html` in a browser. For local development run `python3 -m http.server 8092 --bind 127.0.0.1 --directory dist` and visit [the game](http://127.0.0.1:8092/Gidd-2-0.0.100.html). Rebuild and reload after edits. No dependencies or network needed for the build.

E begins and advances. A/D move, S digs, W climbs, Space jumps. Tab opens the backpack, G the unlocked map, P the pause menu, C the Codex and M toggles sound. Play through the landing to hear the opening performances. Skip to settlement bypasses the opening.

Once the chart unlocks, use Pause → Map. Escape returns to Pause. Opening the map from gameplay with G returns you directly to play when closed. Drag or use arrow keys to pan. Zoom with the wheel, pinch or +/−. Select a location or pixel marker to focus it. Center returns to your character.

After the greenhouse lesson, equip a bucket (default slot 5). Left-click water to scoop, open air to pour or a dry starter bed to water all three. Wait 45 seconds, select Hand with Escape or the hotbar and left-click a ripe bed within five blocks.

**Keep personal saves separate.** Use a fresh browser profile or unused local origin. Tab → Export save downloads JSON. Import a copy through Import save and confirm Load this shift. Within the pack, R rotates a hovered or held stack. Outside the pack, R offers destructive playtest starts. Export first. Versions .99 and .100 share `gidd-2/restored/connected-45-iron`. If empty, it reads the .97/.98 slot ending in `-coal`, then the older restored slot without a suffix. Earlier saves stay intact. Use .99 and .100 exports only in builds that understand iron. Achievements and voice preferences still share the original keys on the same origin. Neither backup format captures browser storage.

## Try Craft by Shape

In a fresh profile, press E, skip to settlement and use Tab → Import save → `Gidd-2-0.0.100-practice.json` → Load this shift. Importing replaces the active .99/.100 shift. The file ships with the release and `make test` regenerates it.

Press E at the folding bench. Drag an ingredient onto the grid or click its stack and then the destination. Try these shapes anywhere in the 4 × 3 grid. The output changes as you place items. Click Craft to spend the ingredients.

| Place | Result |
|---|---|
| One scrap | One ladder kit |
| Two scrap vertically | One checkpoint |
| Two scrap with a gap, then one below the gap | One empty bucket |
| Copper with glass on its right | Eight glass tubes |
| Copper with glass below | One mine lantern |
| One horizontal log | Three planks |
| One vertical log | Four wooden shelves |

Press R over a log to rotate it. Click a placed item with no stack selected to take it back. Reset clears the pattern. Select a recipe for a ghost guide or choose Free grid to start over. Away from the bench, use Tab → Field crafting → Free grid for portable recipes.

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
2. Unzip the source and enter gidd, or run `git clone Gidd-2-0.0.100-COMMIT.bundle gidd` for full history, substituting the actual commit ID. Run `make check` there and compare the built file with the downloaded HTML. The ZIP is a snapshot without .git.
3. For each new milestone, commit and tag tested changes. Run `make backup` from the clean repository. It creates backups under the commit ID, verifies the bundle, restores both archives in temporary directories, rebuilds and compares bytes. Existing directories are protected. Move each set off the workspace. Push commits and tags to origin after testing. No automatic external replication is configured.

The initial evidence tag is `evidence-0.0.92`. The development baseline tag is `recovered-0.0.92`. The restoration tags are `restored-0.0.93`, `restored-0.0.94`, `restored-0.0.95`, `restored-0.0.96`, `restored-0.0.97`, `restored-0.0.98`, `restored-0.0.99` and `restored-0.0.100`. The historical .140 target is still outstanding.
