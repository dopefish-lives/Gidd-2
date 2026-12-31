// Test response only. Exercise the fixed-step simulation and the original
// grove renderer, including the tree chosen by the player's actual axe.
window.deadwood123 = {
  previous: () => broadcastTrialStart().serialize(),
  state() {
    return {
      chopping: !!k.chopping,
      fall: k.fallingTree,
      trees: k.lifetime.trees,
      wood: k.amount(RA),
      paused: zA,
      sky: signalFrame(k).kind,
    };
  },
  point() {
    const tree = k.nearbyTree;
    const { left, top, width, height } = MA.canvas.getBoundingClientRect();
    const origin = MA.worldPoint(left, top);
    return [
      left + (((tree.column + 0.5) * Y - origin.x) * width) / MA.canvas.width,
      top + ((tree.row * Y - 24 - origin.y) * height) / MA.canvas.height,
    ];
  },
  capture() {
    deadwood123.save = k.serialize();
  },
  test() {
    function check(ok, label) {
      if (!ok) throw Error(label);
    }
    function tick(game, count) {
      for (let i = 0; i < count; i++)
        game.tick(
          { dir: 0, up: false, down: false, jump: false, pressed: false },
          LM,
        );
    }
    function has(game, type) {
      return game.events.some((event) => event.type === type);
    }

    // Isolate the draw call at this tree's pivot, excluding adjacent trees,
    // grass, the butterflies and the projected sky.
    function paint(game, tree) {
      const ctx = oq(440, 260);
      const x = (tree.column + 0.5) * Y;
      const draw = ctx.drawImage.bind(ctx);
      ctx.translate(220 - x, 240 - tree.row * Y);
      let result;
      ctx.drawImage = (source, ...args) => {
        const { c, d, e } = ctx.getTransform();
        if (
          source.width === 202 &&
          source.height === 189 &&
          Math.abs(e - 220) < 0.01
        ) {
          const data = source
            .getContext("2d")
            .getImageData(0, 0, 202, 189).data;
          let green = 0,
            solid = 0;
          for (let i = 0; i < data.length; i += 4) {
            if (!data[i + 3]) continue;
            solid++;
            if (data[i + 1] > data[i] + 8) green++;
          }
          result = {
            green,
            solid,
            angle: Math.atan2(-c, d),
            alpha: ctx.globalAlpha,
          };
        }
        draw(source, ...args);
      };
      tG(ctx, game, x - 220, x + 220, 0);
      return result;
    }

    // .105 moved the first cloud away from the seam in the repeating sky.
    // The undisturbed strip should meet the same sky colour at both edges.
    const sky = SG.getContext("2d").getImageData(0, 289, 800, 24).data;
    let cloud = 0;
    for (let y = 0; y < 24; y++) {
      const at = (x) => 4 * (y * 800 + x);
      for (const x of [0, 799])
        for (let c = 0; c < 3; c++)
          check(
            Math.abs(sky[at(x) + c] - sky[at(780) + c]) <= 1,
            "clipped sky",
          );
      for (let x = 10; x < 145; x++)
        if (
          sky[at(x)] === 255 &&
          sky[at(x) + 1] === 254 &&
          sky[at(x) + 2] === 237
        )
          cloud++;
    }
    check(cloud > 100, "missing cloud");

    let game = deadwoodTrialStart();
    const tree = game.nearbyTree;
    check(ko(tree) === 5 && signalFrame(game).kind === "lake", "practice tree");
    check(game.startChop(), "no axe");
    const hits = [];
    for (let i = 1; i <= 120; i++) {
      tick(game, 1);
      if (has(game, "chop")) {
        hits.push(i);
        if (i < 120) check(paint(game, tree).green > 2000, "early leaf loss");
      }
      if (i < 120) check(!game.stumps.size && !game.fallingTree, "early cut");
    }
    check(String(hits) === "34,77,120" && game.fallingTree?.ticks === 0, "axe cadence");
    check(
      !game.startChop() && !has(game, "timber") && !has(game, "reward"),
      "premature reward",
    );
    const start = paint(game, tree);
    check(
      start.solid > 1000 && !start.green && !start.angle,
      "missing bare limbs",
    );
    tick(game, 45);
    const middle = paint(game, tree);
    check(middle.angle > 0.2 && middle.angle < 1 && !middle.green, "midway");
    const pending = game.serialize(1000);
    for (const bad of [
      null,
      { column: -1 },
      { direction: 0 },
      { ticks: -1 },
      { ticks: 0.5 },
      { ticks: 90 },
    ]) {
      const data = JSON.parse(pending);
      data.fallingTree = bad && { ...data.fallingTree, ...bad };
      let rejected = false;
      try {
        NA.restore(JSON.stringify(data));
      } catch {
        rejected = true;
      }
      check(rejected, "invalid fall accepted");
    }
    game = NA.restore(pending, 601000);
    check(
      game.fallingTree.ticks === 45 && game.stumps.get(tree.column) === 180,
      "away progress",
    );
    tick(game, 44);
    const late = paint(game, tree);
    check(late.angle > 1.5 && late.alpha === 1 && !late.green, "late fall");
    check(
      !game.lifetime.trees && !game.amount(RA) && !game.drops.length,
      "early wood",
    );
    tick(game, 1);
    check(
      has(game, "timber") && has(game, "reward") && !paint(game, tree),
      "impact",
    );
    check(
      !game.fallingTree && game.lifetime.trees === 1 && game.amount(RA) === 5,
      "wood",
    );
    game = NA.restore(game.serialize());
    tick(game, 1);
    check(
      !has(game, "timber") &&
        game.amount(RA) === 5 &&
        game.lifetime.trees === 1,
      "replayed cut",
    );
    game.advanceField(179);
    check(!game.nearbyTree, "early regrowth");
    game.advanceField(1);
    check(paint(game, game.nearbyTree).green > 2000, "missing regrowth");

    // The .92 solo starter, the smallest and largest wild yields, a swing
    // from the right, and overflow at impact all use the same cut.
    const solo = NA.landing(31);
    solo.crash = 0;
    const starter = solo.trees.find((item) => item.starter);
    solo.arrive((starter.column - 0.5) * Y, starter.row);
    check(solo.startChop() && solo.nearbyTree === starter, "solo start");
    solo.heard.add("wood");
    tick(solo, 120);
    check(!_D(solo) && !ua(solo).hint, "asked for another tree");
    solo.heard.delete("wood");
    solo.arrive(AA.quarters.x);
    check(!sC(solo), "cutscene interrupted the fall");
    tick(solo, 90);
    check(solo.amount(RA) === 4 && solo.lifetime.trees === 1, "starter yield");
    check(!sC(solo), "cutscene suppressed the reward");
    tick(solo, 1);
    check(sC(solo) === "wood", "missing cabin conversation");
    const mill = broadcastTrialStart();
    const credit = mill.credits;
    for (const wood of [4, 6]) {
      const target = mill.trees.find(
        (item) => !item.starter && ko(item) === wood && mill.hasRoots(item),
      );
      mill.arrive((target.column + 1.5) * Y, target.row);
      mill.collected.clear();
      if (wood === 6)
        mill.collected.add(mA, mill.collected.capacity * $(mA).stack);
      check(mill.startChop(), "wild tree");
      tick(mill, 165);
      check(
        signalFrame(mill).kind === "mill" && paint(mill, target).angle < 0,
        "left fall",
      );
      tick(mill, 45);
      check(mill.amount(RA) === (wood === 4 ? 4 : 0), "pack yield");
      check(
        mill.drops.filter((d) => d.id === RA).length === (wood === 6 ? 6 : 0),
        "loose yield",
      );
    }
    check(
      mill.credits === credit && mill.career.outcome === "home",
      "changed surveys",
    );
    const dug = deadwoodTrialStart();
    dug.fell(dug.nearbyTree, false);
    check(
      !dug.fallingTree && dug.looseCount === 5 && !dug.lifetime.trees,
      "undermined roots",
    );
  },
};
