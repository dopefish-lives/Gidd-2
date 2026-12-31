// Test response only. Exercise the saved flight and survey clocks against
// real Web Audio buffers, including the stereo image after movement.
window.repeat128 = {
  previous: () => lakeTrialStart().serialize(),
  capture() {
    repeat128.save = k.serialize();
  },
  ready: () =>
    Promise.all([meadowBirds.loading, millSound.loading]).then(() => true),
  state() {
    return {
      x: k.x / Y,
      depth: k.depth,
      lift: k.site === "lift",
      logs: k.logs,
      shift: k.groveSeed,
      collapse: k.scenery.collapse,
      warning: k.scenery.warning,
      muted: hA.muted,
      music: musicSettings.volume,
      active: !!birdRepeat.voice,
      repeat: !!birdRepeat.tape,
      kind: birdRepeat.kind ?? null,
      birds: !!meadowBirds.voice,
      mill: millSound.sources.length,
      broadcast: !!k.broadcast,
    };
  },
  check(ok, reason) {
    if (!ok) throw Error(reason);
  },
  context(rate, duration) {
    const ctx = new OfflineAudioContext(2, Math.round(rate * duration), rate);
    Object.defineProperty(ctx, "state", { value: "running" });
    return ctx;
  },
  approach(who) {
    let game;
    if (who === "bo") {
      game = NA.landing(6);
      game.setDown();
      game.flightTick(game.crash - Eg - YA / 2);
    } else if (who === "bea") {
      game = NA.radioStart();
      game.flightTick(game.beaFlight - rg - YA / 2);
    } else {
      game = NA.connected(6);
      game.skipIntro();
      game.bucket = "empty";
      game.arrive(AA.buyer.x);
      game.callNia();
      game.flightTick(game.niaFlight - cE - YA / 2);
    }
    return game;
  },
  verifyTape(fault, bursts) {
    const { check } = repeat128;
    const tape = fault.tape,
      pcm = tape.getChannelData(0);
    check(
      tape.numberOfChannels === 1 && tape.sampleRate === 48000,
      "Tape format",
    );
    const reference = pcm.slice(0, 3600);
    check(
      reference[0] === 0 &&
        reference.at(-1) === 0 &&
        reference.some((v) => Math.abs(v) > 0.001),
      "Silent or abrupt cut",
    );
    let last = 0;
    for (const [at, n] of bursts) {
      const first = Math.round(at * 48000);
      check(!pcm.subarray(last, first).some(Math.abs), "Gap between faults");
      for (let repeat = 0; repeat < n; repeat++) {
        const offset = first + repeat * 3600;
        check(
          reference.every((v, i) => pcm[offset + i] === v),
          "Changed fragment",
        );
      }
      last = first + n * 3600;
    }
    check(pcm.length === last, "Extra repeat or truncated tape");
  },
  verifyOutput(out, origin, bursts, pan) {
    const { check } = repeat128;
    const rate = out.sampleRate;
    const power = (ch, a, b) =>
      out
        .getChannelData(ch)
        .subarray(Math.round(a * rate), Math.round(b * rate))
        .reduce((sum, v) => sum + v * v, 0);
    let last = origin;
    for (const [at, n] of bursts) {
      const first = origin + at;
      check(
        first === last ||
          power(0, last + 0.01, first - 0.005) +
            power(1, last + 0.01, first - 0.005) <
            1e-8,
        "Sound in gap",
      );
      for (let j = 0; j < n; j++) {
        const a = first + j * 0.075,
          b = a + 0.075;
        const l = power(0, a, b),
          r = power(1, a, b);
        check(
          l + r > 0.0001 && (pan < 0 ? l > r : r > l),
          "Lost call or stereo position",
        );
      }
      last = first + 0.075 * n;
    }
    check(
      power(0, last + 0.01, out.duration) +
        power(1, last + 0.01, out.duration) <
        1e-8,
      "Leaked past last repeat",
    );
  },
  async landings(rate, buffers) {
    const { check } = repeat128;
    for (const who of ["bo", "bea", "nia"]) {
      const ctx = repeat128.context(rate, 0.4);
      const game = repeat128.approach(who);
      const fault = new BirdRepeat(),
        birds = new MeadowBirds();
      birds.buffers = buffers;
      birds.heard = {
        index: 2,
        pan: -0.64,
        rate: 1.04,
        strength: 0.16,
        far: true,
        offset: 0.36,
      };
      const sync = (g) => fault.sync(ctx, g, true, birds);
      check(!sync(game) && !fault.voice, "Premature " + who);
      const skip = NA.restore(game.serialize());
      skip.skipScene();
      check(!sync(skip) && !fault.voice, "Skipped " + who);
      game.tick({}, LM);
      check(
        signalFrame(game, true).kind === who &&
          sync(game) &&
          fault.kind === who,
        "Missed " + who,
      );
      check(
        who === "nia" ? fault.call === birds.heard : fault.call.index === 0,
        "Landing bird selection",
      );
      const source = fault.voice.source;
      sync(game);
      check(source === fault.voice.source, "Retriggered landing");
      repeat128.verifyTape(fault, [[0, 2]]);
      repeat128.verifyOutput(
        await ctx.startRendering(),
        0,
        [[0, 2]],
        fault.call.pan,
      );
      game.flightTick(0.16);
      check(!sync(game) && !fault.voice, "Landing persisted");
    }
  },
  async survey(rate, buffers) {
    const { check } = repeat128;
    const ctx = repeat128.context(rate, 3.8);
    const game = repeatTrialStart(),
      birds = new MeadowBirds(),
      fault = new BirdRepeat();
    birds.buffers = buffers;
    const sync = () => {
      const stuck = fault.sync(ctx, game, true, birds);
      birds.sync(ctx, game, !stuck, false);
    };
    sync();
    const before = ctx.suspend(1.43),
      filing = ctx.suspend(1.77);
    const rendering = ctx.startRendering();
    await before;
    sync();
    game.x += 4 * Y;
    await ctx.resume();
    await filing;
    sync();
    const origin = ctx.currentTime;
    const heard = birds.sample(origin);
    check(
      heard.index === 1 && heard.pan !== birds.note.pan && heard.rate !== 1,
      "Actual moving bird",
    );
    game.scenery.warning = 1;
    sync();
    check(
      !birds.voice &&
        Math.abs(fault.voice.panner.pan.value - heard.pan) < 1e-6 &&
        fault.call.rate === heard.rate &&
        fault.call.index === heard.index,
      "Lost pitch or position",
    );
    const tape = fault.tape;
    const sample = tape.getChannelData(0);
    const src = buffers[heard.index].getChannelData(0);
    const start =
      Math.round(heard.offset * rate) - Math.ceil(0.075 * heard.rate * rate);
    for (let i = 100; i < 3500; i += 173) {
      const pos = start + (i * rate * heard.rate) / 48000,
        j = Math.floor(pos);
      const expected = src[j] + (src[j + 1] - src[j]) * (pos - j);
      check(
        Math.abs(sample[i] - expected) < 0.00001,
        "Wrong source samples or rate",
      );
    }
    const bursts = [
      [0, 2],
      [0.58, 3],
      [1.22, 4],
    ];
    repeat128.verifyTape(fault, bursts);
    await ctx.resume();
    repeat128.verifyOutput(await rendering, origin, bursts, heard.pan);
    return tape;
  },
  async reload(buffers) {
    const { check } = repeat128;
    const game = repeatTrialStart();
    game.arrive(AA.lift.x);
    game.deliver();
    for (let i = 0; i < 120; i++) game.advanceClock();
    const restored = NA.restore(game.serialize());
    const frame = signalFrame(restored);
    check(
      frame.kind === "warning" && restored.scenery.warning === 120,
      "Saved gap between bursts",
    );
    const ctx = repeat128.context(48000, 0.8);
    const birds = new MeadowBirds(),
      fault = new BirdRepeat();
    birds.buffers = buffers;
    fault.sync(ctx, restored, true, birds);
    check(fault.voice && fault.call.index === 0, "No fallback on reload");
    repeat128.verifyOutput(
      await ctx.startRendering(),
      0,
      [[1.22 - frame.seconds, 4]],
      fault.call.pan,
    );

    // Cut through a quiet gap, using only samples from this bird. A
    // different call or an all-zero fragment would lose the effect.
    const near = ctx.createBuffer(1, 24000, 48000);
    near.getChannelData(0).fill(0.25, 8000, 16000);
    const cut = birdFragment(near, { offset: 0.45, rate: 1 });
    check(
      cut[1800] === 0.25 && !cut[0] && !cut.at(-1),
      "Quiet tail lost the bird",
    );
  },
  async interrupts(buffers) {
    const { check } = repeat128;
    const ctx = repeat128.context(48000, 1.1);
    const game = repeatTrialStart(),
      fault = new BirdRepeat(),
      birds = new MeadowBirds();
    birds.buffers = buffers;
    game.scenery.warning = 71;
    const sync = (enabled = true) => fault.sync(ctx, game, enabled, birds);
    sync();
    check(fault.call.index === 0, "Silent gap without prior bird");
    const tape = fault.tape;
    for (const tick of [71, 148]) {
      game.scenery.warning = tick;
      sync(false);
      check(!fault.voice && tape === fault.tape, "Muted sample");
      sync();
      check(
        Math.abs(fault.voice.origin + (tick - 1) / 120) < 1e-6,
        "Resume from saved phase",
      );
      game.y = (t + 2) * Y;
      sync();
      check(!fault.voice && tape === fault.tape, "Clock frozen underground");
      game.y = t * Y;
    }
    sync();
    game.scenery.warning = 295;
    sync();
    check(
      signalSlip(signalFrame(game)) && !fault.voice && !fault.tape,
      "Fourth slip should be silent",
    );
    game.scenery.warning = 360;
    game.scenery.collapse = 1;
    sync();
    check(!fault.voice, "Collapse");
    const out = await ctx.startRendering();
    check(!out.getChannelData(0).some(Math.abs), "Stopped source leaked");
  },
  async test() {
    for (const rate of [44100, 48000]) {
      const birds = new MeadowBirds();
      const ctx = repeat128.context(rate, 1);
      birds.warm(ctx);
      await birds.loading;
      await repeat128.landings(rate, birds.buffers);
      await repeat128.survey(rate, birds.buffers);
      if (rate === 48000) {
        await repeat128.interrupts(birds.buffers);
        await repeat128.reload(birds.buffers);
      }
    }
    return true;
  },
};
