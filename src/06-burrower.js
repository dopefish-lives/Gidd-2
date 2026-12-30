// Room for Two. Retain the six-column layout in existing .103 shifts. Coordinates are relative
// to the left edge and the floor. A separate seed stream preserves old rolls.
const bankLeft = 8,
  denColumn = 16;
function placeGallery(tiles, water, network, shift) {
  const seed = network.seed;
  const roll = LA(seed ^ 0x103);
  const start = seed === 6 ? 2 : roll(142);
  const width = so - 36;
  const offset = roll(width);
  const leads = new Set(
    network.facilities.rooms.flatMap((room) =>
      room.leads.map((p) => p.y * CV + p.x),
    ),
  );
  for (let row = 0; row < 142; row++) {
    const y = t + 458 + ((start + row) % 142);
    site: for (let column = 0; column < width; column++) {
      const x = 8 + ((column + offset) % width);
      for (let j = y - 9; j <= y + 3; j++)
        for (let i = x - 6; i <= x + 25; i++) {
          const id = tiles[j][i];
          if (
            (i >= x - 5 &&
              i <= x + 24 &&
              j >= y - 8 &&
              j <= y + 2 &&
              id !== OA &&
              id !== IV &&
              id !== PV &&
              id !== Bq &&
              id !== 0) ||
            water.at(i, j) ||
            network.facilities.room(i, j) ||
            leads.has(j * CV + i)
          )
            continue site;
        }
      // Never move a visited room to another location during migration.
      if (shift) {
        for (let j = y - 9; j <= y + 3; j++)
          for (let i = x - 6; i <= x + 25; i++) {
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
      // A low western throat gives access from the mine and a reachable ceiling.
      for (let dy = -8; dy <= 2; dy++)
        for (let dx = -5; dx <= 24; dx++) {
          const rim = dy === -8 || dy === 2 || dx === 24 || dx === -5;
          const bank = dx >= bankLeft && dx < denColumn;
          const throat = dx <= 0 && dy < -2;
          const entrance = dx === -5 && (dy === -2 || dy === -1);
          map[y + dy][x + dx] = entrance
            ? 0
            : rim || bank || throat || (dy === 0 && dx < bankLeft)
              ? BELLSTONE
              : dy >= 0
                ? OA
                : 0;
        }
      for (const dx of [2, 3, 6, 16, 19, 20]) map[y - 7][x + dx] = CE;
      for (const dx of [1, 2, 7, 18, 19]) map[y + 1][x + dx] = CE;
      for (const [dx, dy] of [
        [10, -1],
        [12, -2],
        [16, 0],
        [17, 0],
        [18, 0],
        [19, 0],
        [20, 0],
        [18, 1],
      ])
        map[y + dy][x + dx] = IRON;
      map[y + 1][x + 17] = map[y + 1][x + 19] = HA;
      return {
        bell: true,
        taps: 0,
        gap: 0,
        width: 8,
        floor: y,
        fall: 0,
        quest: "none",
        x,
        y,
        phase: "idle",
        ticks: 0,
        steps: 0,
        released: true,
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
  const {
    bell = false,
    taps = 0,
    gap = 0,
    width = 6,
    floor = y,
    fall = 0,
    quest = opened && phase === "idle" ? "hungry" : "none",
  } = saved;
  const limits = new Map([
    ["idle", 1],
    ["listen", 720],
    ["warning", 180],
    ["dig", 19],
    ["feed", 156],
    ["return", 30],
  ]);
  if (
    typeof bell !== "boolean" ||
    !Number.isInteger(taps) ||
    taps < 0 ||
    taps > 4 ||
    !Number.isInteger(gap) ||
    gap < 0 ||
    gap >= 240 ||
    (taps && (!bell || phase !== "idle" || opened)) ||
    (!taps && gap !== 0) ||
    (bell &&
      (width !== 8 ||
        x < 8 ||
        x + 25 >= so ||
        (phase === "listen" && ticks >= 96))) ||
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
    ![6, 8].includes(width) ||
    steps > width ||
    !Number.isInteger(floor) ||
    floor < y ||
    floor >= game.rows ||
    !Number.isInteger(fall) ||
    fall < 0 ||
    fall >= 10 ||
    !["none", "hungry", "fed", "nest", "home"].includes(quest) ||
    (quest !== "none") !== (opened && phase === "idle") ||
    (phase === "dig" && steps >= width) ||
    (phase === "return" && !steps) ||
    (phase === "feed" && steps !== width) ||
    (["idle", "listen", "warning"].includes(phase) && steps !== 0) ||
    typeof released !== "boolean" ||
    typeof opened !== "boolean" ||
    (phase !== "idle" && opened !== ["feed", "return"].includes(phase))
  )
    throw Error("Invalid burrower");
  game.network.gallery = {
    bell,
    taps,
    gap,
    width,
    floor,
    fall,
    quest,
    x,
    y,
    phase,
    ticks,
    steps,
    released,
    opened,
  };
}
function burrowBlocked(game, col, y, returning) {
  for (const row of [y - 1, y - 2]) {
    const id = game.tile(col, row);
    if (
      (id && (returning || ![OA, IRON, BELLSTONE].includes(id))) ||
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
  if (room.quest === "home") return;
  const { phase, x, y, steps, width } = room;
  const col = x + bankLeft + width - steps;
  // The body occupies two columns. A single supported foot is enough.
  if (
    room.floor < game.rows - 1 &&
    [col, col + 1].every(
      (i) =>
        !game.tile(i, room.floor) &&
        !game.construction.at(i, room.floor) &&
        !game.network.occupied(i, room.floor) &&
        !game.benchAt(i, room.floor) &&
        !game.bedAt(i, room.floor) &&
        !game.onLadder(i, room.floor),
    )
  ) {
    if (++room.fall === 10) {
      room.floor++;
      room.fall = 0;
    }
    return;
  }
  room.fall = 0;
  if (phase === "idle" && room.opened) return;
  const near =
    Math.abs(game.x / Y - x - 10) < 17 && Math.abs(game.y / Y - y) < 8;
  const change = (next) => {
    room.phase = next;
    room.ticks = 0;
  };
  if (room.bell && (phase === "idle" || phase === "listen")) {
    if (phase === "listen") {
      room.ticks++;
      if (near && (room.ticks === 24 || room.ticks === 68))
        game.event("knock", 1, col * Y, (y - 1) * Y);
      if (room.ticks === 96) change("warning");
      return;
    }
    if (!input.dir && !input.down && !input.up) room.released = true;
    if (room.taps && (!near || ++room.gap >= 240)) room.taps = room.gap = 0;
    const hit =
      game.bellContact ??
      game.events.find(
        (e) =>
          (e.type === "chip" || e.type === "cut") &&
          e.x >= (x - 5) * Y &&
          e.x < (x + 25) * Y &&
          e.y >= (y - 8) * Y &&
          e.y < (y + 1) * Y &&
          game.x / Y >= x - 5 &&
          game.x / Y < x + 24 &&
          game.y / Y <= y &&
          game.y / Y > y - 8,
      );
    if (!hit || !room.released) return;
    room.released = false;
    if (game.bellContact)
      game.events.push({ type: "chip", force: 0.6, ...hit });
    room.gap = 0;
    if (++room.taps === 5) {
      room.taps = 0;
      change("listen");
    }
    return;
  }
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
  if (burrowBlocked(game, returning ? next + 1 : next, room.floor, returning)) {
    room.ticks = duration - 1;
    return;
  }
  room.ticks = 0;
  if (returning) {
    if (!--room.steps) {
      change("idle");
      room.quest = "hungry";
    }
    return;
  }
  for (const row of [room.floor - 1, room.floor - 2]) {
    const id = game.tile(next, row);
    if (!id) continue;
    if (id === IRON) game.drops.push({ id: IRON, count: 1, x: next, y: row });
    game.tiles[row][next] = 0;
    game.network.loosen(game, next, row - 1);
  }
  if (game.dig?.x === next) game.dig = null;
  if (near) game.event("burrow", 0.75, (next + 0.5) * Y, (y - 1) * Y);
  if (++room.steps === width) {
    room.opened = true;
    change("feed");
  }
}
function animalAt(game, x, y) {
  const room = game.network?.gallery;
  if (!room || game.inMine || room.quest === "home") return false;
  const left = room.x + bankLeft + room.width - room.steps;
  return x >= left && x <= left + 1 && y >= room.floor - 2 && y < room.floor;
}
function animalNear(game) {
  const r = game.network?.gallery;
  return (
    r &&
    !game.inMine &&
    r.quest !== "home" &&
    Math.hypot(
      game.x / Y - r.x - bankLeft - r.width - 1 + r.steps,
      game.y / Y - r.floor,
    ) <= 3
  );
}
function visitAnimal(game) {
  const r = game.network?.gallery;
  if (!animalNear(game) || game.tool !== "hand" || r.quest === "none") return;
  if (r.quest === "hungry") {
    if (!game.amount(Aq)) return "Room for Two · Bring a tomato.";
    game.collected.set(Aq, game.amount(Aq) - 1);
    r.quest = "fed";
    return "Room for Two · Build a nest in the Stuga.";
  }
  if (r.quest === "fed") return "Nest · 2 planks and 2 biomass at the cabin.";
  r.quest = "home";
  return "Room for Two · See you at home.";
}
function buildNest(game) {
  const r = game.network?.gallery;
  if (
    game.site !== "quarters" ||
    r?.quest !== "fed" ||
    game.amount(jV) < 2 ||
    game.amount(oA) < 2
  )
    return false;
  for (const id of [jV, oA]) game.collected.set(id, game.amount(id) - 2);
  r.quest = "nest";
  return true;
}
