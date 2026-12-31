// Test response only. Exercise the real mixer on a clock that can jump over
// minutes of play, then decode every early arrangement in the browser.
window.rotation114 = async () => {
  function check(ok, label) {
    if (!ok) throw Error(label);
  }
  const groups = {
    meadow: ["meadow", "orchard", "jetty"],
    shale: ["shale", "shale2", "shale3"],
  };
  // Each first choice, and every allowed successor, must be reachable.
  for (const [region, tracks] of Object.entries(groups)) {
    for (const last of [undefined, ...tracks]) {
      const expected = tracks.filter((track) => track !== last);
      for (let i = 0; i < expected.length; i++) {
        const player = new DescentScore(() => (i + 0.5) / expected.length);
        if (last) player.lastPlayed.set(region, last);
        check(player.choose(region) === expected[i], region + " after " + last);
      }
    }
  }

  const starts = [];
  const clock = {
    state: "running",
    currentTime: 0,
    createGain() {
      return {
        context: clock,
        gain: { setTargetAtTime() {}, setValueAtTime() {} },
        connect() {},
        disconnect() {},
      };
    },
    createBufferSource() {
      return {
        start(when, offset) {
          starts.push([this.buffer, when, offset]);
        },
        stop() {},
        connect() {},
        disconnect() {},
      };
    },
  };
  const mix = new DescentScore(() => 0);
  for (const track of Object.keys(descentMusic)) mix.buffers.set(track, track);
  function at(time, depth, track, playing = true) {
    clock.currentTime = time;
    mix.sync(clock, { depth, layer: depth > 320 ? 2 : 1 }, playing, false);
    check(
      mix.track === track,
      "Expected " + track + " at " + time + ", got " + mix.track,
    );
  }

  at(0, 0, "meadow");
  at(10, 9, "meadow");
  at(11, 8, "meadow");
  check(!mix.lastPlayed.has("shale"), "Aborted descent used a play");
  at(117, 0, "meadow");
  check(mix.candidate.track === "orchard", "Prefetch one bar ahead");
  at(119, 0, "meadow", false);
  at(179, 0, "meadow");
  at(179.99, 0, "meadow");
  at(180, 0, "orchard");
  check(starts.length === 3 && starts[2][2] === 0, "Paused rotation clock");
  // An entry near the global wrap plays a full 120 s of its own. A real
  // crossing takes precedence over a prefetched replacement at the boundary.
  at(298, 14, "orchard");
  at(299.25, 14, "shale");
  check(starts.at(-1)[2] === 119.25, "Lost phrase on descent");
  at(300, 14, "shale");
  at(419.24, 14, "shale");
  at(419.25, 14, "shale2");
  check(starts.at(-1)[2] === 119.25, "Lost phrase on variation");
  at(536.25, 14, "shale2");
  at(538.75, 0, "shale2");
  at(539.25, 0, "shale2");
  at(540, 0, "meadow");
  check(mix.lastPlayed.get("shale") === "shale2", "Prefetch used a play");
  at(541, 333, "meadow");
  at(542.25, 333, "stone");
  const count = starts.length;
  at(902.25, 333, "stone");
  check(starts.length === count, "Deep theme restarted");
  at(903, 14, "stone");
  at(904.25, 14, "shale");
  mix.reset();
  at(905, 0, "orchard");
  check(starts.at(-1)[2] === 0, "New shift starts on first beat");

  const context = new OfflineAudioContext(2, 1, 48000);
  const player = new DescentScore();
  const signatures = new Set();
  for (const track of Object.values(groups).flat()) {
    player.candidate = { track };
    await player.prepare(context, track);
    const loop = player.buffers.get(track);
    check(loop?.duration === 120 && loop.numberOfChannels === 2, track);
    check(player.buffers.size <= 2, "Decoded cache grew");
    if (player.track)
      check(player.buffers.has(player.track), "Playing loop evicted");
    for (const index of [0, 1]) {
      const samples = loop.getChannelData(index);
      check(Math.abs(samples[0] - samples.at(-1)) < 0.035, track + " join");
    }
    const left = loop.getChannelData(0);
    signatures.add(
      [8, 24, 48, 96].map((t) => left[t * loop.sampleRate]).join(),
    );
    player.track = track;
  }
  check(signatures.size === 6, "Duplicate recordings");
};
