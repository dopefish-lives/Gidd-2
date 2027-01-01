// The .140 film is one continuous playtest, with camera cuts only.
window.testArcRoute140 = function () {
  const g = arcTrialStart();
  const floor = g.y / Y;
  const x = Math.floor(g.x / Y) - 8, y = floor - 2;
  const shots = [], before = g.amount(qE);
  function check(condition, message) {
    if (!condition) throw Error(message);
  }
  function place(tool, a, b, remove = false) {
    const build = remove ? placeRemovalRun : placeBuildRun;
    const run = build(g, tool, { x: x + a, y }, { x: x + b, y });
    check(!run.error && run.cost === Math.abs(b - a) + 1, "Arc lane " + tool);
  }
  let live = false;
  for (let tick = 0; tick < 2880; tick++) {
    if (tick === 426) place("platform", 4, 6);
    if (tick === 846) place("platform", 6, 4, true);
    if (tick === 906) place("dirt", 4, 4);
    if (tick === 1002 || tick === 1350) check(g.eatTomato(), "Tomato");
    if (tick === 1416) place("dirt", 4, 4, true);
    const from = (a, b) => a <= tick && tick < b;
    let dir = 0;
    if (from(54, 66) || from(480, 521) || from(936, 957) ||
      (from(1728, 2076) && g.tile(x, y))) dir = -1;
    if (from(1302, 1350) || from(2100, 2162)) dir = 1;
    g.tick({ dir, down: from(2220, 2820) && g.y / Y < floor + 2 }, LM);
    if (g.tile(x, y) !== Bq) continue;
    const lane = cQ(g.tiles, x, y, g.clock);
    if (lane.phase >= OB && !live) shots.push([lane.length, g.hp].join("/"));
    live = lane.phase >= OB;
  }
  check(shots.join() === "6/100,6/64,3/94,6/100", "Arc, platforms, cover, or retreat");
  check(!g.tile(x, y) && g.tile(x + 11, y - 2) === Bq &&
    g.hp === 100 && !g.deaths && g.depth === 579 && g.amount(qE) === before + 1 &&
    g.planks === 24 && g.amount(mA) === 37, "Charge, refunds, or fluorite");
  return true;
};
