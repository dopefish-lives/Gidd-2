// The browser's simulated frame clock and the audio device's clock can drift.
// Compare the actual seek sent to Web Audio to the game tick at that start.
window.system131 = (() => {
  const starts = new WeakMap();
  const { start, stop } = AudioBufferSourceNode.prototype;
  let serial = 0,
    last;
  AudioBufferSourceNode.prototype.start = function (...args) {
    const result = start.apply(this, args);
    if (!this.buffer || this.buffer !== systemSound.tape) return result;
    starts.set(this, {
      id: ++serial,
      when: args[0] ?? 0,
      offset: args[1] ?? 0,
      tick: k.scenery.collapse,
      stopped: false,
    });
    return result;
  };
  AudioBufferSourceNode.prototype.stop = function (...args) {
    const result = stop.apply(this, args);
    if (starts.has(this)) starts.get(this).stopped = true;
    return result;
  };

  return {
    previous() {
      const game = channelTrialStart();
      for (let i = 0; i < 308; i++) game.advanceClock();
      return game.serialize();
    },
    capture() {
      system131.save = k.serialize();
    },
    ready: () => millSound.loading,
    state() {
      const voice = systemSound.voice;
      if (voice) {
        last = starts.get(voice.source);
        if (
          !last ||
          last.stopped ||
          !voice.source.buffer ||
          voice.source.context !== hA.context ||
          !Number.isFinite(voice.origin) ||
          Math.abs(last.when - last.offset - voice.origin) > 0.02 ||
          Math.abs(last.offset - last.tick / 120) > 0.02
        )
          throw Error("Wrong diagnostic start " + JSON.stringify(last));
      }
      return {
        x: k.x / Y,
        lift: k.site === "lift",
        tick: k.scenery.collapse,
        paused: zA,
        muted: hA.muted,
        music: musicSettings.volume,
        starts: serial,
        voice: voice ? last.id : null,
        offset: voice ? last.offset : null,
        stopped: last?.stopped ?? false,
        mill: millSound.sources.length,
        revealed: worksiteVisible(k),
        station: !!k.broadcast,
      };
    },
    visible() {
      // Check the title, channel badge, and message on the composited scene.
      // The tree is meant to cover part of the window's lower bevel.
      const { width, height } = MA.canvas;
      let index = -1;
      const ctx = {
        drawImage(image, x, y, ...extra) {
          if (extra.length) throw Error("Diagnostic was scaled");
          const w = image.width - 10,
            h = image.height - 18;
          const pixels = (canvas, left, top) =>
            canvas.getContext("2d").getImageData(left + 4, top + 4, w, h).data;
          const actual = pixels(MA.canvas, x, y);
          const expected = pixels(image, 0, 0);
          let same = 0;
          for (let i = 0; i < actual.length; i += 4)
            if (
              actual[i] === expected[i] &&
              actual[i + 1] === expected[i + 1] &&
              actual[i + 2] === expected[i + 2]
            )
              same++;
          if (same < 0.9 * w * h)
            throw Error("Hidden diagnostic at " + k.scenery.collapse);
          index = channelWindows.indexOf(image);
        },
      };
      drawChannelDiagnostics(ctx, k, width, height, Math.round(MA.camY));
      return index;
    },
  };
})();
