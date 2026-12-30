window.bell105 = {
  verify() {
    const check = (ok, message) => {
      if (!ok) throw Error(message);
    };
    let s = NA.secondDrillStart();
    const { x, y } = s.network.gallery;
    const tick = (input = { dir: 0 }) => s.tick(input, ZV);
    const reload = () => (s = NA.restore(s.serialize()));
    const original = s.mined;
    s.steelDrill = true;
    for (let dx = -5; dx <= 24; dx++) {
      for (const dy of [-8, 2])
        check(
          s.tile(x + dx, y + dy) === BELLSTONE && !s.canCut(x + dx, y + dy),
          "shell",
        );
    }
    for (let i = 0; i < 120; i++) tick({ dir: 1 });
    check(
      s.network.gallery.taps === 1 && s.mined === original,
      "continuous drilling",
    );
    for (let i = 0; i < 240; i++) tick();
    check(!s.network.gallery.taps, "timeout");
    s.steelDrill = false;
    const tap = (input, n) => {
      for (let i = 0; i < 12; i++) tick(input);
      check(
        s.network.gallery.taps === n,
        "tap " + n + " got " + s.network.gallery.taps,
      );
      tick();
    };
    tap({ dir: 1 }, 1);
    tap({ dir: 0, down: true }, 2);
    reload();
    s.arrive((x - 0.5) * Y, y);
    tap({ dir: 0, up: true }, 3);
    tap({ dir: 0, down: true }, 4);
    check(s.network.gallery.phase === "idle", "early reply");
    tick({ dir: 0, up: true });
    check(s.network.gallery.phase === "listen", "ceiling");
    const replies = [];
    for (let i = 1; i <= 96; i++) {
      tick();
      if (s.events.some((e) => e.type === "knock")) replies.push(i);
      if (i === 41) reload();
    }
    check(
      replies.join(",") === "24,68" && s.network.gallery.phase === "warning",
      "reply",
    );
    for (let i = 0; i < 180 + 19 * 3; i++) tick();
    reload();
    check(s.network.gallery.steps === 3, "dig resume");
    for (let i = 0; i < 550; i++) tick();
    check(
      s.network.gallery.quest === "hungry" && s.mined === original,
      "settle",
    );
    for (let i = 8; i < 16; i++)
      check(
        !s.tile(x + i, y - 1) &&
          !s.tile(x + i, y - 2) &&
          s.tile(x + i, y - 3) === BELLSTONE,
        "tunnel",
      );
    const broken = JSON.parse(s.serialize());
    broken.network.gallery.taps = 5;
    let invalid = false;
    try {
      NA.restore(JSON.stringify(broken));
    } catch {
      invalid = true;
    }
    check(invalid, "tap validation");
    return replies;
  },
  setup() {
    k = NA.secondDrillStart();
    k.collected.add(eq, 2);
    k.hotbar[6] = "sounding";
    gV();
    MA.draw(k, 0);
  },
  count: () => [k.amount(eq), k.tool],
  next() {
    const r = k.network.gallery;
    k.arrive((r.x - 3.5) * Y, r.y);
    MA.draw(k, 0);
  },
  room() {
    const room = k.network.facilities.rooms[0];
    for (const bin of room.bins) {
      bin.opened = true;
      bin.grid.clear();
    }
    k.tool = "remove";
    for (let x = room.x + 1; x < room.x + room.w - 1; x++) {
      const cell = { x, y: room.y - 1 };
      if (!AE(k, cell)) continue;
      k.arrive((x + 0.5) * Y, room.y);
      gV();
      MA.draw(k, 0);
      const box = MA.canvas.getBoundingClientRect();
      return [
        box.left + (((x + 0.5) * Y - MA.camX) * box.width) / MA.canvas.width,
        box.top +
          (((room.y - 0.5) * Y - MA.camY) * box.height) / MA.canvas.height,
      ];
    }
    throw Error("room");
  },
  hits: () => MA.recycling?.hits ?? 0,
  recycled: () => k.network.facilities.rooms[0].recycled,
};
