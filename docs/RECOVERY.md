# Gidd 2 · Recovery and gap report

Read the [.140 retrospective](GameDesign/RETROSPECTIVE_140.md) for the final comparison, [all 70 checks](GameDesign/REVIEW_140.csv), and the [tested recovery steps for a session-only save](GameDesign/RETROSPECTIVE_140.md#protect-the-current-shift). The original assessment below compares .92 with the target.

## Checkpoint at v0.0.140

The [checkpoint index](GameDesign/RESTORATION.md) covers the editable .92 baseline and all 48 release steps through [Live Wires](GameDesign/GAME_DESIGN.md#restored-v00140--live-wires). It links the notes, Git tags, and tests for each step. The original comparison tables below describe what survived **at .92**. The design book records the work since then.

The .140 reconstruction retains the .92 electrical rules and redraws the signs, warnings, and discharge. The 577 m room, three direct copper routes, dispatch records, freight payments, and Bellstone seal have reproducible checks. The precise warning artwork and the original wash, kiln, scales, and dispatch office puzzles remain unverified. Keep the later puzzle proposals and lore separate. Compare any newly recovered executable with this tag before revising the historical record.

## Original assessment · v0.0.92 against v0.0.140

The surviving game is self-contained and editable. Keep its rendering, simulation, performances, timing, item IDs and save paths as the reference. No feature changes were made. There is no surviving .140 executable here to establish exact final parity.

[Release comparison](GameDesign/RELEASES.csv) · [Acceptance evidence](GameDesign/REBUILD_CHECKS.csv) · [Design](GameDesign/GAME_DESIGN.md) · [Runtime catalog](catalog-92.json) · [Media hashes](../src/assets.csv) · [Build and restore](../README.md)

## What survived

| Evidence | Result |
|---|---|
| Gidd-2-0.0.92.html | 10,265,941 bytes. The title and version in the interface match. Exact SHA-256 in [SHA256SUMS](../SHA256SUMS). |
| Gidd-2-Design-Handoff.zip | 655,912 bytes. All 14 listed members verified. Original Markdown and CSVs remain intact in the archive and first commit. |
| Code | One inline module of 9,954,193 bytes including audio, one stylesheet of 281,032 bytes including fonts, 30,716 remaining bytes of shell including tags. The module retains classes, method names, dialogue, tables, procedures and debug starts. No sourceMappingURL, sourcesContent or external script. Original TS boundaries, identifiers, types, comments, build environment and historical tests cannot be recovered exactly. |
| Sound | 290 MP3s totaling 6,655,534 decoded-file bytes. 99 in audio/arrival and 191 in voice. Two lookups share 46 paths. One 402,476-byte WAV named pause.wav during recovery. All 291 decode in Chromium. Web Audio also synthesizes effects. No later biome score, separate masters or off-build reserve takes found. |
| Archive | 219 entries across Bosse 138, Bea 44, Live-D 16, Nia 12 and Mos 9. Bosse already has 123 reaction/legacy entries plus 15 scripted. See catalog for cue numbers, file stems, display labels and conditions. Archive entries are a subset of game sound. |
| Art | Canvas drawing routines, embedded shape and color data, inline SVG and CSS survive. No standalone image data URLs, external sprite atlas or editable master layers found. Keep the routines and pixel coordinates together. |
| Fonts | VT323 400, Barlow Condensed 600 and 800 italic, IBM Plex Mono 500. Four WOFF2 files total 78,928 bytes and four WOFF files total 62,336. Embedded notices retained. |
| Dependencies | 299 unique binary payloads. No external runtime assets observed. Empty data favicon, license links and a dormant module-preload fetch helper are present. Browser tests reject additional requests. |
| Data | The catalog contains 44 cargo records including stack geometry and prices, terrain metadata, 10 supply entries, 8 construction recipes, fittings, plan tiers, hazards tested through probes, reaction metadata and seed 6 room anchors. Layouts and branches still live in JS. No player saves supplied. |

## Confidence and coverage

| Comparison | Present | Partial | Absent | Unknown |
|---|---:|---:|---:|---:|
| 49 release rows including .92 | 1 | 16 | 32 | 0 |
| 70 checklist rows | 7 | 27 | 29 | 7 |

These classify .92 against each row, not completion percentages or historical QA results. Present means direct implementation evidence for the central behavior. Partial means an older variant, part of a combined check or a missing integration. Absent means the relevant subsystem or path is missing. Unknown covers insufficient evidence, deferred review or out-of-scope proposals. A release can be absent while the exact later tuning remains unknown. .119 was superseded. Chapter 11 proposal rows are excluded from release scope. Numbers like 08 in CSV findings refer to source file prefixes, not design chapters.

**Exercised in Chromium.** The original and rebuilt pages received local HTML bytes in separate offline contexts. The managed browser blocked file navigation, so tests fulfilled localhost requests from disk in memory. At 1280 × 720 the main canvas was 672 × 378. E opened the promotion, E revealed its text, Skip reached the settlement and Tab opened the pack. An exported JSON save went original → development → original through the real import confirmation. Each leg compared seed, stock including placement, slots, stage, credits, levels, HP and beds. Parsed stylesheet rules matched. This covers neither a full campaign nor every animation, sound mix, device or legacy save.

**Exercised with test-only hooks.** Original and development catalog snapshots match. Seed 6 generates 12 facilities in 480 columns and round-trips the seed. Tested mast costs and duplicate salvage, 24/24 capacity rejection and successful retry, penetration and toughness gates, arc obstruction, furnace durations and media decoding. The capacity test calls the inventory transaction directly. Recipe UI and mixed warehouse reservations remain separate checks.

**Build fidelity.** The raw extraction reassembles exactly, including embedded data. The editable build formats the script, divides it into ordered sections and separates CSS rules. Its bytes differ. A one-time Acorn 8 parse comparison of the formatted and raw placeholder scripts matched after omitting offsets and raw spellings. Committed tests compare assets, browser behavior and data. A fresh backup must reproduce the editable HTML byte for byte.

## Where to work

| src prefix | Entry points and evidence |
|---|---|
| 00–03 | Si movement, NI hit calculation, $q inventory, CC cargo, kg layers, cQ hazards, ZE facilities, fV opening, KC pooled stock and SB hotbar |
| 04–07 | lB production and ports, Vw warehouse, YM construction, Cg water, GM connected world, PB building recipes, OM field recipes, nV plans |
| 08–09 | NA extends ti. landing, radioStart, copperStart, facilityStart, shelfStart, yardStart, deepStart, wreckStart, blueprintStart, partsStart, companyStart, serialize and restore. Codex and story records follow. |
| 10–13 | Pixel drawing and item art, arrival sounds, tooltips, reactions, archive, statistics and voice playback |
| 14–18 | Cargo, shop, recipe and factory UI, panels and transfers, scene rendering, audio, browser input, autosave and frame loop |

## What changes between .92 and .140

| Domain | Keep from the build | Historical work remaining |
|---|---|---|
| Opening | Bo → Bosse threshold, promotion and Kiruna tally, STUGA, mast, Bea, Nia, radio and tutorial | Resolve neutral tooltip intent separately. Verify early handoffs, one-row protection and later nonblocking guidance. |
| Inventory and building | Rotatable footprints, auto continuation, 8 bindings, purchased plans, G chart, single placement and reclaim | Floating stack and quest log, interactive map and pause return, new caps, Tab cycle, ladder freight and run validation |
| Crafting and food | Ghost outlines, right-click one, source tracking, seismic charges, filters, group beds and 30 HP tomato | Shape inference, residual batches, full output checks, conserved bucket transfers, independent beds, Hand harvest and drinks |
| Industry and exploration | Working Verksta, shelf network, crushing, gold exception, facilities, Finn, surveys, heat and arcs, ordinary wolfram and plates | Coal and iron workings, steel, concealed ruins, longer recycling, animal, braces, pumping, silver sensor, Dispatch Yard, lower seams and tip |
| Sound and scenery | Original lake, foley, bird clip, dialogue, archive and pause loop | Score, environmental calls, staged broadcast failure, worksite, reactions, receiver and 24 remote programs. Later artwork and audio assignments are uncertain. |
| Deep mine | Rolling geology, 704 m seal, liquid cells and hazard timing | All three extensions, crossing credit, stations, side routes, ice, compressors, parcel, clock and physical end plate |
| .140 | Existing arc math and violet-white discharge | Warning art and remaining first-kilometre work. A LIVE-A dispatch room is distinct from the loader yard and the later office audit. Wash, kiln, scales and office layouts remain unresolved. |

## Staged restoration plan

Each stage ends with a playable standalone, test evidence, a design and CSV update, a tagged commit and an independently restored backup. Use separate recovery tags until verified. Preserve .92 as a comparison target.

1. **Opening and cargo, .93–.96.** Record full tutorial and practice saves first. Replay hovering, mast, lesson, call and reload. Build modal-safe drag, quests and chart navigation. Test every bucket transfer for eight-unit conservation, one packet per bed and independent timers. Keep the interim harvest input until .98.
2. **Materials and crafting, .97–.102.** Add workings, coal, iron and steel. Change harvest and stacks. Make shape matching independent of selection. Check ambiguous patterns, 4/2/3 plank leftovers, cancellations from two sources, full-pack rungs, returns and output stalls.
3. **First kilometre, .103–.111.** Restore the final Bellstone behavior and adoption, roof supports, Pump 04, silver, sensor and loader. Extend at 704 to 1,304 m. Test seed 6, alternate routes, reload during excavation, survey in both orders, 1 km away from the sign, core payout and unchanged motor rate. Restore shallow routing and Dirt pricing.
4. **Traversal and score, .112–.118.** Separate mixer behavior from any missing recordings. Verify 5/9 m hysteresis, voice ducking, pause and mute. Measure 300 m climbs at 18.75/12.5 seconds. Check parallel shafts, capsule continuity, blocked runs and material conservation.
5. **Surface story, .119–.134.** Use story milestones from .120 onward. Test both filings together, either Finn outcome, reduced motion and saves mid-collapse. Restore tree, ash, wildlife, audio and conversations. Then test inspection, salvage, lift receiver and channels 13, Mill and 18. Track any replacement art or sound explicitly.
6. **Return works, .135–.137.** Extend from 1,304 to 2,104 m on an isolated generation pass. Test three stations, actual crossing column, independent cases, both orientations and hanging gravel. Check the seed 7 seam fixture for 7 copper and 40 strikes. Verify pinned patterns, fuel and 0471 slip.
7. **Refrigeration, .138–.139.** Extend to 2,552 m. Test thaw and freeze mass, occupancy, wheel reversal, named stops, DRAIN/ORE/SINK and parcel release. Keep 2,500 m credit, listen, punch and plan flags independent. Replay straight, guided and creative routes on pristine and modified worlds.
8. **Historical .140 pass.** Capture arc phases at 577 m with platform and cover. Change visual cues independently of damage. Reconcile early rooms against any recovered footage, builds or scripts. Document approximations and leave missing evidence open before claiming fidelity.

**Save gate for every extension.** Preserve format 1, build 45, inventory version 2 and the gidd-2/connected-45 reference slot for comparison. Use separate development storage. Import copies, validate before writing, migrate twice and compare player edits, stock, water, ladders, unlocked plans and room flags. Test the 420 m legacy path when fixtures exist. Check complete footprints and record skips. Benchmark the existing 5,000,000-byte import limit and browser storage before large worlds.

**Outside the target.** Leave the ZIP’s puzzle-work staging code unapplied. No wet-fill exception, mandatory heat for the clock, extra defrost prerequisite or winch lane restriction. No Synthcola scene, quantum workshop or 4 km content. Historical creative routes remain valid comparison cases.
