// Test response only. Inspect the same sprites the grove actually draws.
window.moths125 = {
  capture() {
    moths125.save = k.serialize();
  },

  // Convert the first insect and a visible flower head to pointer coordinates.
  point(insect) {
    const { left, top, width, height } = MA.canvas.getBoundingClientRect();
    const origin = MA.worldPoint(left, top);
    function screen(x, y) {
      return [
        left + ((x + 0.5 - origin.x) * width) / MA.canvas.width,
        top + ((y + 0.5 - origin.y) * height) / MA.canvas.height,
      ];
    }
    const dry = worksiteVisible(k);
    if (insect) {
      const { a, b } = OD(157, 143, dry && signalMotion.matches ? 0 : MA.t);
      return screen(a, b);
    }
    for (let x = k.x - 22; x >= k.x - 67; x--)
      for (let y = t * Y - 20; y < t * Y - 2; y++)
        if (BK({ x, y }) === (dry ? "Wilted flower" : "Wildflower"))
          return screen(x, y);
    throw Error("No flower near practice start");
  },

  flight(game, time) {
    const ctx = oq(1, 1);
    const drawn = [];
    ctx.drawImage = (image, left, top) => {
      const frame = sootMothFrames.indexOf(image);
      if (frame < 0) return;
      const x = left + 7,
        y = top + 5;
      if (JG(game, { x, y }, time) !== "Soot moth")
        throw Error("Moth label drifted");
      if (y + 5 >= game.surfaceRow(Math.floor(x / Y)) * Y)
        throw Error("Moth in ground");
      drawn.push([x, y, frame]);
    };
    tG(ctx, game, iA * Y, (iA + 60) * Y, time);
    return drawn;
  },

  test() {
    function check(ok, label) {
      if (!ok) throw Error(label);
    }
    const game = mothsTrialStart();
    const initial = game.serialize();
    check(
      game.grounded &&
        game.logs === 2 &&
        game.credits === 45 &&
        game.career.outcome === "home",
      "practice shift",
    );
    for (let i = 0; i < 605; i++) game.advanceClock();
    check(!this.flight(game, 0).length, "early moths");
    const healthy = kI;
    const mask = nD.slice();
    for (const [x, y, offset] of ND) {
      const { a, b } = OD(x, y, offset);
      check(JG(game, { x: a, y: b }, 0) === "Butterfly", "healthy insect");
    }

    game.advanceClock();
    const poses = new Set();
    for (let i = 0; i < 48; i++) {
      const drawn = this.flight(game, i / 7);
      check(drawn.length === 4, "missing worksite insect");
      for (const [, , frame] of drawn) poses.add(frame);
    }
    check(
      poses.size === 3 && kI !== healthy,
      "moth animation or flower redraw",
    );
    const petals = nD.slice();
    const field = kI.getContext("2d").getImageData(0, 0, Uq, wQ).data;
    const bright = new Set([0xfffbe6, 0xffe253, 0xff94a7, 0xff704a, 0xe29321]);
    let heads = 0;
    for (let x = 0; x < Uq; x++) {
      const ground = rA(Math.floor(x / Y), game.groveSeed) * Y;
      for (let d = 0; d < 24; d++) {
        const i = 4 * ((ground - 1 - d) * Uq + x);
        const rgb = field[i] * 65536 + field[i + 1] * 256 + field[i + 2];
        check(!bright.has(rgb), "healthy petal leaked");
        const petal = wiltedColors.has(rgb);
        check((petals[x * 24 + d] === 2) === petal, "wrong petal hover");
        if (petal) heads++;
      }
    }
    check(heads > 3000, "missing wilted plants");
    const shifted = game.serialize();
    this.flight(NA.restore(initial), 0);
    check(
      mask.every((p, i) => p === nD[i]),
      "stale flower mask on same seed",
    );
    this.flight(NA.restore(shifted), 0);
    check(
      petals.every((p, i) => p === nD[i]),
      "wilted flowers changed on reload",
    );

    // An established .124 shift has no insect or flower fields.
    const previous = ashfallTrialStart();
    for (let i = 0; i < collapseLength; i++) previous.advanceClock();
    return previous.serialize();
  },
};
