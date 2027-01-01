window.testStreambed136 = function () {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }

  const run = streambedStart(), { x, y } = run.network.streambed;
  check(run.groveSeed === 7 && run.depth === 37 && run.levels.drill === 0 &&
    !run.copperDrill && !run.amount(CA), "Wrong stock drill fixture");
  const start = run.serialize();
  let ticks = 0, strikes = 0, cuts = 0;
  while (run.amount(CA) < 7 && ticks < 1900) {
    run.tick({ dir: 1 }, LM);
    ticks++;
    for (const event of run.events) {
      if (event.type === "chip" || event.type === "cut") strikes++;
      if (event.type === "cut") cuts++;
    }
  }
  // The same .136 face layout took 1,765 ticks before the .137 motor change.
  check(ticks === 1121 && cuts === 5 && strikes === 40 && run.amount(CA) === 7,
    "Copper route " + [ticks, cuts, strikes, run.amount(CA)].join("/"));
  check(!run.network.fossil && !run.amount(HA), "Crossed rewards");
  const spent = NA.restore(run.serialize());
  for (let dx = 1; dx <= 5; dx++)
    check(!spent.tile(x + dx, y - 1) && !spent.tile(x + dx, y - 2), "Copper returned");

  const west = NA.restore(start), col = x - 4;
  check(west.tile(col, y - 1) === iE && !west.tile(col, y), "Missing fossil");
  for (let i = 0; i < 300 && !west.network.fossil; i++) west.tick({ dir: -1 }, LM);
  for (let i = 0; i < 46; i++) west.tick({ dir: -1 }, LM);
  check(west.network.fossil && west.network.loose.size, "No release");
  const fall = NA.restore(west.serialize());
  for (let i = 0; i < 90; i++) fall.tick({ dir: 0 }, LM);
  for (let h = 1; h <= 6; h++) check(!fall.tile(col, y - h), "Hanging gravel");
  check([AV, AV, JV, AV].every((id, i) => fall.tile(col, y + i) === id),
    "Wrong gravel order after reload");
  for (let i = 0; i < 1700 && fall.amount(HA) < 3; i++) fall.tick({ dir: -1 }, LM);
  check(fall.amount(HA) === 3 && !fall.amount(CA) && fall.hp === 100, "Gold shelf");

  // The documented nine-Dirt shortcut is still possible without releasing the bed.
  const path = NA.restore(start);
  for (let dx = 1; dx <= 3; dx++)
    for (let h = 1; h <= dx + 1; h++) {
      check(!path.fillError("dirt", x - dx, y - h), "Stair obstructed");
      path.installFill("dirt", x - dx, y - h);
    }
  for (let i = 0; i < 360; i++) {
    const pressed = path.grounded && path.y > (y - 6) * Y && path.x > (x - 3) * Y;
    path.tick({ dir: path.x > (x - 6.5) * Y ? -1 : 0, jump: true, pressed }, LM);
  }
  check(!path.dirt && !path.network.fossil && path.tile(col, y - 1) === iE &&
    path.y === (y - 2) * Y && path.tile(Math.floor(path.x / Y), y - 1) === HA,
    "Lost nine-Dirt route");

  // Simulate an older connected save on the original plain Dirt footprint.
  const old = NA.connected(7);
  old.skipIntro();
  const data = JSON.parse(old.serialize());
  delete data.streambed;
  for (let row = y - 8; row <= y + 3; row++)
    for (let dx = -8; dx <= 7; dx++)
      if (row >= y - (dx >= 1 ? 2 : dx < -6 ? 4 : 8) &&
        row <= y + (dx === -4 ? 3 : 0)) data.ground.tiles[row][x + dx] = mA;
  const clean = NA.restore(JSON.stringify(data));
  check(clean.tile(col, y - 1) === iE && clean.tile(x + 1, y - 1) === CA,
    "Pristine bank skipped");
  data.ground.tiles[y - 1][x + 1] = 0;
  const dug = NA.restore(JSON.stringify(data));
  check(!dug.tile(x + 1, y - 1) && dug.tile(col, y - 1) === mA &&
    JSON.parse(dug.serialize()).streambed === true, "Old dig disturbed");
  return true;
};
