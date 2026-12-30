// A separate seed stream keeps the original ore, cavern and facility rolls intact.
// Each rectangle includes the rim around the excavation. A migrated world must
// match the entire original patch before even one tile is changed.
function coalRun(tiles, water, seed, facilities, shift) {
  const roll = LA(seed ^ 0x434f414c);
  const shafts = [];
  const width = tiles[0].length;
  const protectedCells = new Set();
  const mark = (x, y) => protectedCells.add(y * width + x);
  for (const room of facilities.rooms)
    for (const lead of room.leads) mark(lead.x, lead.y);
  if (shift) {
    for (const drop of shift.drops) mark(drop.x, drop.y);
    for (const stop of shift.network.stops) mark(stop.x, stop.y);
    for (const bed of [...shift.growBeds, ...shift.benches]) mark(bed.x, bed.y);
  }
  function install(x, y, w, h, deep, build) {
    // Choose the same sites even if migration has to omit one of them.
    let skip = false;
    for (let j = y; j < y + h; j++)
      for (let i = x; i < x + w; i++) {
        const value = tiles[j][i],
          index = j * width + i;
        if (
          (deep ? value !== OA && value !== IV : value !== mA) ||
          water.at(i, j) ||
          facilities.room(i, j) ||
          (!deep && i === DC)
        )
          return false;
        if (
          protectedCells.has(index) ||
          (shift &&
            (shift.tile(i, j) !== value ||
              shift.explored.has(index) ||
              shift.discovered.has(index) ||
              shift.onLadder(i, j) ||
              shift.water.at(i, j) ||
              shift.construction.at(i, j) ||
              shift.bedAt(i, j) ||
              shift.benchAt(i, j) ||
              shift.network.occupied(i, j) ||
              (Math.abs(shift.x / Y - i) < 2 && Math.abs(shift.y / Y - j) < 3)))
        )
          skip = true;
      }
    build(skip);
    if (shift && !skip)
      for (let j = y; j < y + h; j++)
        for (let i = x; i < x + w; i++) shift.tiles[j][i] = tiles[j][i];
    return true;
  }
  for (let band = 0; band < 8; band++) {
    for (let attempt = 0; attempt < 1800; attempt++) {
      const x =
        band === 0 && attempt < 500 ? DA + 8 + roll(95) : 4 + roll(width - 27);
      const y = t + 32 + band * 33 + roll(28);
      if (
        install(x - 1, y - 7, 19, 10, false, (skip) => {
          for (let row = y - 4; row < y; row++) tiles[row].fill(0, x, x + 17);
          for (let row = y - 6; row < y - 4; row++)
            tiles[row].fill(0, x + 6, x + 11);
          for (const dx of [1, 2, 3, 12, 13, 14, 15])
            tiles[y + (dx % 2)][x + dx] = COAL;
          if (!skip) shafts.push({ x, y, opened: 0 });
        })
      )
        break;
    }
  }
  // The old roots continue through the Rift and into Norrsken Deep.
  for (let band = 0; band < 10; band++) {
    const count = 4 + roll(4);
    for (let attempt = 0; attempt < 600; attempt++) {
      const vertical = attempt % 2 === 1;
      const x = 3 + roll(width - 14),
        y = t + 450 + band * 15 + roll(vertical ? 7 : 12);
      if (
        install(x, y, vertical ? 4 : 9, vertical ? 9 : 4, true, () => {
          function set(i, j, id) {
            tiles[y + (vertical ? i : j)][x + (vertical ? j : i)] = id;
          }
          for (let i = 0; i < 9; i++) {
            const offset = i < 3 ? 0 : 1;
            set(i, offset, CE);
            if (i === 2 || i === 6) set(i, offset + 1, CE);
            if (i >= 1 && i <= count) set(i, offset + 2, COAL);
          }
        })
      )
        break;
    }
  }
  return shafts;
}
function restoreCoalRun(shift, saved) {
  if (!shift.network) return;
  if (saved === undefined) {
    const tiles = pQ(shift.groveSeed, true),
      water = wI(tiles);
    const original = new GM(shift.groveSeed, shift.collected);
    original.carve(tiles, water, false);
    shift.network.shafts = coalRun(
      tiles,
      water,
      shift.groveSeed,
      original.facilities,
      shift,
    );
    return;
  }
  if (!Array.isArray(saved) || saved.length > 8)
    throw Error("Invalid mineshafts");
  const shafts = [];
  for (const entry of saved) {
    const { x, y, opened } = entry ?? {};
    if (
      !Number.isInteger(x) ||
      x < 2 ||
      x + 17 >= shift.cols ||
      !Number.isInteger(y) ||
      y < t + 32 ||
      y >= t + 300 ||
      !Number.isInteger(opened) ||
      opened < 0 ||
      opened > 3 ||
      shafts.some((s) => Math.abs(s.x - x) < 19 && Math.abs(s.y - y) < 10)
    )
      throw Error("Invalid coal run");
    shafts.push({ x, y, opened });
  }
  shift.network.shafts = shafts;
}
const cartOffsets = [3, 13];
function shaftSeen(game, { x, y }) {
  return [3, 8, 13].some((dx) =>
    game.explored.has((y - 1) * game.cols + x + dx),
  );
}
function cartAt(shift, x, y) {
  if (!shift.network || shift.stage !== "done") return;
  for (const shaft of shift.network.shafts) {
    if (y !== shaft.y - 1 && y !== shaft.y - 2) continue;
    for (const [side, dx] of cartOffsets.entries()) {
      const col = shaft.x + dx;
      if (x >= col && x <= col + 1 && !shift.tile(x, y))
        return { shaft, side, col, empty: !!(shaft.opened & (1 << side)) };
    }
  }
}
