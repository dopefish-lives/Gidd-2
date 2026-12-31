// Independent rolls keep the existing facilities, ore and water in place.
// Each fork has a dry shelf and a copper seam on the opposite wall.
function shallowForks(tiles, water, net, shift) {
  const roll = LA(net.seed ^ 0x111),
    sites = [],
    leads = new Set();
  for (const room of net.facilities.rooms)
    for (const p of room.leads) leads.add(p.y * CV + p.x);
  const avoid = new Set();
  if (shift)
    for (const p of [
      ...shift.drops,
      ...net.stops,
      ...shift.growBeds,
      ...shift.benches,
    ])
      avoid.add(p.y * CV + p.x);
  for (let band = 0; band < 8; band++) {
    const east = roll(2) ? 1 : -1,
      start = roll(44 * 18);
    search: for (let i = 0; i < 44 * 18; i++) {
      const n = (start + i) % (44 * 18),
        x = band * 60 + 8 + (n % 44),
        y = t + 36 + 20 * (band % 3) + Math.floor(n / 44);
      let skip = false;
      for (let j = y - 5; j <= y + 1; j++)
        for (let col = x - 7; col <= x + 7; col++) {
          const k = j * CV + col;
          if (
            col === DC ||
            tiles[j][col] !== mA ||
            water.at(col, j) ||
            net.facilities.room(col, j) ||
            leads.has(k)
          )
            continue search;
          if (
            shift &&
            (shift.tile(col, j) !== mA ||
              shift.explored.has(k) ||
              shift.discovered.has(k) ||
              shift.onLadder(col, j) ||
              shift.water.at(col, j) ||
              shift.construction.at(col, j) ||
              avoid.has(k) ||
              net.occupied(col, j))
          )
            skip = true;
        }
      if (skip) break;
      const target = shift?.tiles ?? tiles;
      for (let dx = -6; dx <= 6; dx++) {
        const height = Math.abs(dx) < 2 ? 4 : Math.abs(dx) < 5 ? 3 : 2;
        for (let h = 1; h <= height; h++) target[y - h][x + dx] = 0;
      }
      for (let dx = 4; dx <= 6; dx++) target[y][x + east * dx] = CA;
      target[y - 1][x + 6 * east] = target[y - 2][x + 6 * east] = CA;
      sites.push({ x, y, east });
      break;
    }
  }
  return sites;
}
function restoreForks(game, flag) {
  if (!game.network || flag === true) return;
  if (flag !== undefined) throw Error("Invalid outcrops");
  const map = pQ(game.groveSeed, true),
    water = wI(map);
  new GM(game.groveSeed, game.collected).carve(map, water, true, false);
  shallowForks(map, water, game.network, game);
}
