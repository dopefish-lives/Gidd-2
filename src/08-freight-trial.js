// Practice only. Leave six empty cells between the first rung and the floor.
function freightTrialStart() {
  const game = NA.connected(6);
  game.skipIntro();
  game.niaCalled = game.career.metNia = game.career.metMos = true;
  game.works.installStarterLine();
  game.works.produced = 3;
  game.works.outputs[0].slots[0] = { id: PA, count: 3 };

  const shaft = DA + 4;
  const bottom = t + 3;
  const place = (key, x, y) => game.construction.add({ key, x, y });
  for (let x = ME.x; x < shaft; x++) place("tube", x, ME.y);
  game.ladders.add(ME.y * game.cols + shaft);
  game.tiles[t][shaft] = 0;
  for (let y = t + 1; y <= bottom; y++) game.tiles[y].fill(0, shaft, shaft + 5);
  for (let y = bottom - 1; y <= bottom; y++)
    for (let x = shaft + 2; x <= shaft + 4; x++) place("shelf", x, y);
  place("terminal", shaft + 1, bottom);
  place("lantern", shaft + 3, t + 1);

  game.collected.clear();
  game.collected.add(_V, 12);
  game.collected.add(XV.tube, 8);
  game.collected.add(XV.shelf, 4);
  game.hotbar[6] = "tube";
  game.hotbar[7] = "shelf";
  game.tool = "ladder";
  game.arrive((shaft + 1.5) * Y, t);
  game.facing = -1;
  return game;
}
