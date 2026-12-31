// Test response only. Let the real Web Audio clock cross both loop seams.
window.mill126 = {
  async test() {
    const volume = musicSettings.volume;
    musicSettings.volume = 0;
    try {
      for (const rate of [48000, 44100]) {
        const check = (ok, label) => {
          if (!ok) throw Error(rate + " Hz: " + label);
        };
        const close = (a, b) => Math.abs(a - b) < 1 / rate;
        const game = millTrialStart();
        const mill = new MillSound();
        const ctx = new OfflineAudioContext(2, 15 * rate, rate);
        // Schedule the first frame before the offline renderer starts. Spy
        // only on this graph, leaving the game's live context untouched.
        Object.defineProperty(ctx, "state", { value: "running" });
        const offsets = new WeakMap();
        const create = ctx.createBufferSource.bind(ctx);
        ctx.createBufferSource = () => {
          const source = create();
          const start = source.start.bind(source);
          source.start = (...args) => {
            offsets.set(source, args[1] ?? 0);
            start(...args);
          };
          return source;
        };
        const sync = (enabled = true, speaking = false) =>
          mill.sync(ctx, game, enabled, speaking);
        game.y = t * Y;
        game.scenery.collapse = 1;
        mill.sync(null, game, true, false);
        check(!mill.sources.length && !mill.level, "no audio context");
        game.scenery.warning = 1;
        game.scenery.collapse = 0;
        sync();
        check(!mill.sources.length, "warning started machines");
        game.scenery.warning = warningLength;
        game.scenery.collapse = 1;
        sync();
        const pending = mill.loading;
        sync(false);
        await pending;
        check(!mill.sources.length, "late decode bypassed mute");
        sync();
        const initial = mill.sources.slice();
        check(
          initial.length === 2 && mill.level === 1,
          "first tick with music off",
        );
        const periods = [11.7, 8.3];
        periods.forEach((seconds, i) => {
          const buffer = mill.buffers[i];
          check(
            buffer.sampleRate === 48000 && buffer.duration === seconds,
            "loop duration",
          );
          check(
            initial[i].loop &&
              initial[i].buffer === buffer &&
              offsets.get(initial[i]) === 0,
            "loop assignment or start",
          );
          const pcm = buffer.getChannelData(0);
          check(
            pcm.some(Math.abs) && Math.abs(pcm[0] - pcm.at(-1)) < 0.035,
            "silent or broken seam",
          );
        });

        game.scenery.collapse = collapseLength;
        for (const [depth, level] of [
          [2, 1],
          [5.5, 0.5],
          [0, 1],
        ]) {
          game.y = (t + depth) * Y;
          sync();
          check(close(mill.level, level), "gain at " + depth + " m");
        }
        Object.defineProperty(game, "threat", { writable: true, value: false });
        for (const [speech, threat] of [
          [true, false],
          [false, true],
          [true, true],
          [false, false],
        ]) {
          game.threat = threat;
          sync(true, speech);
          check(
            mill.level === (speech || threat ? 0.25 : 1),
            "speech or threat gain",
          );
        }
        check(
          initial.every((s, i) => mill.sources[i] === s),
          "gain change restarted loops",
        );

        // Times are rounded to rendering quanta. Compare with the actual
        // audio clock, not the requested suspension instants.
        const pause = ctx.suspend(12.5),
          resume = ctx.suspend(13),
          stop = ctx.suspend(14.5);
        const rendered = ctx.startRendering();
        await pause;
        const played = ctx.currentTime;
        sync(false);
        check(
          !mill.sources.length &&
            !mill.level &&
            close(mill.position(played), played),
          "pause clock",
        );
        await ctx.resume();
        await resume;
        check(
          close(mill.position(ctx.currentTime), played),
          "paused clock advanced",
        );
        sync();
        periods.forEach((seconds, i) =>
          check(
            close(offsets.get(mill.sources[i]), played % seconds),
            "resume offset " + seconds,
          ),
        );
        await ctx.resume();
        await stop;
        const position = mill.position(ctx.currentTime);
        for (const depth of [9, 14, 0]) {
          game.y = (t + depth) * Y;
          game.surface = depth === 0 ? {} : undefined;
          sync();
          check(
            !mill.sources.length && !mill.level,
            depth ? "deep ambience" : "legacy mine",
          );
          check(
            close(mill.position(ctx.currentTime + 1), position),
            "depth stop lost phase",
          );
        }
        game.surface = undefined;
        sync();
        check(mill.sources.length === 2, "surface return");
        mill.reset();
        check(
          !mill.sources.length && mill.position(ctx.currentTime) === 0,
          "shift reset",
        );
        await ctx.resume();
        const samples = (await rendered).getChannelData(0);
        const at = (a, b) => samples.subarray(a * rate, b * rate);
        check(
          at(12, 12.4).some(Math.abs) && at(14, 14.4).some(Math.abs),
          "missing playback",
        );
        check(
          !at(12.6, 12.9).some(Math.abs) && !at(14.6, 15).some(Math.abs),
          "audio leaked",
        );
      }
    } finally {
      musicSettings.volume = volume;
    }
    return true;
  },
};

