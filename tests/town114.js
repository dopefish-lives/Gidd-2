// Test response only. Observe the actual buffers used by the game during play.
window.town114 = {
  practice() {
    const save = k.serialize();
    const game = NA.restore(save);
    if (
      game.depth !== 0 ||
      game.ladderBelow(game.y) < 0 ||
      !game.network.stops.some(
        (stop) => stop.name === "Soundcheck" && game.network.safe(game, stop),
      )
    )
      throw Error("Invalid soundcheck practice start");
    return save;
  },
  state() {
    return {
      town: k.atLift,
      checkpoint: !!k.atStop,
      region: score.region,
      track: score.track,
      playing: !!score.active,
      sources: score.sources.size,
      seconds: score.position(hA.context?.currentTime ?? 0),
      paused: zA,
      muted: hA.muted,
    };
  },
  checkLoop() {
    const source = score.active.source;
    const buffer = source.buffer;
    if (score.buffers.size > 2 || score.buffers.get(score.track) !== buffer)
      throw Error("Wrong cached recording for " + score.track);
    if (
      !source.loop ||
      source.loopEnd !== 120 ||
      buffer.numberOfChannels !== 2 ||
      buffer.sampleRate !== 48000 ||
      buffer.duration !== 120
    )
      throw Error("Invalid playback loop for " + score.track);
    for (let i = 0; i < 2; i++) {
      const samples = buffer.getChannelData(i);
      if (Math.abs(samples[0] - samples.at(-1)) > 0.035)
        throw Error("Loop discontinuity for " + score.track);
    }
    // A changed label must also correspond to different audio.
    const left = buffer.getChannelData(0);
    return [3, 11, 23, 47, 71, 97].map((s) => left[s * buffer.sampleRate]);
  },
};
