// Coordinates increase in the direction of travel until converted to columns.
// The two lips are outside the measured gap. All depths start at deck level.
const freightLoads = [
  { width: 11, depth: 9, item: _V, amount: 12, label: "12 ladder kits" },
  { width: 14, depth: 12, item: eq, amount: 4, label: "4 seismic charges" },
  { width: 16, depth: 15, item: vV, amount: 2, label: "2 checkpoint kits" },
];

function freightSpan(room) {
  const { id, dir, y } = room;
  const { width, depth } = freightLoads[id];
  const far = room.x + 10 - 11 * dir;
  const near = far - (width + 1) * dir;
  const count = id === 0 ? 3 : 4;
  const pier = Math.min(near, far) + 1 + (width - count) / 2;
  return { id, dir, near, far, y, width, depth, pier, count, opened: false };
}

function freightCase(tile) {
  return tile >= FREIGHT_CASE && tile < FREIGHT_CASE + freightLoads.length;
}

function freightCut(tiles, span) {
  const { id, near, far, dir, y, width, depth, pier, count } = span;
  const left = Math.min(near, far);
  // D-01 needs a dry run-up. Later stops must leave the incoming shaft open.
  const approach = id === 0 ? 9 : 3;
  for (let d = -approach; d <= width + 1; d++) {
    const x = near + d * dir;
    const bank = d <= 0 || d > width;
    for (let dy = -11; dy <= depth + 1; dy++) {
      const wall = bank && dy >= 0;
      tiles[y + dy][x] = dy === -11 || dy >= depth || wall ? OA : 0;
    }
    // Don't seal an upward jet against the floor or roof.
    for (let dy = depth + 2; dy < depth + 6; dy++)
      if (tiles[y + dy][x] === PV) tiles[y + dy][x] = OA;
  }

  // A short piece of the old line still hangs between the two breaks.
  tiles[y + 1].fill(RETURN_CASE, pier, pier + count);
  if (id === 1) tiles[y + 1][pier + 1] = PV;
  // Arc nodes always project east. On a westbound approach, set the
  // emitter just beyond the case ledge so the steel drill can reach it.
  if (id === 2) tiles[y + 3][left + (dir < 0 ? 4 : 0)] = Bq;
  for (const lip of [near, far]) {
    tiles[y][lip] = RETURN_CASE;
    tiles[y + 1][lip] = RETURN_CASE;
  }
  // Standing on this ledge gives a two-tile lateral cut into the case.
  // Leave the upper cell empty so the casing doesn't set the hit count.
  for (let i = 0; i <= 3; i++) tiles[y + 5][far - dir * i] = RETURN_CASE;
  tiles[y + 2][far] = RETURN_CASE;
  tiles[y + 3][far] = 0;
  tiles[y + 4][far] = FREIGHT_CASE + id;

  // The recorded lower seam is repeated at each stop. Keep the route dry
  // and leave natural rock between the ore and the underside of the deck.
  const ore = [rq, yq, DENSE_WOLFRAM, DENSE_WOLFRAM, DENSE_WOLFRAM, yq, rq];
  const start = 1 + Math.floor((width - ore.length) / 2);
  for (let i = 0; i < ore.length; i++)
    tiles[y + depth][near + dir * (start + i)] = ore[i];
}

function installFreightLines(tiles, net) {
  net.crossings = [];
  for (const room of net.facilities.rooms) {
    if (!room.works) continue;
    const span = freightSpan(room);
    freightCut(tiles, span);
    net.crossings.push(span);
  }
}

function openFreightCase(game, x, y, tile) {
  const span = game.network?.crossings.find(c =>
    c.id === tile - FREIGHT_CASE && c.far === x && c.y + 4 === y);
  if (!span || span.opened) return;
  span.opened = true;
  const { item, amount } = freightLoads[span.id];
  const packed = game.collected.add(item, amount);
  // A whole kit stack fits in one ground drop. It can be picked up later.
  if (packed < amount)
    game.drops.push({ id: item, count: amount - packed, x, y });
  game.events.push({ type: "freightCase", id: span.id, overflow: amount - packed });
}

function freightSeen(game, span) {
  return span.opened || game.discovered.has((span.y + 4) * game.cols + span.far) ||
    game.explored.has((span.y + 4) * game.cols + span.far);
}

// Compare with .135 before replacing a whole span. Never reroll, partly
// install a crossing, or overwrite work on a previously visited approach.
function untouchedFreightSite(game, original, span) {
  const { near, far, dir, id, y, depth } = span;
  const start = near - dir * (id === 0 ? 9 : 3);
  const x0 = Math.min(start, far), x1 = Math.max(start, far);
  const top = y - 11, bottom = y + depth + 5;
  const inside = p => p.x >= x0 && p.x <= x1 && p.y >= top && p.y <= bottom;
  if (game.drops.some(inside) || game.network.stops.some(inside)) return false;
  for (let row = top; row <= bottom; row++)
    for (let x = x0; x <= x1; x++) {
      const index = row * game.cols + x;
      if (game.tile(x, row) !== original[row][x] || game.explored.has(index) ||
          game.discovered.has(index) || game.placedSolids.has(index) ||
          game.water.at(x, row) || game.onLadder(x, row) ||
          game.construction.at(x, row) || game.construction.walls.has(index) ||
          game.network.occupied(x, row) || game.benchAt(x, row) ||
          game.growBedAt(x, row) ||
          (Math.abs(game.x / Y - x) < 2 && Math.abs(game.y / Y - row) < 3))
        return false;
    }
  return true;
}

function restoreFreightLines(game, records, newDepths) {
  const net = game.network;
  if (!net) return;
  if (newDepths) return installFreightLines(game.tiles, net);
  const spans = net.facilities.rooms.filter(r => r.works).map(freightSpan);
  if (records === undefined) {
    // A legacy shift cannot already have a stranded case. Reject a partial
    // export here, before replacing the player's last good save.
    if (spans.some(c => freightCase(game.tile(c.far, c.y + 4))))
      throw Error("Inconsistent freight case");
    const original = [];
    extendReturn(original, game.groveSeed);
    net.crossings = spans.filter(c => untouchedFreightSite(game, original, c));
    for (const span of net.crossings) freightCut(game.tiles, span);
    return;
  }
  if (!Array.isArray(records) || records.length > spans.length)
    throw Error("Invalid freight crossings");
  let previous = -1;
  for (const r of records) {
    if (!r || !Number.isInteger(r.id) || r.id <= previous || !spans[r.id] ||
        typeof r.opened !== "boolean") throw Error("Invalid freight case");
    previous = r.id;
    net.crossings.push({ ...spans[r.id], opened: r.opened });
  }
  // An absent record represents an older, preserved approach. A recovered
  // case can have new construction in its place, but never a second case.
  for (const c of spans) {
    const tile = game.tile(c.far, c.y + 4);
    const record = net.crossings.find(r => r.id === c.id);
    if (record && !record.opened ? tile !== FREIGHT_CASE + c.id : freightCase(tile))
      throw Error("Inconsistent freight case");
  }
}
