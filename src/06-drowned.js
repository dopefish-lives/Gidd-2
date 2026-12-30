// Floor-relative coordinates. Keep the tank independent of the mine's RNG.
const tankCapacity = 48 * mB,
  releaseVolume = 36 * mB;
function placeDrowned(map, water, net, shift) {
  const roll = LA(net.seed ^ 0x107),
    start = roll(70),
    depth = roll(92);
  search: for (let n = 0; n < 2 * 70 * 92; n++) {
    const x = so + 58 + ((start + n) % 70),
      y = t + 498 + ((depth + Math.floor(n / 70)) % 92);
    // A dense seed can lack an ore-free footprint. Preserve displaced
    // seams in the channel lining on the second pass.
    const ores = [];
    for (let j = y - 10; j <= y + 4; j++)
      for (let i = x - 14; i <= x + 12; i++) {
        const index = j * CV + i;
        const id = map[j][i];
        if (water.at(i, j)) continue search;
        if (![0, IV, OA, PV, Bq].includes(id)) {
          if (n < 70 * 92 || !Pg(id)) continue search;
          if (
            (j <= y && j >= y - 9 && i >= x - 13 && i <= x + 11) ||
            (j > y && i >= x - 7 && i <= x + 6)
          )
            ores.push(id);
          if (ores.length > 14) continue search;
        }
        if (
          shift &&
          (shift.tile(i, j) !== map[j][i] ||
            shift.water.at(i, j) ||
            shift.explored.has(index) ||
            shift.discovered.has(index) ||
            shift.onLadder(i, j) ||
            shift.construction.at(i, j) ||
            shift.bedAt(i, j) ||
            shift.benchAt(i, j) ||
            shift.network.stops.some(
              (p) => p.x === i && Math.abs(p.y - j) <= 2,
            ) ||
            shift.drops.some((p) => p.x === i && p.y === j) ||
            (Math.abs(shift.x / Y - i) < 2 && Math.abs(shift.y / Y - j) < 3))
        )
          continue search;
      }
    const tiles = shift?.tiles ?? map,
      liquid = shift?.water ?? water;
    for (let i = -13; i <= 11; i++)
      for (let j = -9; j <= 0; j++) {
        const basin = i >= -6 && i <= 5,
          sump = i >= -12 && i <= -9;
        let id = j === -9 || j === 0 || i === 11 ? OA : 0;
        if (j >= -4 && j < 0) {
          if (basin) liquid.cells[(y + j) * CV + x + i] = mB;
          else if (i === 6) id = j >= -2 ? HATCH : OA;
          else if (!sump && (i < 0 || j === -4)) id = OA;
        }
        tiles[y + j][x + i] = id;
      }
    // Leave room beneath the floor for a gravity drain.
    for (let i = -7; i <= 6; i++)
      for (let j = 1; j <= 4; j++)
        tiles[y + j][x + i] = j === 4 || i === -7 || i === 6 ? OA : 0;
    for (let i = -4; i <= 3; i++) tiles[y - 5][x + i] = iV;
    for (const i of [7, 9, 10]) tiles[y - 4][x + i] = i === 9 ? VV : HA;
    tiles[y][x + 8] = VV;
    tiles[y][x + 9] = HA;
    ores.forEach((id, i) => (tiles[y + 4][x - 7 + i] = id));
    return { x, y, opened: false };
  }
  return null;
}
function restoreDrowned(game, saved) {
  if (!game.network) return;
  if (saved === undefined) {
    const map = pQ(game.groveSeed, true),
      water = wI(map),
      net = new GM(game.groveSeed, game.collected);
    net.carve(map, water, true, false);
    game.network.drowned = placeDrowned(map, water, net, game);
    return;
  }
  if (saved !== null) {
    const { x, y, opened } = saved;
    if (
      !Number.isInteger(x) ||
      x < so + 58 ||
      x >= so + 128 ||
      !Number.isInteger(y) ||
      y < t + 498 ||
      y >= t + 590 ||
      typeof opened !== "boolean" ||
      [1, 2].some((d) => (game.tile(x + 6, y - d) === HATCH) === opened)
    )
      throw Error("Invalid pressure hatch");
  }
  game.network.drowned = saved;
}
function tankVolume(game, { x, y }) {
  let total = 0;
  for (let i = x - 6; i <= x + 5; i++)
    for (let j = y - 4; j < y; j++) total += game.water.at(i, j);
  return total;
}
function plumbing(key) {
  return ["pump", "pipe", "valve"].includes(key);
}
const pipeSteps = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];
function pumpWater(game, pump) {
  // Suction reaches four cells down. Only a terminal pipe can discharge.
  const { water, construction } = game;
  let source;
  for (let d = 1; d <= 4; d++) {
    const y = pump.y + d;
    if (game.tile(pump.x, y)) return;
    if (water.at(pump.x, y)) {
      source = y * game.cols + pump.x;
      break;
    }
  }
  if (source === undefined) return;
  const seen = new Set([pump]);
  for (const node of seen) {
    let links = 0;
    for (const [dx, dy] of pipeSteps) {
      const next = construction.at(node.x + dx, node.y + dy);
      if (!plumbing(next?.key)) continue;
      links++;
      if (!next.closed && next.key !== "pump") seen.add(next);
    }
    if (node.key !== "pipe" || links !== 1) continue;
    const x = node.x,
      y = node.y + 1;
    if (y >= game.rows - 1 || game.tile(x, y) || construction.at(x, y))
      continue;
    const outlet = y * game.cols + x;
    const amount = Math.min(2, water.cells[source], mB - water.cells[outlet]);
    if (amount > 0 && outlet !== source) {
      water.cells[source] -= amount;
      water.cells[outlet] += amount;
      return;
    }
  }
}
function tickDrowned(game) {
  for (const piece of game.construction.pieces)
    if (piece.key === "pump") pumpWater(game, piece);
  const room = game.network?.drowned;
  if (!room || room.opened || tankVolume(game, room) > releaseVolume) return;
  room.opened = true;
  game.tiles[room.y - 1][room.x + 6] = game.tiles[room.y - 2][room.x + 6] = 0;
  if (Math.abs(game.x / Y - room.x) < 18 && Math.abs(game.y / Y - room.y) < 10)
    game.event("splash", 0.8);
}
