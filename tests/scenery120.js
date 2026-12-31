// Test response only. Exercise the original relays and lift, including the
// zero-credit escort and the two very different survey save formats.
window.scenery120 = () => {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  function advance(game, count) {
    for (let i = 0; i < count; i++) game.advanceClock();
  }
  function reload(game) {
    const restored = NA.restore(game.serialize());
    check(
      JSON.stringify(restored.scenery) === JSON.stringify(game.scenery),
      "lost signal progress",
    );
    return restored;
  }
  const top = t * Y;
  function collect(game, zone, escort) {
    const target = game.network ? game.network.sites[zone].relay : game.target;
    game.arrive((target.x + 0.5) * Y, target.y);
    game.beginOuting();
    check(game.zone === zone && game.atStation, "wrong relay");
    Xi(game, "relay");
    check(
      zone === "glass" ? game.resolveCall(escort) : game.logStation(),
      "failed to carry " + zone,
    );
  }
  function file(game) {
    game.arrive(AA.lift.x);
    check(
      game.deliver() && !game.pending && !game.network.carried.size,
      "lift refused survey",
    );
  }
  const kind = (game) => signalFrame(game).kind;
  const fresh = NA.connected(6);
  fresh.skipIntro();
  fresh.copperDrill = true;
  fresh.levels.drill = 1;
  fresh.niaCalled = fresh.career.metNia = true;
  const base = fresh.serialize();
  advance(fresh, 55 * 60 * 120);
  check(
    !fresh.scenery.warning && !fresh.scenery.collapse && kind(fresh) === "lake",
    "timer or equipment triggered a fault",
  );

  let routes = 0;
  for (const escort of [true, false]) {
    for (const order of ["ridge", "glass", "together"]) {
      let game = NA.restore(base);
      const first = order === "glass" ? "glass" : "ridge";
      const second = first === "ridge" ? "glass" : "ridge";
      collect(game, first, escort);
      if (order === "together") collect(game, second, escort);
      game.arrive(AA.quarters.x);
      advance(game, 500);
      check(
        !game.deliver() &&
          kind(game) === "lake" &&
          !game.scenery.warning &&
          !game.logs,
        "carried record was filed away from lift",
      );
      game = reload(game);
      file(game);
      const together = order === "together";
      check(
        game.logs === (together ? 2 : 1) &&
          game.credits ===
            (together
              ? escort
                ? 45
                : 140
              : first === "ridge"
                ? 45
                : escort
                  ? 0
                  : 95),
        "first payment",
      );
      advance(game, 100);
      check(
        kind(game) === "warning" &&
          game.scenery.warning === 100 &&
          !game.scenery.collapse,
        "missing first warning",
      );
      game = reload(game);
      if (!together) {
        // File Glass while the warning is in progress on one route. On the
        // other, finish it and return to normal reception before filing.
        if (first === "glass") {
          advance(game, 600);
          game.arrive(AA.quarters.x);
          check(game.sign(1), "motor link");
          advance(game, 400);
          check(
            kind(game) === "lake" &&
              game.scenery.warning === 360 &&
              !game.scenery.collapse,
            "repeated warning after signing",
          );
        }
        collect(game, second, escort);
        const before = game.scenery.warning;
        advance(game, 900);
        check(
          game.scenery.warning === before && !game.scenery.collapse,
          "second relay counted underground",
        );
        game = reload(game);
        file(game);
      }
      check(
        game.logs === 2 &&
          game.network.surveyed.has("glass") &&
          game.network.surveyed.has("ridge"),
        "record identity",
      );
      check(
        game.career.outcome === (escort ? "home" : "assigned") &&
          game.credits === (escort ? 45 : 140),
        "Finn or payment changed",
      );
      advance(game, 360 - game.scenery.warning);
      check(
        game.scenery.warning === 360 && !game.scenery.collapse,
        "overlapping warning and collapse",
      );
      game = reload(game);
      game.y = top + Y + 0.01;
      advance(game, 420);
      check(!game.scenery.collapse, "started below 1 m");
      game.y = top + Y;
      advance(game, 350);
      check(
        game.scenery.collapse === 350 && kind(game) === "collapse",
        "missed 1 m boundary",
      );
      game = reload(game);
      game.away(3600);
      game.productionTick();
      game.y = top + 2 * Y;
      advance(game, 1200);
      check(game.scenery.collapse === 350, "advanced underground or away");
      game.y = top;
      advance(game, 369);
      check(
        game.scenery.collapse === 719 && kind(game) === "collapse",
        "finished before 6 s",
      );
      game.advanceClock();
      check(kind(game) === "mill" && !game.scene, "failure interrupted play");
      game = reload(game);
      file(game);
      advance(game, 30 * 60 * 120);
      check(
        kind(game) === "mill" &&
          game.scenery.collapse === 720 &&
          game.credits === (escort ? 45 : 140),
        "lift replayed a completed event",
      );
      routes++;
    }
  }

  // Pre-network saves count fees in logs. A second Rootwild fee must
  // never stand in for the Glass Hollow record, even on an old save.
  for (const escort of [true, false]) {
    const game = NA.companyStart();
    game.arrive(AA.lift.x);
    advance(game, 360);
    for (const zone of ["ridge", "glass"]) {
      check(game.descend(zone), "old lift descent");
      collect(game, zone, escort);
      game.arrive((bq + 0.5) * Y, t);
      advance(game, 500);
      check(!game.scenery.collapse, "old shaft counted as surface");
      check(game.returnHome(), "old lift return");
      advance(game, 720);
      check(
        kind(game) === (zone === "glass" ? "mill" : "lake"),
        "legacy " + zone + " filing",
      );
    }
    check(kind(reload(game)) === "mill", "legacy failure not saved");
  }

  const cancelled = NA.restore(base);
  collect(cancelled, "glass", true);
  check(cancelled.rescue(), "rescue while escorting");
  advance(cancelled, 1200);
  check(
    !cancelled.scenery.warning &&
      !cancelled.escort &&
      cancelled.career.outcome === "missing",
    "lost record filed on rescue",
  );

  // Test at the actual Nia impact. The mechanic line starts half a second
  // after touchdown. The score bus must recover without switching tracks.
  const call = NA.connected(6);
  call.skipIntro();
  call.bucket = "empty";
  call.arrive(AA.buyer.x);
  check(
    call.callNia() && !call.workshopUnlocked && kind(call) === "lake",
    "defect during call",
  );
  const pending = call.serialize();
  const skip = NA.restore(pending);
  skip.skipScene();
  check(
    kind(skip) === "lake" && skip.workshopUnlocked,
    "skipped flight left a fault",
  );
  const next = NA.restore(pending);
  next.advanceCall();
  check(
    kind(next) === "lake" && next.niaFlight > 0,
    "advanced line replayed touchdown",
  );
  const music = new DescentScore();
  const levels = [];
  const clock = { state: "running", currentTime: 0 };
  music.bus = {
    gain: {
      setTargetAtTime(level) {
        levels.push(level);
      },
    },
  };
  music.origin = 0;
  music.rotateAt = 120;
  music.region = "meadow";
  const originalVoice = (music.active = {});
  function sync(game, seconds) {
    clock.currentTime = seconds;
    music.sync(clock, game, true, false);
  }
  sync(call, 0);
  call.flightTick(XC - cE - 0.001);
  check(kind(call) === "lake", "premature touchdown");
  call.flightTick(YA);
  check(kind(call) === "nia", "missing landing slip");
  sync(call, 3.28);
  const landed = reload(call);
  check(kind(landed) === "nia", "lost Nia fault on reload");
  landed.flightTick(0.4);
  sync(landed, 3.68);
  check(
    kind(landed) === "lake" &&
      !landed.scenery.warning &&
      !landed.scenery.collapse,
    "landing changed filing state",
  );
  check(
    levels.length === 3 &&
      levels[1] === levels[0] * 0.4 &&
      levels[2] === levels[0] &&
      music.active === originalVoice,
    "Nia music dip or track restart",
  );

  const old = JSON.parse(base);
  old.clock = 3200;
  function migrate(scenery) {
    return NA.restore(JSON.stringify({ ...old, scenery }));
  }
  for (const migrated of [
    migrate(undefined),
    migrate({ faultTicks: 7400, collapse: 0 }),
  ]) {
    advance(migrated, 120 * 60);
    check(
      kind(migrated) === "lake" && migrated.scenery.warning === 0,
      "old timer survived migration",
    );
  }
  for (const collapse of [231, 720]) {
    const migrated = reload(migrate({ faultTicks: 7400, collapse }));
    check(
      migrated.scenery.collapse === collapse &&
        !migrated.logs &&
        !migrated.network.surveyed.size,
      "lost .119 reveal or invented a filing",
    );
    advance(migrated, 720);
    check(kind(reload(migrated)) === "mill", "lost inherited mill");
  }
  // Old saves already holding survey credit must still see the new sequence.
  const both = signalTrialStart(true);
  file(both);
  const historical = JSON.parse(both.serialize());
  delete historical.scenery;
  const backlog = NA.restore(JSON.stringify(historical));
  advance(backlog, 360);
  check(
    backlog.scenery.warning === 360 && !backlog.scenery.collapse,
    "old records lost their warning",
  );
  advance(backlog, 720);
  check(kind(backlog) === "mill", "old records lost the reveal");
  const corrupt = [
    null,
    { faultTicks: -1, collapse: 0 },
    { faultTicks: 0.1, collapse: 0 },
    { faultTicks: 1, collapse: 1 },
    { faultTicks: 144002, collapse: 720 },
    { faultTicks: 7200, warning: 0, collapse: 0 },
    { warning: 0, collapse: 1 },
    { warning: 0, collapse: -1 },
    { warning: -1, collapse: 0 },
    { warning: 2.5, collapse: 0 },
    { warning: 361, collapse: 0 },
    { warning: 360, collapse: 721 },
    { warning: 360, collapse: 0, inherited: true },
    { warning: 1, collapse: 0 },
    { warning: 360, collapse: 1 },
  ];
  for (const scenery of corrupt) {
    let rejected = false;
    try {
      migrate(scenery);
    } catch (e) {
      rejected = e.message === "Invalid surface signal";
    }
    check(rejected, "accepted invalid signal " + JSON.stringify(scenery));
  }

  // Capture the same camera at a fixed animation time, without foreground
  // layers. Compare the clear feed to the surviving draw calls pixel for pixel.
  const career = { link: 0 };
  const width = 672,
    height = 378,
    camY = -27,
    skySize = width * (top - camY);
  function paint(
    warning,
    collapse,
    reduced = false,
    camX = 3702,
    time = 5,
    reference = false,
    niaFlight = 0,
  ) {
    const c = oq(width, height);
    c.imageSmoothingEnabled = false;
    const model = { career, niaFlight, scenery: { warning, collapse } };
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
    career.link = link;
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
  career.link = 0;
  const lake = paint(0, 0),
    first = paint(1, 0),
    dim = paint(1, 0, true),
    glitch = paint(160, 0),
    nia = paint(0, 0, false, 3702, 5, false, cE);
  check(
    differences(lake, nia) > 0 && differences(lake, nia) <= width * 10,
    "landing visual",
  );
  check(differences(lake, paint(360, 0)) === 0, "warning did not clear");
  check(
    differences(lake, paint(78, 0)) > 0 && differences(lake, paint(310, 0)) > 0,
    "missing stutters",
  );
  const collapse = paint(360, 375),
    dissolve = paint(360, 375, true),
    mill = paint(360, 720);
  const changed = differences(lake, first);
  check(
    changed > 0 && changed <= width * 8 && differences(lake, glitch) > changed,
    "fault sizes",
  );
  check(
    differences(dim, first) > 0 && differences(dim, paint(40, 0, true)) === 0,
    "motion preference",
  );
  check(differences(collapse, paint(360, 375)) === 0, "nonrepeatable collapse");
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
      differences(mill, paint(360, 719)) === 0,
    "end frame pop",
  );
  check(
    differences(mill, paint(360, 720, false, 3702, 7)) > 0,
    "motionless works",
  );
  check(
    differences(paint(360, 720, true), paint(360, 720, true, 3702, 7)) === 0,
    "moving reduced scene",
  );
  for (const x of [0, 3702, 5794]) {
    const frame = paint(360, 720, false, x);
    check(
      frame.subarray(0, skySize).every((p) => p >>> 24 === 255),
      "gap in the valley at " + x,
    );
    check(!frame.subarray(skySize).some(Boolean), "mill drew below ground");
  }
  for (const frame of [nia, first, dim, glitch, collapse, dissolve])
    check(
      !differences(lake, frame, skySize, lake.length),
      "effect leaked below ground",
    );
  return routes;
};

// Shape of a .119 autosave near the old 50-minute threshold.
window.scenery120.legacy = () => {
  const game = NA.connected(6);
  game.skipIntro();
  const save = JSON.parse(game.serialize());
  save.clock = 2997;
  save.scenery = { faultTicks: 7080, collapse: 0 };
  return JSON.stringify(save);
};
