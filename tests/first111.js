window.first111 = {
  alignLadder() {
    k.arrive((TA.hatch + 0.5) * Y, TA.lower);
  },
  state: () => ({
    ready: !MA.moment && !k.scene,
    story: k.story?.id,
    hatch: k.atShaft,
    depth: k.y / Y - t,
    locker: k.atLocker,
    pantry: k.pantry,
    x: k.x / Y,
    seed: k.amount(dq),
    dirt: k.dirt,
    credits: k.credits,
    copper: k.amount(CA),
    solo: k.solo,
  }),
  practice: (hatch) => (hatch ? NA.hatchStart(6) : NA.forkStart()).serialize(),
  freight() {
    const stop = k.network.stops.find((p) => p.name === "Copper fork");
    k.arrive((stop.x + 0.5) * Y, stop.y);
    if (!k.returnHome()) throw Error("checkpoint");
    k.arrive(AA.buyer.x);
    MA.reset();
    gV();
  },
  prices() {
    const s = NA.forkStart();
    s.arrive(AA.buyer.x);
    s.collected.clear();
    for (const n of [9, 10, 19, 400, 407]) {
      s.collected.set(mA, n);
      const price = Math.floor(n / 10),
        before = s.credits;
      if (
        s.shipment !== price ||
        s.shipPack() !== price ||
        s.dirt !== n % 10 ||
        s.credits !== before + price
      )
        throw Error("batch " + n);
    }
    s.collected.set(mA, 21);
    if (s.sell(mA) !== 1 || s.dirt !== 11) throw Error("one lot");
    s.collected.set(CA, 3);
    if (s.shipPack() !== 67 || s.dirt !== 1 || s.shipment)
      throw Error("order bonus");
  },
  terrain() {
    for (const seed of [1, 6, 9, 47, 83]) {
      const s = NA.connected(seed),
        forks = s.network.forks;
      if (forks.length < 2) throw Error("no forks");
      for (const { x, y, east } of forks) {
        if (
          y - t > 94 ||
          y - t - 4 < 31 ||
          s.tile(x + east * 4, y) !== CA ||
          s.tile(x - east * 4, y) !== mA
        )
          throw Error("fork");
        for (let dx = -5; dx <= 5; dx++)
          for (let j = 1; j <= 2; j++)
            if (s.tile(x + dx, y - j) || s.water.at(x + dx, y - j))
              throw Error("passage");
      }
      if (seed === 6) {
        s.skipIntro();
        const old = JSON.parse(s.serialize());
        delete old.outcrops;
        for (const { x, y } of forks)
          for (let j = y - 4; j <= y; j++)
            old.ground.tiles[j].fill(mA, x - 6, x + 7);
        const [a, b] = forks;
        old.ground.tiles[a.y][a.x] = 0;
        const migrated = NA.restore(JSON.stringify(old));
        if (
          migrated.tile(a.x, a.y) ||
          migrated.tile(a.x, a.y - 1) !== mA ||
          migrated.tile(b.x, b.y - 1)
        )
          throw Error("migration");
        const reloaded = NA.restore(migrated.serialize());
        if (reloaded.tile(a.x, a.y) || !reloaded.tile(a.x, a.y - 1))
          throw Error("second migration");
      }
    }
  },
  salvage() {
    const s = NA.restore(k.serialize());
    if (
      !s.shortRoute ||
      s.depth !== 14 ||
      s.tile(TA.hatch - 3, TA.lower - 1) !== VA ||
      !s.canCut(TA.hatch - 3, TA.lower - 1)
    )
      throw Error("salvage");
  },
};
