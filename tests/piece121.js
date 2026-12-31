// Test response only. Jump over whole arrangements without relying on real time.
window.piece121 = async () => {
  function check(condition, label) {
    if (!condition) throw Error(label);
  }

  const clock = {
    state: "running",
    currentTime: 0,
    createGain() {
      return {
        context: clock,
        gain: {
          setTargetAtTime(value, when, fade) {
            this.fade = fade;
          },
          setValueAtTime() {},
        },
        connect() {},
        disconnect() {},
      };
    },
    createBufferSource() {
      return {
        start(when, offset) {
          this.offset = offset;
        },
        stop(when) {
          this.until = when;
        },
        connect() {},
        disconnect() {},
      };
    },
  };
  const game = { layer: 1, scenery: { warning: 0, collapse: 0 } };
  const mix = new DescentScore(() => 0);
  for (const track of Object.keys(descentMusic)) mix.buffers.set(track, track);

  function at(time, depth, track, playing = true) {
    clock.currentTime = time;
    game.depth = depth;
    mix.sync(clock, game, playing, false);
    check(mix.active?.source.buffer === track, "Wrong music at " + time);
  }
  function entry(offset, fade) {
    check(mix.active.source.offset === offset, "Phase at " + clock.currentTime);
    if (fade)
      check(mix.active.gain.gain.fade === fade, "Fade at " + clock.currentTime);
  }

  at(0, 0, "meadow");
  game.scenery.warning = warningLength - 1;
  at(118, 0, "meadow");
  check(mix.candidate.track === "orchard", "Expected an ordinary rotation");
  const lake = mix.active.source;
  game.scenery.warning++;
  game.scenery.collapse++;
  at(118.5, 0, "piece");
  entry(0, 0.04);
  check(
    mix.rotateAt === 120 && lake.until === 123.5,
    "First bar or lake release",
  );
  game.scenery.collapse = collapseLength;
  at(235.5, 8, "piece");
  check(mix.candidate.track === "pond", "Late Pond preparation");
  at(238.49, 5, "piece");
  at(238.5, 5, "pond");
  entry(0, 0.78);
  at(358.5, 5, "piece");
  entry(0, 0.78);
  at(360, 9, "piece");
  at(361, 8, "piece");
  at(362, 9, "piece");
  at(363.25, 9, "shale");
  entry(4.75, 0.78);
  at(365, 5, "shale");
  at(366, 6, "shale");
  at(367, 5, "shale");
  at(368.24, 5, "shale");
  at(368.25, 5, "pond");
  entry(9.75, 0.78);
  at(370, 0, undefined, false);
  at(470, 0, "pond");
  entry(11.5);
  at(588.24, 0, "pond");
  at(588.25, 0, "piece");
  entry(9.75, 0.78);

  // A new run, an inaudible collapse and a canceled decode must all leave
  // the first bar available. Simulate the pending request returning at depth.
  mix.reset();
  game.scenery.collapse = 0;
  at(600, 0, "orchard");
  game.scenery.collapse = 1;
  musicSettings.volume = 0;
  at(615, 0, undefined);
  musicSettings.volume = 0.55;
  mix.buffers.delete("piece");
  mix.loading.add("piece");
  at(620, 0, undefined);
  check(mix.candidate.track === "piece", "Muted failure used first bar");
  at(621, 12, "shale2");
  mix.buffers.set("piece", "piece");
  mix.loading.delete("piece");
  at(622, 12, "shale2");
  check(!mix.lastPlayed.has("worksite"), "Late decode used first bar");
  at(623, 0, "piece");
  entry(0, 0.04);

  // Break the picture just as two lake arrangements overlap.
  mix.reset();
  game.scenery.collapse = 0;
  at(700, 0, "meadow");
  const outgoing = mix.active;
  at(820, 0, "orchard");
  const incoming = mix.active;
  check(outgoing.gain.gain.fade === 0.78, "Ordinary rotation fade");
  game.scenery.collapse = 1;
  at(820.01, 0, "piece");
  entry(0, 0.04);
  check(
    outgoing.gain.gain.fade === 0.04 &&
      incoming.gain.gain.fade === 0.04 &&
      outgoing.source.until === 825,
    "Meadow lingered over first press strike",
  );

  // Exercise native 48 kHz decoding, output resampling and the actual wrap
  // of both worksite loops. Start as a resumed track just before its seam.
  for (const track of ["piece", "pond"]) {
    for (const rate of [44100, 48000]) {
      const context = new OfflineAudioContext(2, rate / 5, rate);
      const player = new DescentScore();
      player.bus = context.createGain();
      player.bus.connect(context.destination);
      player.lastPlayed.set("worksite", track);
      player.offset = 119.9;
      await player.prepare(context, track);
      const loop = player.buffers.get(track);
      check(
        loop?.duration === 120 && loop.sampleRate === 48000,
        track + " period",
      );
      player.enter(context, "worksite", loop, 0, track);
      const output = await context.startRendering();
      for (let i = 0; i < 2; i++) {
        const input = loop.getChannelData(i);
        const rendered = output.getChannelData(i);
        check(Math.abs(input[0] - input.at(-1)) < 0.035, track + " seam");
        check(
          Math.abs(rendered[rate / 10] - input[0]) < 0.001,
          track + " wrap at " + rate,
        );
      }
    }
  }

  const shift = signalTrialStart();
  shift.arrive(AA.lift.x);
  check(shift.deliver(), "Missing second survey");
  for (let i = 0; i < 217; i++) shift.scenery.tick(shift);
  return shift.serialize();
};
