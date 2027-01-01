# Gidd 2 · Short Rations

**Game design and reconstruction reference**  
Mellanland · From the v0.0.92 fallback to the v0.0.140 target · Includes spoilers

[Read the .140 retrospective](RETROSPECTIVE_140.md) · [Review all 70 handoff checks](REVIEW_140.csv) · [Recover a session-only shift](RETROSPECTIVE_140.md#protect-the-current-shift)

The review compares the original handoff with the tagged game. Checkboxes track work on individual releases. The recommendations for new development remain separate from the historical record.

## Restored v0.0.140 · Live Wires

Bosse has twenty-four planks, thirty-seven blocks of Dirt, and a dangerous opportunity to learn the difference.

[Watch the 24-second run with sound](captures-140/LiveWires.mp4) · [Compare the two arcs](captures-140/Idle.png) · [See the hit](captures-140/Hit.png) · [Browse all 49 checkpoints](RESTORATION.md)

[![Bosse shelters behind one block of Dirt as the arc stops three squares from the plate.](captures-140/ThreeCells.png)](captures-140/LiveWires.mp4)

**Try the room.** Export first. Playtest starts replace the current shift. After the landing or Skip to settlement, press R and choose **Start at the arc nodes**. The .140 practice JSON gives the same start on seed 6. Stay on the ladder in Norrsken Deep at 577 m. The lower node points at Bosse’s head. From the ladder he can watch both cycles safely.

| On the lower line | Amber warning | Violet discharge |
|---|---|---|
| Leave it open | [Six square marks](captures-140/Warning.png) | [Six blocks right](captures-140/Discharge.png) |
| Use 3 to place a platform in square four | [Six marks, including the plank](captures-140/Platform.png) | [All six remain dangerous](captures-140/PlatformLive.png) |
| Right-click to reclaim the plank and use 1 to put Dirt there | [Three marks](captures-140/Cover.png) | [Stops at the Dirt](captures-140/CoverLive.png) |

Square four is four blocks left of the ladder and two rows above the floor. Remove the Dirt and step into the [warning](captures-140/InLane.png) to see the danger message. To get through unharmed, wait out the flash, switch to Hand with Escape, and hold A to drill out the source. The upper node keeps working. Fluorite lies under the return walk.

### What the plate tells you

The lower node is at column 392, row 587. The upper node is at 403, 585. The game counts the twelve sky rows when it computes the offset. The lower arc crosses columns 393–398 and the upper one crosses 404–409. Both use the surviving .92 calculation in `src/01-geology.js`.

| Phase within one 3.8 s cycle | Duration | Visible cue |
|---|---|---|
| 0 to below 0.56 | 2.128 s | Yellow lightning plate, ceramic ribs, and a small contact light |
| 0.56 to below 0.81 | 0.950 s | Amber brackets and a bolt on each threatened cell |
| 0.81 to below 1 | 0.722 s | A branching violet-white spark across precisely those cells |

The offset is `(time / 3.8 + x × 0.387 + y × 0.173) mod 1`. Both art and collision use the same reach calculation. The arc stops before solid rock, passes through platforms, and disappears when mined. Motion reduction holds the marks and branches still within each phase. A hit costs 36 HP, or 18 with arc protection. Heat vents still fire upward up to four cells every 4.6 seconds for 26 HP, or 13 with heat protection.

**Historical evidence.** The .92 emitter and collision routines match the surviving source after formatting differences are removed. The handoff names the three phases, signs, insulators, colours, and 577 m fixture. The precise pixels, charge sweep, reduced-motion treatment, seed choice, and title *Live Wires* are restoration choices. The room uses the earlier deep practice cavern. No recorded .140 build or original artwork for the revision survives here.

### First-kilometre route audit

The audit names three shafts on seed 6. Start a fresh connected world, skip the introduction, fit only the copper bit, place Bosse on the first solid cell in each column, and hold Down. Start each run from the same save. All three reached the survey at the starting column without a death. These are measurements of this restoration at 120 ticks per second. They exclude travel to the starting point.

| Column | Ticks | Elapsed | Blocks cut | HP at 1,000 m |
|---|---|---|---|---|
| 274 | 111,968 | 15 min 33.07 s | 727 | 74 |
| 471 | 120,546 | 16 min 44.55 s | 825 | 74 |
| 477 | 121,726 | 16 min 54.38 s | 879 | 100 |

Run `node tests/shafts140.mjs` for the full descents. The regular browser suite checks copper penetration along those shafts. No new wall, required detour, or balancing pass has been added.

**What a crossing pays.** In the existing Dispatch Yard at 639 m on seed 6, jumping off one tick before arrival and walking to the office still lets Bosse copy the archive. Staying aboard earns the departure-board record as well. Reload preserves the difference. Neither crossing settles the recorder or sells freight. In the test, the lift pays 95 ¤ for the recorder. Freight pays 1 ¤ for ten of the eleven Dirt. Separately, even a wolfram bit cannot tunnel around the closed Bellstone seal.

**What remains unknown.** The handoff says the wash, kiln, scales, and dispatch office allowed creative solutions. It does not give enough information to place those rooms, reproduce their scripts, or assign rewards. The LIVE-A Dispatch rooms at 119, 185, and 266 m on seed 6 and the LIVE-B yard are identifiable older content. Their existence cannot establish the layout of the later puzzle. Keep this gap open until stronger evidence turns up. The puzzle proposals in chapter 11 and the provisional Synthcola scene remain outside the historical target.

### Save and replay checks

- The build 45 slot ends in `-wires`. When empty it reads `-clockin` first. The .139 ice shelf export retained all 2,566 terrain rows, the water, the network, the player, and the original slot. The .140 practice file starts at time zero with 100 HP. Dirt placed across the arc survives a reload.
- The old practice generator could cut through a pump hatch or entomb water in a new floor. When necessary, the connected practice shaft now moves aside to miss lockers and Pump 04. Newly solid practice cells clear displaced water. Seeds 3 and 12 reload with all 48 buckets in the sealed tank. Across seeds 1–50, both the 437 m vent start and the 577 m arc start reloaded with their water intact in all 100 trials. Ten arc starts moved. Seed 6 retains the original ladder at column 400. Ordinary mine generation is unchanged.
- `tests/wires140.py` compares nine vent renders with the original .92 pixels. It also checks every reach from zero through six, partial views, reduced motion, damage, immunity, protection, the critical display at 36 HP, the close call at 20 HP, town healing, Statistics, and lost-pack priority and recovery after reload.
- All 63 scripts in the Makefile passed on the same HTML. The .122 receiver test timed out waiting for the lift button during a parallel run and passed on its own with the same test and game files. Managed Chromium blocked direct file navigation, so the browser checks used filtered localhost connections.
- The film follows one continuous 2,880-tick run. The controller places three planks, takes a 36 HP hit, recovers the planks, puts up Dirt, eats two tomatoes, recovers the Dirt, drills out the source, and collects one fluorite at 579 m. The game supplies the effects and *A Sky Underground* (`aurora`). Camera moves, captions, and the enlarged health display belong to the film. The stills in the comparison table come from the unmodified game.

## Restored v0.0.139 · Clock In

Bosse punches in. Four men behind glass get the same employee number.

[Watch the 24-second tour with sound](captures-139/ClockIn.mp4) · [Five cards](captures-139/FiveCards.png) · [The third knock](captures-139/Knock3.png) · [Two discoveries on the map](captures-139/MapPlate.png)

**Try the clock first.** Export your shift before using R. Press E at the title, skip to settlement, and choose R → **Start at the personnel clock**. Stand on the floor and press E, or click with Hand. The second hand stops. Bosse gets a gold **0471**. A rack slides across the sign. Starting with the nearest press, the four workers open their eyes and print red **0471** cards at 1.8, 2.7, 3.6, and 4.5 seconds. The sound travels across the room. At seven seconds the cards stay up and **Punch again** becomes available. The next visit to the town lift triggers one extra stamp. A replay never earns a second one.

**Follow the pipe.** Dig through the striped hatch under Bosse and descend the ladder. Crossing 2,500 m anywhere still chimes, saves the actual column, and closes the refrigeration objective. On seed 6 the ladder reaches column 348. Walk right to the brass plate in column 352. Press E or click with Hand to listen. The pipe answers at 0.8, 1.24, and 2.5 seconds. At 3.2 seconds G gains a separate **Blind flange** entry. **Listen again** repeats the knocks and keeps the original survey. R → **Start at the end plate** begins with just the survey recorded.

### The fork and the two ore galleries

The practice JSON and R → **Start at the ice shelf** both start on seed 6 at 2,000 m. Jump the gap or bridge it with eight planks. Go ten blocks east to the blue pipe. Hold S until the first reinforced floor. For the shorter start, use R → **Start at DRAIN**.

| Depth | Route on seed 6 |
|---|---|
| [DRAIN](captures-139/DrainFace.png) · 2,052 m | Keep drilling down or follow the amber collars twelve blocks east. Stand on the [three-wide cap](captures-139/Cap.png) until it cracks or drill it. |
| [RETURN](captures-139/Return.png) · 2,098 m | Fall 46 m past six malachite blocks and six fluorite blocks. Walk left to the original pipe and cut the casing. Let go of S as you land in Defrost bay at 2,136 m. The reinforced floor gives you time to stop. |
| [ORE](captures-139/Ore.png) · 2,200 m | Look up. A hoist carries ten fluorite blocks in two rows, nine and ten blocks above the path. |
| [SINK](captures-139/Sink.png) · 2,350 m | Break through the ice and follow the stepped deposits nine blocks down. The main passage continues to Personnel storage. |

**Timed descent.** The timed replay used the saved .138 practice shift and default movement settings. Timing began at the pipe and ended on the floor of Defrost bay. The .138 approach took 63.09 seconds and 77 cuts. Taking DRAIN and drilling the cap took 29.30 seconds and 25 cuts, close to the recorded 29 seconds. Letting it break under Bosse took 30.11 seconds and 24 cuts. Both runs ended at 100 HP. The initial walk across the bridge adds 1.52 seconds.

Two further runs started on the shelf, took DRAIN, punched in, and listened through the last knock. The route that commissioned all three lifts took 98.22 seconds and 28 cuts. Jumping from the pool lip, cutting through the case, and clearing the ice door without running any compressor took 81.88 seconds and 29 cuts. Each run ended at 100 HP with 36 buckets in the upper tank and the parcel still locked. The jump earned twelve ladder kits. These are measurements of the reconstruction at 120 ticks per second.

### The maintenance parcel

1. At [Coolant lift](captures-139/Tank.png) on seed 6, run the wheel for six seconds to commission the stop. Make sure the landing stays clear. The first cycle freezes a bridge. Cross to the steel case for twelve ladder kits if you need them. Return to the wheel and thaw the cap. Ice still counts toward pressure.
2. Drop into the tank at the flashing grate. Hold S through one malachite block and one casing. Casing takes six hits and needs 30 penetration. [Ride the water down](captures-139/Drainage.png) into the catch basin 22 m below the wheel. The gauge starts at 36 buckets. Release requires a commissioned lift, no ice, and no water the bucket can collect. Isolated films are harmless. Refilling never relocks the parcel.
3. Jump twice toward the left on this seed to reach the dry landing. Build [eight rungs to the parcel](captures-139/Parcel.png) or dig another approach. Press E or use Hand within reach, even on a rung. The drawing goes into the shift record. The compressor also freezes and thaws the lower basin.

The drain test tracked all 288 water units through the grate, the lower freeze, and the thaw. It left clear spaces for Bosse, a ladder, a tube, and a cargo drop. On the two-cut route Bosse reached the dry landing at 100 HP.

### Drawings and fittings

After building Verksta, take either recovered drawing to a bench. The pack lists each outstanding installation. A fitted upgrade survives reload and cannot be issued again.

| Drawing | How to recover it | Restored recipe and effect |
|---|---|---|
| Impact collar | Open the red case at Defrost bay and complete a cold cycle. The case still awards four charges. | Two ceramic sleeves and one rubber seal. The collar halves impact damage. Impact damage is off by default. |
| Ladder array | Collect the released maintenance parcel in Coolant lift. | Four ladder kits and one copper coil add 8 blocks/s in both directions. Normal climbing goes from 16 to 24 blocks/s. With the counterweight, it goes from 24 to 32. |

**Evidence and choices.** The handoff describes the fork, the tank, the press sequence, and the timing of the answers. Its surviving puzzle edits give the earlier cold-cycle and punch rules. The recipes, effects, exact room details, pixel art, and effect sounds are reconstructed. The grate has a slight pitch so the water simulation can drain the last connected puddles. The plate sits 4½ tiles from the left edge of the final ladder. The middle knock uses the nearest simulation tick, 149. The Expedition text stays paired as in .138. With the later unlock mapping uncertain, commissioning still unlocks the three plant entries, punching also unlocks *Clock in*, and the first survey still unlocks *End of the line*.

The clock works without heat. A short heat cycle reversed to cold still qualifies for the collar once the case is open. The proposed heat requirements, wet-cell placement restriction, and winch changes remain in chapter 11. The .140 first-kilometre work and future lore remain separate.

### Saves and verification

The new `-clockin` slot reads `-frost` first when empty and leaves it intact. On migration, each proposed gallery, the Defrost landing, and the basin are checked against the original seed. Existing terrain edits, exploration, water changes, equipment, cargo, and occupancy can rule out a site. Each decision persists. A skipped fork has no arrows. If the basin cannot go in, collect the released parcel on the existing upper ledge instead. The upper tank still needs to drain.

The .138 practice file migrated in Chromium and retained its original slot. Fresh terrain, water, and network records matched .138 upgrades after two loads on twelve seeds. A separate legacy dive kept its 420 m mine and chart. A modified connected shift kept its work, kit count, and lift stops. The tests cover the two complete descents, both room orientations, all five card numbers, stereo panning, replay, mid-scene reloads, and bench installation. The .138 route tests still use the old terrain for the original four benchmarks. All 62 scripts passed on the .139 build. The managed browser blocked direct file navigation, so Chromium loaded the standalone HTML from an isolated local server.

The tour uses four staged starts, a tracking camera, and the game’s own audio. Ore is already scanned and the parcel sequence begins with twelve buckets left above. The ORE, SINK, and sump stills use staged positions. The clock, plate, and map stills come from the standalone HTML.

## Restored v0.0.138 · The Refrigeration Line

Accounts declined the footbridge. Bosse gets six seconds of electricity and a layer of ice.

[Watch all three compressors with sound](captures-138/TheRefrigerationLine.mp4) · [Start at the ice shelf](captures-138/Shelf.png) · [Read the defrost log](captures-138/Codex.png)

**Play the line** · Export your shift first. From the title, press E, skip to settlement, and select R → **Start at the ice shelf**. The .138 practice JSON starts at the same spot. At 2,000 m, jump east across the gap or bridge it with eight planks. The pipe drops ten columns east of the start. Hold S under the elbow and release it as soon as the first room opens up. Its floor still drills through.

The three rooms also have individual R starts. Stand beside a wheel and press E, or select Hand and click it. Stay on the floor, within 2½ blocks horizontally and one vertically. The wheel takes six seconds. Turn it again to reverse. The new cycle starts at zero and the water already moved stays put. The first complete cycle with a clear landing adds a [named town lift stop](captures-138/MapDetail.png). Clear a blocked stop and run the wheel again. Packing up a stop returns its kit once.

| Plant on seed 6 | Crossing | Optional steel case |
|---|---|---|
| [Defrost bay](captures-138/Heating.png) · 2,136 m | Go west. Cross ahead of the thaw, or finish heating and run cold to make a bridge. | [Four seismic charges](captures-138/DefrostPool.png) under the ice |
| [Coolant lift](captures-138/CoolantBridge.png) · 2,286 m | Go east. Freeze the full tank, cross the cap, and jump up to the ledge. | Twelve ladder kits on the ledge |
| [Personnel storage](captures-138/PersonnelDoor.png) · 2,437 m | Go west. Heat the pool and the two-column door. Jump the gap or run cold before crossing. | Two checkpoint kits under the ice |

Each case takes four strikes. Anything the pack cannot hold falls at the opening. The striped hatch needs three strikes with a wolfram tip. Hold S on the stripes to ride the ladder down. The first two ladders span 64 m each, and the last stops at 2,500 m. Construction interrupts deployment. These rungs carry freight and can be salvaged without adding to Bosse’s placement tally. Follow the amber brackets along the open galleries. Scanning reveals the line in rock. The short branch behind each landing hides ore under ice.

**What the ice does** · A mined, melted, or fractured block releases eight units of water. The ordinary water simulation runs every eight ticks. Heat clears one column at a time, including the final door and its catch. Cold spends eight units to cap a column of supported water. Draining the sump reduces what can freeze. The cold air outside the plants leaves loose water alone. Thin ice creaks at 0.375 and 1.125 seconds, then breaks after 1.5 seconds of continuous load. Two unsupported tiles can go together. A solid bank holds. Seven new effects share one cue per simultaneous change. The compressor has idle, heat, and cold speeds. The music drops under load.

**Survey and records** · G marks each reached plant. The first crossing of 2,500 m anywhere in the mine chimes, saves, marks the actual column, and closes the objective. Commissioning the three lifts unlocks *Frozen freight*, *Crossing allowance*, and *Clock in* respectively. Crossing unlocks *End of the line*. C → Expedition keeps the four surviving texts from §10E. The four workers, time clock, and blind flange are visible. The shortcut, parcel, punch card, and listening interaction belong to .139. The later puzzle proposals stay separate.

### Comparing the four seed 6 descents

The browser regression replays the practice shift at 120 ticks per second with the default movement settings. It uses eight planks at columns 383–390 for the full route and the high bypass. The low bypass jumps the opening. Every run finished with 100 HP. All cut, jump, and commissioning counts agree with the historical notes in §11C.

| Route | Recorded | Restored | Cuts | Jumps | Plants commissioned | First crossing | Case opened |
|---|---:|---:|---:|---:|---:|---:|---|
| Hold S immediately | 5:02 | 4:58.43 | 394 | 0 | 0 | 381 | Defrost bay |
| Run all three compressors | 2:14 | 2:00.93 | 80 | 2 | 3 | 348 | None |
| Jump from the pool lip and clear the door | 1:43 | 1:44.59 | 81 | 2 | 0 | 348 | Coolant lift |
| Tunnel under the ledge and jump the door | 1:50 | 1:47.88 | 93 | 2 | 0 | 348 | None |

The direct shaft cuts through the first case without turning a wheel. Jumping onto the middle ledge lets Bosse drill its case without freezing the sump. The tunnel enters the side of the shaft with its hatch intact. Both bypasses clear the last door while it is frozen. All three shortcuts still earn the survey. Only a commissioned lift grants its plant entry.

The pipe approach took 63.09 seconds after crossing the opening. It accounted for 77 of 80 cuts on the complete run. The first room registered 0.30 seconds before touchdown. Holding S carried Bosse below its floor about 0.67 seconds after landing. The long approach and short stopping window explain the changes recorded for .139.

**Reconstruction choices** · The handoff supplies dimensions, depths, historical routes, and the four entries. The exact generator, artwork, effect waveforms, and input recordings were lost. The replacement layout uses an independent seed stream. We matched the recorded seed 6 landmarks and cut counts, checked both orientations across 12 seeds, and left the measured time differences visible. The practice kit uses Drill motor II, hydraulic legs, a wolfram tip, a sensor, 48 planks, and an empty bucket. It starts one second into the shift clock so that holding S immediately clears the original 2,091 m arc between pulses. Waiting can change the outcome. The 24-second film uses three practice starts, pre-revealed cases, a tracking camera, and captions. The game supplies the motion, sound effects, and existing Aurora track.

**Replay evidence** · The four routes took 35,811, 14,511, 12,551, and 12,946 ticks respectively in both Chromium and Node. Times above round half up to hundredths of a second. These are four runs on one seed. The 12-seed geometry and migration checks cover different layouts. The historical 36-run timing study remains a separate reference.

**Save compatibility** · The new `-frost` slot reads `-seam` first when empty. A .137 shift keeps every row above the old 2,104 m seal. Only the two bedrock rows are replaced to extend the mine to 2,552 m. A fresh middle tank holds 288 units. A reload preserves the actual water, cracks underfoot, compressor progress, cases, stops, and first crossing. Chromium loaded a real .137 practice file, retained all 2,116 terrain rows above the seal and the original slot, imported the .138 practice shift, and reloaded a commissioned lift. Across seeds 1–12, upgrading a fresh .137 world produced the same terrain, water, and network as a fresh .138 world. Browser storage is finite. Keep exported JSON outside the browser as well.

## Restored v0.0.137 · Follow the Seam

Bosse can cut seven copper out of the bank in under ten seconds. The company has yet to shorten his shift.

[Compare .136 and .137 with sound](captures-137/FollowTheSeam.mp4) · [Catch the second face](captures-137/First.png) · [See the last payout](captures-137/Reward.png)

**Play the recorded route** · Export your shift before using R. Press E, skip to settlement, and choose R → **Start at the hanging gravel**. The .137 practice JSON opens at the same stop. Hold D until the fifth face gives way. Listen for the first strike on fresh copper, then the quicker taps. Let go between faces to hear the difference. The fossil and the gold shelf are still to the left.

| Seed 7 at 37 m, stock motor | Face 1 | Face 2 | Face 3 | Face 4 | Face 5 |
|---|---:|---:|---:|---:|---:|
| Hits/s after the first strike | 3 | 5 | 7 | 9 | 9 |
| Strikes on this face | 8 | 8 | 8 | 8 | 8 |
| Copper in the pack | 1 | 3 | 4 | 5 | 7 |
| Elapsed simulation ticks at the break | 333 | 579 | 777 | 949 | 1,121 |

Both builds spent 40 strikes on the same five columns and yielded seven copper. From the first movement input to the last break, .136 took 1,765 ticks (14.71 s) and .137 took 1,121 (9.34 s). The comparison shows both games running at normal speed. Its counters read the simulation at 120 Hz, and the sound comes from .137.

**What keeps a run going** · Reach another face of the same mineral within 90 ticks while holding the drill. The ore cells must share an edge. A pair of blocks clears together, and the harder block still determines the hit count. A diagonal, a gap, a different mineral, a mixed face, a tougher companion block, a blocked cut, a jump, or a release breaks the run. Dense iron joins iron. Dense wolfram and the violet core join wolfram. Each block still checks the bit before drilling starts.

The first impact on each stock copper face lands on tick 40 of that cut. Each step adds two hits per second to the following impacts, up to three steps. Each step raises playback speed by 6.5% in both sound palettes. Sparks follow the same steps unless reduced motion is enabled. The chevrons and speed appear on the second face. Only ore that enters the pack counts toward the total. If the pack is full, the mineral and speed remain visible, and the loose ore stays on the ground.

**At the bench** · R → **Start at the 300 m ladder** → E. Select a pattern or lay it out on Free grid. Pin it to move it to the [top of the book](captures-137/Pinned.png). Parts show stock against the cost of one set, including connected storage. A pin keeps the current grid intact. Several pins keep their order, including [on a phone](captures-137/PinnedPhone.png). Installing a one-time fitting or upgrade retires just that pin. The next motor tier has its own entry.

**At Verksta** · R → **Start with deep ores** → E. [Finished goods](captures-137/Output.png) sit above machine status. The forecast counts complete batches in connected Feeders and work already on the line. It credits fuel already spent. An odd unit that needs a partner waits. With [seven copper and two coal](captures-137/Forecast.png), the line can make three ingots and needs one more fuel. A jam takes priority over the estimate.

| Pinned blueprint | Finished parts | Full cost |
|---|---|---|
| Heat baffle | 2 Wolfram plates and 1 Rubber seal | 3 fuel and 1 extra Biomass binder beside the fuel |
| Insulated harness | 2 Copper coils and 1 Ceramic sleeve | 3 fuel across two loads on the starter line |

Fluorite takes all four Feeder cells. Load it after the Malachite leaves. The tests pin each plan, feed the actual line, collect the finished parts, and install the protection. The line estimate uses loaded stock only. Future extraction and automatic deliveries can change it.

**Bea and the lift** · After the throw, Bosse can keep moving through [Bea’s instructions](captures-137/Lesson.png). Her [compact subtitles](captures-137/Mobile.png) follow the original recordings. Completing a step early queues the next lesson. Conversations with replies still wait for input. In the first nine metres, stand on solid ground below exposed Scrap or Biomass and hold W to cut overhead. A ladder takes priority. At 9 m, a separate hint points toward the salvage rig. The [punched 0471 card](captures-137/Card.png) hangs quietly on the right post of the town lift.

**Reconstruction choices** · Section 09C records the stock timing and the number of lessons. The original .137 implementation is lost. We applied the motor and career link from 06A before adding the seam bonus, with a ceiling of 12 hits/s. Motor II with the link goes from 10 to 12. The five cues are the consecutive lessons for placing the bench, making rungs, packing the bench, laying beds, and planting (`unpack`, `rungs`, `packBench`, `beds`, and `planted`). The handoff leaves those identities, the exact hint conditions, the pin and forecast displays, and the new pixel art open to interpretation.

**Save compatibility** · The new `-seam` slot reads `-lines` first when empty. A .136 practice shift retained all three freight crossings and its original terrain. An imported .137 practice run retained all seven copper on reload. Pins and pending instructions travel with the shift. Drill momentum ends on reload. The .92 evidence, recorded performances, and score remain unchanged. The refrigeration line belongs to .138. The later puzzle proposals and future lore remain separate.

## Restored v0.0.136 · Broken Freight Lines

The violet cable runs straight to the time office. The floor stops eleven metres short. Somebody has left twelve ladder kits on the wrong side of the gap.

[Watch the 20-second tour with sound](captures-136/BrokenFreightLines.mp4) · [See the hanging streambed](captures-136/Fossil.png) · [Look below the time office](captures-136/Far.png)

**Two ways out at 37 m** · Export your shift first. Outside the pack, press R → **Start at the hanging gravel**. Hold A to cut the fossil. The gravel drops into the chute, and the sand to the west gives way to gold. For a second run, choose the same start and hold D. With the stock drill, the five cuts to the east yield seven copper in 40 strikes. That took 1,765 ticks at 120 Hz, or 14.71 seconds, matching the .136 measurement in 09C. The motor still runs at its ordinary cadence.

**The freight route** · R → **Start at D-01 · Time office** and the .136 practice JSON both put Bosse six blocks back from the first break. The three stations lie east in seed 6. You have a wolfram tip, 24 ladder kits, and 48 planks. The menu also offers separate starts at D-02 and D-03. Each start replaces the current shift.

| Practice stop | Gap, width × depth | Route | Below the far lip |
|---|---|---|---|
| [D-01 · Time office](captures-136/Pier.png) at 1,383 m | 11 × 9 m | Run, jump onto the hanging girder, and jump again. | [12 ladder kits](captures-136/Far.png) |
| [D-02 · Compressor hall](captures-136/D02.png) at 1,611 m | 14 × 12 m | Watch the heat vent. The jet passes through platforms. | [4 seismic charges](captures-136/HeatFar.png) |
| [D-03 · Cold store](captures-136/D03arc.png) at 1,837 m | 16 × 15 m | Watch for a live arc beneath the deck before dropping down. | [2 checkpoint kits](captures-136/ArcFar.png) |

**Building a way across** · From a lip, select 3 and drag a platform from the first empty tile to the last. A level deck costs 41 planks across all three breaks. For more clearance, start three rows higher and jump up through the bridge. You can still reach the station lockers, release the service ladder, and chart the second kilometre without touching the freight.

**Recovering the cargo** · Stand on the far bank. If a level bridge covers the gap, right-click to remove the platform two columns back from the lip. Select 2, [drag five rungs down](captures-136/Ladder.png) from that opening, and hold S on the ladder to descend. Face the orange case and hold the direction key to drill sideways. The case sits four metres below the lip and takes four strikes with steel penetration 20 or better. The casing around it needs wolfram. A full pack leaves excess kits or charges on the ledge. Press G to find the orange marker once you discover the case. After [recovery](captures-136/Recovered.png), the marker turns grey and reads [**Case opened**](captures-136/Survey.png). Opening or recycling the room leaves the case alone.

**What was reconstructed** · Sections 07A, 09B, and 09C record the encounters, dimensions, hazards, loads, and copper timing. The .92 game predates them. The broken machinery, hanging girders, ledges, case art, and exact ore positions are new interpretations. Each lower seam repeats the recorded three dense wolfram, two ordinary wolfram, and two sulphur blocks. The handoff leaves repetition uncertain. The dry streambed uses a natural Dirt bank, preferably at 37–54 m, with a fallback at 28–36 m. The four-block chute and three gold blocks are reconstruction choices. The tour cuts between four practice scenes and uses the game’s own sounds and music.

**Saves and checks** · An empty `-lines` slot reads `-clock` first. Migration leaves the earlier save intact and only places encounters on untouched sites. The .135 practice export keeps its explored D-01 approach and gains the other two breaks. Use the .136 start to see all three. Tests exercise both directions, jumps, bridges, lower ledges, steel access, independent lockers, recycling, overflow, the chart, and reloads. A separate keyboard run in the standalone build crossed all three gaps with two jumps each at 100 HP.

**Historical boundary** · The nine-Dirt route over the fossil still works. A full platform deck still permits salvage. Holding S over the ledge drops Bosse through the planks. The five-metre fall cost one HP in the steel-drill tests. A ladder lets him return to the deck. The proposed changes in 11B stay separate, and seam momentum belongs to .137.

## Restored v0.0.135 · Still on the Clock

At 1,383 m in the practice shift, the time office is empty. Wait twelve seconds. Somebody’s card is still getting punched.

[Watch the 20-second tour with sound](captures-135/StillOnTheClock.mp4) · [Follow the violet cable](captures-135/Cable.png) · [See the first crossing](captures-135/Crossing.png)

**Finding the works** · On an ordinary shift, cross the first kilometre and either install the wolfram tip or reach 1,300 m. The quest points to the violet cables. Their chevrons face the room from either side. The vibration sensor picks up a hoist within 240 m while either locker still holds cargo. Other nearby signals can take priority.

**Practice** · Export your shift before replacing it. Press R → **Start at D-01 · Time office**, or import the .135 practice save through Tab. Select 7 for the sensor. All three stations lie east of their approaches in seed 6. The R menu also offers separate starts at D-02 and D-03.

| Station | Practice depth | Listen for | After emptying both lockers |
|---|---:|---|---|
| [D-01 · Time office](captures-135/TimeOffice.png) | 1,383 m | The card punch and its return spring every 12 seconds | D-02 lies east at 1,611 m |
| [D-02 · Compressor hall](captures-135/CompressorHall.png) | 1,611 m | Two fans at the warm crossing | D-03 lies east at 1,837 m |
| [D-03 · Cold store](captures-135/ColdStore.png) | 1,837 m | A weak compressor and a leaking valve near a live arc | Take the ladder to 1,996 m and walk east |

**Salvage** · Press E at either locker to file the station’s maintenance slip under C → Expedition. Empty both lockers to add the next bearing. Recycling the back wall takes 15 strikes and returns four scrap plus one per remaining locker. The machinery stops, the station leaves the map, and the slip stays in the Codex. The survey works even if you leave all six lockers sealed.

**Service ladders** · Stand over the striped hatch and hold S. A wolfram tip takes three strikes to open the hatch or six to cut the casing. Each block gives one scrap. The hatch releases a run of ordinary ladder tiles down to the next gallery or the first obstruction. Hold S to descend and W to climb. The shaft continues to work after the room is recycled.

**The lighting crew** · At 2,000 m, the game records the column under the player. G keeps that [first crossing](captures-135/Map.png) even if the player later finds the sign somewhere else. The two lines in [the survey entry](captures-135/Lighting.png) survive in section 09A. East of the sign, an eight-block passage drops 27 m between green malachite and violet fluorite. An arc guards the west wall.

The survey depth is fixed. The rock changes with the column. In seed 6 the sign stands at column 377, where the hot rock continues to 2,010 m. The [view at 2,027 m](captures-135/Lower.png) shows Lower Norrsken. The terrain, HUD, survey chart, and musical region follow the same rolling contact. The lower region reuses the Norrsken Deep theme.

**What survived** · Sections 06C, 09A, and the recorded column calculations give the depths, station purposes, cable reach, drilling costs, final approach, and sign location. The .92 game predates these works. Station positions, room art, six locker manifests, maintenance copy, and sound effects are reconstructions. The tour cuts between the three stations and the final landing, with music lowered to hear the machinery. Voices, earlier recordings, and the .92 evidence remain unchanged.

**Implementation choices** · Three 21 × 7 rooms are laid out back from the sign. A separate seed stream generates the 800 m extension, with 128 pairs of sloping galleries and 90 cold fissures. The counts, hazard density, and room offsets are estimates. Cable runs reach up to 192 blocks from each centre and stop at the world edge. Station audio fades over 24 blocks around the room, drops to a quarter during speech or warnings, and follows the shift clock. The approaches remain intact. Broken crossings and stranded cases belong to .136.

**Compatibility and checks** · An empty `-clock` slot reads `-sleeper` first and leaves the earlier shift intact. Imports retain the dig above the former seal. Fresh and upgraded worlds share the same lower terrain for a given seed. Tests cover both old connected floors, separate 420 m dives, compressed survey data, locker transfers, retained slips, three successive ladder descents, and a crossing at column 50 that stays there after a visit to column 377. The standalone .134 practice import kept all 1,316 rows above the seal. A separate 100-seed check covered hazard clearance and the walk from the last ladder to the sign.

## Restored v0.0.134 · Sleeper to Åsby

**The night train** · A horn sounds to the left of the lift. The engine passes behind the trees, five lit coaches follow it over the arches, and their windows flicker in the water. Stay for the [empty bridge](captures-134/Empty.png). The mill is still running.

[Watch the crossing and the switch to Sundvik](captures-134/SleeperToAsby.mp4) · [See the engine beneath the moon](captures-134/Viaduct.png) · [Find Åsby on the receiver](captures-134/Desk.png)

**Listen at the lift** · Export first. R → **Start Sleeper to Åsby** replaces the shift with both surveys filed, Finn home, 45 ¤, and all four conversations available. The first train is already approaching on 18. For ordinary play, inspect the underground station after the collapse. At the lift, press E → **Broadcast receiver · Line 13**, select a destination, and press Escape. Try 01 for the gulls. Turn Music down to zero to hear the waves and the machinery together.

**What survived** · The release history and section 08C specify six arrangements for the 24 remote feeds, local sounds including gulls, and a passing train on 18 Åsby. The surviving .92 game predates the receiver. The six recordings, their names and assignments, the effects, the train artwork, and the timetable are restoration choices. The soundtrack now contains 19 tracks. The 13 earlier recordings are unchanged.

| Arrangement | Channels sharing the recording | Local sound |
|---|---|---|
| *Skerry Light* | 01 Sundvik, 05 Tjärnö, 15 Kallvik, and 20 Sandudden | Waves and gulls |
| *Acre by Acre* | 06 Solbacka, 07 Ängsby, 14 Österdal, and 22 Fårö | Grasshoppers and distant chirps |
| *At the Timberline* | 04 Svanholm, 11 Granlid, 16 Myrheden, and 17 Lövsta | Woodland air and a soft owl call |
| *Signal North* | 02 Berghem, 08 Ljusdal, 19 Skogås, and 24 Tallnäs | Wind whistling over high ground |
| *Quayside* | 10 Bruket, 12 Norrhamn, 21 Nyhamn, and 23 Kopparvik | Chains and creaking rope |
| *Sleeper to Åsby* | 03 Haga, 09 Västervik, 18 Åsby, and 25 Söderled | Distant traffic. Only Åsby adds the horn and wheels. |

**Sound at the surface** · Local sounds change immediately. Tuning between towns in the same musical group keeps the record playing. Stay in another group for 1.25 seconds and its music fades in at the same point in the 120-second cycle. The old source stops five seconds later. The video switches to Sundvik at 12 seconds. Listen for the water before the guitar comes in. The corner labels are for the video.

The mill stays at one fifth of its ordinary level behind a working feed. Both the local sounds and the machinery fall to a quarter of their current level during speech or a threat. Both fade from 2 to 9 m. The existing depth thresholds still govern the score. The underground desk keeps its own tape. Channel 13 restores the lake birds and surface rotation. **Mill** restores the full machinery and worksite music.

**Timetable and saves** · Selecting 18 starts a ten-second crossing every 24 seconds of shift time. The picture, horn, and wheel noise follow the same departure time. The receiver holds the clock while its monitor shows a still train. Reduced motion also holds the picture still. Closing the receiver or reloading a shift resumes the pass at its saved position. Selecting another channel clears the departure.

The new `-sleeper` slot reads `-surf` first when empty. An older shift already on 18 gets its first departure at the saved clock. The .133 slot stays intact. The browser checks the pixels over the arches and on the water, the second crossing, invalid saved times, all 24 sound assignments, music changes, mute, pause, and both local returns. The [score notes](../../music/README.md) and [sound notes](../../sound/relay/README.md) describe the masters and repeatable edits.

## Restored v0.0.133 · Channel Surfing

**Twenty-five skies, one tape** · Every working monitor shows the lake. Even the birds are in the same place. Select **18 Åsby** and watch the separate [output monitor](captures-133/Live.png). The wall keeps playing the tape while a moonlit railway appears over [Verksta](captures-133/Asby.png).

[Browse the 25 destinations](captures-133/Guide.png) · [Watch the 20-second tour](captures-133/ChannelSurfing.mp4)

**Tuning** · Inspect Line 13 at the [underground station](captures-133/DeskLive.png) to enable the receiver there and at the town lift. Click or tap a named screen. When the bank has focus, ← and → tune by one, and ↑ and ↓ tune by five. The ends wrap. The green outline follows the selection. A green light under the selected set also appears on the [physical cabinet](captures-133/Cabinet.png). Each switch takes effect and saves immediately. Press Escape to return to play. **13 · Lake** restores Mellanland, and **Mill** cuts the transmission.

**Practice** · Export first. R → **Start channel surfing** starts at the lift with the lake on air, both surveys filed, Finn home, 45 ¤, and all four conversations available. Press E → **Broadcast receiver · Line 13**. For the longer route, use R → **Start at the broadcast station** and follow the cable east. Choose Åsby at the desk, recycle the bank, and ride home. The [lift copy](captures-133/Recycled.png) still works after a reload. Only the desk recording is gone.

**What survived** · The release record establishes the 24 remote choices. Section 08C gives their numbers and spellings. The .134 record places a train at Åsby. The original pictures, control layout, and precise assignment of scenery to towns remain unknown. The following views are reconstructions. The railway is empty in .133.

| Line | Look for | Line | Look for |
|---|---|---|---|
| 01 Sundvik | [A lighthouse at sunset](captures-133/Sundvik.png) | 14 Österdal | Chapel in the evening fields |
| 02 Berghem | Telescope above snowy hills | 15 Kallvik | Snow on the lighthouse island |
| 03 Haga | Church among city rooftops | 16 Myrheden | Balloon above a wooded lake |
| 04 Svanholm | A castle on the water | 17 Lövsta | Castle against a copper sky |
| 05 Tjärnö | Schooner among the islands | 18 Åsby | Stone viaduct and overhead wires |
| 06 Solbacka | [Windmill above ripe fields](captures-133/Solbacka.png) | 19 Skogås | Watchtower below the peaks |
| 07 Ängsby | Red balloon over farmland | 20 Sandudden | Schooner on the open sea |
| 08 Ljusdal | [A dish under the northern lights](captures-133/Ljusdal.png) | 21 Nyhamn | Harbour crane at dusk |
| 09 Västervik | Suspension bridge at sunset | 22 Fårö | Windmill on a rocky island |
| 10 Bruket | Sawtooth roofs and stacks | 23 Kopparvik | Mine headframe and pump house |
| 11 Granlid | Forest watchtower | 24 Tallnäs | Observatory under the aurora |
| 12 Norrhamn | Arctic cargo quay | 25 Söderled | City suspension bridge |
| 13 Mellanland | The original lake | Mill | Bare branches, ash, and the worksite |

**Picture and sound** · The sky, ridges, and shore scroll at different speeds. Reduced motion holds the distant animation still as the camera moves. The lake birds stop when leaving 13. Remote views share the surface score and .132’s quieter machinery until the six remote arrangements and local sounds arrive in .134. The underground desk keeps its own directional recording and layer music. The tour uses the game’s ambience with music at zero. Its corner captions identify the channels for the recording.

**Saves and checks** · An empty `-surf` slot reads .132’s `-air` slot first and leaves it untouched. Build 45 accepts the numbers 1–25 only after inspection. Zero still records a deliberate cut, and a missing selection keeps the original failure. The completed collapse, collected scrap, Codex entry, crew conversations, and survey outcome survive tuning. Test the [phone controls](captures-133/Live320.png), both Finn outcomes, the 13 → Mill → 18 sequence, and the return to a saved station after salvage. Compare all 24 distant output previews with the matching pixels over the valley.

## Restored v0.0.132 · Back on the Air

**“Leave the birds on.”** The note on the desk finally has a use. [Watch the switch at the lift](captures-132/BackOnTheAir.mp4). At two seconds, the lake comes back. Listen for the stamp press between the birds. At eight seconds, the operator cuts the feed again. Watch the conversation markers above Verksta throughout.

**Where to tune** · After the collapse, follow the violet cable and the repeating bird call. Press E at the [bank of monitors](captures-132/Cabinet.png) to inspect Line 13. Select the centre screen or **13 · Lake**. The town lift keeps a copy under E → **Broadcast receiver · Line 13**. Both controls save the selection immediately. Press Escape to return to play.

| Receiver | Picture over Mellanland | Sound at the surface |
|---|---|---|
| [Signal failed](captures-132/Lift.png) | The red cross is on set 13. The [mill](captures-132/Mill.png) shows through the bare branches. | The worksite score, fans, and stamp press carry on. |
| [13 · Lake](captures-132/Live.png) | All 25 sets agree. The [lake](captures-132/Lake.png), leaves, flowers, and butterflies return. | The three meadow arrangements return to rotation. The lake birds call over the quieter mill. |
| [Mill](captures-132/FeedCut.png) | Set 13 reads “Feed cut.” The mill, dead wood, moths, and ash return immediately. | The birds stop. The same machinery comes back up to full level. The worksite score resumes its rotation. |

**What the switch remembers** · The collapse stays at tick 720. The two surveys stay filed. Finn is either home or still assigned, the payout stands, and the crew remember which conversations you have heard. No new warning, failure sound, or first-bar crash plays. The Codex keeps Line 13. Recycling the station pays 10 scrap once and silences the desk’s ten-second recording. The [copy at the lift](captures-132/Recycled.png) still changes the valley.

**Practice and saves** · Export first. R → **Start back on the air** replaces the shift at the lift on seed 6 with both reports filed, Finn home, 45 ¤, and Line 13 inspected. The centre screen still shows a red cross. A fresh `-air` slot reads .131’s `-system` slot before earlier saves, leaving the old slot untouched. Build 45 stores the choice on the inspected station as `broadcast.channel`. An absent value means the original failure, 13 means the lake, and 0 means a deliberate cut.

**Evidence and choices** · Sections 01E and 08C record the two selections and continued story credit. The [selector layout](captures-132/Live320.png), the status wording, and “25 of 25 skies delivered. Surplus sky logged.” are reconstructed. The recording uses the game’s stereo ambience with music at zero. The surviving notes give no exact gain, so the lake uses 20% of the normal mill level before the usual depth fade and speech ducking. Both loops keep running through the switch. Music keeps its phrase position and uses the existing 1.25 s wait and 0.78 s crossfade time constant. Work sounds still follow the reveal. The other 24 sets share the lake picture. Selectable destinations belong to .133, and their music, local effects, and train belong to .134.

**Checks** · Compare matching frames of the valley before and after a round trip. Test both outcomes for Finn, a read conversation, and a reload with the lake on. Tune at the [underground desk](captures-132/DeskLive.png), recycle the bank, and try the lift again. Check mouse, keyboard, and touch controls with reduced motion. Compare music at zero with master mute. Check the loop positions, the depth fade, and the score after a cancelled switch.

## Restored v0.0.131 · System Sounds

**Listen at the lift** · [Watch the nine-second recording](captures-131/SystemSounds.mp4) with the in-game mill in stereo, or [hear the three errors in isolation](captures-131/Diagnostics.wav). The birds have already stopped. At first the mill is easier to hear than to see. The last sound catches on a fraction of the impact while the leaves are coming apart.

| Collapse time | What the player hears | What to watch |
|---|---|---|
| 0.25 s · tick 30 | A bright ping with a short metallic ring. | [The warning](captures-131/Warning.png) sits behind the green crowns. |
| 1.15 s · tick 138 | The mill continues under the signal. | The first permanent losses begin. |
| 2.05 s · tick 246 | Two lower knocks, with the second lower again. | [The backup fails](captures-131/Backup.png). Look for broken strips of greenery around the lift. |
| 3.50 s · tick 420 | A heavier rasp jams on a 60 ms fragment. | [The fatal error](captures-131/Fatal.png) shows through gaps in the leaves. |
| 5.05 s · tick 606 | Only the usual worksite sounds remain. | [The last strip has gone](captures-131/Bare.png). Bare trees, dry turf, wilted flowers, moths, and ash remain. |
| 6.00 s · tick 720 | The mill continues. | The [station and conversation markers](captures-131/Mill.png) are available. |

**Which pixels fail** · The sky and the plants lose broad horizontal bands in the same order. Narrower strips of foliage slip sideways, pick up a coloured edge, and drop out. [Look through the tree above Finn](captures-131/Tear.png). The branches hold their shape while the leaves move across them. Root tufts, new shoots, drifting leaves, shrubs, flowers, grass, and trailing vines share the failure. The lift, signs, crops, townspeople, and player stay intact. Green crowns can obscure a corner of the window, particularly on a [narrow screen](captures-131/Phone.png).

**Practice** · Export first. R → **Start at System Sounds** or import the .131 practice save. The shift starts at the lift in seed 6 with both reports filed, the warning spent, Finn home, and 45 ¤. For the [recorder-only route](captures-131/RecorderSky.png), choose **Start by Bea · Recorder only**. The signals fail on both routes. [Reduced motion](captures-131/Dissolve.png) dissolves the plants into their dry versions without the sideways slips. The three sounds still play.

**Saves and sound** · An empty `-system` slot reads `-channel13` first and leaves .130 intact. The effects follow the existing build 45 collapse clock. Pausing, muting, opening a menu, or leaving the surface stops playback. On return, playback seeks to the current tick. The sound effects remain audible with the music slider at zero. There are no new failure sounds on landing, during the first survey warning, or after the collapse.

**Evidence and choices** · Section 08B records the three onsets, the character of each sound, the 60 ms fragment, and the intended foreground order. The original implementation of that overlap was uncertain. This reconstruction uses a centred, synthesized speaker sound. The second knock follows the first by 165 ms. The final hit repeats six copies of the same 2,880 samples at 48 kHz. The timbres, spacing within each cue, repeat count, colour fringes, and exact pattern of broken leaves are reconstruction choices.

**Checks** · Compare the normal and reduced-motion views before and after a phone resize. Inspect the crown at the lift, verify the lettering remains readable, and check the grass and flowers separately from the turf. Reload a .130 shift during the backup error. Verify the three onsets at 44.1 and 48 kHz, the six identical cuts, the silence between errors, and the final handover to the mill.

## Restored v0.0.130 · Channel 13

**Watch the sky above Verksta** · [Channel 13](captures-130/Channel13.mp4) shows the six-second collapse and the next three seconds in town. The machinery starts before the first window appears. The clip uses the game’s stereo mill with the music turned down. The error sounds and tearing foliage belong to .131.

The earlier landing glitches and the three-second survey warning leave the channel number hidden. During the final collapse, the sky identifies itself as `LIVE-D SCENERY.EXE` on `CH 13`. The windows take no input. Bosse can keep moving, and the [green crown by the lift](captures-130/LiftFatal.png) stays in front of the picture.

| Time into the collapse | What appears in the sky |
|---|---|
| 0.25 s · tick 30 | [A warning triangle](captures-130/Warning.png) beside **SIGNAL LOST** and **LOADING BACKUP**. |
| 2.05 s · tick 246 | [The backup fails](captures-130/Backup.png). The file is `LAKE_01.VID`. |
| 3.50 s · tick 420 | [The title bar turns red](captures-130/Fatal.png). **FATAL ERROR** appears above **WORKSITE VISIBLE**. |
| 5.05 s · tick 606 | The window disappears with the last strip of lake. |
| 6.00 s · tick 720 | The [yellow marks](captures-130/Mill.png) appear. Finn is ready to talk if he came home. |

**Finn outside Verksta** · After spilling his coffee, Finn recognises the [pounding from Glass Hollow](captures-130/Pounding.png). Bosse tells him it’s the mill. [Finn remembers answering it](captures-130/Finn.png).

> I know that now. I used to knock back. I thought they’d come to get me.

**Practice** · Export first. R → **Start at Channel 13** or import the .130 practice save. Bosse starts facing Finn, just inside talking range, with both reports filed and 45 ¤. Wait six seconds, press F to ask, and advance with E. E still opens Verksta outside the conversation. In [the recorder-only outcome](captures-130/Recorder.png), the same channel fails, but Finn stays below. The other three conversations are unchanged.

**Evidence and choices** · Section 08B supplies the program name, channel, filename, final error, and meaning of Finn’s memory. The exact window artwork, warning text, and dialogue are reconstructions. The bevel and blue title bar follow the surviving Kontor 486 error. We used the three documented sound cues to place the visual changes. The handoff supplies no separate window timings or Finn performance for these lines. The .129 coffee exchange remains in its tagged build.

**Continuity and checks** · An empty `-channel13` slot reads `-boat` first and leaves that .129 shift intact. Build 45 already stores the collapse clock, the `boatFinn` line number, and whether the conversation is finished. A saved exchange resumes at the same line in the revised script. A completed exchange stays finished. Check all 721 clock positions, pause during the failed backup, reload with reduced motion, and walk to the lift with both reports. Compare the [phone view](captures-130/Phone.png) with the lift to check the leaves against the lettering.

## Restored v0.0.129 · The Little Boat

**Watch both ends of town** · [The Little Boat](captures-129/TheLittleBoat.mp4) shows the whole valley above two close-ups of the same frames. On the right, Bea looks up and covers her mouth. Finn spills his coffee. On the left, Nia lowers her wrench and pulls down her welding goggles. The brass handset on the freight chute lights up. The recording puts Bosse by the truck with Music at zero. The machinery is 10 dB louder in the clip and fades out at the end.

**When to talk** · The landing glitches and the first survey warning earn no reactions. The poses follow the saved six-second collapse, including when a speaker is off screen. At the end, each available speaker gets a [yellow exclamation mark](captures-129/BeaNear.png). Bosse can keep walking. Stand within 2½ blocks on the same level and press F, or use the yellow button. Press E for the next line, tap the dialogue button, or hold E to skip the rest of that conversation. Outside the conversation, E keeps its usual job.

| Where to look | What Bosse learns |
|---|---|
| [Bea beside the tomato beds](captures-129/Bea.png) | The man in the little boat always waved with the same arm after exactly the same pause. She thought he was checking who it was. |
| [Finn outside Verksta](captures-129/Finn.png) | All the way up he pictured that first coffee by the lake. Bosse can replace the coffee. |
| [Nia beside the truck](captures-129/Nia.png) | She took the gearbox out three times looking for a rattle. It was the mill. |
| [Mos on the freight handset](captures-129/MosMore.png) | His camera still shows the lake. The Bosse on his screen keeps waving. The one holding the handset hasn’t moved. |

**Practice** · Export first. R → **Start by Bea · Finn home** or import the .129 practice file. In seed 6 both reports are filed, the warning has finished, and Bosse has 45 ¤. Wait beside Bea, then walk west past Finn and Nia to [the lit handset](captures-129/MosNear.png). You can leave any of them waiting. In **Start by Bea · Recorder only**, Bosse has 140 ¤. [Finn is still assigned below](captures-129/Recorder.png). His absence leaves three conversations. Spilling the coffee has no effect on the separate visit to Finn at Verksta.

**Evidence and choices** · Section 08B records the poses, conversation subjects, controls, and unread markers. The handoff includes no .129 transcript or matching performance takes. We wrote new text for the existing portraits and cutscene player. The lines wait for input. The exact gestures, timing within the six seconds, and interaction distance are reconstructions. The original voice archive is unchanged. The diagnostics and Finn’s revised account of the noise underground belong to .130.

**Saves and checks** · An empty `-boat` slot reads `-repeat` first and leaves the .128 shift intact. Build 45 stores each encounter in `heard` and the current line in `story`. Older shifts that already saw the collapse get the available conversations without replaying the failure. Reload during Bea’s second line, leave only Mos unread, and return to the handset. Check both endings, reduced motion, [narrow screens](captures-129/Phone.png), the mill audio, and the original freight and workshop controls.

## Restored v0.0.128 · Stuck on Repeat

**Listen at the lift** · [Watch the 12-second survey clip](captures-128/StuckOnRepeat.mp4) with headphones. A bird calls on the left as Bosse walks. When the reports go in, the last little piece of that call sticks. Count two chirps, then three, then four. The lake comes back. A bird has just enough time to answer before the machinery cuts it off.

**Earlier clues** · [Compare Bo, Bea, and Nia arriving](captures-128/Touchdowns.mp4). At each touchdown, a 75 ms piece of birdsong plays twice as the sky slips. Bo and Bea each disturb a different patch of sky. Nia’s truck takes a strip across the clouds. Skip an impact and its sound goes with it. Both clips show the game canvas with Music at zero. The arrival clip cuts together three separate approaches.

| Time from the first survey payment | Picture | Bird |
|---|---|---|
| 0 s | [A fine line through the clouds](captures-128/First.png) | 2 copies over 150 ms |
| 0.58 s | [An orange strip above the lift](captures-128/Second.png) | 3 copies over 225 ms |
| 1.22 s | [Factory windows across the lake](captures-128/Third.png) | 4 copies over 300 ms |
| 2.45 s | A last thin line | No repeat |
| 3 s, if both reports are filed | The six-second collapse begins | Outdoor birds stop immediately. The mill starts. |

With one report filed, the meadow stays on after the warning. When the second report comes in, the collapse starts without another warning. Even after the [mill fills the valley](captures-128/Mill.png), the underground station still plays its ten-second recording.

**Practice** · Export your shift first. R → **Start by the lift path** or import the .128 practice save. [Bosse and Finn start under the tree](captures-128/Ridge.png) with both reports. For the timing in the clip, wait about 0.7 seconds, hold D for 1.1 seconds, and release at the lift. Try waiting longer before walking. A different bird can get stuck.

**Evidence and choices** · Section 08E specifies the fragment length, repetition counts, survey timing, pitch, stereo position, room near 3,100 Hz in Bea’s impact, and immediate cutoff. The precise cuts and mix are reconstructed. Nia and the survey use the current or most recently heard meadow bird. Bo and Bea use the surviving .92 arrival chirp, on the right for Bo and the left for Bea. A brief 10 dB cut centred on 3,100 Hz leaves the low thump and Bea’s scene dialogue intact. It lasts 150 ms and fades out over 50 ms. The [audio notes](../../sound/lake/README.md#stuck-on-repeat) explain how quiet gaps, playback speed, and the original recordings are handled.

**Continuity** · A pause holds the fragment. Unmuting rejoins the picture at its current position. Build 45 saves the flight or warning clock. The sampled audio lives only in memory. On a fresh load with no recent bird, the remaining beats use the .92 chirp. An empty `-repeat` slot reads `-lake` first and leaves the .127 shift intact.

**Checks** · Render all three approaches and the survey at 44.1 and 48 kHz. Compare the repeated samples against a moving bird, check both stereo channels, and measure Bea’s impact separately from speech. Reload between bursts, skip the landings, and try reduced motion. File both reports with Finn, confirm the first tick of collapse clears the pending reply, and visit the station underground.

## Restored v0.0.127 · Across the Lake

**Listen from the ledge** · [Hear the first 19 seconds in stereo](captures-127/AcrossTheLake.mp3) or [download the WAV](captures-127/AcrossTheLake.wav). A few short notes sound on the left. A softer trill answers from the right. After a stretch of quiet, the next exchange starts on the other side. About 15 seconds in, listen for a familiar double chirp. It’s the same bird Bosse heard when Bea arrived. Follow the violet cable underground, and he’ll hear it again.

**Five calls** · The meadow shuffles five phrases and plays each one before shuffling again. Each bird has a slightly different pitch, volume, and position. Sometimes another bird replies from the opposite bank. The answer is quieter and loses some of its high frequencies across the water. As Bosse moves, a nearby sound shifts more quickly than a distant one. The bird sounds use their own random stream, leaving the world, rewards, and character performances alone.

**Where to listen** · The meadow stays audible with Music at zero. Speech and danger reduce it to a quarter of its usual gain. Pause, mute, and a hidden tab hold the current call or the time still to wait for an answer. On a descent, the birds stay at full level down to 2 m, reach half gain at 5.5 m, and fall silent at 9 m. Coming back into earshot begins a fresh exchange. Bea’s flight keeps its four scripted calls. The [underground station](captures-122/Station.png) keeps its separate ten-second tape.

**Practice** · Export first. R → **Start by the lake** or import the .127 practice save. [Bosse and Finn](captures-127/Ledge.png) have both reports with them. Listen as long as you like. Even on a [narrow screen](captures-127/Small.png), the ladder and lift are in view. Walk right three blocks to the [first ladder](captures-127/Ladder.png), climb down to [14 m](captures-127/Depth.png), and return. Walk farther right to the lift to file both reports. In this release the birds continue through the warning, then fade with the [vanishing lake](captures-127/Reveal.png). When the last strip disappears, the mill has the valley to itself.

**Evidence and choices** · The .127 release entry and sections 08D and 08E specify five varied calls, spatial variation, occasional replies, and the depth range. Only the .92 arrival bird survives. We paired it with [four newly generated phrases](../../sound/lake/README.md). Their sounds, order, timing, mix, and practice location are reconstructions. The gradual fade follows the visible lake in .127. The immediate cutoff at the start of collapse and the 75 ms fault repeats belong to .128. Build 45 adds no save fields. An empty `-lake` slot reads `-mill` first and preserves the .126 shift.

**Checks** · Draw 4,000 calls across 80 seeds. Render the practice exchanges at 44.1 and 48 kHz. Compare both stereo channels, pause mid-call and between birds, and check the depth fade. Follow the ladder route with Music at zero. Check the survey warning, the transition to the mill, and the station after the reveal.

## Restored v0.0.126 · Mill Noise

**Listen from the lift** · [Hear the mill in stereo](captures-126/MillNoise.mp3) or [download the WAV](captures-126/MillNoise.wav). In the first five seconds, listen for a boot on steel and the rattle of Scrap. The machinery recedes as Bosse descends. A locker slides and catches. The drill bites into soil, taps against copper and breaks through. On the way up the motors come back. This 19-second demonstration stages the sounds in the game’s Web Audio mixer with the music and voices left out.

**The valley** · The mill stays quiet through the first survey warning. At the start of the permanent failure, the machinery comes in with the first bar of *Piece Rate*. Fans, motors and escaping air run for 11.7 seconds. Chains and the press run for 8.3 seconds. Each repeats on its own clock, so a press stroke falls against a different part of the fan cycle on each pass. The machinery stays at full level down to 2 m, reaches half gain at 5.5 m and falls silent at 9 m. It returns on the climb. Music at zero leaves the mill running. M, pause and a hidden tab hold both positions. Dialogue and danger lower the machinery to a quarter of its usual gain.

**Work sounds** · At tick 606 of the failure, 5.05 seconds in, the last strip of lake vanishes. The drill rattles on each strike and shears through on the last one. A loose pickup or ore payout clinks down a chute. A landing has a heel strike and a second contact. A successful locker transfer slides and latches once, even when only part of **Take all** fits. Opening a locker, moving things inside the pack or failing to transfer anything cannot trigger the latch. A payout and loose pickup in the same tick share one sound. All five effects remain audible underground. The axe, falling timber, danger cues, station recording, voices and 13 music tracks keep their earlier sounds.

**Practice** · Export first. R → **Start by the mill** or import the .126 practice file. In seed 6, [Bosse and Finn](captures-126/Before.png) carry both reports. Compare a jump and a Scrap pickup on either side of the [town lift](captures-126/Mill.png), waiting for the reveal between them. The 14 m ladder is just west of the lift. The practice checkpoint goes to [A-01 Mess hall](captures-126/MessHall.png) at 67 m. Take all from the left locker. Step one block right of the checkpoint and drill down to [copper](captures-126/Copper.png). The loose Scrap and the extra checkpoint belong to this practice shift.

**Evidence and choices** · The .126 release record and sections 08A and 08D identify the five actions, the machinery, both periods and the depth range. The original mill audio is lost. The [replacement recordings and synthesized effects](../../sound/mill/README.md), division of machinery between loops, levels, linear fade and exact switch times are reconstruction choices. The machinery starts with the .121 score. The work sounds change with the .124 vegetation. The meadow calls and repeats belong to later releases. Build 45 adds no save fields. An empty `-mill` slot reads `-moths` first and leaves the .125 shift intact.

**Checks** · Render past both seams at 44.1 and 48 kHz. Verify gain, independent restart offsets, delayed decoding, mute, pause, hidden tabs and shift resets. Test the tick before the switch and the switch itself. Follow the practice route with Music at zero and count actual audio starts for the pickups, locker, landing and copper cut.

## Restored v0.0.125 · Soot Moths

**Look beside the cabin** · [Watch the meadow change up close](captures-125/SootMoths.mp4) in a silent gameplay clip. A butterfly bobs over the grass just right of Bosse. During the first survey warning it keeps its colour. Even when [the picture starts to come apart](captures-125/Break.png), the wildflowers are still bright. When the last strip of lake disappears, look again. A [soot moth](captures-125/SootMoth.png) flutters on chipped wings. The [flowers hang head down](captures-125/Wilted.png). A few stems carry a second pod.

**Worksite wildlife** · The four moths keep the horizontal range and rhythm of the original butterflies. Two fly higher to clear the slope and [Nia’s truck](captures-125/Town.png). Each wingbeat has three poses. Reduced motion holds their wings open and stops the bobbing. The flowers grow from the same seeded stems. Their petals sag, split or trail a thread of pollen. The hover labels change from **Butterfly** and **Wildflower** to **Soot moth** and **Wilted flower**. Only the visible pixels of each flower head carry its label. Neither moths nor wildflowers can be collected. The greenhouse crops, harvest rules, voices and score are unchanged.

**Practice** · Export your shift first. R → **Start by the butterflies** or import the .125 practice save. Start just west of the cabin at seed 31. Both surveys are filed and Finn is home. Watch for six seconds, then point to the moth above Bosse’s right shoulder and the petals to his left. The first moth stays in view on a [narrow screen](captures-125/Phone.png).

**Evidence and choices** · The .125 release record and section 08B specify grimy moths and mutated, wilted flowers. The sprites, colours, forked stems, two adjusted flight heights, hover text, reduced motion and practice position are reconstructions. Both changes use the .124 worksite transition at 5.05 seconds. An older shift where the lake has already failed opens with the new wildlife in place. Build 45 adds no fields. An empty `-moths` slot reads `-ashfall` first and preserves that shift.

**Checks** · Compare both sides of tick 606, all four paths and three poses. Switch back to a green meadow with the same seed. Check the hover labels on desktop and phone, then reload with reduced motion. A separate comparison with the .92 renderer matched 64 healthy butterfly samples, 48 uncut trees and both grass layers across three seeds.

## Restored v0.0.124 · Ashfall

**The same clearing** · [Watch the lake fail](captures-124/Ashfall.mp4) in a silent clip from the standalone game. In .123, one crown gives the trick away when the axe hits. This time Bosse can stand still. [The trees stay green](captures-124/Grove.png) as the first strips of sky tear. [Factory windows show through](captures-124/Failure.png). When the last piece of lake goes, [every tree is bare](captures-124/Ashfall.png). Grey and brown grass traces the edge of the soil. Pieces of ash catch the light as they drift across the works.

**Timing** · The first survey warning can show the mill briefly without changing the plants. After both filings, the permanent picture loss runs from 1.15 to 5.05 seconds. At tick 606 of the six-second failure the trees and grass switch together and ash replaces the bright surface motes. The broadcast station still arrives on tick 720. The saved collapse clock controls the change, including after a pause or reload. Build 45 needs no new field. An empty `-ashfall` slot reads `-deadwood` first and leaves the old shift intact.

**What still works** · Keep each tree’s position, roots, bark, branch pattern and yield. The hover label follows the exposed branches and trunk. Gaps where the crown used to be are clear. The axe keeps its original reach. A cut still takes three swings, then a 0.75-second fall. The stump grows a forked shoot and the tree comes back bare after 180 seconds. Wild ground cover changes colour down the cliff edges. At [the town lift](captures-124/Town.png), the ladder, people and buildings stand out against the works. Crops in the greenhouse keep their own growth stages. Flowers and butterflies survive this release. Their replacements belong to .125.

**Practice** · Export first. R → **Start at ashfall** or import the .124 practice save. The two records are filed, Finn is home and Bosse has 45 ¤. The warning has just ended. Watch for six seconds in the same seed 31 clearing as Deadwood. Hold left click on the lower trunk just to the right of Bosse. He receives [five wood](captures-124/Timber.png) when the tree lands.

**Evidence and choices** · The release record and section 08B specify the bare trees, dead grass and drifting ash. We tied the change to the last strip of lake. The precise timing, dry colours, bare shoots, ash movement and practice setup are reconstructions. The ash uses two distances behind people and buildings. Its position follows the saved play clock. Reduced motion holds the flakes still, including in the [narrow phone layout](captures-124/Mobile.png). The later errors and tearing foliage belong to .131.

**Checks** · A separate pixel comparison against the recovered .92 renderer matched all 48 sampled healthy trees and both layers of grass across seeds 6, 31 and 840. The dry pass preserved the wildflower pixels and ground cover outlines. Compare ticks 605 and 606, then load a healthy shift with the same seed. Check the tree outlines under the pointer, both grass layers, regrowth, surviving blooms and butterflies. Compare moving and reduced-motion ash and check below ground. Resume an old cut halfway through its fall. Pause the practice shift, reload after the last strip disappears and confirm the station and wood each arrive once.

## Restored v0.0.123 · Deadwood

**The first clue** · [Watch the three swings](captures-123/Deadwood.mp4) in a silent clip from the practice save. The lake looks fine. On the first two swings the tree shudders, chips fly and the crown stays green. On the third swing [the leaves disappear in one frame](captures-123/Cut.png). The same trunk and bare branches [topple away from Bosse](captures-123/Topple.png). The tree beside it still has all its leaves. There is no announcement or change of scenery. A player can see this before building the cabin.

**The cut** · Hold left click on a nearby trunk. The original axe hits on ticks 34, 77 and 120. Releasing or moving before the last hit cancels the attempt. After that hit the player can let go and walk away. The tree falls for 90 more ticks at 120 Hz, exactly 0.75 seconds of play. It stays opaque until impact.

**The wood** · The starter tree gives four wood. Other trees give four, five or six according to their original height. At impact, count one tree in Statistics, put as much wood as fits into the pack and leave the rest at the stump. Use the existing timber sound and chance of a voiced reaction. While the starter tree falls, hold the cabin directions and conversation until the wood has arrived. Regrowth takes 180 seconds with the roots supported. Digging under the roots and Bea’s landing still follow their own .92 rules.

**Continuity** · Build 45 adds `fallingTree` only between the final strike and impact. Save the tree column, direction and elapsed ticks alongside a fresh stump. Derive the tree and yield from the grove seed on load. A pause, the backpack, time away or a temporary trip off the surface map holds a pending fall. An unfinished swing still resets on reload. The new `-deadwood` slot reads `-broadcast` first when empty and leaves the .122 shift intact.

**Practice** · Export first. R → **Start at the tree** or import the .123 practice save. Seed 31 places Bosse one block left of [a full-grown tree](captures-123/Grove.png) in a level clearing. Hold on the lower trunk for one second. Look for [five wood](captures-123/Timber.png) when it lands.

**Evidence and choices** · Section 08B gives the abrupt reveal, duration and yield. The .92 renderer builds each tree from a seed. Reuse its branches and bark, then expose the fine forks that would have been hidden by the crown. Those twig shapes, the pivot at the stump, impact dust, practice location and mid-fall save behaviour are reconstructions. The unrelated cloud edge was already corrected in the .105 restoration. A check now covers the seam of the repeating sky. The worksite’s permanent bare trees, dead grass and ash belong to .124.

**Checks** · Compare both fall directions, working and failed skies, and all three yields. Release early, save just after the cut, reload midway and fill the pack before impact. Check that the payout and tree count happen once, followed by a sapling and a fresh crown.

## Restored v0.0.122 · Dead Air

**Follow the cable** · Once the lake has completely failed, listen underground. The bird sounds just like the one at the landing. Follow the violet cable sideways to a [bank of monitors](captures-122/Station.png). Twenty-four towns see the same lake, the same boat and the same three birds in exactly the same places. The red screen in the middle belongs to Mellanland.

**Inspect the desk** · Press E near the centre to read [Line 13](captures-122/Line13.png). “24 of 25 skies delivered. Service target met.” Someone has left a handwritten note. “Leave the birds on.” Inspection adds Line 13 to Expedition in the Codex and copies the receiver to the town lift. The picture over the valley stays broken. Restoring it, tuning to remote channels and hearing their local sounds belong to .132–.134.

**Salvage** · After inspection, hold right-click or use Hand on a nearby monitor. Releasing early cancels the 15 strikes. The pack must accept all 10 scrap at once. Recycling removes the equipment, its cable and the sound. The room stays open, and the lift keeps the receiver copy. Opening it again pays nothing and leaves the surveys, Finn and the worksite score alone.

**Siting and saves** · At the last tick of the six-second failure, look for a 19 × 9 site with its floor 65–295 m down. Cut eight rows of untouched dirt above the floor. Keep clear of water, ore, explored ground, shafts, galleries, service lines, loose items and player structures. Prefer a dirt rim and a buried cable. In crowded terrain the rim and cable can also cross dry, untouched air. If no site fits, leave the map alone and retry on the next load. Protect the central 13 × 7 bank and its footing until recycling. Leave access at both ends.

Build 45 keeps the site coordinates, cable side, inspection and salvage in `broadcast`. An empty `-broadcast` slot reads `-piece` first and preserves earlier saves. A completed failure in an older shift qualifies on load. A temporary mine in a legacy shift leaves the station on the permanent map. The receiver stays silent and hidden during that trip.

**Practice** · Export first. R → **Start at the broadcast station** or the .122 practice JSON puts Bosse at the [89 m cable junction](captures-122/Junction.png) after Finn’s return. Walk right about 25 m and stop under the failed screen. The short approach tunnel and checkpoint belong to this practice shift. Walk left to ride back to town.

**Evidence and choices** · Sections 08C and 12E give the dimensions, destination order, first two calls, note, salvage terms and practice depth. The station artwork, most report text, 32 m cable, placement search, Codex entry and read-only lift copy are reconstructions. The original station tape is missing. The [tape recipe](../../tools/receiver.sh) repeats the surviving .92 arrival bird in an exact ten-second loop. Calls start at 0.35 and 2.42 seconds. We placed the double call at 5.20 and 5.62 seconds and left the last four seconds quiet. We used the proposed 24-tile hearing radius beyond the walls. Distance lowers the volume and filters out high frequencies. Voices and warnings reduce the current level to a quarter. The music fader leaves the recording alone.

**Checks** · Compare both cable directions and migrate a collapsed .121 shift. Test the temporary mine, blocked imports, attempted construction, falling blocks, a full pack, an interrupted hold and a second salvage attempt. Compare the 24 live pictures and all 25 labels at desktop and phone widths. Listen on both sides, mute, pause, hide the tab, then reload after salvage and reopen the lift copy.

## Restored v0.0.121 · Piece Rate

**Watch the clouds** · [Bo’s crash](captures-121/Bo.png) shifts a sliver of cloud above the pit. [Bea’s landing](captures-121/Bea.png) tears a different cloud just left of the treetop. Both slips last 0.18 seconds. The captures show the game scene without the HUD. The landing countdowns drive the picture, so a skip bypasses the glitch and a save during the impact preserves its timing. Reduced motion dims the same patch. Nia still gets the stronger defect and a brief music dip.

**Listen at the lift** · The first filing disturbs the picture while the lake music plays on. When the six-second failure begins, the first strike of *Piece Rate* starts a new phrase. The stamp press, electric bass, worn piano and struck steel belong to the score. Lowering Music to zero silences all four. The next worksite arrangement is *The Settling Pond*. Its piano leaves space for a low woodwind. These two recordings bring the score to thirteen.

**Timing** · Prepare *Piece Rate* when Bosse reaches the surface with the last survey. Wait for the collapse itself before playing it. The first worksite entry skips the usual residence delay, plays from bar one and sets the clock for subsequent tracks. Two minutes of audible playback in the valley or a return from another region changes the arrangement. Ordinary changes keep the phrase, 1.25-second wait and 0.78-second exponential crossfade. Descend to 9 m to leave the surface score and return to 5 m to hear it again. Preparing a recording or turning back early consumes no play.

**Continuity** · Mute, pause, hidden tabs and zero music volume hold the playback clock. A failure during silence leaves bar one for the first audible worksite visit. The player remembers the rotation for this shift in this session. A full reload or import opens a revealed valley with *Piece Rate* again. Build 45 retains the .120 save format. The new `-piece` slot reads `-surface` first when empty and leaves it untouched.

**Practice** · Export first. R → **Start at the signal fault** or import the .121 practice JSON. Let the lake theme settle, then walk right to the lift with Finn. Walk left to the ladder, descend to 14 m and listen for Topsoil. Climb back to hear *The Settling Pond*. R → **Start at both surveys** includes the three-second warning.

**Evidence and choices** · Sections 08A and 08D specify the landing durations, different placements, track titles, press arrangement, first bar and alternation. Neither industrial recording survives. The [new music and press sample](../../music/README.md) were generated with Sound for this restoration. The cloud positions, exact arrangements and choice to cue the press at the start of collapse are reconstructed. A short 0.04-second crossfade time constant lets that first strike through. The .120 tag preserves the earlier reveal. The station, industrial ambience and altered birds belong to later builds.

**Checks** · Compare landing frames at three aspect ratios, including reduced motion. Check the actual Web Audio starts on the lift and ladder route, the two-minute rotations, pause and mute, late decoding and both stereo loop joins at 44.1 and 48 kHz. Migrate a .120 shift partway through the failure without duplicating a filing.

## Restored v0.0.120 · Surface Signal

**The lake follows the story** · The shift clock can pass 30 or 50 minutes without disturbing the view. Watch the sky when Nia lands and when Bosse files surveys at the town lift.

| Event | Picture and sound |
|---|---|
| [Nia’s truck lands](captures-120/Nia.png) | A narrow slip in the sky and a brief dip in music. The score continues in place. The radio call and the mechanic’s first line are separate cues. Skipping past the landing skips the defect. |
| First distinct survey filed | A [three-second warning](captures-120/Warning.png). A band of factory windows cuts across the mountains. Then the lake comes back. |
| Second distinct survey filed | The [picture breaks up](captures-120/Breaking.png) over six seconds. The [working valley](captures-120/Mill.png) remains. Bosse can move throughout. |
| Both filed together | Run the warning once, then the full failure. Filing the second record during a warning lets the warning finish. |

**Who gets paid** · Rootwild earns 45 ¤. Bringing Finn back from Glass Hollow counts as a filing and earns no recorder fee. Bringing the recorder instead earns 95 ¤ and leaves Finn assigned below. Either order reaches the same valley. The lift commits each distinct record once. Collecting a report, escorting Finn, accepting a contract, producing an ingot or losing unfiled cargo cannot substitute for a filing. In the older separate mines, Glass Hollow opens after Rootwild. Finn’s recorded outcome distinguishes a Glass Hollow filing from repeat Rootwild payments.

**Continuity** · Use the existing flight countdown for Nia. The survey records themselves queue the other two events. Advance them at 120 ticks per second of active play through 1 m below the surface. Pause, the pack, deeper travel, separate mine trips and time away hold the current frame of the failure. Reduced motion uses a dim band and a dissolve. Resuming a shift or revisiting the lift gives no extra payment or repeat performance.

**Saves** · Build 45 now stores `scenery.warning` from 0 to 360 and `scenery.collapse` from 0 to 720. The new `-surface` slot reads `-signal` first when empty and leaves the original intact. Drop .119 exposure. If the timer had already started a collapse, retain its progress with `inherited` and mark the warning spent. This grants no survey credit. For older shifts still showing the lake, play any unseen events earned by filed records on the next eligible surface visit.

**Practice** · Export first. R → **Start at the signal fault** or the .120 practice save puts [Bosse and Finn](captures-120/Finn.png) west of the lift with Rootwild already filed and its warning spent. Walk right to file Glass Hollow. R → **Start at both surveys** carries both reports and Finn to test the full sequence. The ladder at either start descends 14 m.

**Evidence and choices** · Sections 01D, 07D, 08A and 12E identify the milestones, lengths, lift and practice route. The precise visual pulses and gain are reconstructed. The touchdown defect lasts 0.4 s and targets 40% of the current music level. The first three warning stutters take their timing from the later 08E notes. The migration rules and combined practice start are restoration choices. The handoff mentions an automatic exchange superseded in .129 but gives no earlier script or introduction date. The reveal stays uninterrupted. Bo and Bea’s landing effects and industrial tracks belong to .121. The .119 tag preserves the timed prototype.

**Checks** · Simulation tests exercise six filing routes, exact payouts, both Finn outcomes, repeated lift visits, lost cargo, legacy trips, touchdown, skipped dialogue, the music level, old saves and malformed counters. Pixel tests compare the healthy view to all three surviving career views. Offline Chromium drives both starts, descends during failure, checks pause and pack, reloads with reduced motion and walks under mute through the reveal.

## Restored v0.0.119 · Signal Clip

**Historical scope** · Sections 01D and 08A record three numbers for this prototype. Faults start at 30 minutes. The picture fails at 50 minutes with 60 seconds of surface exposure. This build preserves the short-lived timer. In .120, Nia and the survey filings take its place.

**What Bosse sees** · The [lake](captures-119/Lake.png) slips sideways for a fraction of a second, then looks fine. Later faults show narrow strips of a different valley. The [picture breaks up](captures-119/Breaking.png) until the [mill](captures-119/Mill.png) fills the background. Ore wagons pass the lit sheds. Warning lights blink through the smoke. Nobody stops work to explain. Bosse can move throughout. Town buildings, foliage, characters, controls, dialogue, voices and the existing score carry over from .118.

| Active shift time | What advances |
|---|---|
| Before 30:00 | The original lake and any existing career scenery draw normally. No exposure accrues. |
| From 30:00 | At the surface through 1 m, count exposure across visits. A 0.4 s fault occurs at 0, 11, 26, 40 and 52 seconds of each exposed minute. The first is a slip in the sky. |
| From 50:00 | Once exposure reaches 60 seconds, start the failure on the surface. If Bosse is still below 1 m, wait for his return. |
| During the six-second failure | Hold progress underground. Permanent loss spreads across the image from 1.15 to 5.05 s. Reduced motion gives a steady dim band for faults and a dissolve during failure. |
| After the failure | Keep the working valley for this shift, including after reload. |

**Evidence and choices** · The handoff leaves the start of exposure, repeat pattern and original art unresolved. This reconstruction counts cumulative exposure from the first fault. The interval pattern and new pixel art are reconstructions. The six seconds, 1 m boundary, motion preference, timing of permanent loss and suspension rules come from the later description in 08A–B. The surviving lake renderer and career skyline provide the visual reference. The timer runs independently of Nia, survey credit and Finn. Landing effects, industrial music, the station, changes to plant and animal life, reactions and diagnostic windows belong to later builds.

**Saves** · The shift clock advances in steps of 1/120 s during play, including time underground. Pause, the pack, story scenes, factory-only updates and time away give no signal progress. Save build 45 gains `scenery.faultTicks` for the exposed clock and `scenery.collapse` for the transition, from 0 to 720. The new `-signal` slot reads `-reclaim` first when empty. Older shifts keep their play time and start with zero exposure, even after 50 minutes. The .118 slot stays intact.

**Practice** · Export first. R → **Start at the signal fault** starts at 29:57. R → **Start at the signal crash** or the .119 practice save starts at 49:57 with 59 seconds of exposure. Both place Bosse over a 14 m ladder by the town lift. Stay put for three seconds to trigger the event. Use S to descend, then W to return.

**Checks** · The simulation exercises both thresholds, fragmented exposure, the old lift mines, partial saves, invalid counters and migration. Pixel comparisons cover the healthy lake at all three career link levels, fault strength, motion preferences and the edges of the valley. Offline Chromium drives both starts, pauses mid-failure, opens the pack, descends and climbs, reloads during the transition and walks under mute through the final reveal.

## Restored v0.0.118 · Drag to Dismantle

**Controls** · After Bea’s lesson, start within five blocks and right-drag, hold Shift and left-drag, or select Remove and drag with a mouse or finger. A tap or click recovers a single eligible piece. Orange minus signs and a count show what will return to the backpack. A red cross marks the first stop. Release to collect the continuous run up to that stop. Esc, a tool change or an interrupted gesture cancels the preview.

**What comes back** · Follow one material at a time. Recover one plank for each platform, one kit for each ladder section, or one matching block or fitting per cell. Platforms and paved walkways are distinct. A tube over a rung comes off first. A lantern in front of a wall comes off first. Each layer needs its own gesture. Individual machines, furniture, lockers and checkpoints keep their single-object controls. The held salvage action still takes priority on a LIVE-A room or the Dispatch Yard track.

**Stops** · Check the live world and pack again on release. Stop at a gap, different material, protected section, active freight route, occupied or reserved shelf, or the first refund that cannot fit. A brace, hearth or checkpoint must be packed before its supporting floor. When an unsupported folding bench or grow bed would also return to the pack, allow room for it and any ripe tomato. Count each fixture once across its whole footprint. The preview uses a copy of the real backpack so partial stacks, rotation and the shape of the remaining spaces all matter.

**Solids and saves** · A new `placedSolids` list on each terrain records the cell indices of solid fill placed during normal play after Bea’s lesson. A falling sand or gravel block carries its marker with it. Drilling or reclaiming a marked tile clears the marker. Removing a block this way gives back its material without increasing mining statistics. Natural terrain and blocks from pre-.118 saves still need the drill, even beside identical new material. Old saves have no markers. Build 45 continues in a separate `-reclaim` slot, reading `-building` first when empty. Store only completed work. The old surface and dive maps keep separate records.

**Practice** · Export the current shift, then use R → **Start at the dismantling site** or import the .118 practice save. Start at the left edge of the [roof](captures-118/Roof.png) and right-drag past the lamp to recover six new bricks. Shift-drag right over the [shelves](captures-118/Shelf.png) to recover three empty units while the copper ingots stay put. Select Remove and drag left along the [bridge](captures-118/Bridge.png) for four planks. Rebuild it with slot 3.

**Evidence and choices** · Section 03C records the controls, orange preview, stop conditions and ownership rule. The exact path for a removal is unspecified. This restoration reuses .117 geometry for all 17 materials. Either end of a bent tube or pipe can be the start. Follow the connected leg when only one matches, otherwise take the longer axis first and go horizontally on ties. The red cross, minus signs and practice layout are reconstruction choices.

**Checks** · Offline Chromium exercises all three controls, cancellation, a shelf filled after preview, the older roof after reload and the hotbar counts. Simulation tests cover forward and reverse runs, changing reach or capacity, mixed materials, layered construction, bench and crop refunds, active freight, gravity across saves, drilling, invalid markers, surface and dive transfers, and .117 migration.

## Restored v0.0.117 · Drag to Build

**Controls** · After Bea’s lesson, equip a material. Click or tap for one piece. To build a line, start within five blocks and drag. The line can extend beyond reach. Blue marks sections already in place, green shows what the pack can buy, and red marks the first stop. The label counts only new pieces. Release to place them. Esc cancels and leaves the tool selected. With Wooden shelf selected, a click opens a shelf within the usual storage range. A drag from the same shelf extends it.

| Material | Path |
|---|---|
| Ladder | Up or down the starting column, as in .116 |
| Platform, paved walkway | Across the starting row, even on a steep drag |
| Dirt, sand, gravel, clay, stone, glass, brick, paver | Along the longer axis |
| Wooden shelf, brick wall, framed window, mine lantern | Along the longer axis |
| Pipe, glass tube | Along the longer axis first, then one turn to the pointer |

**Release** · Check reach, stock and the live world again. Place consecutive valid cells up to the first obstruction or shortage. A blocked bend stops the run, even if the other corner is clear. Each new cell uses its single-piece placement checks. A solid stops at Bosse. A single click at his feet can still lift him onto a block if there is headroom. New pieces keep clear of the burrower. Pipes, tubes, platforms and fittings need dry cells. Solid fill displaces water and loose sand and gravel still fall. A foreground fitting can leave its brick wall intact. A tube can cross a ladder and carry freight. A wooden platform and paved walkway are distinct materials. Pumps, valves, terminals, braces, hearths and other individual fixtures keep their original controls.

**Practice** · Export the current shift, then use R → **Start at the building site** or import the .117 practice save. The seed 6 site has twelve of each hotbar material. The single shelf is too small for the stack waiting at Verksta. [Extend it two spaces right](captures-117/Shelf.png). Select slot 2 and drag from the first empty cell after the glass tube to the cell above the terminal. [Six tubes complete the bend](captures-117/Tube.png). Verksta sends three copper ingots. Use slot 3 to [bridge the four-cell trench](captures-117/Bridge.png) and click the shelf to inspect the delivery.

**Evidence and choices** · The .117 record and section 03C specify the path families, shelf gestures and release checks. The record leaves exact ties and bend order open. Here a tie goes horizontally, and a pipe or tube takes its longer leg first. This restoration carries forward the .116 colours and placement up to a blockage. An identical tile already in the map is free, regardless of who put it there. The site is a new practice layout. Drag dismantling and tracking player-placed solids belong to .118.

**Saves and checks** · Save build 45 is unchanged. The new `-building` slot reads the .116 `-freight` slot first when empty and leaves it intact. Only completed placements enter a save. The 17-tool suite checks geometry, costs, repeat runs, water, clearance, gravity and reloading. The input tests use a mouse and touch in Chromium, including cancelled previews, a stock change just before release and a real delivery through the elbow.

## Restored v0.0.116 · Ladders Carry Cargo

**Building a run** · After Bea’s lesson, select Ladder. Click or tap to place one section, or start within five blocks and drag up or down. The run stays in the starting column. A blue outline marks existing sections, green shows new rungs and red marks the first blocked cell. The mouse tooltip counts the kits needed. Esc cancels and leaves Ladder selected. The lesson and the B shortcut keep their original controls.

**Release** · Check reach, clearance and stock again when the button or finger lifts. Place the continuous legal part of the run and stop at the first obstruction or shortage. The five-block limit applies to the first cell. A run can extend farther. Crossing an existing section costs nothing, including one with a glass tube across it. Each new rung consumes one kit and adds one to the lifetime ladder count. As in .92, Bosse can put a ladder directly under his feet.

**Freight** · Building Verksta lights the right rail on old and new ladders. No extra recipe or pipe stock is required. A continuous column carries capsules both ways. Run a glass tube east from Verksta’s socket and join it to the ladder. A terminal beside the rungs can serve a shelf wall. Connected benches can use that stock too. Parallel ladders stay separate until the player makes a junction, for example by placing a glass tube over one rung. The water system remains independent.

**Delivery and saves** · Each capsule retains its original path and elapsed time, even if a shorter route opens. A rung in use resists dismantling until the delivery finishes. Auto-send keeps cargo in Output if the connection breaks or the shelves fill. Auto-fill requests only what fits in the Feeder. The warehouse still takes 0.45 seconds plus one ninth of a second per edge. A saved route must have a valid connection at every step. Save build 45 is unchanged. The new `-freight` slot reads `-ladders` first when empty and preserves the .115 shift.

**Practice** · Export the current shift, then choose R → **Start at the freight ladder** or import the .116 practice save. The seed 6 shaft has one rung, twelve kits and three Copper ingots waiting in Verksta. [Drag down six spaces](captures-116/Ladder-Preview.png) to the floor beside the terminal and release. The [orange capsule](captures-116/Freight-Rail.png) travels 23 edges in about three seconds. Tap A, hold S down to 4 m, then press E. The [three ingots](captures-116/Warehouse-Wall.png) occupy two of the six shelf cells.

**Evidence and choices** · Sections 03C and 05C specify vertical placement, activation by Verksta, mint rail lights, separate shafts and fixed routes. The .92 game already allowed tubes on ladder cells and used edge connections. This restoration accepts a tube or terminal on any shared edge and keeps a tube over a rung as an explicit junction. The practice layout, preview colours and placement up to a blockage are reconstruction choices. Dragging other materials belongs to .117 and dragging to dismantle to .118.

**Checks** · Browser tests cover mouse and touch input, cancellation, an obstruction appearing before release, existing rungs, exact reach, low stock and a working delivery. Routing tests cover parallel shafts, the folding bench, two-way transfers, a full wall, a nearly full Feeder, in-flight saves and invalid crossings. All 300 rungs from the .115 fitted practice start gain freight capability on load. In a separate comparison, we saved eight Scrap mid-flight in the archived .115 build. The .116 build resumed the same 300-cell route at 15 seconds elapsed. Once the delivery landed, we removed the glass tubes along the shaft and sent all eight back by ladder.

## Restored v0.0.115 · Faster Ladders

Hold **W** to climb and **S** to descend. Release to hang in place. Move sideways to leave the ladder or press Space to jump off. The two directions have the same speed. A block is one metre and takes up 16 pixels.

| Equipment | Blocks/s | Pixels/s | 300 m each way | 600 m round trip |
|---|---:|---:|---:|---:|
| Standard | 16 | 256 | 18.75 s | 37.5 s |
| Ladder counterweight | 24 | 384 | 12.5 s | 25 s |

**Balance** · The .92 ladder ran at 65 pixels/s. Its 300 m climb took about 74 seconds. In the .115 comparison, 75 consecutive jumps up platforms four metres apart took 42.5 seconds. The test uses standard movement, no upgrades, a straight column and an immediate jump on every landing. The standard ladder now beats that route by 23.75 seconds on the way up. These times use the simulation clock and exclude stops.

**Verksta** · The .92 folding bench already offered the one-time Ladder counterweight after Verksta was built. In the [crafting pattern](captures-115/Counterweight.png), put one Scrap in the first cell and another in the third cell of the top row. Fill the second column with three Pavers. The bench shows the change from 16 to 24 blocks/s. After installation, check P → Statistics → Movement. The original 50% multiplier and saved fitting still apply. The new `-ladders` slot reads `-town` first when empty and leaves the .114 save intact. Save build 45 is unchanged.

**Practice** · Export the current shift before using R. **Start at the 300 m ladder** and the .115 practice save place Gidd [at the top of the shaft](captures-115/Ladder-Trial.png) beside a folding bench with the five ingredients. **Start with the counterweight** spends the same parts and begins with it installed. Both starts use a dry shaft just west of town on seed 13. The [floor at 300 m](captures-115/Shaft-Floor.png) marks the turnaround. Only the practice starts add this shaft and bench.

**Evidence and choices** · The handoff specifies both speeds and a 300 m test in both directions. The practice layout, comparison route and handling at the ends are reconstruction choices. Exact contact with the floor ends the descent safely. Holding S there leaves the ground intact. Stepping sideways clears ladder motion before gravity takes over. A fall beyond the rungs can still hurt with impact damage enabled. Freight routing and drag placement belong to .116.

**Checks** · At 120 ticks per second each direction takes 2,250 ticks normally and 1,500 with the fitting. Tests follow the feet every tick, check the endpoints and stop mid-shaft. A separate check covers every length from 1 to 300 m plus a run to the 1,304 m floor, starting at the surface and again at 1,000 m. Tests also cover reversing, dismounts, a 15 m fall, the bench recipe, duplicate installation, movement statistics and loading a fitted shift.

## Restored v0.0.114 · Town and Topsoil

**Rotation** · The surface and Topsoil now have three arrangements apiece. The first draw in each region can select any of its three tracks. Subsequent plays choose between the other two with equal probability. Each region remembers its own last play. For example, after *Jetty* → *Shale* → town, the surface choice is *Meadow* or *Orchard*. The five deeper themes continue to loop individually. The score now contains eleven tracks.

| Region | Arrangements | Listening cues |
|---|---|---|
| Town and surface | Meadow, Orchard, Jetty | Picked strings, skipping mandolin and clarinet, then rocking guitar and accordion |
| Topsoil | Shale, Root Cellar, Seepwater | Glass mallets, plucked low strings and shaker, then vibraphone and electric piano |

**Timing** · Entering a different region still takes 1.25 seconds of residence. The recording joins at the current phrase. A short reversal leaves the last-played list intact. After 120 seconds of playback in the same early region, another arrangement comes in at the same beat. The game prepares that choice during the final three-second bar. Crossing into a different region takes priority. The two-track cache, exponential crossfade and five-second cutoff carry over from .113.

**Playback and saves** · Pause, master mute, zero music volume and hiding the tab freeze both clocks. Resuming in place keeps the recording and time left before rotation. Speech can lower the music without interrupting it. Starting a new shift resets the phrase clock. The two last-played choices live in memory until the page reloads. Build 45 is unchanged. The new `-town` slot reads `-biomes` first when empty and preserves the .113 shift.

**Practice** · Export the current shift. Choose R → **Start at the soundcheck ladder** or import the .114 practice save. Listen in town, then hold S to the checkpoint at 14 m. Wait for the underground track. Press E twice to ride back and let the next town track start. Press E and choose **Ride down** to revisit Topsoil. The ladder and checkpoint come from .112.

**Evidence and choices** · The handoff specifies three arrangements per region, no immediate repetition, the three surface names and the Shale family. The original music files and the two other Topsoil names are missing. *Root Cellar* and *Seepwater* are new titles. We generated four new instrumentals with Sound for this restoration. Rotation on return and after a full play, equal odds and the lifetime of the selection history are reconstruction choices. The [score archive](../../music/README.md) records the masters and loop edits. The .115 ladder changes remain separate.

**Checks** · Tests exercise all first draws and permitted follow-ups, independent histories, short visits, a crossing during the final bar, a mid-phrase start, pauses and long stays underground. Browser checks compare six distinct stereo recordings, ride the checkpoint four times, verify playback after mute and pause, and migrate a .113 tour.

## Restored v0.0.113 · A Theme for Every Biome

**Music follows the rock** · The score reads the same layer as the HUD at Gidd’s column and depth. Walking sideways across a sloping boundary can change the music. Rootwild and Glass Hollow are survey areas. Each contains several layers. On the seed 6 kilometre approach, the survey registers at 1,000 m while *Faulted Rock* continues until the local Lower Svavel contact at 1,009 m. Legacy dives keep their shallower boundaries, including the thin Topsoil in Glass Hollow.

| Layer | Track | Sound | Tour stop |
|---|---|---|---|
| Surface | Meadow | Picked strings and woodwind | Town lift |
| Topsoil | Shale | Glassy mallets and bass | 44 m |
| Grey rock | Grey Rock | Marimba and bass clarinet | 333 m |
| Svavel Rift | Svavel Rift | Guitar, hand drums and warm bass | 432 m |
| Norrsken Deep | A Sky Underground | Flute, harp and bowed harmonics | 650 m |
| Faulted rock | Faulted Rock | Low strings and uneven woodblock accents | 793 m |
| Lower Svavel Rift | Lower Svavel Rift | Low synth pulse, chimes and flugelhorn | 1,115 m |

**Transitions** · The surface threshold remains 9 m going down and 5 m going up. A direct ride from a deep layer to 6–8 m selects Topsoil. Other transitions follow the geological boundary in either direction. A stay of 1.25 seconds starts the change. Short excursions cancel when Gidd turns back. The two-minute phrase continues across a ride without playing the intervening layers. The .112 crossfade, speech and pause controls carry over. The game decodes tracks on demand and caches two loops. A fading source can finish after its buffer leaves the cache.

**Practice and saves** · Export first. R → **Start the biome tour** puts Gidd with a copper drill at the [town lift](captures-113/Town-Lift.png). Press E and choose **Ride down** beside any layer. The six checkpoints stand on existing dry ledges in seed 6. The table gives their depths. At [Norrsken Deep](captures-113/Norrsken-Deep.png), stand still to hear the flute under the aurora. Press E twice to return. The tour only replaces the active shift. The separate `-biomes` slot reads `-descent` first when empty. Save build 45 is unchanged.

**Reconstruction choices** · The handoff identifies the regions, track keys and the name and instrumentation of *A Sky Underground*. The original recordings remain missing. We generated five new instrumentals with Sound using the .112 tempo and harmonic brief. The other four titles use the layer names. Their arrangements, the practice tour and the 6–8 m rule for direct rides are restoration choices. The [score archive](../../music/README.md) records the masters and loop edits. The .114 variations, later industrial score and Lower Norrsken extension remain separate.

**Checks** · Tests sample both sides of each contact across three connected seeds and both older dives. They cover sideways crossings, a brief reversal, the fixed kilometre milestone, long checkpoint jumps, the six tour rides, stereo loop boundaries, the shared clock, cache size, save migration and a deep reload.

## Restored v0.0.112 · Music for the Descent

**Evidence and scope** · The release record identifies .112 as the first score. Only references to the descent audio and soundtrack archives survived. Neither the recordings nor the number of regions could be verified. For this restoration we chose two regions and generated two original instrumental loops with Sound. The track names and timing come from 08D, which describes several releases together. Their exact introduction dates remain uncertain. The separate biome themes belong to .113 and the extra early arrangements to .114.

**From town to the mine** · The opening keeps its original audio. After landing, *Meadow* uses soft plucked strings and airy replies on the surface, including the crash pit and greenhouse. Descending to 9 m brings in *Shale*, with a lower bass line and ringing mallets. It continues through the deep layers. Ascending to 5 m brings back *Meadow*. Between the boundaries the current track continues.

**Timing** · Each stereo loop lasts 40 bars in 4/4 at 80 BPM, or 120 seconds. Stay across the threshold for 1.25 seconds to switch. The incoming track joins at the same point in the bar and phrase. The two gains crossfade exponentially with a 0.78 second time constant. The outgoing source stops after five seconds. Checkpoint rides select only the destination. A change of shift resets the clock.

**Mixer** · P opens the music and voice controls. Defaults are 55% music and 85% voice. With Quiet music during speech on, audible speech lowers the score to 22% of its selected level. Preloaded lines and ambience do not trigger this. Pause, M, hiding the page or setting music to zero stops the score and keeps its position. Music at zero leaves voices and effects audible. The original rare pause loop and its achievement remain. The pause loop follows the music slider. The voice archive and pause menu share one setting.

**Continuity and practice** · The new `-descent` slot reads `-outcrops` first when empty. Build 45 saves are unchanged. Mixer preferences stay in browser storage across shifts. R → **Start at the soundcheck ladder** prepares a seed 6 descent beside the lift with a dry checkpoint at 14 m. Hold S until the ride prompt appears. Climb back with W or take the lift. The checkpoint now remains usable after releasing S on a ladder with solid floor underfoot. This fixes a missed interaction found during testing.

**Verification** · The [score archive notes](../../music/README.md) describe the lossless masters, loop edits and separate hashes. Browser tests render a loop boundary and transition, compare both channels to the expected mix, and check threshold reversals, source cleanup, speech, pause, visibility, muting, preference reload and checkpoint rides. The preserved .92 asset manifest still covers all original voices and the pause recording.

## Restored v0.0.111 · The First 100 m

**LIVE-A service hatch** · New landings use a single ladder down to the 14 m landing. Turn right to reach the original lockers five columns from the ladder. The left passage contains two stacks of scrap. The marker points back to the same ladder after you collect the seeds. Bosse’s original shaft, expiry, lunch and cabin performances remain in sequence. Earlier saves keep their existing two-ladder route.

**Shallow outcrops** · Within the recorded 31–94 m band, a dry passage extends one way and copper follows the opposite floor into a wall. Each seed has up to eight sites. A separate random sequence leaves the original seams, facility leads, rooms and water intact. The .111 save slot reads .110 if empty and adds outcrops only to undisturbed, unexplored patches. It records completion even when a site had to be skipped. Mining a seam and reloading cannot replenish it.

**Mos and freight** · One credit buys ten Dirt. A right-click in the freight backpack loads the whole stack. The chute totals complete lots across all staged stacks, displays the remainder and returns it to the pack on sale. A load of nine Dirt alone can be cleared or returned but cannot be sold. Other cargo keeps its unit prices and the standing copper order still pays its bonus.

**Reconstruction choices** · The handoff leaves the tunnel geometry, sign artwork, vein count, orientation and practice loadouts open. The ladder retains the surviving hatch and locker coordinates. Each new vein has five copper blocks. The two seed 6 practice starts are the ration hatch and the copper fork at 47 m with a checkpoint and 27 Dirt. The .112 soundtrack remains separate.

**Recreated captures** · Only the labels survive. These new screenshots show the [stone shelf](captures-111/Shelf.png), [bucket recipe guide](captures-111/Guide.png), [Pump 04 spill](captures-111/Spill.png) and [Verksta line](captures-111/Verksta.png). The spill view uses a tank brought to its release threshold.

## Restored v0.0.110 · The First Kilometre

**Connected mine** · The old seal opens at 704 m. Faulted rock begins at 704–724 m, with sloping cracks and branches of copper, gold and iron. Hot tubes and vents mark the Lower Svavel Rift at 1,000–1,020 m. The two bedrock rows now start at 1,304 m. The HUD, terrain and map read the contact at each column. Legacy dives still end at 420 m.

**Survey** · The first descent to 1,000 m permanently marks the crossing column on the chart and unlocks The first kilometre in Expedition. The brass plaque hangs from a cavern wall. Crossing elsewhere counts. The vibration sensor adds the six remaining violet cores to its usual targets within 240 m and drops each mined core from the list.

**Wolfram** · Fresh connected worlds place ordinary wolfram below 1,040 m. Copper can cut it in ten strikes for one ore. Two dense seams below 1,200 m contain two and three blocks. Each takes twelve steel strikes and yields two ore. Two earlier pairs of cores and one at each dense seam end require penetration 30. One strike yields three ore.

**Nia’s plan** · Return to town with steel installed and a finished plate in the pack, Verksta Outputs or warehouse. Nia supplies the plan free. Frame scrap on the left and silver contacts on the right between two horizontal wolfram plates. The bench recognises the 2 × 3 shape directly or through the recipe. The tip increases penetration from 20 to 30 while retaining the motor speed. The stamp line in 07E appears on the plan.

**Practice and checks** · R offers a 996 m approach with the crossing to the right and a 1,265 m seam with the survey recorded. Both seed 6 starts provide a checkpoint to the left, steel, a geological scanner, Motor II with the Glass Hollow wreck flag, a prepared line and a vibration sensor in slot 7. The offline tests walk the approach, check the chart and Codex, smelt dense ore, place the pattern freely and revisit the core after reloading.

**Continuity** · Build 45 reads the .109 slot into a separate kilometre slot. The extension replaces the old seal while retaining earlier digs, structures and deposits, including any earlier wolfram. New worlds reuse the upper random sequence and replace upper wolfram with sulphur. Above 5% coverage each discovery set uses a bitset. Sparse arrays remain readable. The 5 MB import cap, 1.5 s autosave interval and three-pixel map raster remain in place.

**Reconstruction choices** · The terrain algorithm, vein coordinates, plaque design, Codex prose, practice supplies and exact trigger feedback are reconstructed. The two new layer contacts roll independently of the fixed survey depth. Later music, return works, proposed puzzle changes and future lore remain outside this release.

## Restored v0.0.109 · Dispatch Yard

**Glass Hollow** · The optional LIVE-B yard spans 37 blocks at 620–675 m in the connected 704 m world. A 17-block conveyor crosses a flooded trench. The loader waits 300 ticks at each terminal and travels 16 blocks in 540 ticks. Boarding and leaving each take 78 ticks. The pallet can push a miner without dealing damage.

**Three routes** · Follow the loader, park it with a maintenance isolator or press E at the west pigeonhole to register as freight. Wait there for a west stop with time to board. Space jumps off. The east office archive can be copied with E after any crossing. A full eastbound pallet ride alone unlocks the separate departure-board clue. Open C → Expedition for the two records.

**Spoilers** · The Dispatch register records seventeen surveyors left behind. The departure board assigns the final seventeen occupied seats on Shuttle 17 to AZURITE. A tiny house is scratched beside seat 17.

**Salvage** · Copy the archive and park the loader. Hold on the track with Hand, Remove or right-click for 15 strikes. Releasing early cancels the attempt. The pack must accept all ten scrap. Recycling leaves 17 individually removable platforms. Both earned records survive dismantling.

**Reconstruction choices** · The room layout, four-cell water depth, pixel art, controls and exact record wording are reconstructed. The two isolator switches share a circuit. A moving loader finishes its current leg before parking. The vibration sensor points to the track centre until the archive is copied. The seed 6 practice start at 639 m supplies a checkpoint, steel drill, vibration sensor, drinks, ladders and planks. The .110 world extension and later story changes remain separate.

**Continuity and verification** · The dispatch slot reads .108 first. Migration looks for an untouched site and skips the yard if none remains. Displaced mineral deposits move to the trench lining. Saves retain the loader phase, registration, ride progress, isolator, independent records and salvage status. `tests/dispatch109.js` and `tests/dispatch109.py` cover seven seeds, all routes, jumps, timing, reloads, non-damaging contact, sensor retirement, interrupted recovery, pack capacity and the remaining track.

## Restored v0.0.108 · Silver and the Vibration Sensor

**Mining and production** · Glass Hollow contains two seams of two or three silver ore at 480–599 m. A copper bit meets the minimum penetration of 10. Each block has 9 HP and drops one ore. The furnace and press turn two silver and one fuel into one pack of silver contacts. Silver stacks to three and sells for 23 ¤ per ore. Contacts occupy one cell, stack to four and sell for 56 ¤ per pack. These values follow the material tables and later drill reference.

**Sensor** · At a folding bench lay scrap, silver contacts and scrap in one row. Equip the reusable vibration sensor and left-click underground. Each reading shows a direction, signal strength and site name. It consumes no charge and reveals no tiles. Outside 240 m the sensor reports no signal.

| Distance to nearest active site | Bars |
|---|---|
| Up to 32 m | 3 |
| Over 32 m through 96 m | 2 |
| Over 96 m through 240 m | 1 |

**Reconstruction choices** · The sensor uses straight-line distance from the miner’s foot cell and eight compass directions. It selects the nearest live target, including undiscovered sites. A LIVE-A facility goes quiet when both lockers are empty. The Second Drill goes quiet when the bank opens, and Pump 04 when the pressure hatch opens. The chosen anchors are the facility centre, the near edge of the bank and the cistern floor, each one cell above ground. The nearest-site rule, anchors, display, artwork and bench requirement are inferred. Dispatch Yard and later targets remain in their own releases.

**World and save continuity** · One vein per half of Glass Hollow favours exposed ledges and avoids Pump 04. A separate seed sequence preserves existing terrain rolls. The silver slot reads .107 first. Migration skips explored or altered cells and leaves a vein out if no safe site remains. Mined ore stays gone after reload.

**Practice and checks** · The reconstructed seed 6 start puts the miner above three silver at 480 m with a copper drill, fuel, two scrap, a checkpoint and a working starter line. Slot 7 points southwest to Pump 04 with two bars. The second seam is at 577 m. `tests/silver108.py` and `tests/silver108.js` cover seven seeds, migration, drill requirements, production across a reload, crafting, repeated readings, range boundaries and target retirement.

## Restored v0.0.107 · Drowned Works

**LIVE-B Pump 04** · Follow the cyan arrows on the water main east through Glass Hollow. A pressure gauge overlooks the flooded tank. Jump across the upper platforms to mine gold and azurite or release the two-block service hatch on the right. Carry water to the empty basin, cut through the floor into the channel below or pump water out. The hatch stays open once released, even if the tank refills.

**Reconstructed layout and balance** · The handoff describes the routes but leaves their geometry and tuning open. This build uses the inferred 12 × 4 tank from the later puzzle notes. Its floor lies at 498–589 m. On seed 6 the divider is at 494 m. The gauge reads the volume remaining inside the tank. Removing 12 of 48 bucketfuls releases the hatch at 75%. The main, instrument panel, plumbing sprites, catch basin, lower channel and reward placements are reconstructions. The proposed restriction on filling wet cells stays separate from the historical target.

**Folding bench** · Build Verksta to unlock all three kits. Costs, patterns, yields and flow rate are reconstruction choices.

| Kit | Pattern | Output |
|---|---|---|
| Pump | Scrap, copper, scrap in a row with scrap below the copper | 1 |
| Pipe | Copper, scrap, copper in a row | 6 |
| Valve | Scrap above copper | 2 |

Install the pump above water. It draws up to four cells down and transfers up to a quarter of a bucket per water step. Join pipes and valves edge to edge. An end pipe discharges downward into open space. A blocked outlet leaves the source intact. Left-click a valve with Hand to toggle flow. Right-click recovers the part.

**Practice and continuity** · The seed 6 start includes the recorded steel drill, one pump, twelve pipes, two valves and four drinks. A bucket, planks, ladders and a checkpoint support the alternate routes. The new save slot reads .106 first. Migration searches for undisturbed ground and skips the installation if no safe site remains. On dense seeds displaced ore moves to the channel floor. Earlier save slots remain intact.

**Verification** · `tests/drowned107.js` and `tests/drowned107.py` exercise the three drainage methods, the pressure lock, seven seeds, crafting gates, valve operation, reloads and the playtest start. The next release introduces silver and the vibration sensor.

## Restored v0.0.106 · Tomatoes on the Hotbar

**Eating and drinking** · Equip a tomato or drinking water in the backpack. Select its hotbar slot and left-click in the world. One tomato restores 30 HP. A drink restores **5 HP provisionally**. The handoff leaves that value open. The old filter used water and healed up to 25 HP in one action. Each new use counts toward its own lifetime total, plays the existing snack reaction with the original odds and saves immediately. Health stops at 100. At full health the player keeps the item. Finishing the last one selects Hand. Feeding the burrower still uses Hand.

**Crafting** · At a bench or in the field, combine two sand, one gravel and one water bucket for eight drinks and an empty bucket. Both outputs must fit after spending the ingredients. If either fails, the craft spends nothing. The reconstructed square has sand across the top, gravel at lower left and water at lower right. The quantities are documented. The layout and blue bottle artwork are reconstruction choices.

**Existing shifts** · The new rations slot reads Bellstone first and leaves earlier slots intact. Drinking water keeps item 52 and its stack limit of eight. Each stored filter becomes one drink, preserving stack positions and leaving full buckets untouched. The conversion ratio is inferred.

**Practice and checks** · Start with short rations puts the player beside a bench at 45 HP with two tomatoes in slot 7, two drinks in slot 8 and supplies for one batch. This loadout is for testing. `tests/rations106.py` and `tests/rations106.js` cover equipping, use, health limits, save restoration, field crafting, repeated batches, bench capacity and seismic scans. Drowned Works belongs to .107.

## Restored v0.0.105 · Bellstone

**The Second Drill** · In new worlds a dark blue-green shell surrounds a larger dry gallery in Rootwild. The western entrance has a low ceiling. Even a steel drill cannot breach the shell or bank. Strike any interior wall, floor or reachable ceiling with the drill. Five separate contacts across any combination of surfaces prompt two answering knocks. Dust, vibration and flashes make the answer visible with sound muted. The demonstration, beat labels and E/Q guide are gone. The burrower opens the eight-column passage and Room for Two continues as in .104.

**Reconstruction choices** · The exact dimensions and timing tolerances are unknown. This restoration uses a 30 × 11 footprint, counts one contact per press and resets an unfinished attempt after two seconds without a new hit or when leaving the vicinity. It accepts different tempos. Replies arrive at ticks 24 and 68 after the fifth hit. At tick 96 the original warning and digging sequence begins. The seed 6 practice gallery is at 460 m. The outer rock, amber inclusions and particle effects are reconstructed.

**Changes with uncertain release dates** · The handoff groups these with .105. The existing Verksta routes now colour Feeder outlets and inventory borders to match the destination ports. The sky pass moves a clipped cloud inward. Unrevealed LIVE-A interiors use a ground mask covering structural tiles and decorations. Hand, right-click and Remove require 15 held strikes on an emptied facility. The early landing pod keeps its own rules. Seismic charges use the hotbar and left-click, return to Hand when exhausted and retain the existing non-destructive 12 m scan and repeat protection. Tomato and drinking-water changes remain in the .106 plan.

**Continuity** · A new Bellstone slot reads the .104 slot first without overwriting it. Already generated .103 and .104 galleries keep their terrain and two-burst triggers. Their existing adoption and excavation progress survives. A Bellstone save retains the partial attempt, pause between contacts, reply phase and excavation state.

**Verification** · `tests/bell105.js` and `tests/bell105.py` cover steel resistance, continuous input, timeout, mixed surfaces, saved attempts, both replies, mid-dig reloads, seam integrity, repeat scans and interrupted salvage. The gallery and adoption tests also exercise the previous trigger, seven seeds, a muted keyboard solution and the journey home.

## Restored v0.0.104 · Room for Two

**The Second Drill** · In new galleries the bank reaches the roof. The animal opens an eight-block passage two blocks high. Two iron tiles lie in its path and six more iron plus two gold lie in the floor beyond. The first burst gets two answering knocks. The second draws the animal through. The prototype guide cycles through the steps, with E to replay and Q to hide it. Sound is optional. The animal occupies two columns and two rows, prevents building through it and falls when both feet lose support.

**Optional adoption** · The quest progresses through `none → hungry → fed → nest → home`. The animal becomes hungry after it settles on the far side. Approach within three blocks with Hand and click or press E to give one tomato. Build a nest in the Stuga with two planks and two biomass. Return to the gallery to invite the animal. The passage remains open. Pet the burrower under the cabin desk lamp to see three fading hearts. The backpack tracks unfinished steps.

**Fractured ceilings** · Search each horizontal quarter of the world at 335–394 m for a dry pocket with a striped central pillar. The three marked roof blocks turn red and shed dust when the support is cut. Unprotected rockfall deals 15 HP on contact and leaves 2 HP rubble that yields Stone. The roof can collapse only once. A brace underneath the span turns the markings green and prevents collapse. Recovering the last brace after cutting the pillar starts the warning again.

**Iron brace** · After building Verksta, place one plank over a vertical iron ingot at the folding bench. The 1 × 2 kit rotates in inventory and stacks to 12. Click the lower cell above a stable floor to install it, including over a rear brick wall. Dismantle either half to recover the jack. Its wooden cap and copper collar distinguish it from a ladder.

**Continuity** · A separate autosave reads .103 first. Existing six-column galleries retain their terrain, width and excavation progress, and settled animals can be adopted there. Older worlds receive roof pockets only at untouched, unexplored sites. The practice shift includes a copper drill, checkpoint, tomato and nest supplies. The separate fractured ceiling start provides two braces at 375 m.

**Reconstruction choices** · The surviving notes specify the passage and reward totals, adoption costs and hazard damage. Ore placement, chamber art, guide wording, key assignments, two-foot support, ten ticks per falling tile and the 1.5-second roof warning are reconstructions. The bank is ordinary drillable rock. Bellstone and the revised knock puzzle belong to .105. The proposed wider roof puzzle remains separate.

**Verification** · `tests/gallery103.js` checks the sealed bank and revised timings alongside the original two-burst, save and ore tests. `tests/room104.js` and `tests/room104.py` cover seven seeds, falling, blocked construction, the quest and checkpoint trips, reloads, single payment, cabin rendering, the brace recipe, both dismantling points, a rear wall, the warning, rubble and damage.

## Restored v0.0.103 · The Second Drill

**Encounter** · A blind armored burrower waits beyond a bank in a dry Rootwild gallery at 458–599 m. Old roots hang above glowing fungi. Drill into the gallery rock, release the controls and wait for two knocks. Flashes, screen shake and a message carry the reply with sound muted. Drill again after the second knock to draw the animal through the bank. Holding the drill continuously counts as one burst. Jumping over the bank is still possible.

**Timing** · At 120 simulation ticks per second the animal goes from idle to listening, then warns for 1.5 seconds, digs one column every 19 ticks, feeds for 1.3 seconds and returns one column every 30 ticks. It nudges Bosse clear and waits at obstructions. Iron falls as collectible ore. The animal earns no mining credit for the player. The passage remains open.

**Save continuity** · The new gallery slot reads the previous supplies slot on first use and leaves it intact. For an older world, reconstruct the original terrain for its seed and check the intended gallery site plus a border. Skip the encounter permanently if the site has been explored, edited, flooded or occupied. Save the phase, elapsed ticks, drill release, progress and completed opening so reloading resumes the excavation.

**Reconstruction choices** · The exact .103 layout, reward, sprite, effects, cue text and listening interval are unknown. This version uses a 22-tile-wide chamber, a six-column passage two tiles high, two iron in the bank and four more in the far floor. Replies come at ticks 24 and 68 with a six-second window from the first hit. Seed 6 places the copper practice start at 462 m. The animal can still hover if undermined. Falling, full body occupancy, the sealed bank, larger reward and Room for Two belong to .104. Bellstone belongs to .105.

**Verification** · `tests/gallery103.py` and `tests/gallery103.js` cover seven seeds, dry placement, the upper bypass, drill bursts, muted play, phase timing, saving between knocks and mid-dig, returning, protected blocks and ladders, gentle displacement, ore collection, mining totals, migration, invalid progress and both practice entry points.

## Restored v0.0.102 · Craft from Stacks

**Placement** · Drag a stack or select it and click a position in the field or bench grid. Right-click while holding or selecting a stack to place one unit, including on an occupied position with the same item and orientation. Shift-drag places one. Right-click an unheld inventory stack to split it. R rotates. Select a guide or use the free grid. The batch picker is retired.

**Output** · Match relative positions and oriented items first. Divide the quantity at each position by its requirement for one set and round down. The smallest result determines the number of complete sets. The Craft ×N button shows the total number of items produced. Bea’s lesson, rig upgrades and Verksta fittings accept one set per operation. Three copper ore in one position yield nine ladder kits. A horizontal row of 4, 2 and 3 planks makes eight shelves and leaves 2, 0 and 1 in place. Refill to two each to make eight more.

**Inventory safety** · The capacity check includes leftover ingredients, stack merges, rotations and the entire output. If it fails, nothing is spent. The backpack highlights stacks that receive output. Click a placed stack with no item selected to undo. Reset, changing recipes or closing returns outstanding ingredients. The .101 save format and supplies slot remain unchanged. Reloading puts reserved ingredients back in their inventories.

**Reconstruction choices** · The original .102 executable is unavailable. Each position uses the item’s inventory stack limit. When several stacks feed one position, the oldest contribution there is spent first. Remainders keep their source inventory and prefer their previous position. Shift-click also places one. Output highlights last until the inventory is redrawn. Water filters remain as in .101. The later drinking-water recipe and empty-container return are outside this release.

**Verification** · `tests/stacks102.py` checks the shelf example, refill, undo, highlighting, save round trips, field crafting, two buckets in one operation, split stacks, rejection when the full output cannot fit and mixed warehouse stock. The earlier tests cover the original shapes, one-unit placements, the greenhouse lesson, rig installation, stack continuation and the 24/24 copper-rungs case.

## Restored v0.0.101 · Backpack Shortcuts and Supplies

**Shortcuts** · After Bea’s lesson Tab cycles from play to backpack to field crafting and back to play. Holding Tab skips no steps. During the lesson Tab closes the backpack directly. Escape dismisses the active menu. If carrying cargo, Escape cancels the drag first and Tab cancels and closes the pack. The generic underground checkpoint reminder is gone. Selecting Checkpoint shows how to place a kit or prompts you to make one.

**Town foundations** · After the lesson, only the six tiles immediately beneath the three fixed tomato beds are protected in the greenhouse. Drilling there shows “Town foundations · No digging”. The ladder column, opposite edge and row below are diggable. The original town footprint elsewhere, the tutorial gold and patch sequence, and the support rules for portable beds remain unchanged.

**Supplies** · Dirt stacks to 400, wood to 80 and scrap to 20. The recovered inventory already filled partial stacks before opening another. Three adjacent planks in a horizontal row now produce four wooden shelves at the bench. One horizontal log still yields three planks. The guided batch picker stays until .102.

**Reconstruction choices** · With no surviving .101 executable, continuation follows visual order left to right, then top to bottom, wrapping within the active inventory. After the selected or held stack runs out during placement, the next matching item with the same footprint is selected. Wood keeps the surviving horizontal default and rotates to vertical. Existing stacks retain their saved positions and orientations. A separate supplies autosave protects earlier builds from counts above their limits.

**Verification** · `tests/supplies101.py` imports the bench practice save, checks the Tab cycle and key repeat, confirms large stacks survive reload, and tests both selected and held placement using four stacks stored out of visual order. It also checks checkpoint guidance, all six protected cells, actual excavation beside and below them, and the lesson’s gold exception. The .100 tests cover the updated shelf recipe and the older split-log lesson inventory.

## Restored v0.0.100 · Craft by Shape

**Play** · The folding bench opens on a blank 4 × 3 grid after Bea’s lesson. Place ingredients in any order. The game compares their relative positions, item IDs, footprints, orientation and quantities. A translated shape works anywhere it fits. Extra items and ambiguous matches disable confirmation. Select a recipe to show outlines and remaining quantities. Press R to rotate a stack. Free grid leaves the guide and clears its reservations. Tab → Field crafting also offers a free grid. Every portable recipe is available at the bench.

**Distinct shapes** · One scrap makes a salvaged ladder. Two vertically adjacent scrap make a checkpoint. Place three scrap in a V for an empty bucket. The quest, material check and transaction now agree on the new cost. Glass goes to the right of copper for eight tubes and below copper for a lantern. Bea’s lesson takes four logs in one horizontal socket, filled from two stacks, then six planks in a 2 × 3 rectangle.

**Inventory** · A placed ingredient is reserved from the backpack or a connected warehouse wall. Click the piece with an empty hand to undo. Reset, switching guides and leaving discard uncommitted changes. The .99 capacity check runs before confirmation. The .99 autosave format and slot are unchanged. Export personal saves before importing the practice shift.

**Reconstruction choices** · No .100 executable survives. The Free grid controls, visual feedback and exact guide behaviour are reconstructed. The shelf still costs one log until .101, so a vertical log makes shelves and a horizontal log makes planks. The free grid takes one unit per position. Guided recipes retain the existing batch controls where available. The old checkpoint prompt remains. The later Tab cycle, new stack limits, three-plank shelf and automatic multi-set crafting remain separate.

**Verification** · `tests/shape100.py` imports the bench practice save, checks all 33 ordinary layouts for geometry, costs and uniqueness, and tests deliberately ambiguous matches. Browser checks cover a rejected straight line, a shifted V, rotation, drag and click placement, portable recipes, undo, mixed-source cancellation and spending, and the greenhouse lesson.

## Restored v0.0.99 · Iron, steel, and crafting space

**Progression** · Look beneath the tracks in Topsoil workings from 200 m down. Copper cuts ordinary iron (6 HP, penetration 10, one ore). Bring iron back to town with copper installed to receive Nia’s free steel drill bit plan. Smelt four ore in two batches using one fuel per batch. At the folding bench spend two iron ingots, one coal and one scrap. Steel raises penetration to 20 without changing motor speed. Dense iron takes 9 hits and yields two ore. Ore sells for 9 ¤ and ingots for 26 ¤.

**Crafting** · When the last ingredient is placed, simulate the whole output against a copy of the remaining pack. Include partial stacks and rotated placements. If the result cannot fit, show the required space and disable confirmation. Reset returns the ingredients. Direct equipment installations require no cargo space. This release retains recipe selection. Shape recognition and later batch changes belong to subsequent releases.

**Reconstruction choices** · The .99 executable is missing. The number and position of dense blocks, sprites, wording and steel pattern are estimates. Each eligible new gallery has four or five ordinary blocks and two dense blocks under the supporting row. The original tunnel stays open. Ore stacks to four and horizontal two-cell ingots stack to three. The town trigger accepts either ore or an ingot in the pack. The bench pattern places horizontal ingots above and below a row of coal and scrap, in that order.

**Persistence** · The new iron autosave slot reads the coal slot first when empty, then the earlier restored slot. Migration skips mined, seen and occupied locations. A saved marker prevents regeneration. Previously explored workings may therefore contain less iron or none. Keep earlier exports for earlier builds.

**Verification** · `tests/iron99.py` imports the 210 m practice shift, checks migration, both drill gates and the right cart, returns via checkpoint, reloads during smelting and installs steel through the bench UI. It checks motor level, dense yield, persistence and three copper-rungs pack layouts. The practice route is in the README.

## Restored v0.0.98 · Harvest by Hand

**Controls** · Select Hand on the hotbar or press Escape while playing with another tool equipped. Left-click or tap a ripe bed within five blocks. E still searches mine carts and opens nearby benches. Watering remains a separate left-click with a full bucket. Clicking ripe fruit with a bucket leaves the fruit and water intact. Right-clicking an independent bed still returns its seeded kit and any ripe tomato.

**Crop rules** · Harvesting an independent bed returns one tomato and leaves its neighbours untouched. Bea’s three fixed beds share one harvest. A click on the group collects up to three tomatoes. Each crop becomes dry after the last fruit is picked. A full pack leaves ripe plants unchanged. A partial stack accepts as many tomatoes as fit and the plot keeps the remainder. The original 45-second growth period, .97 save format and coal autosave slot are unchanged. The later seed rebate remains outside this release.

**Reconstruction choices** · The release ledger specifies Hand and left click. Chapter 04C gives the five-block limit. The actual .98 build is unavailable. Reach follows the bucket rule from the player’s midpoint to the selected tile centre. Both columns and all three rows of a bed are valid targets. A green outline marks an available crop and a red outline signals blocked harvesting. The outline spans the shared plot for a group harvest. The practice save starts with two independent beds, the shared plot ripe and two full buckets.

**Verification** · `tests/harvest98.py` imports the practice shift and checks mouse and touch input, E and bucket behaviour, the five-block boundary, repeat clicks, partial backpack capacity, rewatering and persistence. The .95 and .96 tests now exercise Hand harvesting after watering. A mid-growth reload checks that selecting the second column of one bed leaves both its neighbour and the starter plot unchanged.

## Restored v0.0.97 · The Old Coal Run

**Historical scope** · The release ledger records abandoned mineshafts, coal, seed finds and fuel choices. The later design chapters describe hoists, carts, salvage, 4–7 coal near deep roots and the charcoal recipe. The .97 executable is unavailable. The exact placement, appearance, interactions and loot below are reconstructed. E still harvests tomatoes. Hand harvesting, iron and steel remain separate .98 and .99 changes.

**Exploration** · In the connected world, a separate seeded pass looks for up to eight empty sites in Topsoil from 32 to 290 m. Each working spans 17 columns and has a raised hoist chamber, timber props, tracks, lamps and two carts. The first search favours ground east of town. Walk beside a cart and press E. The left cart holds a tomato seed packet and two scrap. The right holds three coal and one scrap. Excess cargo drops beside the cart. Each cart can be searched once. The Survey Map marks discovered workings and reports how many carts remain.

**Mining and fuel** · Seven mineable coal blocks lie in and below the track bed. Between 450 and 599 m, the generator also looks for ten ancient root sites, each with 4–7 coal. The original deep-rock penetration rule applies. Coal uses one cargo cell per 12 and sells for 4 ¤ each. Charcoal stacks to six and sells for 3 ¤. These values follow the early capacity and price notes. Including bench charcoal in .97 is an interpretation of the recorded fuel choices.

At the folding bench, put two horizontal logs in consecutive rows to make two charcoal. The furnace burns one Wood, Biomass, Coal or Charcoal per batch. Biomass for rubber seals remains an additional ingredient. The new seed finds feed the .96 grow-bed recipe without altering Bea’s lesson.

**Persistence** · The save stores shaft positions and two cart flags under `network.shafts`. The terrain holds mined and unmined seams. Older connected saves receive a one-time placement pass against the reference terrain. Sites with edits, exploration, water, structures or cargo are skipped. The new autosave key ends in `-coal` so older builds keep their readable copy. The .97 practice shift starts beside the seed cart at 34 m in world 6 with a return checkpoint under the hoist, two Wood and a full bucket.

**Verification** · `tests/coal97.py` and `tests/coal97.js` cover seven world seeds, passable galleries, cart rewards, overflow, the survey marker, mining and reloading, deep roots, four fuel types, bench crafting and migration. The old catalog comparison allows the two new cargo entries and charcoal recipe. The original .92 evidence is unchanged.

## Restored v0.0.96

**Independent grow beds** · After Bea’s lesson, the folding bench offers Grow bed under Supplies. The player places one Tomato seeds packet above a piece of Scrap with a Plank on each side of the Scrap. The completed pattern consumes those four items and yields one seeded kit. Three kits stack in a single cell. The recipe uses the original item and the greenhouse drawing routine.

**Placement and harvest** · Assign the kit to a hotbar slot from the backpack. Click a level floor or the air directly above it. A two-column preview checks three blocks of clearance above each support. Successful placement returns to Hand. Left-click with a full bucket to water just that bed. It produces one tomato in 45 seconds. Press E beside the ripe bed to harvest. If the pack is full the tomato stays ripe. Bea’s three fixed beds still share one bucket, timer and three-tomato yield.

**Recovery and saves** · Right-click or remove a support to reclaim the seeded kit and any ripe tomato. Overflow lands on the ground. No separate packet returns. The new optional `growBeds` array stores each left column, support row and remaining growth time in seconds. Dry is −1 and ripe is 0. Existing saves without this array start with no independent beds. Older builds ignore the array, so keep a separate export before switching versions.

**Reconstruction choices** · Placement uses the folding bench’s five-block reach on persistent terrain. If the clicked column cannot be the left support, the game tries it as the right support. Harvesting follows the bench proximity rule on the same floor. Growth uses the original field clock, including elapsed time away. Repacking resets growth. The historical .96 build is unavailable for direct comparison.

**Seed availability** · The lesson consumes its original packet. No spare packet source was found in the surviving game. The separate practice shift supplies two packets, two scrap and two full buckets at the existing bench. It leaves the normal campaign unchanged. Mineshaft seed finds belong to .97. Seed rebates and Hand harvesting come later.

**Verification** · `tests/beds96.py` imports the practice shift, crafts twice through the pattern grid and exercises hotbar assignment, both placement targets, staggered irrigation, harvest, overflow, support loss, right-click removal and save validation. The .95 tests retain the shared greenhouse check. The catalog comparison allows the new recipe and keeps the .92 reference intact.

## Restored v0.0.95

**Survey Map** · G and Pause → Map retain the .94 chart unlock and return paths. The old HUD button and prose color key are gone. The cross-section shows broad geological layers behind the explored tiles. Depth starts at the surface. The location list pairs pixel symbols with names, depth and horizontal distance. It tracks the player, lift, named checkpoints, lost cargo, relays, wrecks and discovered facilities. The Glass Hollow relay remains a weak signal until exploration or the Rootwild record reveals it.

Drag or use arrows on the focused chart to pan. Use the wheel, pinch or +/− to zoom. Select a marker or location to focus it. Center returns to the player. Show all fits the world without revealing unexplored passages.

**Tools and water** · Slots 1–8 precede Hand and Remove. After the lesson, equip a bucket and left-click water to take exactly 8 units. Left-click open space to put 8 units back. A shallow scoop draws from connected wet cells. A short supply, invalid target or out-of-range click leaves the water and inventory unchanged. Dirt still displaces water.

Left-click either column of an installed dry bed with a full bucket to water all three starter beds. One empty bucket comes back and no water enters the room. After 45 seconds, press E at the plot to harvest three tomatoes. The shared timer and existing save format remain in place. Independent grow beds begin in .96.

**Reconstruction choices** · The .95 executable is unavailable. The map layout, pixel symbols, zoom levels and gestures are reconstructed. Bucket reach uses five blocks from the character midpoint to the target cell center. The shallow scoop searches nearest cells first through shared edges. A diagonal contact alone does not connect pools.

**Verification** · `tests/survey95.py` checks map discovery and focus, rotation, hotbar order, exact transfers, pond save and reload, left-click watering and E harvesting. `tests/map94.py` retains the pause and unlock checks and now expects the HUD shortcut to be absent. The .92 evidence and comparison ledgers remain frozen.

## Restored v0.0.94

**Pause menu map** · The existing Survey map is available through Pause → Map or G once the chart is unlocked. The button uses the same eligibility as the world shortcut, including legacy dives. The opening and greenhouse lesson keep it hidden. Achievements temporarily replaces the pause controls.

Opening the map from Pause leaves the simulation clock and pause state intact. Escape or the close button returns focus to Map. A second Escape resumes. Opening with G or the HUD button during play returns directly to play on dismissal. The existing map, relay interactions, save format and .93 autosave key are unchanged.

The folded-map pixel icon, placement beneath Resume, G shortcut while paused and compact landscape layout are reconstruction choices. World prompts are hidden while paused to keep the menu legible. The .92 static chart, color key and gameplay HUD shortcut remain until the .95 map pass.

**Verification** · `tests/map94.py` exercises both sides of the unlock, the simulation clock, focus return, achievements, direct gameplay navigation and touch controls in portrait and landscape. The .92 comparison ledgers remain historical snapshots.

## Restored v0.0.93

**Release scope** · Backpack, Quest Log and drag controls. The .92 baseline is available at Git tag `recovered-0.0.92`. This is a reconstruction from 01B and 03A–B. The exact .93 artwork, copy and quest ordering were unavailable. The comparison CSVs remain frozen at .92 for historical reference.

- The cargo grid stays in place when selecting an item. Equip, Drop stack and Auto-sort share its toolbar. Filters and seismic charges still use their contextual actions. The selected-item panel and Rotate button are gone. Hover for details. Press R while hovering or holding, or double-tap a rotatable item. Failed rotation leaves every cell intact.
- A drag begins at 5 screen pixels. The held stack keeps its art, footprint and count above the dialog. An amber Drop stack cue appears over exposed world space. Releasing there drops the whole eligible stack at the player's feet. Stepping away enables collection. Releasing over the hotbar binds stock. Other controls, blocked cells, split stacks and protected lesson materials cannot trigger a world drop. Esc cancels an active drag. Tab cancels and closes the backpack.
- The Quest Log shows up to three current objectives. Lost cargo comes first, followed by lesson or return objectives, local goals and survey leads as space permits. The log reads existing shift state. It adds no save fields. Field crafting, food, rescue, plans, records and save transfer remain accessible. C opens the Codex.
- The original game retains its own autosave. The restored branch uses `gidd-2/restored/connected-45`. Import an exported .92 JSON copy to continue. Format 1, build 45 and inventory version 2 are unchanged.
- Automated coverage includes grid stability, hover and held rotation, blocked rotation, touch input, stack splitting, hotbar assignment, quest priority, lesson protection, cancellation, pickup after reload, the freight chute and Verksta. The test fixtures are isolated from the standalone. The .92 comparison suite checks original assets, catalog, audio and two-way save transfer.

**Sequence after .93** · Pause map navigation starts in .94. Interactive map and bucket conservation belong to .95. Independent beds belong to .96. The .101 caps and Tab cycle, later story, puzzle proposals and future lore remain separate.

## Recovery edition · playable baseline v0.0.92

This book reconstructs the historical v0.0.140 target. The surviving .92 standalone has now been inspected and run. The later executable and original project remain unavailable. The chapters below preserve the handoff’s historical wording, including its original uncertainty markers. Use the [assessment](../RECOVERY.md), [release ledger](RELEASES.csv), [acceptance findings](REBUILD_CHECKS.csv) and [runtime catalog](../catalog-92.json) alongside them. The checkboxes remain the historical checklist. Track new findings in the CSVs.

### Verified baseline differences

- **02A** starts with Bo in the name getter. Bosse appears with Bea’s story threshold. The lander gives 4 scrap once. Bea’s pod gives 2. Repair checks 8 scrap and 2 biomass and consumes 2 of each, leaving 6 scrap at the threshold. This distinction was reproduced on seed 6.
- **03–04** already has the eight default bindings and inventory continuation. Dirt, Wood and Scrap cap at 99, 3 and 8. Wood defaults to 3 × 1 and rotates. A log makes four shelves. A bucket costs one scrap. Filling switches items without debiting water. The tutorial uses one 45-second clock and yields three tomatoes. Portable crops and free pattern matching remain future restoration work.
- **05–07** sells Dirt at 1 credit each. A full-pack inventory transaction already rejects an unplaceable kit without consuming copper. A 16 × 10 starting Verksta heats in 7 seconds or 5 lined. Ladders start at 65 px/s. Connected terrain ends at 704 m. The 420 m dive constants coexist. Seed 6 has twelve LIVE-A rooms. Hand recycling takes three strikes. Arc phase and reach precede the .140 art pass.
- **08** already contains all 138 Bosse archive entries within 219 listed takes. Preserve the shipped audio and pause loop. No later regional music system was found.
- **12** uses save version 1, build 45, inventory version 2. Restore rejects a different build. Keep upgrade tests separate from the current save round trip. Chapter 11 proposals and the later lore note remain outside .140.

[01 Release history](#release-history) · [02 Arrival](#arrival) · [03 Controls and cargo](#controls-and-cargo) · [04 Crafting and food](#crafting-and-food) · [05 Industry](#industry) · [06 Rig and geology](#rig-and-geology) · [07 First kilometre](#first-kilometre) · [08 Scenery and sound](#scenery-and-sound) · [09 Second kilometre](#second-kilometre) · [10 Refrigeration](#refrigeration) · [11 Puzzle audit](#puzzle-audit) · [12 Restoration](#restoration)

## Release history

### 01A · What the player is here for

A newly promoted manager crash-lands in Mellanland. LIVE-D offers congratulations. Managers are ineligible for meal vouchers. Getting fed involves repairing an antenna, reopening an abandoned ration facility, growing tomatoes, and getting to know the people left on the surface.

Under the lawn lies one connected mine. The quickest way to reach a depth might be straight down. A cable disappearing behind a wall, a noise in the wrong place, or a distant blinking panel should make the player change their mind.

#### Three decisions that make the game work

1. **What can I take home?** A log is 3 cells long. A pocket of ore changes the return trip. A ladder can become a freight route. Building an outpost changes the value of the next discovery.
2. **What can I get this place to do?** Old machinery still works. Drain a tank, listen to stone, follow a service line, or clock in for a shift that should have ended years ago. Hazards, physical tools, and occasional creatures carry the tension. Combat is a minor consideration.
3. **What was I looking at?** The pleasant lake is a broadcast. Let small failures accumulate. The industrial valley has always been there. A player who knows the truth can still choose the lake.

#### How to read the evidence

| Label | Meaning in this book |
|---|---|
| Record | A screenshot, historical code inspection, implementation note, or recorded playtest supports this. It may describe an intermediate build. |
| Intent | The creator asked for this behavior. Release or final tuning is unverified. |
| Audit | A reported route, code fragment, or test observation. Check it against a running build. |
| Proposal | A future idea, a candidate fix, or recovery advice. Keep it separate from historical behavior. |
| Verify | A specific gap. Preserve a surviving value before choosing a replacement. |

The checkboxes are **new acceptance tests**. An empty box means the new environment has yet to verify the behavior. It says nothing about whether the original team finished it.

### 01B · The fallback and free crafting

The ledger covers all 48 increments after .92. The headings in bold come from earlier README records. Where the title is unknown, the row describes the work without inventing one.

| Build | Change and evidence | See |
|---|---|---|
| .92 | Fallback HTML, about 9.79 MB. Inspect the opening, pod salvage, completed LIVE-A rooms, and existing inventory before rebuilding. No direct build inspection here. *Listing* | 02A, 12A |
| .93 | Remove the shifting cargo panel. Equip in toolbar, floating stack above UI, release outside to drop, Quest Log, and rotation feedback. *Checks* | 03A–B |
| .94 | Add the chart-gated Map icon to Pause. Esc returns to pause. *Checks* | 03A |
| .95 | Interactive Survey Map, 1–8 before Hand, equal-volume scoops and pours, and watering by left click. E still harvests. *Build* | 03A, 04C |
| .96 | Grow bed pattern, hotbar placement, independent irrigation, dismantling, and persistence. Tutorial beds share water. *Build* | 04C |
| .97 | **The old coal run** · Abandoned mineshafts, coal, seed finds, and fuel choices. CoalRun, Roots, and Mineshaft artifact names. *Record* | 05B, 07A |
| .98 | **Harvest by hand** · Switch tomato harvest to Hand and left click. Keep watering on the equipped bucket. *Record* | 04C |
| .99 | **Iron, steel, and crafting space** · Iron in existing workings, dense iron, steel bit, and capacity checks for crafted output. Recheck full-pack copper rungs. *Checks* | 04A, 06B |
| .100 | **Craft by shape** · Infer 4 × 3 patterns, optional ghost guides, field recipes at bench, and unique shapes. Bucket changes to a V. Old checkpoint prompt still visible. *Checks* | 04A–B |
| .101 | **Backpack shortcuts and supplies** · Tab cycle, checkpoint guidance, single greenhouse foundation row, planks for shelves, 400/80/20 caps, and automatic stack continuation. *Record* | 02B, 03, 04 |
| .102 | **Craft from stacks** · Deposit stacks, add 1 per right click, craft the limiting number of sets, retain leftovers, and remove batch controls. *Build* | 04A |
| .103 | The Second Drill. Optional animal shortcut, answering knocks, and an upper bypass. Debug equipment and physics needed revision. *Build* | 07B |
| .104 | Revised chamber, falling and occupancy, richer seam, Room for Two adoption, fractured ceilings, and iron braces. Retire the explicit guide next. *Build* | 07B–C |

**Evidence key.** Listing means a visible filename. Build means a historical playable check. Checks means test or implementation evidence. Record includes earlier notes and headings. Mixed includes uncertain grouping. None implies a fresh run here.

### 01C · From Bellstone to better travel

These releases finish the first deep progression chain. A new soundtrack and a faster return trip make the same mine feel different on the way home.

| Build | Change and evidence | See |
|---|---|---|
| .105 | **Bellstone** · Replace the rhythm guide. Machine links, cloud, concealment, slower recycling, and charges appear around this pass. *Mixed* | 05A, 07 |
| .106 | **Tomatoes on the hotbar** · Equip and left-click to eat. Nearby water rework makes drinks and returns the bucket. *Record* | 04B |
| .107 | **Drowned Works** · Pump 04, water main, pressure hatch, pumps, pipes, and valves. *Record* | 07C |
| .108 | **Silver and the vibration sensor** · Refine silver to contacts. Craft a sensor. Check range bands and target completion. *Record* | 07C |
| .109 | **Dispatch Yard** · Loader ride, optional board clue, and salvage after reading the archive and parking the loader. *Record* | 07D |
| .110 | **The first kilometre** · New faults, lower Rift, mineral cores, Nia’s tip plan, and a 1,304 m floor. *Build* | 06C, 07E |
| .111 | **The first 100 m** · Shallow outcrops, hatch routing, and 10 Dirt per credit. Shelf, Guide, Spill, and Verksta captures. *Record* | 05C, 07A |
| .112 | **Music for the descent** · First score. Descent audio and soundtrack archives survive as filenames. Verify the initial region count. *Record* | 08D |
| .113 | **A theme for every biome** · Each geological layer gets its own music. Select by actual column and depth. *Record* | 08D |
| .114 | **Town and Topsoil** · Randomize 3 arrangements per early region without repeating the previous play. *Record* | 08D |
| .115 | **Faster ladders** · W and S at 16 blocks/s, or 24 with the Ladder counterweight. Both directions tested on 300 m. *Checks* | 03C |
| .116 | **Ladders carry cargo** · Pipe-enabled rungs and drag placement. Parallel shafts need an explicit link. *Record* | 03C, 05C |
| .117 | **Drag to build** · Extend click-drag runs to blocks, platforms, pipes, and shelves. Revalidate on release. *Checks* | 03C |
| .118 | **Drag to dismantle** · Right-drag, Remove, or Shift + left-drag. Orange preview and tracked player-placed solids. *Record* | 03C |

**Balance check.** Ladder speed, freight capacity, drill rate, and ore yield interact. Measure a round trip as well as a single strike.

### 01D · The scenery begins to fail

Use the final story triggers, including the restrained early faults. The earlier timer is history.

| Build | Change and evidence | See |
|---|---|---|
| .119 | Signal clip. Early timed surface failure. Superseded immediately by the story milestones. *Record* | 08A |
| .120 | **Surface signal** · Replace elapsed time with Nia’s arrival and the first and second survey filings. *Record* | 08A |
| .121 | **Piece Rate** · Add subtle landing faults and 2 industrial surface tracks. *Record* | 08A, 08D |
| .122 | **Dead air** · Underground broadcast station, directional recorded bird, violet cable, and 25 monitored destinations. *Record* | 08C |
| .123 | **Deadwood** · The third swing exposes a bare tree as it topples, even under a working sky. *Checks* | 08B |
| .124 | **Ashfall** · The industrial state has leafless trees, dead grass, and drifting ash. *Record* | 08B |
| .125 | **Soot moths** · Ragged flying life and mutated, wilted flowers replace the healthy versions. *Record* | 08B |
| .126 | **Mill noise** · Industrial ambience and work effects for drill, cut, pickup, landing, and locker transfer. *Checks* | 08D |
| .127 | **Across the lake** · Five ambient calls, spatial variation, and replies across the meadow. *Record* | 08E |
| .128 | **Stuck on repeat** · Synchronize 75 ms bird fragments to visual faults. Cut outdoor birds on collapse. *Checks* | 08E |
| .129 | **The little boat** · Final-reveal poses, yellow ! markers, and optional conversations replace the automatic exchange. *Checks* | 08B |
| .130 | **Channel 13** · SCENERY.EXE diagnostics and revised Finn dialogue about the mill. *Record* | 08B |

**Sequence.** A first-time player should hear the lake before hearing it fail. Let the player approach people after the crash and choose when to talk.

### 01E · Remote channels and the lower mine

After the story reveal, choosing a pleasant transmission is a player decision. Underground, the second kilometre and refrigeration line give the player reasons to listen to machinery.

| Build | Change and evidence | See |
|---|---|---|
| .131 | **System sounds** · Retro error sequence. Keep green crowns in front and glitch foliage with the projection. Verify exact layering in a build. *Mixed* | 08B |
| .132 | **Back on the air** · Let the player restore the lake or cut back to the mill after the story reveal. *Record* | 08C |
| .133 | **Channel surfing** · Retune to other destinations. Recover the final artwork and controls separately. *Record* | 08C |
| .134 | **Sleeper to Åsby** · Six arrangements for 24 remote channels, local effects, and the train on 18. *Record* | 08C–D |
| .135 | **Still on the clock** · Extend to 2,104 m, add 3 LIVE-D stations, violet cables, service ladders, and the 2 km first crossing. *Record* | 09A |
| .136 | **Broken freight lines** · Hanging gravel, a copper route, and 3 deep freight crossings with independent cases. *Record* | 07A, 09B |
| .137 | **Follow the seam** · Connected ore acceleration, machine and fuel feedback, pinned plans, early guidance, and the 0471 slip. *Record* | 09C |
| .138 | **The refrigeration line** · 2,500 m survey, 3 refrigeration plants, physical ice, valves, and a 2,552 m floor. Timed runs exposed skipped rooms. *Build* | 10A–B, 11C |
| .139 | **Clock in** · DRAIN, ORE, SINK, lift parcel, interactive clock, and physical pipe discovery. Protect existing saves. *Checks* | 10C–E |
| .140 | [First-kilometre pass](#restored-v00140--live-wires). Arc cues verified. Audit mentions wash, kiln, scales, dispatch, and alternative routes. Full layouts remain open. *Mixed* | 06D, 07, 11 |

**After .140.** Proposed pressure guards, extra machine requirements, and winch clearance belong to the separate audit. Synthcola is a later writing idea. No released .141 is established.

## Arrival

### 02A · A promotion and an empty stomach

**Review · 02A-1.** The surviving .92 and restored .140 use “Bo” before the exchange and “Bosse” afterwards. The neutral label below is the handoff’s account.

**Record · Opening dialogue and quests.** LIVE-D welcomes Employee 0471 to Mellanland and congratulates him on his promotion. His benefits do not include meal vouchers. Let the player learn what this means by trying to get lunch.

| Beat | Action and fiction |
|---|---|
| Landing | A small break in the sky during impact foreshadows the broadcast. Use the actual impact event. See 08A. |
| Shelter | The STUGA carton reads “Just add wood.” Hold left click on a trunk. The original objective counts 4 wood. |
| Drill | Recover the drill. The landing pod can now be dismantled for scrap. Make salvage useful immediately, even before restoring communications. |
| Antenna | **Repair the antenna** tracks 8 scrap and 2 biomass. Bo notices someone filed off the serial number. Reclaiming the pod should help pay for the repair. Verify the pod’s precise yield. |
| Radio | **Restore communications** and **Reach the cabin radio** lead to the manager’s ration problem. The cabin supports saved messages. |
| Emergency rations | LIVE-D sends him to the nearby LIVE-A facility. Find the rock-plugged shaft. In .111 a short path right leads to seeds and expired rations. Salvage lies left. “Crop failure? Call Bea.” |
| Bea | Her landing gets its own barely visible glitch. The sandwich precedes introductions. She offers a cellar job and asks him to leave the town ground intact. |

#### A nickname is an event

He fumbles his employee number, then offers “Bo.” Bea replies, “Ah! Bosse. Got it.” Gate the character tooltip and other player-visible names on this exchange. Use a neutral tooltip until his identity is spoken. The later clock printing **0471** deliberately recalls the welcome message.

**Verify** the precise order of minor objective handoffs, the drill recovery interaction, and when cabin messages become available. Early screenshots group objectives as Shelter, Communication, and Food. The carton goes down before gathering wood. Dig the drill out of the crater by hand. Inspect the mast before the scrap objective.

- [ ] Start fresh, hover the character before and after the exchange, and check the same states after a reload.
- [ ] Recover the drill, salvage the pod, and use the scrap toward the antenna. Check that the story can still advance.

### 02B · Bea’s cellar and Nia’s invitation

**Review · 02B-1.** The game allows a report to Bea with the beds still dry. The player can then make the bucket needed for Nia’s call. The handoff puts watering earlier.

**Record · Teaching through construction.** The player learns to plan a small build in the greenhouse before being asked to design a factory. Bea reacts to a gold discovery where the greenhouse will go.

1. Clear the upper 2 rows of the plot, excavate down to the floor, and repair the floor. Keep the assigned work area diggable.
2. Place Bea’s folding bench by hand. The lesson calls for 4 logs. Each log yields 3 planks. Cut planks before making the ladder kits. Place the ladder, and pack the bench back up.
3. Install Bea’s 3 starter beds. The ration packet is consumed by the last installation. Keep this starter path possible without extra seed drops.
4. Equip an empty bucket, scoop water, and pour it on any dry bed. One shared irrigation line starts the whole group. Report back to Bea. Field crafting unlocks after completing the greenhouse.
5. The greenhouse handoff includes a checkpoint kit. The bench and bucket come before the Verksta. **Call Nia** directs the player to request a mechanic at the freight chute. Nia’s arrival pays off that request and introduces the workshop. Give her vehicle and shop the same pixel detail, silhouette clarity, and scale as the other townsfolk.

#### Where the town rule applies

**Intent.** Remove the luminous grid over safe ground. Bea’s request and local rejection feedback explain it. Under the town tomato plants, protect just the single supporting row. Show “Town foundations · No digging”. Do not extend that protection down the shaft or across the whole cellar. Portable beds use ordinary support rules.

#### Keep work moving

The crop remarks about tomatoes and potatoes are incidental lines. Play them occasionally after the tutorial. A subtitle is optional. They must never seize the camera or lock input. Reserve a conversation camera for deliberate exchanges. See 08E for recorded triggers.

- [ ] Finish the lesson using its supplied seed packet. Check targeted floor refusal, dig below it, and verify ordinary beds elsewhere.
- [ ] Check that the call precedes Nia’s arrival and the factory lesson. Walk the growing greenhouse deck without entering a cutscene.

## Controls and cargo

### 03A · The interface follows the task

**Record and intent.** The world stays visible behind compact navy panels, cyan headings, condensed titles, pixel icons, and amber selections. Leave room to see Bosse and the block beneath him. The upper-left HUD needs useful context such as depth, area, and health. Remove duplicate stock totals and blocks dug. The hotbar and Statistics own them.

| Context | Input and result |
|---|---|
| World | Number keys 1–8 match the first 8 visible slots. Then Hand and Remove. Esc selects Hand in the shown world bar. Keep menu dismissal contextual. |
| Assign | Drag a backpack item to a slot, or hover and press its number. The binding points to stock. The binding never creates an extra item. |
| Tab | Play → backpack → field crafting → play once unlocked. No key repeat. During the lesson Tab closes the pack. Esc closes immediately. |
| Hand | Left-click a ripe bed to harvest. Use the empty hand for physical interactions. Some machines also support E. |
| Conversation | After Bea’s lesson, F talks nearby. A yellow ! marks new material. E advances. Preserve Next, Done, and saved line position. |
| Reference | C opens the Field Codex. G or Pause → Map opens the map. Statistics is reachable from the menu. M mutes all sound. |
| Other contexts | R rotates cargo or the selected machine. Right click depends on the active surface. See 03B, 03C, 04A, and 05A. |

#### Map and Quest Log

Unlock with the chart. Esc returns to pause from its Map button. The v0.0.94–.95 map adds a pause-menu icon, terrain cross-section, pan, zoom, depth markings, a location list, pixel markers, Center, and Show all. Represent player, town lift, checkpoint, relay, wreck, and lost cargo with legible symbols. Remove the prose color key and top-right Map button.

Default slots are Dirt, Ladder, Platform, Bench, Bucket, Checkpoint, and 2 blanks. Drop through platforms with S. The backpack shows up to 3 current objectives. A lost pack takes priority. Remove the duplicate Codex button and unrelated healing, hazard, and equipment guide. Replace the confusing .100 “Checkpoint · Hotbar or backpack” hint with contextual feedback only when useful.

- [ ] Bind slots 1 and 8, empty a stack, resupply it, cycle Tab, and reach the map both ways. Check that cargo stays visible in the quest list.

### 03B · One inventory geometry

**Record · .93 and .101.** All carried things have actual footprints. This includes planks, ladder kits, grow beds, checkpoints, and full and empty buckets. A quantity readout alone cannot do the job. The starting backpack is 6 × 4. A 36-cell upgrade is visible in an older HUD. Harness II reaches 6 × 8.

| Item | Backpack footprint | Stack and handling |
|---|---|---|
| Dirt | 1 × 1 | 400. Also sellable. |
| Wood | 1 × 3 | 80. Rotate to 3 × 1 for a fuel row. |
| Scrap | 1 × 1 | 20. Earlier images show 8. |
| Planks | 1 × 1 | 48. Drag directly into recipes. |
| Ladder kit | 1 × 2 | 24. Turn sideways when needed. |
| Raw gold | 2 × 1 | Older tooltip shows 2 per stack and 60 credits each. |
| Ingots | 2 × 1 | Earlier copper ingot stack held 3. Preserve footprint in outputs. |
| Grow bed / seed packet | Each 1 × 1 | Bed stacks to 3. Packet stacks to 1 in the .95 record. |

#### Actions

Use the same item art, orientation, occupied cells, and count across backpack, crafting, sale, warehouse, Feeder, and Output. Hover or hold and press R. Earlier touch builds support double tap. Allow rotation only if the resulting footprint fits. Reject overlap without losing the source. Keep cell sizes fixed when moving long items.

Render the held item above modal edges, labels, and panels. A deliberate drag outside the inventory drops the stack in the world. Esc or Tab cancels. Avoid drops over unrelated UI, protected lesson wood, and instant pickup after an intentional drop. Equip moved to the toolbar. Preserve Auto-sort and ordinary click-to-select behavior. Use floating tooltips. Remove the shifting selected-item card and its Rotate button.

- [ ] Rotate a log in the bottom row, carry it outside the panel, and drop it. Check dimensions, layering, collision, and inventory totals.
- [ ] Reproduce a 15/24 pack with only a horizontal strip available. Ground wood must enter a valid strip or compatible stack. A truly full pack must leave the pickup retrievable.

### 03C · Construction, movement, and return trips

**Record · .115–.118.** Early platforms beat ladders. A long ladder now wins a repeated commute and doubles as freight infrastructure.

#### Work in runs

- Start within 5 blocks. Drag from the first rung vertically. Existing sections cost nothing. Release to place, or Esc to cancel. Platforms and walkways stay level. Blocks, shelves, walls, windows, and lanterns follow the dominant axis. Pipes and tubes can turn once. A click opens a shelf. A drag extends it.
- W and S climb at 16 blocks/s, or 24 with the counterweight, replacing 65 px/s. A 300 m ascent takes 18.75 or 12.5 s. Release to stop, move sideways to leave, or press Space to jump off. Service ladders carry freight too.
- Revalidate on release. No skipping an obstruction, unsupported cell, or stock shortage. Respect player and creature clearance. Use the same validator for clicks and runs. Keep discrete machines individually placed unless verified otherwise.
- Right-drag, use Remove, or Shift + left-drag. The orange preview stops at gaps, different materials, protected pieces, occupied shelves, active freight, or pack limits. .118 tracks newly placed solids, including falling sand and gravel. Older solids require drilling.

#### Travel is part of the mine

Use placeable checkpoint kits and a town lift to return to established sites in the continuous world. Later plants can commission named lift stops. Make recovery of the lost pack a clear objective. The old guidance says the town lift restores full health.

**Debug starts** are test fixtures. Later starts should have suitable upgrades already installed. Leave progression earned by ordinary checkpoint users intact. A remembered 1 km start stands on a ledge at 996 m. That coordinate is not a geological boundary.

- [x] Compare a long ladder with repeated platform jumping. The .115 check covers 300 m at both speeds and a 75-jump platform route.
- [x] Verify that goods can reach a connected destination through the rungs. In .116, follow three ingots from Output to the shelves and a copper refill in the opposite direction. Check parallel shafts with and without a tube junction.
- [x] In .117, open a shelf with a click, extend it by dragging, connect the terminal through a bend and check delivery. Verify the first blocked cell, lower stock between preview and release, and reload without paying twice.
- [x] Reclaim a run in both directions. Check gaps, insufficient stock, a protected endpoint, and a full pack. Verify conservation after loading again. The .117 checks cover a shortage before placement. The .118 checks cover refunds, active freight, material changes and saved ownership.
- [ ] Reach a checkpoint, return to town, travel back, and recover a dropped pack. A practice start should never grant items to the normal save.

## Crafting and food

### 04A · A pattern you can learn

**Record · .100–.102.** One 4 × 3 grid serves ordinary crafting. The bench also offers field recipes. Early recipes used a selected ghost layout. The later direction is to let a player who remembers the layout build it without selecting a recipe. Treat a recipe selection as optional help. Render the needed shapes, orientation, and remaining counts without supplying items.

#### Match and reserve

Compare the relative offsets, IDs, and orientations of the occupied ingredients. An otherwise identical pattern moved within the grid should still match. Do not silently rotate ingredients. Every available layout needs one unambiguous outcome. In particular, the old single-scrap Salvaged ladder and Empty bucket visibly collided. The later bucket uses 3 scrap in a V. Reject ambiguous matches instead of selecting the first catalogue entry.

The later grid records borrowed ingredients with their source inventory, position, and orientation. Combine backpack and connected warehouse stock. The player can undo, reset, change patterns, or leave without destroying or duplicating reserved stock.

#### Work with stacks

Right-click an unheld stack to split it. While carrying a stack, right-click places 1 unit per click, including onto a compatible occupied recipe position. Continue in visual inventory order. Drag or select and click to drop a whole stack. Shift-drag places 1. One click crafts as many sets as the limiting socket permits. “Craft ×N” shows total output. The batch picker is obsolete. Tutorial, rig, and Verksta fittings cap placements at 1 set.

**Acceptance rule.** Before spending ingredients, simulate the entire matched batch after consumption, including residual stacks, merges, rotation, and returned containers. Confirm only if the full result fits. Highlight the merged result. Leave surplus ingredients in place. Example from .102, a row of 4, 2, and 3 planks makes 8 shelves and leaves 2, 0, and 1. Refilling to 2 each predicts 8 more.

- [x] Reproduce the 24/24 Copper rungs report with 4 copper in one cell. Spending 1 leaves 3 in that cell. If no kit fits, preserve the materials and explain the blockage.
- [x] Repeat with a freed 1 × 2 strip and with an existing kit stack. Check output totals.
- [x] Check undo behavior after a partial run with later batch crafting.
- [x] Fill a pattern from 2 storage sources, exhaust one stack, then cancel. Recover every unused item once.

### 04B · Recipe reference and item use

**Record · Prefer .100–.102 patterns over .95–.96 examples.** Relative positions distinguish outputs. Reserve space for both the crafted stack and any returned containers.

| Product | Evidence for inputs and result |
|---|---|
| Folding bench | 1 horizontal log over 2 scrap at the outer ends. Placeable 2 × 2 bench. More can be made. |
| Planks | 1 horizontal log → 3 planks. The greenhouse uses a single 4-log socket → 12 planks. |
| Ladder kits | 6 planks in a 2 × 3 rectangle → 6 kits in the lesson. 1 scrap → 1 kit or 1 copper ore anywhere → 3 kits. 3 copper stacked → 9 kits. |
| Platform / wooden shelf | 1 plank places a platform. Later, 3 planks in a row → 4 wooden shelves. |
| Checkpoint | 2 vertically adjacent scrap. Ballasted kit uses 4 stone, 2 gravel, and 1 scrap. Both yield 1 kit. |
| Empty bucket | 3 scrap in a V. A straight line fails. Supersedes the 1-scrap bucket. |
| Seismic charge | Clay, biomass, and clay in one row. Equip and left-click underground to reveal deposits and tunnels within 12 m. No terrain damage. Preserve charges on repeat scans. Switch to Hand when empty. |
| Drinking water | 2 sand + 1 gravel + 1 full bucket → 8 drinks and 1 empty bucket. Migrate old filters to drinks. |
| Tube / mine lantern | Glass right of copper → glass tube. Glass below copper → mine lantern. |
| Grow bed | 1 seed packet + 2 planks + 1 scrap → 1 seeded kit. See 04C. |

**Consumables.** Put seismic charges, drinking water, and tomatoes on the hotbar. Left-click uses the selected item. Remove their old backpack action buttons. Keep tomato eating. Tomatoes restore 30 HP. A hearth restores 2 HP/s when dry and still within 3 blocks. An older filter healed up to 25 HP when used with water. Do not copy that number to a single drink without evidence.

- [x] With room for drinks but no room for the empty bucket, verify the craft is reversible or refused. Compare full and empty bucket counts.
- [x] Use a charge underground and compare terrain before and after. Check that eating and drinking decrement only the selected stock.

### 04C · Buckets, beds, and the seed economy

**Review · §04C.** The packet return below has no confirmed release. [Four harvests](../../tests/review140/early.js) of the shared beds in .140 gave twelve tomatoes and zero seed packets. Cart finds and seeded kit recovery still work.

**Record · .95 onward.** A full bucket contains 8 fluid units, exactly 1 full tile. Reach is 5 blocks. With the bucket equipped, left-click water to scoop, or left-click a valid empty space to pour. A shallow scoop can draw from connected water. Failed transfers leave the world and bucket unchanged. Ordinary Dirt can overwrite water. The proposed pressure exception is in 11A.

#### From the lesson to an outpost

Bea’s original plot measures 8 blocks across by 4 deep. The ladder is at the left. The 3 fixed beds are 2 columns wide apiece. The last installation consumes the lesson packet. Pouring 1 bucket onto any dry bed waters the group without flooding the room. A complete group produces 3 tomatoes after 45 seconds. Rewater after harvesting.

After the lesson, the folding bench lists **Grow bed** under Supplies. Assemble it manually. Each letter below is one ingredient cell. The outside dots stay empty.

```text
· S ·    S  Tomato seed packet
P X P    P  Plank     X  Scrap
```

> A little patch of Mellanland under glass.

Place the kit over 2 level blocks with 3 blocks of headroom. The .96 check allowed clicking either the ground or the empty tile above. Successful placement returns to Hand. Each independent bed takes 1 bucket and grows 1 tomato in 45 seconds. A dry bed stores −1, a growing bed saves remaining seconds, and a ripe bed stores 0.

Right-click returns the seeded kit. Removing a ripe bed also collects its fruit. Removing support recovers the kit. The original seed cannot be duplicated. In .95–.96, E harvested. The later interaction uses **Hand and left click within 5 blocks**. Mineshafts bring seed finds. A later rule returns 1 seed packet per 6 harvested tomatoes.

- [x] Pour onto the second half of a standalone bed, reload mid-growth, and harvest with Hand. Verify the shared group is still dry. Verified in the restored .98 tests.
- [ ] Scoop shallow connected water, pour into air, and repeat near a blocked cell. Check the net 8-unit transfer and unchanged failures.

### 04D · Building and bench patterns

**Record · Working pattern dictionary.** Match orientations exactly. Rows in these descriptions can slide around the grid as a unit. The pattern book is a guide. An arrangement of actual items is sufficient.

| Recipe | Arrangement | Result |
|---|---|---|
| Ballasted checkpoint | Bottom row of 4 Stone. Place Gravel, Scrap, and Gravel directly above. Check the horizontal offset. | 1 kit |
| Charcoal | 2 horizontal logs, one above the other. | 2 fuel |
| Glass tube | Copper left of Glass. | 8 tubes |
| Mine lantern | Copper above Glass. | 1 light, radius 4 blocks |
| Pneumatic terminal | Scrap, Glass, and Scrap. Copper directly below the Glass. | 1 terminal |
| Brick wall | 2 Bricks in a row. | 4 sections |
| Window | Glass, Scrap, and Glass in a row. | 2 windows |
| Walkway | Paver, Scrap, and Paver in a row. | 4 sections, +40% running speed |
| Hearth | 5 Bricks, 1 Glass, and 2 Pavers. Confirm exact layout. | 1 healing station |

#### Permanent fittings

| Fitting | Materials | Effect |
|---|---|---|
| Glass survey lens | 2 Glass and 1 copper | +1 scan block |
| Firebrick lining | 5 Bricks and 1 Scrap | Furnace heating 7 → 5 s |
| Ladder counterweight | 3 Pavers and 2 Scrap | Climbing speed 16 → 24 blocks/s |

**Historical water pattern.** The filter was a vertical column of sand, sand, and gravel. The replacement was designed as a diamond with a full bucket above, sand at both sides, and gravel below. The later yield and empty-bucket return are recorded. Verify the diamond layout before fixing a canonical shape.

- [ ] Turn copper and glass from horizontal to vertical and verify the result switches between tubes and a lantern. Test at different grid offsets.
- [ ] Build and recover a shelf wall, test a walkway and hearth, and compare the actual heating time before and after the lining.

## Industry

### 05A · Inside the Verksta

**Record and intent.** The workshop turns raw material into things the player wants to carry back down. Start with a readable line and let the player reconfigure it. A common observed sequence is Feeders → belts → smelter → press → Output. A layout guide and a scrap count sit above the floor.

#### Scale matters

| Where | Geometry and interaction |
|---|---|
| Production floor | 16 × 10 shown. Feeders, Outputs, and conveyor pieces each occupy 1 × 1. The illustrated smelter and press occupy 2 × 2. |
| Feeder inventory | Four cells in one row. Wood must be rotated horizontally and occupies 3 cells. Compact fuels have a spatial advantage. |
| Output inventory | Four cells in one row. A 2 × 1 bar occupies 2 adjacent cells. Use spare stack capacity before requiring a new footprint. |
| Placement | R rotates the held machine. Right click releases it. Left-click a machine with a free hand to inspect or configure it. |

#### Routing must explain itself

Differentiate the smelter’s material inlet from its fuel inlet both on the floor and beside the numbered Feeders. A player should be able to trace a line from either end. Display machine state, active countdown, occupied cells, and destination. Rotate machine ports with R. Mixed cargo on a shared belt jams it. A branch on the hot-material belt alternates ready presses. A full Output stalls the press with the product intact.

Treat incompatible input, missing fuel, crossed belts, and a full output as different conditions. Point to the affected port, item, and remedy. A valid piece of gold should never be diagnosed as a belt jam simply for being gold.

- [ ] Rotate a log in the backpack, place it in fuel, and compare its art and footprint. Swap material and fuel to see the correct rejection.
- [ ] Feed 1 gold plus fuel. Block and then clear the output. Verify exactly 1 gold ingot is eventually available and no stock disappears.

### 05B · The material loop

**Record and intent.** Use ore metadata to associate a feedstock with the right bar, ingot, or plate. Preserve recipe-specific batch sizes. The gold correction does not require every ore to have identical economics.

| Feedstock | Processing and reason to carry it |
|---|---|
| Copper | 2 ore + 1 fuel → 1 ingot through furnace and press. Copper drill uses 3 ingots. Raw copper also appears in the emergency ladder recipe. |
| Gold | 1 raw gold → 1 gold ingot with valid fuel. Support a single lucky find. |
| Iron | Find deposits of 4–5 from about 200 m in deeper Topsoil mineshafts. Mine with copper. 2 iron ore + 1 fuel → 1 ingot. |
| Steel | Bring iron to town with copper installed. Install the bit with 2 iron ingots, 1 coal, and 1 scrap. No separate steel biome. |
| Silver | Found in Glass Hollow. 2 ore + 1 fuel → 1 pack of contacts. Used in the sensor and tip. |
| Wolfram | 1 ore + 1 fuel → 1 plate. Dense ore and violet cores drop ordinary wolfram in different quantities. |
| Stone | Rock, granite, boulders, and rubble drop Stone. Crusher converts Stone → Gravel → Sand without fuel. |
| Sand and clay | Sand → Glass. Clay → Bricks. Kiln products also include Pavers. Sulphur, fuel, and 1 extra biomass binder make rubber seals. |
| Gravel | A separate resource used for water production, ballasted checkpoints, and further crushing. |

Sand, Clay, Gravel, and Stone stack to 99 each. Dirt is separate. A bench makes 2 charcoal from 2 wood. With 1 fuel per batch, 80 wood in 3 cells can beat coal’s 12 per cell. Recheck this tension against the intended compact-fuel advantage. Keep the Ladder Counterweight. Stone rungs were rejected.

- [ ] Recover each surface material and inspect its identity. Exercise both Crusher steps and the Glass and Brick recipes.
- [ ] Verify which machines, fuels, and yields apply to iron, steel, and silver before balancing. Preserve the 1-gold exception in every feed path.

### 05C · Warehouse, trade, and plans

**Record · .73–.74 network and .82 bench.** The warehouse wall and pneumatic freight system make small underground outposts useful. A checkpoint handles travel. Tubes handle stock. Conventional isolated chests were superseded by this shared storage direction.

#### Connect a working line

1. One shelf gives 1 storage cell. Adjacent shelves form a wall. Route glass tubes toward the socket on the Verksta’s right wall. Connect shafts through the pipe-equipped rungs. Confirm the final connection rules with the fallback.
2. Let an incoming tube feed a specific Feeder. Its Auto-fill selection requests one material, such as Copper or Biomass. Off leaves it manual. Only request quantities that actually fit the row.
3. Auto-send routes output to storage. Preserve items through full warehouses, disconnected lines, and interrupted production. Verksta activates freight on old and new ladders. Mint lights mark the right rail. Tubes or terminals connect there. Adjacent shafts remain separate until linked. In-flight capsules keep their route.
4. A connected folding bench may borrow warehouse materials directly alongside backpack items. Return cancelled stock to its original source. Completed products enter the backpack.

#### Trade and progression

Use the ordinary inventory for selling. In this context, right-click moves an entire stack to the sale window, including Dirt. In .111 freight buys 10 Dirt for 1 ¤ and leaves leftover blocks in the pack. Mos recognizes azurite, an empty pack, Dirt, scrap, mixed loads, and more valuable shipments. Earlier speech branches use 50 credits for high value and 20 credits or any ingots for business.

Nia’s store is a blueprint grid. Hide wreck-only plans. A purchase leaves the sale grid and enters **Purchased**. Default there when sold out. Show **Ready to install** first, then other uninstalled plans, then dimmed installed ones. Installation spends the actual materials at the appropriate bench. Use “Install” and “Installed” consistently. Nia comments on rig condition, upgrade types, and expensive purchases from 140 credits.

- [ ] Request copper and fuel independently, stop the belt, fill storage, and restart. Reconcile backpack, line, and warehouse totals.
- [ ] Buy the final available plan. Check tab selection, sorting after changing materials, wreck exclusions, and installation cost.
- [x] Load a whole Dirt stack with one right click. Sell 27 Dirt for 2 ¤ and keep 7.

### 05D · Timing, prices, and bottlenecks

**Review · 05D.** The [restored catalogue](CATALOG_140.md) lists all 41 tested patterns, 28 sale rates, and the capsule timing formula. In .140, Sand, Clay, and Gravel have no raw freight listing. The complete starter line produced its first ingot after 17 seconds unlined or 15 seconds lined. The [factory replay](../../tests/review140/factory.js) also checks a blocked Output and alternating presses.

**Record · Production values from historical implementation and design notes.** Treat these as comparison values for the new build. Where a single sell price appears it applies per item, even if a batch uses several inputs.

| Process | Recorded timing |
|---|---|
| Conveyor | 1 s per edge. The longer supply route determines ignition. |
| Furnace | 7 s or 5 s lined. Each batch burns 1 Wood, Biomass, Coal, or Charcoal. |
| Press | 3 s. The recorded starter line takes 17 s to deliver its first ingot. |
| Crusher | 3 s per pass. No fuel. |
| Extractor | Costs 35 ¤ and 1 copper ingot. Supplies 1 copper every 10 s. Respect requests for other stock. |

| Material | Raw ¤ | Product | Product ¤ |
|---|---|---|---|
| Copper | 12 | Copper ingot | 34 |
| Gold | 60 | Gold ingot | 80 |
| Iron | 9 | Iron ingot | 26 |
| Silver | 23 | Silver contacts | 56 |
| Wolfram | 65 | Wolfram plate | 82 |
| Sulphur | 24 | Rubber seal with binder | 44 |
| Malachite | 46 | Copper coil | 62 |
| Fluorite | 105 | Ceramic sleeve | 128 |
| Sand / Clay / Gravel | Verify | 1 unit → Glass / Brick / Paver | 10 / 9 / 8 |

**Capacity check.** A row held 48 coal, 32 biomass, or 24 charcoal. Earlier unit prices for coal and charcoal were 4 ¤ and 3 ¤. Recorded ore stacks include iron 4, silver 3, and wolfram 3. Contacts stack to 4 at 1 × 1. A plate stacks to 4 at 2 × 1. Verify later balance changes before forecasting profit.

- [ ] Time an empty starter line through first output. Fill an Output during production, empty it again, and confirm the press resumes with no lost material.
- [ ] Observe a branching hot belt, the extractor with a non-copper request, and the same fuel load with and without lining.

## Rig and geology

### 06A · A drill the player can hear

**Record · Mining and rig calculations.** The motor determines how often the bit strikes. Penetration determines which blocks it can cut and how much toughness remains. Damage determines how much HP a valid hit removes. Show and sound each impact. The earlier roughly 148 hits/s readout was rejected.

```text
if penetration < block.minimumPenetration → blocked
remainingToughness = max(0, block.toughness − penetration)
effectiveDamage = drill.damage − remainingToughness
if effectiveDamage <= 0 → blocked
hits = ceil(block.HP / effectiveDamage)
rate = 3 / (motorTimeMultiplier × careerTimeMultiplier)
nominalSeconds = hits / rate
```

| Motor | Time multiplier | Hits/s before career link | 4 HP rock, 1 effective damage |
|---|---|---|---|
| Starter | 1 | 3 | 4 hits, about 1.33 s |
| I | 0.6 | 5 | 4 hits, 0.8 s |
| II | 0.4 | 7.5 | 4 hits, about 0.53 s |

Base damage is 1. The career link supplies a separate 0.75 time multiplier when active, otherwise 1. Nominal time expresses continuous throughput. Verify the first-hit phase, cancellation, and tick rounding against runtime. At 120 Hz, the unmodified intervals are 40, 24, and 16 ticks.

#### Why a 1 HP core can stop the player

A minimum is a hard gate. A 1 HP block with minimum 10 and zero toughness resists the starter forever. Copper breaks it in 1 hit. A violet wolfram core uses the same idea at 30. Increasing motor speed alone never bypasses the gate.

A sideways cut takes the duration of the harder of its 2 targets. Both pay out together. Releasing early or jumping cancels. Tell the player which material or tip is needed when blocked.

- [ ] Check 1 HP gates at 9 and 10 penetration, then a case with no effective damage. Check rock at all 3 motor rates.
- [ ] Interrupt a paired cut and resume. Verify that neither half pays twice and the motor does not change when installing a tip.

### 06B · Rig upgrades and the Statistics page

**Record · Earlier costs and sources.** Price buys access to a plan. Installing uses materials. Wreck-exclusive and free delivery plans stay out of the paid catalogue.

| Plan | Source or cost | Installation |
|---|---|---|
| Copper drill | Nia, 5 ¤ | 3 copper ingots → 10 penetration |
| Steel drill bit | Free after copper and iron brought to town | 2 iron ingots, 1 coal, and 1 scrap → 20 |
| Wolfram tip | Free after steel and a finished plate in town | 2 plates, 1 silver contacts pack, and 1 scrap → 30 |
| Drill motor I / II | 45 ¤ / Glass Hollow LIVE-B boring rig | 2 scrap / 1 wolfram plate and 1 copper coil |
| Cargo harness I / II | 65 ¤ / Rootwild LIVE-A freight crawler | 4 scrap / 6 scrap and 2 copper ingots |
| Geological scanner | 75 ¤ | 2 scrap and 1 copper ingot |
| Hydraulic legs | 90 ¤ | 3 scrap and 1 copper ingot |
| Heat baffle | 50 ¤ | 2 wolfram plates and 1 rubber seal |
| Insulated harness | 65 ¤ | 2 copper coils and 1 ceramic sleeve |

#### Show what the player can do

Compare old and new values with the old value muted and the new one green. Give separate flavor and mechanics lines. Use digits, units, and the Oxford comma throughout the UI, Codex, and dialogue.

**Hydraulic legs**  
Jump height · 4 → 6 blocks. A 1.25× jump-speed increase changes the height through gravity and the discrete simulation. Calculate actual height. **Geological scanner** · 3 → 5 blocks. A survey lens adds 1. **Backpack** · 6 × 4 → 6 × 6 → 6 × 8.

The menu’s Statistics page shows one lifetime, including blocks dug, distance travelled, deepest point, jumps, trees, freight, tomatoes, drinks, helmets, and ladders. Preserve the odd counters. Keep Humanity hidden except in a deliberately opened debug section.

- [ ] Check each plan source, material deduction, and resulting statistic. Installation is permanent across reloads. No double-counting between “shift” and “lifetime.”

### 06C · Reading the section

**Record · Surface-world constants.** 1 vertical block = 1 m. A tile is 16 internal pixels. The surface reference row is 12. The connected world is 480 columns across. Earlier settlement coordinates were retained with a westward extension of 192 columns. Distinguish a survey destination such as Glass Hollow from the geological layer beneath it.

| Stratum | Entry depth | Read the ground |
|---|---|---|
| Topsoil | 0 m | Deep dirt, caves, roots, streambeds, and workings. Iron fits here. |
| Grey rock | 300–320 m | First sustained penetration check. The town copper bit matters. |
| Svavel Rift | 404–424 m | Heat, sulphur, and upward vents. Check side passages. |
| Norrsken Deep | 544–564 m | Electrical danger. This upper band predates the 2 km extension. |
| Faulted rock | 704–724 m | Dipping fractures and branching seams of iron, copper, and gold. |
| Lower Svavel Rift | 1,000–1,020 m | Hot horizontal tubes, wolfram, and later LIVE-D return works. |
| Lower Norrsken | 2,000–2,020 m | Rolling contact, upright fissures, cold seams, and refrigeration. |
| Bedrock | 2,552 m | Final 2 rows. The last survey is 52 m above this seal. |

Contacts roll independently with relief of 20 blocks. Query the actual column for rendering, HUD, scanning, and music. Avoid a straight horizontal join. A survey can still be awarded at an exact depth. Save exposed terrain and keep new procedural passes from moving existing digs.

**History.** Separate 420 m dives remain a compatibility case. The connected mine ended at 704 m through .109, then 1,304 m in .110, and 2,104 m in .135. The older screenshot showing Svavel at 131 m predates the distance expansion. Do not mix those scales. New return works start at 1,304 m. The later ice extension starts at 2,104 m.

- [x] Trace one boundary across multiple columns. Compare terrain, HUD, and soundtrack. Verify crossing the survey line away from its sign.
- [x] Compare an upgraded world and a new world with the same seed. Check the original dig, player structures, and old bedrock join.

### 06D · Physical feedback and hazards

**Record.** Fixed simulation step 1/120 s. Standard top speed 150 px/s or 9.375 blocks/s. Standard gravity 780 px/s². Heavy tuning uses 165 and 850 respectively. Terminal downward speed was 480 px/s. Velocity units in a simulation are not necessarily the most useful UI units.

**Statistics intent.** Display top speed in blocks/s, acceleration in blocks/s², jump height, jumps available, scan radius, pack dimensions, and drill performance. The initial jump count is 1. Reserve double and triple jumps and flight statistics for supported upgrades. A historical jet speed of 110 px/s alone does not establish a playable flight feature.

| Hazard | Readable warning and response | Base hit |
|---|---|---|
| Heat vent | Up to 4 blocks upward. Period 4.6 s. Wait, cover it, or remove the source. | 26 HP |
| Arc node | Up to 6 blocks right. Period 3.8 s. Platforms let it through. Solid cover stops it. | 36 HP |
| Rockfall | Read the supporting pillar and warning. Install a brace, or get clear. | 15 HP |

Health starts at 100 HP, armor at 0, and regeneration at 0 HP/s. Matching hazard protection halves damage. Check rounding for odd values. Preserve town lift healing and pack retrieval at the fall site.

#### Electrical readability pass · .140

[Compare the restored room with and without cover](#restored-v00140--live-wires) · [Route measurements](#first-kilometre-route-audit)

The phase was `(time / period + x × 0.387 + y × 0.173) mod 1`. Arcs start warning at 56% and fire at 81%. The art revision keeps the existing rules. Use yellow lightning stencils, ceramic insulators, amber cues on every threatened tile, and a branching violet-white discharge. The fixture at 577 m showed all 3 phases. A node must never read as a safe platform.

- [x] Compare a platform, solid cover, and an open arc lane. Match the warning cells to the actual reach. Test vent orientation separately.
- [x] Verify protection, low-health feedback, lost-pack priority, and healing using the same HP values as Statistics.

## First kilometre

### 07A · Give dirt a geography

**Record.** The player should know a streambed from a seam before opening a tooltip. Shade unscanned cells slightly darker. Scanning reveals mineral hints in the ground. Reveal the whole interior when the player digs to a ruin. Apply concealment to platforms, supports, and room decorations as well as walls.

| Encounter | What pulls the player sideways |
|---|---|
| Natural Topsoil | Caves, peat, roots, fossils, boulders, clay-lined pools, and gold-bearing sand and gravel. Copper clusters of 3–6 or a richer 10–20 reward following the seam. Azurite occurs deeper. |
| Shallow outcrops · .111 | At 31–94 m, choose between a dry passage and a mineral-bearing split. Early ore should teach the value of turning. |
| Buried LIVE-A | The recorded layout attempts 12 rooms across 55–290 m, with a mess hall near 65 m east of Bea. Mess, pump, repair, and dispatch rooms have cable and pipe traces extending 50–90 tiles on opposite sides. |
| Mineshaft · .97–.99 | Spot a hoist, old carts, salvage, seed finds, and compact fuel. Deeper Topsoil supports copper-gated iron from about 200 m. Ancient roots in the 450–599 m region also carry 4–7 coal. |
| Hanging gravel · .136 onward | A dry streambed hangs over a fossil support. A release opens access to a gold shelf. Explore the alternative copper route. The [restored seed 7 start](#restored-v00136--broken-freight-lines) puts the fossil west and the copper east. See 11B for the unresolved incentive. |

#### Empty the lockers, then take the walls

Two withdrawal-only 4 × 2 lockers per LIVE-A facility. An empty locker yields 1 scrap when dismantled. The later facility pass increased a fully looted ruin from 3 to 15 strikes. At the 3 motor rates that is 5, 3, or 2 seconds. Right-click and Remove also require holding. The empty landing pod has its own early eligibility rule.

- [ ] Follow a buried line with the scanner. Confirm no deck shows through the fog. Loot, leave, return, and dismantle without duplicating cargo.
- [ ] Play the mineshaft with a copper bit. Bring home enough iron and coal for steel and leave the normal tunnel usable.

### 07B · The Second Drill and Room for Two

**Record · .103–.105.** The blind, armored burrower feels vibrations through its claws. It is an animal with a job to do. The player gets a shortcut, a rich pocket, and eventually a choice about bringing it home.

#### How the puzzle changed

- **.103** placed a dry Rootwild gallery around 458–599 m by iron, old roots, and glowing mushrooms. Drill noise elicited 2 answering knocks. A second burst attracted it through the bank. Players could bypass it over the top. It could also float when undermined.
- **.104** added falling, body occupancy, a sealed bank, a larger reward, and the optional adoption quest. The prototype showed an explicit rhythm guide. Recorded reward was 8 iron and 2 gold tiles. The shortcut was 8 blocks long and 2 high. Verify geometry after enlargement.
- **.105 · Bellstone.** Enlarge the chamber and surround it with visibly different, impenetrable rock. Remove the named beats, tutorial panel, automatic demonstration, E/Q prompts, and single target. The internal reference is the traditional “Shave and a Haircut” knock. Keep its name off screen. Let the player knock 5 times with the drill on any wall, ceiling, or floor. One attempt can span surfaces. The animal supplies the final 2 knocks. Let dust and vibration communicate a reply with sound muted.

The .103 sequence was idle → listen → warning (1.5 s) → dig (19 ticks per tile) → feed (1.3 s) → return (30 ticks per tile). The burrower pushes gently, leaves ore, and earns no player mining credit. Protect occupied cells and player property, and save mid-excavation.

#### Room for Two

After the tunnel opens and the animal settles, approach within 3 blocks with Hand and give it 1 tomato. Build a nest in the Stuga with 2 planks and 2 biomass. Return to invite it home. Under the desk lamp, petting it releases 3 fading hearts. The gallery remains open. Quest states are `none → hungry → fed → nest → home`.

- [ ] Try digging around the roof, drilling mixed surfaces with sound muted, undermining the animal, and building through it.
- [ ] Reload before and after each adoption step. Keep only one animal and charge for the nest once.

### 07C · A roof, a pump, and a sensor

**Record · Living ground, Drowned Works, and Silver.** The recurring pattern is to make the terrain readable, let the player interfere, and leave the consequences in place.

#### Fractured ceiling · .104 onward

Try 4 ceilings across the world, 1 per horizontal sector, at 335–394 m. A central pillar supports a marked 3-block span. Disturb the support and give a warning before 3 rubble blocks fall. Rubble has 2 HP and yields Stone. Bracing allows a controlled approach.

**Iron brace.** Craft at a bench after the Verksta is built. Place 1 plank above a vertical iron ingot in the pattern. The item takes 1 × 2 cells, rotates in inventory, and stacks to 12. Anchor the 1 × 2 jack at its lower end, including over a rear brick wall. Dismantle either half to recover it. The sprite has a wooden cap and copper collar.

> Warranty void in the event of a cave-in.

#### LIVE-B Pump 04 · .107

Follow a water main in Glass Hollow to the flooded cistern and its pressure gauge. Cross above it for gold and azurite, or remove enough water to release the service hatch. After building Verksta, craft pumps, pipes, and valves at the folding bench. The practice loadout included steel, 1 pump, 12 pipes, 2 valves, and 4 drinks. Check drainage, buckets, and pumping as valid solutions. The anti-erasure rule is still a proposal.

#### Silver and vibration · .108

In Glass Hollow at 480–599 m, 2 silver seams have 2–3 ore apiece. Smelt and press contacts. Craft a reusable vibration sensor with scrap, contacts, and scrap in one row. Equip and left-click underground. Bearing strength is 1 bar within 240 m, 2 within 96 m, and 3 within 32 m. Signals include facilities, the sealed gallery, Pump 04, Dispatch Yard, and later hoists and cores.

- [ ] Brace the marked span and cut beside it. Repeat without the brace. Compare rubble, warning, and recovery.
- [x] Approach a live target at each sensor boundary and check whether it retires after completion.

### 07D · Surveys and Dispatch Yard

**Record.** The connected mine has two survey storylines. Rootwild and Glass Hollow share a surface. Free travel resumes at safe named stops. Early wrecks and much deeper mineral opportunities can carry the same regional name.

| Route | Early records | Consequence |
|---|---|---|
| Rootwild | Relay at 21–27 m, wreck at 25–30 m. LIVE-A freight crawler. | 45 ¤ report and the Cargo harness II plan from the wreck. |
| Glass Hollow | Relay at 36–42 m, wreck at 44–49 m. LIVE-B boring rig. Finn’s distress call. | Drill motor II from the wreck. Bring Finn home, or return the recorder for 95 ¤ and leave him below. |

The Survey Map identifies You, Town lift, Canteen junction, relays, wrecks, checkpoints, facilities, and lost cargo. Entries can show a bearing, depth, remaining locker count, or “Plan recovered.” Examples include A-01 Mess hall and A-02 Pump room. Filing at the lift drives the sky events. An escort or unfiled record alone does not count.

#### LIVE-B Dispatch Yard · .109

At 620–675 m in Glass Hollow, the optional 37-block yard has a flooded trench, a 17-block conveyor, and a working loader. Follow it, park it with the maintenance isolator, or register at a pigeonhole and ride as freight. The loader can push but does no damage. It dwells 300 ticks, travels 16 blocks in 540 ticks, and takes 78 ticks to board or leave.

All routes reach the archive at the east office. Completing the pallet trip earns the separate departure-board clue. The final 17 occupied seats on Shuttle 17 are assigned to AZURITE. A tiny house is scratched beside seat 17. Copy the archive and park the loader before dismantling. Allow room for 10 scrap and require 15 strikes. The track then becomes removable platforms.

- [x] Try all 3 routes, jump off before the end, and complete a full ride. Keep the clue tied to the ride and the archive accessible independently.
- [x] Complete the 2 surveys in both orders, with each Finn choice. Verify distinct records and the same final revelation. The .120 checks also compare the 45 ¤ and 140 ¤ totals.

### 07E · The first kilometre

**Record · .110.** Follow the fractures, set a checkpoint before crossing the hot vents, and meet the lower Rift. Reaching 1,000 m marks the actual first crossing on the chart, unlocks a Codex entry, and enables signals for unmined cores. A plaque belongs on a physical cavern wall. The debug start is at 996 m with the crossing to the right.

#### Why come back with a better bit?

Ordinary wolfram starts past 1,040 m. Beyond 1,200 m, 2 dense seams contain 2 and 3 blocks. Six violet cores appear in 2 early pairs and at the ends of the dense seams. The lowest-HP prize has the highest penetration requirement.

| Deposit | HP | Minimum penetration | Yield |
|---|---|---|---|
| Iron / dense iron | 6 / 9 | 10 / 20 | 1 / 2 iron |
| Silver | 9 | 10 | Silver ore |
| Wolfram | 10 | Copper can cut it | 1 wolfram |
| Dense wolfram | 12 | 20 | 2 wolfram |
| Violet core | 1 | 30 | 3 wolfram |

Return with steel installed and a finished plate in the pack, Verksta Outputs, or warehouse. Nia delivers the free Wolfram tip plan. At the bench, lay horizontal plates across the top and bottom of a 2 × 3 rectangle. Place scrap at middle left and silver contacts at middle right. Installation increases penetration alone.

> Nia stamped her initials on the tip. It cost her a perfectly good stamp.

**Wolfram seam practice.** The .110 fixture starts at 1,265 m with steel, scanner, Motor II, a checkpoint on the left, and a prepared line. The save must include the wreck flag that makes Motor II legal.

- [x] Locate a core with steel, fail the penetration check, bring a plate home, and install the tip using the pattern without choosing a recipe.
- [x] Cut the same core in 1 strike. Check for 3 wolfram, unchanged motor rate, and the correct remaining sensor targets.

## Scenery and sound

### 08A · The lake is a transmission

**Record · .119–.122 with .127–.130 refinements.** The .119 prototype used faults at 30 minutes and a crash at 50 minutes after 60 seconds of surface exposure. Retire that timer. The visual shift carries the corporate horror. First let the player like the lake. Later, let them notice that somebody has been keeping it running.

> The lake view is a transmission. The first fault should be easy to dismiss. By the time the picture fails, the player should have seen enough of the working valley behind it to suspect what’s coming. Nobody interrupts to explain it.

- [x] Reproduce the .119 clock in its historical build. Check the first fault, both gates for the crash, time below 1 m, and a reload before and after the valley appears.

#### The story clock

| Story event | Picture and sound |
|---|---|
| Bo’s crash | A faint 0.18 s tear in one patch of sky. If the impact is skipped, skip its fault. |
| Bea lands | Another 0.18 s tear elsewhere. Preserve the different placement. |
| Nia arrives | A slightly stronger defect with a brief music dip. |
| First survey paid at the town lift | A 3 s warning, repeated stutters, and a glimpse of working industry. Keep the fault easy to rationalize. |
| Both Rootwild and Glass Hollow paid | A 6 s failure. The scenery drops away to a working valley. Cut the meadow birds. Bring in the mill and the new score. |

Either filing order works. Either outcome for Finn counts. If both are filed together, play the warning before the collapse. Neither a pending record nor an escort is a filed survey. Do not trigger on 30 minutes elapsed, current depth, upgrades, production, or accepted contracts.

The collapse advances during active surface play down to 1 m. Suspend it underground, while paused, in the backpack, or while away. Save a partial transition. Keep movement available. Reduced motion substitutes a dim band and dissolve for tearing. Afterward, the failure remains part of the story even if the player tunes a working feed.

- [x] Check both 0.18-second landing slips in .121. Compare their positions, skip the impacts and reload during each effect.
- [x] File each survey first, file both together, and test both Finn outcomes. Confirm exactly one warning and one final failure.
- [x] Walk below 1 m during the collapse, reload mid-transition, and compare paused, muted, and reduced-motion play. Verified in .120.
- [x] Returning to the lake preserves both surveys, either outcome for Finn, the payout, and conversation history in .132.

### 08B · What breaks, and who notices

**Record and intent.** Even before the reveal, the third swing strips the crown. The bare tree topples for 0.75 s, like a rendering mistake. At impact it drops 4–6 wood. Fix the unrelated flat-cut cloud edge. Preserve the intentional glitch.

- [x] Observe the third swing under a working sky. Verify the bare fall, delayed wood, pause and reload, and the cloud edge in the [Deadwood restoration](#restored-v00123--deadwood).

#### The projection fails

Permanent loss advances from 1.15 to 5.05 s. The retro error windows read `LIVE-D SCENERY.EXE` and `CH 13`. The backup error names `LAKE_01.VID`. The last window reads `FATAL ERROR` and `WORKSITE VISIBLE`. Keep green crowns in front of the windows. Break up the leaves and every other patch of replaced foliage with the failing signal. Use original short error sounds at 0.25, 2.05, and 3.50 s. Progress from a bright warning through a lower double strike to a weighty error with a repeating 60 ms fragment.

Standing trees remain bare in the worksite. Grass goes grey and brown. Replace butterflies with grimy moths and the bright flowers with wilted, strange survivors. Ash drifts. Keep the player, town, and interactable silhouettes readable against the factories.

- [x] Watch the final strip disappear. Check standing trees, grey-brown turf and drifting ash, then reload, chop and regrow a tree in the [Ashfall restoration](#restored-v00124--ashfall).
- [x] Watch the four butterfly paths change to moths. Check the flower heads, hover labels and reduced motion in the [Soot Moths restoration](#restored-v00125--soot-moths).
- [x] Watch all three [Channel 13 windows](#restored-v00130--channel-13), reload during the failed backup, and verify that the green crown crosses the frame at the lift.
- [x] In [restored .131](#restored-v00131--system-sounds), compare the foliage against the error windows, listen for all three signals, and check the 60 ms repeat.

#### The little boat · .129

Only the final collapse earns these reactions. Poses settle by 6 seconds. Each available speaker gets a yellow ! for an optional conversation. F starts it and E advances. Use the existing cutscene system and the brass handset for Mos. Preserve unread status across saves and do not replay a full town exchange on every flicker.

| Speaker | Physical reaction and subject |
|---|---|
| Bea | Looks up and covers her mouth. The little boatman waved with the same arm and exactly the same pause. |
| Nia | Lowers her wrench and puts on welding goggles. The rattle she chased in her truck was the mill. |
| Mos | His remote freight handset lights up. His camera still shows the lake and Bosse waving while Bosse stands still. |
| Finn, if home | Spills coffee. The revised .130 line connects the mill’s pounding to what he heard underground and mistook for rescuers. |

- [x] In [restored .129](#restored-v00129--the-little-boat), leave Mos unread, reload, and return. Check the handset, both Finn outcomes, the six-second cutoff, and the mill during a conversation.
- [x] In [restored .130](#restored-v00130--channel-13), ask Finn about the pounding, resume his saved third line, and confirm the recorder-only route leaves him underground.

### 08C · Broadcast station and remote channels

**Record · .122 station, later tuning, and .134 remote sound.** After the scenery fails, a thick violet cable and an impossibly familiar bird lead sideways to an optional 19 × 9 room. Search dry, untouched ground at 65–295 m. Avoid player structures, water, other facilities, and protected terrain.

A 10 s directional recording repeats exactly. A first call starts at 0.35 s, an answer at 2.42 s, then a late doubled call and a long silence. Muffle and attenuate with distance. While voices or warnings play, reduce it to 25% of current level. A proposed hearing radius was about 24 tiles beyond the room. Verify the final range.

Banks of monitors show the same view down to the birds’ positions. The MELLANLAND unit has failed. Let the player inspect the room, read **Line 13**, and notice the handwritten “Leave the birds on.” Inspection makes it eligible for 15-strike salvage worth 10 scrap. The town lift keeps a usable receiver after recycling.

#### Destination labels in channel order

| 01–05 | 06–10 | 11–15 | 16–20 | 21–25 |
|---|---|---|---|---|
| 01 Sundvik | 06 Solbacka | 11 Granlid | 16 Myrheden | 21 Nyhamn |
| 02 Berghem | 07 Ängsby | 12 Norrhamn | 17 Lövsta | 22 Fårö |
| 03 Haga | 08 Ljusdal | **13 Mellanland** | **18 Åsby** | 23 Kopparvik |
| 04 Svanholm | 09 Västervik | 14 Österdal | 19 Skogås | 24 Tallnäs |
| 05 Tjärnö | 10 Bruket | 15 Kallvik | 20 Sandudden | 25 Söderled |

Select 13 to restore the lake or **Mill** to cut the feed. The 24 remote destinations share 6 musical arrangements, with local sounds such as gulls. A train passes on 18, Åsby. Verify the remaining artwork and sound assignments. Distinguish the repeated monitor imagery from later selectable views.

- [x] Follow the recorded bird, inspect Line 13, recycle the bank, and reopen the receiver at the town lift after reloading.
- [x] Switch between 13 and Mill at the station and lift. Verify that the lake survives salvage and reload, the desk loop stops after salvage, and the surface machinery stays audible with music at zero.
- [x] In .133, tune all 25 sets from the lift. Switch between 13, Mill, and 18, then reload. Check the scenery, the selected line, and persistent story state after salvage.
- [x] In .134, verify the six remote arrangements, local sounds, and the passing train on 18. Check the mix after switching and reloading.

### 08D · Soundscape and timing

**Record.** A pre-remote version had 13 tracks. The surface and Topsoil each had 3 arrangements, selected randomly without immediate repetition. The 5 deeper layers had individual themes. The revealed valley alternated 2 more. Do not mistake this historical count for the later total including channel arrangements.

| Region | Music and acoustic cue |
|---|---|
| Surface | `meadow`, `orchard`, and `jetty`. Stay on the surface score in the crash pit and greenhouse. |
| Topsoil | `shale` family. Descending changes at 9 m. Ascending returns at 5 m or shallower to avoid rapid switching. |
| Below | Grey rock `stone`, Svavel `rift`, Norrsken `aurora`, Faulted rock `fault`, and Lower Svavel `core`. Both Norrsken bands use *A Sky Underground*, with flute, harp, and bowed harmonics. |
| Worksite | *Piece Rate* starts at its first bar on failure. Stamp press, electric bass, worn piano, and struck steel. Alternate with *The Settling Pond*. |
| Remote | Blend relay music, local sounds, and machine ambience independently. Keep the mill audible when only music is set to zero. |

#### Mixer behavior

Recorded arrangements use 120-second cycles of 40 bars at 80 BPM. For an ordinary region change, wait 1.25 s of residence, join the same point in the cycle, and crossfade with a 0.78 s exponential time constant. Stop the outgoing source after 5 s. A checkpoint ride skips intermediate layers.

Default music volume was 55%. Speech ducking uses 22% of normal music gain on the quiet setting. Voice gain defaults to 85%. Persist settings. Pause, mute, and hidden tabs stop playback and retain its position. Test the first bar exception on collapse.

The post-reveal action palette gives drilling and loot an industrial edge. Fans, motors, chains, vents, and the press drift on 11.7 s and 8.3 s loops. Both surface ambience sets fade with depth from 2 to 9 m.

- [x] In restored .112, cross 5 m and 9 m repeatedly, ride a checkpoint, speak, pause, and resume. Test music at zero separately from M. Check that the previous channel leaves no sound behind. Repeat for new regions as they are restored.
- [x] In restored .113, follow the local layer across vertical and lateral contacts. Ride to all six underground themes and back, check the loop clock and reload in the Lower Svavel Rift.
- [x] In restored .114, check all three choices per early region and every non-repeating follow-up. Stay through a complete cycle, cancel a short visit and pause during a rotation countdown.
- [x] In restored .121, keep the meadow music through the warning. Start *Piece Rate* at bar one on failure. Check both worksite arrangements after a full cycle and on the 14 m ladder route.
- [x] In restored .126, compare the two Scrap pickups and landings across the reveal. Check the 11.7 s and 8.3 s loops with Music at zero, descend past 9 m, then transfer locker contents and drill through copper underground.
- [x] In restored .134, switch between shared and different arrangements. Check the delay, crossfade, saved crossing, and return of the quieter mill with Music at zero. Verify the horn stays on 18 and falls silent in the receiver.

### 08E · Voices, birds, and the people behind them

**Record · Across the lake and Stuck on repeat.** The meadow has 5 varied calls, sometimes answered from the far bank. On each landing and Nia’s arrival, repeat a 75 ms fragment twice. The first survey uses 2, 3, and 4 repetitions at 0, 0.58, and 1.22 s. Retain the pitch and position of the sampled call. Bea’s impact leaves space near 3,100 Hz. Cut all ambient birds on collapse. The hidden station still plays its recording.

- [x] In restored .127, listen for both banks in stereo, hear all five calls, and check the softer replies. Pause in the gap before an answer. Descend past 9 m, climb back up, and check that no old answer follows you to the surface.
- [x] In restored .128, check the slips at both landings and Nia’s arrival. Match the survey repeats to the moving bird, check Bea’s impact at 3,100 Hz, and verify that only the station keeps its bird after the collapse.

#### Cast reference

| Familiar name | Archive or narrative detail |
|---|---|
| Bo Ringholm | Mining Operations Manager. Employee 0471 to LIVE-D, Bosse to Bea. |
| Bea | Bearnaisesås. Sister Hollandaisesås. Gardening, food, and town foundations. |
| Mos | Potatismos. Brother Rotmos. Remote freight and trading. |
| Nia | Scania R730 V8. Father Volvo FH16. Rig and workshop expertise. |
| Finn | Finn Vägen. Mother Visa Vägen. Rescue or recorder branch. Some audio was provisional. |
| Lars Vegas | Archived recreation concessionaire. The Kontor 486 includes Gnippoh.exe and Gid.exe, with missing-DLL jokes. |

#### Voice priorities

Bosse chooses uniformly among takes for a cue, avoiding the previous take. Other speakers usually cycle. Do not randomize recorded pitch. Drop incidental speech when another voice is active. A conversation may interrupt a remark. Scripted scenes synchronize their own playback. Tuning → Voice archive pauses play and supports previews by speaker.

Bea’s incidental deck and potato lines require a growing or ripe crop after the tutorial. Crossing the deck has a 20% roll, with a rare flub recorded at 1%. Passing 2 blocks below has a 20% potato roll. Recorded deck, flub, and potato cooldowns are 18, 30, and 16 s. Her visit dialogue also distinguishes injuries and new expeditions.

- [ ] Walk past Bea repeatedly. Verify that her lines leave the drill, camera, and movement responsive.

### 08F · Bosse’s voice archive

**Record · Voice audit around .110.** The 138-entry archive comprised 15 scripted and 123 reaction or legacy entries. Another 40 cuts were held in reserve outside the game. Match extracted audio using these cue numbers. A dash means no recorded cooldown.

| Archive | Cue | Cooldown or condition |
|---|---|---|
| 16–32 | Jump | 3.4 s |
| 33–41 / 42–47 | Fall / plunge | 10 s each |
| 48–57 / 58–62 | Gold or azurite discovery / ingots | 16 s / 5 s |
| 63–64 / 65–67 | Splash / place ladder | 16 s with 1% chance / 12 s |
| 68–72 / 73–76 | Verksta / kit | — / 5 s |
| 77–82 / 83–86 | Dirt or split wood / copper, gold, or azurite mining | 9.5 s / 18 s |
| 87 / 88–95 | Press / full pack | 6.5 s / 9 s |
| 96–100 / 101–104 | Emergency retrieval, light / heavy | — |
| 105–108 / 109–113 | Repeated spills / grey rock | 14 s / 19 s |
| 114–119 / 120 | Damage / close call | 5.5 s / 12 s |
| 121–126 / 127–128 | Install / fell tree | — / 15 s with 44% chance |
| 129 / 130–132 | Heat / original seed line | 9 s / archive only |
| 133 / 134 | Survey rig / antenna | — |
| 135–136 / 137 / 138 | Computer game / food or drink / cabin message | 9 s / 12 s / — |

Above 435 px/s downward, trigger once per descent. Use plunge if the next 4 rows are clear of solids and ladders. At 20 HP or less after impact, prioritize close call, then heat for heat injury. Other damage gives LIVE-D a 35% announcement chance. Spills reset a 3 s window. Every third eligible incident gets a mutter.

**Deferred recording pass.** Review long early falls, louder early jumps, `hupp-1`, `mineral-1`, and the shared `snack-1` joke. The jump also has a separate synthesized effect. Keep scripted performances intact. No rerecording was approved.

## Second kilometre

### 09A · Still on the clock

**Record · .135.** Open the old 1,304 m floor and descend through Lower Svavel Rift to the light at 2 km. The route is a working piece of infrastructure. Machines outlived their shift. Below 1,300 m, the quest points to violet cables and the vibration sensor. It appears after the first kilometre when Bosse has a wolfram drill or has reached the return region.

#### Follow the cables

Cable runs typically reach 192 blocks from a station center. The vibration sensor can pick up hoists. Each station has 2 salvage lockers and a Codex maintenance slip. Empty both at D-01 or D-02 for the next bearing. Keep the slips after recycling. Cases at damaged crossings are separate from room inventory.

| Stop | What the player hears and finds |
|---|---|
| D-01 · Time office | An empty office punches the same card every 12 s. |
| D-02 · Compressor hall | Ventilation fans and the warm crossing. |
| D-03 · Cold store | Weak compressor and intermittent refrigerant hiss near live electrical equipment. |

Duck station sounds for voices and signals. Fade them on departure. With the wolfram tip, casing takes 6 strikes and a striped hatch takes 3. Each yields 1 scrap. Opening a service route drops actual ladders. The final ladder reaches 1,996 m. Walk east to the 2 km sign.

**First crossing.** Record the real column even when the player missed every station. The protected survey landing has an 8-tile-wide passage extending 27 rows below it. An arc guards a green malachite vein opposite violet fluorite.

> The lighting crew bolted a sign to the ice. Their cable ends here, wound around a nail.

> The curtains of light keep moving. Whatever is lighting this place, it isn’t plugged in.

- [x] Follow the cable from each direction. Empty lockers, collect a slip, recycle, and read it again.
- [x] Descend elsewhere and verify the actual 2 km pin. Keep map credit separate from station salvage.

### 09B · Broken freight lines

**Record · .136.** Each damaged crossing asks a different question about the terrain. The upper path gets the player to the ladder. A lower route rewards someone willing to work under the deck. A jump, an overhead bridge, and excavation are all reasonable ways to get across.

| Room | Recorded span | Stranded cargo |
|---|---|---|
| D-01 · Time office | 11 × 9 m dry | 12 ladder kits |
| D-02 · Compressor hall | 14 × 12 m, heat vent | 4 seismic charges |
| D-03 · Cold store | 16 × 15 m, electrical arc | 2 checkpoint kits |

Each case is 4 m below the far lip. Steel penetration of 20 and 4 hits were recorded for the case. The surrounding LIVE-D casing has a higher requirement. A lower route record lists 3 dense wolfram, 2 ordinary wolfram, and 2 sulphur blocks. Verify exact placement and whether the same bundle repeats in every room.

#### Generation notes

Preserve the old map above the prior seal. Replace the old 2 bedrock rows and generate the new area in a separate pass shared by upgraded saves and fresh seeds. Keep the 2 km terrain and ore on their original random stream.

- Pair sloping galleries that fold back. First leg `50 + roll(44)`, second `26 + roll(firstLegLength)`. Constrain height to 4–10 blocks. Chimney radii range from 2 to 6.
- Favor exposed ore starts over buried ones. The remembered tests use `roll(14)` versus `roll(240)`. Length is `2 + roll(5)` for these veins.
- Hot veins run across the galleries. Cold ones turn upright. Keep each seam on its own side of the rolling contact. Give vents space overhead and electrical sources horizontal clearance.

**Audit.** Being able to cross and being able to recover the case are separate questions. The 3-row winch rule in 11B was proposed after .140.

- [x] Try the upper route, lower route, and a high bridge at each crossing. Check independent locker, case, and map states and both room orientations.

### 09C · Follow the seam

**Record · .137.** [Restored run and verification](#restored-v00137--follow-the-seam) · Give the player a reason to commit to a run of exposed ore. The first strike still tells them the hardness of the new face. The following strikes should make it feel good to follow the deposit sideways.

#### Momentum

- Continue to an edge-sharing face within 0.75 s. Dense and ordinary variants connect. Check how a gap, a diagonal, a different mineral, and a released drill end a run.
- Keep the first strike on each face at the ordinary speed. The stock motor then climbs from 3 to 5, 7, and 9 hits/s. With upgrades, cap the bonus at 12 hits/s.
- Preserve the strike count and penetration checks. Increase impact playback speed by 6.5% per level in both sound palettes. Tie pitch, sparks, and the ore tally to the same run.
- The recovered timing rule in 06A is the base case. Exact interaction between the career link, bonuses, and the ceiling needs verification.

#### Other changes in this pass

Place finished goods above machine status. Forecast fuel for the whole recipe. Support pinned bench patterns. Five Bea instructions became nonblocking. Improve the 9 m overhead-parts hint. A quiet punched 0471 time card appears on the town lift’s right post, long before the player reaches the cold personnel room.

| Regression fixture | .136 | .137 |
|---|---|---|
| Seed 7, depth 37 m, hold right through 5 columns | 14.71 s | 9.34 s |
| Copper received | 7 | 7 |
| Audible strikes | 40 | 40 |

The speed gain came from the cadence. The reward and required impacts stayed constant. Keep the timing fixture tied to stock equipment and the same terrain.

- [x] Reproduce the 7-copper run. Compare an uninterrupted pass with a delay longer than 0.75 s. Check that running into a harder gate never inherits permission to cut it.
- [x] Pin a plan and compare the fuel forecast with the completed product. Play the revised Bea instructions while moving.

## Refrigeration

### 10A · The last 500 m

**Record · .138.** [Restored route and checks](#restored-v00138--the-refrigeration-line) · At 2 km, follow the coolant pipe east from the sign. From a distance, its bright amber fittings carry the direction. At close range the pipe is blue. Scanned rock shows the buried trace, and open sections hang free. Amber arrow hangers mark the way along horizontal galleries.

| Plant | Generated floor depth | Blasting case |
|---|---|---|
| 0 · Defrost bay | 2,136–2,144 m | 4 seismic charges |
| 1 · Coolant lift | 2,286–2,294 m | 12 ladder kits |
| 2 · Personnel storage | 2,436–2,444 m | 2 checkpoint kits |

The first landing is 14 blocks east of the second-kilometre face. Subsequent offsets are 56–82 blocks, alternating directions. Face the first room east when its arrival column is below 240, otherwise west. In local coordinates mirror the horizontal offset with `dir`. Preserve whether each site was reached.

#### From the arrival shaft, in the direction of travel

| Local column | Function |
|---|---|
| −4 to +25 | Room extent. Typical ceiling height 9 blocks, reaching 12 in part of the middle room. |
| −2 / +3 | Safe town-lift landing / compressor wheel. |
| +6 to +14 | 9-wide, 4-deep sump. The middle room starts thawed with a ledge 4 blocks above the floor. |
| +10 or +17 | Outer rooms have a case 3 below the floor at +10. Middle case is 5 above it at +17. Cases have 4 HP and need steel. |
| +15 and +16 | Final room’s ice door is 2 blocks wide and 5 high. Catch its meltwater. |
| +22 | Original striped service hatch. The first 2 release 64 m of ladder apiece. The last reaches 2,500 m. |

Service ladders stop at obstructing construction. They carry freight, can be salvaged, and do not inflate player placement statistics. A short counter-route at each landing hides rich ore beneath ice.

- [x] Verify left- and right-facing rooms, hatch delivery against construction, and a safe return without requiring every optional case.

### 10B · Water has to come from somewhere

**Record · .138.** The cold region uses faceted dark blue gneiss, split icicles, parallax chimneys, and mint and violet auroras. Tilted clefts and lens chambers freeze across their lower halves. Malachite has 8 HP, fluorite 11 HP. In this extension seams run 3–10 cells where possible. Shaft ribs repeat over 36 blocks, starting with 9 ice and 5 mineral blocks. Side chimneys can carry arcs. Keep the intended descent clear.

#### The physical rules

1. A tile of ice holds exactly 8 water units. Mining, fracture, and heat release that amount. Freezing spends water. Water advances every 8 simulation ticks, or 15 times per second.
2. Thin ice has empty terrain directly underneath. Under continuous load, creak at 0.375 and 1.125 s. Fracture after 1.5 s. Both eligible tiles underfoot can break together. Adjacent supported banks remain intact.
3. Ground Bosse within 2.5 blocks horizontally and 1 vertically of the wheel center. Press E or use Hand. A cycle takes 6 s, or 720 ticks. Reversing starts the opposite mode at zero elapsed time and leaves existing water transfers in place.
4. The outer rooms offer heat first. The middle offers cold. Heat moves outward over 9 pool columns, or 11 including the last door. Cold caps eligible columns with one layer of ice. Require a full cell and valid support or full water beneath it. Never freeze through the player, cargo, or equipment.
5. The first complete cycle commissions a named lift stop if the landing is clear. Let the player clear it and retry. Packing up a stop cannot create duplicates.

Use 7 procedural ice cues. Separate compressor idle, heat, and cold speeds. Duck music under strain and share one effect for simultaneous changes. Outside installed sumps, cold does not automatically make ice.

- [x] Stand across 2 weak tiles and then straddle a bank. Compare the warning times, broken cells, and released water.
- [x] Reverse the wheel mid-cycle, drain a column, and freeze again. Confirm the missing water stays missing and obstructions stay safe.

### 10C · A shortcut worth finding

**Record · .139.** [Restored route and checks](#restored-v00139--clock-in) · A timed .138 run spent 63 seconds getting to the first room. Much of the digging came before the first choice. Add a visible fork, a faster fall, and a reason to look above or below the horizontal route.

| Marker | What changes |
|---|---|
| DRAIN · 2,052 m | A reinforced landing still permits the usual descent. Follow the amber diversion 12 blocks right to a 3-wide brittle cap. |
| RETURN · 2,098 m | After the 46-block fall, head left to rejoin the regular pipe. The 2,104 m boundary begins the extension. Defrost bay itself is deeper. |
| ORE | In the next long passage, a hoist holds 10 fluorite blocks 9 above the main floor. Build or excavate to reach them. |
| SINK | The following spur has a brittle ice roof and stepped deposits going 9 blocks below the normal path. |

Malachite lines the upper drain face and fluorite the lower one, each 6 blocks high. Pipe collars animate toward the destination. Casing reinforces the first plant’s arrival so holding Down no longer instantly drills through the stop. In a seed 6 test using the older Ice shelf practice save, the new approach took about 29 s.

#### Coolant lift maintenance parcel

The 9 × 4 upper tank holds 36 bucket equivalents. Drill 1 malachite and 1 casing under the flashing central grate. Casing has 6 HP and needs 30 penetration. Coolant falls naturally into a catch basin extending 22 m below the wheel. The return pipe sends later cycles there.

Use the stepped exit and dry landing. The parcel is 8 blocks overhead. The 12 ladder kits upstairs make an 8-rung approach possible. Allow construction or digging. The compressor must be restored and the tank drained. Ignore isolated films too small to collect. Remaining ice counts toward pressure. After release, refilling cannot relock the parcel. Recover the **Ladder array** plan and install at a bench.

- [x] Try a jump across the upper room, then deliberately drain the tank. Compare travel, pressure, lift status, and parcel eligibility.
- [x] Freeze the lower basin with equipment nearby. Verify the alternate ledge delivery on a previously modified save.

### 10D · Personnel storage and the end plate

**Review · 10D-2.** A [direct descent](../../tests/review140/shelf.js) earned the survey at column 381 while the plate stood at 352. The Codex already described listening, even though the separate Listen flag remained false. Keeping an optional lead is a [future design recommendation](RETROSPECTIVE_140.md#where-new-work-should-begin).

**Record · .138 to .139.** Four people behind glass and an unresponsive clock made a player want to do something. The follow-up gives them exactly one ordinary workplace action.

#### Punch in

Stand beside the clock and press E or click with Hand. Stop the second hand. Print a gold **0471** for Bosse. A metal rack moves across the overhead sign. The nearest worker press answers first. All 4 workers stir and open their eyes. Every red card reads **0471**.

| Elapsed | Event |
|---|---|
| 0 s | Player stamp. |
| 1.8, 2.7, 3.6, and 4.5 s | Four answers pan across the room. Keep the digits legible in both orientations. |
| 7 s | Mark complete. Cards remain. Offer **Punch again**. |
| Next return | An extra stamp at the town lift is recorded in code. Verify it plays once. |

The later request to require a full local heat cycle is **not part of this recorded interaction**. It is a proposed remedy for a bypass in 11B.

#### Listen at the pipe

The first crossing of 2,500 m records the actual column, chimes, autosaves, and marks the map. A separate physical plate at the end of the service route gains a Listen interaction. Three knocks answer at 0.8, 1.24, and 2.5 s. Finish at 3.2 s. The .138 art marker sat 4.5 tiles to the right of the final ladder. Check its alignment with the later interaction.

Earlier builds ended the refrigeration quest at any crossing. Preserve that survey credit. Retaining leads to unfinished sites is a playtest request. The parcel, punch card, and pipe interaction each need their own state.

- [x] Reach the clock from both sides. Check all 5 stamps, leave and return, reload, and punch again without a second permanent reward.
- [x] Cross 2,500 m far from the plate. Then find the plate and listen. Check separate map and discovery flags.

### 10E · What the paperwork says

**Record · Narrative fragments.** The lines below were retained in previous source inspections. Preserve their pairing. Earlier builds associated the plant entries with restoration and the final entry with the survey. Verify the later mapping to physical discoveries before moving unlocks.

#### Frozen freight · Defrost bay

> The defrost log lists 4 blasting charges and 1 return ticket. The ticket expired 9 years ago.

> Someone has written on the pipe in grease pencil. ‘Run hot to get it out. Run cold to get across.’

#### Crossing allowance · Coolant lift

> The last maintenance crew requested a footbridge. Accounts sent back the price of 6 seconds of electricity.

> A boot print at the far lip has frozen all the way through.

#### Clock in · Personnel storage

> There are 4 men behind the glass. The clock punches 4 cards. Each one says 0471.

> In the box marked “Time outside paid hours”, the counter is still running.

#### End of the line · Lower Norrsken

> The pipe ends in a blind flange. Someone on this side has put an ear to it often enough to polish the brass.

> I stood there for a while with the drill off.

#### Earlier echoes

The **Overtime** entry under LIVE-A payroll reconciliation unlocks after all 4 relief shift records. The recorded gist is that all 8 miners came up in the last cage, one in socks. The soup urn is still on the payroll while waiting for a replacement before its transfer to the surface. Another record puts LIVE-A personnel recovery seventh, after reusable packaging. The original Kiruna tally survives in a Glass Hollow safety file.

**Writing direction.** Let a mundane instruction, a repeated number, or a physical trace carry the implication. Give the player time to notice it. A switch that still does something is often a better punchline than another explanation.

## Puzzle audit

### 11A · Pressure and phase changes

**Proposal · After .140.** The surviving puzzle archive is an unapplied candidate. Its tests describe the desired outcomes. They do not prove the fixes were in a release. First reproduce each shortcut in a disposable copy. The goal is to preserve all sensible travel options and keep special rewards tied to their mechanism.

#### Pump 04 and Coolant lift

A player could repeatedly overwrite wet cells with Dirt, take the Dirt back, and lower a pressure reading without handling the water. Keep ordinary lake fill. Reject only a wet cell in an active protected tank. Share the rejection between hover preview, single click, drag start, and final placement.

| Regression route | Expected candidate behavior |
|---|---|
| Pump 04 · 8 Dirt, 6 passes | Against the seed 6 practice tank, sweep from −6 to +1 on the row above the floor, then reclaim. No stock, water, mining credit, or hatch state changes. |
| Coolant lift · 9 Dirt, 4 passes | Sweep the lowest wet row in either orientation. Do not earn the Ladder array. A bridge above the water stays legal. |
| Legitimate drainage | Let a bucket remove water. Keep pumps, drain cuts, dry construction, and ordinary lake reclamation available. End the exception after release. |

The candidate uses pump offsets −6 through +5 horizontally and −4 through −1 vertically, relative to its floor anchor. This 12 × 4 region was inferred. The lift uses 6–14 and 0–3 relative to its oriented plant origin. Check that the actual anchor is the same before applying these bounds. Verify other solid-fill tools too.

#### Defrost bay

The red case pays 4 charges. The proposed extra requirement for the **Impact collar** drawing is finished heat, recovered case, then finished cold. The case may precede the heat. Reversing heat after 30 ticks, or 0.25 s, cannot substitute. Store `defrostHeated` through reload. The earlier code awarded the drawing on completed cold with the red case gone.

- [ ] Prove both valid orders, an immediate reversal, a thaw saved before cooling, and zero inventory or water loss on a rejected drag.

### 11B · Keep a crossing different from a reward

**Proposal · After .140.** A jump can be a good solution. The design question is whether it also grants something it should take machinery, investigation, or risk to obtain.

#### Personnel storage

Allow jumping the door, tunneling, and reaching the clock. In the proposed rule only a completed local heat cycle sets `clockPowered`. Starting heat, completing only cold, or restoring another plant cannot substitute. Explain an offline clock at the interaction. Keep any already-punched card valid on older saves. Save the powered state before the first punch.

#### Freight winch

At the case interaction, require the existing bit and inspect the gap from the near edge inclusive to the far bank exclusive. The deck row and the 2 rows above it need to be clear of Dirt and platforms. A single hole over the case cannot clear the rest of the lane. A higher bridge, reclaiming the deck from below, and ordinary crossing remain viable. Show a useful obstruction cue. Confirm the final case material, lane visualization, and behavior of other solids before implementation.

#### Playtest ideas still open

| Observation | Experiment to run |
|---|---|
| 9 Dirt can reach the hanging gravel gold shelf. | Leave a small find available above. Shift more value into the chute exposed by cutting the fossil support. |
| 3 Dirt allow access 2 blocks left of the fractured pillar. | Widen the supported span over richer ore. Keep bracing an effective solution. |
| Direct shafts can miss the mine’s best material. | Replay seed 6, columns 274, 471, and 477, with copper. Test staggered shelves below 1 km. Compare the original 50 seeds without adding a continuous wall. |
| Wash, kiln, scales, and dispatch office allow creative routes. | Keep these routes. Preserve independent shipment checks, ride receipt, and Bellstone seal. The complete room scripts are missing. |

- [ ] Try jumping, digging, cold-only, and powered clock routes. Reload each and compare card flags.
- [ ] At all 3 crossings, try a full deck, one hole, a bridge 3 rows above, and removal from below.

### 11C · What the playtests actually found

**Audit · Historical measurements.** These figures identify problems worth testing again. They are not timing requirements for the rebuild.

| Earlier test | Observation |
|---|---|
| .110 | Around 1,039 m, a 48 s stretch covered 24 m down and 33 m across with only a 1-bar sensor change. |
| .135 | In 18 direct descents, just 1 station was discovered. Violet cables need to be detectable before the room has already gone by. |
| .138 | 36 descents over 12 seeds. Straight down missed all 3 plants in 6 worlds. Median straight route 3 min 32 s. Restore all 3 in 1 min 53 s. Follow the route but bypass valves in 1 min 22 s. |
| .138 | Of 628 blocks drilled on the 12 restoration routes, 592 were before the first plant. The .139 DRAIN fork addressed the long opening. |

#### One reproducible 2 km practice save · .138

[Compare the four restored runs](#comparing-the-four-seed-6-descents)

| Route | Time | Cuts | Jumps | Restored |
|---|---|---|---|---|
| Hold Down | 5:02 | 394 | 0 | 0 |
| Follow pipe, complete cycles and hatches | 2:14 | 80 | 2 | 3 |
| Jump from pool lip, clear door | 1:43 | 81 | 2 | 0 |
| Tunnel below ledge, jump over door | 1:50 | 93 | 2 | 0 |

All 4 ended at 100 HP. Rooms appeared at 2,136, 2,286, and 2,437 m. The final ladder was at column 348. Direct descent reached 2,500 m at column 381. The first room appeared about 0.27 s before landing, and the player could drill through its floor roughly 0.55 s later. This explains the reinforcement.

**Repeatable method.** Use normal inputs from a known fixture. Keep terrain, items, and movement honest. Measure discovery, travel, spending, machine use, loot, and return separately. Repeat in both orientations and after a reload.

- [x] Log a straight run, the intended route, and at least one creative path through every site. Report any reward obtained while its physical prerequisite remains untouched.

## Restoration

### 12A · Start in the new environment

**Recovery advice.** Use a copy of the player’s newest standalone HTML in the new environment. The listing shows .92, .74, .59, .44, .42, and .41. None were inspected for this book. Keep the originals and exported saves outside the working copy. A standalone HTML is a playable-build candidate. A JSON save contains progress. Neither is automatically a source archive.

1. **Inventory first.** Record filenames, byte counts, checksums, and version strings. Inspect script, style, media, and source-map references without running the build. Check whether maps contain original source text. Inventory external dependencies and missing files.
2. **Preserve a reference run.** In an isolated browser profile, test offline loading without writing over a real save. Record the opening, dimensions, controls, item tables, seeds, and exports. Keep the unmodified copy to compare against.
3. **Extract what exists.** Keep shipped audio and sprites byte-for-byte where present. Map embedded JavaScript to readable modules in a separate project. A bundle may lack original names, comments, types, tests, unused recordings, and art masters.
4. **Compare before adding.** For each row in the version ledger and each acceptance check, record Present, Partial, Absent, or Unknown. A direction in the chat can already be in .92. A later screenshot can show the bug that prompted a fix.
5. **Rebuild in playable slices.** Start with cargo conservation and the opening. Then restore the first kilometre, surface story and sound, freight routes, and frozen works. Keep .140 behavior distinguishable from the later puzzle proposals.
6. **Protect the result.** Keep versioned source, assets, design notes, saves, tests, and an independently restorable backup. Check that a clean checkout can produce the same offline build before discarding any intermediate work.

**If .140 resurfaces**, compare it directly with this record. Prefer its actual numbers for historical parity. Keep the creator’s later corrections as pending design decisions.

- [x] Produce a read-only inventory of .92 and a missing-feature report before modifying the extracted code.
- [x] Restore one playable baseline, reload an exported save, and verify an independent backup.

### 12B · Technical continuity

**Review · 12B-1.** All 47 archived exports were stable on a second load after migration. Older saves can still fill browser storage. [Export a session-only shift](RETROSPECTIVE_140.md#protect-the-current-shift) before leaving the game.

**Record.** A TypeScript simulation drives a pixel-art canvas. Earlier technical records name the following files. These are search hints for a recovered project. Minified bundles may no longer contain these strings.

| System | Historical names |
|---|---|
| World and save | `Shift`, `shift.ts`, `sim.ts`, `depths.ts`, `serialize`, `restore` |
| Field | `geology.ts`, `outcrops.ts`, `facilityLayout.ts`, `roofLayout.ts`, `burrower.ts`, `bellstone.ts`, `knock.ts` |
| Late progression | `drowned.ts`, `plumbing.ts`, `silver.ts`, `yardLayout.ts`, `kilometre.ts`, `deepReturn.ts`, `deepWorks.ts`, `crossings.ts` |
| Cold works | `deepIce.ts`, `frost.ts`, `coolantLine.ts`, `sump.ts`, `lineRecords.ts`, `timeClock.ts`, `iceArt.ts`, `iceSound.ts` |
| Display and sound | `main.ts`, `render.ts`, `mapLocations.ts`, `questLog.ts`, `lore.ts`, `machineFoley.ts` |

#### Save invariants

- Product version and save format are distinct. A .110 record used `BUILD = 45`. Legacy dives used 420 m. Older single-bench saves, saved stack positions, and already-installed upgrades need migration paths.
- Extend at the prior seals. Preserve exploration, water, equipment, player edits, and opened rooms. Compare the full proposed footprint to the original seed before adding galleries. Record success **and** skip in `frost.galleries`. Skipped migrations must not draw arrows to missing routes.
- Preserve `punched`, `listened`, `collar`, `array`, and `released`. Keep `clockPowered` and `defrostHeated` in the later proposal. Default missing new upgrade fields safely. Do not reissue installed plans.
- The .110 performance notes mention bitsets above 5% coverage, a 5 MB import cap, autosaves about every 1.5 s, and a 3× map raster. Benchmark those assumptions at 2,552 m before more growth.

- [x] Load a legacy save, a modified connected world, and a pristine upgrade candidate twice. Verify no duplicate kit, lift stop, or regenerated vein.

### 12C · What to leave open

**Verify.** The original interactive design book had 12 chapters. This reconstruction groups the surviving material into 12 new chapters. Its text, coverage, and structure differ from the original. The Markdown file is the editing source. Reconcile this book with recovered code or recordings as they become available.

#### Decisions that still need evidence

- Exact contents of the .92 file, every original release title and intermediate hotfix, and final numerical tuning after the recorded tests.
- Healing per drink, the complete pattern catalogue, pneumatic throughput, and each item’s sell price. Recover the actual values and their units.
- The full .140 early environmental puzzle layouts and scripts, final channel-to-scene and audio assignments, and asset provenance. A screenshot cannot recover an unshipped animation or unused recording.
- Any changes after the last .140 evidence. The proposal in 11A–B and its unintegrated tests must remain separate until verified in a working copy.

#### Parked ideas

A handheld remote Verksta interface with quantum transfer was explicitly deferred. Keep the main mine continuous. The proposed 4 km Resonant Caverns, echo glass, replayable echo beacon, and distant simulation work belong to the roadmap. A proposal used 1 shard, 1 copper coil, and 1 scrap for the beacon. Do not make them .140 requirements.

#### Future lore · Synthcola

The creator wants “it has a pleasantly carcinogenic smell” attached to a real product Bosse fondly remembers. The following is a later draft for a dead LIVE-A break-room vending machine. The name is provisional.

> Synthcola, original formula. Just like Bosse remembers, it has a pleasantly carcinogenic smell.

> Dad used to bring me one home from the plant every Friday.
>
> First time I had a cold one, I thought it’d gone off.

**Continuity.** Preserve the recognition and warmth. The player supplies the unease. Save this scene for a later writing pass.

- [ ] Review proposed and unresolved material with the creator before converting it into release history.

### 12D · How to verify the reconstruction

**Sources.** The player’s requests establish design intent. Screenshots document a particular moment, often a problem before its fix. The historical records here are retained accounts from earlier implementation and QA work in this conversation. Release headings, recorded constants, and test results were recovered from those accounts. Neither the old repository nor the earlier reports were available for direct reinspection.

| Material | How to use it |
|---|---|
| .74, .100, and .104 screenshots | Identify earlier UI, item shapes, names, world appearance, and complaints. Never copy a reported defect as the target. |
| Prior README and design notes | 40 headings between .97 and .139 were recalled. Other labels in the ledger explain evidence without claiming an exact title. |
| Implementation and browser notes | Strongest for .95–.96 buckets and beds, .99–.102 patterns, .103–.110 mining, .119–.130 story, and .135–.140 infrastructure. Later passes can change earlier constants. |
| Historical test records | Reported counts include 380 at .95, 449 at .102, 572 at .109, 585 at .110, 683 at .128, and 690 at .130. These are checkpoints in development. The original suites have not been restored. |
| Surviving puzzle package | The README, staging script, rules, and tests are included as reference. Only the isolated rule and staging tests can run without the game. |
| Later lore note | A preserved copy of the provisional Synthcola scene, separate from the .140 target. |

**Earlier design library.** References include `docs/GAME_DESIGN.md`, `MINING_PROGRESSION.md`, `MINING_AND_EXPLORATION.md`, `AUTOMATION_AND_ECONOMY.md`, `TECHNICAL_DESIGN.md`, `WORLD_AND_LORE.md`, and `ROADMAP.md`. Some material was generated by `tools/design.mjs`. Preserve originals if they turn up. The name `Gidd-2-Design.html` belonged to a design reader.

**Design milestone names.** Earlier notes group the mine into Fuel, Iron, Living ground, Water and freight, and Deep return. Step 5a was the first kilometre, 5b the second, 5b.1 side routes, and 5c.1 refrigeration. The proposed 5c.2 was beyond .140.

### 12E · Finding the old test scenes

**Record · Verify against a recovered build.** Historical debug starts let developers reach a single encounter without replaying the story. Treat these names, coordinates, and function signatures as search terms. Some come from different releases. Keep a disposable copy of each test save and record the seed, upgrades, starting side, and last story event with it.

| Scene | Starting conditions to look for |
|---|---|
| The Second Drill | Seed 6, about 460 m down, with the copper drill. Test a new save alongside a previously visited chamber. |
| Room for Two | Carry a tomato, 2 biomass, planks, and a checkpoint. Test adoption separately from opening the chamber. |
| Fractured ceiling | Start with 2 braces. Compare going straight through, supporting the roof, and digging in from the side. |
| Flood and freight | Search for `Shift.drownedStart(6)` and `Shift.freightStart` with the choices `time`, `air`, or `cold`. |
| First kilometre | `Shift.kilometreStart`. Compare the 996 m approach with the deeper seam start near 1,265 m. Check for the steel bit and Drill motor II. |
| Signal fault | Look for “Start at the signal fault” in the R menu. Rootwild already filed, Finn escorted. Walk right to the lift. |
| Broadcast station | Start near 89 m at the violet cable junction. Confirm that the recorded call leads to the receiver. |
| Refrigeration | Look for `Shift.deepWorksStart` with the cold option and `Shift.frostStart` with indices 0, 1, and 2. |

#### Where to look for a physical sign

The recorded column calculations use JavaScript 32-bit multiplication. Compare these with the generated wall. The player's first crossing may be anywhere across the map.

- **1 km** · `137 + ((Math.imul(seed, 0x9e3779b1) >>> 0) % 206)`
- **2 km** · `100 + ((Math.imul(seed ^ 0x27da6371, 0x85ebca6b) >>> 0) % 280)`

#### Further search terms

For the optional skies, search for `receiverAlerts.ts`, `broadcastPanel.ts`, `channels.ts`, `programmeArt.ts`, `railway.ts`, `channelFoley.ts`, `channelMix.ts`, and `channelSound.ts`. Look under `tools/` for checks such as `check_map.py`, `check_bucket.py`, `check_burrower.py`, `check_wolfram_tip.py`, `check_scenery.py`, and `check_town_talk.py`. Bundling can remove filenames. Search distinctive visible strings next.
