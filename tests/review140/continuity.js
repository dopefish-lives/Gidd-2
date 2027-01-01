// Simulate a separate 420 m dive with an older surface seal.
const old = NA.companyStart(false, 6);
old.arrive(AA.lift.x);
assert(old.descend());
const dive = JSON.parse(old.serialize());
dive.surface.tiles.splice(t + 1304, 1248);
const size = CV * (t + 1306), covered = new Set();
for (let i = 0; i < size; i += 10) covered.add(i);
dive.surface.seen = packSurvey(covered, size);
const below = NA.restore(JSON.stringify(dive));
const next = NA.restore(below.serialize());
assert.equal(below.rows, t + 422);
assert.equal(next.rows, below.rows);
assert.equal(next.kits, old.kits);
assert.deepEqual(next.tiles, below.tiles);
assert(next.returnHome() && next.discovered.has(size - 10));

for (const modified of [false, true]) {
  const original = JSON.parse(fixtures.frost);
  if (modified) {
    // Remove a block inside DRAIN and one in the sump footprint.
    original.ground.tiles[t + 2052][403] = 0;
    original.ground.tiles[t + 2291][323] = 0;
  }
  const first = NA.restore(JSON.stringify(original)), second = NA.restore(first.serialize());
  const check = JSON.parse(second.serialize());
  assert.deepEqual(check.network.stops, original.network.stops);
  assert.deepEqual(check.ground.tiles, JSON.parse(first.serialize()).ground.tiles);
  assert.equal(first.kits, 24);
  assert.equal(first.kits, second.kits);
  assert.equal(first.network.frost.galleries.drain, !modified);
  assert.equal(first.network.frost.basin, !modified);
  assert.deepEqual(first.network.frost, second.network.frost);
  if (modified) {
    assert.equal(second.tile(403, t + 2052), 0);
    assert.equal(second.tile(323, t + 2291), 0);
  }
}
console.log("Two loads preserved the legacy dive and both versions of the .138 shelf.");

// Commission each lift with the cases shut, including mirror-image rooms.
for (const seed of [6, 9]) {
  const game = NA.connected(seed);
  game.skipIntro();
  for (const p of game.network.plants) {
    game.arrive((p.x + 3 * p.dir + 0.5) * Y, p.y);
    assert(toggleWheel(game, p));
    for (let k = 0; k < 720; k++) game.tick({ dir: 0 }, LM);
    const stop = game.network.stops.find(s => s.name === p.name);
    assert(stop && p.restored && !p.opened);
    game.arrive((stop.x + 0.5) * Y, p.y);
    assert(game.returnHome() && game.atLift);
    assert(game.rideTo(stop) && game.atStop === stop);
    const copy = NA.restore(game.serialize());
    assert(copy.network.plants.every(room => !room.opened));
    assert(copy.returnHome() && copy.atLift);
  }
}
console.log("All six lift rides returned to town after a reload with their cases closed.");
