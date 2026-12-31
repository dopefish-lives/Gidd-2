window.dispatch109 = {
  practice: () => NA.dispatchStart().serialize(),
  room: () => k.network.dispatchYard,
  local: () => k.x / Y - k.network.dispatchYard.x,
  parked: () => yardParked(k.network.dispatchYard),
  hits: () => MA.recycling?.hits ?? 0,
  scrap: () => k.amount(VA),
  track() {
    const { x, y } = k.network.dispatchYard;
    for (let j = 160; j < 560; j += 5)
      for (let i = 150; i < 1100; i += 5) {
        const a = MA.cell(i, j);
        if (a.x === x + 26 && a.y === y) return [i + 2, j + 2];
      }
    throw Error("track not in view");
  },
  verify() {
    const check = (v, m) => {
      if (!v) throw Error(m);
    };
    let s = NA.dispatchStart(),
      r = s.network.dispatchYard;
    const { x, y } = r;
    const ticks = (n, dir = 0) => {
      for (let i = 0; i < n; i++) s.tick({ dir }, ZV);
    };
    const reload = () => {
      s = NA.restore(s.serialize());
      r = s.network.dispatchYard;
    };
    const records = () =>
      XB(s)
        .filter((a) => a.id.startsWith("dispatch-") && a.unlocked)
        .map((a) => a.id)
        .join();
    check(readSensor(s).includes("Dispatch Yard"), "sensor");
    useYard(s);
    ticks(77);
    check(r.ride === "boarding", "boarding");
    reload();
    ticks(1);
    check(r.ride === "riding", "board at 78");
    ticks(222);
    check(loaderX(r) / Y === x + 10.5, "west dwell");
    ticks(270);
    check(s.x / Y === x + 18.5, "midpoint");
    reload();
    s.tick({ dir: 0, jump: true, pressed: true }, ZV);
    check(s.vy < 0 && r.ride === "none", "jump");
    ticks(350);
    check(!r.board && !records(), "early exit");
    s = NA.dispatchStart();
    r = s.network.dispatchYard;
    useYard(s);
    ticks(839);
    check(!r.board, "early credit");
    ticks(1);
    check(r.board && r.ride === "leaving" && s.x / Y === x + 26.5, "arrival");
    ticks(77);
    reload();
    ticks(1);
    check(
      records() === "dispatch-board" && r.ride === "none" && s.grounded,
      "leave after 78",
    );
    ticks(222);
    check(loaderX(r) / Y === x + 26.5, "east dwell");
    ticks(540);
    check(r.phase === 0, "return");
    const walk = () => {
      for (let i = 0; i < 1300 && s.x / Y < x + 33; i++) ticks(1, 1);
      check(yardControl(s, r) === "archive" && s.hp === 100, "crossing");
      useYard(s);
      check(
        r.archive &&
          !r.board &&
          records() === "dispatch-register" &&
          !readSensor(s).includes("Dispatch Yard"),
        "independent archive",
      );
    };
    s = NA.dispatchStart();
    r = s.network.dispatchYard;
    ticks(380);
    ticks(100, 1);
    check(s.x < loaderX(r), "follow behind loader");
    walk();
    s.arrive((x + 29.5) * Y, y);
    const cell = { x: x + 26, y };
    check(s.dismantle(cell).includes("Park"), "park required");
    useYard(s);
    ticks(541);
    check(yardParked(r), "park at terminal");
    s = NA.dispatchStart();
    r = s.network.dispatchYard;
    s.arrive((x + 3.5) * Y, y);
    useYard(s);
    check(yardParked(r) && yardLock(r).includes("archive"), "archive required");
    walk();
    s.arrive((x + 29.5) * Y, y);
    s.collected.clear();
    s.collected.add(mA, 23 * $(mA).stack);
    s.collected.add(VA, 11);
    check(
      s.dismantle(cell).includes("10 scrap") &&
        !r.scrapped &&
        s.amount(VA) === 11,
      "no partial salvage",
    );
    s.collected.set(VA, 10);
    check(!s.dismantle(cell) && s.amount(VA) === 20 && r.scrapped, "exact fit");
    reload();
    s.collected.clear();
    check(
      !s.dismantle(cell) && !s.tile(cell.x, cell.y) && s.amount(jV) === 1,
      "recover platform",
    );
    reload();
    check(records() === "dispatch-register", "archive survives");
    s = NA.dispatchStart();
    r = s.network.dispatchYard;
    s.arrive((x + 14) * Y, y);
    ticks(530);
    check(s.x / Y > x + 17 && s.hp === 100, "safe push");
    const old = JSON.parse(NA.silverStart().serialize());
    delete old.network.dispatchYard;
    const original = pQ(6, true);
    for (let j = y - 7; j <= y + 5; j++) {
      for (let i = x; i < x + 37; i++) old.ground.tiles[j][i] = original[j][i];
    }
    old.water.wet = old.water.wet.filter(([index]) => {
      const i = index % CV,
        j = Math.floor(index / CV);
      return i < x || i >= x + 37 || j < y - 7 || j > y + 5;
    });
    check(
      NA.restore(JSON.stringify(old)).network.dispatchYard?.x === x,
      "legacy placement",
    );
    old.ground.tiles[y][x + 15] = zV;
    old.explored.push(y * CV + x + 15);
    const migrated = NA.restore(JSON.stringify(old));
    check(
      migrated.tile(x + 15, y) === zV && migrated.network.dispatchYard?.x !== x,
      "protect construction",
    );
    return [1, 2, 3, 4, 5, 6, 7].map((seed) => {
      const game = NA.connected(seed),
        yard = game.network.dispatchYard;
      check(
        yard &&
          Bw(yard.x) === "glass" &&
          yard.y - t >= 620 &&
          yard.y - t <= 675,
        "placement",
      );
      for (let i = 10; i <= 26; i++)
        check(
          game.tile(yard.x + i, yard.y) === iV &&
            game.water.at(yard.x + i, yard.y + 1) === mB,
          "track and trench",
        );
      return yard.y - t;
    });
  },
};
