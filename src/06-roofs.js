// One dry pocket per quarter of the map. Retain the original seeded site on migration.
function placeRoofs(tiles, water, net, shift) {
  const roll = LA(net.seed ^ 0x104),
    roofs = [],
    width = tiles[0].length;
  const leads = new Set(
    net.facilities.rooms.flatMap((r) => r.leads.map((p) => p.y * width + p.x)),
  );
  for (let sector = 0; sector < 4; sector++) {
    const start = Math.floor((sector * width) / 4) + 7,
      count = Math.floor(width / 4) - 14,
      offset = roll(count),
      depth = roll(60);
    search: for (let n = 0; n < 60 * count; n++) {
      const x = start + ((offset + n) % count),
        y = t + 335 + ((depth + Math.floor(n / count)) % 60);
      let skip = false;
      for (let j = y - 4; j <= y + 1; j++)
        for (let i = x - 6; i <= x + 6; i++) {
          const index = j * width + i;
          if (
            ![OA, IV, mA].includes(tiles[j][i]) ||
            water.at(i, j) ||
            net.facilities.room(i, j) ||
            leads.has(index)
          )
            continue search;
          if (
            shift &&
            (shift.tile(i, j) !== tiles[j][i] ||
              shift.water.at(i, j) ||
              shift.explored.has(index) ||
              shift.discovered.has(index) ||
              shift.onLadder(i, j) ||
              shift.network.occupied(i, j) ||
              shift.construction.at(i, j) ||
              shift.bedAt(i, j) ||
              shift.benchAt(i, j) ||
              shift.drops.some((d) => d.x === i && d.y === j) ||
              shift.network.stops.some((d) => d.x === i && d.y === j) ||
              (Math.abs(shift.x / Y - i) < 2 && Math.abs(shift.y / Y - j) < 3))
          )
            skip = true;
        }
      if (skip) break;
      const map = shift?.tiles ?? tiles;
      for (let i = x - 5; i <= x + 5; i++) {
        map[y - 3][i] = map[y][i] = OA;
        map[y - 2][i] = map[y - 1][i] = i === x ? OA : 0;
      }
      map[y][x + 2] = map[y][x + 3] = IRON;
      roofs.push({ x, y, ticks: 0, fallen: false });
      break;
    }
  }
  return roofs;
}
function restoreRoofs(game, saved) {
  if (!game.network) return;
  if (saved === undefined) {
    const map = pQ(game.groveSeed, true),
      water = wI(map),
      net = new GM(game.groveSeed, game.collected);
    net.carve(map, water, true, false);
    game.network.roofs = placeRoofs(map, water, net, game);
    return;
  }
  if (!Array.isArray(saved) || saved.length > 4)
    throw Error("Invalid ceilings");
  const sectors = new Set();
  game.network.roofs = saved.map(({ x, y, ticks, fallen }) => {
    const sector = Math.floor((4 * x) / game.cols);
    if (
      !Number.isInteger(x) ||
      x < 6 ||
      x >= game.cols - 6 ||
      sectors.has(sector) ||
      !Number.isInteger(y) ||
      y < t + 335 ||
      y > t + 394 ||
      !Number.isInteger(ticks) ||
      ticks < 0 ||
      ticks > 180 ||
      typeof fallen !== "boolean" ||
      (fallen && ticks)
    )
      throw Error("Invalid span");
    sectors.add(sector);
    return { x, y, ticks, fallen };
  });
}
function braced(game, { x, y }) {
  return [-1, 0, 1].some((dx) => {
    const p = game.construction.at(x + dx, y - 1);
    return p?.key === "brace" && p.y === y - 1 && game.tile(x + dx, y);
  });
}
function tickRoofs(game) {
  if (!game.network || game.stage !== "done" || game.inMine) return;
  for (const roof of game.network.roofs) {
    const { x, y } = roof;
    if (roof.fallen) continue;
    if (
      braced(game, roof) ||
      [y - 1, y - 2, y].every((j) => game.tile(x, j) === OA)
    ) {
      roof.ticks = 0;
      continue;
    }
    if (++roof.ticks === 1) game.event("crack", 1, x * Y, y * Y);
    if (roof.ticks < 180) continue;
    roof.fallen = true;
    roof.ticks = 0;
    let hit = false;
    for (let i = x - 1; i <= x + 1; i++) {
      if (
        game.tile(i, y - 3) !== OA ||
        game.network.stops.some((p) => p.x === i && p.y === y - 3) ||
        game.benchAt(i, y - 4) ||
        game.bedAt(i, y - 4) ||
        game.construction.at(i, y - 4)
      )
        continue;
      let j = y - 3;
      while (
        j < y - 1 &&
        !game.tile(i, j + 1) &&
        !game.water.at(i, j + 1) &&
        !game.network.occupied(i, j + 1) &&
        !game.onLadder(i, j + 1) &&
        !game.benchAt(i, j + 1) &&
        !game.bedAt(i, j + 1) &&
        !game.construction.at(i, j + 1) &&
        !game.drops.some((d) => d.x === i && d.y === j + 1)
      ) {
        if (
          game.x + YV > i * Y &&
          game.x - YV < (i + 1) * Y &&
          game.y > (j + 1) * Y &&
          game.y - uq < (j + 2) * Y
        ) {
          hit = true;
          break;
        }
        j++;
      }
      game.tiles[y - 3][i] = 0;
      game.tiles[j][i] = RUBBLE;
      game.network.loosen(game, i, y - 4);
      if (game.dig?.x === i) game.dig = null;
    }
    if (hit) game.recordDamage(15);
    game.event("collapse", 1, x * Y, y * Y);
  }
}
