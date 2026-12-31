// Test response only. Observe the actual start arguments that reach Web Audio.
// The mixer can report a new region before that recording has become audible.
const worksiteStarts = new WeakMap();
const worksiteStart = AudioBufferSourceNode.prototype.start;
let worksiteSequence = 0;
AudioBufferSourceNode.prototype.start = function (...args) {
  const result = worksiteStart.apply(this, args);
  if (this.loop)
    worksiteStarts.set(this, {
      id: ++worksiteSequence,
      when: args[0] ?? 0,
      offset: args[1] ?? 0,
      collapse: k.scenery.collapse,
      depth: k.depth,
    });
  return result;
};

window.worksite121 = {
  state() {
    const now = hA.context?.currentTime ?? 0;
    const source = score.active?.source;
    const pending = score.candidate;
    return {
      kind: signalFrame(k).kind,
      warning: k.scenery.warning,
      collapse: k.scenery.collapse,
      logs: k.logs,
      x: k.x / Y,
      ladder: k.ladderBelow(k.y) >= 0,
      depth: k.y / Y - t,
      muted: hA.muted,
      paused: zA,
      now,
      region: score.region,
      track: score.track,
      seconds: score.position(now),
      source: source ? worksiteStarts.get(source) : null,
      sources: score.sources.size,
      due:
        pending && pending.start <= score.elapsed(now) ? pending.track : null,
    };
  },
  // Measure both channels of the playing buffer. The two worksite names
  // must correspond to distinct recordings in the live decoder cache.
  energy() {
    const source = score.active.source;
    const buffer = source.buffer;
    if (
      !source.loop ||
      source.loopEnd !== 120 ||
      buffer.duration !== 120 ||
      buffer.sampleRate !== 48000 ||
      buffer.numberOfChannels !== 2 ||
      score.buffers.size > 2 ||
      score.buffers.get(score.track) !== buffer
    )
      throw Error("Invalid score buffer for " + score.track);
    return [0, 1].map((channel) => {
      const samples = buffer.getChannelData(channel);
      let sum = 0;
      for (let i = 0; i < samples.length; i += 1201) sum += samples[i] ** 2;
      if (!(sum > 0)) throw Error("Silent channel for " + score.track);
      return sum;
    });
  },
};
