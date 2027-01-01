# Restored .140 · Crafting and freight reference

These values come from the restored standalone game. The original .140 executable is missing. Run `python3 tests/catalog140.py` to compare this page with the game. Use `--write` to regenerate the page on the review branch.

## Crafting layouts

The connected practice shift exposes 39 layouts with the starter line installed and all plan tiers included in the test. Enabling the two refrigeration drawings adds the Impact collar and Ladder array. The checker verifies costs, footprints, and unambiguous matches across all 41 layouts. Availability still depends on the lesson, plans, equipment, and location.

Columns run A–D from left to right. Rows run 1–3 from the top. A range is a single piece spanning several cells. A multiplier is the count in one slot. The output column counts items or installations per set. Bea’s lesson uses four Wood for twelve Planks in the ordinary Planks pattern. A drink heals up to 5 HP in this reconstruction.

| Pattern | Output | Occupied cells and ingredients |
|---|---|---|
| Planks | 3 | A2–C2 Wood |
| Ladder kit | 6 | B1 Planks · C1 Planks · B2 Planks · C2 Planks · B3 Planks · C3 Planks |
| Empty bucket | 1 | A1 Scrap · C1 Scrap · B2 Scrap |
| Folding bench | 1 | A1–C1 Wood · A2 Scrap · C2 Scrap |
| Grow bed | 1 | B1 Tomato seeds · A2 Planks · B2 Scrap · C2 Planks |
| Charcoal | 2 | A1–C1 Wood · A2–C2 Wood |
| Vibration sensor | 1 | A2 Scrap · B2 Silver contacts · C2 Scrap |
| Seismic charge | 1 | A2 Clay · B2 Biomass · C2 Clay |
| Drinking water | 8 | B1 Sand · C1 Sand · B2 Gravel · C2 Water bucket |
| Salvaged ladder | 1 | B2 Scrap |
| Copper rungs | 3 | B2 Copper |
| Checkpoint | 1 | B1 Scrap · B2 Scrap |
| Ballasted checkpoint | 1 | A3 Stone · B3 Stone · C3 Stone · D3 Stone · A2 Gravel · B2 Scrap · C2 Gravel |
| Pump | 1 | A1 Scrap · B1 Copper · C1 Scrap · B2 Scrap |
| Pipe | 6 | A2 Copper · B2 Scrap · C2 Copper |
| Valve | 2 | B1 Scrap · B2 Copper |
| Iron brace | 1 | B1 Planks · B2–B3 Iron ingot |
| Brick wall | 4 | B2 Brick · C2 Brick |
| Framed window | 2 | A2 Glass · B2 Scrap · C2 Glass |
| Mine lantern | 1 | B1 Copper · B2 Glass |
| Brick hearth | 1 | A1 Brick · B1 Brick · C1 Brick · A2 Brick · A3 Paver · C2 Brick · C3 Paver · B2 Glass |
| Paved walkway | 4 | A2 Paver · B2 Scrap · C2 Paver |
| Wooden shelf | 4 | A2 Planks · B2 Planks · C2 Planks |
| Glass tube | 8 | A2 Copper · B2 Glass |
| Pneumatic terminal | 1 | A2 Scrap · C2 Scrap · B2 Glass · B3 Copper |
| Survey lens | 1 | A2 Glass · B2 Copper · C2 Glass |
| Firebrick lining | 1 | A1 Brick · A2 Brick · C1 Brick · C2 Brick · B3 Brick · B2 Scrap |
| Impact collar | 1 | A2 Ceramic sleeve · B2 Rubber seal · C2 Ceramic sleeve |
| Ladder array | 1 | A1–A2 Ladder kit × 2 · C1–C2 Ladder kit × 2 · B2 Copper coil |
| Ladder counterweight | 1 | A1 Scrap · C1 Scrap · B1 Paver · B2 Paver · B3 Paver |
| Wolfram tip | 1 | A1–B1 Wolfram plate · A2 Scrap · B2 Silver contacts · A3–B3 Wolfram plate |
| Steel drill bit | 1 | A1–B1 Iron ingot · A2 Coal · B2 Scrap · A3–B3 Iron ingot |
| Copper drill | 1 | B1–C1 Copper ingot · B2–C2 Copper ingot · B3–C3 Copper ingot |
| Drill motor I | 1 | B2 Scrap · C2 Scrap |
| Drill motor II | 1 | B1–B2 Wolfram plate · B3 Copper coil |
| Cargo harness I | 1 | A1 Scrap · A2 Scrap · D1 Scrap · D2 Scrap |
| Cargo harness II | 1 | A1 Scrap · A2 Scrap · A3 Scrap · D1 Scrap · D2 Scrap · D3 Scrap · B1–C1 Copper ingot · B3–C3 Copper ingot |
| Geological scanner | 1 | A1 Scrap · C1 Scrap · B2–B3 Copper ingot |
| Hydraulic legs | 1 | B1 Scrap · A3 Scrap · D3 Scrap · B2–C2 Copper ingot |
| Heat baffle | 1 | B1–C1 Wolfram plate · B2 Rubber seal · B3–C3 Wolfram plate |
| Insulated harness | 1 | A2 Copper coil · B2 Ceramic sleeve · C2 Copper coil |

