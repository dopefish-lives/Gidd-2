// One short vein per half of Glass Hollow. Prefer exposed ledges and keep
// the generator independent of earlier random streams.
function addSilver(tiles, water, net, shift) {
  const roll = LA(net.seed ^ 0x108),
    station = net.drowned;
  for (let half = 0; half < 2; half++) {
    const count = 2 + roll(2),
      left = so + 3 + half * 73,
      start = roll(68 * 120);
    search: for (let i = 0; i < 2 * 68 * 120; i++) {
      const n = (start + i) % (68 * 120),
        x = left + (n % 68),
        y = t + 480 + Math.floor(n / 68);
      if (
        station &&
        Math.abs(x - station.x) < 18 &&
        Math.abs(y - station.y) < 13
      )
        continue;
      for (let dx = 0; dx < count; dx++) {
        const col = x + dx,
          index = y * CV + col;
        if (
          tiles[y][col] !== OA ||
          water.at(col, y) ||
          (i < 68 * 120 && (tiles[y - 1][col] || tiles[y - 2][col]))
        )
          continue search;
        if (
          shift &&
          (shift.tile(col, y) !== OA ||
            shift.explored.has(index) ||
            shift.discovered.has(index) ||
            shift.water.at(col, y) ||
            shift.construction.at(col, y) ||
            shift.onLadder(col, y) ||
            shift.network.stops.some((p) => p.x === col && p.y === y))
        )
          continue search;
      }
      (shift?.tiles ?? tiles)[y].fill(SILVER, x, x + count);
      break;
    }
  }
}
function restoreSilver(game, flag) {
  if (!game.network || flag === true) return;
  if (flag !== undefined) throw Error("Invalid silver pass");
  const original = pQ(game.groveSeed, true),
    water = wI(original);
  new GM(game.groveSeed, game.collected).carve(original, water, true, false);
  addSilver(original, water, game.network, game);
}
function vibrationTargets(net) {
  const list = [];
  for (const room of net.facilities.rooms) {
    if (!room.recycled && room.bins.some((b) => b.grid.size))
      list.push({
        name: wC(room) + " " + eE[room.kind] + (room.works ? " · Hoist" : ""),
        x: room.hatch ?? room.x + Math.floor(room.w / 2),
        y: room.y - 1,
      });
  }
  const gallery = net.gallery,
    station = net.drowned;
  if (gallery && !gallery.opened)
    list.push({
      name: "The Second Drill",
      x: gallery.x + bankLeft,
      y: gallery.y - 1,
    });
  if (station && !station.opened)
    list.push({ name: "Pump 04", x: station.x, y: station.y - 1 });
  const yard = net.dispatchYard;
  if (yard && !yard.archive)
    list.push({ name: "Dispatch Yard", x: yard.x + 18, y: yard.y - 1 });
  return list;
}
function vibrationReading(origin, targets) {
  let nearest = null,
    range = Infinity;
  for (const site of targets) {
    const dx = site.x - origin.x,
      dy = site.y - origin.y,
      d = Math.hypot(dx, dy);
    if (d > 240 || d >= range) continue;
    range = d;
    const octant = (Math.round((Math.atan2(dy, dx) * 4) / Math.PI) + 8) % 8;
    nearest = {
      name: site.name,
      bars: d <= 32 ? 3 : d <= 96 ? 2 : 1,
      direction: d
        ? ["→ E", "↘ SE", "↓ S", "↙ SW", "← W", "↖ NW", "↑ N", "↗ NE"][
            octant
          ]
        : "Here",
    };
  }
  return nearest;
}
function readSensor(game) {
  if (!game.amount(SENSOR)) return "No vibration sensor";
  if (!game.network || !game.chartAvailable || !game.depth)
    return "Use underground";
  const hit = vibrationReading(Ko(game), [
    ...vibrationTargets(game.network),
    ...coreTargets(game),
  ]);
  if (!hit) return "No vibration within 240 m";
  return (
    hit.direction +
    " · " +
    "▮".repeat(hit.bars) +
    "▯".repeat(3 - hit.bars) +
    " · " +
    hit.name
  );
}
