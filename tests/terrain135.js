// Test response only. Exercise a fresh world and both previous connected seals.
window.testTerrain135 = function () {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  const game = NA.connected(6);
  game.skipIntro();
  const pin = secondSign(6);
  check(pin === 377 && secondSign(0) === 119 && secondSign(47) === 230, "Sign columns");
  check(game.rows === t + 2554 && game.cols === 480, "Return dimensions");
  check(game.tiles.slice(-2).every(row => row.every(tile => tile === bV)), "Open seal");

  // Compare the entire new section, including ore, room foundations, and hazards.
  for (const depth of [704, 1304]) {
    const old = JSON.parse(game.serialize());
    const floor = t + depth;
    old.ground.tiles.splice(floor, 2552 - depth);
    delete old.network.frost;
    old.water.wet = old.water.wet.filter(([index]) => index < floor * CV);
    old.network.facilities = old.network.facilities.filter(room => room.y < floor);
    const col = 23, row = floor - 8, index = row * CV + col;
    old.ground.tiles[row][col] = 0;
    old.ground.ladders.push(index);
    old.water.wet.push([index, 6]);
    const size = (floor + 2) * CV;
    const seen = new Set(), chart = new Set();
    for (let i = 0; i < size; i += 11) seen.add(i);
    for (let i = 1; i < size; i += 13) chart.add(i);
    old.ground.seen = packSurvey(seen, size);
    old.explored = packSurvey(chart, size);
    check(old.ground.seen.bits && old.explored.bits, "Missing legacy bitsets");
    const copy = NA.restore(JSON.stringify(old));
    check(copy.rows === game.rows && !copy.tile(col, row) &&
      copy.ladders.has(index) && copy.water.at(col, row) === 6, "Lost old dig " + depth);
    check(copy.explored.size === chart.size && copy.discovered.size === seen.size,
      "Fog count " + depth);
    for (const i of chart) check(copy.explored.has(i), "Moved chart tile");
    for (const i of seen) check(copy.discovered.has(i), "Moved discovery");
    for (let y = floor; y < game.rows; y++)
      for (let x = 0; x < CV; x++)
        if (game.tiles[y][x] !== copy.tiles[y][x])
          throw Error("Different return terrain at " + x + ", " + y);
  }

  // An old separate dive stores the full-size surface and its own smaller
  // chart in the same file. Only the surface receives the extension.
  const legacy = NA.companyStart();
  legacy.arrive(AA.lift.x);
  check(legacy.descend(), "No legacy dive");
  const dive = JSON.parse(legacy.serialize());
  dive.surface.tiles.splice(t + 1304, 1248);
  const count = CV * (t + 1306), covered = new Set();
  for (let i = 0; i < count; i += 10) covered.add(i);
  dive.surface.seen = packSurvey(covered, count);
  const below = NA.restore(JSON.stringify(dive));
  check(below.rows === t + 422 && below.surface.seen.bits && below.returnHome(),
    "Wrong mine extended");
  check(below.rows === game.rows && below.discovered.has(count - 10),
    "Lost surface fog");

  const cold = game.tiles[0].map((_, x) => kg(false, x, 6).cold);
  check(Math.max(...cold) - Math.min(...cold) >= 15, "Flat lower contact");
  for (let x = 0; x < CV; x++) {
    check(cold[x] >= 2000 && cold[x] <= 2020, "Lower Norrsken relief");
    game.x = (x + 0.5) * Y;
    game.y = (t + cold[x]) * Y;
    check(game.layer === 7 && descentRegion(game) === "aurora", "Lower aurora");
    game.y -= Y;
    check(game.layer === 6 && descentRegion(game) === "core", "Hot contact");
    for (let d = 1304; d < 2104; d++) {
      const tile = game.tiles[t + d][x];
      if (tile === PV || tile === Bq)
        check(cQ(game.tiles, x, t + d, 0).length >= (tile === PV ? 4 : 3),
          "Buried hazard");
      if (tile === Lq || tile === qE) check(d >= cold[x], "Cold vein in basalt");
      if (tile === rq || tile === yq || tile === DENSE_WOLFRAM)
        check(d < cold[x], "Hot vein in gneiss");
    }
  }
  game.arrive((pin - 17.5) * Y, t + 1996);
  const controls = { ...LM, damage: true };
  for (let n = 0; n < 400 && game.x < (pin + 0.5) * Y; n++)
    game.tick({ dir: 1 }, controls);
  for (let n = 0; n < 60; n++) game.tick({ dir: 0 }, controls);
  check(game.x > pin * Y && game.depth === 2000 && game.hp === 100, "Unsafe walk");
  for (let d = 2000; d < 2027; d++)
    for (let dx = 6; dx <= 13; dx++)
      check(!game.tile(pin + dx, t + d), "Blocked lower passage");
  check(game.tile(pin + 5, t + 2022) === Lq &&
    game.tile(pin + 14, t + 2022) === qE &&
    game.tile(pin + 5, t + 2023) === Bq &&
    cQ(game.tiles, pin + 5, t + 2023, 0).length === 6, "Guarded veins");
  game.arrive((pin + 9.5) * Y, t + 2027);
  game.tick({ dir: 0 }, controls);
  game.tiles[t + 2022][pin + 5] = 0;
  const saved = NA.restore(game.serialize());
  check(saved.deepestLayer === 7 && !saved.tile(pin + 5, t + 2022),
    "Lost lower layer or regenerated ore");
  return true;
};
