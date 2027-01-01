# Gidd 2 · The .140 retrospective

**Keep .140 as the historical baseline. Make reliable saves the first new release.** After that, give players who reach 2,500 m a reason to follow the pipe back. A straight shaft should still count as a survey. Bosse should only write about switching off his drill to listen when he has actually done it.

[All 70 checks](REVIEW_140.csv) · [49 checkpoints](RESTORATION.md) · [Design book](GAME_DESIGN.md) · [Tagged game source](https://github.com/dopefish-lives/Gidd-2/tree/restored-0.0.140)

## Protect the current shift

**If the backpack says “Session only” then export before closing or reloading.** Open the backpack with I, choose **Export save**, and keep the JSON somewhere safe. Leave the original tab open. In a fresh browser profile, open .140, press E, skip to settlement, and use **I → Import save → Load this shift**. Check the depth, inventory, and “Autosave on this device” message. Reload the new copy to confirm it persisted. Keep the old saves and the export.

| Existing saves on one browser origin | New shift in .140 | After reload |
|---|---|---|
| .139 alone | 577 m, autosave on | 577 m |
| .138 and .139 | 577 m, session only | **2,000 m** from .139 |
| Fresh profile with the manual export | 577 m | 577 m |

In Chromium 156, the two older practice saves occupied about 5.14 MB of UTF-8 JSON together. Writing a third copy under the .140 key failed with `QuotaExceededError`. All three files individually fit the 5 MB import limit. The older slots survived. The game continued in memory, and the warning was easy to miss inside the backpack. Storage limits vary by browser, profile, and origin.

All **47 archived exports** from .96 through .140 loaded, migrated, and produced the same game state on a second load. That checks conversion. The browser test checks whether the converted shift can actually be written. A source backup cannot recover an unexported browser session.

## What the restoration established

The surviving .92 HTML is the reference wherever it speaks directly. The original .140 executable is missing. The handoff describes later behavior, and the reconstructed releases show one tested way to implement it. The [release ledger](RELEASES.csv) and [initial assessment](REBUILD_CHECKS.csv) still describe the starting point.

| Builds | Evidence in the restored game | Limit of the evidence |
|---|---|---|
| .92 | Byte-identical reassembly. The original 290 MP3s, pause WAV, and 219 voice archive entries survive. | Editable JavaScript came from the shipped bundle. The original authoring project remains lost. |
| .93–.102 | Cargo rotation, pickup, the map, beds, field recipes, and stack crafting work. A log fit the only horizontal strip at 15/24, and overflow remained recoverable after reload. | Several interface sequences need a continuous playthrough. The undated seed-return rule is missing. |
| .103–.111 | The gallery, Bellstone, Pump 04, Dispatch Yard, and the first kilometre are playable. Three seed 6 copper descents reached 1,000 m alive in 727, 825, and 879 cuts. | The wash, kiln, scales, and dispatch office lack reliable layouts, scripts, and rewards. The known lockers and yard cannot supply that evidence. |
| .112–.118 | Depth mixing, faster ladders, freight, drag building, and recovery have repeatable tests. A 300 m climb takes 18.75 s or 12.5 s with the upgrade. | The later score uses replacement recordings across 19 tracks. Exact historical arrangements are unknown. |
| .119–.134 | Story events replace the .119 timer. The receiver reaches 24 remote feeds. The surface changes, channel sounds, and train are playable. | Scene art, later audio, and some channel assignments are reconstructions. |
| .135–.137 | The 2,104 m extension, three LIVE-D stations, broken lines, and seam bonus work. | Crossing a gap and earning its case are separate questions. The proposed winch rule remains open. |
| .138–.140 | Three plants, a 2,552 m floor, the clock, the plate, and electrical warnings work. Arc hits follow .92. Nine vent renders matched its pixels. | The electrical artwork and *Live Wires* title are reconstructed. A survey can still hide unfinished discoveries. |

The [review ledger](REVIEW_140.csv) keeps the original wording and IDs. **53 covered** have direct evidence for the stated check. **12 partial** have a specific test still to run. **One mismatch** conflicts with the handoff. **Three proposals** describe candidate rules, and **one decision** belongs to the creator. The checks vary in scope, so their counts cannot measure the percentage of the lost game recovered. The checkboxes in the design book track individual release work.

## Where the book and the game differ

- **Identity and the lesson · §§02A–B.** The recovered game says “Bo” before Bea and “Bosse” afterwards. The book asks for a neutral label. In both builds, Bosse can report to Bea with the beds dry. A bucket gates the call to Nia. Keep the recovered sequence and performances. Verify the hover text and the full lesson in one uninterrupted run.
- **Seed economy · §04C.** Four irrigations of the shared beds, 45 seconds each, yielded twelve tomatoes and zero packets, including a reload after six. The book predicts two packets but gives no release for the rule. Cart finds and seeded bed recovery still work. Leave the date open. Before adopting the rule, decide how to count partial harvests and handle a full pack without duplicating a reclaimed kit.
- **Balance · §§04–05.** The starter line delivered its first product in 17 seconds unlined and 15 seconds lined across five ores and four fuels. A blocked Gold batch paid exactly once after reload. Wood supplies 80 batches in three pack cells, compared with 36 for Coal. Measure gathering time, travel, and handling before changing prices. A count of 4–15 Iron in the top 300 rows on seeds 1–50 leaves accessibility unproven. The reconstructed drink heals up to 5 HP. The original amount is unknown.

The [crafting and freight reference](CATALOG_140.md) gives all 41 tested layouts, 28 sale rates, and pneumatic travel times. A capsule takes 0.45 seconds plus one ninth of a second per edge. A busy line also has to wait for stock and space.

## Where new work should begin

### 1 · .141 recommendation — reliable saves

Use one stable store across releases with a separate schema version. Try IndexedDB with an active shift and a verified previous copy. Import older slots without modifying them. Confirm the new copy can be read before reporting success. On failure, keep the shift playable with a persistent warning, retry, and one-click export. Keep the JSON format portable.

**Release test.** Repeat the crowded-origin case. Mine a block, move water, change cargo, and earn progress. Check everything after two reloads. Also test a damaged newest save, denied storage, a failed write, and a manual round trip. Exercise both local files and a local server in supported browsers. Retain the replacement warning for practice starts. Put them in a separate slot in a later change.

### 2 · First design change — follow the pipe

From the .139 shelf export on seed 6, holding Down in .140 took **4 min 58.425 s** and 394 cuts. Bosse reached 2,500 m at column 381 with 100 HP, opened the red case, missed two rooms, and restored no lifts. The plate was at 352. The refrigeration objective vanished. The Codex already said “I stood there for a while with the drill off.” The Listen flag was still false after reload.

Keep the actual survey column, chime, and credit. Let one optional clue survive the crossing. Show the personal observation after Listen. Avoid revealing unseen rooms. Test the direct route, the service route, a return from town, both orientations, and old saves. Preserve earned records and prevent duplicate rewards.

### 3 · Test one water rule before changing puzzles

| Staged .140 route | Observed result |
|---|---|
| Pump 04, seed 6, eight Dirt | Bosse blocked most of the intended sweep. Six passes left 336 of 384 water units. Twelve opened the hatch. All eight Dirt remained. |
| Coolant lift, seeds 6 and 9 | Four nine-cell sweeps erased 288 units. A wheel cycle released the latch with the casing intact. The drawing still required collection. |
| Defrost bay | With the red case open, 0.25 s of heat followed by a full cold cycle awarded the collar drawing. |

Test a narrow ban on overwriting wet cells in **active pressure tanks**. Apply it consistently to previews, clicks, drags, and release. Preserve bucket use, pumps, drain cuts, dry bridges, ordinary lake fill, and existing rewards. These probes supplied stock and staged positions. Complete a normal route and a creative route through each site before adopting a rule.

Leave completed heat requirements, a powered clock, and winch clearance in chapter 11. Keep Synthcola, remote Verksta access, and the proposed 4 km region in chapter 12. Reopen the unidentified early rooms if a recording, screenshot, or build surfaces.

## Reproduce the findings

Use the [review checkout](https://github.com/dopefish-lives/Gidd-2/tree/review/0.0.140) and the [project setup](../../README.md). The .140 release run passed 63 scripts, including a serial retry of the receiver test. This review adds separate observations of historical behavior. A passing storage probe means it reproduced the failure and the recovery.

```sh
make check
node tests/review140.mjs
python3 tests/storage140.py
python3 tests/catalog140.py
```

The [catalogue test](../../tests/catalog140.py) compares the reference tables with the standalone game. The [simulation](../../tests/review140.mjs) used Node 24. With the original backup folders present, add `--archives` to verify the [47 named exports](../../tests/review140/exports.csv) by hash and compare their migrated states. The [browser probe](../../tests/storage140.py) used Playwright in isolated Chromium contexts with local HTML served at a single localhost origin. Direct file navigation was blocked here. No personal saves were used. The [route audit](GAME_DESIGN.md#first-kilometre-route-audit) and [checkpoint index](RESTORATION.md) link the longer runs and their limitations.
