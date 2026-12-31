// The cable is a trace in the ground, not a tunnel. Both endpoints are
// inclusive, with "from" nearest the station.
function broadcastCable({ x, y, side }) {
  const edge = side === -1 ? x : x + 18;
  return { from: edge + side, to: edge + 32 * side, y: y - 2 };
}

function findBroadcastSite(game) {
  const net = game.network;
  const cols = game.cols;
  const reserved = new Set();
  function reserve(x, y, width = 1, height = 1) {
    for (let row = y; row < y + height; row++)
      for (let i = x; i < x + width; i++) reserved.add(row * cols + i);
  }
  // Keep the entire footprint of each gallery and service line, including
  // recycled LIVE-A rooms whose entries have left the active spatial index.
  for (const room of net?.facilities.rooms ?? []) {
    reserve(room.x - 1, room.y - room.h - 1, room.w + 2, room.h + 2);
    for (const lead of room.leads) reserve(lead.x, lead.y);
  }
  for (const shaft of net?.shafts ?? [])
    reserve(shaft.x - 1, shaft.y - 7, 19, 10);
  for (const stop of net?.stops ?? []) reserve(stop.x, stop.y - 2, 1, 3);
  for (const item of game.drops) reserve(item.x, item.y);
  for (const item of [...game.benches, ...game.growBeds])
    reserve(item.x, item.y - 3, 2, 4);
  reserve(Math.floor(game.x / Y) - 1, Math.floor(game.y / Y) - 3, 3, 5);

  function free(x, y, solid) {
    const tile = game.tile(x, y);
    const index = y * cols + x;
    return (
      (tile === mA || (!solid && tile === 0)) &&
      x !== DC &&
      !reserved.has(index) &&
      !game.discovered.has(index) &&
      !game.explored.has(index) &&
      !game.placedSolids.has(index) &&
      !game.water?.at(x, y) &&
      !game.onLadder(x, y) &&
      !game.construction.at(x, y)
    );
  }
  function fits(x, y, sealed) {
    for (let j = y - 9; j <= y + 1; j++)
      for (let i = x - 1; i <= x + 19; i++) {
        const inside = j >= y - 8 && j <= y && i >= x && i <= x + 18;
        if (!free(i, j, sealed || inside)) return false;
      }
    return true;
  }
  function cableFits(room, sealed) {
    const { from, to, y } = broadcastCable(room);
    if (to < 1 || to >= cols - 1) return false;
    for (let i = from; i !== to + room.side; i += room.side)
      if (!free(i, y, sealed)) return false;
    return true;
  }

  // Try the same site order after a migration. Seed 27 starts at the 89 m
  // practice junction, but a player who has reached it gets another site.
  const roll = LA(game.groveSeed ^ 0x122);
  const trial = game.groveSeed === 27;
  const row = trial ? 89 - 65 : roll(231);
  const span = cols - 22;
  const column = trial ? 87 - 2 : roll(span);
  const first = trial || roll(2) ? -1 : 1;
  // Prefer a complete dirt rim and buried cable. In a crowded world only
  // the rim and cable may cross untouched, dry air. Never carve an ore.
  for (const sealed of [true, false]) {
    for (let j = 0; j < 231; j++) {
      const y = t + 65 + ((row + j) % 231);
      for (let i = 0; i < span; i++) {
        const x = 2 + ((column + i) % span);
        if (!fits(x, y, sealed)) continue;
        for (const side of [first, -first]) {
          const room = { x, y, side, inspected: false, scrapped: false };
          if (cableFits(room, sealed)) return room;
        }
      }
    }
  }
  return null;
}

function ensureBroadcast(game) {
  if (
    game.broadcast !== undefined ||
    game.inMine ||
    game.stage !== "done" ||
    game.scenery.collapse !== collapseLength
  )
    return;
  // A fully worked-out save can have no safe site. Avoid searching every
  // frame in that case, and let the next load try again.
  const room = (game.broadcast = findBroadcastSite(game));
  if (room)
    for (let y = room.y - 8; y < room.y; y++)
      game.tiles[y].fill(0, room.x, room.x + 19);
}

function restoreBroadcast(game, saved) {
  if (saved === undefined) return ensureBroadcast(game);
  if (
    !saved ||
    game.scenery.collapse !== collapseLength ||
    game.stage !== "done" ||
    !Number.isInteger(saved.x) ||
    !Number.isInteger(saved.y) ||
    saved.x < 2 ||
    saved.x + 18 >= CV - 2 ||
    saved.y < t + 65 ||
    saved.y > t + 295 ||
    (saved.side !== -1 && saved.side !== 1) ||
    typeof saved.inspected !== "boolean" ||
    typeof saved.scrapped !== "boolean" ||
    (saved.scrapped && !saved.inspected)
  )
    throw Error("Invalid broadcast station");
  const { to } = broadcastCable(saved);
  if (to < 1 || to >= CV - 1) throw Error("Invalid broadcast cable");
  const { x, y, side, inspected, scrapped, channel } = saved;
  if (channel !== undefined && (!inspected || !receiverChannel(channel)))
    throw Error("Invalid broadcast channel");
  const departure = saved.departure;
  if (departure !== undefined &&
      (channel !== 18 || !Number.isFinite(departure) || departure < 0 || departure > game.clock))
    throw Error("Invalid train departure");
  // The desk protects its own footing. The wings and approach can be
  // excavated, flooded or built over. A separate mine is only temporary.
  const map = game.surface?.tiles ?? game.tiles;
  if (!scrapped)
    for (let i = x + 3; i <= x + 15; i++) {
      if (map[y][i] !== mA) throw Error("Invalid broadcast floor");
      for (let j = y - 7; j < y; j++)
        if (map[j][i] !== 0) throw Error("Blocked broadcast receiver");
    }
  game.broadcast = { x, y, side, inspected, scrapped };
  if (channel !== undefined) game.broadcast.channel = channel;
  // An older shift already tuned to Åsby gets its first train on load.
  if (channel === 18) game.broadcast.departure = departure ?? game.clock;
}
