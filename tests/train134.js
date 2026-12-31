// Test response only. Freeze the sky to isolate the moving train and its reflection.
window.testTrain134 = async function () {
  function check(condition, reason) {
    if (!condition) throw Error(reason);
  }

  const original = sleeperTrialStart();
  const saved = JSON.parse(original.serialize());
  const departure = saved.clock;
  for (const [channel, clock] of [
    [18, null], [18, "1"], [18, -1], [18, departure + 1], [1, 0], [13, 0], [0, 0],
  ]) {
    Object.assign(saved.broadcast, { channel, departure: clock });
    try {
      NA.restore(JSON.stringify(saved));
      throw Error("Accepted invalid departure");
    } catch (error) {
      check(error.message === "Invalid train departure", error.message);
    }
  }

  const canvas = oq(672, 378);
  function frame(game, seconds, reduced = false) {
    game.clock = departure + seconds;
    canvas.clearRect(0, 0, 672, 378);
    drawSurfaceSignal(canvas, game, 3646, -27, 672, 3, reduced);
    const strip = (y, height) => canvas.getImageData(0, y + 27, 672, height).data;
    return { train: strip(84, 20), water: strip(171, 8), sky: strip(0, 75) };
  }
  function changes(a, b) {
    let count = 0;
    for (let i = 0; i < a.length; i += 4)
      if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) count++;
    return count;
  }
  const empty = frame(original, 12);
  const mid = frame(original, 5);
  check(changes(mid.train, empty.train) > 2000, "Empty viaduct");
  check(changes(mid.water, empty.water) > 250, "Missing lamp reflections");
  check(!changes(mid.sky, empty.sky), "Train altered sky");
  check(!tuneReceiver(original, 18) && trainPhase(original) === 5, "Restart on same channel");
  const game = NA.restore(original.serialize());
  check(trainPhase(game) === 5 && game.broadcast.departure === departure, "Lost timetable");
  check(changes(frame(game, 4).train, mid.train) > 500, "Stationary engine");
  check(!changes(frame(game, 10).train, empty.train), "Train never left");
  check(!changes(frame(game, 29).train, mid.train), "Next train missed");
  check(!changes(frame(game, 12, true).train, mid.train), "Reduced motion");

  // Decode the actual local tapes at their native rate, even on a 44.1 kHz device.
  const context = new OfflineAudioContext(2, 1, 44100);
  Object.defineProperties(context, {
    state: { value: "running" },
    currentTime: { value: 100, writable: true },
  });
  const sound = new RemoteSound();
  const names = ["express", "city", "gulls", "grass", "grove", "wind", "chains"];
  await Promise.all(names.map((name) => sound.prepare(context, name)));
  for (const name of names) {
    const tape = sound.buffers.get(name);
    check(tape.numberOfChannels === 2 && tape.sampleRate === 24000 &&
      (name === "express" ? tape.duration === 10 : tape.duration > 10), name);
    for (let c = 0; c < 2; c++) {
      const samples = tape.getChannelData(c);
      check(samples.some((v) => Math.abs(v) > 0.001), "Silent " + name);
      if (name !== "express")
        check(Math.abs(samples[0] - samples.at(-1)) < 0.01, "Loop join " + name);
    }
  }
  const start = context.createBufferSource.bind(context);
  const offsets = new WeakMap();
  context.createBufferSource = () => {
    const source = start();
    const play = source.start.bind(source);
    source.start = (when, offset) => {
      offsets.set(source, offset);
      play(when, offset);
    };
    return source;
  };
  function hear(phase, enabled = true, speaking = false, running = true) {
    game.clock = departure + phase;
    sound.sync(context, game, enabled, speaking, running);
  }
  hear(5);
  const express = sound.express.source;
  check(!express.loop && offsets.get(express) === 5 && sound.bed.loop, "Seek on reload");
  context.currentTime += 1;
  hear(6);
  check(sound.express.source === express, "Restart during crossing");
  hear(6, true, false, false);
  check(!sound.express && sound.bed, "Clock held in receiver");
  hear(6);
  check(offsets.get(sound.express.source) === 6, "Return from receiver");
  hear(10 + YA);
  check(!sound.express && sound.bed, "Sound after crossing");
  hear(27, true, true);
  check(offsets.get(sound.express.source) === 3 && sound.level === 0.25, "Next train or speech");
  hear(27, false);
  check(!sound.express && !sound.bed && sound.level === 0, "Mute");

  const surface = game.y;
  game.y = (t + 5.5) * Y;
  hear(27);
  check(sound.level === 0.5, "Sound underground");
  game.y = (t + 9) * Y;
  hear(27);
  check(!sound.bed && !sound.express, "Audible at 9 m");
  game.y = surface;
  for (const [name, ids] of [
    ["gulls", [1, 5, 15, 20]], ["grass", [6, 7, 14, 22]],
    ["grove", [4, 11, 16, 17]], ["wind", [2, 8, 19, 24]],
    ["chains", [10, 12, 21, 23]], ["city", [3, 9, 25]],
  ]) {
    for (const id of ids) {
      check(tuneReceiver(game, id) && game.broadcast.departure === undefined, "Retune " + id);
      hear(28);
      check(sound.bed.buffer === sound.buffers.get(name) && !sound.express, "Wrong tape " + id);
      check(!changes(frame(game, 5).train, frame(game, 12).train), "Stray train " + id);
    }
  }
  check(tuneReceiver(game, 18) && trainPhase(game) === 0, "Fresh timetable");
  sound.sync(context, game, true, false);
  check(offsets.get(sound.express.source) === 0, "Fresh train");
  sound.reset();
  check(!sound.bed && !sound.channel && !sound.express, "Reset");
  return true;
};
