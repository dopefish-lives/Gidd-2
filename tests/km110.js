window.km110 = {
  practice: (deep) => NA.kilometreStart(deep).serialize(),
  crossed: () => !!k.network.kilometre,
  survey() {
    const s = NA.restore(k.serialize()),
      m = s.network.kilometre;
    const pin = surveyLocations(s).find((p) => p.kind === "kilometre");
    if (
      !pin ||
      pin.depth !== 1000 ||
      pin.x !== m.x + 0.5 ||
      Math.abs(m.x - k.x / Y) > 3 ||
      coreTargets(s).length !== 6 ||
      !XB(s).some((p) => p.id === "kilometre" && p.unlocked)
    )
      throw Error("survey");
    s.arrive(50 * Y, t + 1080);
    markKilometre(s);
    if (s.network.kilometre.x !== m.x) throw Error("moved pin");
  },
  geology() {
    for (const seed of [1, 6, 47]) {
      const s = NA.connected(seed),
        all = s.tiles.slice(0, t + 1304).flat();
      if (
        all.filter((i) => i === DENSE_WOLFRAM).length !== 5 ||
        all.filter((i) => i === VIOLET_CORE).length !== 6 ||
        all.indexOf(yq) < (t + 1041) * CV ||
        s.rows !== t + 2554 ||
        !s.tiles
          .slice(-2)
          .flat()
          .every((i) => i === bV)
      )
        throw Error("ore " + seed + " " + all.indexOf(yq) / CV);
      for (let x = 0; x < CV; x++) {
        const c = kg(false, x, seed);
        if (
          c.fault < 704 ||
          c.fault > 724 ||
          c.lower < 1000 ||
          c.lower > 1020 ||
          NB(false, c.lower - 1, x, seed) !== 5 ||
          NB(false, c.lower, x, seed) !== 6
        )
          throw Error("contact");
      }
      if (seed === 6) {
        if (coreTargets(s).length) throw Error("early signals");
        s.skipIntro();
        const old = JSON.parse(s.serialize());
        old.network.facilities.splice(-3);
        old.ground.tiles.splice(t + 704, 1848);
        delete old.network.frost;
        old.water.wet = old.water.wet.filter(([index]) => index < (t + 704) * CV);
        old.ground.tiles[t + 680][71] = 0;
        old.ground.ladders.push((t + 680) * CV + 71);
        const a = NA.restore(JSON.stringify(old));
        if (
          !a.ladders.has((t + 680) * CV + 71) ||
          a.rows !== s.rows ||
          a.tile(71, t + 680) ||
          JSON.stringify(a.tiles.slice(t + 704)) !==
            JSON.stringify(s.tiles.slice(t + 704))
        )
          throw Error("migration");
        a.arrive(50.5 * Y, t + 1000);
        markKilometre(a);
        if (a.network.kilometre?.x !== 50)
          throw Error("crossing away from plaque");
        const n = s.rows * s.cols;
        for (let i = 0; i < n; i += 10) s.explored.add(i);
        const raw = s.serialize();
        if (
          raw.length > 5000000 ||
          !raw.includes('"bits"') ||
          NA.restore(raw).explored.size !== s.explored.size
        )
          throw Error("coverage");
      }
    }
  },
  smelt() {
    const check = (v, m) => {
      if (!v) throw Error(m);
    };
    const x = kilometreLayout(k.groveSeed).veins[3].x,
      y = t + 1265;
    check(
      k.levels.scanner === 1 &&
        k.recovered.has("glass") &&
        k.depth === 1265 &&
        readSensor(k).includes("Violet core"),
      "practice",
    );
    k.steelDrill = false;
    check(k.hitsAt(x - 3, y) === 10 && !k.canCut(x, y), "copper");
    k.steelDrill = true;
    check(k.hitsAt(x, y) === 12 && !k.canCut(x + 3, y), "steel");
    k.excavate(x + 3, y, 0, LM);
    check(k.tile(x + 3, y) === VIOLET_CORE, "blocked");
    for (let i = 0; i < 500 && k.tile(x, y); i++) k.excavate(x, y, 0, LM);
    check(k.amount(yq) === 2, "dense yield");
    k.arrive((x - 3.5) * Y, y);
    check(k.returnHome(), "stop");
    k.arrive(AA.foundry.x);
    check(!k.deliverTipPlan(), "raw ore");
    for (const warehouse of [false, true]) {
      const copy = NA.restore(k.serialize());
      if (warehouse)
        copy.construction.warehouse.stock.items.push({ id: Gg, count: 1 });
      else copy.collected.add(Gg, 1);
      check(copy.deliverTipPlan(), "stored plate");
    }
    const load = (id, port) =>
      k.loadFeeder(
        k.collected.items.findIndex((p) => p.id === id),
        port,
        false,
        undefined,
        undefined,
        2,
      );
    check(load(yq, 102) === 2 && load(COAL, 64) === 2, "feed");
    for (let i = 0; i < 5000; i++) k.works.tick();
    const funds = k.credits;
    check(k.works.ready(Gg) === 2, "plates " + k.works.ready(Gg));
    check(k.deliverTipPlan() && k.credits === funds, "output blueprint");
    k = NA.restore(k.serialize());
    for (const bin of k.works.outputs)
      bin.slots.forEach((v, i) => {
        if (v?.id === Gg) k.takeStack(bin.at, i);
      });
    check(k.amount(Gg) === 2 && k.hasPlan("tip"), "collect");
    k.arrive((Fi + 1) * Y, t);
    MA.reset();
    gV();
  },
  installed() {
    const s = NA.restore(k.serialize()),
      x = kilometreLayout(s.groveSeed).veins[3].x + 3,
      y = t + 1265;
    if (
      s.drillPenetration !== 30 ||
      s.levels.drill !== 2 ||
      s.amount(Gg) ||
      s.amount(CONTACTS) ||
      s.hasPlan("tip") ||
      s.hitsAt(x, y) !== 1
    )
      throw Error("installation");
    s.arrive((x + 0.5) * Y, y);
    for (let i = 0; i < 100 && s.tile(x, y); i++) s.excavate(x, y, 0, LM);
    const again = NA.restore(s.serialize());
    if (
      again.amount(yq) !== 3 ||
      coreTargets(again).length !== 5 ||
      again.tile(x, y)
    )
      throw Error("yield or persistence");
  },
};
