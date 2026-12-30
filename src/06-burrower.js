// The Second Drill, before the larger sealed chamber. Coordinates are relative
// to the left edge and the floor. A separate seed stream preserves old rolls.
const bankLeft = 8,
  denColumn = 14,
  bankWidth = denColumn - bankLeft;
function placeGallery(tiles, water, network, shift) {
  const seed = network.seed;
  const roll = LA(seed ^ 0x103);
  const start = seed === 6 ? 2 : roll(142);
  const width = so - 28;
  const offset = roll(width);
  const leads = new Set(
    network.facilities.rooms.flatMap((room) =>
      room.leads.map((p) => p.y * CV + p.x),
    ),
  );
  for (let row = 0; row < 142; row++) {
    const y = t + 458 + ((start + row) % 142);
    site: for (let column = 0; column < width; column++) {
      const x = 3 + ((column + offset) % width);
      for (let j = y - 7; j <= y + 2; j++)
        for (let i = x - 1; i <= x + 22; i++) {
          const id = tiles[j][i];
          if (
            (id !== OA && id !== IV && id !== 0) ||
            water.at(i, j) ||
            network.facilities.room(i, j) ||
            leads.has(j * CV + i)
          )
            continue site;
        }
      // Never move a visited room to another location during migration.
      if (shift) {
        for (let j = y - 7; j <= y + 2; j++)
          for (let i = x - 1; i <= x + 22; i++) {
            const index = j * shift.cols + i;
            if (
              shift.tile(i, j) !== tiles[j][i] ||
              shift.water.at(i, j) ||
              shift.explored.has(index) ||
              shift.discovered.has(index) ||
              shift.onLadder(i, j) ||
              shift.construction.at(i, j) ||
              shift.bedAt(i, j) ||
              shift.benchAt(i, j) ||
              shift.network.occupied(i, j) ||
              shift.network.stops.some((p) => p.x === i && p.y === j) ||
              shift.drops.some((p) => p.x === i && p.y === j) ||
              (Math.abs(shift.x / Y - i) < 2 && Math.abs(shift.y / Y - j) < 3)
            )
              return null;
          }
      }
      const map = shift?.tiles ?? tiles;
      for (let dy = -6; dy <= 1; dy++)
        for (let dx = 0; dx < 22; dx++) {
          const rim = dy === -6 || dy >= 0 || dx === 0 || dx === 21;
          const bank = dx >= bankLeft && dx < denColumn && dy >= -3;
          map[y + dy][x + dx] = rim || bank ? OA : 0;
        }
      for (const dx of [2, 3, 6, 16, 19, 20]) map[y - 6][x + dx] = CE;
      for (const dx of [1, 2, 7, 18, 19]) map[y + 1][x + dx] = CE;
      for (const [dx, dy] of [
        [10, -1],
        [12, -2],
        [16, 0],
        [17, 0],
        [18, 1],
        [19, 0],
      ])
        map[y + dy][x + dx] = IRON;
      return {
        x,
        y,
        phase: "idle",
        ticks: 0,
        steps: 0,
        released: false,
        opened: false,
      };
    }
  }
  return null;
}
function restoreGallery(game, saved) {
  if (!game.network) return;
  if (saved === undefined) {
    const map = pQ(game.groveSeed, true),
      water = wI(map),
      net = new GM(game.groveSeed, game.collected);
    net.carve(map, water, true, false);
    game.network.gallery = placeGallery(map, water, net, game);
    return;
  }
  if (saved === null) return;
  const { x, y, phase, ticks, steps, released, opened } = saved;
  const limits = new Map([
    ["idle", 1],
    ["listen", 720],
    ["warning", 180],
    ["dig", 19],
    ["feed", 156],
    ["return", 30],
  ]);
  if (
    !Number.isInteger(x) ||
    x < 3 ||
    x + 22 >= so ||
    !Number.isInteger(y) ||
    y < t + 458 ||
    y > t + 599 ||
    !limits.has(phase) ||
    !Number.isInteger(ticks) ||
    ticks < 0 ||
    ticks >= limits.get(phase) ||
    !Number.isInteger(steps) ||
    steps < 0 ||
    steps > bankWidth ||
    (phase === "dig" && steps >= bankWidth) ||
    (phase === "return" && !steps) ||
    (phase === "feed" && steps !== bankWidth) ||
    (["idle", "listen", "warning"].includes(phase) && steps !== 0) ||
    typeof released !== "boolean" ||
    typeof opened !== "boolean" ||
    (phase !== "idle" && opened !== ["feed", "return"].includes(phase))
  )
    throw Error("Invalid burrower");
  game.network.gallery = { x, y, phase, ticks, steps, released, opened };
}
function burrowBlocked(game, col, y, returning) {
  for (const row of [y - 1, y - 2]) {
    const id = game.tile(col, row);
    if (
      (id && (returning || ![OA, IRON].includes(id))) ||
      game.onLadder(col, row) ||
      game.network.occupied(col, row) ||
      game.water.at(col, row) ||
      game.construction.at(col, row) ||
      game.bedAt(col, row) ||
      game.benchAt(col, row) ||
      game.network.stops.some((p) => p.x === col && p.y === row)
    )
      return true;
  }
  if (
    game.construction.at(col, y - 3) ||
    game.growBedAt(col, y - 3) ||
    game.benchAt(col, y - 3)
  )
    return true;
  // Ease Bosse out of the next cell, waiting if a wall prevents retreat.
  if (
    game.y > (y - 2) * Y &&
    game.y - uq < y * Y &&
    game.x + YV > col * Y &&
    game.x - YV < (col + 1) * Y
  ) {
    const next = game.x + (game.x < (col + 0.5) * Y ? -1 : 1);
    if (!game.solid(next, game.y)) game.x = next;
    return true;
  }
  return false;
}
function tickGallery(game, input) {
  const room = game.network?.gallery;
  if (!room || game.stage !== "done" || game.inMine) return;
  const { phase, x, y, steps } = room;
  if (phase === "idle" && room.opened) return;
  const near =
    Math.abs(game.x / Y - x - 11) < 16 && Math.abs(game.y / Y - y) < 8;
  const change = (next) => {
    room.phase = next;
    room.ticks = 0;
  };
  const strike =
    near &&
    game.events.some(
      (e) =>
        (e.type === "chip" || e.type === "cut") &&
        e.x >= (x + 1) * Y &&
        e.x < (x + 21) * Y &&
        e.y >= (y - 6) * Y &&
        e.y < (y + 1) * Y,
    );
  if (phase === "idle") {
    if (strike) {
      room.released = false;
      change("listen");
    }
    return;
  }
  room.ticks++;
  const col = x + denColumn - steps;
  if (phase === "listen") {
    if (!input.dir && !input.down && !input.up) room.released = true;
    if (near && (room.ticks === 24 || room.ticks === 68))
      game.event("knock", 1, col * Y, (y - 1) * Y);
    if (strike && room.released && room.ticks > 68) change("warning");
    else if (room.ticks >= 720) change("idle");
    return;
  }
  if (phase === "warning") {
    if (room.ticks >= 180) change("dig");
    return;
  }
  if (phase === "feed") {
    if (room.ticks >= 156) change("return");
    return;
  }
  const returning = phase === "return";
  const duration = returning ? 30 : 19;
  if (room.ticks < duration) return;
  const next = col + (returning ? 1 : -1);
  if (burrowBlocked(game, next, y, returning)) {
    room.ticks = duration - 1;
    return;
  }
  room.ticks = 0;
  if (returning) {
    if (!--room.steps) change("idle");
    return;
  }
  for (const row of [y - 1, y - 2]) {
    const id = game.tile(next, row);
    if (!id) continue;
    if (id === IRON) game.drops.push({ id: IRON, count: 1, x: next, y: row });
    game.tiles[row][next] = 0;
    game.network.loosen(game, next, row - 1);
  }
  if (game.dig?.x === next) game.dig = null;
  if (near) game.event("burrow", 0.75, (next + 0.5) * Y, (y - 1) * Y);
  if (++room.steps === bankWidth) {
    room.opened = true;
    change("feed");
  }
}
