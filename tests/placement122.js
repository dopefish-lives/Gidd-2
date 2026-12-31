// Test response only. Do not rely on the practice tunnel for site selection.
window.placement122 = () => {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const sides = new Set();
  const seeds = [0, 1, 6, 27, 119, 122, 1024, 4294967295];
  for (const seed of seeds) {
    const game = NA.connected(seed);
    game.skipIntro();
    const { network: net } = game;
    for (const zone of ["ridge", "glass"]) {
      const { x, y } = net.sites[zone].relay;
      game.arrive((x + 0.5) * Y, y);
      game.beginOuting();
      check(zone === "ridge" ? game.logStation() : game.resolveCall(true), zone);
    }
    game.arrive(AA.lift.x);
    check(game.deliver(), "lift rejected records");
    const ground = JSON.stringify(game.ground());
    const network = JSON.stringify(net.snapshot());
    for (let i = 1; i < warningLength + collapseLength; i++) game.advanceClock();
    check(!game.broadcast && JSON.stringify(game.ground()) === ground, "early room");
    const old = seed === 27 && JSON.parse(game.serialize());
    game.advanceClock();
    const room = game.broadcast;
    check(room && !room.inspected && !room.scrapped, "missing room " + seed);
    const { x, y, side } = room;
    sides.add(side);
    check(y >= t + 65 && y <= t + 295, "depth");
    check(network === JSON.stringify(net.snapshot()), "network changed");
    const before = JSON.parse(ground);
    function clean(i, j) {
      const index = j * game.cols + i;
      check(
        !game.water.at(i, j) && !game.explored.has(index) &&
          !game.discovered.has(index) && !game.construction.at(i, j) &&
          !game.ladders.has(index) && !net.facilities.room(i, j) &&
          !net.facilities.lead(i, j) && i !== DC &&
          !net.shafts.some((s) => i >= s.x - 1 && i <= s.x + 17 &&
            j >= s.y - 7 && j <= s.y + 2),
        "overlap " + seed,
      );
    }
    for (let j = y - 8; j <= y; j++)
      for (let i = x; i < x + 19; i++) {
        clean(i, j);
        check(before.tiles[j][i] === mA, "carved something other than dirt");
        if (j < y) before.tiles[j][i] = 0;
      }
    check(same(before, game.ground()), "changed more than the 19 × 8 interior");
    const cable = broadcastCable(room);
    check(
      cable.y === y - 2 && cable.from === (side < 0 ? x - 1 : x + 19) &&
        cable.to === cable.from + side * 31,
      "cable extent",
    );
    for (let i = 0; i < 32; i++) clean(cable.from + i * side, cable.y);
    if (!old) continue;

    // A fully failed pre-.122 shift gets the same site once, even if it is
    // loaded repeatedly. A touched site forces another search.
    old.scenery.collapse = collapseLength;
    window.previousPiece = JSON.stringify(old);
    const migrated = NA.restore(JSON.stringify(old));
    check(same(migrated.broadcast, room), "migration changed site");
    check(same(migrated.ground(), game.ground()), "migration altered the mine");
    const changed = NA.restore(JSON.stringify({ ...old, scenery: {
      warning: warningLength, collapse: collapseLength - 1,
    } }));
    changed.explored.add((y - 4) * game.cols + x + 5);
    const touched = JSON.parse(changed.serialize());
    touched.scenery.collapse++;
    const moved = NA.restore(JSON.stringify(touched));
    check(moved.broadcast && moved.tile(x + 5, y - 4) === mA, "overwrote a survey");
  }
  check(sides.has(1) && sides.has(-1), "only one cable direction");

  const trial = NA.restore(broadcastTrialStart().serialize());
  const { x, y } = trial.broadcast;
  const stop = trial.atStop;
  check(
    y === t + 89 && trial.broadcast.side === -1 && stop?.x === x - 16 &&
      trial.logs === 2 && trial.career.outcome === "home" &&
      trial.returnHome() && trial.atLift && trial.rideTo(stop),
    "practice checkpoint",
  );
  for (let i = stop.x; i <= x + 9; i++)
    check(!trial.tile(i, y - 1) && !trial.tile(i, y - 2) &&
      trial.tile(i, y) && !trial.water.at(i, y - 1), "blocked approach");
  for (const material of [JV, AV]) {
    const col = x + 8;
    trial.tiles[y - 8][col] = material;
    trial.network.loosen(trial, col, y - 8);
    trial.network.settle(trial);
    check(
      trial.tile(col, y - 8) === material && !trial.tile(col, y - 7) &&
        !trial.canCut(col, y),
      "unprotected receiver",
    );
  }
  trial.broadcast.inspected = true;
  const read = NA.restore(trial.serialize());
  check(read.broadcast.inspected && !read.broadcast.scrapped, "lost inspection");
  trial.tiles[y - 1][x + 3] = mA;
  let blocked = false;
  try {
    NA.restore(trial.serialize());
  } catch {
    blocked = true;
  }
  check(blocked, "loaded a buried receiver");
  read.broadcast.scrapped = true;
  read.tiles[y][x + 8] = 0;
  const recycled = NA.restore(read.serialize());
  check(recycled.broadcast.scrapped && !recycled.tile(x + 8, y), "rebuilt station");
  for (const invalid of [null, { x: -1 }, { y: t }, { side: 0 },
    { inspected: 1 }, { inspected: false, scrapped: true }]) {
    let rejected = false;
    try {
      restoreBroadcast(trial, invalid && { ...trial.broadcast, ...invalid });
    } catch {
      rejected = true;
    }
    check(rejected, "accepted invalid station");
  }

  // Older expeditions swap in a temporary mine. The station must stay with
  // the permanent map, including a save made during that swap.
  const legacy = new NA(6);
  legacy.skipIntro();
  legacy.copperDrill = true;
  legacy.credits = 200;
  legacy.logs = 1;
  legacy.trip = 2;
  legacy.career.outcome = "home";
  legacy.arrive(AA.lift.x);
  for (let i = 0; i < warningLength + collapseLength; i++) legacy.advanceClock();
  check(legacy.broadcast && legacy.descend() && !broadcastUnit(legacy), "old lift");
  const below = NA.restore(legacy.serialize());
  check(below.returnHome() && same(broadcastUnit(below), legacy.broadcast), "old mine");
  const paint = drawReceiverRoom;
  let drawn = false;
  try {
    drawReceiverRoom = (...args) => {
      drawn = true;
      return paint(...args);
    };
    below.arrive((below.broadcast.x + 9.5) * Y, below.broadcast.y);
    MA.reset();
    MA.draw(below, 0);
    check(drawn, "invisible station on a legacy shift");
  } finally {
    drawReceiverRoom = paint;
  }
  return seeds.length;
};
