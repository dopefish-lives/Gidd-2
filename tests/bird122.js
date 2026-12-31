// Test build only. Capture the offsets actually submitted to Web Audio.
const birdStarts = new WeakMap();
const birdStart = AudioBufferSourceNode.prototype.start;
AudioBufferSourceNode.prototype.start = function (...args) {
  const result = birdStart.apply(this, args);
  if (this.loop && this.buffer?.duration === 10)
    birdStarts.set(this, { time: args[0], offset: args[1] });
  return result;
};

window.bird122 = {
  async render() {
    function check(ok, text) {
      if (!ok) throw Error(text);
    }
    const room = { x: 87, y: t + 89, side: -1 };
    const game = {
      broadcast: room,
      scenery: { collapse: collapseLength },
      x: (room.x + 9.5) * Y,
      y: room.y * Y,
    };
    const bird = new ReceiverBird();
    function offline(seconds, rate = 48000) {
      const context = new OfflineAudioContext(2, seconds * rate, rate);
      // Offline graphs are wired before rendering. Let the usual running
      // state guard pass while scheduling the first frame.
      Object.defineProperty(context, "state", { value: "running" });
      return context;
    }
    const context = offline(20);
    const sync = () => bird.sync(context, game, true, false);
    for (const change of [
      { broadcast: undefined },
      { broadcast: { ...room, scrapped: true } },
      { scenery: { collapse: collapseLength - 1 } },
      { inMine: true },
      { x: (room.x - 24) * Y },
      { x: (room.x + 19 + 24) * Y },
      { y: (room.y - 8 - 24) * Y },
      { y: (room.y + 24) * Y },
      { x: (room.x - 18) * Y, y: (room.y + 18) * Y },
    ]) {
      bird.sync(context, { ...game, ...change }, true, false);
      check(!bird.loading && !bird.voice, "Spurious receiver");
    }
    sync();
    bird.sync(context, game, false, false);
    await bird.loading;
    check(!bird.voice, "Decode started audio after mute");
    const tape = bird.buffer;
    check(
      tape.duration === 10 && tape.numberOfChannels === 1 && tape.sampleRate === 48000,
      "Receiver tape format",
    );
    const data = tape.getChannelData(0);
    const calls = [0.35, 2.42, 5.2, 5.62].map((s) => Math.round(s * 48000));
    for (const start of calls)
      check(data.subarray(start, start + 480).some(Math.abs), "Missing call at " + start);
    check(
      data.every((v, i) => !v || calls.some((s) => i >= s && i < s + 13920)),
      "Unexpected signal between calls or in the long silence",
    );
    sync();
    const repeated = await context.startRendering();
    const pcm = repeated.getChannelData(0);
    let power = 0;
    let error = 0;
    for (let i = 0; i < tape.length; i++) {
      power += pcm[i] ** 2;
      error += (pcm[i] - pcm[i + tape.length]) ** 2;
    }
    check(power > 1 && error / power < 1e-6, "Ten-second loop mismatch");

    // Measure both channels after the filter, panner and gain. Compare
    // adjacent-sample energy to distinguish muffling from lower volume.
    async function listen(dx, speaking = false, warning = false) {
      const ctx = offline(1, 44100);
      const mixer = new ReceiverBird();
      mixer.buffer = tape;
      if (warning) mixer.warn(ctx, 1);
      mixer.sync(ctx, { ...game, x: game.x + dx * Y }, true, speaking);
      const result = await ctx.startRendering();
      let total = 0;
      let high = 0;
      const [left, right] = [0, 1].map((i) => {
        const samples = result.getChannelData(i);
        let energy = 0;
        for (let j = 1; j < samples.length; j++) {
          energy += samples[j] ** 2;
          high += (samples[j] - samples[j - 1]) ** 2;
        }
        total += energy;
        return energy;
      });
      return { left, right, level: Math.sqrt(total), brightness: high / total };
    }
    const middle = await listen(0);
    const west = await listen(-25);
    const east = await listen(25);
    check(Math.abs(middle.left - middle.right) < 1e-5, "Center bearing");
    check(west.right > 4 * west.left && east.left > 4 * east.right, "Wrong bearing");
    check(west.level < middle.level && west.brightness < middle.brightness, "Wall filter");
    for (const [voice, warning] of [[true, false], [false, true], [true, true]]) {
      const quiet = await listen(-25, voice, warning);
      check(Math.abs(quiet.level / west.level - 0.25) < 0.001, "Incorrect ducking");
    }
    const live = offline(1);
    const monitor = new ReceiverBird();
    monitor.buffer = tape;
    monitor.sync(live, game, true, false);
    const original = monitor.voice;
    room.inspected = true;
    monitor.sync(live, game, true, false);
    check(original && monitor.voice === original, "Inspection restarted the tape");
    room.scrapped = true;
    monitor.sync(live, game, true, false);
    check(!monitor.voice, "Scrapped receiver still active");
    check((await live.startRendering()).getChannelData(0).every((v) => !v), "Leaked audio");
  },

  state() {
    const voice = relayBird.voice;
    return {
      playing: !!voice,
      start: voice && birdStarts.get(voice.source),
      now: hA.context?.currentTime,
      offset: relayBird.offset,
      gain: voice?.gain.gain.value,
      pan: voice?.panner.pan.value,
      speaking: !!cV.active?.source,
      warning: relayBird.warningUntil > hA.context?.currentTime,
      music: !!score.active,
      paused: zA,
      muted: hA.muted,
    };
  },
  speak() {
    cV.stop();
    cV.preview("47-shaft-3");
  },
  warn() {
    hA.serviceSignal("pipe", -1);
  },
  hide(hidden) {
    Object.defineProperty(document, "hidden", { configurable: true, value: hidden });
    document.dispatchEvent(new Event("visibilitychange"));
  },
};
