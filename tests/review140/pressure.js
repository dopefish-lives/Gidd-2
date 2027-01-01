// Characterize the tagged build. These outcomes are observations, not rules
// for a future fix. The historical practice loadouts contain no Dirt.
function ticks(game, count, dir = 0) {
  for (let i = 0; i < count; i++) game.tick({ dir }, LM);
}
function sweep(game, a, b) {
  const { dirt, mined } = game;
  game.tool = "dirt";
  const placed = placeBuildRun(game, "dirt", a, b);
  ticks(game, 60);
  const taken = placeRemovalRun(game, "dirt", a, b);
  game.tool = "hand";
  ticks(game, 160);
  assert.equal(placed.cost, taken.cost);
  assert.equal(game.dirt, dirt);
  assert.equal(game.mined, mined);
  return placed.cost;
}
const water = game => game.water.cells.reduce((sum, cell) => sum + cell, 0);
const pump = NA.drownedStart(6);
pump.collected.add(mA, 8);
const room = pump.network.drowned, initial = water(pump);
assert.equal(tankVolume(pump, room), 384);
ticks(pump, 34, 1);
ticks(pump, 112);
const from = { x: room.x - 6, y: room.y - 1 }, to = { x: room.x + 1, y: room.y - 1 };
for (let pass = 1; pass <= 12; pass++) {
  // The next square would hit Bosse. Only the first block is laid.
  assert.equal(sweep(pump, from, to), 1);
  assert.equal(initial - water(pump), pass * 8);
  assert.equal(room.opened, pass === 12);
  if (pass === 6) assert.equal(tankVolume(pump, room), 336);
}
assert(NA.restore(pump.serialize()).network.drowned.opened);
console.log("Pump 04 opened after 12 sweeps. 96 units vanished and all eight Dirt remained.");

for (const seed of [6, 9]) {
  const game = NA.connected(seed);
  game.skipIntro();
  game.wolframDrill = game.steelDrill = game.copperDrill = true;
  game.collected.clear();
  game.collected.add(mA, 9);
  const p = game.network.plants[1], x = offset => p.x + offset * p.dir;
  game.arrive((x(5) + 0.5) * Y, p.y);
  const start = water(game);
  assert.equal(sumpPressure(game), 288);
  for (let pass = 1; pass <= 4; pass++) {
    assert.equal(sweep(game, { x: x(6), y: p.y + 3 }, { x: x(14), y: p.y + 3 }), 9);
    assert.equal(sumpPressure(game), 288 - 72 * pass);
  }
  assert.equal(start - water(game), 288);
  assert(!game.network.frost.released);
  assert(toggleWheel(game, p));
  ticks(game, 720);
  assert(p.restored && game.network.frost.released && !game.network.frost.array);
  assert.equal(game.tile(x(10), p.y + 5), FROST_CASING);
  assert(NA.restore(game.serialize()).network.frost.released);
}
console.log("Both Coolant lifts released the latch with the casing intact. No drawing was collected.");

const defrost = iceShelfStart(0), bay = defrost.network.plants[0];
defrost.arrive((bay.caseX + 0.5) * Y, bay.y);
for (let i = 0; i < 800 && !bay.opened; i++) defrost.tick({ dir: 0, down: true }, LM);
assert(bay.opened && !defrost.network.frost.collar);
defrost.arrive((bay.x + 3 * bay.dir + 0.5) * Y, bay.y);
assert(toggleWheel(defrost, bay) && bay.mode === "heat");
ticks(defrost, 30);
assert(toggleWheel(defrost, bay) && bay.mode === "cold");
ticks(defrost, 720);
assert(NA.restore(defrost.serialize()).network.frost.collar);
console.log("The open case and a full freeze awarded the collar drawing after 0.25 s of heat.");
