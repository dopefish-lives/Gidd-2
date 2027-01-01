// Test-only hooks. The fixture starts just after the thrown bundle lands.
function cellar137() {
  const game = NA.connected(6);
  game.beaX = _E;
  for (let row = t; row < ZA; row++) game.tiles[row].fill(0, KA, DA + 1);
  game.stage = "bench";
  game.tool = "hand";
  game.collected.add(lV, 1);
  game.collected.add(RA, DM);
  game.arrive((KA + 3.5) * Y, ZA);
  return game;
}
window.testGuidance137 = function () {
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  const game = cellar137();
  for (const [stage, id, first] of [
    ["bench", "unpack", "55-bench-1"], ["saw", "rungs", "55-planks-1"],
    ["fold", "packBench", "55-fold-1"], ["beds", "beds", "55-keep-1"],
    ["ladder", "planted", "55-seeds-1"],
  ]) {
    game.stage = stage;
    check(Li(game) === id && game.beginStory(id), "Missing lesson " + id);
    check(!game.scene && game.instruction && ua(game), "Locked input " + id);
    check(!da(game).reply && fV[id].sounds[0][0] === first, "Voice or reply " + id);
    const x = game.x;
    for (let i = 0; i < 15; i++) game.tick({ dir: 1 }, LM);
    check(game.x > x && game.story.time > 0, "Frozen speech or walking " + id);
    for (const line of fV[id].lines) {
      game.story.time = line.start;
      check(da(game).line === line.line && da(game).speaker === "Bea", "Subtitle " + id);
    }
    game.story.time = fV[id].end - YA / 2;
    game.tick({ dir: 0 }, LM);
    check(!game.story && !game.beginStory(id), "Repeated lesson " + id);
  }
  const queued = cellar137();
  queued.beginStory("unpack");
  queued.tool = "bench";
  check(queued.placeBench(), "Blocked bench placement");
  queued.beginStory(Li(queued));
  queued.beginStory(Li(queued));
  const saved = queued.serialize();
  const copy = NA.restore(saved);
  const forged = JSON.parse(saved);
  forged.story.next = ["promotion"];
  let rejected = false;
  try { NA.restore(JSON.stringify(forged)); } catch (e) { rejected = /Invalid instructions/.test(e.message); }
  check(rejected, "Accepted a cutscene in the instruction queue");
  check(copy.story.next.join() === "rungs" && !copy.scene, "Lost queued speech");
  copy.story.time = fV.unpack.end - YA / 2;
  copy.tick({ dir: 0 }, LM);
  check(copy.story.id === "rungs" && !copy.scene, "Speech handoff");
  const town = NA.connected(6);
  town.beginStory("offer");
  check(town.scene && da(town).reply, "Lost deliberate conversation");
  town.skipScene();
  town.skipIntro();
  const col = hM + 12, row = t + 9;
  for (let j = 0; j <= 3; j++) town.tiles[row - j][col] = [mA, 0, 0, VA][j];
  town.arrive((col + 0.5) * Y, row);
  check(town.nextGoal.includes("hold W"), "Missing overhead hint");
  const rung = (row - 2) * town.cols + col;
  town.ladders.add(rung);
  check(!town.nextGoal.includes("hold W"), "Ladder conflicts with drill hint");
  town.ladders.delete(rung);
  for (let i = 0; i < 180 && town.tile(col, row - 3); i++) town.tick({ up: true, dir: 0 }, LM);
  check(!town.tile(col, row - 3) && !town.nextGoal.includes("hold W"), "Overhead scrap");
  return true;
};
window.guidance137 = {
  start() { oi(cellar137()); },
  state() { return [k.x, k.story?.id, k.story?.time, k.scene, FE.track === fV.unpack.sounds]; },
};
