// Test response only. Observe the actual lift, monitor bank and salvage pointer.
window.receiver122 = {
  stopped: () => k.vx === 0,
  state() {
    const room = k.broadcast;
    return {
      hand: k.tool === "hand",
      east: k.x / Y - room.x,
      depth: k.y / Y - t,
      junction: k.atStop?.name,
      lift: k.site === "lift",
      desk: atReceiver(k),
      inspected: room.inspected,
      gone: room.scrapped,
      strikes: MA.recycling?.hits ?? 0,
      scrap: k.amount(VA),
      call: !!relayBird.voice,
      story: [k.logs, k.credits, k.career.outcome, k.scenery.collapse],
    };
  },
  point() {
    const { left, top, width, height } = MA.canvas.getBoundingClientRect();
    const origin = MA.worldPoint(left, top);
    const x = (k.broadcast.x + 9.5) * Y;
    const y = (k.broadcast.y - 2.5) * Y;
    return [
      left + ((x - origin.x) * width) / MA.canvas.width,
      top + ((y - origin.y) * height) / MA.canvas.height,
    ];
  },
  bank() {
    const screens = [...document.querySelectorAll(".relayBank canvas")];
    const frame = screens[0].toDataURL();
    return screens.map((canvas) => {
      const row = canvas.parentElement;
      const label = row.querySelector("span");
      if (
        label.scrollWidth > label.clientWidth ||
        label.getBoundingClientRect().bottom >
          row.getBoundingClientRect().bottom + 1
      )
        throw Error("Clipped destination " + label.textContent);
      return [label.textContent, canvas.toDataURL() === frame];
    });
  },
  inventory() {
    const game = broadcastTrialStart();
    const room = game.broadcast;
    const point = { x: room.x + 9, y: room.y - 2 };
    const target = AE(game, point);
    function check(ok, label) {
      if (!ok) throw Error(label);
    }
    check(
      !game.removable(point) && !atReceiver(game),
      "reachable from checkpoint",
    );
    game.arrive((point.x + 0.5) * Y, room.y);
    check(
      atReceiver(game) && game.dismantle(point).includes("Inspect"),
      "early salvage",
    );
    check(!XB(game).some((entry) => entry.id === "line-13"), "early Codex");
    check(
      !game.canBuild(point.x, point.y) && !game.canCut(point.x, room.y),
      "room unprotected",
    );
    room.inspected = true;
    game.collected.clear();
    game.collected.add(mA, 23 * $(mA).stack);
    game.collected.add(VA, 11);
    check(
      game.dismantle(point).includes("10 scrap") &&
        !room.scrapped &&
        game.amount(VA) === 11,
      "partial salvage",
    );
    game.collected.set(VA, 10);
    check(
      !game.dismantle(point) &&
        room.scrapped &&
        !broadcastUnit(game) &&
        game.amount(VA) === 20,
      "exact fit",
    );
    check(
      ri(game, target) && game.amount(VA) === 20 && !AE(game, point),
      "duplicate salvage",
    );
    check(game.canCut(point.x, room.y), "foundation still locked");
    const saved = NA.restore(game.serialize());
    check(
      saved.broadcast.scrapped &&
        saved.amount(VA) === 20 &&
        XB(saved).some((e) => e.id === "line-13" && e.unlocked),
      "lost station history",
    );
  },
  // Capture the R menu's unplayed shift immediately after its own handler.
  capture() {
    receiver122.save = k.serialize();
  },
};
