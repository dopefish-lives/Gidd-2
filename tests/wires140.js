// Browser response only. Sample the same canvas pass used in the mine.
window.wires140 = {
  capture() {
    window.wires140.save = k.serialize();
  },
  point() {
    const { left, top, width, height } = MA.canvas.getBoundingClientRect();
    const origin = MA.worldPoint(left, top);
    return [
      left + ((396.5 * Y - origin.x) * width) / MA.canvas.width,
      top + ((587.5 * Y - origin.y) * height) / MA.canvas.height,
    ];
  },
  cell: () => [k.tile(396, 587), cQ(k.tiles, 392, 587, k.clock).length, k.planks, k.dirt],
  checkArt(reduced) {
    function check(ok, label) {
      if (!ok) throw Error(label);
    }
    check(signalMotion.matches === reduced, "Wrong motion setting");
    const x = 392, y = 587, left = x * Y, top = y * Y;
    const rows = y + 6, cols = x + 10;
    const game = { rows, cols, tiles: Array.from({ length: rows }, () => new Uint8Array(cols)) };
    const cells = game.tiles[y];
    cells[x] = Bq;
    const width = 8 * Y, ctx = oq(width, Y);
    ctx.translate(-left, -top);
    const offset = (x * 0.387 + y * 0.173) % 1;
    function frame(phase, start = 0) {
      game.clock = (1 + phase - offset) * 3.8;
      ctx.clearRect(left, top, width, Y);
      Sw(ctx, game, left + start * Y, top, width - start * Y, Y);
      return ctx.getImageData(0, 0, width, Y).data;
    }
    function rgb(pixels, col, row) {
      const i = (row * width + col) * 4;
      return (pixels[i] << 16) | (pixels[i + 1] << 8) | pixels[i + 2];
    }
    const same = (a, b) => a.every((v, i) => v === b[i]);
    drawArcNode(ctx, left, top);
    const housing = ctx.getImageData(0, 0, width, Y).data;
    check(rgb(housing, 1, 7) === 0xffdb32 && rgb(housing, 4, 7) === 0x21192b &&
      rgb(housing, 10, 5) === 0xf7f5ea && rgb(housing, 12, 5) === 0xf7f5ea,
      "Lightning sign or ceramic ribs missing");
    const idle = frame(0.55), warn = frame(0.6), strike = frame(0.83);
    check(same(warn, frame(0.79)) === reduced && same(strike, frame(0.97)) === reduced,
      "Charge sweep or discharge motion");
    check(same(strike, frame(0.83, 6)), "Dropped the last cell when the node scrolled off screen");
    for (let i = 1; i <= 6; i++) {
      cells[x + i] = iV;
      check(same(warn, frame(0.6)) && same(strike, frame(0.83)), "Platform masked a hit");
      cells[x + i] = 0;
    }
    for (let reach = 0; reach <= 6; reach++) {
      cells[x + reach + 1] = mA;
      const amber = frame(0.56001), live = frame(0.81001);
      for (let tile = 1; tile <= 7; tile++) {
        const col = tile * Y;
        const mark = rgb(amber, col + 6, 1);
        check((mark === 0xff9a1f) === (tile <= reach), "Amber reach " + reach);
        check(rgb(idle, col + 6, 1) !== 0xff9a1f, "Early warning");
        for (let dx = 0; dx < Y; dx++) {
          let core = false;
          for (let row = 0; row < Y; row++) {
            if (rgb(live, col + dx, row) === 0xffffff) core = true;
            if (tile > reach) {
              const alpha = ((row * width + col + dx) * 4) + 3;
              check(!amber[alpha] && !live[alpha], "Overdraw behind solid cover");
            }
          }
          check(core === (tile <= reach), "Discharge reach " + reach);
        }
      }
      cells[x + reach + 1] = 0;
    }
    cells[x] = 0;
    check(frame(0.9).every(v => !v), "Drilled emitter still firing");
    return true;
  },
  saves() {
    // The usual random Fault Lines starts can overlay existing pools.
    for (const seed of [3, 12]) {
      const shift = NA.deepStart(4, true, seed);
      const copy = NA.restore(shift.serialize());
      const pump = copy.network.drowned, column = Math.floor(copy.x / Y);
      if (copy.depth !== 577 || copy.tile(column - 8, 587) !== Bq ||
          pump.opened || tankVolume(copy, pump) !== tankCapacity ||
          !copy.water.cells.every((v, i) => v === shift.water.cells[i])) return false;
    }
    const game = arcTrialStart();
    game.clock = 1.77;
    const cell = { x: 396, y: 587 };
    if (placeBuildRun(game, "dirt", cell, cell).cost !== 1) return false;
    const restored = NA.restore(NA.restore(game.serialize()).serialize());
    if (restored.clock !== 1.77 || cQ(restored.tiles, 392, 587, restored.clock).length !== 3 ||
        !restored.placedSolids.has(587 * CV + 396)) return false;
    return placeRemovalRun(restored, "dirt", cell, cell).cost === 1 &&
      cQ(restored.tiles, 392, 587, restored.clock).length === 6 && restored.dirt === 37;
  },
};
