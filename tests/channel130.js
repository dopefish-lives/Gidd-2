// Test response only. Observe the actual canvases sent to the game screen.
window.channel130 = {
  previous() {
    const game = boatTrialStart();
    for (let n = 0; n < 720; n++) game.advanceClock();
    game.arrive((iA + 60.3) * Y);
    if (!game.beginStory("boatFinn")) throw Error("Missing Finn");
    game.advanceCall();
    game.advanceCall();
    return game.serialize();
  },
  capture() {
    channel130.save = k.serialize();
  },
  state() {
    return {
      tick: k.scenery.collapse,
      near: boatNearby(k) ?? null,
      story: k.story ?? null,
      paused: zA,
      reduced: signalMotion.matches,
      seen: channel130.seen,
    };
  },
  sample(tick, width, height, y = t * Y, inMine = false) {
    const game = { y, inMine, scenery: { warning: 360, collapse: tick } };
    const camY = Math.round(y - height * 0.58);
    const calls = [];
    const ctx = { drawImage: (...args) => calls.push(args) };
    drawChannelDiagnostics(ctx, game, width, height, camY);
    if (!calls.length) return;
    const [image, left, top] = calls[0];
    if (
      calls.length !== 1 ||
      calls[0].length !== 3 ||
      !(image instanceof HTMLCanvasElement) ||
      !Number.isInteger(left) ||
      !Number.isInteger(top) ||
      left < 0 ||
      top < 0 ||
      left + image.width > width ||
      top + image.height > Math.min(height, t * Y - camY)
    )
      throw Error("Clipped or scaled diagnostic at " + width + " tick " + tick);
    return { image, left, top };
  },
  test() {
    for (let tick = 0; tick <= 720; tick++) {
      const expected =
        tick < 30 || tick >= 606 ? -1 : tick < 246 ? 0 : tick < 420 ? 1 : 2;
      if (channelDiagnostic(tick) !== expected)
        throw Error("Timing at " + tick);
    }
    const pictures = [];
    for (const [width, height] of [
      [672, 378],
      [249, 483],
      [183, 483],
    ]) {
      const frame = (tick, ...args) =>
        channel130.sample(tick, width, height, ...args);
      for (const tick of [0, 29, 606, 719, 720])
        if (frame(tick)) throw Error("Unexpected diagnostic at " + tick);
      const distinct = new Set();
      for (const [start, end] of [
        [30, 245],
        [246, 419],
        [420, 605],
      ]) {
        const { image, left, top } = frame(start);
        const pixels = image
          .getContext("2d")
          .getImageData(0, 0, image.width, image.height);
        if (new Set(new Uint32Array(pixels.data.buffer)).size < 3)
          throw Error("Empty diagnostic at " + start);
        const png = image.toDataURL();
        const last = frame(end);
        if (
          last.left !== left ||
          last.top !== top ||
          last.image.toDataURL() !== png
        )
          throw Error("Unsteady diagnostic at " + end);
        const limit = (t + 1) * Y;
        if (
          !frame(start, limit) ||
          frame(start, limit + 1) ||
          frame(start, t * Y, true)
        )
          throw Error("Depth gate at " + start);
        distinct.add(png);
        pictures.push([left, top, png]);
      }
      if (distinct.size !== 3) throw Error("Duplicate diagnostic at " + width);
    }
    return pictures;
  },
  lift() {
    // At the lift in seed 6, the crown should cross the bottom bevel,
    // leaving WORKSITE VISIBLE legible above it.
    const tick = k.scenery.collapse;
    if (channelDiagnostic(tick) !== 2) throw Error("Expected fatal error");
    const { width, height } = MA.canvas;
    const { image, left, top } = channel130.sample(tick, width, height);
    const expected = image.getContext("2d").getImageData(0, 0, image.width, image.height).data;
    const actual = MA.canvas.getContext("2d").getImageData(left, top, image.width, image.height).data;
    let covered = 0, leaves = 0;
    for (let y = 43; y < 62; y++)
      for (let x = 47; x < 159; x++) {
        const i = 4 * (y * image.width + x);
        if (y < 50 && actual[i] !== expected[i]) covered++;
        if (y > 52 && actual[i + 1] > actual[i + 2] + 30) leaves++;
      }
    return { covered, leaves };
  },
  watch() {
    // Keep the native draw intact. Record the cached windows that actually
    // reach the game's context, including their first and last display ticks.
    const { width, height } = MA.canvas;
    const panels = [30, 246, 420].map(
      (tick) => channel130.sample(tick, width, height).image,
    );
    const ctx = MA.canvas.getContext("2d");
    const draw = ctx.drawImage;
    const seen = (channel130.seen = []);
    ctx.drawImage = function (source, ...args) {
      const index = panels.indexOf(source);
      if (index >= 0) {
        const tick = k.scenery.collapse;
        if (index !== channelDiagnostic(tick))
          throw Error("Wrong window at " + tick);
        const previous = seen.at(-1);
        if (previous?.index === index) previous.last = tick;
        else seen.push({ index, first: tick, last: tick });
      }
      return draw.call(this, source, ...args);
    };
  },
};
