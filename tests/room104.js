window.room104 = {
  struck: () => !k.network.gallery.released,
  released: () =>
    k.network.gallery.released || k.network.gallery.phase !== "idle",
  practice: () => NA.secondDrillStart().serialize(),
  state: () => k.network.gallery.quest,
  visit(where) {
    const r = k.network.gallery;
    if (where === "animal") k.arrive((r.x + 15) * Y, r.floor);
    if (where === "desk") k.arrive(AA.quarters.x);
    if (where === "bank") k.arrive((r.x + 7.5) * Y, r.y);
  },
  roof: () => k.network.roofs[0],
  braceCell() {
    const { x, y } = k.network.roofs[0];
    for (let j = 200; j < 580; j += 8)
      for (let i = 300; i < 920; i += 8) {
        const c = MA.cell(i, j);
        if (c.x === x - 1 && c.y === y - 1) return [i + 5, j + 5];
      }
    throw Error("brace outside viewport");
  },
  pillarCut() {
    const { x, y } = k.network.roofs[0];
    return !k.tile(x, y - 1);
  },
  verify() {
    const check = (ok, message) => {
      if (!ok) throw Error(message);
    };
    const reload = (s) => NA.restore(s.serialize());
    function run(s, n, dir = 0) {
      for (let i = 0; i < n; i++) s.tick({ dir }, ZV);
    }
    let s = NA.secondDrillStart();
    const { x, y } = s.network.gallery;
    // Previous shifts had a shorter bank and no roof pockets.
    const prior = JSON.parse(s.serialize());
    delete prior.network.roofs;
    prior.network.gallery = {
      x,
      y,
      phase: "dig",
      steps: 2,
      ticks: 9,
      opened: false,
      released: true,
    };
    const original = pQ(6, true);
    new GM(6, s.collected).carve(original, wI(original), true, false);
    for (const roof of s.network.roofs) {
      for (let j = roof.y - 4; j <= roof.y + 1; j++)
        for (let i = roof.x - 6; i <= roof.x + 6; i++)
          prior.ground.tiles[j][i] = original[j][i];
    }
    const [visited, edited] = s.network.roofs;
    prior.explored.push(visited.y * s.cols + visited.x);
    prior.ground.tiles[edited.y][edited.x] = zV;
    for (let i = x + 8; i < x + 16; i++)
      for (let j = y - 5; j < y; j++)
        if (j < y - 3 || i >= x + 12) prior.ground.tiles[j][i] = 0;
    const migrated = reload(NA.restore(JSON.stringify(prior)));
    check(
      migrated.network.roofs.length === 2 &&
        migrated.tile(edited.x, edited.y) === zV &&
        migrated.tile(visited.x - 1, visited.y - 1) ===
          original[visited.y - 1][visited.x - 1],
      "preserve used sites",
    );
    check(
      migrated.network.gallery.width === 6 && !migrated.tile(x + 8, y - 4),
      "legacy bypass",
    );
    run(migrated, 67);
    check(migrated.network.gallery.phase === "feed", "legacy dig timing");
    const seam = s.tiles
      .slice(y - 2, y + 2)
      .flatMap((row) => row.slice(x + 8, x + 21));
    check(
      seam.filter((a) => a === IRON).length === 8 &&
        seam.filter((a) => a === HA).length === 2,
      "seam",
    );
    for (let i = 8; i < 16; i++)
      for (let j = 1; j <= 6; j++) check(s.tile(x + i, y - j), "unsealed");
    s.arrive((x + 15) * Y, y);
    for (let i = 16; i < 18; i++)
      for (let j = 1; j <= 2; j++)
        check(!s.canBuild(x + i, y - j), "body occupancy");
    s.tiles[y][x + 16] = s.tiles[y][x + 17] = 0;
    run(s, 5);
    s = reload(s);
    run(s, 5);
    check(s.network.gallery.floor === y + 1 && animalAt(s, x + 16, y), "fall");
    s = NA.secondDrillStart();
    for (let i = 0; i < 5; i++) {
      run(s, 10, 1);
      run(s, 10);
    }
    run(s, 850);
    s = reload(s);
    check(s.network.gallery.quest === "hungry" && !visitAnimal(s), "range");
    s.arrive((x + 15) * Y, y);
    s.tool = "dirt";
    check(!visitAnimal(s), "hand");
    s.tool = "hand";
    visitAnimal(s);
    s = reload(s);
    check(
      s.network.gallery.quest === "fed" && !s.amount(Aq) && !buildNest(s),
      "feed",
    );
    s.arrive((x + 3.5) * Y, y);
    check(s.returnHome(), "ride up");
    s.arrive(AA.quarters.x);
    const planks = s.amount(jV);
    check(buildNest(s), "build");
    s = reload(s);
    check(
      !buildNest(s) && s.amount(jV) === planks - 2 && !s.amount(oA),
      "one nest",
    );
    s.arrive(AA.lift.x);
    check(s.rideTo(s.network.stops[0]), "ride down");
    s.arrive((x + 15) * Y, y);
    visitAnimal(s);
    s = reload(s);
    check(
      s.network.gallery.quest === "home" &&
        !animalAt(s, x + 16, y - 1) &&
        !visitAnimal(s) &&
        !s.tile(x + 10, y - 1),
      "home",
    );
    const roofs = [];
    for (const seed of [0, 1, 6, 7, 17, 100, 4294967295]) {
      const world = NA.connected(seed);
      check(world.network.roofs.length === 4, "four sectors");
      world.network.roofs.forEach(({ x, y }, i) =>
        check(
          Math.floor((4 * x) / world.cols) === i &&
            y - t >= 335 &&
            y - t <= 394 &&
            !world.water.at(x, y - 1),
          "sector",
        ),
      );
      roofs.push(world.network.roofs[0].y - t);
    }
    let a = NA.roofStart();
    const { x: u, y: v } = a.network.roofs[0];
    const unprotected = reload(a);
    const cut = (g) => {
      for (let n = 0; n < 400 && g.tile(u, v - 1); n++) run(g, 1, 1);
      check(!g.tile(u, v - 1), "pillar");
    };
    cut(unprotected);
    run(unprotected, 60);
    let b = reload(unprotected);
    check(b.network.roofs[0].ticks === 61, "warning");
    b.arrive((u + 0.5) * Y, v);
    run(b, 119);
    check(b.hp === 85 && b.network.roofs[0].fallen, "impact " + b.hp);
    check(
      b.tiles
        .slice(v - 3, v)
        .flatMap((r) => r.slice(u - 1, u + 2))
        .filter((id) => id === RUBBLE).length === 3 &&
        ai(RUBBLE).hp === 2 &&
        ai(RUBBLE).drop === zV,
      "rubble",
    );
    b = reload(b);
    run(b, 200);
    check(b.hp === 85, "one impact");
    a.construction.add({ key: "wall", x: u - 1, y: v - 1 });
    a.tool = "brace";
    check(a.build(u - 1, v - 1), "brace " + a.targetError(u - 1, v - 1));
    check(
      KI(a, { x: u - 1, y: v - 2 }) ===
        "Iron brace · Supports a fractured ceiling",
      "brace tooltip",
    );
    a = reload(a);
    check(
      a.construction.at(u - 1, v - 2)?.key === "brace" &&
        a.amount(XV.brace) === 1,
      "upper half",
    );
    cut(a);
    run(a, 200);
    check(!a.network.roofs[0].ticks && !a.network.roofs[0].fallen, "support");
    a.arrive((u - 2.5) * Y, v);
    for (const j of [v - 2, v - 1]) {
      check(
        !a.dismantle({ x: u - 1, y: j }) &&
          a.amount(XV.brace) === 2 &&
          a.construction.at(u - 1, v - 1)?.key === "wall",
        "recovery",
      );
      if (j === v - 2) check(a.build(u - 1, v - 1), "replace");
    }
    run(a, 180);
    check(a.network.roofs[0].fallen, "remove support");
    const c = NA.connected(6);
    c.skipIntro();
    c.arrive((Fi + 1) * Y, t);
    c.collected.add(IRON_INGOT, 1);
    check(!lC(c, "brace"), "Verksta gate");
    c.works.installStarterLine();
    check(
      gw(c, "brace") && c.amount(XV.brace) === 1 && !c.amount(IRON_INGOT),
      "craft",
    );
    return roofs;
  },
};
