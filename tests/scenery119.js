// Test response only. Exercise the historical prototype independently of the
// R-menu clock shortcuts. Use the same fixed-step clock as normal gameplay.
window.scenery119 = () => {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  function advance(game, count) {
    for (let i = 0; i < count; i++) game.advanceClock();
  }
  const game = NA.companyStart(true);
  game.arrive(AA.lift.x);
  game.network.carried.add("glass");
  game.escort = true;
  check(
    game.deliver() && game.logs === 2 && game.career.outcome === "home",
    "second survey filing",
  );
  const original = JSON.parse(game.serialize());
  const top = t * Y;
  game.y = top;
  advance(game, 1800 * 120 - 1);
  check(
    signalFrame(game).kind === "lake" && game.scenery.faultTicks === 0,
    "early fault from Nia, surveys or clock",
  );
  game.advanceClock();
  check(
    signalFrame(game).kind === "fault" && game.scenery.faultTicks === 1,
    "30 minute boundary",
  );
  advance(game, 47);
  check(signalFrame(game).kind === "fault", "first fault cut short");
  game.advanceClock();
  check(signalFrame(game).kind === "lake", "first fault did not clear");
  advance(game, 1200 * 120 - 49);
  check(
    game.scenery.exposure === 7200 && !game.scenery.collapse,
    "exposure alone triggered the collapse",
  );
  game.advanceClock();
  check(
    game.scenery.collapse === 1 && signalFrame(game).kind === "collapse",
    "50 minute boundary",
  );
  check(
    NA.restore(game.serialize()).scenery.faultTicks === 144001,
    "continuous exposure rejected",
  );
  const after = JSON.parse(game.serialize());
  for (const field of [
    "career",
    "ground",
    "network",
    "credits",
    "hotbar",
    "collected",
    "hp",
    "story",
  ])
    check(
      JSON.stringify(after[field]) === JSON.stringify(original[field]),
      "signal changed " + field,
    );

  const delayed = NA.connected(6);
  delayed.skipIntro();
  delayed.y = top + Y + 0.01;
  advance(delayed, 3000 * 120);
  check(
    !delayed.scenery.faultTicks && !delayed.scenery.collapse,
    "credited unseen lake",
  );
  delayed.y = top + Y;
  advance(delayed, 2300);
  delayed.y = top + Y + 0.01;
  advance(delayed, 5000);
  check(delayed.scenery.exposure === 2300, "fractional depth gate");
  delayed.y = top;
  advance(delayed, 4899);
  check(
    delayed.scenery.exposure === 7199 && !delayed.scenery.collapse,
    "collapsed before one accumulated minute",
  );
  delayed.advanceClock();
  check(
    delayed.scenery.collapse === 1 && delayed.scenery.exposure === 7200,
    "missed deferred failure",
  );
  advance(delayed, 358);
  const resumed = NA.restore(delayed.serialize());
  check(resumed.scenery.collapse === 359, "lost partial collapse");
  const started = resumed.clock;
  resumed.away(3600);
  resumed.productionTick();
  check(
    resumed.clock === started && resumed.scenery.collapse === 359,
    "production counted toward collapse",
  );
  resumed.y = top + 2 * Y;
  advance(resumed, 1200);
  check(resumed.scenery.collapse === 359, "underground collapse");
  resumed.y = top;
  advance(resumed, 360);
  check(
    resumed.scenery.collapse === 719 &&
      signalFrame(resumed).kind === "collapse",
    "ended early",
  );
  resumed.advanceClock();
  advance(resumed, 1800 * 120);
  check(
    resumed.scenery.collapse === 720 &&
      signalFrame(NA.restore(resumed.serialize())).kind === "mill",
    "permanent loss",
  );

  const dive = NA.companyStart();
  dive.arrive(AA.lift.x);
  check(dive.descend("ridge") && dive.y === top, "old shaft start");
  advance(dive, 3100 * 120);
  check(dive.scenery.exposure === 0, "legacy shaft counted as lake");
  dive.leave();
  dive.advanceClock();
  check(dive.scenery.exposure === 1, "legacy return did not resume");

  const corrupt = [
    [null, 3000],
    [{ faultTicks: -1, collapse: 0 }, 3000],
    [{ faultTicks: 0.1, collapse: 0 }, 3000],
    [{ faultTicks: 1, collapse: 0 }, 1799],
    [{ faultTicks: 1, collapse: 1 }, 3000],
    [{ faultTicks: 8000, collapse: -1 }, 3000],
    [{ faultTicks: 7200, collapse: 1 }, 2999],
    [{ faultTicks: 7200, collapse: 2 }, 3000],
    [{ faultTicks: 7200, collapse: 721 }, 3100],
    [{ faultTicks: 7200, collapse: 2.5 }, 3100],
    [{ faultTicks: 144001, collapse: 0 }, 3100],
    [{ faultTicks: 144002, collapse: 720 }, 3100],
  ];
  for (const [scenery, clock] of corrupt) {
    let rejected = false;
    try {
      NA.restore(JSON.stringify({ ...original, scenery, clock }));
    } catch (e) {
      rejected = e.message === "Invalid surface signal";
    }
    check(rejected, "accepted invalid signal " + JSON.stringify(scenery));
  }

  // Capture the same camera at a fixed animation time, without foreground
  // layers. Compare the clear feed to the surviving draw calls pixel for pixel.
  const width = 672,
    height = 378,
    camY = -27,
    skySize = width * (top - camY);
  function paint(
    faultTicks,
    collapse,
    reduced = false,
    camX = 3702,
    time = 5,
    reference = false,
  ) {
    const c = oq(width, height);
    c.imageSmoothingEnabled = false;
    const model = { career: game.career, scenery: { faultTicks, collapse } };
    if (reference) {
      mG(c, camX, camY, width, time);
      if (model.career.link) Za(c, camX, camY, width, model.career.link, time);
    } else drawSurfaceSignal(c, model, camX, camY, width, time, reduced);
    return new Uint32Array(c.getImageData(0, 0, width, height).data.buffer);
  }
  function differences(a, b, from = 0, to = skySize) {
    let count = 0;
    for (let i = from; i < to; i++) if (a[i] !== b[i]) count++;
    return count;
  }
  for (const link of [0, 1, 2]) {
    game.career.link = link;
    const clean = paint(0, 0, false, 3702, 5, true);
    check(
      differences(clean, paint(0, 0), 0, clean.length) === 0,
      "clear feed diverged",
    );
    check(
      differences(clean, paint(49, 0), 0, clean.length) === 0,
      "tear leaked past dropout",
    );
  }
  game.career.link = 0;
  const lake = paint(0, 0),
    first = paint(1, 0),
    dim = paint(1, 0, true),
    glitch = paint(1321, 0);
  const collapse = paint(7200, 375),
    dissolve = paint(7200, 375, true),
    mill = paint(7200, 720);
  const changed = differences(lake, first);
  check(
    changed > 0 && changed <= width * 8 && differences(lake, glitch) > changed,
    "fault sizes",
  );
  check(
    differences(dim, first) > 0 && differences(dim, paint(40, 0, true)) === 0,
    "motion preference",
  );
  check(
    differences(collapse, paint(7200, 375)) === 0,
    "nonrepeatable collapse",
  );
  check(
    differences(lake, collapse) > skySize / 4 &&
      differences(mill, collapse) > skySize / 4,
    "missing partial view",
  );
  check(
    differences(lake, dissolve) > skySize * 0.9 &&
      differences(mill, dissolve) > skySize * 0.9,
    "missing dissolve",
  );
  check(
    differences(lake, mill) > skySize * 0.95 &&
      differences(mill, paint(7200, 719)) === 0,
    "end frame pop",
  );
  check(
    differences(mill, paint(7200, 720, false, 3702, 7)) > 0,
    "motionless works",
  );
  check(
    differences(paint(7200, 720, true), paint(7200, 720, true, 3702, 7)) === 0,
    "moving reduced scene",
  );
  for (const x of [0, 3702, 5794]) {
    const frame = paint(7200, 720, false, x);
    check(
      frame.subarray(0, skySize).every((p) => p >>> 24 === 255),
      "gap in the valley at " + x,
    );
    check(!frame.subarray(skySize).some(Boolean), "mill drew below ground");
  }
  for (const frame of [first, dim, glitch, collapse, dissolve])
    check(
      !differences(lake, frame, skySize, lake.length),
      "effect leaked below ground",
    );
  return true;
};
window.scenery119.legacy = () => {
  const save = JSON.parse(signalTrialStart().serialize());
  delete save.scenery;
  save.clock = 3200;
  return JSON.stringify(save);
};
