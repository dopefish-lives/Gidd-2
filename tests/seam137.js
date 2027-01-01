// Installed only in the test response. Observe real drill impacts and pack counts.
window.seam137 = {
  capture() {
    window.seam137.save = k.serialize();
  },
  copper() {
    return k.amount(CA);
  },
  tally() {
    const run = MA.seamTally?.run;
    return run && [run.total, run.rate, run.level, run.ore === CA];
  },
  sparks() {
    const game = streambedStart(), ctx = oq(256, 96);
    game.x = 128;
    game.y = 76;
    for (const ore of seamMinerals) {
      // Include fractional rates and every digit used in the bitmap tally.
      for (const total of [0, 12345, 67890])
        drawSeamTally(ctx, game, { ore, total, level: 2, rate: 11.5 }, 1);
    }
    return [0, 1, 2, 3].map(level => {
      MA.reset();
      game.events = [{ type: "chip", force: 1, x: 128, y: 76, level }];
      MA.effects(game);
      return MA.particles.length;
    });
  },
  pickups() {
    const start = streambedStart().serialize();
    try {
      for (const full of [false, true]) {
        const g = NA.restore(start);
        if (full) {
          g.collected.clear();
          g.collected.add(RV, g.capacity);
        }
        MA.reset();
        for (let i = 1; i <= 372; i++) {
          g.tick({ dir: 1 }, LM);
          if (i === 333) {
            MA.effects(g);
            if (MA.popups.some(p => p.ore === CA) === full) throw Error("First pickup");
          }
        }
        MA.draw(g, YA);
        const tally = MA.seamTally?.run;
        if (tally?.rate !== 5 || tally.total !== (full ? 0 : 1) ||
            MA.popups.some(p => p.ore === CA)) throw Error("Duplicate or missing tally");
        if (full && (!g.drops.some(d => d.id === CA) || g.amount(CA))) throw Error("Spilled ore");
      }
    } finally {
      MA.reset();
    }
    return true;
  },
  timing() {
    function check(ok, label) {
      if (!ok) throw Error(label);
    }
    const start = streambedStart().serialize();
    for (const [motor, link, rates, finish] of [
      [0, 0, [3, 5, 7, 9, 9], 1121],
      [1, 0, [5, 7, 9, 11, 11], 821],
      [2, 0, [7.5, 9.5, 11.5, 12, 12], 660],
      [2, 1, [10, 12, 12, 12, 12], 589],
    ]) {
      const g = NA.restore(start);
      g.levels.drill = motor;
      if (motor === 2) g.recovered.add("glass");
      g.career.link = link;
      const first = 120 / rates[0];
      let face = 0, contacts = 0, begin = 0, ticks = 0;
      while (face < 5 && ticks < 1800) {
        g.tick({ dir: 1 }, LM);
        ticks++;
        if (g.dig?.elapsed === 1) begin = ticks;
        for (const e of g.events) {
          if (e.type !== "chip" && e.type !== "cut") continue;
          const elapsed = ticks - begin + 1;
          check(elapsed === Math.ceil(first + contacts * 120 / rates[face]),
            "Impact " + [motor, link, face, contacts, elapsed]);
          check(e.level === Math.min(face, 3), "Strike level");
          check((++contacts === 8) === (e.type === "cut"), "Copper hardness");
          if (e.type === "cut") {
            check(g.seam.rate === rates[face] && g.seam.total === [1, 3, 4, 5, 7][face] &&
              g.seam.total === g.amount(CA), "Packed ore and displayed speed");
            contacts = 0;
            face++;
          }
        }
      }
      check(face === 5 && ticks === finish, "Route duration " + ticks);
      const restored = NA.restore(g.serialize());
      check(!restored.seam && restored.amount(CA) === 7, "Momentum saved across shifts");
    }

    // Keep the drill held while movement is stopped. Tick 90 is inclusive.
    const g = NA.restore(start);
    for (let i = 0; i < 333; i++) g.tick({ dir: 1 }, LM);
    const still = { ...LM, speed: 0 };
    for (let i = 0; i < 90; i++) g.tick({ dir: 1 }, still);
    check(g.seam?.age === 90, "Early expiry");
    g.tick({ dir: 1 }, still);
    check(!g.seam, "Late expiry");
    for (let i = 0; i < 400 && g.amount(CA) < 3; i++) g.tick({ dir: 1 }, LM);
    check(g.seam?.rate === 3 && g.seam.total === 2, "Delayed face carried momentum");
    g.tick({ dir: 0 }, LM);
    check(!g.seam, "Release after cut");
    for (let i = 0; i < 500 && !g.dig?.seam?.level; i++) g.tick({ dir: 1 }, LM);
    check(g.dig?.seam?.rate === 5, "New chain");
    g.tick({ dir: 0 }, LM);
    g.tick({ dir: 1 }, LM);
    check(g.dig?.seam?.rate === 3 && !g.dig.landed, "Release during cut");
    return true;
  },
  faces() {
    const start = streambedStart().serialize();
    function cut(g, col, row, dir, tile, upper = 0) {
      g.tiles[row][col] = tile;
      if (dir) g.tiles[row - 1][col] = upper;
      for (let i = 0; i < 600 && (g.tile(col, row) || dir && g.tile(col, row - 1)); i++)
        g.excavate(col, row, dir, LM);
      if (g.tile(col, row) || dir && g.tile(col, row - 1)) throw Error("Uncut face");
      return g.seam;
    }
    for (const [dx, lower, upper, level] of [
      [1, CA, 0, 1], [1, 0, CA, 0], [2, CA, 0, 0], [1, HA, 0, 0],
      [1, CA, HA, undefined], [1, mA, mA, undefined],
    ]) {
      const g = NA.restore(start);
      cut(g, 356, 48, 1, CA);
      if (cut(g, 356 + dx, 48, 1, lower, upper)?.level !== level)
        throw Error("Edge sharing " + [dx, lower, upper]);
    }
    for (const [ore, dense] of [[IRON, DENSE_IRON], [yq, DENSE_WOLFRAM]]) {
      const g = NA.restore(start);
      g.copperDrill = true;
      cut(g, 356, 48, 0, ore);
      g.tiles[49][356] = dense;
      g.excavate(356, 49, 0, LM);
      if (g.dig || g.seam || !g.bitWarning.includes("steel") || g.tile(356, 49) !== dense)
        throw Error("Inherited drill permission");
      g.steelDrill = true;
      cut(g, 356, 49, 0, dense);
      const normal = cut(g, 356, 50, 0, ore);
      const next = cut(g, 356, 51, 0, dense);
      if (normal.level !== 1 || next.level !== 2 || next.total !== 5 || g.amount(ore) !== 6)
        throw Error("Vertical dense seam " + ore);
    }
    return true;
  },
  async audio() {
    const ctx = new OfflineAudioContext(2, 12000, 48000);
    Object.defineProperty(ctx, "state", { value: "running" });
    const game = streambedStart(), audio = new AK();
    audio.context = ctx;
    const create = ctx.createBufferSource.bind(ctx), sources = [];
    ctx.createBufferSource = () => {
      const source = create();
      sources.push(source);
      return source;
    };
    const strike = millSound.strike, random = Math.random;
    try {
      Math.random = () => 0.5;
      for (const industrial of [false, true]) {
        game.scenery.collapse = industrial ? collapseLength : 0;
        for (const type of ["chip", "cut"]) {
          const base = industrial ? 0.97 : type === "cut" ? 0.86 : 1;
          for (let level = 0; level <= 3; level++) {
            millSound.strike = 0;
            audio.play([{ type, force: 1, level }], game);
            const rate = sources.pop().playbackRate.value;
            if (sources.length || Math.abs(rate - base * (1 + 0.065 * level)) > 1e-6)
              throw Error("Wrong impact pitch " + [industrial, type, level, rate]);
          }
        }
      }
    } finally {
      millSound.strike = strike;
      Math.random = random;
    }
    const rendered = await ctx.startRendering();
    return rendered.getChannelData(0).some(sample => Math.abs(sample) > 0.01);
  },
};