## Freight rates

The 28 base rates exclude delivery bonuses. Sell complete lots only. Raw Sand, Clay, and Gravel are absent from this sale list. Glass, Brick, and Paver have their own prices.

| Item | Units per lot | ¤ per lot | Stack limit | Width × height |
|---|---|---|---|---|
| Azurite | 1 | 42 | 1 | 2 × 2 |
| Biomass | 1 | 5 | 8 | 1 × 1 |
| Brick | 1 | 9 | 12 | 1 × 1 |
| Ceramic sleeve | 1 | 128 | 4 | 1 × 1 |
| Charcoal | 1 | 3 | 6 | 1 × 1 |
| Coal | 1 | 4 | 12 | 1 × 1 |
| Coil shell | 1 | 36 | 3 | 1 × 1 |
| Copper | 1 | 12 | 4 | 1 × 1 |
| Copper coil | 1 | 62 | 4 | 1 × 1 |
| Copper ingot | 1 | 34 | 3 | 2 × 1 |
| Dirt | 10 | 1 | 400 | 1 × 1 |
| Fluorite | 1 | 105 | 2 | 2 × 2 |
| Glass | 1 | 10 | 12 | 1 × 1 |
| Gold | 1 | 60 | 2 | 2 × 1 |
| Gold ingot | 1 | 80 | 3 | 2 × 1 |
| Iron | 1 | 9 | 4 | 1 × 1 |
| Iron ingot | 1 | 26 | 3 | 2 × 1 |
| Malachite | 1 | 46 | 4 | 1 × 1 |
| Paver | 1 | 8 | 12 | 1 × 1 |
| Rubber seal | 1 | 44 | 6 | 1 × 1 |
| Scrap | 1 | 8 | 20 | 1 × 1 |
| Silver | 1 | 23 | 3 | 1 × 1 |
| Silver contacts | 1 | 56 | 4 | 1 × 1 |
| Sulphur | 1 | 24 | 6 | 1 × 1 |
| Tomato | 1 | 8 | 6 | 1 × 1 |
| Wolfram | 1 | 65 | 3 | 2 × 1 |
| Wolfram plate | 1 | 82 | 4 | 2 × 1 |
| Wood | 1 | 4 | 80 | 3 × 1 |

## Tube timing

A capsule takes `0.45 + edges / 9` seconds before tick rounding. Nine edges take 1.45 seconds, and 90 take 10.45 seconds. The warehouse sets a 0.25 s retry timer for linked automatic transfers. Actual throughput also depends on stack size, reservations, route length, and the receiving inventory. See [the warehouse code](../../src/05-construction-warehouse.js) and [the route tests](../../tests/routes116.js).
