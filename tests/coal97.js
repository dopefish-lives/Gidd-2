// Test response only. Exercise the same initial world, import and factory as play.
window.coalTest = {
  practice() {
    const game = NA.connected(6);
    game.skipIntro();
    const { x, y } = game.network.shafts[0];
    game.arrive((x + 4) * Y, y);
    game.beginOuting();
    game.network.stops.push({ x: x + 8, y, name: "The old coal run" });
    game.collected.delete(vV);
    game.collected.add(RA, 2);
    game.collected.add(RV);
    return game.serialize();
  },
  state: () => [
    k.amount(dq),
    k.amount(VA),
    k.amount(COAL),
    k.amount(CHARCOAL),
    k.network.shafts[0].opened,
  ],
  right() {
    const { x, y } = k.network.shafts[0];
    k.arrive((x + 14) * Y, y);
    gV();
  },
  bench() {
    k.arrive((Fi + 1) * Y, t);
    gV();
  },
  verify() {
    function check(ok, why) {
      if (!ok) throw Error(why);
    }
    const game = NA.restore(k.serialize()),
      shaft = game.network.shafts[0];
    check(shaft.opened === 3 && !game.nearbyCart, "both searches saved");
    const x = shaft.x + 2,
      y = shaft.y;
    game.arrive((x + 0.5) * Y, y);
    check(game.visibleTile(x, y) === COAL, "visible seam");
    for (let i = 0; i < 300 && game.tile(x, y); i++) game.excavate(x, y, 0, LM);
    check(!game.tile(x, y) && game.amount(COAL) === 4, "mine coal");
    check(!NA.restore(game.serialize()).tile(x, y), "no seam regeneration");
    const broken = JSON.parse(game.serialize());
    broken.network.shafts[0].opened = 4;
    let refused = false;
    try {
      NA.restore(JSON.stringify(broken));
    } catch {
      refused = true;
    }
    check(refused, "bad cart state");
    const full = NA.restore(this.practice());
    full.collected.clear();
    full.collected.add(RV, full.capacity);
    const count = full.drops.length;
    full.useField();
    full.useField();
    check(
      full.drops.length === count + 3 && full.drops[count].id === dq,
      "overflow once",
    );
    const filters = [
      ...ra("Fuel").querySelectorAll('optgroup[label="Fuel"] option'),
    ].map((o) => +o.value);
    for (const id of [RA, oA, COAL, CHARCOAL]) {
      check(filters.includes(id), "fuel filter");
      let line = new lB();
      line.installStarterLine();
      line.load(102, CA, 2);
      line.load(64, id, 1);
      check(line.fuel === 1, "fuel storage");
      for (let i = 0; i < 3000; i++) {
        line.tick();
        if (i === 2) line = lB.restore(JSON.parse(JSON.stringify(line)));
      }
      check(line.produced === 1 && line.fuel === 0, "one batch " + id);
    }
    const worlds = [];
    for (const seed of [0, 1, 6, 7, 17, 100, 4294967295]) {
      const world = NA.connected(seed);
      const shafts = world.network.shafts;
      check(shafts.length > 0, "no mineshaft " + seed);
      for (const s of shafts) {
        for (let i = s.x; i < s.x + 17; i++) {
          check(
            world.tile(i, s.y) &&
              !world.tile(i, s.y - 1) &&
              !world.tile(i, s.y - 2),
            "blocked tunnel",
          );
        }
      }
      for (let row = t + 450; row < t + 600; row += 15) {
        const tiles = world.tiles.slice(row, row + 15).flat();
        const n = tiles.filter((v) => v === COAL).length;
        check(
          n >= 4 && n <= 7 && tiles.includes(CE),
          "ancient roots " + seed + " " + row + " " + n,
        );
      }
      worlds.push(shafts.length);
    }
    return worlds;
  },
  legacy() {
    const s = NA.connected(6);
    s.skipIntro();
    const [dug, seen, untouched] = s.network.shafts;
    const raw = JSON.parse(s.serialize());
    delete raw.network.shafts;
    delete raw.network.ironSeams;
    const tiles = pQ(6, true);
    const water = wI(tiles);
    new GM(6, s.collected).carve(tiles, water, false);
    raw.ground.tiles = tiles;
    delete raw.network.crossings;
    delete raw.streambed;
    raw.water = water.snapshot();
    delete raw.network.drowned;
    delete raw.network.dispatchYard;
    tiles[dug.y][dug.x] = 0;
    raw.explored.push((seen.y - 1) * s.cols + seen.x);
    const legacy = JSON.stringify(raw);
    const migrated = NA.restore(legacy);
    if (
      migrated.tile(dug.x, dug.y) ||
      !migrated.tile(seen.x, seen.y - 1) ||
      migrated.tile(untouched.x, untouched.y - 1) ||
      migrated.network.shafts.length !== s.network.shafts.length - 2
    )
      throw Error("unsafe migration");
    ZM = false; // Disable pagehide autosave while simulating the old profile.
    localStorage.removeItem(Ei);
    localStorage.setItem(previousShiftKey, legacy);
    return legacy.length;
  },
};
