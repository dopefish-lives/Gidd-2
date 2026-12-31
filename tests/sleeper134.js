// Test response only. Observe the actual audio starts, fades, and stops.
window.sleeper134 = (() => {
  const starts = new WeakMap(),
    stops = new WeakMap(),
    fades = new WeakMap();
  let serial = 0,
    crossing;
  return {
    previous() {
      const game = surfTrialStart();
      if (!tuneReceiver(game, 18)) throw Error("Missing Åsby");
      for (let i = 0; i < 840; i++) game.advanceClock();
      const save = JSON.parse(game.serialize());
      delete save.broadcast.departure;
      return JSON.stringify(save);
    },
    capture() {
      sleeper134.save = k.serialize();
    },
    watch() {
      const { start, stop } = AudioBufferSourceNode.prototype;
      const { setTargetAtTime } = AudioParam.prototype;
      AudioBufferSourceNode.prototype.start = function (...args) {
        const result = start.apply(this, args);
        if (this.loop && this.loopEnd === 120)
          starts.set(this, { id: ++serial, when: args[0], offset: args[1] });
        return result;
      };
      AudioBufferSourceNode.prototype.stop = function (...args) {
        const result = stop.apply(this, args);
        if (starts.has(this)) stops.set(this, args[0]);
        return result;
      };
      AudioParam.prototype.setTargetAtTime = function (...args) {
        const result = setTargetAtTime.apply(this, args);
        fades.set(this, args);
        return result;
      };
    },
    state() {
      const voice = score.active;
      return {
        channel: k.broadcast.channel,
        clock: k.clock,
        departure: k.broadcast.departure ?? null,
        history: [k.logs, k.credits, k.career.outcome, k.scenery.collapse],
        paused: zA,
        muted: hA.muted,
        music: musicSettings.volume,
        region: score.region,
        track: score.track,
        source: voice ? starts.get(voice.source)?.id : null,
        sources: score.sources.size,
        remote: remoteSound.channel ?? null,
        ambience: !!remoteSound.bed,
        express: !!remoteSound.express,
        level: remoteSound.level,
        birds: !!meadowBirds.voice,
        mill: millSound.sources.length,
        machinery: millSound.level,
      };
    },
    energy() {
      const { source } = score.active;
      const { buffer } = source;
      if (
        source.context !== hA.context ||
        !starts.has(source) ||
        buffer.numberOfChannels !== 2 ||
        buffer.duration !== 120 ||
        buffer.sampleRate !== 48000 ||
        score.buffers.get(score.track) !== buffer ||
        score.buffers.size > 2
      )
        throw Error("Wrong loop for " + score.track);
      return [0, 1].map((side) => {
        const samples = buffer.getChannelData(side);
        let energy = 0;
        for (let i = 0; i < samples.length; i += 1201)
          energy += samples[i] ** 2;
        if (!(energy > 0)) throw Error("Silent channel for " + score.track);
        return energy;
      });
    },
    mark() {
      crossing = { voice: score.active, now: hA.context.currentTime };
    },
    crossed() {
      const old = crossing.voice,
        next = score.active;
      const from = starts.get(old.source),
        to = starts.get(next.source);
      const down = fades.get(old.gain.gain),
        up = fades.get(next.gain.gain);
      const phase = (from.offset + to.when - from.when) % 120;
      const error = Math.abs(((to.offset - phase + 180) % 120) - 60);
      if (
        to.id === from.id ||
        !(to.when - crossing.now >= 1.25) ||
        !(error < 1 / 48000) ||
        stops.get(old.source) !== to.when + 5 ||
        down[0] !== 0 ||
        up[0] !== 1 ||
        down[1] !== to.when ||
        up[1] !== to.when ||
        down[2] !== 0.78 ||
        up[2] !== 0.78
      )
        throw Error("Incorrect score transition to " + score.track);
      crossing = undefined;
      return true;
    },
  };
})();
