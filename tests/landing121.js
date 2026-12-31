// Test response only. Exercise the saved flight clocks and the real landing
// cameras, including the zoom on Bea's approach.
window.landing121 = () => {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  function flight(who) {
    if (who === "bo") {
      const game = NA.landing(6);
      check(game.setDown(), "could not start descent");
      return game;
    }
    const game = NA.hatchStart(6);
    game.searchStores();
    game.collected.add(dq);
    game.pantry = "seeds";
    game.arrive(AA.quarters.x);
    check(game.signal(), "could not call Bea");
    return game;
  }

  function compare(game, width, height) {
    const canvas = document.createElement("canvas");
    const scene = new _a(canvas);
    canvas.width = width;
    canvas.height = height;
    scene.t = game.crash ? JE - game.crash : game.beaTime;
    // Keep every foreground layer, the animated lake and the camera identical.
    // For the reference alone bypass the signal pass and draw the lake directly.
    function paint(mode) {
      const original = drawSurfaceSignal;
      try {
        drawSurfaceSignal = (ctx, model, x, y, w, time) => {
          if (mode === "clear") mG(ctx, x, y, w, time);
          else original(ctx, model, x, y, w, time, mode === "reduced");
        };
        scene.draw(game, 0);
        const ctx = canvas.getContext("2d");
        return new Uint32Array(ctx.getImageData(0, 0, width, height).data.buffer);
      } finally {
        drawSurfaceSignal = original;
      }
    }
    const clear = paint("clear");
    const normal = paint("normal");
    const reduced = paint("reduced");
    let left = width, right = 0, top = height, bottom = 0;
    let slipped = 0, dimmed = 0;
    for (let i = 0; i < clear.length; i++) {
      if (clear[i] === normal[i] && clear[i] === reduced[i]) continue;
      if (clear[i] !== normal[i]) slipped++;
      if (clear[i] !== reduced[i]) {
        dimmed++;
        check((reduced[i] & 255) < (clear[i] & 255), "bright reduced band");
      }
      const x = i % width, y = Math.floor(i / width);
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
    check(slipped >= 32 && dimmed >= 32, "hidden landing effect");
    check(normal.some((p, i) => p !== reduced[i]), "motion option ignored");
    check(
      right - left < width / 3 && bottom - top < 10 && bottom < height / 2,
      "slip escaped its patch of sky",
    );
    return { left, right, top, bottom };
  }

  const views = [[672, 378], [700, 294], [223, 483]];
  const patches = {};
  for (const who of ["bo", "bea"]) {
    const impact = who === "bo" ? Eg : rg;
    const timer = (game) => who === "bo" ? game.crash : game.beaFlight;
    const game = flight(who);
    game.flightTick(timer(game) - impact - YA / 2);
    check(signalFrame(game).kind === "lake", who + " premature defect");
    const skipped = NA.restore(game.serialize());
    skipped.skipScene();
    check(!skipped.scene && signalFrame(skipped).kind === "lake", who + " skipped");

    game.tick({}, LM);
    check(signalFrame(game).kind === who, who + " missed impact");
    check(
      who === "bo" ? game.grounded : game.events.some((e) => e.type === "timber"),
      who + " not synchronized with touchdown",
    );
    for (let i = 0; i < 9; i++) game.tick({}, LM);
    const resumed = NA.restore(game.serialize());
    check(
      signalFrame(resumed).kind === who && timer(resumed) === timer(game),
      who + " lost landing phase on reload",
    );
    patches[who] = views.map(([w, h]) => compare(resumed, w, h));
    resumed.flightTick(timer(resumed) - impact + 0.179);
    check(signalFrame(resumed).kind === who, who + " slip too short");
    resumed.flightTick(0.002);
    check(
      signalFrame(resumed).kind === "lake" &&
        !resumed.scenery.warning && !resumed.scenery.collapse,
      who + " lingering defect or survey change",
    );
  }
  for (let i = 0; i < views.length; i++)
    check(patches.bea[i].right < patches.bo[i].left, "overlapping sky patches");
  return patches;
};
