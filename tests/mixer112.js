// Test response only. Check both the actual PCM mix and the live game transport.
window.mixer112 = {
  async render() {
    const test = (ok, what) => {
      if (!ok) throw Error(what);
    };
    for (const [depth, incoming, expected] of [
      [4, "shale", "meadow"],
      [5, "shale", "meadow"],
      [6, "shale", "shale"],
      [8, "meadow", "meadow"],
      [9, "meadow", "shale"],
      [8, "core", "shale"],
    ])
      test(
        descentRegion({ depth, layer: 1 }, incoming) === expected,
        "depth " + depth,
      );

    const rate = 48000;
    const context = new OfflineAudioContext(2, rate * 8, rate);
    const mix = new DescentScore();
    await Promise.all(
      ["meadow", "shale"].map((key) => mix.prepare(context, key)),
    );
    for (const buffer of mix.buffers.values()) {
      test(
        buffer?.duration === 120 && buffer.numberOfChannels === 2,
        "invalid loop",
      );
      const data = buffer.getChannelData(0);
      test(Math.abs(data[0] - data.at(-1)) < 0.035, "loop discontinuity");
    }
    // Start just before the seam. Switch at 1 s. The second source must start
    // 0.5 s into its own recording and completely replace the first by 6 s.
    mix.bus = context.createGain();
    mix.bus.connect(context.destination);
    mix.offset = 119.5;
    const a = mix.buffers.get("meadow"),
      b = mix.buffers.get("shale");
    mix.enter(context, "meadow", a, 0);
    mix.enter(context, "shale", b, 1);
    const result = await context.startRendering();
    for (let i = 0; i < 2; i++) {
      const left = a.getChannelData(i),
        right = b.getChannelData(i),
        actual = result.getChannelData(i);
      let err = 0,
        power = 0;
      for (let j = 0; j < actual.length; j++) {
        const pos = (j + rate * 119.5) % left.length;
        const fade = Math.exp(-Math.max(0, j / rate - 1) / 0.78);
        const expected =
          (j < rate * 6 ? left[pos] * fade : 0) + right[pos] * (1 - fade);
        power += expected ** 2;
        err += (actual[j] - expected) ** 2;
      }
      test(
        power > 1 && err / power < 0.0001,
        "phase or fade error " + err / power,
      );
    }
    // Drive the real state machine at exact times independent of frame rate.
    const clock = { state: "running", currentTime: 0 };
    const logic = new DescentScore(() => 0);
    logic.origin = 0;
    logic.bus = {};
    logic.level = musicSettings.volume;
    logic.active = {};
    logic.region = "meadow";
    logic.buffers = mix.buffers;
    logic.enter = (_, next) => {
      logic.region = next;
      logic.candidate = undefined;
    };
    for (const [now, depth, region] of [
      [0, 9, "meadow"],
      [1.2, 8, "meadow"],
      [2, 9, "meadow"],
      [3.249, 9, "meadow"],
      [3.25, 9, "shale"],
      [4, 5, "shale"],
      [5, 6, "shale"],
      [6, 5, "shale"],
      [7.25, 5, "meadow"],
    ]) {
      clock.currentTime = now;
      logic.sync(clock, { depth, layer: 1 }, true, false);
      test(logic.region === region, "residence at " + now);
    }
  },
  state() {
    return {
      region: score.region,
      atStop: !!k.atStop,
      depth: k.depth,
      playing: !!score.active,
      count: score.sources.size,
      level: score.bus?.gain.value,
      position: score.position(hA.context?.currentTime ?? 0),
      muted: hA.muted,
      voice: cV.volume,
      speaking: !!cV.active?.source,
      quiet: musicSettings.quiet,
      volume: musicSettings.volume,
      script: FE.speaking(hA.context?.currentTime),
      pauseLoop: !!hA.pauseLoop?.buffer,
    };
  },
  reaction() {
    cV.stop();
    cV.preview("47-shaft-3");
  },
  script() {
    rE("shaft");
  },
  pauseBonus() {
    qi = true;
    pM();
  },
  hide(hidden) {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: hidden,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  },
};
