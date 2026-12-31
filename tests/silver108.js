window.silver108 = {
  practice: () => NA.silverStart().serialize(),
  state: () => [k.tool, k.amount(SENSOR), k.amount(VA), k.amount(CONTACTS)],
  verify() {
    const check = (v, m) => {
      if (!v) throw Error(m);
    };
    const s = NA.silverStart(),
      net = s.network;
    const targets = vibrationTargets(net);
    const pump = targets.find((a) => a.name === "Pump 04");
    for (const [d, bars] of [
      [0, 3],
      [32, 3],
      [33, 2],
      [96, 2],
      [97, 1],
      [240, 1],
      [241, 0],
    ]) {
      const reading = vibrationReading({ x: pump.x, y: pump.y - d }, [pump]);
      check((reading?.bars ?? 0) === bars, "band " + d);
      if (d && bars) check(reading.direction === "↓ S", "south");
    }
    check(
      vibrationReading({ x: 0, y: 0 }, [
        { x: 20, y: 0 },
        { x: -5, y: -5 },
      ]).direction === "↖ NW",
      "nearest",
    );
    const room = net.facilities.rooms[0];
    check(targets.length === net.facilities.rooms.length + 3, "active sites");
    room.bins[0].grid.clear();
    check(
      vibrationTargets(net).some((a) => a.name.startsWith(wC(room))),
      "second locker",
    );
    room.bins[1].grid.clear();
    net.gallery.opened = net.drowned.opened = true;
    check(vibrationTargets(net).length === targets.length - 3, "retire sites");
    s.arrive(AA.lift.x);
    check(readSensor(s) === "Use underground", "surface");
    const raw = JSON.parse(this.practice());
    delete raw.network.silverSeams;
    const x = Math.floor(
      raw.ground.tiles.find((row) => row.includes(SILVER)).indexOf(SILVER),
    );
    const y = raw.ground.tiles.findIndex((row) => row.includes(SILVER));
    for (const row of raw.ground.tiles)
      for (let i = 0; i < row.length; i++) if (row[i] === SILVER) row[i] = OA;
    raw.ground.tiles[y][x] = zV;
    raw.explored.push(y * CV + x);
    const restored = NA.restore(JSON.stringify(raw));
    check(
      restored.tile(x, y) === zV &&
        restored.tiles.some((r) => r.includes(SILVER)),
      "migration",
    );
    return [1, 2, 3, 4, 5, 6, 7].map((seed) => {
      const game = NA.connected(seed),
        seams = [];
      game.tiles.forEach((row, j) => {
        const col = row.indexOf(SILVER);
        if (col === -1) return;
        check(j - t >= 480 && j - t <= 599 && Bw(col) === "glass", "zone");
        for (let i = col; i < row.length; i++) {
          if (row[i] !== SILVER) continue;
          let count = 1;
          while (row[i + 1] === SILVER) {
            count++;
            i++;
          }
          check(count === 2 || count === 3, "length");
          seams.push(j - t);
        }
      });
      check(seams.length === 2, "seams");
      return seams;
    });
  },
  process() {
    const check = (v, m) => {
      if (!v) throw Error(m);
    };
    const s = NA.silverStart(),
      x = Math.floor(s.x / Y),
      y = Math.floor(s.y / Y);
    s.copperDrill = false;
    check(!s.canCut(x, y) && s.hitsAt(x, y) === Infinity, "starter gate");
    s.copperDrill = true;
    check(s.hitsAt(x, y) === 9 && s.canCut(x, y), "copper");
    for (let i = x; i <= x + 1; i++)
      for (let n = 0; n < 500 && s.tile(i, y); n++) s.excavate(i, y, 0, LM);
    check(
      s.amount(SILVER) === 2 && NA.restore(s.serialize()).tile(x, y) === 0,
      "mined ore",
    );
    s.arrive(AA.foundry.x);
    const load = (id, port, n) =>
      s.loadFeeder(
        s.collected.items.findIndex((p) => p.id === id),
        port,
        false,
        undefined,
        undefined,
        n,
      );
    check(load(SILVER, 102, 2) === 2 && load(COAL, 64, 1) === 1, "feed");
    for (let i = 0; i < 30; i++) s.works.tick();
    k = NA.restore(s.serialize());
    for (let i = 0; i < 5000; i++) k.works.tick();
    check(k.works.ready(CONTACTS) === 1 && !k.works.fuel, "press");
    for (const bin of k.works.outputs)
      bin.slots.forEach((v, i) => {
        if (v?.id === CONTACTS) k.takeStack(bin.at, i);
      });
    check(k.amount(CONTACTS) === 1 && !k.craft("sensor"), "bench required");
    k.arrive((Fi + 1) * Y, t);
    k.tool = "hand";
    MA.reset();
    gV();
  },
};
