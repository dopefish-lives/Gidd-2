// Test response only. Exercise the production scheduler, buffers, and stereo graph.
window.lake127 = {
  previous: () => millTrialStart().serialize(),
  capture() {
    lake127.save = k.serialize();
  },
  ready: () =>
    Promise.all([meadowBirds.loading, millSound.loading]).then(() => true),
  state() {
    return {
      x: k.x / Y,
      depth: k.depth,
      shift: k.groveSeed,
      lift: k.site === "lift",
      logs: k.logs,
      collapse: k.scenery.collapse,
      warning: k.scenery.warning,
      music: musicSettings.volume,
      muted: hA.muted,
      position: meadowBirds.position(hA.context?.currentTime ?? 0),
      active: !!meadowBirds.voice,
      queued: !!(meadowBirds.note || meadowBirds.calls?.answerSide),
      level: meadowBirds.level,
      mill: millSound.sources.length,
      broadcast: !!k.broadcast,
    };
  },
  hide(hidden) {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: hidden,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  },
  check(ok, reason) {
    if (!ok) throw Error(reason);
  },
  offline(rate, seconds) {
    const ctx = new OfflineAudioContext(2, rate * seconds, rate);
    // Let sync schedule the first source before offline rendering starts.
    Object.defineProperty(ctx, "state", { value: "running" });
    return ctx;
  },
  sequence() {
    const { check } = lake127;
    check(
      lakeCalls.length === 5 &&
        lakeCalls[0] === EG &&
        new Set(lakeCalls).size === 5,
      "Arrival chirp plus four new calls",
    );
    let far = 0;
    for (let seed = 0; seed < 80; seed++) {
      const calls = new LakeCalls(seed);
      let prev;
      for (let i = 0; i < 10; i++) {
        const heard = new Set();
        for (let j = 0; j < 5; j++) {
          const note = calls.next();
          check(
            note.index !== prev?.index && !heard.has(note.index),
            "Repeated phrase",
          );
          check(
            note.rate >= 0.929 && note.rate <= 1.071 && note.gap > 0,
            "Invalid pace",
          );
          check(
            Math.abs(note.pan) > 0.25 && Math.abs(note.pan) <= 0.81,
            "Bearing",
          );
          if (note.far) {
            check(
              prev && !prev.far && prev.pan * note.pan < 0 && note.gap < 1.24,
              "Wrong bank or chain of replies",
            );
            far++;
          }
          heard.add(note.index);
          prev = note;
        }
      }
    }
    check(far > 800 && far < 1400, "Expected occasional replies");
  },
  // Let each call finish in Web Audio, then run one frame to schedule the next.
  async chorus(rate) {
    const { check } = lake127;
    const ctx = lake127.offline(rate, 19);
    const game = lakeTrialStart();
    const mixer = new MeadowBirds();
    const sync = () => mixer.sync(ctx, game, true, false);
    sync();
    await mixer.loading;
    sync();
    const clips = [];
    let rendering;
    for (let i = 0; i < 6; i++) {
      const { start, source, filter } = mixer.voice;
      const { index, far, rate: speed, pan } = mixer.note;
      check(
        !source.loop &&
          source.playbackRate.value > 0.92 &&
          source.buffer.numberOfChannels === 1,
        "Call source",
      );
      check(
        filter.frequency.value === (far ? 4100 : 9800),
        "Near vs. far filter",
      );
      const end = start + source.buffer.duration / speed;
      check(end < 19 && start > (clips.at(-1)?.end ?? 0), "Call timing");
      clips.push({ index, start, end, pan, far });
      const stop = ctx.suspend(end + 1 / 60);
      // Queue each stop while the offline renderer is still suspended.
      // Otherwise it can finish the whole chorus before the next iteration.
      if (rendering) await ctx.resume();
      else rendering = ctx.startRendering();
      await stop;
      sync();
    }
    await ctx.resume();
    const audio = await rendering;
    const energy = (channel, a, b) =>
      audio
        .getChannelData(channel)
        .subarray(Math.ceil(a * rate), Math.floor(b * rate))
        .reduce((sum, v) => sum + v * v, 0);
    check(new Set(clips.map((c) => c.index)).size === 5, "Missing bird");
    check(
      clips[0].pan < 0 && clips[1].far && clips[1].pan > 0,
      "Practice opening",
    );
    let last = 0,
      previous;
    for (const { start, end, pan, far } of clips) {
      const left = energy(0, start, end),
        right = energy(1, start, end);
      const rms = Math.sqrt((left + right) / ((end - start) * rate));
      check(
        energy(0, last, start) + energy(1, last, start) < 1e-8,
        "Unexpected call between phrases",
      );
      check(rms > 0.002 && rms < 0.05, "Silent or excessive level");
      check(
        pan < 0 ? left > 2 * right : right > 2 * left,
        "Incorrect rendered direction",
      );
      if (far) check(rms < previous, "Answer overwhelmed lead");
      last = end + 0.02;
      previous = rms;
    }
    return audio;
  },
  async lifecycle() {
    const { check } = lake127;
    const ctx = lake127.offline(48000, 6);
    const game = {
      groveSeed: 6,
      scenery: { collapse: 0, warning: 0 },
      x: 90 * Y,
      y: t * Y,
    };
    const birds = new MeadowBirds();
    const sync = (enabled = true, speaking = false) =>
      birds.sync(ctx, game, enabled, speaking);
    birds.sync(null, game, true, false);
    check(!birds.loading, "Loaded before audio unlock");
    sync();
    sync(false);
    await birds.loading;
    check(!birds.voice, "Late decode played through mute");
    sync();
    const first = birds.voice;
    for (const [depth, level] of [
      [2, 1],
      [5.5, 0.5],
      [8.3, 0.1],
      [0, 1],
    ]) {
      game.y = (t + depth) * Y;
      sync();
      check(
        Math.abs(birds.level - level) < 1e-6 && birds.voice === first,
        "Depth gain",
      );
    }
    sync(true, true);
    check(birds.level === 0.25, "Speech ducking");
    game.threat = true;
    sync();
    check(birds.level === 0.25, "Threat ducking");
    game.threat = false;
    game.scenery.warning = 180;
    sync();
    check(
      birds.level === 1 && birds.voice === first,
      "Warning changed the call",
    );
    const a = ctx.suspend(1.43),
      b = ctx.suspend(1.52),
      c = ctx.suspend(1.8),
      d = ctx.suspend(2.27),
      e = ctx.suspend(2.66),
      f = ctx.suspend(3.41),
      g = ctx.suspend(4.55);
    const rendered = ctx.startRendering();
    await a;
    sync();
    game.x += 4 * Y;
    sync();
    check(birds.voice.pan < birds.note.pan, "No parallax");
    await ctx.resume();
    await b;
    sync(false);
    const position = birds.offset,
      phrase = birds.note;
    check(position > 0 && !birds.voice, "Pause cut");
    await ctx.resume();
    await c;
    sync();
    check(
      birds.note === phrase &&
        Math.abs(birds.position(ctx.currentTime) - position) < 1e-6,
      "Lost phrase",
    );
    await ctx.resume();
    await d;
    sync();
    check(
      birds.note.far && birds.note.pan * phrase.pan < 0,
      "No answering bird",
    );
    const reply = birds.note;
    await ctx.resume();
    await e;
    sync(false);
    const gap = birds.offset;
    check(gap < 0, "Paused during gap");
    await ctx.resume();
    await f;
    sync();
    check(
      birds.note === reply &&
        Math.abs(birds.voice.start - (ctx.currentTime - gap)) < 1e-6,
      "Lost pending answer",
    );
    await ctx.resume();
    await g;
    game.y = (t + 9) * Y;
    sync();
    check(
      !birds.note && !birds.voice && !birds.calls.answerSide,
      "Call below 9 m",
    );
    game.y = t * Y;
    for (const flag of ["inMine", "beaFlight"]) {
      game[flag] = true;
      sync();
      check(!birds.voice, "Bird in " + flag);
      game[flag] = false;
    }
    // Seed 6 opens with a near call and a pending far-bank answer.
    // Neither survives even the first tick of the permanent collapse.
    birds.reset();
    game.scenery.warning = warningLength;
    sync();
    check(
      birds.voice && !birds.note.far && birds.calls.answerSide && birds.level > 0,
      "Missing queued reply before collapse",
    );
    for (const tick of [1, 372, 606, 720]) {
      game.scenery.collapse = tick;
      sync();
      check(
        !birds.voice && !birds.note && !birds.calls?.answerSide && birds.level === 0,
        "Outdoor call at collapse tick " + tick,
      );
    }
    game.scenery.collapse = 0;
    sync();
    birds.reset();
    check(
      !birds.voice && !birds.calls && !birds.offset && !birds.note,
      "Shift reset",
    );
    await ctx.resume();
    const left = (await rendered).getChannelData(0);
    const heard = (a, b) =>
      left.subarray(a * 48000, b * 48000).some((v) => Math.abs(v) > 0.00001);
    check(
      heard(1.42, 1.51) && !heard(1.56, 1.78) && heard(1.83, 2.1),
      "Paused mid-phrase",
    );
    check(
      !heard(2.4, 3.8) && heard(4.1, 4.52) && !heard(4.6, 6),
      "Reply or depth leak",
    );
  },
  async test() {
    lake127.sequence();
    for (const rate of [44100, 48000]) await lake127.chorus(rate);
    await lake127.lifecycle();
    return true;
  },
};
