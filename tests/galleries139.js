window.testGalleries139 = function (previous) {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  function oldRecord(game) {
    const data = JSON.parse(game.serialize());
    delete data.array;
    delete data.collar;
    data.network.frost = { plants: data.network.frost.plants };
    return JSON.stringify(data);
  }
  for (const seed of [1, 6, 12]) {
    const tiles = [], sites = frostGallerySites(refrigerationLayout(seed));
    extendReturn(tiles, seed);
    extendRefrigeration(tiles, seed);
    const flags = addFrostGalleries(tiles, seed);
    check(Object.values(flags).every(Boolean), "Fresh galleries");
    const { drain, ore, sink, landing } = sites;
    const { x, cap, y, end } = drain;
    check(x === secondSign(seed) + 14 && cap - x === 12 &&
      y === t + 2052 && end === t + 2098 && tiles[y][x] === FROST_CASING &&
      tiles[end][x] === FROST_CASING, "Junction or return");
    for (let i = -1; i <= 1; i++) {
      check(tiles[y][cap + i] === ICE, "Cap");
      for (let row = y + 1; row < end; row++) check(!tiles[row][cap + i], "Blocked fall");
    }
    const face = tiles.slice(y, end).map(row => row[cap + 2]);
    for (const gem of [Lq, qE])
      check(face.filter(id => id === gem).length === 6, "Missing drain vein");
    for (let j = 0; j < 5; j++) {
      check(tiles[ore.y - 9][ore.x - 2 + j] === qE &&
        tiles[ore.y - 10][ore.x - 2 + j] === qE, "Hoist");
      check(tiles[sink.y][sink.x + j] === ICE && !tiles[sink.y + 1][sink.x + j],
        "Supported sink roof");
    }
    check(tiles[sink.y + 9][sink.x] === qE && tiles[sink.y + 5][sink.x + 3] === Lq &&
      tiles[landing.y][landing.x] === FROST_CASING, "Steps or landing");
  }

  // Old saves can contain work anywhere in the envelope, including cells
  // which are empty both before and after generation.
  const edited = legacyIceShelf138();
  const { drain, ore, sink, landing } = frostGallerySites(edited.network.plants);
  const oldTile = edited.tile(drain.cap, drain.end) ? 0 : OA;
  edited.tiles[drain.end][drain.cap] = oldTile;
  edited.ladders.add((ore.y - 2) * CV + ore.x);
  edited.water.cells[(sink.y - 1) * CV + sink.x] = 4;
  const kept = NA.restore(oldRecord(edited));
  for (const game of [kept, NA.restore(kept.serialize())]) {
    const g = game.network.frost.galleries;
    check(!g.drain && !g.ore && !g.sink && g.landing && !game.array && !game.collar &&
      game.kits === edited.kits && game.network.stops.length === edited.network.stops.length &&
      game.tile(drain.cap, drain.end) === oldTile && game.tile(drain.x, drain.y) !== FROST_CASING &&
      game.onLadder(ore.x, ore.y - 2) && game.water.at(sink.x, sink.y - 1) === 4,
      "Lost old work or reapplied a skipped gallery");
  }

  // Descend from the old Ice shelf practice save using the factory controls.
  let game = NA.restore(previous ?? oldRecord(legacyIceShelf138()));
  check(Object.values(game.network.frost.galleries).every(Boolean), "Skipped pristine route");
  const before = game.mined;
  let ticks = 0;
  function until(input, done, limit = 900) {
    for (let i = 0; i < limit && !done(); i++) {
      game.tick({ dir: 0, ...input }, LM);
      ticks++;
    }
    check(done(), "Stranded at " + game.depth + " m");
  }
  function walk(col) {
    // The ledge jump can carry Bosse past the hatch. Walk back after landing.
    for (let attempt = 0; attempt < 3; attempt++) {
      const dx = () => (col + 0.5) * Y - game.x, dir = Math.sign(dx());
      until({ dir }, () => dir * dx() <= game.vx ** 2 / (2 * LM.brake), 1800);
      until({}, () => !game.vx && game.grounded);
      if (Math.floor(game.x / Y) === col) return;
    }
    throw Error("Missed column " + col + " at " + game.depth);
  }
  function descend(row) {
    until({ down: true }, () => game.grounded && game.y === row * Y, 3000);
  }
  const bridge = placeBuildRun(game, "platform", { x: 383, y: t + 2000 }, { x: 390, y: t + 2000 });
  check(bridge.cost === 8 && !bridge.error, "Opening bridge");
  walk(drain.x);
  const start = ticks;
  descend(drain.y);
  walk(drain.cap);
  descend(drain.end);
  walk(drain.x);
  descend(landing.y);
  check(game.hp === 100 && game.mined - before === 25 && game.network.plants[0].reached &&
    ticks - start > 27 * 120 && ticks - start < 31 * 120, "Unexpected DRAIN descent");
  const arrival = game.serialize();
  for (let i = 0; i < 80; i++) game.tick({ dir: 0, down: true }, LM);
  check(game.tile(landing.x, landing.y) === FROST_CASING, "Instant cut at Defrost bay");
  const copy = NA.restore(game.serialize());
  check(!copy.tile(drain.cap, drain.y) && !copy.tile(drain.x, drain.end), "Restored mined cap or collar");

  // Compare the long route with the high jump. Neither one drains the tank.
  for (const commission of [true, false]) {
    game = NA.restore(arrival);
    const net = game.network, kits = game.kits;
    for (const p of net.plants) {
      check(game.y === p.y * Y && p.reached, "Missed " + p.name);
      if (commission) {
        walk(p.x + 3 * p.dir);
        check(toggleWheel(game, p), "Unreachable wheel");
        if (p.id === 0) walk(p.hatch);
        until({}, () => p.restored, 720);
      }
      if (p.id > 0) {
        const offset = () => p.dir * (game.x / Y - p.x - 0.5);
        const takeoff = p.id === 1 ? (commission ? 9.5 : 6.26) : (commission ? 6.26 : 10);
        until({ dir: p.dir }, () => offset() > takeoff, 160);
        game.tick({ dir: p.dir, jump: true, pressed: true }, LM);
        until({ dir: p.dir, jump: true }, () => offset() > 17.5, 440);
      }
      walk(p.hatch);
      if (p.id === 2) {
        check(!useLineStation(game, "clock"), "Clock from the hatch");
        until({}, () => net.frost.punched, 840);
      }
      descend(p.end);
      if (net.plants[p.id + 1]) walk(net.plants[p.id + 1].x);
    }
    const survey = net.lastSurvey;
    check(survey?.x === 348 && !net.frost.listened, "Survey independent of the plate");
    walk(platePosition(game).x);
    check(!useLineStation(game, "plate"), "Reach the blind flange");
    until({}, () => net.frost.listened, 384);
    check(game.hp === 100 && !game.deaths && net.lastSurvey === survey &&
      net.plants.every(p => p.restored === commission) && sumpPressure(game) === 288 &&
      !net.frost.released && game.kits === kits + (commission ? 0 : 12) &&
      game.mined - before === (commission ? 28 : 29), "Route, cargo, or pressure changed");
  }
  return true;
};
