// Lay out the hoists backwards from the sign. Adjacent shifts meet on a
// walkable gallery, with no change to the ore generator's random stream.
function returnLayout(seed) {
  const roll = LA(Math.imul(seed ^ 0x135, 0x9e3779b1));
  const rooms = [];
  let hatch = secondSign(seed) - 18;
  let end = t + 1996;
  for (let id = 2; id >= 0; id--) {
    const dir = hatch < 130 ? -1 : hatch > 350 ? 1 : roll(2) ? 1 : -1;
    const center = hatch - dir * 7;
    const y = t + 1370 + id * 214 + roll(42);
    const leads = [];
    for (const side of [-1, 1]) {
      for (let d = 11; d <= 192; d++) {
        const x = center + side * d;
        if (x < 0 || x >= CV) break;
        leads.push({ x, y: y - 2, kind: "violet", dir: -side });
      }
    }
    const next = center - dir * (32 + roll(24));
    rooms.unshift({
      works: true, id, kind: ["time", "air", "cold"][id],
      x: center - 10, y, w: 21, h: 7, dir, hatch, end, leads,
      lockers: [{ x: center - 5, y }, { x: center + 5, y }],
      entry: id ? next : center - dir * 23,
    });
    end = y;
    hatch = next;
  }
  return rooms;
}

function carveReturnWorks(tiles, seed) {
  const rooms = returnLayout(seed);
  for (const room of rooms) {
    const { x, y, entry, hatch, id, dir } = room;
    const left = Math.min(x - 14, entry - 3);
    const right = Math.max(x + room.w + 13, entry + 3);
    // Keep the intact .135 approaches as the reference for save migration.
    for (let col = left; col <= right; col++) {
      const inside = col >= x && col < x + room.w;
      const roof = y - (inside ? room.h + 1 : 5);
      tiles[roof][col] = inside ? RETURN_CASE : OA;
      for (let j = roof + 1; j < y; j++) tiles[j][col] = 0;
      tiles[y][col] = inside ? RETURN_CASE : OA;
      tiles[y + 1][col] = OA;
      for (let d = 2; d <= 5; d++)
        if (tiles[y + d][col] === PV) tiles[y + d][col] = OA;
    }
    tiles[y][hatch] = RETURN_HATCH;
    if (id === 1) tiles[y][x + 10 - 16 * dir] = PV;
    if (id === 2) tiles[y - 1][x + 10 - 19 * dir - 3] = Bq;
  }
  // The straight shafts pierce the roof of the next gallery, leaving its
  // violet cable and footing intact. No ladders until the hatch is cut.
  for (const { hatch, y, end } of rooms) {
    for (let row = y + 1; row < end; row++) {
      tiles[row][hatch] = 0;
      if (row < end - (end === t + 1996 ? 10 : 4)) {
        tiles[row][hatch - 1] = OA;
        tiles[row][hatch + 1] = OA;
      }
      if (row >= end - 4)
        for (const dx of [-1, 1])
          if (tiles[row][hatch + dx] === PV) tiles[row][hatch + dx] = OA;
    }
  }
}

function deployServiceLadder(game, x, y) {
  const plant = game.network?.plants.find(p => p.hatch === x && p.y === y);
  const room = plant ?? game.network?.facilities.rooms.find(
    (r) => r.works && r.hatch === x && r.y === y,
  );
  if (!room) return;
  let row = y;
  for (; row < room.end; row++) {
    if (game.tile(x, row) || game.construction.at(x, row) ||
        game.benchAt(x, row) || game.network.occupied(x, row) ||
        game.growBedAt(x, row)) break;
    game.ladders.add(row * game.cols + x);
  }
  game.construction.warehouse.revision++;
  if (plant) game.events.push({ type: "frostHatch", length: row - y, blocked: row < room.end });
}

function returnBearing(rooms, room) {
  if (!room.bins.every((b) => b.opened && !b.grid.size)) return "";
  const next = rooms.find((r) => r.works && r.id === room.id + 1);
  if (!next) return "Last hoist · Descend to 1,996 m, then walk east.";
  return wC(next) + " " + eE[next.kind] + " · " + (next.y - t) +
    " m · " + (next.x > room.x ? "east" : "west") + " of " + wC(room);
}

function markSecondCrossing(game) {
  const net = game.network;
  if (!net || net.second || game.depth < 2000) return;
  net.second = { x: Math.floor(game.x / Y), y: t + 2000 };
}
function restoreSecondCrossing(game, marker) {
  if (!game.network || marker === undefined) return;
  if (!marker || !game.network.kilometre || !Number.isInteger(marker.x) ||
      marker.x < 0 || marker.x >= CV || marker.y !== t + 2000)
    throw Error("Invalid second kilometre");
  game.network.second = { x: marker.x, y: marker.y };
}

function returnQuest(game) {
  return game.network?.kilometre && !game.network.second &&
    (game.wolframDrill || game.lifetime.deepest >= 1300 || game.depth >= 1300);
}
