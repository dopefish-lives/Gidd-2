# Gidd 2 · Short Rations

Restored v0.0.140 · [Release notes](docs/GameDesign/GAME_DESIGN.md#restored-v00140--live-wires) · [All 49 checkpoints](docs/GameDesign/RESTORATION.md) · [GitHub](https://github.com/dopefish-lives/Gidd-2) · [Assessment and restoration plan](docs/RECOVERY.md) · [Living design book](docs/GameDesign/GAME_DESIGN.md) · [Catalog](docs/catalog-92.json)

[.140 retrospective and next steps](docs/GameDesign/RETROSPECTIVE_140.md) · [Evidence for all 70 handoff checks](docs/GameDesign/REVIEW_140.csv) · [Crafting and freight reference](docs/GameDesign/CATALOG_140.md)

For a searchable offline copy of the review, run `python3 tools/review140.py` with Pandoc installed. Open `dist/Gidd-2-0.0.140-Review.html`. With Playwright and Chromium installed, run `python3 tests/reader140.py` to test the offline reader. The game build needs only Python.

> **If the backpack says “Session only” then export before closing or reloading.** With .138 and .139 saves on the same origin, .140 can run out of browser storage and lose the latest shift on reload. Open the backpack with I, choose **Export save**, and keep the JSON. Leave this tab open.
>
> In a fresh browser profile, open .140, press E, skip to settlement, and use **I → Import save → Load this shift**. Check your depth, inventory, and “Autosave on this device” message. Reload the new copy to confirm it persisted. Keep your older saves and the export. Git backups exclude browser storage.

## Play and edit

Run `python3 tools/game.py build` from this directory with Python 3.10+ and open `dist/Gidd-2-0.0.140.html` in a browser. For local development run `python3 -m http.server 8092 --bind 127.0.0.1 --directory dist` and visit [the game](http://127.0.0.1:8092/Gidd-2-0.0.140.html). Rebuild and reload after edits. No dependencies or network needed for the build.

E begins and advances. A/D move, S digs or descends a ladder, W climbs, and Space jumps. Tab cycles through backpack, field crafting, and play after Bea’s lesson. G opens the unlocked map, P the pause menu, C the Codex, and M toggles sound. Play through the landing to hear the opening performances. Skip to settlement bypasses the opening.

Once the chart unlocks, use Pause → Map. Escape returns to Pause. Opening the map from gameplay with G returns you directly to play when closed. Drag or use arrow keys to pan. Zoom with the wheel, pinch or +/−. Select a location or pixel marker to focus it. Center returns to your character.

After the greenhouse lesson, equip a bucket (default slot 5). Left-click water to scoop, open air to pour or a dry starter bed to water all three. Wait 45 seconds, select Hand with Escape or the hotbar and left-click a ripe bed within five blocks.

**Keep personal saves separate.** Use a fresh browser profile or unused local origin. Tab → Export save downloads JSON. Import a copy through Import save and confirm Load this shift. Within the pack, R rotates a hovered or held stack. Outside the pack, R offers destructive playtest starts. Export first. Version .140 uses `gidd-2/restored/connected-45-wires`. When empty, it reads .139 (`-clockin`), then .138 (`-frost`), then .137 (`-seam`), then .136 (`-lines`), then .135 (`-clock`), then .134 (`-sleeper`), then .133 (`-surf`), then .132 (`-air`), then .131 (`-system`), then .130 (`-channel13`), then .129 (`-boat`), then .128 (`-repeat`), then .127 (`-lake`), then .126 (`-mill`), then .125 (`-moths`), then .124 (`-ashfall`), then .123 (`-deadwood`), then .122 (`-broadcast`), then .121 (`-piece`), then .120 (`-surface`), then .119 (`-signal`), then .118 (`-reclaim`), then .117 (`-building`), then .116 (`-freight`), then .115 (`-ladders`), then .114 (`-town`), then .113 (`-biomes`), then .112 (`-descent`), then .111 (`-outcrops`), then .110 (`-kilometre`), then .109 (`-dispatch`), then .108 (`-silver`), then .107 (`-drowned`), then .106 (`-rations`), then .105 (`-bellstone`), then .104 (`-roof`), then .103 (`-gallery`), then the .101/.102 slot ending in `-supplies`, then .99/.100 (`-iron`), .97/.98 (`-coal`), and the earlier restored slot without a suffix. Earlier saves stay intact. Build 45 exports from .120 through .139 still load. Use .123 or later for a save made while a tree is falling. Achievements and audio preferences are shared between shifts on the same origin. Neither backup format captures browser storage.

## Try Live Wires

[Watch Bosse test his insulation in 24 seconds](docs/GameDesign/captures-140/LiveWires.mp4) · [Six warnings](docs/GameDesign/captures-140/Warning.png) · [Through a platform](docs/GameDesign/captures-140/PlatformLive.png) · [Behind Dirt](docs/GameDesign/captures-140/CoverLive.png)

1. **Export first.** A playtest start replaces your current shift. Press E, skip to settlement, and choose R → **Start at the arc nodes**. Alternatively, use Tab → Import save → `Gidd-2-0.0.140-practice.json` → Load this shift. Run `make test` to recreate the practice file.
2. Stay on the ladder at 577 m. The lower yellow plate fires to the right. Count six amber bolts, then watch the violet discharge. The upper plate has its own rhythm.
3. Press 3 and left-click the fourth amber square from the lower plate, four blocks left of the ladder and two rows above the floor. The platform lets the entire arc through. Right-click to take it back. Place Dirt with 1 on the same square. Only three squares light up.
4. Reclaim the Dirt and press Escape for Hand. Just after the discharge ends, hold A to drill out the lower node. The two purple deposits below the floor are fluorite.

**What survived.** The .92 emitter controls both the warning and the hit. The artwork and the title *Live Wires* are reconstructions. The [first-kilometre audit](docs/GameDesign/GAME_DESIGN.md#first-kilometre-route-audit) documents the three copper descents and the room scripts that remain unknown. Later proposals and lore remain separate.

## Try Clock In

[Watch the 24-second tour with sound](docs/GameDesign/captures-139/ClockIn.mp4) · [DRAIN](docs/GameDesign/captures-139/DrainFace.png) · [Maintenance parcel](docs/GameDesign/captures-139/Parcel.png) · [Personnel clock](docs/GameDesign/captures-139/FiveCards.png) · [End plate](docs/GameDesign/captures-139/Knock3.png)

1. **Export first.** Playtest starts replace the current shift. For a quick visit, press E, skip to settlement, and choose R → **Start at the personnel clock**. Press E or click the clock with Hand. Give the men behind the glass seven seconds.
2. Hold S on the hatch to reach 2,500 m. Walk four blocks right and use E or Hand on the brass plate. Turn up the sound. G shows the first crossing and the plate separately. R → **Start at the end plate** jumps straight to the pipe.
3. For the full route, choose R → **Start at the ice shelf** or Tab → Import save → `Gidd-2-0.0.139-practice.json` → Load this shift. The .139 tag recreates that file.
4. Bridge the gap with eight planks, walk ten blocks east to the pipe, and dig down to DRAIN at 2,052 m. Or choose R → **Start at DRAIN**. Follow the arrows right to the ice, fall 46 m, and go left at RETURN. Drill the casing and let go of S at Defrost bay.
5. For the Impact collar drawing, open the red case at Defrost bay and finish a cold cycle. At Coolant lift, finish a cycle, thaw any ice, and drill both blocks under the flashing grate. Jump up the steps on the left and build eight rungs from the dry floor. Press E beside the parcel for the Ladder array drawing. Fit both upgrades at a bench after building Verksta.

## Try The Refrigeration Line

[Watch the 24-second tour](docs/GameDesign/captures-138/TheRefrigerationLine.mp4) · [Ice shelf](docs/GameDesign/captures-138/Shelf.png) · [Defrost bay](docs/GameDesign/captures-138/Heating.png) · [Coolant lift](docs/GameDesign/captures-138/CoolantBridge.png) · [Personnel storage](docs/GameDesign/captures-138/PersonnelDoor.png)

1. **Export first.** Press E, skip to settlement, and choose R → **Start at the ice shelf**. Or use Tab → Import save → `Gidd-2-0.0.138-practice.json` → Load this shift.
2. Jump east or bridge the gap with eight planks. Follow the pipe to the elbow, ten blocks from the start. Hold S and release it when Defrost bay opens below you. To skip the approach, R also offers starts at all three plants.
3. Stand on the floor by the wheel. Press E or click with Hand. Heat melts ice, and cold freezes a cap over full water cells. Turn the wheel again to reverse. Complete a six-second cycle with a clear landing to connect the town lift.
4. Go west at Defrost bay, east at Coolant lift, and west at Personnel storage. Listen for thin ice. Hold S on the striped hatches and follow the amber arrows. The cases are optional.
5. Press G to see the first place you crossed 2,500 m. Open C → Expedition for **End of the line**. In .138 the clock above the workers was still inactive.

## Try Follow the Seam

[Watch .136 and .137 side by side](docs/GameDesign/captures-137/FollowTheSeam.mp4) · [Copper tally](docs/GameDesign/captures-137/Reward.png) · [Pinned patterns](docs/GameDesign/captures-137/Pinned.png) · [Fuel forecast](docs/GameDesign/captures-137/Forecast.png) · [Bea’s lesson](docs/GameDesign/captures-137/Lesson.png)

1. **Export first.** Press E, skip to settlement, and choose R → **Start at the hanging gravel**. You can also use Tab → Import save → `Gidd-2-0.0.137-practice.json` → Load this shift.
2. Hold D through five copper faces at 37 m. The motor climbs from 3 to 5, 7, and 9 hits/s. Seven copper take 40 strikes in 9.34 seconds. Repeat the run, releasing D after the first face to reset the motor.
3. Choose R → **Start at the 300 m ladder** and press E. Pin the Ladder counterweight and the Vibration sensor. Compare the parts you have with the parts each needs. Pinning preserves your layout.
4. Choose R → **Start with deep ores** and press E at Verksta. Load two Wolfram and one Sulphur into the material Feeder. Rotate the Wolfram flat if needed. Put four Biomass in the fuel Feeder. The Heat baffle needs two plates and a seal. One Biomass binds the seal, and the other three supply fuel.
5. For the five spoken lessons, play from the landing in a fresh profile. Keep moving while Bea explains the bench. Stand still and hold W under exposed parts in the shallow tunnel. Look at the right post of the town lift.

## Try Broken Freight Lines

[Watch the 20-second tour](docs/GameDesign/captures-136/BrokenFreightLines.mp4) · [Hanging gravel](docs/GameDesign/captures-136/Fossil.png) · [Time office](docs/GameDesign/captures-136/Pier.png) · [Heat vent](docs/GameDesign/captures-136/D02.png) · [Live arc](docs/GameDesign/captures-136/D03arc.png)

1. **Export first.** Press E and skip to settlement. Outside the pack, press R → **Start at D-01 · Time office**. Alternatively, use Tab → Import save → `Gidd-2-0.0.136-practice.json` → Load this shift. The .135 practice save keeps its explored D-01 approach intact.
2. Hold D and press Space near the lip. Jump again from the suspended girder. Or select 3 and drag a platform across. Watch the vent at D-02 and the live arc at D-03.
3. Look [under the far lip](docs/GameDesign/captures-136/Far.png). If you bridged at deck height, remove one platform two columns back from that lip. Select 2, [drag five rungs](docs/GameDesign/captures-136/Ladder.png) down from the opening, and hold S on the ladder. Hold D beside the case. Press G to check its [map marker](docs/GameDesign/captures-136/Survey.png). The station lockers are separate.
4. For the shallow route, press R → **Start at the hanging gravel**. Cut left through the fossil to reach gold, or hold right through five columns of copper.

## Try Still on the Clock

[Watch the 20-second tour](docs/GameDesign/captures-135/StillOnTheClock.mp4) · [Time office](docs/GameDesign/captures-135/TimeOffice.png) · [Compressor hall](docs/GameDesign/captures-135/CompressorHall.png) · [Cold store](docs/GameDesign/captures-135/ColdStore.png)

1. **Export first.** From the title, press E and skip to settlement. Outside the pack, press R → **Start at D-01 · Time office**. This replaces the active shift. Cross the broken line to reach the station.
2. Select slot 7 to read the hoist signal. Walk east along the violet cable. Press E at each locker, choose **Take all**, and make room in your pack if needed. C → Expedition keeps each maintenance slip and its bearing.
3. Stand on the striped floor hatch and hold S. The wolfram drill opens it in three strikes. Keep holding S to descend, or use W to climb back. Repeat at D-02 and D-03. Watch for heat at the fans and a live arc on the approach to the cold store.
4. At 1,996 m, walk east down the steps. G shows the first place you crossed 2,000 m, even if you reached it far from the sign. C → Expedition → **The lighting crew** opens the survey entry.

The R menu also offers starts at D-02 and D-03. On a regular shift, cross 1 km, then fit a wolfram tip or reach 1,300 m to pick up the trail.

## Try Sleeper to Åsby

[Watch Åsby switch to Sundvik](docs/GameDesign/captures-134/SleeperToAsby.mp4) · [See the train](docs/GameDesign/captures-134/Viaduct.png) · [Find Channel 18](docs/GameDesign/captures-134/Desk.png)

1. **Export first.** From the title, press E and skip to settlement. Outside the pack, press R → **Start Sleeper to Åsby**. This replaces the current shift. You can also use Tab → Import save → `Gidd-2-0.0.134-practice.json` → Load this shift.
2. Listen for the horn. The train passes behind the trees on the viaduct and returns every 24 seconds of play. A saved shift keeps the train’s place. Reduced motion holds the train still.
3. At the lift, press E → **Broadcast receiver · Line 13**. Choose **01 Sundvik** and press Escape. Listen for the gulls, then try **05 Tjärnö**. The two towns share a record. [Look up the six groups](docs/GameDesign/GAME_DESIGN.md#restored-v00134--sleeper-to-åsby).
4. Set Music to zero to hear the local sounds over the quieter mill. M mutes everything. On an ordinary shift, inspect the underground station after the collapse to unlock tuning at the lift.

## Try Channel Surfing

[Browse all 25 broadcasts](docs/GameDesign/captures-133/Guide.png) or [watch a 20-second tour from the lift](docs/GameDesign/captures-133/ChannelSurfing.mp4).

1. **Export your shift first.** From the title, press E and skip to settlement. Outside the pack, press R → **Start channel surfing**. This replaces the current shift. You can also use Tab → Import save → `Gidd-2-0.0.133-practice.json` → Load this shift.
2. Press E at the lift and choose **Broadcast receiver · Line 13**. Click or tap any named monitor. With the bank focused, use ← or → for one channel and ↑ or ↓ for one row. Each selection saves immediately. Watch the separate [output monitor](docs/GameDesign/captures-133/Live.png).
3. Try **08 Ljusdal** for the northern lights or **18 Åsby** for the railway. Press Escape to see the valley. The scenery changes as you walk. Reopen the receiver and select **13 · Lake** for Mellanland or **Mill** to cut the feed.
4. On an ordinary shift, inspect the [station](docs/GameDesign/captures-133/Cabinet.png) after the collapse to unlock tuning. The lift keeps its copy when you recycle the bank. The remote artwork and controls are reconstructed. The train and remote audio arrived in .134.

## Try Back on the Air

[Watch the lake come back](docs/GameDesign/captures-132/BackOnTheAir.mp4). Listen for the stamp press between the bird calls.

1. **Export your shift first.** From the title, press E and skip to settlement. Outside the pack, press R → **Start back on the air**. This replaces the current shift. You can also use Tab → Import save → `Gidd-2-0.0.132-practice.json` → Load this shift.
2. At the lift, press E → **Broadcast receiver · Line 13**. Select [13 · Lake](docs/GameDesign/captures-132/Live.png) or the red Mellanland screen. Press Escape to see the valley. The birds return, the trees turn green, and the people in town still remember the mill.
3. Open the receiver again and choose [Mill](docs/GameDesign/captures-132/FeedCut.png). Each change saves immediately. Turn the music down to compare the machinery on both settings.
4. On a regular shift, follow the violet cable after the sky fails. Press E at the station desk to inspect Line 13. That unlocks the same controls at the town lift, even if you recycle the monitors for 10 scrap. The other 24 sets still show the same tape in .132.

## Try System Sounds

[Watch and hear the collapse at the lift](docs/GameDesign/captures-131/SystemSounds.mp4) or [listen to the three effects on their own](docs/GameDesign/captures-131/Diagnostics.wav).

1. **Export your shift first.** Press E, skip to settlement, and turn sound on. Outside the pack, press R → **Start at System Sounds**. This replaces the current shift. You can also use Tab → Import save → `Gidd-2-0.0.131-practice.json` → Load this shift.
2. Listen for the warning ping, the two lower knocks, and the last error getting stuck. Look at the [leaves in front of the window](docs/GameDesign/captures-131/Tear.png). The branches stay still while the greenery breaks into strips. With reduced motion, the plants fade instead.
3. Press P during the backup error and resume. The first ping should play only once. M mutes all three effects. The music slider leaves them audible. After the collapse, walk right to Finn and press F to ask about the mill.

## Try Channel 13

[Watch the lake fail at Verksta](docs/GameDesign/captures-130/Channel13.mp4). The three windows are part of the picture. You can walk straight through the whole sequence.

1. **Export your shift first.** Press E, skip to settlement, and press R outside the pack. Choose **Start at Channel 13**. This replaces the current shift. You can also use Tab → Import save → `Gidd-2-0.0.130-practice.json` → Load this shift.
2. Watch the top of the sky for the lost signal, the [failed backup](docs/GameDesign/captures-130/Backup.png), and the [fatal error](docs/GameDesign/captures-130/Fatal.png). The mill comes through. The error sounds belong to .131.
3. When the yellow **!** appears, press **F** to ask Finn about the pounding. Use **E** to advance. Outside the conversation, E still opens Verksta. Choose **Start by Bea · Recorder only** from R to see the same failure with Finn still underground.

## Try The Little Boat

[Watch the town react](docs/GameDesign/captures-129/TheLittleBoat.mp4). The close-ups show both ends of town during the same six seconds.

1. **Export your shift first.** From a fresh game, press E and skip to settlement. Outside the pack, press R → **Start by Bea · Finn home**. This replaces the current shift. Alternatively, use Tab → Import save → `Gidd-2-0.0.129-practice.json` → Load this shift.
2. Watch Bea and Finn as the lake disappears. When the [yellow marks](docs/GameDesign/captures-129/BeaNear.png) appear, stand near Bea. Press **F** to ask her about the lake. **E** advances one line at a time. Hold E to skip the exchange.
3. Walk west with A. Find Finn beside Verksta, Nia at the truck, and Mos on the brass handset beside SELL. Each conversation is optional. Leave one unread, reload, and come back for it. E still opens the usual services.
4. To compare outcomes, use R → **Start by Bea · Recorder only**. Finn stays below. The other three conversations are still available.

## Try Stuck on Repeat

[Watch the survey at the lift](docs/GameDesign/captures-128/StuckOnRepeat.mp4) or [compare the three arrivals](docs/GameDesign/captures-128/Touchdowns.mp4). Listen in stereo. The chirp sticks for a fraction of a second each time the picture slips.

1. **Export your shift first.** From a fresh game, press E and skip to settlement. Outside the pack, press R → **Start by the lift path**. This replaces the current shift. You can also use Tab → Import save → `Gidd-2-0.0.128-practice.json` → Load this shift.
2. Keep sound on. For a clearer listen, set Music to zero under P and resume. From [the tree above the ladder](docs/GameDesign/captures-128/Ridge.png), hold D for about 1.1 seconds to reach the lift with Finn. Both reports file automatically.
3. Listen for two, three, and four copies of the same chirp. Follow the bands across the sky. Three seconds after filing, the outdoor calls stop and the machinery starts. The bird at the underground station still plays.

## Try Across the Lake

[Listen to the first 19 seconds in stereo](docs/GameDesign/captures-127/AcrossTheLake.mp3). To hear the birds in play, press E, skip to settlement, and **export your shift first**. Outside the pack, press R → **Start by the lake**. This replaces the current shift. You can also use Tab → Import save → `Gidd-2-0.0.127-practice.json` → Load this shift.

1. Stand on the [grassy ledge with Finn](docs/GameDesign/captures-127/Ledge.png) for about 18 seconds. Listen for a few bright notes on the left and a softer trill on the right. The original landing bird calls at about 15 seconds. For a clearer listen, press P, turn Music down, and resume with sound on.
2. Hold D for about 0.4 seconds and stop on the [first ladder](docs/GameDesign/captures-127/Ladder.png). Hold S to reach [14 m](docs/GameDesign/captures-127/Depth.png), wait for a few seconds, and climb back up with W. A new exchange starts after you return.
3. Walk right to the lift to bring Finn home and file both surveys. The mill starts up as the [lake picture fails](docs/GameDesign/captures-127/Reveal.png). From .128 onward, the outdoor birds stop as soon as the picture starts to collapse. The bird at the underground station still plays.

## Try Mill Noise

[Listen to the machinery and five new effects](docs/GameDesign/captures-126/MillNoise.mp3) in a 19-second sample. To hear them in play, press E, skip to settlement, and **export your shift first**. Outside the pack, press R → **Start by the mill**. This replaces the current shift. You can also use Tab → Import save → `Gidd-2-0.0.126-practice.json` → Load this shift.

1. For a clearer comparison, press P and set Music to zero. Leave sound on. Jump with Space [beside Finn](docs/GameDesign/captures-126/Before.png). Walk left with A and stop at the lift. The first Scrap comes in on the way. Give the two survey filings about nine seconds.
2. Listen for the motors under the failing picture. When the [last of the lake is gone](docs/GameDesign/captures-126/Mill.png), jump again. Walk left to the ladder for the second Scrap. Hold S down to 14 m and W back up. The machinery fades between 2 and 9 m in both directions.
3. Return to the lift. Press E → **Ride down** to [A-01 Mess hall](docs/GameDesign/captures-126/MessHall.png). Click the locker on the far left and choose **Take all**. Close with Escape. Move one block right and hold S for just over two seconds to [drill through to copper](docs/GameDesign/captures-126/Copper.png).

## Try Soot Moths

Press E, skip to settlement and **export your shift first**. Press R outside the pack and choose **Start by the butterflies**. This replaces the current shift. You can also use Tab → Import save → `Gidd-2-0.0.125-practice.json` → Load this shift.

1. Stand still for six seconds. Look above Bosse’s right shoulder, beside the cabin. The butterfly keeps its colour as [the sky breaks up](docs/GameDesign/captures-125/Break.png).
2. Once the trees go bare, hover over the [soot moth](docs/GameDesign/captures-125/SootMoth.png) and the [wilted flowers](docs/GameDesign/captures-125/Wilted.png) just left of Bosse.

[Watch the change up close](docs/GameDesign/captures-125/SootMoths.mp4) in a silent clip from the practice save.

## Try Ashfall

Press E, skip to settlement and **export your shift first**. Press R outside the pack and choose **Start at ashfall**. This replaces the current shift. You can also use Tab → Import save → `Gidd-2-0.0.124-practice.json` → Load this shift.

1. Stand still for six seconds. Both surveys are filed and Finn is home. Watch [the sky tear](docs/GameDesign/captures-124/Failure.png). When the last of the lake disappears, [the trees lose their leaves](docs/GameDesign/captures-124/Ashfall.png) and ash drifts over the dead grass.
2. Hold left click on the lower trunk just to Bosse’s right for one second. The tree falls and [five wood arrive](docs/GameDesign/captures-124/Timber.png). To compare the same clearing under a working sky, try Deadwood below.

[Watch the change and the cut](docs/GameDesign/captures-124/Ashfall.mp4) in a silent gameplay clip.

## Try Deadwood

Press E, skip to settlement and **export your shift first**. The practice start replaces the current shift. Press R outside the pack and choose **Start at the tree**. You can also use Tab → Import save → `Gidd-2-0.0.123-practice.json` → Load this shift.

1. Bosse starts [beside a tree](docs/GameDesign/captures-123/Grove.png). Hold left click on the lower trunk, just to his right. The first two swings leave the crown intact. Release early to cancel.
2. On the third swing [the leaves vanish](docs/GameDesign/captures-123/Cut.png). Let go and watch [the bare tree fall](docs/GameDesign/captures-123/Topple.png). Its neighbours stay green.
3. At impact Bosse receives [five wood](docs/GameDesign/captures-123/Timber.png). Any wood that does not fit in the pack stays on the ground. In a regular shift the same thing happens with the first tree by the crash site, which gives four wood.

## Try Dead Air

In a regular shift, file both surveys and wait for the lake picture to fail completely. Listen underground for a familiar bird. Follow the violet cable sideways to find the station.

For a short route, export first. Press R outside the pack and choose **Start at the broadcast station**. This replaces your shift. The .122 practice save still works.

1. At the [89 m junction](docs/GameDesign/captures-122/Junction.png), hold D along the cable to the [monitor bank](docs/GameDesign/captures-122/Station.png). Stop in front of the red screen. Press E to inspect [Line 13](docs/GameDesign/captures-122/Line13.png).
2. Close with Escape. To recycle the station, hold right-click on a lower monitor for 15 strikes. Hand and left-click also work. Leave room for 10 scrap. Read the note again with C → Expedition → Line 13.
3. Hold A to return to the junction. Press E, choose **Ride to town** and press E at the lift. **Broadcast receiver · Line 13** keeps the report available even after salvage. Channel selection comes in a later release.

## Try Piece Rate

Watch the clouds when [Bo crashes](docs/GameDesign/captures-121/Bo.png) and when [Bea lands](docs/GameDesign/captures-121/Bea.png). Each impact briefly displaces a different patch of sky. Skipping the scene skips the glitch.

To hear the industrial score, export your shift first. Press R outside the backpack and choose **Start at the signal fault**. This replaces your shift.

1. Let the lake music play for a few bars. Hold D until Finn reaches the town lift. Listen for the stamp press on the first beat of *Piece Rate* as the picture breaks up.
2. Walk left to the ladder. Hold S down to 14 m and wait for Topsoil. Climb back with W to hear *The Settling Pond*. The two worksite tracks also alternate every two minutes if you stay up top.
3. For the warning and collapse together, try **Start at both surveys**. The meadow score continues through the warning.

## Try Surface Signal

Press E, skip to settlement and export your shift. Press R outside the backpack. **Both practice starts replace the current shift.**

- **Start at the signal fault** puts Bosse and Finn [just left of the town lift](docs/GameDesign/captures-120/Finn.png). Rootwild is already filed. Hold D until you reach the lift to turn in Glass Hollow. Bringing Finn home waives the 95 ¤ recorder payment. Watch the [lake give way](docs/GameDesign/captures-120/Breaking.png).
- **Start at both surveys** carries both records. Walk right to the lift and stop. Watch the [three-second warning](docs/GameDesign/captures-120/Warning.png) play before the six-second failure. Walk left to the ladder and hold S to go below 1 m. Hold W to return. The picture picks up where you left it.

In normal play, listen as Nia touches down. The first survey filed at the town lift causes the warning, and the second reveals the working valley. Either order and either choice about Finn work. The .119 timer has retired. Its original practice starts remain available in the [tagged .119 build](https://github.com/dopefish-lives/Gidd-2/tree/restored-0.0.119).

## Try Drag to Dismantle

Export your shift before using R → **Start at the dismantling site**.

1. **Right-drag** from the left end of the brick roof to the right. [Six bricks turn orange](docs/GameDesign/captures-118/Roof.png). The red cross above the lantern marks the first older brick. Press Esc to cancel, then repeat and release to recover six bricks.
2. Hold **Shift** and **left-drag** along the shelves from beside Bosse toward the window. [Three empty shelves](docs/GameDesign/captures-118/Shelf.png) come back. Three copper ingots stay on the last two shelves.
3. Choose **Remove** on the hotbar and drag left from the nearest platform across the [four-plank bridge](docs/GameDesign/captures-118/Bridge.png). Touch works too. Check slots 3, 7 and 8 for four planks, three shelves and six bricks. Select slot 3 to rebuild the bridge.

After Bea’s lesson, start within five blocks. Orange minus signs show the pieces that fit in your backpack. A gap, different material, protected piece, loaded shelf, active delivery or lack of space stops the run. Blocks you place from .118 onward can be recovered, even after sand or gravel falls. Use the drill for natural or older blocks.

## Try Drag to Build

Export your shift before using R → **Start at the building site**.

1. With the shelf selected, click the wooden shelf to the right of the terminal to open it. Close storage. Drag from that shelf two spaces to the right. The [preview](docs/GameDesign/captures-117/Shelf.png) shows two new pieces in green. Release to place them.
2. Press **2**. Start in the first empty space at the right end of the glass tube. Drag to the space directly above the terminal. The [six new tubes](docs/GameDesign/captures-117/Tube.png) turn once. Release and give Verksta about three seconds to deliver three copper ingots.
3. Press **3**. Drag across the [four spaces in the trench](docs/GameDesign/captures-117/Bridge.png) on the left. Release to spend four planks and finish the bridge. Click a nearby shelf to check the delivery.

After Bea’s lesson, start a run within five blocks. Platforms and walkways stay level. Ladders stay vertical. Blocks, shelves, walls, windows and lanterns follow whichever direction you drag farther. Pipes and tubes can turn once. Blue marks matching sections that cost nothing. Red marks the first stop. Esc cancels the preview.

## Try Ladders Carry Cargo

Export your shift before using R → **Start at the freight ladder**.

1. Find the single rung hanging from the long glass tube just left of Bosse. Ladder is already selected in slot 2. Drag down from that rung to the floor just left of the terminal. The [preview](docs/GameDesign/captures-116/Ladder-Preview.png) shows a cost of six kits. Esc cancels.
2. Release. Six kits stay in your pack. Watch the orange capsule travel from Verksta along the glass tube and down the ladder’s mint rail. Give it about three seconds.
3. Tap A to step left onto the ladder, then hold S to descend to 4 m. Press E and look for three Copper ingots in the [warehouse wall](docs/GameDesign/captures-116/Warehouse-Wall.png).

In a normal shift, start a ladder within five blocks and drag straight up or down. Existing rungs cost nothing. The run stops at the first obstruction or when kits run out. Building Verksta activates the rails on all ladders. Join a glass tube or terminal along an edge. A tube laid over one rung connects two side-by-side shafts.

## Try Faster Ladders

Export your shift before using R → **Start at the 300 m ladder**.

1. Hold S all the way to 300 m. Hold W to return. Each leg takes 18.75 seconds of game time. Let go to hang in place, move sideways to leave or press Space to jump off.
2. Back at the surface, press E at the folding bench. Choose **Ladder counterweight** under Verksta fittings. Put Scrap in the first and third cells of the top row. Put a Paver between them and one in each cell directly below that Paver. Choose **Craft & install**.
3. Check P → Statistics → Movement for 24 blocks/s. Each leg now takes 12.5 seconds. R → **Start with the counterweight** skips the crafting step and replaces the active shift.

## Try Town and Topsoil

Export your shift before using R → **Start at the soundcheck ladder**.

1. Listen for picked strings on *Meadow*, the skipping mandolin on *Orchard* or a rocking guitar and accordion on *Jetty*.
2. Hold S until **Checkpoint · Ride up · E** appears at 14 m. Give the music a few seconds to change. Topsoil can play *Shale*, *Root Cellar* or *Seepwater*.
3. Press E twice to return to town. Wait for the new surface theme. Press E again and choose **Ride down**. Each region remembers its own last track and picks a different one. Staying in one region for two minutes of playback also changes its arrangement.
4. P pauses and M mutes. Both hold your place. The music and voice levels are in the pause menu.

## Try A Theme for Every Biome

Export your shift before using R → **Start the biome tour**.

1. Listen to the surface theme at the town lift. Press E and choose **Ride down** beside any of the six layers. Wait a few seconds for the music to change. The incoming theme picks up at the same point in its two-minute loop.
2. Try Norrsken Deep at 650 m for *A Sky Underground*. Press E twice at the checkpoint to return to town. Press E again and try the Lower Svavel Rift at 1,115 m.
3. In a normal shift, the music follows the layer shown beside your health bar. Even walking sideways can cross a sloping boundary.

## Try Music for the Descent

Export your shift before using R → **Start at the soundcheck ladder**.

1. Listen to the surface theme beside the lift. Hold S until **Checkpoint · Ride up · E** appears at the foot of the ladder. Stay there to hear the Topsoil arrangement take over. Hold W to climb back up. The score changes after 1.25 seconds at 9 m or deeper on the way down and 5 m or shallower on the way up.
2. For an instant change of location, press E at the bottom and ride to town. Press E at the lift and choose **Ride down** to return one column right of the ladder.
3. Press P to set music and voice levels or toggle **Quiet music during speech**. Set Music to zero to keep voices and effects. M mutes everything.

## Try The First 100 m

Export your shift before using R to replace it.

1. Choose **Start at the ration hatch**. Let Bosse finish speaking, press E, then hold S down the service ladder. Turn right for seeds and expired rations or left for scrap. Climb back up with W and return to the cabin.
2. Choose **Start at the copper fork**. At 47 m, the dry passage is on your right. Hold A to mine copper on the left. Return via the checkpoint, then visit Mos. Right-click the 27 Dirt in your backpack and sell it for 2 ¤. Seven blocks stay in the pack.

## Try The First Kilometre

Export before using R to replace your shift.

1. Choose **Start at 996 m**. Walk right down the steps. Stop by the plaque before the vents. Check G for your crossing and C → Expedition for the record. Select slot 7 and left-click to listen for vibration signals.
2. Choose **Start at the wolfram seam**. The crossing is already logged. Try the violet core three blocks right of the start. Steel can mine the three dense blocks beside it.
3. Return via the checkpoint on the left. Feed two wolfram and two coal into the prepared line at Verksta. Collect the plates when ready. Nia gives you the plan for free.
4. At the bench, lay a horizontal plate across each end of a two-column, three-row rectangle. Place scrap and silver contacts side by side in the middle, scrap on the left. Right-click a cell to place one from a stack. Craft & install, then return to the core.

## Try Dispatch Yard

Use R → **Start at Dispatch Yard**.

1. Press E at the west pigeonhole beneath FREIGHT. Stay there until the loader collects you. Ride all the way east to unlock **Seat 17** in the Codex. Space jumps off early.
2. Once you step off, press E at the maintenance switch to park the loader. Walk right under OFFICE and press E to copy the archive. Press C to read both entries under Expedition.
3. You can also follow the loader on foot or isolate it before crossing. Every route reaches the office.
4. After copying the archive and parking the loader, leave room for ten scrap. Hold right-click on the track for 15 strikes. The platforms can then be removed individually.

## Try Silver and the Vibration Sensor

Export your shift before using R → **Start at the silver seam**.

1. Press 7 and left-click in the world. The sensor points southwest toward Pump 04 with two bars. Repeat as you move. Three bars means you are within 32 m.
2. The bright seam beneath your boots holds three silver ore. Watch the drop below it. The checkpoint on the left connects to town.
3. At Verksta, feed two silver and one fuel through the furnace and press. Collect one pack of silver contacts. At a folding bench place scrap, contacts and scrap in a horizontal row to make another sensor.

## Try Drowned Works

Export your shift before using R → **Start at Pump 04**.

1. Stand still on the divider. Select 1 and place the pump immediately right of your boots, one cell above the water.
2. Working left from the pump along that same row, place two pipes (2), a valve (3) and one more pipe (2). The outlet pours into the empty basin. Press Escape and left-click the valve with Hand to stop or resume flow.
3. At 75% pressure the hatch opens on the right. You can also use the bucket (5) to move twelve loads into the empty basin, drill through the tank floor or jump onto the crossing for gold and azurite.

## Try Tomatoes on the Hotbar

Export your shift before using R → **Start with short rations**.

1. Start beside the bench at 45 HP. Press 7 and left-click in the world to eat a tomato (+30 HP). Press 8 and left-click to drink (+5 HP provisionally).
2. Press Tab twice for field crafting. Select the Drinking water pattern. Right-click to place one sand in each top cell of a 2 × 2 square, gravel below the left and a water bucket below the right.
3. Choose **Craft ×8**. Check the pack for eight new drinks and the empty bucket.

## Try Bellstone and Room for Two

Export your shift before using R → **Start at The Second Drill**. Older saves with existing galleries keep their original puzzle.

1. At 460 m, tap D against the bank five times. Release between strikes and leave less than two seconds between them. You can mix in floor strikes with S or ceiling strikes with W under the low western entrance. Watch for two replies and step aside.
2. Wait until the animal returns to the far side. Walk through, select Hand and click the burrower within three blocks to give it a tomato.
3. Return to the checkpoint on the left. Press E and ride to town. At the lift, choose **Shuttle to quarters**. Enter the cabin with E and build a nest with two planks and two biomass.
4. Shuttle back to the lift and ride down to The Second Drill. Use Hand on the animal again. Visit the cabin to pet it under the lamp.

## Try a fractured ceiling

Export any shift you want to keep. Press R → **Start at the fractured ceiling**. Select slot 7 and click the bottom space immediately left of the striped pillar. The cracks turn green. Hold D to cut through. Right-click either half to recover the brace, then move clear. Try again without the brace and watch the ceiling.

## Survey and salvage

Equip a seismic charge in the pack and left-click underground to scan 12 m. A repeat scan of the same area costs nothing. Empty both lockers in a LIVE-A room, then hold left-click with Hand or Remove, or hold right-click, for 15 strikes. Releasing early cancels the job.

## Source boundaries

- `src/10-arc.js` draws the electrical plate, warning, and discharge. `src/10-art.js` passes it the reach and phase from `src/01-geology.js`. The 577 m start is in `src/08-arc-trial.js`. The shared practice room and ladder are in `src/08-shift-save.js`.
- `src/01-galleries.js` defines the new pipe route. Edit the tank and parcel in `src/06-sump.js`, migration and interaction rules in `src/06-line-records.js`, and the two sequences in `src/06-time-clock.js`. Their graphics live in `src/10-galleries.js`, `src/10-sump.js`, and `src/10-refrigeration.js`. The two effects use `src/17-time-clock.js`. After building, run `python3 tests/clockin139.py` to test the release and regenerate the practice save.
- `src/01-refrigeration.js` extends the old 2,104 m seal. Edit water and ice rules in `src/06-frost.js`, plant state in `src/06-refrigeration.js`, and practice starts in `src/08-refrigeration-trial.js`. The new pixel art and sound effects live in `src/10-refrigeration.js` and `src/17-ice.js`. After building, run `python3 tests/refrigeration138.py` for the four descents, compressor checks, and save migration.
- `src/00-seam.js` groups ore cells and computes rates. `src/00-physics-cargo.js` schedules impacts. The tally lives in `src/10-seam.js`, and both sound palettes read the same level. Keep the seed 7 benchmark in `tests/seam137.js` tied to the 37 m route.
- Edit production estimates in `src/04-factory.js`, pin identities in `src/08-pattern-pins.js`, and the pattern book in `src/14-crafting.js` and `src/14-inventory-ui.js`. The five lesson IDs and their queue live in `src/08-shift-save.js`.
- `src/index.html` retains markup, SVG, credits and license text. The builder fills script and style placeholders. Edit the numbered JS files in lexical order. They share one module scope. Names like NA are shipped symbols. See the [source guide](docs/RECOVERY.md). Keep asset tokens intact.
- `src/assets.csv` maps the original .92 assets to MIME type, size and digest. Those files remain exact decodes. The catalog is a test snapshot. Edit game data in JS.
- The extended mine and survey landing live in `src/01-return.js`. For station placement, bearings, and ladder deployment, see `src/06-works.js`. The practice shifts, pixel art, and positional sound are in `src/08-works-trial.js`, `src/10-return.js`, and `src/17-works.js`.
- The train sprite and water reflections are in `src/10-sleeper.js`. Its clock is in `src/06-receiver.js`. Edit the musical groups and [local sounds](sound/relay/README.md) in `src/17-remote.js`. The practice start is in `src/08-sleeper-trial.js`.
- Edit channel order, colours, terrain, and motion in `src/10-destinations.js`. The pixel landmarks use `src/10-landmarks.js` and `src/10-skyline.js`. The channel numbers are saved, so keep the order stable. The .133 start is in `src/08-surf-trial.js`.
- The .132 switch lives in `src/06-receiver.js`. The desk and lift share `src/15-broadcast.js`. Keep the story flag separate from the visible scenery in `src/16-signal.js`. Start at the lift with `src/08-air-trial.js`.
- The .131 effects are synthesized in `src/17-system.js`. The sky and plants share the row order in `src/11-foliage.js`. The lift start is in `src/08-system-trial.js`.
- The three Channel 13 windows, their bitmap lettering, and cue times are in `src/16-channel.js`. The scene draws them between the signal and the town. The practice start is in `src/08-channel-trial.js`.
- The .129 conversations, .130 revision to Finn’s lines, and interaction positions are in `src/02-boat.js`. The poses and yellow markers use `src/10-boat.js` alongside the original sprite routines in `src/10-art.js`.
- The station’s ten-second recording is `src/assets/audio/receiver.wav`. To recreate it from the original .92 arrival bird, run `bash tools/receiver.sh` with FFmpeg. Ordinary builds use the checked-in WAV.
- The [meadow birds](sound/lake/README.md) pair the .92 arrival chirp with four new cuts. Rebuild them with `bash tools/lake.sh` and FFmpeg. Edit call order, timing, and stereo positioning in `src/17-lake.js`.
- The [mill recordings](sound/mill/README.md) include both lossless masters. Recut the two loops with `bash tools/mill.sh` and FFmpeg. Edit the five synthesized work effects in `src/17-mill-effects.js`.
- The [descent score](music/README.md) has its own masters and checksums. The builder embeds the new MP3s from `src/assets/score`.
- `originals` is the permanent evidence copy. `python3 tools/game.py extract` creates an optional new raw directory and verifies byte-identical assembly. It refuses to overwrite an existing directory. Never copy raw over src.
- The one-time JS formatting used Prettier 3.5.3 with default settings. The source sections follow top-level boundaries. CSS has line breaks after rules. No formatter runs during builds.

## Verify

`make check` builds and verifies the handoff, hashes, lossless raw extraction, and ledger coverage. For `make test`, install Python Playwright with `python3 -m pip install -r requirements-test.txt` in a virtual environment and use system Chromium on PATH or `python3 -m playwright install chromium`. Tests use isolated profiles. The full .140 HTML exceeds the size that Chromium accepted in a single intercepted response here. `tests/local_build.py` streams each document from memory over a temporary loopback port, preserves the localhost save origin, and blocks other requests. The game itself still works as one standalone file. Gameplay assertions keep their own time limits. Run without Python optimization.

For the .140 checks alone, run `make check` and `python3 tests/wires140.py`. For the three full copper descents, run `node tests/shafts140.mjs` separately. That optional replay takes several minutes and was tested with Node 24. The offline game and regular tests have no Node dependency.

`tests/browser.py` drives the unmodified pages. `tests/catalog.py` injects probe.js only into in-memory test responses. Its committed reference comes from the original. Preserve this checkpoint and branch future expected changes explicitly when mechanics diverge.

## Recover independently

1. Download the source ZIP, Git bundle, HTML, practice JSON, soundtrack ZIP, and checksums from backups. Keep another copy off this computer. Verify with `sha256sum -c SHA256SUMS.txt` in their directory.
2. Unzip the source and enter gidd, or run `git clone Gidd-2-0.0.140-COMMIT.bundle gidd` for full history, substituting the actual commit ID. Run `make check` there and compare the built file with the downloaded HTML. The ZIP is a snapshot without .git.
3. For each new milestone, commit and tag tested changes. Run `make backup` from the clean repository. It creates backups under the commit ID, verifies the bundle, restores both archives in temporary directories, rebuilds, and compares bytes. Existing directories are protected. Move each set off the workspace. Push commits and tags to origin after testing. No automatic external replication is configured.

The initial evidence tag is `evidence-0.0.92`. The editable baseline is `recovered-0.0.92`. The [checkpoint index](docs/GameDesign/RESTORATION.md) links every restoration tag from `restored-0.0.93` through `restored-0.0.140`, its notes, and its tests. The historical sequence ends at .140. The release notes identify the surviving gaps.
