// The shaft below the grate feeds a second 9 × 4 tank. The dry side
// climbs two steps to a landing eight blocks below the service parcel.
function addSump(tiles, seed, game) {
  const p = refrigerationLayout(seed)[1];
  const changes = new Map();
  function set(i, j, tile) {
    changes.set((p.y + j) * CV + p.x + i * p.dir, tile);
  }
  for (let i = -4; i <= 15; i++) {
    const floor = i >= 6 ? 22 : i === 5 ? 18 : i === 4 ? 17 : 16;
    for (let j = 5; j <= 22; j++)
      set(i, j, i === -4 || i === 15 || j === 5 || j >= floor ? OA : 0);
  }
  set(10, 4, Lq);
  set(10, 5, FROST_CASING);
  // Check adjacent emitters as part of the footprint. A new wall must
  // not bury an arc or change a neighbouring cut on an old shift.
  const original = game ? [] : tiles;
  if (game) extendRefrigeration(original, seed);
  const west = p.x + (p.dir === 1 ? -4 : -15);
  for (let y = p.y + 5; y <= p.y + 22; y++)
    for (let x = west - 6; x < west; x++)
      if (original[y][x] === Bq) changes.set(y * CV + x, OA);
  if (game && !frostFootprintClear(game, original, changes.keys())) return false;
  for (const [index, tile] of changes)
    tiles[Math.floor(index / CV)][index % CV] = tile;
  return true;
}

function parcelPosition(game) {
  const p = game.network?.plants?.[1];
  if (!p || !game.network.frost) return;
  return game.network.frost.basin
    ? { x: p.x - p.dir, y: p.y + 8 }
    : { x: p.x + 19 * p.dir, y: p.y - 5 };
}

// Use the bucket's connected-water test for the last thin films. A pair
// of isolated puddles cannot hold the latch closed just by adding up to 8.
function sumpPressure(game) {
  const p = game.network.plants[1];
  let units = 0;
  for (let i = 6; i <= 14; i++)
    for (let j = 0; j < 4; j++) {
      const x = p.x + i * p.dir, y = p.y + j;
      const wet = game.water.at(x, y);
      if (game.tile(x, y) === ICE) units += mB;
      else if (wet === mB || (wet && game.water.scoopPlan(x, y))) units += wet;
    }
  return units;
}

// A flat trough strands a staircase of 4, 3, 2, and 1 units on each
// side. Give the open grate a slight pitch on ordinary water steps.
// Gravity still has to take every unit through the actual shaft.
function pitchGrate(game, p) {
  const centre = p.x + 10 * p.dir, row = p.y + 3;
  if (game.tile(centre, row + 1) || game.tile(centre, row + 2)) return;
  const water = game.water.cells;
  for (const dir of [-1, 1])
    for (let i = 1; i <= 4; i++) {
      const x = centre + dir * i, index = row * CV + x;
      if (water[index] > water[index - dir] && !game.tile(x - dir, row)) {
        water[index]--;
        water[index - dir]++;
      }
    }
}

function sumpTick(game) {
  const frost = game.network?.frost;
  if (!frost || game.inMine || game.stage !== "done") return;
  const p = game.network.plants[1];
  if (frost.basin && !game.waterTick) pitchGrate(game, p);
  if (p.restored && !frost.released && !sumpPressure(game)) {
    frost.released = true;
    game.events.push({ type: "parcelRelease" });
  }
}
