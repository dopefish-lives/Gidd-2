// Test hooks are appended only to offline responses.
window.gallery103 = {
  practice: () => NA.secondDrillStart().serialize(),
  state: () => k.network.gallery,
  verify() {
    const check = (ok, message) => {
      if (!ok) throw Error(message);
    };
    const start = NA.secondDrillStart();
    const { x, y } = start.network.gallery;
    check(
      start.zone === "ridge" &&
        start.depth >= 458 &&
        start.depth <= 470 &&
        start.copperDrill &&
        !start.steelDrill,
      "seed 6 practice",
    );
    const tick = (s, dir = 0) => s.tick({ dir }, ZV);
    const times = (s, n) => {
      for (let i = 0; i < n; i++) tick(s);
    };
    const until = (s, phase, dir = 0) => {
      for (let i = 0; i < 600; i++) {
        if (s.network.gallery.phase === phase) return;
        tick(s, dir);
      }
      throw Error("missing " + phase);
    };
    const reload = (s) => NA.restore(s.serialize());
    // Actually jump across the unsealed top, without mining.
    const bypass = reload(start);
    for (let i = 0; i < 170 && bypass.x / Y < x + 15; i++)
      bypass.tick({ dir: 1, jump: i < 55, pressed: i === 0 }, ZV);
    check(
      bypass.x / Y >= x + 15 &&
        !bypass.network.gallery.opened &&
        bypass.mined === start.mined,
      "jump bypass " + (bypass.x / Y - x) + " " + (bypass.y / Y - y),
    );
    const held = reload(start);
    until(held, "listen", 1);
    for (let i = 0; i < 100; i++) tick(held, 1);
    check(held.network.gallery.phase === "listen", "one continuous burst");
    let s = reload(start);
    until(s, "listen", 1);
    const knocks = [];
    for (let i = 1; i <= 95; i++) {
      tick(s);
      if (s.events.some((e) => e.type === "knock")) knocks.push(i);
      if (i === 41) s = reload(s);
    }
    check(knocks.join(",") === "24,68", "two replies across reload");
    until(s, "warning", 1);
    const mined = s.mined,
      blocks = s.lifetime.blocks;
    times(s, 179);
    check(s.network.gallery.phase === "warning", "warning too short");
    times(s, 1 + 18);
    check(
      s.network.gallery.phase === "dig" && s.network.gallery.steps === 0,
      "dig timing",
    );
    times(s, 1 + 19 + 8);
    s = reload(s);
    const saved = s.network.gallery;
    check(
      saved.steps === 2 && saved.ticks === 8 && s.drops.length === 1,
      "dig resume",
    );
    const blocked = reload(s),
      col = x + 11;
    blocked.tiles[y - 1][col] = mA;
    times(blocked, 50);
    check(
      blocked.tile(col, y - 1) === mA && blocked.network.gallery.steps === 2,
      "placed dirt",
    );
    blocked.tiles[y - 1][col] = blocked.tiles[y - 2][col] = 0;
    blocked.ladders.add((y - 1) * blocked.cols + col);
    times(blocked, 30);
    check(
      blocked.network.gallery.steps === 2 && blocked.onLadder(col, y - 1),
      "ladder",
    );
    blocked.ladders.clear();
    blocked.arrive((col + 0.5) * Y, y);
    const before = blocked.x;
    times(blocked, 1);
    check(
      blocked.x !== before &&
        blocked.network.gallery.steps === 2 &&
        blocked.hp === 100,
      "gentle push",
    );
    times(s, 4 * 19 - 8);
    check(
      saved.phase === "feed" && saved.opened && s.drops.length === 2,
      "shortcut and loose iron",
    );
    for (let dx = 8; dx < 14; dx++)
      check(
        !s.tile(x + dx, y - 1) &&
          !s.tile(x + dx, y - 2) &&
          s.tile(x + dx, y - 3),
        "bank geometry",
      );
    times(s, 155);
    check(saved.phase === "feed", "feed timing");
    times(s, 1 + 30);
    check(saved.phase === "return" && saved.steps === 5, "return timing");
    s = reload(s);
    times(s, 150);
    check(
      s.network.gallery.phase === "idle" &&
        s.network.gallery.opened &&
        s.mined === mined &&
        s.lifetime.blocks === blocks,
      "no mining credit",
    );
    check(
      s.drops.every((d) => d.id === IRON) && s.drops.length === 2,
      "no duplicate iron",
    );
    s.arrive((x + 10.5) * Y, y);
    times(s, 3);
    check(s.amount(IRON) >= 1, "collect ore");
    const raw = JSON.parse(start.serialize());
    raw.network.gallery.steps = 20;
    let refused = false;
    try {
      NA.restore(JSON.stringify(raw));
    } catch {
      refused = true;
    }
    check(refused, "invalid steps");
    return knocks;
  },
  worlds() {
    return [0, 1, 6, 7, 17, 100, 4294967295].map((seed) => {
      const s = NA.connected(seed);
      const { x, y } = s.network.gallery;
      if (Bw(x + 21) !== "ridge" || y < t + 458 || y > t + 599)
        throw Error("wrong zone");
      for (let i = x; i < x + 22; i++)
        for (let j = y - 6; j <= y + 1; j++)
          if (s.water.at(i, j) || s.network.facilities.room(i, j))
            throw Error("wet or occupied");
      return y - t;
    });
  },
  migrate() {
    const s = NA.connected(6);
    s.skipIntro();
    const { x, y } = s.network.gallery;
    const raw = JSON.parse(s.serialize());
    const tiles = pQ(6, true);
    new GM(6, s.collected).carve(tiles, wI(tiles), true, false);
    raw.ground.tiles = tiles;
    delete raw.network.gallery;
    const fresh = NA.restore(JSON.stringify(raw));
    if (fresh.network.gallery?.x !== x || fresh.tile(x + 10, y - 1) !== IRON)
      throw Error("unvisited gallery missing");
    raw.explored.push((y - 1) * s.cols + x + 7);
    const visited = NA.restore(JSON.stringify(raw));
    if (
      visited.network.gallery ||
      visited.tile(x + 10, y - 1) !== tiles[y - 1][x + 10]
    )
      throw Error("visited terrain changed");
    raw.explored.pop();
    tiles[y - 1][x + 9] = zV;
    const built = NA.restore(JSON.stringify(raw));
    if (built.network.gallery || built.tile(x + 9, y - 1) !== zV)
      throw Error("edited terrain changed");
  },
};
