window.drowned107 = {
  practice: () => NA.drownedStart().serialize(),
  cell(dx) {
    const { x, y } = k.network.drowned;
    for (let j = 160; j < 560; j += 5)
      for (let i = 180; i < 1000; i += 5) {
        const c = MA.cell(i, j);
        if (c.x === x + dx && c.y === y - 5) return [i + 2, j + 2];
      }
    throw Error("Outside viewport");
  },
  state() {
    const r = k.network.drowned;
    return [
      tankVolume(k, r),
      r.opened,
      k.construction.at(r.x - 9, r.y - 5)?.closed,
      k.amount(XV.pump),
      k.amount(XV.pipe),
      k.amount(XV.valve),
    ];
  },
  verify() {
    const check = (v, m) => {
      if (!v) throw Error(m);
    };
    const s = NA.drownedStart(),
      r = s.network.drowned,
      { x, y } = r;
    const run = (n) => {
      for (let i = 0; i < n; i++) {
        s.water.step(s.tiles);
        tickDrowned(s);
      }
    };
    check(!s.canCut(x + 6, y - 1) && !s.canCut(x + 6, y - 2), "pressure lock");
    check(
      s.steelDrill &&
        s.amount(Kq) === 4 &&
        s.tile(x + 7, y - 4) === HA &&
        s.tile(x + 9, y - 4) === VV,
      "loadout and crossing",
    );
    const saved = s.serialize();
    run(20);
    check(tankVolume(s, r) === tankCapacity, "sealed");
    s.tool = "bucket";
    for (let i = 0; i < 12; i++) {
      let row = y - 4;
      while (row < y && !s.water.at(x - 6, row)) row++;
      check(s.useBucket({ x: x - 6, y: row }).action === "scoop", "scoop " + i);
      check(
        s.useBucket({ x: x - 10, y: y - 5 }).action === "pour",
        "pour " + i,
      );
      run(6);
      check(r.opened === (i === 11), "bucket threshold");
    }
    check(
      tankVolume(s, r) <= releaseVolume &&
        NA.restore(s.serialize()).network.drowned.opened,
      "release persistence",
    );
    const plumbingTest = NA.restore(saved);
    const pump = { key: "pump", x: x - 6, y: y - 5 };
    plumbingTest.construction.add(pump);
    for (const dx of [-7, -8])
      plumbingTest.construction.add({ key: "pipe", x: x + dx, y: y - 5 });
    pumpWater(plumbingTest, pump);
    check(tankVolume(plumbingTest, r) === tankCapacity, "blocked outlet");
    plumbingTest.construction.add({ key: "pipe", x: x - 9, y: y - 5 });
    pumpWater(plumbingTest, pump);
    check(
      tankVolume(plumbingTest, r) === tankCapacity - 2 &&
        plumbingTest.water.at(x - 9, y - 4) === 2,
      "conserved transfer",
    );
    const drain = NA.restore(saved);
    check(drain.canCut(x - 6, y), "drain cut");
    drain.tiles[y][x - 6] = 0;
    for (let i = 0; i < 180 && !drain.network.drowned.opened; i++) {
      drain.water.step(drain.tiles);
      tickDrowned(drain);
    }
    check(drain.network.drowned.opened, "gravity drain");
    const bench = NA.rationsStart();
    const raw = JSON.parse(bench.serialize());
    const tiles = pQ(6, true),
      water = wI(tiles);
    new GM(6, bench.collected).carve(tiles, water, true, false);
    delete raw.network.drowned;
    delete raw.network.dispatchYard;
    raw.water = water.snapshot();
    raw.ground.tiles = tiles;
    delete raw.network.crossings;
    delete raw.streambed;
    raw.explored.push(y * bench.cols + x);
    tiles[y][x] = zV;
    const migrated = NA.restore(JSON.stringify(raw));
    check(
      migrated.tile(x, y) === zV &&
        migrated.network.drowned &&
        tankVolume(migrated, migrated.network.drowned) === tankCapacity,
      "avoid visited works",
    );
    bench.collected.add(VA, 5);
    bench.collected.add(CA, 4);
    for (const key of ["pump", "pipe", "valve"])
      check(!gw(bench, key), "locked");
    bench.works.built = true;
    for (const key of ["pump", "pipe", "valve"])
      check(
        gw(bench, key) && bench.amount(XV[key]) === PB[key].output,
        "craft " + key,
      );
    return [1, 2, 3, 4, 5, 6, 7].map((seed) => {
      const game = NA.connected(seed),
        room = game.network.drowned;
      check(
        Bw(room.x) === "glass" && tankVolume(game, room) === tankCapacity,
        "site " + seed,
      );
      return room.y - t;
    });
  },
};
