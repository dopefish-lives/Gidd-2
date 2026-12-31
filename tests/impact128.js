// Exercise the real arrival track, scheduler, and filter. Known signals in
// the decoded cache let us measure each part of the mix independently.
window.impact128 = async function () {
  const check = (ok, reason) => {
    if (!ok) throw Error("Bea impact: " + reason);
  };
  const impact = xi.findIndex(([id]) => id === "impact");
  const speech = xi.findIndex(([id]) => id === "27-gidd");
  check(xi[impact][1] === fA.impact, "impact misses the picture");
  check(Math.abs(xi[speech][1] - fA.impact - 0.06) < 1e-6, "Oof! timing");

  for (const rate of [44100, 48000]) {
    // Start ahead of impact, during the cut, during recovery, and after it.
    for (const offset of [-0.04, 0.1, 0.17, 0.22]) {
      const ctx = new OfflineAudioContext(1, rate * 0.4, rate);
      const player = new wG();
      const probe = (...frequencies) => {
        const buffer = ctx.createBuffer(1, rate, rate);
        const pcm = buffer.getChannelData(0);
        for (const hz of frequencies)
          for (let i = 0; i < rate; i++)
            pcm[i] += 0.1 * Math.sin((2 * Math.PI * hz * i) / rate);
        return Promise.resolve(buffer);
      };
      const silent = probe();
      for (const [id] of xi) player.buffers.set(id, silent);
      player.buffers.set("impact", probe(100, 3100));
      player.buffers.set("27-gidd", probe(2900));
      player.sync(ctx, xi, fA.impact + offset, 0.4);
      await Promise.all(player.buffers.values());
      const voice = player.active.get(speech);
      check(voice && player.spoken.has(voice), "speech routing");
      check(player.active.get(impact), "impact missing");
      check(
        !player.spoken.has(player.active.get(impact)),
        "impact counted as speech",
      );

      const pcm = (await ctx.startRendering()).getChannelData(0);
      // Each 10 ms window contains an integer number of cycles of all
      // three probes. Measure amplitude relative to each dry signal.
      function level(hz, seconds) {
        const start = Math.round((seconds - offset) * rate);
        const length = rate / 100;
        let sin = 0;
        let cos = 0;
        for (let i = 0; i < length; i++) {
          const angle = (2 * Math.PI * hz * i) / rate;
          sin += pcm[start + i] * Math.sin(angle);
          cos += pcm[start + i] * Math.cos(angle);
        }
        return (20 * Math.hypot(sin, cos)) / length;
      }
      const near = (hz, at, expected, tolerance = 0.02) => {
        const heard = level(hz, at);
        check(
          Math.abs(heard - expected) < tolerance,
          rate +
            " Hz, offset " +
            offset +
            ", " +
            hz +
            " Hz at " +
            at +
            " s: " +
            heard,
        );
      };
      if (offset < 0) {
        near(3100, -0.02, 0);
        near(3100, 0.02, 10 ** (-10 / 20));
      }
      if (offset < 0.15) {
        near(3100, 0.135, 10 ** (-10 / 20));
        near(100, 0.12, 1);
        near(2900, 0.12, 0.4);
      }
      if (offset < 0.2) near(3100, 0.175, 10 ** (-4 / 20), 0.08);
      near(3100, 0.24, 1);
      near(100, 0.24, 1);
      near(2900, 0.24, 0.4);
    }
  }
  return true;
};
