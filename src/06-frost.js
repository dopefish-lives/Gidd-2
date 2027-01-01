// The compressor moves one column at a time. Leave a beat at both ends
// of the six-second cycle for the valve turn and completion signal.
function frostColumns(plant) {
  return plant.id === 2 ? 11 : 9;
}

function frostFront(plant) {
  return Math.floor((plant.ticks * (frostColumns(plant) + 1)) / 720);
}

function frostWheelAt(game, x, y) {
  if (y < t + 2104) return;
  return game.network?.plants?.find((p) =>
    x === p.x + 3 * p.dir && (y === p.y - 1 || y === p.y - 2));
}

function nearWheel(game) {
  if (!game.grounded || game.y < (t + 2104) * Y) return;
  return game.network?.plants?.find((p) =>
    Math.abs(game.x / Y - (p.x + 3 * p.dir + 0.5)) <= 2.5 &&
    Math.abs((game.y - uq / 2) / Y - (p.y - 1)) <= 1);
}

function toggleWheel(game, plant) {
  if (!plant || plant !== nearWheel(game)) return false;
  plant.reached = true;
  plant.mode = plant.next;
  plant.next = plant.mode === "heat" ? "cold" : "heat";
  plant.ticks = 0;
  // Input precedes the movement step that clears the previous frame's events.
  game.wheelCue = plant;
  return true;
}

function iceCue(game, cue, x, y) {
  if (!game.events.some((event) => event.type === "ice"))
    game.events.push({ type: "ice", cue, x: (x + 0.5) * Y, y: (y + 0.5) * Y });
}

function thinIce(game, x, y) {
  return game.tile(x, y) === ICE && !game.tile(x, y + 1);
}

// Drilling, heat, and fracture all release the same eight units. Only
// drilling counts as mining and runs the normal cutFinished hooks.
function releaseIce(game, x, y, cue, drilled = false) {
  const index = y * game.cols + x;
  game.tiles[y][x] = 0;
  game.water.cells[index] = mB;
  game.weakIce?.delete(index);
  iceCue(game, cue, x, y);
  if (!drilled) {
    if (game.dig?.x === x && (game.dig.y === y || (game.dig.dir && game.dig.y === y + 1)))
      game.dig = null;
    game.checkFurnitureSupport(x, y);
    game.network.loosen(game, x, y - 1);
  }
}

function restoreWeakIce(game, saved) {
  if (saved === undefined) return;
  if (!game.network || !Array.isArray(saved) || saved.length > 2)
    throw Error("Invalid ice load");
  const load = new Map();
  for (const entry of saved) {
    if (!Array.isArray(entry) || entry.length !== 2)
      throw Error("Invalid ice load");
    const [index, ticks] = entry;
    if (!Number.isInteger(index) || index < 0 || index >= game.rows * game.cols ||
        load.has(index) || !Number.isInteger(ticks) || ticks < 1 || ticks >= 180)
      throw Error("Invalid ice load");
    const x = index % game.cols, y = Math.floor(index / game.cols);
    // Construction or travel can change support between simulation ticks.
    if (thinIce(game, x, y) && game.y === y * Y &&
        game.x + YV > x * Y && game.x - YV < (x + 1) * Y)
      load.set(index, ticks);
  }
  game.weakIce = load;
}

function loadIce(game) {
  const y = game.y / Y;
  let loaded;
  if (game.grounded && Number.isInteger(y) && y >= t + 2000) {
    for (let x = Math.floor((game.x - YV) / Y); x * Y < game.x + YV; x++) {
      if (!thinIce(game, x, y)) continue;
      const index = y * game.cols + x;
      const ticks = (game.weakIce?.get(index) ?? 0) + 1;
      if (ticks === 180) {
        releaseIce(game, x, y, "break");
        game.grounded = game.supported();
      } else {
        if (ticks === 45 || ticks === 135) iceCue(game, "creak", x, y);
        (loaded ??= new Map()).set(index, ticks);
      }
    }
  }
  game.weakIce = loaded;
}

function freezeColumn(game, x, top, depth) {
  for (let y = top; y < top + depth; y++) {
    if (game.tile(x, y)) return;
    if (game.water.at(x, y) !== mB) continue;
    const support = game.tile(x, y + 1);
    if ((!support && game.water.at(x, y + 1) !== mB) || support === iV ||
        (game.x + YV > x * Y && game.x - YV < (x + 1) * Y &&
          game.y > y * Y && game.y - uq < (y + 1) * Y) ||
        game.onLadder(x, y) || !game.canBuild(x, y) ||
        game.drops.some((d) => d.x === x && d.y === y))
      return;
    game.water.cells[y * game.cols + x] = 0;
    game.tiles[y][x] = ICE;
    iceCue(game, "freeze", x, y);
    return;
  }
}

function advanceFrost(game, plant, offset) {
  const x = plant.x + plant.dir * offset, y = plant.y;
  const door = offset >= 15, depth = door ? 5 : 4;
  // The return line carries the same front into the lower catch. It
  // cannot create coolant or freeze over a ladder, machine, or worker.
  if (plant.id === 1 && game.network.frost?.basin) {
    if (plant.mode === "cold") freezeColumn(game, x, y + 18, 4);
    else for (let row = y + 18; row < y + 22; row++)
      if (game.tile(x, row) === ICE) releaseIce(game, x, row, "melt");
  }
  if (plant.mode === "cold") return freezeColumn(game, x, y, depth);
  for (let row = y - (door ? 5 : 0); row < y + depth; row++)
    if (game.tile(x, row) === ICE) releaseIce(game, x, row, "melt");
}

function finishFrost(game, plant) {
  const frost = game.network.frost;
  if (plant.id === 0 && plant.mode === "cold" && plant.opened &&
      frost && !frost.collar && !game.collar) {
    frost.collar = true;
    game.events.push({ type: "icePlan", plan: "collar" });
  }
  plant.mode = null;
  plant.ticks = 0;
  iceCue(game, "ready", plant.x + plant.dir * 3, plant.y - 1);
  // A commissioned stop can be packed up for its kit only once.
  if (plant.restored) return;
  const stop = { x: plant.x - 2 * plant.dir, y: plant.y, name: plant.name };
  const blocked = !game.network.safe(game, stop) ||
    game.network.stops.some((s) => s.x === stop.x && s.y === stop.y) ||
    game.drops.some((d) => d.x === stop.x && d.y < stop.y && d.y >= stop.y - 2);
  if (!blocked) {
    game.network.stops.push(stop);
    plant.restored = true;
  }
  game.events.push({ type: "iceStop", plant, blocked });
}

function frostTick(game) {
  const plants = game.network?.plants;
  if (!plants || game.inMine || game.stage !== "done") return;
  const depth = game.y / Y - t;
  if (depth >= 2000 || game.weakIce) loadIce(game);
  const wheel = game.wheelCue;
  if (wheel) {
    iceCue(game, wheel.mode, wheel.x + wheel.dir * 3, wheel.y - 1);
    game.wheelCue = undefined;
  }
  for (const p of plants) {
    if (!p.reached && depth >= 2104) {
      const along = (game.x / Y - p.x - 0.5) * p.dir;
      const height = p.y - game.y / Y;
      if (along >= -4.5 && along <= 25.5 && height >= -4 &&
          height <= (p.id === 1 ? 12 : 9)) p.reached = true;
    }
    if (!p.mode) continue;
    const front = frostFront(p);
    if (++p.ticks === 720) finishFrost(game, p);
    else if (frostFront(p) !== front) advanceFrost(game, p, 6 + front);
  }
}
