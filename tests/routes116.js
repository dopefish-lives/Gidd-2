// Test response only. Exercise the same warehouse that feeds the folding
// bench, remote terminals and Verksta. Keep simulation time deterministic.
window.routes116 = () => {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  function rejected(save, why) {
    try {
      NA.restore(JSON.stringify(save));
    } catch (e) {
      if (e.message === "Invalid route") return;
      throw e;
    }
    throw Error(why);
  }
  const x = DA + 4;
  const rung = (game, col, row) => game.ladders.add(row * game.cols + col);
  function transferBetweenShafts() {
    const game = NA.connected(6);
    game.skipIntro();
    const layer = game.construction;
    const warehouse = layer.warehouse;
    const start = { key: "terminal", x: x - 1, y: t - 1 };
    const stop = { key: "terminal", x: x + 2, y: t + 2 };
    const bench = { x: x - 3, y: t };
    game.benches.push(bench);
    for (let y = t - 1; y <= t + 2; y++) {
      game.tiles[y].fill(0, x, x + 4);
      rung(game, x, y);
      rung(game, x + 1, y);
    }
    const before = game.lifetime.ladders;
    check(
      !warehouse.freightAt(x, t) && !warehouse.freightAt(KA, t),
      "premature activation",
    );
    game.niaCalled = true;
    game.arrive(AA.foundry.x);
    check(!game.buildWorkshop(), "could not build Verksta");
    check(
      warehouse.freightAt(x, t)?.key === "rung" &&
        warehouse.freightAt(KA, t)?.key === "rung" &&
        before === game.lifetime.ladders,
      "old ladders did not activate for free",
    );
    layer.add(start);
    layer.add(stop);
    layer.add({ key: "shelf", x: x + 3, y: t + 2 });
    check(
      !warehouse.walls(start).length && !warehouse.benchConnected(bench),
      "parallel shafts joined without a fitting",
    );
    game.arrive((x - 0.5) * Y, t);
    game.collected.add(XV.tube, 1);
    game.tool = "tube";
    check(game.build(x, t), "tube junction over a rung");
    const wall = warehouse.walls(start)[0];
    check(
      wall && Oq(wall.path.at(-1), stop) && warehouse.benchConnected(bench),
      "missing junction",
    );
    game.collected.add(VA, 2);
    const scrap = game.collected.items.findIndex((p) => p.id === VA);
    check(
      warehouse.transfer(
        wall,
        game.collected,
        true,
        scrap,
        { x: 0, y: 0 },
        false,
        2,
      ) === 2,
      "transfer to shelf",
    );
    const save = JSON.parse(game.serialize());
    const broken = structuredClone(save);
    broken.ground.structures = broken.ground.structures.filter(
      (p) => p.key !== "tube",
    );
    rejected(broken, "restored a horizontal jump between two bare rails");
    const resumed = NA.restore(JSON.stringify(save));
    const store = resumed.construction.warehouse;
    store.tick(5, resumed.works);
    check(
      store.stock.items[0]?.count === 2 && !store.stock.capsules.length,
      "lost inbound stack",
    );
    resumed.arrive((bench.x + 1) * Y, t);
    const stock = new KC(resumed, resumed.bench);
    check(
      stock.available(VA) === 2 && stock.walls.length === 1,
      "bench did not find remote stock",
    );
    const target = resumed.collected.find(VA);
    check(
      target &&
        store.transfer(
          store.walls(start)[0],
          resumed.collected,
          false,
          0,
          target,
          false,
          2,
        ) === 2,
      "return capsule",
    );
    check(
      resumed.dismantle({ x, y: t }) === "Capsule in transit.",
      "removed live tube",
    );
    store.tick(5, resumed.works);
    check(
      store.collect(start, resumed.collected) === 2 &&
        resumed.amount(VA) === 2 &&
        !store.stock.items.length &&
        !store.stock.capsules.length,
      "returned stack not conserved",
    );
    check(
      !resumed.dismantle({ x, y: t }) &&
        resumed.onLadder(x, t) &&
        !store.benchConnected(resumed.bench) &&
        !store.walls(start).length,
      "removing junction removed rung or left a cross-link",
    );
  }

  function line() {
    const game = freightTrialStart();
    check(
      placeBuildRun(game, "ladder", { x, y: ME.y }, { x, y: t + 3 }).cost === 6,
      "ladder cost",
    );
    return game;
  }
  function output() {
    const game = line();
    const store = game.construction.warehouse;
    const wall = store.walls(KV)[0];
    for (const cell of wall.cells)
      store.stock.items.push({
        id: mA,
        count: $(mA).stack,
        x: cell.x,
        y: cell.y,
        turned: false,
      });
    store.tick(0.25, game.works);
    check(
      game.works.ready(PA) === 3 && !store.stock.capsules.length,
      "full shelf lost Output",
    );
    store.stock.items.length = 0;
    store.tick(0.25, game.works);
    store.tick(0.9, game.works);
    const capsule = store.stock.capsules[0];
    check(
      capsule && capsule.item.count === 3 && !game.works.ready(PA),
      "dispatch",
    );
    check(
      game.dismantle({ x, y: t }) === "Capsule in transit." &&
        game.onLadder(x, t),
      "removed a busy rung",
    );
    const savedPath = JSON.stringify(capsule.path);
    // A nearer wall appears after launch. Only future orders may use it.
    game.construction.add({ key: "terminal", x: x - 1, y: ME.y - 1 });
    game.construction.add({ key: "shelf", x: x - 2, y: ME.y - 1 });
    check(
      store.walls(KV)[0].path.length < capsule.path.length,
      "alternate route",
    );
    const missing = JSON.parse(game.serialize());
    missing.ground.ladders = missing.ground.ladders.filter(
      (i) => i !== t * game.cols + x,
    );
    rejected(missing, "saved capsule crossed a gap");
    const resumed = NA.restore(game.serialize());
    const next = resumed.construction.warehouse;
    const pending = next.stock.capsules[0];
    check(
      pending.elapsed === capsule.elapsed &&
        JSON.stringify(pending.path) === savedPath,
      "capsule changed route or clock",
    );
    next.tick(6, resumed.works);
    const goods = next.stock.items;
    check(
      goods.length === 1 &&
        goods[0].x >= x + 2 &&
        goods[0].id === PA &&
        goods[0].count === 3 &&
        !next.stock.capsules.length &&
        !resumed.works.ready(PA),
      "rerouted or duplicated cargo",
    );
    const count = resumed.kits;
    check(
      !resumed.dismantle({ x, y: t }) &&
        resumed.kits === count + 1 &&
        next.walls(KV).length === 1,
      "idle rung recovery",
    );
    check(
      NA.restore(resumed.serialize()).construction.warehouse.walls(KV)
        .length === 1,
      "broken route reappeared on load",
    );
    return capsule.path.length - 1;
  }
  function feeder() {
    const game = line();
    const store = game.construction.warehouse;
    game.works.outputs[0].manual = true;
    const at = game.works.feeders[0].at;
    const capacity = game.works.room(at, CA);
    check(
      game.works.load(at, CA, capacity - 1) === capacity - 1 &&
        game.works.setRefill(at, CA),
      "prepare auto-fill",
    );
    store.stock.items.push({
      id: CA,
      count: 3,
      x: x + 2,
      y: t + 3,
      turned: false,
    });
    store.tick(0.25, game.works);
    const parcel = store.stock.capsules[0];
    check(
      parcel?.feeder === at &&
        parcel.item.count === 1 &&
        Oq(parcel.path.at(-1), KV) &&
        parcel.path.filter((p) => p.x === x).length === 7 &&
        store.stock.items[0].count === 2,
      "Feeder request exceeded room or skipped the ladder",
    );
    const resumed = NA.restore(game.serialize());
    check(resumed.works.receiving(at), "Feeder reservation lost on reload");
    const next = resumed.construction.warehouse;
    next.tick(6, resumed.works);
    check(
      !next.stock.capsules.length &&
        !resumed.works.receiving(at) &&
        resumed.works.stored(CA) === capacity &&
        next.stock.items[0].count === 2 &&
        resumed.works.ready(PA) === 3,
      "refill duplicated or lost stock",
    );
  }
  transferBetweenShafts();
  const edges = output();
  feeder();
  return edges;
};
window.routes116.legacy = () => ladderTrialStart(true).serialize();
window.routes116.active = () => {
  const x = Math.floor(k.x / Y);
  return (
    k.climbSpeed === 24 * Y &&
    Array.from({ length: 300 }, (_, j) =>
      k.construction.warehouse.freightAt(x, t + j),
    ).every((cell) => cell?.key === "rung")
  );
};
