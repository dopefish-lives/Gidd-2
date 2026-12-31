// Test response only. Exercise a physical station before the browser visits the lift.
window.testFeed132 = async function () {
  function check(ok, label) {
    if (!ok) throw Error(label);
  }

  const game = broadcastTrialStart();
  const room = game.broadcast;
  const point = { x: room.x + 9, y: room.y - 2 };
  const away = game.x;
  game.arrive((point.x + 0.5) * Y, room.y);
  check(atReceiver(game) && !tuneReceiver(game, 13), "Uninspected receiver");
  const save = JSON.parse(game.serialize());
  function reject(inspected, channel) {
    Object.assign(save.broadcast, { inspected, channel });
    try {
      NA.restore(JSON.stringify(save));
    } catch (error) {
      if (error.message === "Invalid broadcast channel") return;
      throw error;
    }
    throw Error("Loaded an invalid channel");
  }
  reject(false, 13);
  reject(false, 0);
  reject(false, 18);
  for (const channel of [null, true, "13", -1, 13.5, 26]) reject(true, channel);

  room.inspected = true;
  game.arrive(away, room.y);
  check(!tuneReceiver(game, 13), "Remote access outside the lift");
  game.arrive((point.x + 0.5) * Y, room.y);
  const local = receiverField(game);
  const music = descentRegion(game);
  check(!tuneReceiver(game, 26) && !tuneReceiver(game, "13"), "Unavailable feed");
  check(tuneReceiver(game, 13) && !tuneReceiver(game, 13), "Desk selection");
  check(
    JSON.stringify(receiverField(game)) === JSON.stringify(local) &&
      local.level > 0 && music !== "meadow" && music === descentRegion(game),
    "Underground station loop or layer changed",
  );
  const scrap = game.amount(VA);
  const target = AE(game, point);
  check(!ri(game, target) && room.scrapped && !receiverField(game), "Salvage");
  check(!tuneReceiver(game, 0) && ri(game, target), "Old desk still active");
  game.arrive(AA.lift.x);
  const lift = NA.restore(game.serialize());
  check(
    lift.broadcast.scrapped && lakeOnAir(lift) && lift.amount(VA) === scrap + 10 &&
      XB(lift).some((entry) => entry.id === "line-13" && entry.unlocked),
    "Lost lake, scrap, or Codex after salvage",
  );
  check(tuneReceiver(lift, 0) && worksiteVisible(lift), "Lift copy lost");
  check(tuneReceiver(lift, 13) && !worksiteVisible(lift), "Lift retuning");

  // File the recorder without Finn. Compare the same camera and instant on
  // both sides of the switch, including the foreground cache and hover text.
  const town = boatTrialStart(false);
  for (let tick = 0; tick < collapseLength; tick++) town.advanceClock();
  town.broadcast.inspected = true;
  town.arrive(AA.lift.x);
  const before = JSON.parse(town.serialize());
  function picture(label) {
    const x = 3646, y = -27;
    const bg = oq(672, 378), fg = oq(672, 378);
    drawSurfaceSignal(bg, town, x, y, 672, 3, true);
    fg.translate(-x, -y);
    tG(fg, town, x, x + 672, 3);
    const pixels = fg.getImageData(0, 0, 672, 378).data;
    let green = 0;
    for (let i = 0; i < pixels.length; i += 4)
      if (pixels[i + 3] && pixels[i + 1] > pixels[i] + 30) green++;
    const { a, b } = OD(ND[0][0], ND[0][1], 0);
    check(JG(town, { x: a, y: b }, 0) === label, "Wrong insect");
    return { sky: bg.canvas.toDataURL(), grove: fg.canvas.toDataURL(), green };
  }
  const mill = picture("Soot moth");
  check(tuneReceiver(town, 13) && worksiteRevealed(town), "Lost story reveal");
  const lake = picture("Butterfly");
  check(lake.sky !== mill.sky && lake.green > mill.green + 1000, "Lake or leaves missing");
  const saved = NA.restore(town.serialize());
  saved.advanceClock();
  check(
    lakeOnAir(saved) && saved.scenery.collapse === 720 && saved.logs === 2 &&
      saved.credits === 140 && saved.career.outcome === "assigned" &&
      !boatPending(saved, "boatFinn") && boatPending(saved, "boatBea") &&
      boatPending(saved, "boatNia") && boatPending(saved, "boatMos"),
    "Recorder route changed",
  );
  check(tuneReceiver(town, 0), "Cannot cut the feed");
  const back = picture("Soot moth");
  check(back.sky === mill.sky && back.grove === mill.grove, "Wrong return frame");
  const after = JSON.parse(town.serialize());
  delete after.broadcast.channel;
  check(JSON.stringify(before) === JSON.stringify(after), "Tuning changed the shift");

  // Loading on the lake and then cutting to the mill must not fire the
  // first-collapse override. Use a short silent buffer and a controlled clock.
  const clock = new OfflineAudioContext(2, 1, 48000);
  Object.defineProperties(clock, {
    state: { value: "running" },
    currentTime: { value: 0, writable: true },
  });
  const mix = new DescentScore(() => 0);
  const silent = clock.createBuffer(1, 48000, 48000);
  for (const theme of ["meadow", "worksite"])
    for (const name of scoreRotations[theme]) mix.buffers.set(name, silent);
  function at(time, expected) {
    clock.currentTime = time;
    mix.sync(clock, saved, true, false);
    check(mix.track === expected && mix.position(time) === time, "Music at " + time);
  }
  at(0, "meadow");
  tuneReceiver(saved, 0);
  at(10, "meadow");
  tuneReceiver(saved, 13);
  at(11, "meadow");
  check(!mix.candidate && !mix.lastPlayed.has("worksite"), "Cancelled switch");
  tuneReceiver(saved, 0);
  at(12, "meadow");
  at(13.24, "meadow");
  at(13.25, "piece");
  tuneReceiver(saved, 13);
  at(14, "piece");
  at(15.25, "orchard");
  tuneReceiver(saved, 0);
  at(16, "orchard");
  at(17.25, "pond");
  mix.stop();

  const bed = new MillSound();
  bed.buffers = [silent, silent];
  bed.loading = Promise.resolve();
  bed.sync(clock, saved, true, false);
  const [fans, press] = bed.sources;
  check(bed.level === 1 && fans && press, "Missing mill");
  tuneReceiver(saved, 13);
  bed.sync(clock, saved, true, true);
  check(
    bed.level === 0.05 && bed.sources[0] === fans && bed.sources[1] === press,
    "Speech ducking or mill restarted",
  );
  saved.y = (t + 6) * Y;
  bed.sync(clock, saved, true, false);
  check(Math.abs(bed.level - 0.2 * 3 / 7) < 1e-8, "Depth fade");
  saved.y = (t + 9) * Y;
  bed.sync(clock, saved, true, false);
  check(!bed.sources.length, "Mill audible at 9 m");
  return true;
};
