// Practice only. A single shelf cannot yet hold the two-cell ingot stack.
function buildTrialStart() {
  const game = NA.connected(6);
  game.skipIntro();
  game.niaCalled = game.career.metNia = game.career.metMos = true;
  game.works.installStarterLine();
  game.works.produced = 3;
  game.works.outputs[0].slots[0] = { id: PA, count: 3 };

  const x = DA + 7;
  const place = (key, col, row) =>
    game.construction.add({ key, x: col, y: row });
  // The left bank is four platforms away. Leave a gap in the overhead tube.
  for (let y = t; y < t + 2; y++) game.tiles[y].fill(0, x - 4, x);
  for (let col = ME.x; col <= x - 4; col++) place("tube", col, ME.y);
  place("terminal", x + 1, t - 1);
  place("shelf", x + 2, t - 1);

  // Leave two open shelf spaces before the lamp and the brick end wall.
  game.tiles[t - 4].fill(Rq, x + 2, x + 7);
  for (let y = t - 3; y < t; y++) {
    place("wall", x + 5, y);
    place(y === t - 2 ? "window" : "wall", x + 6, y);
  }
  place("lantern", x + 5, t - 2);

  game.collected.clear();
  game.hotbar = [
    "shelf",
    "tube",
    "platform",
    "walkway",
    "dirt",
    "wall",
    "window",
    "lantern",
  ];
  for (const tool of game.hotbar) game.collected.add(Qo(game, tool), 12);
  game.tool = "shelf";
  game.arrive((x + 0.5) * Y, t);
  return game;
}
