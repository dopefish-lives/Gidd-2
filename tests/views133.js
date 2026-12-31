// Test response only. Exercise the same world drawing path used at the lift.
window.testViews133 = function () {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  const game = broadcastTrialStart();
  const room = game.broadcast;
  game.arrive((room.x + 9.5) * Y, room.y);
  check(atReceiver(game) && !tuneReceiver(game, 18), "Early access");
  room.inspected = true;
  const call = receiverField(game);
  const layer = descentRegion(game);
  check(tuneReceiver(game, 18) && !tuneReceiver(game, 18), "Station selection");
  check(
    call.level > 0 && JSON.stringify(call) === JSON.stringify(receiverField(game)) &&
      layer !== "meadow" && layer === descentRegion(game),
    "Underground tape or music changed",
  );
  for (const id of [true, "18", -1, 0.1, 25.1, 26, Infinity, NaN, undefined]) {
    check(!tuneReceiver(game, id) && room.channel === 18, "Invalid feed " + id);
  }
  const target = AE(game, { x: room.x + 9, y: room.y - 2 });
  const scrap = game.amount(VA);
  check(!ri(game, target) && !receiverField(game), "Desk tape after salvage");
  check(!tuneReceiver(game, 7) && ri(game, target), "Scrapped desk controls");
  game.arrive(AA.lift.x);
  const lift = NA.restore(game.serialize());
  check(
    lift.broadcast.channel === 18 && lift.broadcast.scrapped &&
      lift.amount(VA) === scrap + 10 && lift.site === "lift" &&
      XB(lift).some((entry) => entry.id === "line-13" && entry.unlocked),
    "Lost station state",
  );
  for (const channel of [13, 0, 18]) {
    check(tuneReceiver(lift, channel), "Lift after salvage " + channel);
    const reloaded = NA.restore(lift.serialize());
    check(
      reloaded.broadcast.channel === channel && reloaded.broadcast.scrapped &&
        reloaded.logs === 2 && reloaded.scenery.collapse === collapseLength &&
        reloaded.amount(VA) === scrap + 10,
      "Reload after salvage " + channel,
    );
  }

  // Every remote view must be recognizable from its pixels, without labels.
  // Compare the receiver's output monitor to the lift camera for that feed.
  const town = surfTrialStart();
  const original = town.serialize();
  const liftCamera = AA.lift.x - 242;
  const monitor = oq(384, 160);
  const sky = oq(384, 160);
  const views = new Set();
  function frame(time, reduced, pan = 0) {
    sky.clearRect(0, 0, 384, 160);
    sky.save();
    sky.translate(-334, 0);
    drawSurfaceSignal(sky, town, liftCamera + pan, 22, 718, time, reduced);
    sky.restore();
    return sky.canvas.toDataURL();
  }
  for (let channel = 1; channel <= 25; channel++) {
    if (channel === 13) continue;
    check(tuneReceiver(town, channel), "Tuning " + channel);
    const state = signalFrame(town);
    check(
      state.kind === "remote" && state.channel === channel &&
        worksiteRevealed(town) && !worksiteVisible(town) && !lakeOnAir(town),
      "Remote scenery " + channel,
    );
    const still = frame(0, true);
    check(!views.has(still), "Repeated sky " + channel);
    views.add(still);
    showTransmission(monitor.canvas, channel);
    check(still === monitor.canvas.toDataURL(), "Wrong output monitor " + channel);
    check(still === frame(11, true), "Reduced motion " + channel);
    check(still !== frame(11, false), "Static animation " + channel);
    check(still !== frame(0, true, 96), "Missing camera motion " + channel);
  }
  check(views.size === 24, "Missing scenery");
  check(tuneReceiver(town, 13) && town.serialize() === original, "Changed shift");
  check(!views.has(frame(0, true)), "Remote repeats the lake");
  check(tuneReceiver(town, 0) && !views.has(frame(0, true)), "Remote repeats the mill");
  tuneReceiver(town, 18);
  // A wide, off-centre view straddles the wrap on all three planes.
  const wide = oq(1344, 192);
  drawSurfaceSignal(wide, town, 123, 0, 1344, 3, true);
  const pixels = wide.getImageData(0, 0, 1344, 192).data;
  for (let i = 3; i < pixels.length; i += 4)
    if (pixels[i] !== 255) throw Error("Transparent seam on Åsby");
  for (const [depth, last, expected] of [
    [0, "worksite", "sleeper"], [8, "meadow", "sleeper"], [9, "meadow", "shale"],
    [8, "sleeper", "sleeper"], [9, "sleeper", "shale"],
    [6, "shale", "shale"], [5, "shale", "sleeper"],
  ]) {
    const shift = { depth, layer: 1, scenery: town.scenery, broadcast: town.broadcast };
    check(descentRegion(shift, last) === expected, "Layer boundary " + depth);
  }

  // Tuning when only the recorder came home must never reinstate Finn.
  const alone = boatTrialStart(false);
  for (let i = 0; i < collapseLength; i++) alone.advanceClock();
  alone.broadcast.inspected = true;
  alone.arrive(AA.lift.x);
  check(tuneReceiver(alone, 25), "Recorder route tuning");
  const restored = NA.restore(alone.serialize());
  check(
    restored.broadcast.channel === 25 && restored.career.outcome === "assigned" &&
      restored.credits === 140 && restored.logs === 2 && !boatPending(restored, "boatFinn") &&
      boatPending(restored, "boatNia") && boatPending(restored, "boatMos") &&
      boatPending(restored, "boatBea"),
    "Recorder route crew or payout changed",
  );
  return true;
};
