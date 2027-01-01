// The direct run uses the actual .139 shelf export and only holds Down.
// A survey and a visit to the plate are separate discoveries.
const game = NA.restore(fixtures.shelf);
const hasLead = g => packObjectives(g).some(task => task.title === "The refrigeration line");
assert.equal(game.groveSeed, 6);
assert.equal(game.depth, 2000);
assert.equal(game.x / Y, 381.5);
assert.ok(hasLead(game));
const before = game.mined;
let ticks = 0;
while (!game.network.lastSurvey && !game.deaths && ticks < 45000) {
  game.tick({ dir: 0, down: true }, LM);
  ticks++;
}

assert.deepEqual([ticks, game.mined - before, game.hp, game.deaths], [35811, 394, 100, 0]);
for (const g of [game, NA.restore(game.serialize())]) {
  const net = g.network;
  assert.deepEqual(net.lastSurvey, { x: 381, y: t + 2500 });
  assert.equal(platePosition(g).x, 352);
  assert.deepEqual(net.plants.map(p => [p.reached, p.opened, p.restored]), [
    [true, true, false], [false, false, false], [false, false, false],
  ]);
  assert.ok(!net.frost.released && !net.frost.punched && !net.frost.listened);
  assert.equal(g.nextGoal, "");
  assert.equal(hasLead(g), false);
  assert.deepEqual(XB(g).filter(e => e.id.startsWith("frost-") && e.unlocked).map(e => e.id),
    ["frost-end"]);
}
console.log("35,811 ticks, 394 cuts, and 100 HP. Survey at 381, plate at 352, no lifts, and no refrigeration objective after reload.");
