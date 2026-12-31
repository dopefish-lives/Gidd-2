// Test response only. Exercise the normal ride controls and the live score.
window.tour113 = {
  checkLoop() {
    const source = score.active.source;
    const buffer = source.buffer;
    if (score.buffers.size > 2 || score.buffers.get(score.region) !== buffer)
      throw Error("Unexpected cache contents for " + score.region);
    if (
      !source.loop ||
      source.loopEnd !== 120 ||
      buffer.numberOfChannels !== 2 ||
      buffer.sampleRate !== 48000 ||
      buffer.duration !== 120
    )
      throw Error("Invalid loop for " + score.region);
    for (let i = 0; i < 2; i++) {
      const channel = buffer.getChannelData(i);
      if (Math.abs(channel[0] - channel.at(-1)) > 0.035)
        throw Error("Loop discontinuity for " + score.region);
    }
    return score.origin;
  },
  practice() {
    const save = k.serialize();
    const game = NA.restore(save);
    if (!game.atLift || game.network.stops.length !== 6)
      throw Error("Incomplete biome tour");
    for (const stop of game.network.stops)
      if (!game.network.safe(game, stop)) throw Error("Unsafe " + stop.name);
    return save;
  },
  state() {
    return {
      town: k.atLift,
      name: k.atStop?.name,
      biome: JQ[k.layer],
      depth: k.depth,
      safe: k.hp === Yq && !k.threat && !k.wading,
      playing: !!score.active,
      region: score.region,
    };
  },
};