// Observe starts, not requests. A muted effect must never reach Web Audio.
const millStart = AudioBufferSourceNode.prototype.start;
const millHits = [];
AudioBufferSourceNode.prototype.start = function (...args) {
  const result = millStart.apply(this, args);
  for (const [kind, buffer] of millSound.effects)
    if (this.buffer === buffer) millHits.push(kind);
  return result;
};
Object.assign(mill126, {
  ready: () => millSound.loading,
  effectsPlaying: () => millSound.playing.size,
  previous: () => mothsTrialStart().serialize(),
  capture() {
    mill126.save = k.serialize();
  },
  state() {
    return {
      x: k.x / Y,
      depth: k.depth,
      lift: k.site === "lift",
      shaft: k.ladderBelow(k.y) >= 0,
      logs: k.logs,
      scrap: k.amount(VA),
      copper: k.amount(CA),
      collapse: k.scenery.collapse,
      count: millSound.sources.length,
      gain: millSound.level,
      position: millSound.position(hA.context?.currentTime ?? 0),
      music: musicSettings.volume,
      muted: hA.muted,
      hits: millHits,
      paused: zA,
    };
  },
  hide(hidden) {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: hidden,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  },
  locker() {
    const { left, top, width, height } = MA.canvas.getBoundingClientRect();
    const origin = MA.worldPoint(left, top);
    const bin = k.network.facilities.rooms[0].bins[0];
    return [
      left + (((bin.x + 0.5) * Y - origin.x) * width) / MA.canvas.width,
      top + (((bin.y - 0.5) * Y - origin.y) * height) / MA.canvas.height,
    ];
  },
  actions() {
    const start = millHits.length;
    const game = millTrialStart();
    const strike = (type) => ({ type, force: 1, loot: new Map([[CA, 1]]) });
    const events = ["chip", "cut", "reward", "land"].map(strike);
    game.scenery.collapse = 605;
    hA.play(events, game);
    if (millHits.length !== start) throw Error("Early switch");
    game.scenery.collapse = 606;
    game.loosePickup = true;
    hA.play(events, game);
    if (millHits.slice(start).join() !== "chip,cut,land,reward")
      throw Error("Lost or doubled payout");
    hA.play([], game);
    hA.cargo(VA, "reject");
    hA.cargo(VA, "land");
    if (millHits.slice(start + 4).join() !== "reward")
      throw Error("Pickup or cargo routing");
    for (const [kind, buffer] of millSound.effects) {
      const samples = buffer.getChannelData(0);
      if (
        samples[0] ||
        samples.at(-1) ||
        !samples.some((v) => Math.abs(v) > 0.1) ||
        !samples.every((v) => Number.isFinite(v) && Math.abs(v) < 0.4)
      )
        throw Error("Invalid effect " + kind);
    }
  },
});
