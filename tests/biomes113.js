// Test response only. Sample player coordinates through the game's depth and
// layer getters, including a horizontal step over each sloping contact.
window.biomes113 = async () => {
  const regions = [
    "meadow",
    "shale",
    "stone",
    "rift",
    "aurora",
    "fault",
    "core",
  ];
  function place(game, col, depth) {
    game.x = (col + 0.5) * Y;
    game.y = (t + depth) * Y;
  }
  function check(game, col, depth, expected, from) {
    place(game, col, depth);
    const actual = descentRegion(game, from);
    if (actual !== expected || (depth >= 9 && regions[game.layer] !== expected))
      throw Error(
        `${game.groveSeed} ${game.zone} x=${col} d=${depth}: ${actual}, expected ${expected}`,
      );
  }
  function contacts(game) {
    const bounds = ["rock", "rift", "deep"];
    if (!game.inMine) bounds.push("fault", "lower");
    for (const [i, field] of bounds.entries()) {
      const above = regions[i + 1],
        below = regions[i + 2];
      let previous,
        crossed = false;
      for (let x = 1; x < game.cols - 1; x++) {
        // Legacy Glass Hollow starts in much thinner soil than Rootwild.
        const depth =
          kg(game.inMine, x, game.groveSeed)[field] -
          (game.inMine && game.zone === "glass" && field === "rock" ? 54 : 0);
        check(game, x, depth - 1, above, below);
        check(game, x, depth, below, above);
        if (!crossed && previous < depth) {
          check(game, x - 1, previous, below, above);
          check(game, x, previous, above, below);
          crossed = true;
        }
        previous = depth;
      }
      if (!crossed) throw Error("No lateral crossing of " + field);
    }
  }

  for (const seed of [1, 6, 47]) {
    const game = NA.landing(seed);
    check(game, gA.drill, gA.deck - t, "meadow", "shale");
    game.skipIntro();
    check(game, uV[0], ZA - t, "meadow", "shale");
    contacts(game);
    const x = kilometreLayout(seed).x;
    check(game, x, 1000, "fault", "core");
  }
  for (const zone of ["ridge", "glass"]) {
    const game = NA.companyStart();
    game.arrive(AA.lift.x);
    if (!game.descend(zone)) throw Error("Failed to start " + zone);
    contacts(game);
  }

  // Isolate residence decisions from decoding and rendering. A brief Rift
  // excursion must not count toward the next visit or a checkpoint jump.
  const game = NA.connected(6);
  game.skipIntro();
  const clock = { state: "running" },
    mix = new DescentScore(() => 0),
    changes = [];
  mix.origin = 0;
  mix.bus = mix.active = {};
  mix.level = musicSettings.volume;
  mix.region = "stone";
  mix.buffers = new Map(regions.map((key) => [key, {}]));
  mix.enter = (_, next) => {
    changes.push(next);
    mix.region = next;
    mix.candidate = undefined;
  };
  const x = 150,
    rift = kg(false, x, 6).rift;
  for (const [time, depth, want] of [
    [0, rift, "stone"],
    [1, rift - 1, "stone"],
    [2, rift, "stone"],
    [3.249, rift, "stone"],
    [3.25, rift, "rift"],
    [4, 600, "rift"],
    [5, 1265, "rift"],
    [6.249, 1265, "rift"],
    [6.25, 1265, "core"],
    [7, 0, "core"],
    [8.25, 0, "meadow"],
  ]) {
    place(game, x, depth);
    clock.currentTime = time;
    mix.sync(clock, game, true, false);
    if (mix.region !== want) throw Error("Wrong region at " + time);
  }
  if (changes.join() !== "rift,core,meadow")
    throw Error("Unexpected intermediate themes " + changes);

  // Chromium can drop one sample if decodeAudioData resamples the MP3.
  // Render across a wrap at each output rate and compare the two channels
  // with the native PCM at the frame where the loop starts again.
  for (const rate of [44100, 48000]) {
    const context = new OfflineAudioContext(2, rate / 5, rate);
    const player = new DescentScore();
    player.bus = context.createGain();
    player.bus.connect(context.destination);
    player.offset = 119.9;
    await player.prepare(context, "core");
    const loop = player.buffers.get("core");
    if (loop.duration !== 120 || loop.sampleRate !== 48000)
      throw Error("Incorrect decoded period at " + rate);
    player.enter(context, "core", loop, 0);
    const rendered = await context.startRendering();
    for (let i = 0; i < 2; i++) {
      const channel = rendered.getChannelData(i);
      const start = loop.getChannelData(i)[0];
      if (Math.abs(channel[rate / 10] - start) > 0.001)
        throw Error("Shifted loop at " + rate);
    }
  }
};
