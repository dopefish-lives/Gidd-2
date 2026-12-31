// Test response only. Use the actual shaft, tool, inventory and warehouse from R.
window.freight116 = {
  ready: () => MA.camX > 0 && !MA.moment && !EA.open,
  practice() {
    const start = k.serialize();
    const game = NA.restore(start);
    if (
      game.tool !== "ladder" ||
      game.kits !== 12 ||
      !game.works.built ||
      !game.onLadder(DA + 4, t - 3) ||
      game.construction.warehouse.walls(KV).length
    )
      throw Error("Expected the disconnected freight ladder start");
    return start;
  },
  point([depth, dx]) {
    const canvas = MA.canvas,
      rect = canvas.getBoundingClientRect();
    const x = DA + 4 + dx,
      y = t + depth;
    const px =
      rect.left +
      (((x + 0.5) * Y - Math.round(MA.camX)) * rect.width) / canvas.width;
    const py =
      rect.top +
      (((y + 0.5) * Y - Math.round(MA.camY)) * rect.height) / canvas.height;
    const cell = MA.cell(px, py);
    if (
      cell.x !== x ||
      cell.y !== y ||
      document.elementFromPoint(px, py) !== canvas
    )
      throw Error("Shaft outside the playable canvas at " + depth);
    return [px, py];
  },
  state() {
    const x = DA + 4,
      depths = [-3, -2, -1, 0, 1, 2, 3];
    const { capsules, items } = k.construction.warehouse.stock;
    const copper = (stack) => (stack?.id === PA ? stack.count : 0);
    const output = k.works.outputs[0].slots;
    const capsule = capsules.find((c) => c.inbound && copper(c.item));
    return {
      rungs: depths.filter((d) => k.onLadder(x, t + d)),
      kits: k.kits,
      built: k.lifetime.ladders,
      dragging: buildRun?.tool === "ladder",
      paused: zA,
      tool: k.tool,
      queued: output.reduce((n, slot) => n + copper(slot), 0),
      shipped: copper(capsule?.item),
      route: capsule?.path.filter((c) => c.x === x).map((c) => c.y - t),
      stored: items.reduce(
        (n, item) =>
          n +
          (k.construction.at(item.x, item.y)?.key === "shelf"
            ? copper(item)
            : 0),
        0,
      ),
    };
  },
  obstruct(blocked) {
    // Change the real target after pointermove, without another mouse movement.
    k.tiles[t][DA + 4] = blocked ? mA : 0;
  },
  limits() {
    const check = (v, m) => {
      if (!v) throw Error(m);
    };
    const game = freightTrialStart(),
      x = DA + 4,
      start = { x, y: t - 3 },
      end = t + 3;
    const ladderPlan = (shift, anchor, y) =>
      buildPlan(shift, "ladder", anchor, { x: anchor.x, y });
    const placeLadderRun = (shift, anchor, y) =>
      placeBuildRun(shift, "ladder", anchor, { x: anchor.x, y });
    const expected = ladderPlan(game, start, end);
    check(
      expected.cost === 6 &&
        expected.cells.length === 7 &&
        expected.cells[0].existing &&
        !expected.error &&
        game.kits === 12 &&
        !game.onLadder(x, t - 2),
      "preview changed the mine or priced the anchor",
    );

    // A long upward run can reach beyond five blocks, but cannot begin there.
    const remote = { x, y: t - 8 };
    const far = placeLadderRun(game, remote, start.y);
    check(
      far.blocked?.y === remote.y &&
        !far.cost &&
        game.kits === 12 &&
        !game.onLadder(x, remote.y),
      "distant anchor",
    );
    const up = placeLadderRun(game, start, remote.y);
    check(
      up.cost === 5 &&
        !up.error &&
        game.kits === 7 &&
        up.cells.every(
          (c, i) => c.x === x && c.y === start.y - i && game.onLadder(x, c.y),
        ),
      "upward extension from a reachable anchor",
    );

    // Test both newly placed and existing sections before the shortage.
    game.ladders.add(t * game.cols + x);
    game.kits = 2;
    const short = placeLadderRun(game, start, end);
    check(
      short.cost === 2 &&
        short.blocked?.y === t + 1 &&
        short.error &&
        game.onLadder(x, t - 2) &&
        game.onLadder(x, t - 1) &&
        game.onLadder(x, t) &&
        !game.onLadder(x, t + 1) &&
        !game.onLadder(x, end) &&
        !game.kits,
      "ran past stock or charged for an existing rung",
    );
    const repeat = placeLadderRun(game, start, t);
    check(
      !repeat.cost && !repeat.error && repeat.cells.length === 4 && !game.kits,
      "free repeat with no stock",
    );

    // Clicks and runs share the same clearance rules. As in .92 the
    // non-solid rungs can pass through the player, but never a creature.
    const blocked = freightTrialStart();
    // At exactly five blocks the anchor is valid. Stepping a pixel farther
    // away between preview and release must invalidate even an existing rung.
    const foot = blocked.y;
    blocked.x = (x + 5.5) * Y;
    blocked.y = (start.y + 0.5) * Y + uq / 2;
    check(ladderPlan(blocked, start, end).cost === 6, "five-block limit");
    blocked.x++;
    const moved = placeLadderRun(blocked, start, end);
    check(
      moved.blocked?.y === start.y && !moved.cost && blocked.kits === 12,
      "player moved out of reach",
    );
    blocked.y = foot;
    function stopsAt(y, reason) {
      const probe = ladderPlan(blocked, start, end);
      const click = ladderPlan(blocked, { x, y }, y);
      check(
        probe.blocked?.y === y &&
          probe.error &&
          probe.cost === y - start.y - 1 &&
          click.blocked?.y === y &&
          !click.cost &&
          blocked.kits === 12,
        reason,
      );
    }
    blocked.x = (x + 0.5) * Y;
    check(
      !blocked.targetError(x, t - 1, true) &&
        ladderPlan(blocked, start, end).cost === 6,
      "player cannot build a ladder underfoot",
    );
    blocked.construction.add({ key: "lantern", x, y: t + 1 });
    stopsAt(t + 1, "construction clearance");
    blocked.network.gallery = {
      x: x - bankLeft - 1,
      floor: t + 2,
      steps: 0,
      width: 1,
      quest: "hungry",
    };
    check(animalAt(blocked, x, t), "animal test setup");
    stopsAt(t, "animal clearance");
  },
};
