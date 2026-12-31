// Test response only. Exercise the same inventory, terrain and saves as play.
window.reclaim118 = () => {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  const x = DA + 7,
    y = t - 3;
  const point = (dx = 0, dy = 0) => ({ x: x + dx, y: y + dy });
  const index = (game, cell) => cell.y * game.cols + cell.x;
  const reload = (game) => NA.restore(game.serialize());
  function site() {
    const game = NA.connected(6);
    game.skipIntro();
    game.arrive((x + 0.5) * Y, t);
    game.collected.clear();
    return game;
  }
  function build(game, tool, start, end, count) {
    const id = Qo(game, tool);
    game.collected.add(id, count);
    const plan = placeBuildRun(game, tool, start, end);
    check(
      plan.cost === count && !plan.error,
      tool + " setup " + JSON.stringify(plan),
    );
  }

  // Every .117 run can be packed in reverse, even the short leg of an elbow.
  const tools = [
    "dirt",
    "sand",
    "gravel",
    "clay",
    "stone",
    "glass",
    "brick",
    "paver",
    "ladder",
    "platform",
    "walkway",
    "wall",
    "window",
    "lantern",
    "shelf",
    "tube",
    "pipe",
  ];
  for (const tool of tools) {
    const game = site(),
      start = point(-1);
    const elbow = tool === "tube" || tool === "pipe";
    const end = tool === "ladder" ? point(-1, 2) : point(2, elbow ? -1 : 0);
    const count = elbow ? 5 : tool === "ladder" ? 3 : 4;
    const id = Qo(game, tool);
    build(game, tool, start, end, count);
    const loaded = reload(game);
    const quote = removalPlan(loaded, tool, end, start);
    check(
      quote.cost === count &&
        !quote.error &&
        !loaded.amount(id) &&
        quote.cells.every((c) => removalTool(loaded, c) === tool),
      tool + " reverse preview",
    );
    const plan = placeRemovalRun(loaded, tool, end, start);
    check(
      plan.cost === count &&
        !plan.error &&
        loaded.amount(id) === count &&
        !loaded.placedSolids.size &&
        !loaded.drops.length &&
        quote.cells.every(
          (c) =>
            !loaded.construction.at(c.x, c.y) &&
            !loaded.tile(c.x, c.y) &&
            !loaded.onLadder(c.x, c.y),
        ),
      tool + " reverse refund",
    );
    check(
      !placeRemovalRun(loaded, tool, start, end).cost &&
        loaded.amount(id) === count,
      tool + " paid twice",
    );
    const again = reload(loaded);
    check(
      again.amount(id) === count &&
        !again.placedSolids.size &&
        !again.drops.length,
      tool + " refund reload",
    );
  }

  // Markers follow falling material once per step, including across a save.
  for (const tool of ["gravel", "sand"]) {
    let game = site();
    const id = Wq[tool],
      a = point(2),
      b = point(2, 1),
      c = point(2, 2);
    game.collected.add(id, 1);
    game.tool = tool;
    check(game.build(a.x, a.y), "loose click");
    game.tiles[y][x + 3] = id;
    game.network.loosen(game, x + 3, y);
    game.network.settle(game);
    check(
      game.placedSolids.size === 1 &&
        game.placedSolids.has(index(game, b)) &&
        !game.tile(a.x, a.y),
      tool + " moved ownership",
    );
    game = reload(game);
    game.network.settle(game);
    check(
      game.tile(c.x, c.y) === id &&
        game.tile(c.x + 1, c.y) === id &&
        game.placedSolids.has(index(game, c)),
      tool + " fall after reload",
    );
    const fall = placeRemovalRun(game, tool, c, point(3, 2));
    check(
      fall.cost === 1 &&
        fall.error &&
        game.tile(c.x + 1, c.y) === id &&
        !game.placedSolids.size &&
        game.amount(id) === 1,
      tool + " natural neighbor",
    );
  }
  const mined = site();
  build(mined, "dirt", point(2), point(2, -1), 2);
  for (let i = 0; i < 500 && mined.tile(x + 2, y); i++)
    mined.excavate(x + 2, y, 1, LM);
  check(
    !mined.placedSolids.size &&
      mined.dirt === 2 &&
      !reload(mined).placedSolids.size,
    "drilling must clear both markers",
  );

  // A break or a changed material cannot be crossed. Only the anchor needs reach.
  const line = site();
  build(line, "brick", point(), point(9), 10);
  check(
    !placeRemovalRun(line, "brick", point(9), point()).cost,
    "distant start",
  );
  check(
    removalPlan(line, "brick", point(), point(9)).cost === 10,
    "long quote",
  );
  line.x += 6 * Y;
  check(
    !placeRemovalRun(line, "brick", point(), point(9)).cost,
    "reach changed before release",
  );
  line.x -= 6 * Y;
  check(!line.dismantle(point(2)), "single brick");
  check(
    placeRemovalRun(line, "brick", point(), point(9)).cost === 2 &&
      line.tile(x + 3, y) === Rq &&
      line.amount(Rq) === 3,
    "gap",
  );
  build(line, "clay", point(2), point(2), 1);
  check(
    placeRemovalRun(line, "brick", point(3), point(-1)).cost === 1 &&
      line.tile(x + 2, y) === mq &&
      line.amount(Rq) === 4,
    "different material",
  );
  check(
    placeRemovalRun(line, "brick", point(4), point(9)).cost === 6 &&
      line.amount(Rq) === 10,
    "long refund",
  );

  // Only the unfilled part of a shelf stack can take refunds in a packed grid.
  const packed = site();
  build(packed, "shelf", point(), point(3), 4);
  const old = removalPlan(packed, "shelf", point(), point(3));
  packed.collected.add(XV.shelf, $(XV.shelf).stack - 2);
  packed.collected.add(mA, 100000);
  const short = placeRemovalRun(packed, "shelf", point(), point(3));
  check(
    old.cost === 4 &&
      short.cost === 2 &&
      short.error === "Backpack full." &&
      packed.construction.at(x + 2, y)?.key === "shelf" &&
      !packed.drops.length &&
      packed.dismantle(point(2)) === "Backpack full." &&
      reload(packed).amount(XV.shelf) === $(XV.shelf).stack,
    "pack change or overflow",
  );
  const support = site();
  build(support, "platform", point(), point(2), 3);
  support.benches.push(point(1));
  support.planks = 1;
  support.collected.add(mA, 100000);
  check(
    placeRemovalRun(support, "platform", point(), point(2)).cost === 1 &&
      support.benchAt(x + 1, y - 1) &&
      support.planks === 2 &&
      !support.drops.length,
    "no room for supported bench",
  );
  support.collected.clear();
  check(
    placeRemovalRun(support, "platform", point(1), point(2)).cost === 2 &&
      support.amount(lV) === 1 &&
      support.planks === 2 &&
      !support.drops.length,
    "one bench on two supports",
  );
  const bed = site();
  build(bed, "brick", point(), point(1), 2);
  bed.growBeds.push({ ...point(), growing: 0 });
  check(
    placeRemovalRun(bed, "brick", point(), point(1)).cost === 2 &&
      !bed.growBeds.length &&
      bed.amount(fq) === 1 &&
      bed.amount(Aq) === 1,
    "bed and crop",
  );

  const guard = site();
  build(guard, "brick", point(), point(3), 4);
  guard.construction.add({ key: "brace", ...point(1, -1) });
  check(
    placeRemovalRun(guard, "brick", point(), point(3)).cost === 1 &&
      guard.tile(x + 1, y) === Rq &&
      !removalTool(guard, point(1, -1)),
    "brace support",
  );
  guard.network.stops.push(point(2));
  check(
    !placeRemovalRun(guard, "brick", point(2), point(3)).cost,
    "checkpoint support",
  );
  guard.arrive((DA + 1.5) * Y, t);
  guard.tiles[t][DA + 1] = iV;
  check(
    placeRemovalRun(guard, "platform", { x: DA + 1, y: t }, { x: DA - 1, y: t })
      .cost === 1 && guard.tile(DA, t) === iV,
    "greenhouse deck",
  );
  const layered = site();
  build(layered, "wall", point(), point(3), 4);
  build(layered, "lantern", point(1), point(2), 2);
  check(
    placeRemovalRun(layered, "wall", point(), point(3)).cost === 1 &&
      !layered.dismantle(point(1)) &&
      layered.construction.at(x + 1, y)?.key === "wall",
    "front layer hides a wall",
  );

  // Protect in-flight freight even when it launches after the preview.
  const shaft = freightTrialStart(),
    col = DA + 4;
  const top = { x: col, y: ME.y },
    foot = { x: col, y: t + 3 };
  check(placeBuildRun(shaft, "ladder", top, foot).cost === 6, "freight setup");
  check(
    removalPlan(shaft, "ladder", top, foot).cost === 7,
    "idle ladder quote",
  );
  shaft.construction.warehouse.tick(0.25, shaft.works);
  check(
    placeRemovalRun(shaft, "ladder", top, foot).error ===
      "Capsule in transit." &&
      shaft.onLadder(col, t) &&
      shaft.kits === 6,
    "busy shaft",
  );
  shaft.arrive((col + 1.5) * Y, t + 4);
  const shelf = { x: col + 4, y: t + 2 };
  check(
    shaft.dismantle(shelf) === "Capsule in transit.",
    "reserved shelf wall",
  );
  const arrived = reload(shaft);
  arrived.construction.warehouse.tick(5, arrived.works);
  const item = arrived.construction.warehouse.stock.items[0];
  check(
    item?.count === 3 &&
      arrived.dismantle(item) === "Empty this shelf first." &&
      placeRemovalRun(arrived, "ladder", foot, top).cost === 7,
    "delivery and idle recovery",
  );

  const trial = removeTrialStart();
  const raw = JSON.parse(trial.serialize());
  const oldIndex = raw.ground.placedSolids[0];
  for (const invalid of [
    [-1],
    [oldIndex, oldIndex],
    [0.5],
    [index(trial, point(1))],
    null,
    {},
  ]) {
    raw.ground.placedSolids = invalid;
    let rejected = false;
    try {
      NA.restore(JSON.stringify(raw));
    } catch {
      rejected = true;
    }
    check(rejected, "bad ownership in save");
  }
  delete raw.ground.placedSolids;
  const oldShift = NA.restore(JSON.stringify(raw));
  check(
    !oldShift.placedSolids.size &&
      oldShift.dismantle(point(0, -1)).includes("drill") &&
      oldShift.tile(x, y - 1) === Rq,
    "old solid became owned",
  );
  const dive = NA.companyStart();
  dive.arrive((x + 0.5) * Y, t);
  build(dive, "brick", point(), point(), 1);
  dive.arrive(AA.lift.x);
  check(
    dive.descend("ridge") && !dive.placedSolids.size,
    "surface marker entered dive",
  );
  const resumed = reload(dive);
  resumed.leave();
  check(
    resumed.placedSolids.has(index(resumed, point())),
    "surface marker lost on return",
  );
  return tools.length;
};
window.reclaim118.legacy = () => buildTrialStart().serialize();
