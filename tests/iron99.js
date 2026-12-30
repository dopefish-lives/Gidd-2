// Test response only. Start in the existing seed-six coal run.
window.iron99 = {
  practice() {
    const s = NA.connected(6);
    s.skipIntro();
    s.niaCalled = true;
    s.career.metNia = s.career.metMos = true;
    s.copperDrill = true;
    s.levels.drill = 1;
    s.works.installStarterLine();
    const { x, y } = s.network.shafts.find((a) => a.y >= t + 200);
    s.network.stops.push({ x: x + 4, y, name: "Iron workings" });
    s.collected.delete(vV);
    s.collected.add(_V, 12);
    s.arrive((x + 5.5) * Y, y);
    s.beginOuting();
    return s.serialize();
  },
  mine(s, x, y) {
    for (let i = 0; i < 500 && s.tile(x, y); i++) s.excavate(x, y, 0, LM);
    if (s.tile(x, y)) throw Error("unchanged tile " + s.tile(x, y));
  },
  smelt() {
    const check = (v, m) => {
      if (!v) throw Error(m);
    };
    const shaft = k.network.shafts.find((s) => s.y >= t + 200);
    const { x, y } = shaft;
    check(
      k.tile(x + 5, y + 1) === IRON && k.tile(x + 10, y + 1) === DENSE_IRON,
      "seams",
    );
    k.copperDrill = false;
    check(
      !k.canCut(x + 5, y + 1) && k.hitsAt(x + 5, y + 1) === Infinity,
      "starter gate",
    );
    k.copperDrill = true;
    check(
      k.hitsAt(x + 5, y + 1) === 6 && !k.canCut(x + 10, y + 1),
      "copper gate",
    );
    for (let dx = 5; dx <= 8; dx++) this.mine(k, x + dx, y + 1);
    check(k.amount(IRON) === 4 && !k.deliverSteelPlan(), "underground ore");
    k.arrive((x + 14) * Y, y);
    k.useField();
    check(k.amount(COAL) === 3 && k.amount(VA) === 1, "fuel from cart");
    k.arrive((x + 4.5) * Y, y);
    check(k.returnHome(), "checkpoint");
    const before = k.credits;
    for (let i = 0; i < 15; i++) k.tick({ dir: 0 }, ZV);
    check(
      k.hasPlan("steel") && k.credits === before,
      "free blueprint",
    );
    k.arrive(AA.foundry.x);
    const load = (id, port, n) =>
      k.loadFeeder(
        k.collected.items.findIndex((p) => p.id === id),
        port,
        false,
        undefined,
        undefined,
        n,
      );
    check(load(IRON, 102, 4) === 4 && load(COAL, 64, 2) === 2, "feed");
    for (let i = 0; i < 30; i++) k.works.tick();
    k = NA.restore(k.serialize());
    check(k.hasPlan("steel"), "blueprint persistence");
    for (let i = 0; i < 5000; i++) k.works.tick();
    check(k.works.ready(IRON_INGOT) === 2 && !k.works.fuel, "two batches");
    for (const bin of k.works.outputs)
      bin.slots.forEach((v, i) => {
        if (v?.id === IRON_INGOT) k.takeStack(bin.at, i);
      });
    check(k.amount(IRON_INGOT) === 2, "collect ingots");
    k.arrive((Fi + 1) * Y, t);
    MA.reset();
    gV();
  },
  installed() {
    const s = NA.restore(k.serialize());
    const { x, y } = s.network.shafts.find((a) => a.y >= t + 200);
    if (
      !s.steelDrill ||
      s.hasPlan("steel") ||
      s.levels.drill !== 1 ||
      s.drillPenetration !== 20 ||
      s.hitsAt(x + 10, y + 1) !== 9 ||
      s.amount(IRON_INGOT) ||
      s.amount(COAL) ||
      s.amount(VA)
    )
      throw Error("steel installation");
    s.arrive(AA.lift.x);
    if (!s.rideTo(s.network.stops[0])) throw Error("return to mine");
    this.mine(s, x + 10, y + 1);
    const again = NA.restore(s.serialize());
    if (
      again.amount(IRON) !== 2 ||
      again.tile(x + 10, y + 1) ||
      again.tile(x + 5, y + 1)
    )
      throw Error("dense yield or ore regeneration");
  },
  legacy() {
    const raw = JSON.parse(this.practice());
    delete raw.network.ironSeams;
    delete raw.steelDrill;
    const { x, y } = raw.network.shafts.find((a) => a.y >= t + 200);
    for (const row of raw.ground.tiles)
      for (let i = 0; i < row.length; i++)
        if ([IRON, DENSE_IRON].includes(row[i])) row[i] = mA;
    raw.ground.tiles[y + 1][x + 5] = 0;
    raw.ground.tiles[y + 1][x + 6] = zV;
    raw.explored = [];
    raw.ground.seen = [];
    const s = NA.restore(JSON.stringify(raw));
    if (
      s.tile(x + 5, y + 1) ||
      s.tile(x + 6, y + 1) !== zV ||
      s.tile(x + 7, y + 1) !== IRON ||
      s.tile(x + 10, y + 1) !== DENSE_IRON
    )
      throw Error("old workings migration");
  },
  fill(mode) {
    k.collected.clear();
    k.collected.add(CA, 4);
    if (mode === "merge") k.collected.add(_V, 21);
    k.collected.add(mA, (mode === "blocked" ? 23 : 21) * $(mA).stack);
    gV();
  },
  totals: () => [k.load, k.amount(CA), k.amount(_V)],
};
