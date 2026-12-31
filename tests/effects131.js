// Exercise the same Web Audio buffer and two foreground passes used by the game.
window.testEffects131 = async function () {
  function check(condition, name) {
    if (!condition) throw Error(name);
  }
  const game = systemTrialStart();
  const clock = game.scenery;
  function peak(pcm, rate, from, to) {
    let high = 0;
    for (let i = Math.round(from * rate); i < Math.round(to * rate); i++)
      high = Math.max(high, Math.abs(pcm[i]));
    return high;
  }

  for (const rate of [44100, 48000]) {
    const audio = new OfflineAudioContext(1, rate * 5, rate);
    const sound = new SystemSound();
    // Offline contexts stay suspended until the graph is ready to render.
    const host = {
      state: "running",
      destination: audio.destination,
      createBuffer: (...args) => audio.createBuffer(...args),
      createBufferSource: () => audio.createBufferSource(),
      currentTime: 0,
    };
    clock.collapse = 0;
    sound.sync(host, game, true);
    check(!sound.voice, "Sound before the collapse");
    clock.collapse = 12;
    host.currentTime = 0.1;
    sound.sync(host, { scenery: clock, inMine: true, y: game.y }, true);
    check(!sound.voice, "Sound in a separate mine");
    game.y += Y + 1;
    sound.sync(host, game, true);
    check(!sound.voice, "Sound below the surface");
    game.y -= Y + 1;
    sound.sync(host, game, true);
    const voice = sound.voice;
    check(voice && !voice.source.loop, "Missing or looping diagnostics");
    clock.collapse = 24;
    host.currentTime = 0.2;
    sound.sync(host, game, true);
    check(sound.voice === voice, "Two sources on successive frames");

    const tape = sound.tape.getChannelData(0);
    const fragment = Math.round(sound.tape.sampleRate * 0.06);
    const jam = Math.round(sound.tape.sampleRate * 3.68);
    const slice = tape.subarray(jam, jam + fragment);
    check(slice.some(x => Math.abs(x) > 0.1), "Empty stuck sample");
    for (let copy = 1; copy < 6; copy++)
      check(slice.every((x, i) => x === tape[jam + copy * fragment + i]),
        "Different PCM in repeat " + copy);

    const pcm = (await audio.startRendering()).getChannelData(0);
    const level = (from, to) => peak(pcm, rate, from, to);
    for (const at of [0.25, 2.05, 2.215, 3.5])
      check(level(at - 0.01, at - 0.001) < 0.001 && level(at, at + 0.01) > 0.08,
        "Strike onset at " + at + " on " + rate);
    check(level(0.58, 2.04) === 0 && level(2.46, 3.49) === 0 &&
      level(4.35, 5) === 0, "Noise between or after alerts");
    check(level(3.5, 3.56) > level(0.25, 0.31) && level(0, 5) < 0.38,
      "Fatal hit or headroom");
    sound.reset();
    check(!sound.voice, "Source survived a new shift");
  }

  // Draw the two real plant layers on transparent canvases, so the sky,
  // characters, and HUD cannot account for the differences we measure.
  function grove(tick, reduced = false, width = 672) {
    const left = Math.round(game.x - width * 0.36);
    clock.collapse = tick;
    const feed = foliageSignal(game, left, width, reduced);
    const layer = () => {
      const ctx = oq(width, 256);
      ctx.imageSmoothingEnabled = false;
      ctx.translate(-left, 24);
      return ctx;
    };
    const trees = layer(), turf = layer();
    tG(trees, game, left, left + width, 3, undefined, feed);
    if (feed) feed.turf(turf, game);
    else pG(turf, game, left, left + width);
    return {
      canopy: trees.getImageData(0, 0, width, 170).data,
      field: trees.getImageData(0, 192, width, 24).data,
      turf: turf.getImageData(0, 216, width, 24).data,
    };
  }
  function green(pixels) {
    let count = 0;
    for (let i = 0; i < pixels.length; i += 4)
      if (pixels[i + 1] > pixels[i] + 20 && pixels[i + 1] > pixels[i + 2] + 20)
        count++;
    return count;
  }
  const same = (a, b) => a.length === b.length && a.every((v, i) => b[i] === v);
  const lake = grove(0), mask = nD.slice();
  const first = grove(29), failing = grove(350), quiet = grove(350, true);
  check(same(nD, mask), "Preview changed the flower hit mask");
  grove(390, false, 223);
  const repeat = grove(350), still = grove(350, true);
  const bare = grove(606), end = grove(720);
  for (const key of ["canopy", "field", "turf"]) {
    check(same(first[key], lake[key]), "Premature tear in " + key);
    check(same(failing[key], repeat[key]) && same(quiet[key], still[key]),
      "Nonrepeatable foliage after resize in " + key);
    check(!same(quiet[key], failing[key]), "Missing reduced motion in " + key);
    check(green(lake[key]) > green(failing[key]) && green(failing[key]) > green(bare[key]),
      "Missing partial loss in " + key);
    check(same(bare[key], end[key]), "Late tear in " + key);
  }
  check(!same(mask, nD) && !failingFoliage, "Dry hit mask or cache cleanup");
  return true;
};
