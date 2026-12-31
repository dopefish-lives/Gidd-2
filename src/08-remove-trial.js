// Practice only. Keep the pack empty so every reclaimed piece is visible.
function removeTrialStart() {
  const game = NA.connected(6);
  game.skipIntro();
  game.niaCalled = game.career.metNia = game.career.metMos = true;
  game.works.installStarterLine();
  game.collected.clear();
  game.hotbar[6] = "shelf";
  game.hotbar[7] = "brick";

  const x = DA + 7;
  const place = (key, col, row) =>
    game.construction.add({ key, x: col, y: row });
  // Four wooden platforms meet the undisturbed bank directly under Bosse.
  game.tiles[t].fill(iV, x - 4, x);
  game.tiles[t + 1].fill(0, x - 4, x);
  for (let col = x + 1; col <= x + 5; col++) place("shelf", col, t - 1);
  game.construction.warehouse.stock.items.push({
    id: PA,
    count: 3,
    x: x + 4,
    y: t - 1,
    turned: false,
  });

  // The lantern marks where the six new bricks meet the old roof.
  game.tiles[t - 4].fill(Rq, x + 3, x + 7);
  place("lantern", x + 3, t - 3);
  for (let y = t - 3; y < t; y++)
    place(y === t - 2 ? "window" : "wall", x + 6, y);
  game.collected.add(Rq, 6);
  for (let col = x - 3; col < x + 3; col++)
    game.installFill("brick", col, t - 4);

  game.arrive((x + 0.5) * Y, t);
  return game;
}
