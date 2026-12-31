// Injected only into the offline browser test.
window.ashfall124 = {
  previous() {
    const shift = ashfallTrialStart();
    for (let i = 0; i < collapseLength; i++) shift.advanceClock();
    if (!shift.startChop()) throw Error("missing tree");
    for (let i = 0; i < 165; i++)
      shift.tick(
        { dir: 0, up: false, down: false, jump: false, pressed: false },
        LM,
      );
    return shift.serialize();
  },
  state() {
    return {
      paused: zA,
      collapse: k.scenery.collapse,
      dry: worksiteVisible(k),
      wood: k.amount(RA),
      trees: k.lifetime.trees,
      station: !!k.broadcast,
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
    ashfall124.save = k.serialize();
  },
  test() {
    function check(ok, label) {
      if (!ok) throw Error(label);
    }
    function tick(count) {
      for (let i = 0; i < count; i++)
        game.tick(
          { dir: 0, up: false, down: false, jump: false, pressed: false },
          LM,
        );
    }
    function colors(canvas, x = 0, y = 0, w = canvas.width, h = canvas.height) {
      const pixels = canvas.getContext("2d").getImageData(x, y, w, h).data;
      let green = 0,
        solid = 0,
        flowers = 0,
        orange = 0;
      for (let i = 0; i < pixels.length; i += 4) {
        if (!pixels[i + 3]) continue;
        solid++;
        const r = pixels[i],
          g = pixels[i + 1],
          b = pixels[i + 2];
        if (g > r + 24 && g > b + 24) green++;
        if (r === 255 && [251, 226, 148, 112].includes(g)) flowers++;
        if (r === 255 && g === 102 && b === 22) orange++;
      }
      return { green, solid, flowers, orange };
    }

    // Sample the rooted tree, its clickable silhouette and both grass layers.
    // The .125 worksite replaces the last bright petals and butterflies.
    function grove(shift, dry) {
      const tree = shift.nearbyTree;
      const x = (tree.column + 0.5) * Y,
        y = tree.row * Y;
      const { a, b } = OD(ND[0][0], ND[0][1], 0);
      const insect = oq(14, 14);
      insect.translate(7 - a, 7 - b);
      tG(insect, shift, x - 100, a + 10, 0);
      check(
        !!colors(insect.canvas).orange === !dry &&
          JG(shift, { x: a, y: b }, 0) === (dry ? "Soot moth" : "Butterfly"),
        "insect phase",
      );
      const wood = colors(IM.get(tree.id));
      check(
        wood.solid > 1000 && (dry ? !wood.green : wood.green > 2000),
        "tree palette",
      );
      if (dry) {
        const base = (sprite) => colors(sprite, 52, 164, 90, 25).solid;
        check(
          base(IM.get(tree.id)) > base(RG(tree.id, true)) + 100,
          "standing tree lost its root fan",
        );
      }
      const hit = (dx, dy) => JG(shift, { x: x + dx, y: y - dy }, 0) === tree;
      check(hit(0, 24), "missing trunk hit");
      let crown = 0;
      for (let dx = -60; dx <= 60; dx += 4) crown += hit(dx, 116);
      check(dry ? crown < 10 : crown > 20, "stale crown hit mask");
      const left = (tree.column + 2) * Y;
      const grass = colors(kI, left, y - 24, 8 * Y, 24);
      const sod = oq(8 * Y, 24);
      sod.translate(-left, -y);
      pG(sod, shift, left, left + 8 * Y);
      check(dry ? !grass.flowers : grass.flowers > 10, "flower phase");
      for (const layer of [grass, colors(sod.canvas)])
        check(
          layer.solid > 100 && (dry ? !layer.green : layer.green > 100),
          "grass palette",
        );
    }

    const game = NA.restore(ashfallTrialStart().serialize());
    check(
      game.nearbyTree.column === 158 &&
        game.scenery.warning === 360 &&
        !game.scenery.collapse &&
        game.career.outcome === "home" &&
        game.logs === 2 &&
        game.credits === 45 &&
        !game.network.carried.size,
      "practice delivery",
    );
    tick(605);
    check(!worksiteVisible(game), "early ashfall");
    grove(game, false);
    tick(1);
    check(worksiteVisible(game) && !game.broadcast, "worksite at 5.05 s");
    grove(game, true);
    grove(deadwoodTrialStart(), false);
    const tree = game.nearbyTree;
    tick(114);
    check(game.broadcast && game.startChop(), "station or axe missing");
    tick(209);
    check(!game.amount(RA) && !game.lifetime.trees, "early wood");
    tick(1);
    check(game.amount(RA) === 5 && game.lifetime.trees === 1, "impact");
    game.advanceField(90);
    const x = (tree.column + 0.5) * Y;
    const ground = tree.row * Y;
    const shoot = oq(13, 12);
    shoot.translate(-x, 30 - ground);
    tG(shoot, game, x, x + 13, 0);
    const stem = colors(shoot.canvas);
    check(
      stem.solid > 10 &&
        !stem.green &&
        JG(game, { x: x + 6, y: ground - 22 }, 0) === "Sapling",
      "bare sapling",
    );
    game.advanceField(90);
    grove(game, true);

    function ash(seconds, reduced, camY = -110) {
      const ctx = oq(640, 360);
      drawAsh(ctx, game.x - 320, camY, 640, seconds, reduced);
      const floor = Math.max(0, t * Y - camY);
      if (floor < ctx.canvas.height)
        check(
          !colors(ctx.canvas, 0, floor, 640, 360 - floor).solid,
          "ash below grade",
        );
      return colors(ctx.canvas).solid ? ctx.canvas.toDataURL() : "";
    }
    const moving = ash(1, false),
      still = ash(1, true);
    check(
      moving && moving === ash(1, false) && moving !== ash(2, false),
      "ash drift",
    );
    check(still && still === ash(2, true), "reduced motion");
    check(!ash(1, false, 500), "underground ash");
    check(
      !worksiteVisible({ scenery: game.scenery, inMine: true }),
      "ash in a temporary mine",
    );
  },
};
