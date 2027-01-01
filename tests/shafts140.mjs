// Optional long replay. Run with Node from any directory.
// Use the same sorted source files as tools/game.py, stopping before the UI.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const root = new URL("../src/", import.meta.url);
const code = readdirSync(root).sort()
  .filter(name => /^0\d-.*\.js$/.test(name) ||
    name === "10-destinations.js" || name === "17-score.js")
  .map(name => readFileSync(new URL(name, root), "utf8"))
  .join("\n");

// The module preload check at the top of the original .92 code needs a link.
const document = { createElement: () => ({ relList: { supports: () => true } }) };
const simulation = new Function("document", code + "\nreturn { NA, Y, t, LM };");
const { NA, Y, t, LM } = simulation(document);
const start = NA.connected(6);
start.skipIntro();
start.copperDrill = true;
assert.equal(start.drillPenetration, 10);
const initial = start.serialize();

for (const [x, ticks, cuts, hp] of [
  [274, 111968, 727, 74],
  [471, 120546, 825, 74],
  [477, 121726, 879, 100],
]) {
  const game = NA.restore(initial);
  // Start at the local surface. The two eastern shafts are on uneven ground.
  game.arrive((x + 0.5) * Y, game.tiles.findIndex(row => row[x] !== 0));
  const before = game.mined;
  let elapsed = 0;
  while (!game.network.kilometre && !game.deaths && elapsed < 240000) {
    game.tick({ dir: 0, down: true }, LM);
    elapsed++;
  }
  const result = [game.x / Y, game.depth, elapsed, game.mined - before, game.hp, game.deaths];
  console.log("Column", x, "at 120 Hz. Position, depth, ticks, cuts, HP, and deaths", result);
  assert.deepEqual(result, [x + 0.5, 1000, ticks, cuts, hp, 0]);
  assert.deepEqual(game.network.kilometre, { x, y: t + 1000 });
}
